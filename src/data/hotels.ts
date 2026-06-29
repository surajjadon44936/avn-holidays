import type { Hotel } from "@/types";
import { images } from "./images";

export const hotels: Hotel[] = [
  {
    slug: "the-tall-trees-munnar",
    name: "The Tall Trees",
    destination: "Munnar",
    destinationSlug: "munnar",
    category: "resort",
    starRating: 4,
    description:
      "A plantation-era resort set among Munnar's tea gardens, The Tall Trees offers cottage-style accommodation with valley views and forest trails on the doorstep.",
    amenities: ["Restaurant", "Nature walks", "Campfire", "Room service"],
    image: images.hotels.genericHill,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "xandari-pearl-beach-resort",
    name: "Xandari Pearl Beach Resort",
    destination: "Mararikulam",
    destinationSlug: "mararikulam",
    category: "resort",
    starRating: 5,
    description:
      "A boutique beach resort on Marari's quiet shores, blending Kerala architecture with contemporary comfort and direct beach access.",
    amenities: ["Beach access", "Spa", "Pool", "Restaurant"],
    image: images.hotels.genericBeach,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "radisson-blu-plaza",
    name: "Radisson Blu Plaza Hotel",
    destination: "Bangalore",
    destinationSlug: "bangalore",
    category: "hotel",
    starRating: 5,
    description:
      "A centrally located business hotel in Bangalore with modern rooms, multiple dining options, and easy access to the city's tech corridors and attractions.",
    amenities: ["Pool", "Fitness centre", "Restaurant", "Business centre"],
    image: images.hotels.genericHotel,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "windflower-spa-resorts-mysore",
    name: "Windflower Spa & Resorts",
    destination: "Mysore",
    destinationSlug: "mysore",
    category: "resort",
    starRating: 4,
    description:
      "Set near Mysore's outskirts, Windflower offers spa-focused retreats with landscaped gardens and a tranquil atmosphere ideal for post-sightseeing relaxation.",
    amenities: ["Spa", "Pool", "Restaurant", "Yoga"],
    image: images.hotels.genericResort,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "hoysala-village-resort",
    name: "Hoysala Village Resort",
    destination: "Hassan",
    destinationSlug: "hassan",
    category: "resort",
    starRating: 4,
    description:
      "A heritage-themed resort near Hassan, designed as a base for exploring Belur and Halebidu with village-style cottages and traditional Karnataka hospitality.",
    amenities: ["Restaurant", "Heritage walks", "Cultural programmes", "Pool"],
    image: images.hotels.genericResort,
    isPlaceholderImage: true,
  },
  {
    slug: "hotel-sinclairs",
    name: "Hotel Sinclairs",
    destination: "Port Blair",
    destinationSlug: "port-blair",
    category: "hotel",
    starRating: 3,
    description:
      "A well-established hotel in Port Blair with harbour views, comfortable rooms, and a convenient location for Cellular Jail and ferry terminals.",
    amenities: ["Restaurant", "Harbour views", "Travel desk", "Wi-Fi"],
    image: images.hotels.genericHotel,
    isPlaceholderImage: true,
  },
  {
    slug: "java-rain-resort",
    name: "Java Rain Resort",
    destination: "Chikmagalur",
    destinationSlug: "chikmagalur",
    category: "resort",
    starRating: 4,
    description:
      "Perched on a coffee estate in Chikmagalur, Java Rain offers villa-style rooms with plantation views, infinity pool, and farm-to-table dining.",
    amenities: ["Infinity pool", "Coffee estate tours", "Restaurant", "Spa"],
    image: images.hotels.genericHill,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "uday-samudra-leisure-beach-hotel",
    name: "Uday Samudra Leisure Beach Hotel & Spa",
    destination: "Kovalam",
    destinationSlug: "kovalam",
    category: "resort",
    starRating: 4,
    description:
      "A beachfront resort at Kovalam with Ayurvedic spa, multiple pools, and direct access to the crescent shoreline of the Arabian Sea.",
    amenities: ["Beach access", "Ayurveda spa", "Pool", "Restaurant"],
    image: images.hotels.genericBeach,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "the-elephant-court",
    name: "The Elephant Court",
    destination: "Thekkady",
    destinationSlug: "thekkady",
    category: "resort",
    starRating: 4,
    description:
      "A jungle-themed resort near Periyar Wildlife Sanctuary with spacious rooms, landscaped grounds, and easy access to sanctuary activities.",
    amenities: ["Restaurant", "Pool", "Nature walks", "Travel desk"],
    image: images.hotels.genericHill,
    isPlaceholderImage: true,
  },
  {
    slug: "manor-backwater-resort",
    name: "Manor Backwater Resort",
    destination: "Kumarakom",
    destinationSlug: "kumarakom",
    category: "resort",
    starRating: 4,
    description:
      "A backwater-facing resort on Vembanad Lake with traditional Kerala architecture, houseboat booking services, and serene lake views.",
    amenities: ["Lake views", "Houseboat desk", "Restaurant", "Ayurveda"],
    image: images.hotels.genericBackwater,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "backwater-ripples",
    name: "Backwater Ripples",
    destination: "Kumarakom",
    destinationSlug: "kumarakom",
    category: "resort",
    starRating: 3,
    description:
      "A budget-friendly backwater resort offering cottage accommodation, canoe rides, and authentic Kerala meals by the water's edge.",
    amenities: ["Canoe rides", "Restaurant", "Lake access", "Village tours"],
    image: images.hotels.genericBackwater,
    isPlaceholderImage: true,
  },
  {
    slug: "sharoy-resort",
    name: "Sharoy Resort",
    destination: "Wayanad",
    destinationSlug: "wayanad",
    category: "resort",
    starRating: 4,
    description:
      "Nestled in Wayanad's highlands, Sharoy Resort offers panoramic valley views, nature trails, and a peaceful retreat amid rainforest surroundings.",
    amenities: ["Valley views", "Nature trails", "Restaurant", "Bonfire"],
    image: images.hotels.genericHill,
    isPlaceholderImage: true,
  },
  {
    slug: "paddington-resort-spa",
    name: "Paddington Resort & Spa",
    destination: "Coorg",
    destinationSlug: "coorg",
    category: "resort",
    starRating: 4,
    description:
      "A plantation resort in Coorg with colonial charm, spa facilities, and estate walks through coffee and spice plantations.",
    amenities: ["Spa", "Plantation walks", "Pool", "Restaurant"],
    image: images.hotels.genericHill,
    featured: true,
    isPlaceholderImage: true,
  },
  {
    slug: "isola-di-cocco",
    name: "Isola Di Cocco",
    destination: "Poovar",
    destinationSlug: "poovar",
    category: "resort",
    starRating: 4,
    description:
      "A floating island resort at Poovar where backwater cottages connect by bridges, offering a unique estuary experience at Kerala's southern tip.",
    amenities: ["Estuary cruises", "Pool", "Restaurant", "Ayurveda"],
    image: images.hotels.genericBeach,
    isPlaceholderImage: true,
  },
  {
    slug: "the-wild-corridor",
    name: "The Wild Corridor",
    destination: "Thekkady",
    destinationSlug: "thekkady",
    category: "resort",
    starRating: 4,
    description:
      "An eco-conscious jungle lodge near Thekkady with treehouse and cottage options, designed for wildlife enthusiasts and nature lovers.",
    amenities: ["Treehouse rooms", "Nature guides", "Restaurant", "Trekking"],
    image: images.hotels.genericHill,
    isPlaceholderImage: true,
  },
  {
    slug: "hotel-sandra-palace",
    name: "Hotel Sandra Palace",
    destination: "Mysore",
    destinationSlug: "mysore",
    category: "hotel",
    starRating: 3,
    description:
      "A comfortable city hotel in Mysore with easy access to the palace, markets, and major sightseeing points — ideal for budget-conscious travellers.",
    amenities: ["Restaurant", "Travel desk", "Wi-Fi", "Parking"],
    image: images.hotels.genericHotel,
    isPlaceholderImage: true,
  },
];

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export function getFeaturedHotels(): Hotel[] {
  return hotels.filter((h) => h.featured);
}

export function getHotelsByDestination(slug: string): Hotel[] {
  return hotels.filter((h) => h.destinationSlug === slug);
}
