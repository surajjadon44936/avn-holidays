"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Hotel } from "@/types";
import { cardHover, getSpringTransition } from "@/lib/motion";

export function HotelCard({ hotel }: { hotel: Hotel }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial="rest"
      whileHover={reducedMotion ? undefined : "hover"}
      variants={cardHover}
      transition={getSpringTransition(!!reducedMotion)}
      className="group overflow-hidden rounded-2xl bg-white shadow-warm"
    >
      <Link href={`/hotels/${hotel.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={hotel.image.src}
            alt={hotel.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {hotel.isPlaceholderImage && (
            <span className="absolute left-3 top-3 rounded-full bg-charcoal/75 px-3 py-1 text-xs text-white">
              Representative image
            </span>
          )}
          {hotel.starRating && (
            <span className="absolute right-3 top-3 rounded-full bg-ocean px-3 py-1 text-xs font-medium text-white">
              {hotel.starRating}★
            </span>
          )}
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-coral">{hotel.destination}</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ocean group-hover:text-ocean-dark">
            {hotel.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-charcoal-muted">{hotel.description}</p>
        </div>
      </Link>
    </motion.article>
  );
}
