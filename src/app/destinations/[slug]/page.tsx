import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { getHotelsByDestination } from "@/data/hotels";
import { getFeaturedPackages } from "@/data/packages";
import { primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { HotelCard } from "@/components/shared/HotelCard";
import { Button } from "@/components/ui/Button";
import { IconMapPin, IconPhone } from "@/components/icons";

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return {};
  return createMetadata({
    title: dest.name,
    description: dest.description,
    path: `/destinations/${slug}`,
  });
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const hotels = getHotelsByDestination(slug);
  const childDestinations = destinations.filter((d) => d.parentSlug === slug);
  const relatedPackages = getFeaturedPackages().filter((p) =>
    p.destinations.some((d) => d.toLowerCase().includes(destination.name.toLowerCase().split(" ")[0]))
  ).slice(0, 3);

  return (
    <>
      <section className="relative">
        <div className="relative aspect-[21/9] max-h-[480px] w-full overflow-hidden">
          <Image
            src={destination.image.src}
            alt={destination.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-charcoal/20" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-coral">{destination.region}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ocean">{destination.name}</h1>
          <p className="mt-2 text-lg text-charcoal-muted">{destination.tagline}</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <p className="text-lg leading-relaxed text-charcoal-muted">{destination.description}</p>
              <h2 className="mt-8 font-display text-xl font-semibold text-ocean">Highlights</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-charcoal-muted">
                    <IconMapPin size={14} className="text-coral" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {childDestinations.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-ocean">Islands & sub-destinations</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {childDestinations.map((child) => (
                    <Link
                      key={child.slug}
                      href={`/destinations/${child.slug}`}
                      className="rounded-xl bg-white p-4 shadow-warm transition-transform hover:-translate-y-1"
                    >
                      <p className="font-medium text-ocean">{child.name}</p>
                      <p className="mt-1 text-sm text-charcoal-muted">{child.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {hotels.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-ocean">Hotels & Resorts in {destination.name}</h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {hotels.map((hotel) => (
                    <HotelCard key={hotel.slug} hotel={hotel} />
                  ))}
                </div>
              </div>
            )}

            {relatedPackages.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-ocean">Related packages</h2>
                <ul className="mt-4 space-y-2">
                  {relatedPackages.map((pkg) => (
                    <li key={pkg.slug}>
                      <Link href={`/packages/${pkg.slug}`} className="text-ocean hover:text-coral">
                        {pkg.name} — {pkg.duration}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Button href={`tel:${primaryPhone}`}>
              <IconPhone size={18} />
              Call {primaryPhoneDisplay}
            </Button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-warm-lg h-fit">
            <h2 className="font-display text-xl font-semibold text-ocean">Plan a trip to {destination.name}</h2>
            <div className="mt-6">
              <EnquiryForm subject="Destination Enquiry" contextLabel={destination.name} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
