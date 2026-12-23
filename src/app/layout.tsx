import type { Metadata } from "next";
import { Barlow, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { GARAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Garage De Montmidi — Garage automobile indépendant à Poitiers",
    template: "%s | Garage De Montmidi",
  },
  description:
    "Garage De Montmidi à Poitiers (14 Rue de Montmidi) : mécanique générale, entretien, révision et véhicules d'occasion. Ouvert du lundi au samedi.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: GARAGE.name,
    title: "Garage De Montmidi — Garage automobile indépendant à Poitiers",
    description:
      "Mécanique générale, entretien courant et véhicules d'occasion à Poitiers. 14 Rue de Montmidi, 86000 Poitiers.",
    images: [
      {
        url: "/images/atelier-hero.jpg",
        width: 1600,
        height: 1052,
        alt: "Mécanicien contrôlant la pression d'un pneu sur pont élévateur en atelier",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: GARAGE.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/atelier-hero.jpg`,
  telephone: "+33783427272",
  address: {
    "@type": "PostalAddress",
    streetAddress: GARAGE.street,
    addressLocality: GARAGE.city,
    postalCode: GARAGE.postalCode,
    addressCountry: "FR",
  },
  areaServed: {
    "@type": "City",
    name: GARAGE.city,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "14:00",
      closes: "19:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: GARAGE.rating.numeric,
    reviewCount: GARAGE.rating.count,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${barlow.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-steel font-sans text-anthracite">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
