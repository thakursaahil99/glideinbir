import Image from "next/image";
import { notFound } from "next/navigation";
import { requireUserForPage } from "@/server/auth/guards";
import { hasRole } from "@/server/auth/rbac";
import { bookingService } from "@/server/modules/booking/service";
import { Card, Container, Badge } from "@/components/ui/card";
import { PaymentPanel } from "@/components/site/payment-panel";
import { BookingCelebration } from "@/components/site/booking-celebration";
import { LeaveReviewForm } from "@/components/site/leave-review-form";
import { formatDate, formatINR } from "@/lib/format";
import { amountPaid, tokenAmount } from "@/lib/booking-token";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { stockPhoto } from "@/lib/stock-photos";
import {
  Wind,
  GraduationCap,
  Hotel,
  Tent,
  Bus,
  CircleCheck,
  Clock,
  XCircle,
  ShieldCheck,
  Receipt,
  type LucideIcon,
} from "lucide-react";

const STATUS: Record<string, { label: string; icon: LucideIcon }> = {
  PENDING: { label: "Awaiting payment", icon: Clock },
  CONFIRMED: { label: "Confirmed", icon: CircleCheck },
  CANCELLED: { label: "Cancelled", icon: XCircle },
  COMPLETED: { label: "Completed", icon: CircleCheck },
  REFUND_PENDING: { label: "Refund pending", icon: Clock },
  REFUNDED: { label: "Refunded", icon: XCircle },
  FAILED: { label: "Payment failed", icon: XCircle },
};

type LineItem = {
  key: string;
  icon: LucideIcon;
  category: string;
  image: string;
  title: string;
  description?: string;
  meta: string;
  amount: string;
};

