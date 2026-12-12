import { z } from "zod";

const paraglidingItemSchema = z.object({
  itemType: z.literal("PARAGLIDING"),
  packageId: z.string().min(1),
  slotId: z.string().min(1),
  passengers: z.number().int().positive(),
});

const schoolItemSchema = z.object({
  itemType: z.literal("SCHOOL"),
  courseId: z.string().min(1),
  batchId: z.string().min(1),
  students: z.number().int().positive(),
});

const hotelItemSchema = z
  .object({
    itemType: z.literal("HOTEL"),
    hotelId: z.string().min(1),
    roomId: z.string().min(1),
    checkIn: z.coerce.date(),
    checkOut: z.coerce.date(),
    rooms: z.number().int().positive(),
    guests: z.number().int().positive(),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: "checkOut must be after checkIn",
    path: ["checkOut"],
  });

const adventureItemSchema = z.object({
  itemType: z.literal("ADVENTURE"),
  itemId: z.string().min(1),
  slotId: z.string().min(1),
  quantity: z.number().int().positive(),
});

const travelItemSchema = z.object({
  itemType: z.literal("TRAVEL"),
  routeId: z.string().min(1),
  slotId: z.string().min(1),
  passengers: z.number().int().positive(),
});

export const bookingItemSchema = z.discriminatedUnion("itemType", [
  paraglidingItemSchema,
  schoolItemSchema,
  hotelItemSchema,
  adventureItemSchema,
  travelItemSchema,
]);

// What the booking form may send: either an existing slot / batch id, or
// the date (and time) the customer picked — the server then finds or opens
// the matching slot (see ./slots.ts).
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a YYYY-MM-DD date");
const hhmm = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use an HH:mm time");

const paraglidingRequestSchema = z
  .object({
    itemType: z.literal("PARAGLIDING"),
    packageId: z.string().min(1),
    slotId: z.string().min(1).optional(),
    date: isoDate.optional(),
    startTime: hhmm.optional(),
    passengers: z.number().int().positive(),
  })
  .refine((d) => d.slotId || (d.date && d.startTime), { message: "Pick a date and time", path: ["date"] });

const schoolRequestSchema = z
  .object({
    itemType: z.literal("SCHOOL"),
    courseId: z.string().min(1),
    batchId: z.string().min(1).optional(),
    startDate: isoDate.optional(),
    students: z.number().int().positive(),
  })
  .refine((d) => d.batchId || d.startDate, { message: "Pick a batch or a start date", path: ["startDate"] });

const adventureRequestSchema = z
  .object({
    itemType: z.literal("ADVENTURE"),
    itemId: z.string().min(1),
    slotId: z.string().min(1).optional(),
    date: isoDate.optional(),
    preferredTime: hhmm.optional(),
    quantity: z.number().int().positive(),
  })
  .refine((d) => d.slotId || d.date, { message: "Pick a date", path: ["date"] });

const travelRequestSchema = z
  .object({
    itemType: z.literal("TRAVEL"),
    routeId: z.string().min(1),
    slotId: z.string().min(1).optional(),
    date: isoDate.optional(),
    departureTime: hhmm.optional(),
    passengers: z.number().int().positive(),
  })
  .refine((d) => d.slotId || (d.date && d.departureTime), { message: "Pick a date and time", path: ["date"] });

export const bookingRequestItemSchema = z.discriminatedUnion("itemType", [
  paraglidingRequestSchema,
  schoolRequestSchema,
  hotelItemSchema,
  adventureRequestSchema,
  travelRequestSchema,
]);

export const createBookingSchema = z.object({
  items: z.array(bookingRequestItemSchema).min(1),
  customerName: z.string().trim().min(1).max(160),
  customerEmail: z.string().trim().toLowerCase().email(),
  customerPhone: z.string().trim().min(6).max(20),
  couponCode: z.string().trim().min(1).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export type BookingItemInput = z.infer<typeof bookingItemSchema>;
export type BookingRequestItem = z.infer<typeof bookingRequestItemSchema>;
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
