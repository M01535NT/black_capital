import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";
import { contactFromSettings } from "@/lib/site-settings-schema";
import { ContactLeadForm } from "@/components/public/contact-lead-form";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { MagicCard } from "@/components/magicui/magic-card";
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
    description: "Define precio, estrategia y seguimiento con propietarios e inversionistas.",
  },
  {
    name: "Omar Medina Yañez",
    role: "Asesor Senior",
    description: "Especialista en residencial y fraccionamientos privados en Tijuana y Rosarito.",
  },
];

export default async function ContactoPage() {
  const CONTACT_CONFIG = contactFromSettings(await getSiteSettings());
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(
    CONTACT_CONFIG.whatsAppTemplate,
  )}`;

  return (
    <div className="relative w-full flex-1 overflow-x-clip bg-background pb-20 pt-24 sm:pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(240,185,11,0.07),transparent)]"
      />
      <div className="relative mx-auto grid max-w-[90rem] items-start gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-16">
        {/* Columna izquierda: canales directos + equipo */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <BlurFade inView={false} duration={0.45}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>Contacto directo · Tijuana</AnimatedShinyText>
            </p>
            <h1 className="text-display-1 text-[#EAECEF]">Hablemos de tu próximo paso.</h1>
            <p className="mt-4 text-base leading-relaxed text-[#848E9C]">
              Atención directa para comprar, rentar, vender o estimar el valor comercial de un inmueble en Baja California.
            </p>
          </BlurFade>

          <BlurFade inView={false} delay={0.08}>
            <MagicCard>
              <div id="canales" aria-label="Canales de atención" className="space-y-5 p-6">
                <ShimmerButton href={whatsappHref} external variant="gold" className="min-h-12 w-full">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Escribir por WhatsApp
                </ShimmerButton>

                <div className="space-y-4 border-t border-[#2B3139] pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#848E9C]">
                        Teléfono
                      </p>
                      <a
                        href={`tel:+${CONTACT_CONFIG.phoneRaw}`}
                        className="mt-0.5 inline-block tabular-nums text-[#EAECEF] hover:text-[#F0B90B]"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#848E9C]">
                        Correo
                      </p>
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="mt-0.5 inline-block break-all text-[#EAECEF] hover:text-[#F0B90B]"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#848E9C]">
                        Ubicación
                      </p>
                      {CONTACT_CONFIG.addressLines.map((line) => (
                        <p key={line} className="mt-0.5 text-[#EAECEF]/85">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#848E9C]">
                        Horario
                      </p>
                      {CONTACT_CONFIG.hours.map((line) => (
                        <p key={line} className="mt-0.5 text-[#EAECEF]/85">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          <BlurFade delay={0.12}>
            <MagicCard>
              <section
                id="equipo"
                aria-labelledby="equipo-contacto-title"
                className="scroll-mt-28 space-y-4 p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                    Equipo Black Capital
                  </p>
                  <h2
                    id="equipo-contacto-title"
                    className="mt-1 text-lg font-semibold text-[#EAECEF]"
                  >
                    Atención directa
                  </h2>
                </div>
                <div className="space-y-4 border-t border-[#2B3139] pt-4">
                  {TEAM.map((member) => (
                    <article key={member.name} className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#848E9C]">
                        {member.role}
                      </p>
                      <h3 className="text-base font-semibold text-[#EAECEF]">{member.name}</h3>
                      <p className="text-sm text-[#848E9C]">{member.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </MagicCard>
          </BlurFade>
        </div>

        {/* Columna derecha: formulario con BorderBeam */}
        <section
          id="solicitud"
          aria-labelledby="solicitud-title"
          className="relative min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-[#2B3139] bg-[#1E2329] p-6 sm:p-8 lg:col-span-7"
        >
          <BorderBeam size={140} duration={10} borderWidth={1.5} />
          <div className="relative z-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>Comprar · Vender · Rentar</AnimatedShinyText>
            </p>
            <h2 id="solicitud-title" className="mb-2 text-2xl font-bold text-[#EAECEF] sm:text-3xl">
              Cuéntanos qué necesitas.
            </h2>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-[#848E9C]">
              Usaremos tus datos para responder tu consulta. El teléfono es opcional.
            </p>
            <Suspense fallback={<p className="text-body text-white/60">Cargando formulario…</p>}>
              <ContactLeadForm />
            </Suspense>
          </div>
        </section>
      </div>
    </div>
  );
}
