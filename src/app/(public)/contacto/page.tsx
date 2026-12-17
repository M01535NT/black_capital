import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";
import { contactFromSettings } from "@/lib/site-settings-schema";
import { ContactLeadForm } from "@/components/public/contact-lead-form";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export const metadata: Metadata = {
  alternates: { canonical: "/contacto" },
  title: "Contacto",
  description:
    "Contacta a Black Capital para comprar, vender, rentar o saber cuánto puede valer una propiedad en Tijuana.",
  openGraph: {
    title: "Contacto | Black Capital",
    description:
      "Consulta directa para propietarios, compradores, arrendatarios e inversionistas en Tijuana.",
    type: "website",
    locale: "es_MX",
    siteName: "Black Capital",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Black Capital - Inmobiliaria en Tijuana",
      },
    ],
  },
};

const TEAM = [
  {
    name: "Moisés Núñez",
    role: "Director General",
    description: "Precio, estrategia y seguimiento con propietarios e inversionistas.",
  },
  {
    name: "Omar Medina Yañez",
    role: "Asesor Senior",
    description: "Residencial y fraccionamientos privados en Tijuana y Rosarito.",
  },
];

export default async function ContactoPage() {
  const CONTACT_CONFIG = contactFromSettings(await getSiteSettings());
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(
    CONTACT_CONFIG.whatsAppTemplate,
  )}`;

  return (
    <div className="relative w-full flex-1 overflow-x-clip bg-background pb-14 pt-20 sm:pb-24 sm:pt-28 lg:pt-36">
      <div className="mx-auto grid max-w-[84rem] items-start gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Columna izquierda: canales directos + equipo abiertos */}
        <div className="min-w-0 space-y-8 sm:space-y-10 lg:col-span-5">
          <BlurFade inView={false} duration={0.32}>
            <h1 className="text-page-title text-foreground">
              Hablemos de tu{" "}
              <span className="text-ink-muted">próximo paso.</span>
            </h1>
            <p className="mt-4 text-body text-muted-foreground">
              Atención directa en Tijuana para comprar, rentar, vender o valorar un inmueble.
            </p>
          </BlurFade>

          <BlurFade inView={false} delay={0.05}>
            <div id="canales" aria-label="Canales de atención" className="space-y-6">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <ShimmerButton href={whatsappHref} external variant="gold" className="min-h-12 w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Escribir por WhatsApp
                </ShimmerButton>
                <a
                  href="#solicitud"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-border-strong bg-card px-6 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface active:scale-[0.97] sm:w-auto lg:hidden"
                >
                  Enviar mensaje
                </a>
              </div>

              <dl className="space-y-3 border-t border-border pt-5 text-sm sm:space-y-4 sm:pt-6">
                <div className="flex items-start gap-3">
                  <Phone className="mt-3 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-ink-tertiary">Teléfono</dt>
                    <dd>
                      <a
                        href={`tel:+${CONTACT_CONFIG.phoneRaw}`}
                        className="inline-flex min-h-11 items-center tabular-nums text-foreground transition-colors hover:text-primary"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-3 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-ink-tertiary">Correo</dt>
                    <dd>
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="inline-flex min-h-11 items-center break-all text-foreground transition-colors hover:text-primary"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-ink-tertiary">Ubicación</dt>
                    <dd className="mt-1 space-y-0.5 text-ink-body">
                      {CONTACT_CONFIG.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-ink-tertiary">Horario</dt>
                    <dd className="mt-1 space-y-0.5 text-ink-body">
                      {CONTACT_CONFIG.hours.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </BlurFade>

          <BlurFade delay={0.08}>
            <section
              id="equipo"
              aria-labelledby="equipo-contacto-title"
              className="scroll-mt-28 space-y-5 border-t border-border pt-6 sm:pt-8"
            >
              <h2 id="equipo-contacto-title" className="text-lg font-medium text-foreground">
                Atención directa
              </h2>
              <div className="space-y-5">
                {TEAM.map((member) => (
                  <article key={member.name} className="space-y-1">
                    <h3 className="text-base font-medium text-foreground">{member.name}</h3>
                    <p className="text-xs font-medium text-primary">{member.role}</p>
                    <p className="text-body-sm text-muted-foreground">{member.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </BlurFade>
        </div>

        {/* Columna derecha: formulario sticky alineado */}
        <section
          id="solicitud"
          aria-labelledby="solicitud-title"
          className="relative min-w-0 scroll-mt-24 rounded-3xl border border-border bg-surface-subtle p-5 sm:p-8 lg:sticky lg:top-24 lg:col-span-7 lg:p-9"
        >
          <h2 id="solicitud-title" className="mb-2 text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
            Cuéntanos qué necesitas.
          </h2>
          <p className="mb-6 max-w-md text-body-sm text-muted-foreground">
            Usaremos tus datos solo para responder tu consulta.
          </p>
          <Suspense fallback={<p className="text-body-sm text-muted-foreground">Cargando formulario...</p>}>
            <ContactLeadForm />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
