import { createMetadata } from "@/lib/seo";
import { testimonials } from "@/data/testimonials";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { TestimonialGrid } from "@/components/shared/Testimonials";
import { CTABand } from "@/components/shared/CTABand";

export const metadata = createMetadata({
  title: "Testimonials",
  description: "Read what AVN Holidays travellers say about their trips across India.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Guest Testimonials"
        subtitle="Real stories from families and couples who've travelled with AVN Holiday Networks."
        image={images.destinations.coorg}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <TestimonialGrid items={testimonials} />
        </div>
      </section>
      <CTABand />
    </>
  );
}
