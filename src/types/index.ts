export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: {
    photographer: string;
    sourceUrl: string;
    license: string;
  };
}

export interface Destination {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: ImageAsset;
  featured?: boolean;
  parentSlug?: string;
}

export interface Hotel {
  slug: string;
  name: string;
  destination: string;
  destinationSlug: string;
  category: "hotel" | "resort";
  starRating?: number;
  description: string;
  amenities: string[];
  image: ImageAsset;
  featured?: boolean;
  isPlaceholderImage?: boolean;
}

export interface PackageDay {
  day: number;
  title: string;
  description: string;
}

export interface TravelPackage {
  slug: string;
  name: string;
  duration: string;
  nights: number;
  days: number;
  destinations: string[];
  description: string;
  highlights: string[];
  image: ImageAsset;
  itinerary: PackageDay[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  trip?: string;
}

export interface CarRentalCity {
  slug: string;
  city: string;
  description: string;
  vehicleTypes: string[];
  startingFrom?: string;
  available: boolean;
  image: ImageAsset;
}

export interface ContactRep {
  city: string;
  name: string;
  phone: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  address: string;
  city: string;
  pincode: string;
  phones: { label: string; number: string }[];
  emails: string[];
  whatsapp: string;
}
