// WhatsApp alert to the owner (WHATSAPP_NOTIFY_NUMBER) when a booking is
// paid, so a new booking is seen on the phone right away. Never throws.

import { prisma } from "@/server/db/prisma";
import { env } from "@/config/env";
import { formatDate, formatINR } from "@/lib/format";
import { logger } from "@/server/lib/logger";
import { notificationService } from "./service";

export async function notifyOwnerOfPaidBooking(bookingId: string, amountPaid: number): Promise<void> {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        paraglidingItems: { include: { package: true, slot: true } },
        schoolItems: { include: { course: true, batch: true } },
        hotelItems: { include: { hotel: true, room: true } },
        adventureItems: { include: { item: true, slot: true } },
        travelItems: { include: { route: true, slot: true } },
      },
    });
    if (!booking) return;

    const lines: string[] = [];
    for (const i of booking.paraglidingItems) {
      lines.push(`• ${i.package.title} — ${i.passengers} pax — ${formatDate(i.slot.date)}, ${i.slot.startTime}`);
    }
    for (const i of booking.schoolItems) {
      lines.push(`• ${i.course.title} — ${i.students} student(s) — starts ${formatDate(i.batch.startDate)}`);
    }
    for (const i of booking.hotelItems) {
      lines.push(
        `• ${i.hotel.name} (${i.room.name}) — ${formatDate(i.checkIn)} to ${formatDate(i.checkOut)}, ` +
          `${i.rooms} room(s), ${i.guests} guest(s)`,
      );
    }
    for (const i of booking.adventureItems) {
      lines.push(`• ${i.item.title} — ${i.quantity} — ${formatDate(i.slot.date)}`);
    }
    for (const i of booking.travelItems) {
      lines.push(
        `• ${i.route.title} — ${i.passengers} pax — ${formatDate(i.slot.date)}, ${i.slot.departureTime}`,
      );
    }

    const total = booking.totalAmount.toNumber();
    const balance = Math.max(0, total - amountPaid);
    const text = [
      `🪂 *New booking paid* — ${booking.bookingNumber}`,
      ``,
      `Name: ${booking.customerName}`,
      `Phone: ${booking.customerPhone}`,
      `Email: ${booking.customerEmail}`,
      ``,
      ...lines,
      ...(booking.notes ? [``, `Notes: ${booking.notes}`] : []),
      ``,
      `Total: ${formatINR(total)}`,
      `Paid: ${formatINR(amountPaid)}`,
      ...(balance > 0 ? [`Balance to collect in Bir: ${formatINR(balance)}`] : []),
      ``,
      `${env.NEXT_PUBLIC_SITE_URL}/admin/bookings/${booking.id}`,
    ].join("\n");

    await notificationService.sendWhatsApp({
      type: "BOOKING_PAID_OWNER_ALERT",
      recipient: env.WHATSAPP_NOTIFY_NUMBER,
      text,
    });
  } catch (err) {
    logger.error("Owner WhatsApp alert failed", {
      bookingId,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}
