"use client";

import { useState } from "react";
import type { Hotel } from "@/types";
import { HotelCard } from "./HotelCard";

interface HotelFilterGridProps {
  hotels: Hotel[];
}

export function HotelFilterGrid({ hotels }: HotelFilterGridProps) {
  const [destination, setDestination] = useState("all");
  const [category, setCategory] = useState("all");

  const destinations = ["all", ...Array.from(new Set(hotels.map((h) => h.destinationSlug)))];
  const destinationLabels: Record<string, string> = { all: "All destinations" };
  hotels.forEach((h) => {
    destinationLabels[h.destinationSlug] = h.destination;
  });

  const filtered = hotels.filter((h) => {
    if (destination !== "all" && h.destinationSlug !== destination) return false;
    if (category !== "all" && h.category !== category) return false;
    return true;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3">
        <select
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="rounded-full border border-sand bg-white px-4 py-2 text-sm outline-none focus:border-ocean"
          aria-label="Filter by destination"
        >
          {destinations.map((d) => (
            <option key={d} value={d}>
              {destinationLabels[d] ?? d}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-sand bg-white px-4 py-2 text-sm outline-none focus:border-ocean"
          aria-label="Filter by category"
        >
          <option value="all">All types</option>
          <option value="hotel">Hotels</option>
          <option value="resort">Resorts</option>
        </select>
        <span className="flex items-center text-sm text-charcoal-muted">
          {filtered.length} propert{filtered.length === 1 ? "y" : "ies"}
        </span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((hotel) => (
          <HotelCard key={hotel.slug} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}
