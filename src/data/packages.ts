import type { TravelPackage } from "@/types";
import { images } from "./images";

function placeholderItinerary(destinations: string[], nights: number) {
  return Array.from({ length: Math.min(nights, 5) }, (_, i) => ({
    day: i + 1,
    title: destinations[i] ?? destinations[destinations.length - 1] ?? "Travel day",
    description:
      "Detailed day-by-day itinerary to be confirmed with your AVN travel consultant. Includes transfers, sightseeing, and accommodation as per package inclusions.",
  }));
}

export const packages: TravelPackage[] = [
  {
    slug: "andaman-7n-8d",
    name: "Andaman Islands",
    duration: "7 Nights / 8 Days",
    nights: 7,
    days: 8,
    destinations: ["Port Blair", "Havelock", "Neil Island"],
    description:
      "Discover the emerald Andaman archipelago — Cellular Jail history in Port Blair, Radhanagar Beach on Havelock, and the unhurried charm of Neil Island. Ferry transfers, curated stays, and snorkelling opportunities included.",
    highlights: ["Cellular Jail light & sound", "Radhanagar Beach", "Elephant Beach snorkelling", "Neil Island cycling"],
    image: images.packages.andaman,
    featured: true,
    itinerary: placeholderItinerary(["Port Blair arrival", "Port Blair sightseeing", "Havelock", "Havelock beach day", "Neil Island", "Return Port Blair", "Departure"], 7),
  },
  {
    slug: "bangalore-mysore-coorg-kabini-7n-8d",
    name: "Bangalore – Mysore – Coorg – Kabini – Bangalore",
    duration: "7 Nights / 8 Days",
    nights: 7,
    days: 8,
    destinations: ["Bangalore", "Mysore", "Coorg", "Kabini"],
    description:
      "The classic Karnataka circuit — garden city Bangalore, royal Mysore, misty Coorg coffee country, and wildlife at Kabini before returning to Bangalore.",
    highlights: ["Mysore Palace", "Coorg plantations", "Kabini wildlife safari", "Heritage & nature"],
    image: images.packages.karnataka,
    featured: true,
    itinerary: placeholderItinerary(["Bangalore", "Mysore", "Coorg", "Kabini", "Coorg", "Mysore", "Bangalore"], 7),
  },
  {
    slug: "kerala-grand-8n-9d",
    name: "Cochin – Munnar – Thekkady – Alleppey – Kovalam – Thiruvananthapuram",
    duration: "8 Nights / 9 Days",
    nights: 8,
    days: 9,
    destinations: ["Cochin", "Munnar", "Thekkady", "Alleppey", "Kovalam", "Thiruvananthapuram"],
    description:
      "The grand Kerala traverse — from Fort Kochi's spice heritage through hill stations, wildlife, backwaters, and the beaches of Kovalam before departure from the capital.",
    highlights: ["Houseboat cruise", "Munnar tea gardens", "Periyar sanctuary", "Kovalam beaches"],
    image: images.packages.kerala,
    featured: true,
    itinerary: placeholderItinerary(["Cochin", "Munnar", "Thekkady", "Alleppey", "Kovalam", "Kovalam", "Thiruvananthapuram", "Departure"], 8),
  },
  {
    slug: "kerala-classic-6n-7d",
    name: "Cochin – Munnar – Thekkady – Alleppey – Cochin",
    duration: "6 Nights / 7 Days",
    nights: 6,
    days: 7,
    destinations: ["Cochin", "Munnar", "Thekkady", "Alleppey"],
    description:
      "A compact Kerala classic covering hills, wildlife, and backwaters with return to Cochin — ideal for a week-long escape.",
    highlights: ["Tea country", "Spice plantations", "Houseboat night", "Fort Kochi"],
    image: images.packages.kerala,
    featured: true,
    itinerary: placeholderItinerary(["Cochin", "Munnar", "Thekkady", "Alleppey", "Alleppey houseboat", "Cochin"], 6),
  },
  {
    slug: "cochin-munnar-3n-4d",
    name: "Cochin – Munnar – Cochin",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    destinations: ["Cochin", "Munnar"],
    description:
      "A short hill-station break — two nights in Munnar's tea country with Cochin bookends for easy flights.",
    highlights: ["Tea estate visits", "Eravikulam National Park", "Fort Kochi"],
    image: images.packages.kerala,
    itinerary: placeholderItinerary(["Cochin", "Munnar", "Munnar", "Cochin"], 3),
  },
  {
    slug: "cochin-munnar-thekkady-5n-6d",
    name: "Cochin – Munnar – Thekkady – Cochin",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    destinations: ["Cochin", "Munnar", "Thekkady"],
    description:
      "Hills and jungle in one week — Munnar's tea terraces followed by Thekkady's Periyar Wildlife Sanctuary.",
    highlights: ["Plantation walks", "Wildlife sanctuary", "Spice garden tours"],
    image: images.packages.kerala,
    itinerary: placeholderItinerary(["Cochin", "Munnar", "Munnar", "Thekkady", "Thekkady", "Cochin"], 5),
  },
  {
    slug: "bangalore-coorg-kabini-5n-6d",
    name: "Bangalore – Coorg – Kabini – Bangalore",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    destinations: ["Bangalore", "Coorg", "Kabini"],
    description:
      "Coffee country and wildlife — Coorg's plantation retreats paired with a Kabini safari experience.",
    highlights: ["Coffee estates", "Abbey Falls", "Kabini river safari", "Elephant sightings"],
    image: images.packages.karnataka,
    featured: true,
    itinerary: placeholderItinerary(["Bangalore", "Coorg", "Coorg", "Kabini", "Kabini", "Bangalore"], 5),
  },
  {
    slug: "sikkim-extended-7n-8d",
    name: "Gangtok (3N) / Lachen (1N) / Lachung (1N) / Pelling (2N)",
    duration: "7 Nights / 8 Days",
    nights: 7,
    days: 8,
    destinations: ["Gangtok", "Lachen", "Lachung", "Pelling"],
    description:
      "The complete Sikkim experience — capital Gangtok, high-altitude Lachen and Lachung valleys, and Kanchenjunga views from Pelling.",
    highlights: ["Tsomgo Lake", "Yumthang Valley", "Kanchenjunga views", "Monastery visits"],
    image: images.packages.sikkim,
    featured: true,
    itinerary: placeholderItinerary(["Gangtok", "Gangtok", "Gangtok", "Lachen", "Lachung", "Pelling", "Pelling"], 7),
  },
  {
    slug: "sikkim-north-5n-6d",
    name: "Gangtok (3N) / Lachen (1N) / Lachung (1N)",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    destinations: ["Gangtok", "Lachen", "Lachung"],
    description:
      "North Sikkim adventure — Gangtok base with excursions to Lachen and the flower-filled Yumthang Valley near Lachung.",
    highlights: ["North Sikkim permit", "Yumthang Valley", "Gurudongmar Lake option", "MG Marg"],
    image: images.packages.sikkim,
    itinerary: placeholderItinerary(["Gangtok", "Gangtok", "Gangtok", "Lachen", "Lachung"], 5),
  },
  {
    slug: "sikkim-lachung-5n-6d",
    name: "Gangtok (3N) / Lachung (2N)",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    destinations: ["Gangtok", "Lachung"],
    description:
      "Focus on Lachung's valley beauty with a comfortable Gangtok stay — ideal when North Sikkim is the priority.",
    highlights: ["Yumthang Valley", "Zero Point option", "Rumtek Monastery", "Local cuisine"],
    image: images.packages.sikkim,
    itinerary: placeholderItinerary(["Gangtok", "Gangtok", "Gangtok", "Lachung", "Lachung"], 5),
  },
  {
    slug: "sikkim-pelling-5n-6d",
    name: "Gangtok (3N) / Pelling (2N)",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    destinations: ["Gangtok", "Pelling"],
    description:
      "West Sikkim's mountain panoramas — Gangtok's urban charm followed by Pelling's Kanchenjunga vistas and ancient monasteries.",
    highlights: ["Pemayangtse Monastery", "Skywalk Pelling", "Tsomgo Lake", "Kanchenjunga sunrise"],
    image: images.packages.sikkim,
    itinerary: placeholderItinerary(["Gangtok", "Gangtok", "Gangtok", "Pelling", "Pelling"], 5),
  },
];

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getFeaturedPackages(): TravelPackage[] {
  return packages.filter((p) => p.featured);
}
