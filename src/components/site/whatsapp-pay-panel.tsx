"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";

// Bookings are paid on WhatsApp: "Pay now" opens a chat with the booking
// details already typed in, first to the main number and then — one tap
// later — to the second number, so both phones get it. Staff confirm the
// booking from the admin once the payment has come in.
const NUMBERS = [
  { wa: "919805338877", label: "+91 98053 38877" },
  { wa: "917018157169", label: "+91 70181 57169" },
] as const;

function waLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.13-2.9-7C17.18 3.03 14.7 2 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.55-3.7 8.24-8.25 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.4-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

export function WhatsAppPayPanel({ message, totalLabel }: { message: string; totalLabel: string }) {
  const [sent, setSent] = useState<boolean[]>(NUMBERS.map(() => false));
  const [primary, secondary] = NUMBERS;

  function mark(i: number) {
    setSent((s) => s.map((v, j) => (j === i ? true : v)));
  }

  return (
    <div>
      <a
        href={waLink(primary.wa, message)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => mark(0)}
        className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgb(37_211_102/0.8)] transition-colors hover:bg-[#1ebe5b]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Pay now · {totalLabel}
      </a>
      <p className="mt-2 text-center text-xs text-muted">
        Opens WhatsApp with your booking details filled in — we share the payment details there.
      </p>

      {sent[0] && (
        <div className="mt-5 rounded-lg border border-[#25D366]/30 bg-[#25D366]/[0.07] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <CircleCheck className="h-4 w-4 text-[#1ebe5b]" />
            Sent to {primary.label}? Now send it to our second number too:
          </p>
          <a
            href={waLink(secondary.wa, message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => mark(1)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-paper px-4 py-2.5 text-sm font-semibold text-[#128c4a] transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {sent[1] ? `Sent to ${secondary.label} ✓` : `Send to ${secondary.label}`}
          </a>
        </div>
      )}

      <p className="mt-5 border-t border-dashed border-ink/20 pt-4 text-center text-xs text-muted">
        Your booking is confirmed as soon as we receive the payment on WhatsApp.
      </p>
    </div>
  );
}
