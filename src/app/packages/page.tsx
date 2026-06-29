import { createMetadata } from "@/lib/seo";
import { packages } from "@/data/packages";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { PackageCard } from "@/components/shared/DestinationCard";

export const metadata = createMetadata({
  title: "Tour Packages",
  description: "Curated tour packages across Karnataka, Kerala, Sikkim, and the Andaman Islands from AVN Holidays.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <PageHero
        title="Tour Packages"
        subtitle="Ready-made itineraries with flexible customisation — call us for Super Saver Club pricing."
        image={images.packages.kerala}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
