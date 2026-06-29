"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { images } from "@/data/images";
import { primaryPhone, primaryPhoneDisplay, siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { IconPhone } from "@/components/icons";

const slides = [
  {
    image: images.hero.keralaBackwaters,
    title: "Kerala's timeless backwaters",
    subtitle: "Houseboats, spice trails, and coastal calm",
  },
  {
    image: images.hero.mysorePalace,
    title: "Royal Mysore & beyond",
    subtitle: "Heritage circuits from our home city",
  },
  {
    image: images.hero.coorgHills,
    title: "Coorg's misty highlands",
    subtitle: "Coffee estates and plantation retreats",
  },
  {
    image: images.hero.andamanBeach,
    title: "Andaman island escapes",
    subtitle: "Turquoise waters, coral reefs, pure wonder",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const slide = slides[index];

  return (
    <section className="relative h-[min(92vh,820px)] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 1 }}
          className="absolute inset-0"
        >
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`object-cover ${!reducedMotion ? "animate-ken-burns" : ""}`}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-charcoal/20" />

      <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-20 pt-32 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-sunset"
          >
            {siteConfig.legalName}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-white md:text-6xl"
          >
            {slide.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl text-lg text-white/85"
          >
            {slide.subtitle}. {siteConfig.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button href={`tel:${primaryPhone}`} variant="secondary">
              <IconPhone size={18} />
              Call {primaryPhoneDisplay}
            </Button>
            <Button href="/packages" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
              View Packages
            </Button>
          </motion.div>

          <div className="mt-10 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-sunset" : "w-4 bg-white/40"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
