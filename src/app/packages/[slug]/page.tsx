import { notFound } from "next/navigation";
import Image from "next/image";
import { createMetadata } from "@/lib/seo";
import { packages, getPackageBySlug } from "@/data/packages";
import { primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { IconPhone } from "@/components/icons";

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};
  return createMetadata({
    title: pkg.name,
    description: pkg.description,
    path: `/packages/${slug}`,
  });
}

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  return (
    <>
      <section className="relative">
        <div className="relative aspect-[21/9] max-h-[480px] w-full overflow-hidden">
          <Image src={pkg.image.src} alt={pkg.image.alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
          <span className="absolute right-4 top-24 rounded-full bg-sunset px-4 py-2 text-sm font-semibold text-charcoal">
            {pkg.duration}
          </span>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <h1 className="font-display text-4xl font-semibold text-ocean">{pkg.name}</h1>
          <p className="mt-3 text-charcoal-muted">{pkg.destinations.join(" → ")}</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-charcoal-muted">{pkg.description}</p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ocean">Highlights</h2>
            <ul className="mt-4 space-y-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-charcoal-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  {h}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-xl font-semibold text-ocean">Itinerary Overview</h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Detailed day-by-day itinerary provided on enquiry. Below is a placeholder outline.
            </p>
            <ol className="mt-6 space-y-4">
              {pkg.itinerary.map((day) => (
                <li key={day.day} className="rounded-xl bg-white p-4 shadow-warm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-coral">Day {day.day}</p>
                  <p className="mt-1 font-medium text-ocean">{day.title}</p>
                  <p className="mt-1 text-sm text-charcoal-muted">{day.description}</p>
                </li>
              ))}
              {pkg.nights > pkg.itinerary.length && (
                <li className="rounded-xl border border-dashed border-sand p-4 text-sm text-charcoal-muted">
                  Days {pkg.itinerary.length + 1}–{pkg.nights + 1}: Full itinerary shared on enquiry.
                </li>
              )}
            </ol>

            <div className="mt-8">
              <Button href={`tel:${primaryPhone}`}>
                <IconPhone size={18} />
                Call {primaryPhoneDisplay} for pricing
              </Button>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-warm-lg">
            <h2 className="font-display text-xl font-semibold text-ocean">Book this package</h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Tell us your travel dates and group size for a customised quote.
            </p>
            <div className="mt-6">
              <EnquiryForm subject="Package Enquiry" contextLabel={pkg.name} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
