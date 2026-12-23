export const SITE_URL = "https://garage-de-montmidi.vercel.app";

export const GARAGE = {
  name: "Garage De Montmidi",
  category: "Garage automobile indépendant",
  street: "14 Rue de Montmidi",
  postalCode: "86000",
  city: "Poitiers",
  fullAddress: "14 Rue de Montmidi, 86000 Poitiers",
  phoneDisplay: "07 83 42 72 72",
  phoneHref: "tel:+33783427272",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Garage+De+Montmidi+14+Rue+de+Montmidi+86000+Poitiers",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=14+Rue+de+Montmidi,+86000+Poitiers&output=embed",
  rating: {
    value: "4,8",
    numeric: 4.8,
    count: 71,
  },
  legal: {
    form: "SASU",
    founded: "2018",
    siren: "837 542 174",
    siret: "837 542 174 00011",
    naf: "45.11Z",
  },
  hours: [
    { day: "Lundi", value: "09h00 – 12h00 / 14h00 – 19h00", open: true },
    { day: "Mardi", value: "09h00 – 12h00 / 14h00 – 19h00", open: true },
    { day: "Mercredi", value: "09h00 – 12h00 / 14h00 – 19h00", open: true },
    { day: "Jeudi", value: "09h00 – 12h00 / 14h00 – 19h00", open: true },
    { day: "Vendredi", value: "09h00 – 12h00 / 14h00 – 19h00", open: true },
    { day: "Samedi", value: "09h00 – 12h00 / 14h00 – 19h00", open: true },
    { day: "Dimanche", value: "Fermé", open: false },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/contact", label: "Contact & Accès" },
] as const;
