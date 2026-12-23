import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, Clock, MapPin, Phone, Star, Wrench } from "lucide-react";
import { GARAGE } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Bloc 1 : Hero éditorial */}
      <section className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-sm border border-steel-border bg-white p-6 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-copper">
              Poitiers · Quartier Montmidi
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight text-anthracite sm:text-5xl">
              {GARAGE.name}
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-anthracite-muted">
              Garage automobile indépendant. Entretien courant, mécanique
              générale et véhicules d&apos;occasion à Poitiers.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-sm border border-steel-border bg-steel-light px-3 py-1.5 text-sm">
              <Star
                className="h-4 w-4 fill-copper text-copper"
                aria-hidden="true"
              />
              <span className="font-semibold text-anthracite">
                {GARAGE.rating.value}/5
              </span>
              <span className="text-anthracite-muted">
                · {GARAGE.rating.count} avis clients
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap gap-3">
              <a
                href={GARAGE.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-petrol px-5 text-sm font-semibold text-white transition-colors hover:bg-petrol-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{GARAGE.phoneDisplay}</span>
              </a>
              <a
                href={GARAGE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-anthracite/20 bg-white px-5 text-sm font-semibold text-anthracite transition-colors hover:bg-steel"
              >
                <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>Itinéraire</span>
              </a>
            </div>

            <div className="border-t border-steel-border pt-4 text-xs text-anthracite-muted sm:flex sm:items-center sm:justify-between sm:gap-4">
              <span className="font-medium text-anthracite">
                {GARAGE.fullAddress}
              </span>
              <span className="mt-1 block font-mono sm:mt-0">
                Lun–Sam · 09h–12h / 14h–19h
              </span>
            </div>
          </div>
        </div>

        <div className="relative min-h-[280px] overflow-hidden rounded-sm border border-steel-border bg-anthracite sm:min-h-[340px] lg:col-span-6">
          <Image
            src="/images/atelier-hero.jpg"
            alt="Mécanicien contrôlant la pression des pneus d'un véhicule sur pont élévateur"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[42%_20%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-anthracite/65 to-transparent" />
          <div className="absolute bottom-3 left-3 rounded-sm bg-anthracite/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
            Atelier indépendant · Depuis {GARAGE.legal.founded}
          </div>
        </div>
      </section>

      {/* Bloc 2 : Repères d'activité en images */}
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <article className="overflow-hidden rounded-sm border border-steel-border bg-white">
          <div className="relative h-44 w-full overflow-hidden border-b border-steel-border bg-steel-light">
            <Image
              src="/images/atelier-vidange.jpg"
              alt="Vidange et mise à niveau d'huile moteur en atelier"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center"
            />
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2 text-petrol">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                Entretien courant
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-semibold uppercase tracking-wide text-anthracite">
              Entretien &amp; révision
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-anthracite-muted">
              Vidange, filtres et contrôles périodiques. Devis clair établi sur
              place avant intervention.
            </p>
          </div>
        </article>

        <article className="overflow-hidden rounded-sm border border-steel-border bg-white">
          <div className="relative h-44 w-full overflow-hidden border-b border-steel-border bg-steel-light">
            <Image
              src="/images/atelier-outils.jpg"
              alt="Mécanicien sélectionnant ses clés à douilles pour une réparation"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center"
            />
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2 text-copper">
              <Car className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                Atelier &amp; occasion
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-semibold uppercase tracking-wide text-anthracite">
              Mécanique &amp; occasion
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-anthracite-muted">
              Diagnostic et réparations courantes, ainsi que vente de véhicules
              d&apos;occasion sur place à Poitiers.
            </p>
          </div>
        </article>

        <article className="overflow-hidden rounded-sm border border-steel-border bg-white">
          <div className="relative h-44 w-full overflow-hidden border-b border-steel-border bg-steel-light">
            <Image
              src="/images/atelier-roue.jpg"
              alt="Mécanicien démontant une roue automobile sur pont en atelier"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2 text-petrol">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                Horaires
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-semibold uppercase tracking-wide text-anthracite">
              Accueil 6 jours / 7
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-anthracite-muted">
              Ouvert du lundi au samedi de 09h00 à 12h00 et de 14h00 à 19h00.
              Fermé le dimanche.
            </p>
          </div>
        </article>
      </section>

      {/* Bloc 3 : Accès rapide */}
      <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-sm border border-steel-border bg-anthracite px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-xl font-semibold uppercase tracking-wide">
            Besoin d&apos;un devis ou d&apos;un créneau ?
          </p>
          <p className="mt-1 text-sm text-steel/75">
            Consultez le détail des prestations ou contactez directement
            l&apos;atelier.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/prestations"
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-white/25 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            <span>Voir les prestations</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-2 rounded-sm bg-copper px-4 text-sm font-medium text-white transition-colors hover:bg-copper-dark"
          >
            <span>Contact & accès</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
