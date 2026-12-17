import { MapPin, ExternalLink } from "lucide-react";

/** Ubicación de la propiedad: dirección, enlace a Google Maps y mapa embebido. */
export function PropertyLocation({
  address,
  title,
}: {
  address: string;
  title: string;
}) {
  const mapsSearch = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2 text-sm text-foreground">
          <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {address}
        </span>
        <a
          href={mapsSearch}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-primary"
        >
          Abrir en Google Maps
          <ExternalLink
            className="size-3.5 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-card sm:aspect-[16/7]">
        <iframe
          title={`Mapa de ${title}`}
          width="100%"
          height="100%"
          loading="lazy"
          className="border-0 grayscale transition-[filter] duration-300 ease-out hover:grayscale-0"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed&z=14`}
          allowFullScreen
        />
      </div>
    </div>
  );
}
