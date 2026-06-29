import Image from "next/image";
import type { ImageAsset } from "@/types";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: ImageAsset;
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-ocean-dark">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-charcoal/30" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-32 lg:px-8">
        <h1 className="font-display text-4xl font-semibold text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}
