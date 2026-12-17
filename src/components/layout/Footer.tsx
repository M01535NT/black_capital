import Link from "next/link";
import { brandFont } from "@/lib/brand-font";
import {
  Linkedin,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Logo } from "./Logo";
import { getSiteSettings } from "@/lib/site-settings";
import { contactFromSettings } from "@/lib/site-settings-schema";
import { CONTACT_CONFIG } from "@/lib/contact-config";

const socialLinks = [
  { name: "LinkedIn", icon: Linkedin, href: CONTACT_CONFIG.social.linkedin },
  { name: "Instagram", icon: Instagram, href: CONTACT_CONFIG.social.instagram },
  { name: "X", icon: Twitter, href: CONTACT_CONFIG.social.x },
] as const;

const exploreLinks = [
  { name: "Propiedades", href: "/inventario" },
  { name: "Residencial", href: "/inventario?uso=Residencial" },
  { name: "Comercial", href: "/inventario?uso=Comercial" },
  { name: "Industrial", href: "/inventario?uso=Industrial" },
  { name: "Para propietarios", href: "/propietarios" },
  { name: "Herramientas", href: "/herramientas" },
  { name: "Contacto", href: "/contacto" },
];

export async function Footer() {
  const CONTACT_CONFIG = contactFromSettings(await getSiteSettings());
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_CONFIG.address)}`;
  const phoneRaw = CONTACT_CONFIG.phoneRaw;
  const whatsappHref = `https://wa.me/${phoneRaw}?text=${encodeURIComponent(
    CONTACT_CONFIG.whatsAppTemplate,
  )}`;

  return (
    <footer
      role="contentinfo"
      aria-label="Pie de página"
      className={`${brandFont.className} relative mt-auto w-full border-t border-border bg-background`}
    >
      <div className="mx-auto max-w-[84rem] px-4 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-16 lg:px-16">
        <div className="mb-8 grid grid-cols-1 gap-8 sm:mb-12 md:grid-cols-12 lg:gap-12">
          {/* Columna 1: Marca y redes */}
          <div className="space-y-4 md:col-span-5">
            <Logo href="/" variant="full" size="md" tone="gold" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Representación inmobiliaria en Tijuana, Rosarito, Ensenada y Tecate. Residencial, comercial e industrial.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.map((social) => {
                const handle = (() => {
                  try {
                    return new URL(social.href).pathname.replace(/^\//, "@");
                  } catch {
                    return social.name;
                  }
                })();
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${social.name} (${handle})`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-border-hover hover:bg-surface hover:text-foreground"
                    aria-label={`${social.name} (${handle})`}
                  >
                    <social.icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`WhatsApp (${CONTACT_CONFIG.phone})`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/60 hover:bg-surface hover:text-primary"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columna 2: Explorar */}
          <div className="space-y-2.5 md:col-span-3">
            <h4 className="text-sm font-medium text-foreground">Explorar</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 md:grid-cols-1">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div className="space-y-2.5 md:col-span-4">
            <h4 className="text-sm font-medium text-foreground">Contacto</h4>
            <ul className="space-y-1 text-sm leading-relaxed text-muted-foreground">
              <li>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2.5 py-1 transition-colors hover:text-foreground"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-ink-tertiary transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                  <span className="group-hover:underline underline-offset-4">{CONTACT_CONFIG.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${phoneRaw}`}
                  className="group inline-flex min-h-11 items-center gap-2.5 transition-colors hover:text-foreground"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-ink-tertiary transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums group-hover:underline underline-offset-4">
                    {CONTACT_CONFIG.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="group inline-flex min-h-11 items-center gap-2.5 break-all transition-colors hover:text-foreground"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-ink-tertiary transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                  <span className="group-hover:underline underline-offset-4">{CONTACT_CONFIG.email}</span>
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-ink-tertiary">
                {CONTACT_CONFIG.hours.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance */}
        <p className="mb-5 max-w-3xl text-xs leading-relaxed text-ink-tertiary">
          Cumplimiento LFPIORPI Art. 27 y disposiciones COFECE aplicables. Black Capital opera como intermediario inmobiliario; no presta servicios de asesoría financiera ni de inversión. Toda la información publicada está sujeta a disponibilidad y confirmación.
        </p>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-xs text-ink-tertiary">
            © {new Date().getFullYear()} Black Capital. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <Link
              href="/legal/aviso-privacidad"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              Aviso de Privacidad
            </Link>
            <Link
              href="/legal/terminos-condiciones"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              Términos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
