import { createMetadata } from "@/lib/seo";
import { getTopLevelDestinations } from "@/data/destinations";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { DestinationCard } from "@/components/shared/DestinationCard";

export const metadata = createMetadata({
  title: "Cities & Destinations",
  description: "Explore destinations across Karnataka, Kerala, Tamil Nadu, Sikkim, Andaman, and more with AVN Holidays.",
  path: "/destinations",
});

export default function DestinationsPage() {
  const destinations = getTopLevelDestinations();

  return (
    <>
      <PageHero
        title="Cities & Destinations"
        subtitle="From garden-city Bangalore to the Andaman archipelago — find your next journey."
        image={images.destinations.coorg}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
