"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface EnquiryFormProps {
  subject?: string;
  contextLabel?: string;
}

export function EnquiryForm({ subject = "General Enquiry", contextLabel }: EnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    travelDates: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, subject, context: contextLabel }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "", travelDates: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-green/10 p-8 text-center">
        <p className="font-display text-xl font-semibold text-green">Thank you!</p>
        <p className="mt-2 text-charcoal-muted">
          We&apos;ve received your enquiry and will call you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {contextLabel && (
        <p className="text-sm text-charcoal-muted">
          Enquiring about: <span className="font-medium text-ocean">{contextLabel}</span>
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-charcoal">Full name</span>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-charcoal">Phone</span>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium text-charcoal">Email</span>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mt-1 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-charcoal">Preferred travel dates</span>
        <input
          type="text"
          placeholder="e.g. March 2026"
          value={form.travelDates}
          onChange={(e) => setForm({ ...form, travelDates: e.target.value })}
          className="mt-1 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-charcoal">Message</span>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20"
        />
      </label>
      {status === "error" && (
        <p className="text-sm text-coral">Something went wrong. Please call us directly.</p>
      )}
      <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? "Sending…" : "Send Enquiry"}
      </Button>
    </form>
  );
}
