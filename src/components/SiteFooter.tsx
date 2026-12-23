import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { GARAGE, NAV_LINKS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-steel-border bg-anthracite pb-24 text-steel-light md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
              {GARAGE.name}
            </p>
            <p className="mt-1.5 text-sm text-steel/75">
              {GARAGE.category} à {GARAGE.city}
            </p>
            <p className="mt-3 font-mono text-xs text-steel/60">
              {GARAGE.legal.form} · SIREN {GARAGE.legal.siren}
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-mono text-xs uppercase tracking-wider text-copper">
              Coordonnées
            </p>
            <p className="flex items-start gap-2 text-steel/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-steel/60" aria-hidden="true" />
              <a
                href={GARAGE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {GARAGE.fullAddress}
              </a>
            </p>
            <p className="flex items-center gap-2 text-steel/85">
              <Phone className="h-4 w-4 shrink-0 text-steel/60" aria-hidden="true" />
              <a
                href={GARAGE.phoneHref}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {GARAGE.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-mono text-xs uppercase tracking-wider text-copper">
              Horaires & Navigation
            </p>
            <p className="text-steel/85">
              Lundi – Samedi : 09h00–12h00 / 14h00–19h00
            </p>
            <p className="text-steel/60">Dimanche : Fermé</p>
            <div className="flex flex-wrap gap-4 pt-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium text-steel/75 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
