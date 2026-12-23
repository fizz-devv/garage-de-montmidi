"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Wrench } from "lucide-react";
import { GARAGE, NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-steel-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-anthracite"
          aria-label="Garage De Montmidi — Accueil"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-anthracite text-white transition-colors group-hover:bg-petrol">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold uppercase tracking-wide sm:text-lg">
              Garage De Montmidi
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-anthracite-muted">
              Poitiers · Indépendant
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-1 sm:gap-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-sm px-2.5 py-2 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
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
            className="ml-2 hidden items-center gap-2 rounded-sm bg-petrol px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-petrol-dark md:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{GARAGE.phoneDisplay}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
