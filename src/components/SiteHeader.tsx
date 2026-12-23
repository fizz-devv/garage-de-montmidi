"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Wrench } from "lucide-react";
import { GARAGE, NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-steel-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:px-6 md:h-16 md:flex-row md:items-center md:justify-between md:gap-4 md:py-0 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 text-anthracite"
          aria-label="Garage De Montmidi — Accueil"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-anthracite text-white transition-colors group-hover:bg-petrol md:h-9 md:w-9">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-base font-bold uppercase tracking-wide sm:text-lg">
              Garage De Montmidi
            </span>
            <span className="mt-0.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-anthracite-muted">
              Poitiers · Indépendant
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-1 border-t border-steel-border/70 pt-2 md:gap-2 md:border-t-0 md:pt-0"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 sm:text-sm ${
                  isActive
                    ? "bg-petrol-soft text-petrol"
                    : "text-anthracite-soft hover:bg-steel hover:text-anthracite"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={GARAGE.phoneHref}
            className="ml-2 hidden items-center gap-2 whitespace-nowrap rounded-sm bg-petrol px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-petrol-dark md:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{GARAGE.phoneDisplay}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