export default async function BookingPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  const user = await requireUserForPage(`/booking/${bookingId}`);

  const isAdmin = hasRole(user.role, ["BOOKING_MANAGER", "FINANCE_MANAGER"]);
  const booking = await bookingService.getById(bookingId, user.id, isAdmin).catch(() => null);
  if (!booking) notFound();

  const totalRupees = booking.totalAmount.toNumber();
  const paidRupees = amountPaid(booking.payments);
  const dueNow = tokenAmount(totalRupees);
  // What is still left to pay in Bir once the token (or more) is paid.
  const balanceRupees = Math.max(0, totalRupees - paidRupees);
  const status = STATUS[booking.status] ?? { label: booking.status, icon: Clock };
  const StatusIcon = status.icon;

  const lineItems: LineItem[] = [
    ...booking.paraglidingItems.map((item) => ({
      key: item.id,
      icon: Wind,
      category: "Paragliding",
      image: item.package.media[0]?.url ?? stockPhoto("paragliding", item.package.title),
      title: item.package.title,
      description: item.package.shortDescription ?? item.package.description,
      meta: `${formatDate(item.slot.date)} · ${item.slot.startTime} · ${item.passengers} passenger(s)`,
      amount: formatINR(item.lineTotal.toString()),
    })),
    ...booking.schoolItems.map((item) => ({
      key: item.id,
      icon: GraduationCap,
      category: "Course",
      image: item.course.media[0]?.url ?? stockPhoto("course", item.course.title),
      title: item.course.title,
      description: item.course.description,
      meta: `${formatDate(item.batch.startDate)} – ${formatDate(item.batch.endDate)} · ${item.students} student(s)`,
      amount: formatINR(item.lineTotal.toString()),
    })),
    ...booking.hotelItems.map((item) => ({
      key: item.id,
      icon: Hotel,
      category: "Hotel",
      image: item.room.media[0]?.url ?? item.hotel.media[0]?.url ?? stockPhoto("room", item.room.name),
      title: `${item.hotel.name} · ${item.room.name}`,
      description: item.hotel.description,
      meta: `${formatDate(item.checkIn)} – ${formatDate(item.checkOut)} · ${item.nights} night(s) · ${item.rooms} room(s)`,
      amount: formatINR(item.lineTotal.toString()),
    })),
    ...booking.adventureItems.map((item) => ({
      key: item.id,
      icon: Tent,
      category: "Adventure",
      image: item.item.media[0]?.url ?? stockPhoto("adventure", item.item.title),
      title: item.item.title,
      description: item.item.shortDescription ?? item.item.description,
      meta: `${formatDate(item.slot.date)} · ${item.quantity} unit(s)`,
      amount: formatINR(item.lineTotal.toString()),
    })),
    ...booking.travelItems.map((item) => ({
      key: item.id,
      icon: Bus,
      category: "Travel",
      image: item.route.media[0]?.url ?? stockPhoto("travel", item.route.title),
      title: item.route.title,
      description: item.route.description,
      meta: `${formatDate(item.slot.date)} · ${item.slot.departureTime} · ${item.passengers} passenger(s)`,
      amount: formatINR(item.lineTotal.toString()),
    })),
  ];

  // Review is scoped to (bookingId, targetType) — one review covers every
  // item of that type in this booking, so at most one prompt per type.
  const reviewableTargets: { targetType: "PARAGLIDING" | "SCHOOL" | "HOTEL"; targetId: string; title: string }[] = [];
  if (booking.paraglidingItems[0]) {
    reviewableTargets.push({
      targetType: "PARAGLIDING",
      targetId: booking.paraglidingItems[0].packageId,
      title: booking.paraglidingItems[0].package.title,
    });
  }
  if (booking.schoolItems[0]) {
    reviewableTargets.push({
      targetType: "SCHOOL",
      targetId: booking.schoolItems[0].courseId,
      title: booking.schoolItems[0].course.title,
    });
  }
  if (booking.hotelItems[0]) {
    reviewableTargets.push({
      targetType: "HOTEL",
      targetId: booking.hotelItems[0].hotelId,
      title: booking.hotelItems[0].hotel.name,
    });
  }

  const taxableAmount = Number(booking.subtotal) - Number(booking.discountAmount);
  const gstPercent =
    taxableAmount > 0 ? Math.round((Number(booking.taxAmount) / taxableAmount) * 1000) / 10 : 0;

  return (
    <>
      <section className="relative overflow-hidden bg-night py-20 text-white md:py-28">
        <Image
          src="https://images.unsplash.com/photo-1722253991955-7359db2e7e5e?q=80&w=1920&h=1080&auto=format&fit=crop"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/85 to-night/50" />

        <Container className="relative z-10">
          <p className="mono-label text-white/55">
            Booking <span className="text-brand">{booking.bookingNumber}</span>
          </p>
          <h1 className="mt-4 text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            Your booking
          </h1>
          <div className="mt-8 inline-flex flex-wrap overflow-hidden rounded-xl border border-white/15 bg-white/5 backdrop-blur">
            <div className="border-r border-white/15 px-5 py-3">
              <p className="mono-label text-white/50">Status</p>
              <p className="mt-1.5 flex items-center gap-2 font-medium">
                <StatusIcon className="h-4 w-4 text-brand" strokeWidth={2.5} />
                {status.label}
              </p>
            </div>
            <div className="px-5 py-3">
              <p className="mono-label text-white/50">Booked</p>
              <p className="mt-1.5 flex items-center gap-2 font-mono text-sm">
                <Clock className="h-4 w-4 text-white/60" strokeWidth={2.5} />
                {formatDate(booking.createdAt)}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
          <ScrollReveal>
            <h2 className="mono-label text-muted">Booking details</h2>
            <div className="mt-4 space-y-4">
              {lineItems.map(({ key, icon: Icon, category, image, title, description, meta, amount }) => (
                <Card key={key} className="flex gap-4 p-4 md:p-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg md:h-28 md:w-28">
                    <Image src={image} alt="" fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge className="gap-1">
                          <Icon className="h-3 w-3" strokeWidth={2.5} />
                          {category}
                        </Badge>
                      </div>
                      <p className="mt-2 text-lg font-semibold tracking-tight">{title}</p>
                      {description && (
                        <p className="mt-0.5 line-clamp-1 text-sm text-muted">{description}</p>
                      )}
                      <p className="mt-1 text-sm text-muted">{meta}</p>
                    </div>
                  </div>
                  <p className="shrink-0 self-start whitespace-nowrap font-semibold tabular-nums">{amount}</p>
                </Card>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <Card className="p-6 shadow-[0_30px_60px_-40px_rgb(23_19_15/0.45)]">
              <div className="mono-label flex items-center gap-2 text-muted">
                <Receipt className="h-4 w-4" />
                Payment summary
              </div>

              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span>{formatINR(booking.subtotal.toString())}</span>
                </div>
                {Number(booking.discountAmount) > 0 && (
                  <div className="flex justify-between text-muted">
                    <span>Discount {booking.coupon ? `(${booking.coupon.code})` : ""}</span>
                    <span>-{formatINR(booking.discountAmount.toString())}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <span>GST {gstPercent > 0 ? `(${gstPercent}%)` : ""}</span>
                  <span>{formatINR(booking.taxAmount.toString())}</span>
                </div>
              </div>

              <div className="mt-3 flex items-baseline justify-between border-t border-dashed border-ink/20 pt-4">
                <span className="text-sm text-muted">Total</span>
                <span className="text-3xl font-semibold tabular-nums tracking-tight">{formatINR(booking.totalAmount.toString())}</span>
              </div>

              {booking.status === "CONFIRMED" && paidRupees > 0 && (
                <div className="mt-3 space-y-1 rounded-lg border border-border bg-surface p-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">{balanceRupees > 0 ? "Token paid online" : "Paid online"}</span>
                    <span className="font-medium">{formatINR(paidRupees.toString())}</span>
                  </div>
                  {balanceRupees > 0 && (
                    <div className="flex justify-between font-semibold">
                      <span>Balance to pay in Bir</span>
                      <span className="text-brand">{formatINR(balanceRupees.toString())}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6">
                {booking.status === "PENDING" && (
                  <>
                    <PaymentPanel
                      bookingId={booking.id}
                      fullLabel={formatINR(totalRupees.toString())}
                      tokenLabel={dueNow < totalRupees ? formatINR(dueNow.toString()) : undefined}
                      balanceLabel={dueNow < totalRupees ? formatINR((totalRupees - dueNow).toString()) : undefined}
                      customer={{
                        name: booking.customerName,
                        email: booking.customerEmail,
                        phone: booking.customerPhone,
                      }}
                    />
                    <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-brand" />
                      Razorpay-secured — you&apos;re only charged once confirmed.
                    </p>
                  </>
                )}
                {booking.status === "CONFIRMED" && <BookingCelebration bookingId={booking.id} />}
                {(booking.status === "FAILED" || booking.status === "CANCELLED") && (
                  <p className="text-center text-sm text-muted">
                    This booking is {status.label.toLowerCase()}.
                  </p>
                )}
              </div>
            </Card>
          </ScrollReveal>
        </div>

        {booking.status === "COMPLETED" && reviewableTargets.length > 0 && (
          <ScrollReveal className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight">Leave a review</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {reviewableTargets.map((target) => (
                <LeaveReviewForm
                  key={target.targetType}
                  bookingId={booking.id}
                  targetType={target.targetType}
                  title={target.title}
                  existingReview={booking.reviews.find((r) => r.targetType === target.targetType)}
                />
              ))}
            </div>
          </ScrollReveal>
        )}
      </Container>
    </>
  );
}
