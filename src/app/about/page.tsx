import Image from "next/image";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CTABand } from "@/components/shared/CTABand";

export const metadata = createMetadata({
  title: "About Us",
  description: "Learn about AVN Holiday Networks — Mysore-based travel agency offering Super Saver Club rates since decades of trusted service.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About AVN Holidays"
        subtitle={siteConfig.tagline}
        image={images.misc.about}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:px-8">
          <ScrollReveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-warm-lg">
              <Image
                src={images.misc.about.src}
                alt={images.misc.about.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-3xl font-semibold text-ocean">Mysore roots, nationwide reach</h2>
            <div className="mt-6 space-y-4 text-charcoal-muted leading-relaxed">
              <p>
                {siteConfig.legalName} is a Mysore-based travel agency built on relationships — with hoteliers,
                drivers, and the families who return year after year. From our office in Vishweshwaranagar, we
                craft holidays across South India, the Northeast, the Himalayas, and the Andaman Islands.
              </p>
              <p>
                Our Super Saver Club is what sets us apart: we pass agent hotel and resort rates directly to
                you. No inflated online markups, no anonymous booking engines — just a phone call to a travel
                expert who knows the properties personally.
              </p>
              <p>
                Whether it is a Coorg honeymoon, a Kerala backwater circuit, or a Sikkim family adventure,
                AVN handles hotels, transport, and itineraries with the care of a neighbour who happens to know
                every great stay in the region.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-ocean">Why travellers choose us</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stat: "500+", label: "Partner properties" },
              { stat: "20+", label: "Destinations" },
              { stat: "11", label: "Curated packages" },
              { stat: "3", label: "Regional offices" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white p-6 text-center shadow-warm">
                <p className="font-display text-4xl font-bold text-ocean tabular-nums">{item.stat}</p>
                <p className="mt-2 text-sm text-charcoal-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
