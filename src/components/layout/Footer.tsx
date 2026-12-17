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
      className={`${brandFont.className} relative mt-auto w-full border-t border-[#212121] bg-[#090909]`}
    >
      <div className="mx-auto max-w-[84rem] px-6 pb-10 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Columna 1: Marca y redes */}
          <div className="space-y-5 md:col-span-5">
            <Logo href="/" variant="full" size="md" tone="gold" />
            <p className="max-w-sm text-sm leading-relaxed text-[#9E9E9E]">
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
                    title={`${social.name} · ${handle}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121] bg-[#141414] text-[#9E9E9E] transition-colors hover:border-[#333333] hover:bg-[#181818] hover:text-white"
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
                title={`WhatsApp · ${CONTACT_CONFIG.phone}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121] bg-[#141414] text-[#9E9E9E] transition-colors hover:border-[#F0B90B]/60 hover:bg-[#181818] hover:text-[#F0B90B]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columna 2: Explorar */}
          <div className="space-y-4 md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.06em] text-[#757575]">Explorar</h4>
            <ul className="space-y-1">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm text-[#9E9E9E] transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div className="space-y-4 md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.06em] text-[#757575]">Contacto</h4>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#9E9E9E]">
              <li>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-9 items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#757575] transition-colors group-hover:text-[#F0B90B]" aria-hidden="true" />
                  <span className="group-hover:underline">{CONTACT_CONFIG.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${phoneRaw}`}
                  className="group inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#757575] transition-colors group-hover:text-[#F0B90B]" aria-hidden="true" />
                  <span className="tabular-nums group-hover:underline">{CONTACT_CONFIG.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="group inline-flex min-h-9 items-center gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#757575] transition-colors group-hover:text-[#F0B90B]" aria-hidden="true" />
                  <span className="group-hover:underline">{CONTACT_CONFIG.email}</span>
                </a>
              </li>
              <li className="pt-1 font-mono text-xs leading-relaxed text-[#757575]">
                {CONTACT_CONFIG.hours.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance */}
        <p className="mb-6 max-w-3xl text-xs leading-relaxed text-[#757575]">
          Cumplimiento LFPIORPI Art. 27 y disposiciones COFECE aplicables. Black Capital opera como intermediario inmobiliario; no presta servicios de asesoría financiera ni de inversión. Toda la información publicada está sujeta a disponibilidad y confirmación.
        </p>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#212121] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#757575]">
            © {new Date().getFullYear()} Black Capital. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#9E9E9E]">
            <Link href="/legal/aviso-privacidad" className="inline-flex min-h-9 items-center transition-colors hover:text-white">
              Aviso de Privacidad
            </Link>
            <Link href="/legal/terminos-condiciones" className="inline-flex min-h-9 items-center transition-colors hover:text-white">
              Términos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
