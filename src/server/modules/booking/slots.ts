import { prisma } from "@/server/db/prisma";
import { ConflictError, NotFoundError, ValidationError } from "@/server/lib/errors";
import type { BookingItemInput, BookingRequestItem } from "./validation";

// Customers pick their own date (and time) on the booking form. This turns
// that choice into a real slot / batch row: an existing one if staff already
// opened it, otherwise a new one with a sensible default capacity. Capacity
// is still enforced as before — when the booking is confirmed.

const DEFAULT_CAPACITY = { paragliding: 10, adventure: 20, students: 10 };
const MAX_DAYS_AHEAD = 365;
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function todayIst(): { date: string; time: string } {
  const iso = new Date(Date.now() + IST_OFFSET_MS).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

/** "2026-12-20" → the UTC-midnight Date that Prisma stores for @db.Date. */
function toDbDate(isoDate: string, time?: string): Date {
  const now = todayIst();
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) throw new ValidationError("That date is not valid.");
  const max = new Date(`${now.date}T00:00:00.000Z`);
  max.setUTCDate(max.getUTCDate() + MAX_DAYS_AHEAD);
  if (isoDate < now.date) throw new ValidationError("Please pick today or a later date.");
  if (date > max) throw new ValidationError("Bookings open up to a year ahead.");
  if (time && isoDate === now.date && time <= now.time) {
    throw new ValidationError("That time has already passed today — please pick a later time.");
  }
  return date;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

export async function resolveBookingItems(
  items: BookingRequestItem[],
): Promise<{ items: BookingItemInput[]; notes: string[] }> {
  const notes: string[] = [];
  const resolved: BookingItemInput[] = [];

  for (const item of items) {
    switch (item.itemType) {
      case "HOTEL":
        resolved.push(item);
        break;

      case "PARAGLIDING": {
        if (item.slotId) {
          resolved.push({ ...item, slotId: item.slotId });
          break;
        }
        const pkg = await prisma.paraglidingPackage.findUnique({ where: { id: item.packageId } });
        if (!pkg || !pkg.isActive) throw new NotFoundError("This flight is not available.");
        const date = toDbDate(item.date!, item.startTime);
        const slot = await prisma.paraglidingSlot.upsert({
          where: { packageId_date_startTime: { packageId: pkg.id, date, startTime: item.startTime! } },
          create: { packageId: pkg.id, date, startTime: item.startTime!, capacity: DEFAULT_CAPACITY.paragliding },
          update: {},
        });
        if (slot.status !== "ACTIVE") throw new ConflictError("That time is closed — please pick another.");
        resolved.push({ itemType: "PARAGLIDING", packageId: pkg.id, slotId: slot.id, passengers: item.passengers });
        break;
      }

      case "ADVENTURE": {
        const adv = await prisma.adventureItem.findUnique({ where: { id: item.itemId } });
        if (!adv || !adv.isActive) throw new NotFoundError("This activity is not available.");
        if (item.preferredTime) notes.push(`Preferred time — ${adv.title}: ${item.preferredTime}`);
        if (item.slotId) {
          resolved.push({ itemType: "ADVENTURE", itemId: adv.id, slotId: item.slotId, quantity: item.quantity });
          break;
        }
        const date = toDbDate(item.date!);
        const slot = await prisma.adventureSlot.upsert({
          where: { itemId_date: { itemId: adv.id, date } },
          create: {
            itemId: adv.id,
            date,
            capacity: Math.max(adv.maxCapacity ?? 0, DEFAULT_CAPACITY.adventure),
          },
          update: {},
        });
        if (slot.status !== "ACTIVE") throw new ConflictError("That date is closed — please pick another.");
        resolved.push({ itemType: "ADVENTURE", itemId: adv.id, slotId: slot.id, quantity: item.quantity });
        break;
      }

      case "TRAVEL": {
        if (item.slotId) {
          resolved.push({ ...item, slotId: item.slotId });
          break;
        }
        const route = await prisma.travelRoute.findUnique({ where: { id: item.routeId } });
        if (!route || !route.isActive) throw new NotFoundError("This route is not available.");
        const date = toDbDate(item.date!, item.departureTime);
        const slot = await prisma.travelSlot.upsert({
          where: { routeId_date_departureTime: { routeId: route.id, date, departureTime: item.departureTime! } },
          create: { routeId: route.id, date, departureTime: item.departureTime!, capacity: route.capacity },
          update: {},
        });
        if (slot.status !== "ACTIVE") throw new ConflictError("That departure is closed — please pick another.");
        resolved.push({ itemType: "TRAVEL", routeId: route.id, slotId: slot.id, passengers: item.passengers });
        break;
      }

      case "SCHOOL": {
        if (item.batchId) {
          resolved.push({ ...item, batchId: item.batchId });
          break;
        }
        const course = await prisma.schoolCourse.findUnique({ where: { id: item.courseId } });
        if (!course || !course.isActive) throw new NotFoundError("This course is not available.");
        const startDate = toDbDate(item.startDate!);
        let batch = await prisma.trainingBatch.findFirst({
          where: { courseId: course.id, startDate, status: "UPCOMING" },
        });
        if (!batch) {
          // Same instructor as the course's latest batch, else any active one.
          const last = await prisma.trainingBatch.findFirst({
            where: { courseId: course.id },
            orderBy: { startDate: "desc" },
            select: { instructorId: true },
          });
          const instructorId =
            last?.instructorId ??
            (await prisma.instructor.findFirst({ where: { isActive: true }, select: { id: true } }))?.id;
          if (!instructorId) {
            throw new ConflictError("No instructor is available yet — please message us on WhatsApp to book.");
          }
          batch = await prisma.trainingBatch.create({
            data: {
              courseId: course.id,
              instructorId,
              startDate,
              endDate: addDays(startDate, Math.max(course.durationDays, 1) - 1),
              dailySchedule: [],
              location: course.location,
              maxStudents: DEFAULT_CAPACITY.students,
            },
          });
        }
        resolved.push({ itemType: "SCHOOL", courseId: course.id, batchId: batch.id, students: item.students });
        break;
      }
    }
  }

  return { items: resolved, notes };
}
