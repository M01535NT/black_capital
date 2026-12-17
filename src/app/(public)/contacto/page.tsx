import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";
import { contactFromSettings } from "@/lib/site-settings-schema";
import { ContactLeadForm } from "@/components/public/contact-lead-form";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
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
    <div className="relative w-full flex-1 overflow-x-clip bg-[#090909] pb-24 pt-24 sm:pt-28 lg:pt-36">
      <div className="mx-auto grid max-w-[84rem] items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Columna izquierda: canales directos + equipo abiertos */}
        <div className="min-w-0 space-y-10 lg:col-span-5">
          <BlurFade inView={false} duration={0.4}>
            <h1 className="text-display-1 text-balance text-[#F5F5F5]">
              Hablemos de tu{" "}
              <span className="text-[#858585]">próximo paso.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9E9E9E]">
              Atención directa en Tijuana para comprar, rentar, vender o valorar un inmueble.
            </p>
          </BlurFade>

          <BlurFade inView={false} delay={0.06}>
            <div id="canales" aria-label="Canales de atención" className="space-y-6">
              <ShimmerButton href={whatsappHref} external variant="gold" className="min-h-12 w-full sm:w-auto">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Escribir por WhatsApp
              </ShimmerButton>

              <dl className="space-y-4 border-t border-[#212121] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#757575]">Teléfono</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:+${CONTACT_CONFIG.phoneRaw}`}
                        className="tabular-nums text-[#F5F5F5] transition-colors hover:text-[#F0B90B]"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#757575]">Correo</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="break-all text-[#F5F5F5] transition-colors hover:text-[#F0B90B]"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#757575]">Ubicación</dt>
                    <dd className="mt-0.5 space-y-0.5 text-[#E5E5E5]">
                      {CONTACT_CONFIG.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#757575]">Horario</dt>
                    <dd className="mt-0.5 space-y-0.5 text-[#E5E5E5]">
                      {CONTACT_CONFIG.hours.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </BlurFade>

          <BlurFade delay={0.1}>
            <section
              id="equipo"
              aria-labelledby="equipo-contacto-title"
              className="scroll-mt-28 space-y-5 border-t border-[#212121] pt-8"
            >
              <h2 id="equipo-contacto-title" className="text-lg font-medium text-[#F5F5F5]">
                Atención directa
              </h2>
              <div className="space-y-5">
                {TEAM.map((member) => (
                  <article key={member.name} className="space-y-1">
                    <h3 className="text-base font-medium text-[#F5F5F5]">{member.name}</h3>
                    <p className="font-mono text-xs font-medium text-[#F0B90B]">{member.role}</p>
                    <p className="text-sm text-[#9E9E9E]">{member.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </BlurFade>
        </div>

        {/* Columna derecha: formulario */}
        <section
          id="solicitud"
          aria-labelledby="solicitud-title"
          className="relative min-w-0 scroll-mt-28 overflow-hidden rounded-3xl border border-[#212121] bg-[#111111] p-7 sm:p-9 lg:col-span-7"
        >
          <BorderBeam size={140} duration={10} borderWidth={1.25} />
          <div className="relative z-10">
            <h2 id="solicitud-title" className="mb-2 text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
              Cuéntanos qué necesitas.
            </h2>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-[#9E9E9E]">
              Usaremos tus datos solo para responder tu consulta.
            </p>
            <Suspense fallback={<p className="text-body text-[#9E9E9E]">Cargando formulario…</p>}>
              <ContactLeadForm />
            </Suspense>
          </div>
        </section>
      </div>
    </div>
  );
}
