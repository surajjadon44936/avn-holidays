import Image from "next/image";
import { createMetadata } from "@/lib/seo";
import { carRentalCities } from "@/data/car-rentals";
import { images } from "@/data/images";
import { primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { IconCar, IconPhone } from "@/components/icons";

export const metadata = createMetadata({
  title: "Car Rentals",
  description: "Reliable car rentals and chauffeur services across Mysore, Bangalore, Kerala, Sikkim, and more.",
  path: "/car-rentals",
});

export default function CarRentalsPage() {
  return (
    <>
      <PageHero
        title="Car Rentals"
        subtitle="Experienced drivers, well-maintained vehicles, and transparent day rates — enquire for your city."
        image={images.misc.carRental}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {carRentalCities.map((city) => (
              <article
                key={city.slug}
                className={`overflow-hidden rounded-2xl bg-white shadow-warm ${!city.available ? "opacity-75" : ""}`}
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={city.image.src}
                    alt={city.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  {!city.available && (
                    <span className="absolute left-3 top-3 rounded-full bg-charcoal/80 px-3 py-1 text-xs text-white">
                      Coming soon
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <IconCar size={18} className="text-ocean" />
                    <h2 className="font-display text-xl font-semibold text-ocean">{city.city}</h2>
                  </div>
                  <p className="mt-2 text-sm text-charcoal-muted">{city.description}</p>
                  <p className="mt-3 text-sm">
                    <span className="text-charcoal-muted">Vehicles: </span>
                    {city.vehicleTypes.join(", ")}
                  </p>
                  {city.startingFrom && city.available && (
                    <p className="mt-2 font-semibold text-coral tabular-nums">From {city.startingFrom}</p>
                  )}
                  {city.available ? (
                    <Button href={`tel:${primaryPhone}`} className="mt-4 w-full" variant="outline">
                      <IconPhone size={16} />
                      Enquire
                    </Button>
                  ) : (
                    <p className="mt-4 text-sm italic text-charcoal-muted">
                      Placeholder — contact office for availability
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
            <p className="text-charcoal-muted">
              Don&apos;t see your city? Call us — we arrange vehicles across most tourist destinations in India.
            </p>
            <Button href={`tel:${primaryPhone}`} className="mt-4">
              <IconPhone size={18} />
              Call {primaryPhoneDisplay}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
