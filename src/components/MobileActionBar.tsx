import { MapPin, Phone } from "lucide-react";
import { GARAGE } from "@/lib/site";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-steel-border bg-white/95 px-3 py-2.5 shadow-[0_-6px_20px_-8px_rgba(24,30,36,0.16)] backdrop-blur-sm md:hidden"
      role="region"
      aria-label="Actions rapides mobile"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={GARAGE.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-petrol px-3 text-sm font-semibold text-white active:bg-petrol-dark"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={GARAGE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-anthracite/20 bg-steel-light px-3 text-sm font-semibold text-anthracite active:bg-steel"
        >
          <MapPin className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <span>Itinéraire</span>
        </a>
      </div>
    </div>
  );
}
