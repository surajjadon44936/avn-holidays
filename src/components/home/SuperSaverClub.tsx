"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import Image from "next/image";

export function SuperSaverClub() {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const target = 500;

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 2000;
        const startTime = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          setCount(Math.floor(progress * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const displayCount = reducedMotion ? target : count;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:px-8">
        <ScrollReveal>
          <div ref={ref} className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-warm-lg">
            <Image
              src={images.misc.superSaver.src}
              alt={images.misc.superSaver.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ocean/60 to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 px-6 py-4 shadow-warm">
              <p className="font-display text-4xl font-bold text-ocean tabular-nums">{displayCount}+</p>
              <p className="text-sm text-charcoal-muted">Partner properties nationwide</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <SectionHeading
            eyebrow="Our USP"
            title="Super Saver Club"
            description="AVN Holidays passes agent hotel and resort rates directly to you — the same negotiated prices travel professionals enjoy, without the markup. Better rooms, better locations, better memories."
          />
          <ul className="mt-8 space-y-4">
            {[
              "Agent rates on hotels & resorts across India",
              "No online payment required — speak to a travel expert",
              "Customised itineraries for families, couples & groups",
              "Trusted drivers and ground support from Mysore",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-charcoal-muted">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-coral" />
                {item}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
