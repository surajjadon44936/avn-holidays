"use client";

import { siteConfig } from "@/data/site";
import { IconPhone, IconWhatsApp } from "@/components/icons";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-4 z-40 flex flex-col gap-3 md:hidden">
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green text-white shadow-warm-lg transition-transform hover:scale-105"
      >
        <IconWhatsApp size={26} />
      </a>
      <a
        href={`tel:${siteConfig.phones[1].number}`}
        aria-label="Call AVN Holidays"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ocean text-white shadow-warm-lg transition-transform hover:scale-105"
      >
        <IconPhone size={24} />
      </a>
    </div>
  );
}
