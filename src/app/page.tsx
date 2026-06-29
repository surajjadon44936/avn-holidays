import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { getFeaturedDestinations } from "@/data/destinations";
import { getFeaturedHotels } from "@/data/hotels";
import { getFeaturedPackages } from "@/data/packages";
import { testimonials } from "@/data/testimonials";
import { HeroSlider } from "@/components/home/HeroSlider";
import { SuperSaverClub } from "@/components/home/SuperSaverClub";
import { WhyAVN } from "@/components/home/WhyAVN";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { HotelCard } from "@/components/shared/HotelCard";
import { DestinationCard, PackageCard } from "@/components/shared/DestinationCard";
import { TestimonialCarousel } from "@/components/shared/Testimonials";
import { CTABand } from "@/components/shared/CTABand";
import { Button } from "@/components/ui/Button";

export const metadata = createMetadata({
  title: siteConfig.name,
  description: `${siteConfig.tagline} Book hotels, packages, and car rentals with AVN Holiday Networks — Mysore's trusted travel partner.`,
  path: "/",
});

export default function HomePage() {
  const featuredHotels = getFeaturedHotels().slice(0, 6);
  const featuredDestinations = getFeaturedDestinations().slice(0, 8);
  const featuredPackages = getFeaturedPackages().slice(0, 6);

  return (
    <>
      <HeroSlider />

      <SuperSaverClub />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Super Saver Club"
                title="Featured Hotels & Resorts"
                description="Agent rates on hand-picked properties — representative images shown; actual property photos available on enquiry."
              />
              <Button href="/hotels" variant="ghost" className="shrink-0">
                View all →
              </Button>
            </div>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredHotels.map((hotel, i) => (
              <ScrollReveal key={hotel.slug} delay={i * 0.05}>
                <HotelCard hotel={hotel} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Discover India"
                title="Popular Destinations"
                description="From Mysore's palaces to Andaman's reefs — explore our most-loved destinations."
              />
              <Button href="/destinations" variant="ghost" className="shrink-0">
                All destinations →
              </Button>
            </div>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((dest, i) => (
              <ScrollReveal key={dest.slug} delay={i * 0.05}>
                <DestinationCard destination={dest} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Curated circuits"
                title="Featured Packages"
                description="Ready-made itineraries across Karnataka, Kerala, Sikkim, and the Andamans."
              />
              <Button href="/packages" variant="ghost" className="shrink-0">
                All packages →
              </Button>
            </div>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((pkg, i) => (
              <ScrollReveal key={pkg.slug} delay={i * 0.05}>
                <PackageCard pkg={pkg} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <WhyAVN />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Guest stories"
              title="What travellers say"
              description="Real feedback from families and couples who've travelled with AVN Holidays."
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mx-auto mt-12 max-w-4xl">
            <TestimonialCarousel items={testimonials.slice(0, 5)} />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
