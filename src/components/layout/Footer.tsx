import Link from "next/link";
import { siteConfig, navLinks, primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { contactReps, formatPhoneDisplay } from "@/data/contact";
import { IconPhone } from "@/components/icons";

export function Footer() {
  return (
    <footer className="mt-auto bg-ocean-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <p className="font-display text-2xl font-semibold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-white/70">{siteConfig.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {siteConfig.legalName}
            <br />
            {siteConfig.address}
            <br />
            {siteConfig.city} {siteConfig.pincode}
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-sunset">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {siteConfig.phones.map((p) => (
              <li key={p.number}>
                <a href={`tel:${p.number}`} className="flex items-center gap-2 hover:text-sunset">
                  <IconPhone size={14} />
                  {p.label}: {formatPhoneDisplay(p.number)}
                </a>
              </li>
            ))}
            {siteConfig.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className="hover:text-sunset">
                  {email}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Regional Reps</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {contactReps.map((rep) => (
              <li key={rep.city}>
                <span className="font-medium text-white">{rep.city}</span> — {rep.name}
                <br />
                <a href={`tel:${rep.phone}`} className="hover:text-sunset">
                  {formatPhoneDisplay(rep.phone)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-white/60 sm:flex-row lg:px-8">
          <p>© AVN Holidays 2026. All rights reserved.</p>
          <a href={`tel:${primaryPhone}`} className="flex items-center gap-2 font-medium text-sunset hover:text-white">
            <IconPhone size={14} />
            {primaryPhoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
