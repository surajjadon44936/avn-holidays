import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { hotels } from "@/data/hotels";
import { packages } from "@/data/packages";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://avnholidays.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/hotels",
    "/packages",
    "/car-rentals",
    "/destinations",
    "/testimonials",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const hotelPages = hotels.map((h) => ({
    url: `${baseUrl}/hotels/${h.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const packagePages = packages.map((p) => ({
    url: `${baseUrl}/packages/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const destinationPages = destinations.map((d) => ({
    url: `${baseUrl}/destinations/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...hotelPages, ...packagePages, ...destinationPages];
}
