"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, primaryPhone, primaryPhoneDisplay, siteConfig } from "@/data/site";
import { IconPhone } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        transparent
          ? "bg-transparent"
          : "bg-cream/95 shadow-warm backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span
            className={cn(
              "font-display text-xl font-semibold tracking-tight transition-colors lg:text-2xl",
              transparent ? "text-white" : "text-ocean"
            )}
          >
            {siteConfig.name}
          </span>
          <span
            className={cn(
              "hidden text-xs tracking-wide sm:block",
              transparent ? "text-white/80" : "text-charcoal-muted"
            )}
          >
            {siteConfig.legalName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                transparent
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-charcoal hover:bg-sand hover:text-ocean",
                pathname === link.href && (transparent ? "bg-white/15" : "bg-sand text-ocean")
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${primaryPhone}`}
            className={cn(
              "hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all sm:flex",
              transparent
                ? "bg-sunset text-charcoal hover:bg-white"
                : "bg-ocean text-white hover:bg-ocean-dark"
            )}
          >
            <IconPhone size={16} />
            Call {primaryPhoneDisplay}
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg xl:hidden",
              transparent ? "text-white" : "text-charcoal"
            )}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1.5">
              <span className={cn("block h-0.5 w-5 bg-current transition-transform", menuOpen && "translate-y-2 rotate-45")} />
              <span className={cn("block h-0.5 w-5 bg-current", menuOpen && "opacity-0")} />
              <span className={cn("block h-0.5 w-5 bg-current transition-transform", menuOpen && "-translate-y-2 -rotate-45")} />
            </div>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-sand bg-cream px-4 py-4 xl:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium",
                  pathname === link.href ? "bg-sand text-ocean" : "text-charcoal hover:bg-sand"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${primaryPhone}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ocean px-4 py-3 text-sm font-semibold text-white"
            >
              <IconPhone size={16} />
              Call {primaryPhoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
