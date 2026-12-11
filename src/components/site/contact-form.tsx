"use client";

import { useState, useTransition } from "react";
import { User, Mail, Phone, MessageSquare } from "lucide-react";
import { AuthInput } from "./auth-input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const EMPTY_FORM = { name: "", email: "", phone: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { error: showError } = useToast();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await res.json();
      if (!res.ok || !body.success) {
        const message = body.error?.message ?? "Could not send your message. Please try again.";
        setError(message);
        showError(message);
        return;
      }
      setSent(true);
      setForm(EMPTY_FORM);
    });
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-ink/10 bg-paper p-8">
        <p className="mono-label text-brand">Message sent</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">Thanks — we&apos;ve got it.</h3>
        <p className="mt-2 text-muted">
          We&apos;ll get back to you shortly. For anything urgent, call us directly at{" "}
          <a href="tel:+919805338877" className="font-medium text-brand hover:underline">
            +91 98053 38877
          </a>
          .
        </p>
        <Button className="mt-6" variant="ghost" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <AuthInput
        label="Name"
        icon={User}
        type="text"
        required
        value={form.name}
        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        placeholder="Your name"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <AuthInput
          label="Email"
          icon={Mail}
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="you@example.com"
        />
        <AuthInput
          label="Phone (optional)"
          icon={Phone}
          type="tel"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          placeholder="Your number"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mono-label text-muted">
          Message
        </label>
        <div className="relative mt-2">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted" />
          <textarea
            id="contact-message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder="How can we help?"
            className="w-full rounded-lg border border-ink/15 bg-paper py-3 pl-10 pr-3 text-base outline-none transition-colors focus:border-brand focus:ring-4 focus:ring-brand/15 sm:text-sm"
          />
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
