import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Car, CheckCircle2, Phone, Settings, Wrench } from "lucide-react";
import { GARAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prestations",
  description:
    "Entretien, révision, mécanique générale et véhicules d'occasion au Garage De Montmidi à Poitiers. Devis sur demande.",
  alternates: {
    canonical: "/prestations",
  },
};

const SERVICES = [
  {
    icon: Settings,
    title: "Entretien & révision",
    badge: "Sur devis",
    image: "/images/atelier-vidange.jpg",
    alt: "Vidange et remplissage d'huile moteur en atelier",
    items: [
      "Vidange et remplacement des filtres",
      "Révision périodique",
      "Contrôles d'usure et niveaux",
    ],
  },
  {
    icon: Wrench,
    title: "Mécanique générale",
    badge: "Diagnostic sur place",
    image: "/images/atelier-outils.jpg",
    alt: "Mécanicien choisissant une clé à douille dans la servante d'atelier",
    items: [
      "Recherche de panne et diagnostic",
      "Réparation mécanique toutes interventions courantes",
      "Estimation claire avant travaux",
    ],
  },
  {
    icon: Car,
    title: "Véhicules d'occasion",
    badge: "Sur demande",
    image: "/images/atelier-roue.jpg",
    alt: "Contrôle d'une roue automobile sur pont élévateur en atelier",
    items: [
      "Sélection et vente de véhicules automobiles légers",
      "Présentation sur place à Poitiers",
      "Disponibilités actualisées par téléphone",
    ],
  },
] as const;

const STEPS = [
  {
    num: "01",
    title: "Prise de contact",
    desc: "Appelez l'atelier pour exposer votre besoin ou convenir d'un passage.",
  },
  {
    num: "02",
    title: "Diagnostic sur place",
    desc: "Vérification du véhicule au 14 Rue de Montmidi à Poitiers.",
  },
  {
    num: "03",
    title: "Devis avant intervention",
    desc: "Chaque prestation est chiffrée sur devis avant la mise en atelier.",
  },
] as const;

export default function PrestationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Bloc 1 : En-tête */}
      <section className="grid items-center gap-6 rounded-sm border border-steel-border bg-white p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-copper">
            Atelier mécanique · Poitiers
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-anthracite sm:text-4xl">
            Prestations
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-anthracite-muted sm:text-base">
            Interventions d&apos;entretien, de réparation mécanique et vente de
            véhicules d&apos;occasion. Tarifs communiqués sur devis après examen
            du véhicule.
          </p>
        </div>
        <div className="relative h-44 overflow-hidden rounded-sm border border-steel-border lg:col-span-5 lg:h-48">
          <Image
            src="/images/atelier-hero.jpg"
            alt="Mécanicien effectuant un contrôle pneumatique sur pont élévateur"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-[42%_20%]"
          />
        </div>
      </section>

      {/* Bloc 2 : Les 3 pôles */}
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <article
              key={service.title}
              className="flex flex-col overflow-hidden rounded-sm border border-steel-border bg-white"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-steel-border bg-steel-light">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-petrol-soft text-petrol">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-sm bg-copper-soft px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-copper-dark">
                    {service.badge}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-anthracite">
                  {service.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-anthracite-muted">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-petrol"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      {/* Bloc 3 : Fonctionnement */}
      <section className="mt-8 rounded-sm border border-steel-border bg-white p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.num} className="border-l-2 border-petrol pl-4">
              <span className="font-mono text-xs font-medium text-copper">
                {step.num}
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-anthracite">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-anthracite-muted">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-steel-border pt-6">
          <a
            href={GARAGE.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-petrol px-5 text-sm font-semibold text-white transition-colors hover:bg-petrol-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Appeler le {GARAGE.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-sm border border-anthracite/20 px-5 text-sm font-semibold text-anthracite transition-colors hover:bg-steel"
          >
            Horaires & accès
          </Link>
        </div>
      </section>
    </div>
  );
}
