import type { Metadata } from "next";
import { Building2, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { GARAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Accès",
  description:
    "Adresse, téléphone et horaires du Garage De Montmidi à Poitiers : 14 Rue de Montmidi, 86000 Poitiers. Ouvert du lundi au samedi.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Bloc 1 : Coordonnées & Horaires */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-sm border border-steel-border bg-white p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-copper">
              Nous trouver · Poitiers
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-anthracite sm:text-4xl">
              Contact & Accès
            </h1>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-petrol-soft text-petrol">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    Téléphone
                  </p>
                  <a
                    href={GARAGE.phoneHref}
                    className="mt-0.5 block font-display text-2xl font-bold text-anthracite hover:text-petrol"
                  >
                    {GARAGE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-copper-soft text-copper">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    Adresse
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-anthracite">
                    {GARAGE.street}
                  </p>
                  <p className="text-sm text-anthracite-muted">
                    {GARAGE.postalCode} {GARAGE.city}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-steel-border pt-6">
            <a
              href={GARAGE.phoneHref}
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-petrol px-5 text-sm font-semibold text-white transition-colors hover:bg-petrol-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Appeler</span>
            </a>
            <a
              href={GARAGE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-sm border border-anthracite/20 bg-white px-5 text-sm font-semibold text-anthracite transition-colors hover:bg-steel"
            >
              <ExternalLink className="h-4 w-4 text-copper" aria-hidden="true" />
              <span>Ouvrir dans Google Maps</span>
            </a>
          </div>
        </div>

        <div className="rounded-sm border border-steel-border bg-white p-6 sm:p-8 lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-petrol" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-anthracite">
              Horaires d&apos;ouverture
            </h2>
          </div>

          <dl className="mt-5 divide-y divide-steel-border text-sm">
            {GARAGE.hours.map((row) => (
              <div
                key={row.day}
                className="flex items-center justify-between gap-4 py-2.5"
              >
                <dt className="font-medium text-anthracite">{row.day}</dt>
                <dd
                  className={`font-mono text-xs sm:text-sm ${
                    row.open
                      ? "text-anthracite-soft"
                      : "font-medium text-copper-dark"
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bloc 2 : Carte Google Maps */}
      <section className="mt-8 overflow-hidden rounded-sm border border-steel-border bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-steel-border px-6 py-4">
          <span className="font-display text-base font-semibold uppercase tracking-wide text-anthracite">
            Localisation — {GARAGE.fullAddress}
          </span>
          <a
            href={GARAGE.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol hover:underline"
          >
            <span>Itinéraire Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <iframe
          title="Localisation Garage De Montmidi à Poitiers sur Google Maps"
          src={GARAGE.googleMapsEmbedUrl}
          className="h-72 w-full border-0 sm:h-80"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* Bloc 3 : Repères légaux */}
      <section className="mt-8 flex flex-col gap-3 rounded-sm border border-steel-border bg-white px-6 py-5 text-xs text-anthracite-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-petrol" aria-hidden="true" />
          <span className="font-semibold text-anthracite">
            {GARAGE.legal.form} {GARAGE.name}
          </span>
          <span>· Fondée en {GARAGE.legal.founded}</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono">
          <span>SIREN {GARAGE.legal.siren}</span>
          <span>SIRET {GARAGE.legal.siret}</span>
          <span>NAF {GARAGE.legal.naf}</span>
        </div>
      </section>
    </div>
  );
}
