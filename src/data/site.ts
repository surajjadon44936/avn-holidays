import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "AVN Holidays",
  legalName: "AVN Holiday Networks",
  tagline: "Better Rates, Better Services, Better Memories.",
  address: "D-418, Brigade Sparkle, Industrial Layout, Vishweshwaranagar",
  city: "Mysore",
  pincode: "570 008",
  phones: [
    { label: "Office", number: "+918214242463" },
    { label: "Cell", number: "+919019601010" },
    { label: "Cell", number: "+919341663133" },
  ],
  emails: ["info@avnholidays.com", "aks2612@gmail.com"],
  whatsapp: "919019601010",
};

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/hotels", label: "Hotels & Resorts" },
  { href: "/packages", label: "Packages" },
  { href: "/car-rentals", label: "Car Rentals" },
  { href: "/destinations", label: "Cities & Destinations" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
] as const;

export const primaryPhone = "+919019601010";
export const primaryPhoneDisplay = "+91 90196 01010";
