"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Destination, TravelPackage } from "@/types";
import { cardHover, getSpringTransition } from "@/lib/motion";

export function DestinationCard({ destination }: { destination: Destination }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial="rest"
      whileHover={reducedMotion ? undefined : "hover"}
      variants={cardHover}
      transition={getSpringTransition(!!reducedMotion)}
      className="group overflow-hidden rounded-2xl bg-white shadow-warm"
    >
      <Link href={`/destinations/${destination.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
          <Image
            src={destination.image.src}
            alt={destination.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
          <div className="absolute bottom-0 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-sunset">{destination.region}</p>
            <h3 className="font-display text-2xl font-semibold text-white">{destination.name}</h3>
            <p className="mt-1 text-sm text-white/80">{destination.tagline}</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial="rest"
      whileHover={reducedMotion ? undefined : "hover"}
      variants={cardHover}
      transition={getSpringTransition(!!reducedMotion)}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-warm"
    >
      <Link href={`/packages/${pkg.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={pkg.image.src}
            alt={pkg.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute right-3 top-3 rounded-full bg-sunset px-3 py-1 text-xs font-semibold text-charcoal">
            {pkg.duration}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-semibold text-ocean">{pkg.name}</h3>
          <p className="mt-2 flex-1 text-sm text-charcoal-muted line-clamp-2">{pkg.description}</p>
          <p className="mt-4 text-sm font-medium text-coral">
            {pkg.destinations.slice(0, 3).join(" · ")}
            {pkg.destinations.length > 3 && " …"}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
