import type { Metadata } from "next";
import { PageHeader } from "@/components/blocks/page-header";
import { BlurFade } from "@/components/magicui/blur-fade";
import { getSiteSettings } from "@/lib/site-settings";
import { contactFromSettings } from "@/lib/site-settings-schema";

export const metadata: Metadata = {
  title: "Aviso de Privacidad | Black Capital",
  description:
    "Aviso de privacidad de Black Capital: qué datos solicitamos y para qué los usamos.",
  alternates: {
    canonical: "https://blackmx.vercel.app/legal/aviso-privacidad",
  },
};

export default async function PrivacidadPage() {
  const CONTACT_CONFIG = contactFromSettings(await getSiteSettings());
  return (
    <div className="w-full flex-1 bg-background">
      <PageHeader
        eyebrow="Documento legal"
        title="Aviso de Privacidad"
        description="Qué datos solicitamos, cómo los resguardamos y cómo ejercer tus derechos ARCO."
        meta="Última actualización: junio 2026"
      />

      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 lg:py-16">
        <BlurFade>
          <div className="space-y-8 rounded-xl border border-[#2B3139] bg-[#1E2329] p-6 text-[#EAECEF]/75 sm:p-10">
            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                I. Responsable del Tratamiento
              </h2>
              <p className="text-base leading-relaxed">
                Black Capital, con domicilio en Tijuana, Baja California, México, es responsable de los datos personales que nos proporciones. Los tratamos conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (&ldquo;LFPDPPP&rdquo;) y demás normatividad aplicable.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                II. Datos Personales Recabados
              </h2>
              <p className="text-base leading-relaxed">Recabamos los siguientes datos personales:</p>
              <ul className="list-disc space-y-2 pl-6 text-base">
                <li>Nombre completo</li>
                <li>Correo electrónico</li>
                <li>Número telefónico</li>
                <li>Empresa (opcional)</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                III. Finalidades del Tratamiento
              </h2>
              <p className="text-base leading-relaxed">Usamos tus datos para:</p>
              <ul className="list-disc space-y-2 pl-6 text-base">
                <li>Enviarte información sobre propiedades que solicites</li>
                <li>Contactarte para asesoría inmobiliaria</li>
                <li>Dar seguimiento a tus solicitudes</li>
                <li>Compartirte oportunidades relevantes</li>
                <li>Mejorar nuestros servicios y experiencia de usuario</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                IV. Derechos ARCO
              </h2>
              <p className="text-base leading-relaxed">
                Tienes derecho a acceder, rectificar, cancelar u oponerte al tratamiento de tus datos personales. Para ejercer estos derechos, contáctanos en:{" "}
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="text-[#F0B90B] hover:underline">
                  {CONTACT_CONFIG.email}
                </a>
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                V. Seguridad de los Datos
              </h2>
              <p className="text-base leading-relaxed">
                Aplicamos medidas administrativas, técnicas y físicas razonables para proteger tus datos personales contra daño, pérdida, alteración, destrucción, uso, acceso o tratamiento no autorizado.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                VI. Contacto
              </h2>
              <p className="text-base leading-relaxed">
                Para cualquier consulta sobre este aviso de privacidad, escríbenos a{" "}
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="text-[#F0B90B] hover:underline">
                  {CONTACT_CONFIG.email}
                </a>{" "}
                o llamar al {CONTACT_CONFIG.phone}.
              </p>
            </section>
          </div>
        </BlurFade>
      </div>
    </div>
  );
}
