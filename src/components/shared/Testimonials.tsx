"use client";

import { useState } from "react";
import type { Testimonial } from "@/types";
import { ScrollReveal } from "./ScrollReveal";

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];

  return (
    <div className="relative">
      <ScrollReveal>
        <blockquote className="rounded-3xl bg-white p-8 shadow-warm-lg md:p-12">
          <p className="font-display text-xl leading-relaxed text-charcoal md:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </p>
          <footer className="mt-6 flex items-center justify-between">
            <div>
              <cite className="not-italic font-semibold text-ocean">{current.name}</cite>
              <p className="text-sm text-charcoal-muted">
                {current.location}
                {current.trip && ` · ${current.trip}`}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-ocean hover:bg-sand"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((i) => (i + 1) % items.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-ocean hover:bg-sand"
              >
                →
              </button>
            </div>
          </footer>
        </blockquote>
      </ScrollReveal>
      <div className="mt-4 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-ocean" : "w-2 bg-sand"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function TestimonialGrid({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((t, i) => (
        <ScrollReveal key={t.id} delay={i * 0.05}>
          <article className="h-full rounded-2xl bg-white p-6 shadow-warm">
            <p className="leading-relaxed text-charcoal">&ldquo;{t.quote}&rdquo;</p>
            <footer className="mt-4 border-t border-sand pt-4">
              <p className="font-semibold text-ocean">{t.name}</p>
              <p className="text-sm text-charcoal-muted">
                {t.location}
                {t.trip && ` · ${t.trip}`}
              </p>
            </footer>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
