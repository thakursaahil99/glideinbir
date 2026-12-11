import Link from "next/link";
import { requireUserForPage } from "@/server/auth/guards";
import { bookingService } from "@/server/modules/booking/service";
import { Container, Badge } from "@/components/ui/card";
import { formatDate, formatINR } from "@/lib/format";
import { statusTone } from "@/lib/status-tone";

function itemSummary(booking: Awaited<ReturnType<typeof bookingService.listForUser>>[number]) {
  const parts: string[] = [];
  if (booking.paraglidingItems.length) {
    parts.push(booking.paraglidingItems.map((i) => i.package.title).join(", "));
  }
  if (booking.schoolItems.length) {
    parts.push(booking.schoolItems.map((i) => i.course.title).join(", "));
  }
  if (booking.hotelItems.length) {
    parts.push(booking.hotelItems.map((i) => i.hotel.name).join(", "));
  }
  return parts.join(" + ");
}

export default async function AccountBookingsPage() {
  const user = await requireUserForPage("/account/bookings");
  const bookings = await bookingService.listForUser(user.id);

  return (
    <Container className="max-w-[920px] py-16 md:py-24">
      <p className="mono-label flex items-center gap-3 text-muted">
        <span aria-hidden className="h-px w-8 bg-current opacity-50" />
        Account
      </p>
      <h1 className="mt-5 text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.045em]">
        My bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed border-ink/20 p-10 text-center">
          <p className="text-lg font-medium">You haven&apos;t booked anything yet.</p>
          <Link href="/paragliding" className="mt-3 inline-block font-semibold text-brand hover:underline">
            Find a flight →
          </Link>
        </div>
      ) : (
        <ul className="mt-12 border-t border-ink/15">
          {bookings.map((booking) => (
            <li key={booking.id} className="border-b border-ink/15">
              <Link
                href={`/booking/${booking.id}`}
                className="group grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div className="min-w-0">
                  <p className="mono-label text-muted">
                    {booking.bookingNumber} · {formatDate(booking.createdAt)}
                  </p>
                  <p className="mt-2 truncate text-xl font-semibold tracking-tight transition-colors group-hover:text-brand">
                    {itemSummary(booking)}
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:justify-end">
                  <Badge tone={statusTone(booking.status)}>{booking.status}</Badge>
                  <p className="text-lg font-semibold tabular-nums">{formatINR(booking.totalAmount.toString())}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
