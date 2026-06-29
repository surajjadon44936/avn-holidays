import { createMetadata } from "@/lib/seo";
import { siteConfig, primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { contactReps, formatPhoneDisplay } from "@/data/contact";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { IconMapPin, IconPhone } from "@/components/icons";

export const metadata = createMetadata({
  title: "Contact",
  description: "Contact AVN Holiday Networks in Mysore. Call +91 90196 01010 or reach our Bangalore, Kolkata, and Patna representatives.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Speak with our Mysore team or your nearest regional representative."
        image={images.misc.about}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ocean">{siteConfig.legalName}</h2>
            <address className="mt-4 not-italic text-charcoal-muted leading-relaxed">
              {siteConfig.address}
              <br />
              {siteConfig.city} {siteConfig.pincode}
            </address>

            <div className="mt-8 space-y-4">
              <h3 className="font-display text-lg font-semibold text-ocean">Phone</h3>
              <ul className="space-y-2">
                {siteConfig.phones.map((p) => (
                  <li key={p.number}>
                    <a
                      href={`tel:${p.number}`}
                      className="flex items-center gap-2 text-charcoal hover:text-ocean"
                    >
                      <IconPhone size={16} />
                      {p.label}: {formatPhoneDisplay(p.number)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2">
              <h3 className="font-display text-lg font-semibold text-ocean">Email</h3>
              {siteConfig.emails.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`} className="text-charcoal hover:text-ocean">
                    {email}
                  </a>
                </p>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={`tel:${primaryPhone}`}
                className="inline-flex items-center gap-2 rounded-full bg-ocean px-6 py-3 text-sm font-semibold text-white hover:bg-ocean-dark"
              >
                <IconPhone size={18} />
                Call {primaryPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-warm-lg">
            <h2 className="font-display text-xl font-semibold text-ocean">Send an enquiry</h2>
            <div className="mt-6">
              <EnquiryForm subject="Contact Form" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-ocean">Regional Representatives</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse rounded-2xl bg-white shadow-warm">
              <thead>
                <tr className="border-b border-sand bg-cream">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-ocean">City</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-ocean">Representative</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-ocean">Phone</th>
                </tr>
              </thead>
              <tbody>
                {contactReps.map((rep) => (
                  <tr key={rep.city} className="border-b border-sand last:border-0">
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-2 font-medium text-charcoal">
                        <IconMapPin size={14} className="text-coral" />
                        {rep.city}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-charcoal-muted">{rep.name}</td>
                    <td className="px-6 py-4">
                      <a href={`tel:${rep.phone}`} className="font-medium text-ocean hover:text-coral tabular-nums">
                        {formatPhoneDisplay(rep.phone)}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
