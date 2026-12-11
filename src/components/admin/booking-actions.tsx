"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";

export function BookingActions({ bookingId, status }: { bookingId: string; status: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function cancel() {
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/admin/bookings/${bookingId}/cancel`, { method: "POST" });
      const body = await res.json();
      if (!res.ok || !body.success) {
        setError(body.error?.message ?? "Could not cancel booking.");
        return;
      }
      router.refresh();
    });
  }

  function refund() {
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/admin/bookings/${bookingId}/refund`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const body = await res.json();
      if (!res.ok || !body.success) {
        setError(body.error?.message ?? "Could not initiate refund.");
        return;
      }
      router.refresh();
    });
  }

  function confirmPaid() {
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/admin/bookings/${bookingId}/confirm`, { method: "POST" });
      const body = await res.json();
      if (!res.ok || !body.success || body.data?.confirmed === false) {
        setError(body.data?.reason ?? body.error?.message ?? "Could not confirm booking.");
        return;
      }
      router.refresh();
    });
  }

  function complete() {
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/admin/bookings/${bookingId}/complete`, { method: "POST" });
      const body = await res.json();
      if (!res.ok || !body.success) {
        setError(body.error?.message ?? "Could not mark booking completed.");
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {status === "PENDING" && (
          <Button size="sm" disabled={isPending} onClick={confirmPaid}>
            Confirm — paid on WhatsApp
          </Button>
        )}
        {(status === "PENDING" || status === "CONFIRMED") && (
          <Button variant="danger" size="sm" disabled={isPending} onClick={cancel}>
            Cancel booking
          </Button>
        )}
        {status === "CONFIRMED" && (
          <Button variant="ghost" size="sm" disabled={isPending} onClick={refund}>
            Refund payment
          </Button>
        )}
        {status === "CONFIRMED" && (
          <Button size="sm" disabled={isPending} onClick={complete}>
            Mark completed
          </Button>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
