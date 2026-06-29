import { createMetadata } from "@/lib/seo";
import { hotels } from "@/data/hotels";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { HotelFilterGrid } from "@/components/shared/HotelFilterGrid";

export const metadata = createMetadata({
  title: "Hotels & Resorts",
  description: "Browse AVN Holidays' hand-picked hotels and resorts with Super Saver Club agent rates across India.",
  path: "/hotels",
});

export default function HotelsPage() {
  return (
    <>
      <PageHero
        title="Hotels & Resorts"
        subtitle="Super Saver Club agent rates on curated properties — representative images shown for each hotel."
        image={images.hotels.genericResort}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <HotelFilterGrid hotels={hotels} />
        </div>
      </section>
    </>
  );
}
