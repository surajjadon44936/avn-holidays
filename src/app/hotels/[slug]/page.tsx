import { notFound } from "next/navigation";
import Image from "next/image";
import { createMetadata } from "@/lib/seo";
import { hotels, getHotelBySlug } from "@/data/hotels";
import { primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { IconBed, IconMapPin, IconPhone } from "@/components/icons";

export async function generateStaticParams() {
  return hotels.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) return {};
  return createMetadata({
    title: hotel.name,
    description: hotel.description,
    path: `/hotels/${slug}`,
  });
}

export default async function HotelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) notFound();

  return (
    <>
      <section className="relative">
        <div className="relative aspect-[21/9] max-h-[480px] w-full overflow-hidden">
          <Image
            src={hotel.image.src}
            alt={hotel.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
          {hotel.isPlaceholderImage && (
            <span className="absolute left-4 top-24 rounded-full bg-charcoal/80 px-4 py-2 text-sm text-white">
              Representative image — not this specific property
            </span>
          )}
        </div>
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-coral">{hotel.destination}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ocean">{hotel.name}</h1>
          {hotel.starRating && (
            <p className="mt-2 text-charcoal-muted">{hotel.starRating}-star {hotel.category}</p>
          )}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-charcoal-muted">{hotel.description}</p>
            <h2 className="mt-8 font-display text-xl font-semibold text-ocean">Amenities</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {hotel.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2 text-charcoal-muted">
                  <IconBed size={16} className="text-coral" />
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={`tel:${primaryPhone}`}>
                <IconPhone size={18} />
                Call {primaryPhoneDisplay}
              </Button>
              <Button href={`/destinations/${hotel.destinationSlug}`} variant="outline">
                <IconMapPin size={18} />
                Explore {hotel.destination}
              </Button>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-warm-lg">
            <h2 className="font-display text-xl font-semibold text-ocean">Enquire about this property</h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Get Super Saver Club rates and availability for {hotel.name}.
            </p>
            <div className="mt-6">
              <EnquiryForm subject="Hotel Enquiry" contextLabel={hotel.name} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
