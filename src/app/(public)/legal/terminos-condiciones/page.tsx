import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/blocks/page-header";
import { BlurFade } from "@/components/magicui/blur-fade";
import { getSiteSettings } from "@/lib/site-settings";
import { contactFromSettings } from "@/lib/site-settings-schema";

export const metadata: Metadata = {
  title: "Términos y Condiciones | Black Capital",
  description:
    "Reglas de uso del sitio Black Capital y de la información inmobiliaria publicada.",
  alternates: {
    canonical: "https://blackmx.vercel.app/legal/terminos-condiciones",
  },
};

export default async function TermsPage() {
  const CONTACT_CONFIG = contactFromSettings(await getSiteSettings());
  return (
    <div className="w-full flex-1 bg-background">
      <PageHeader
        eyebrow="Documento legal"
        title="Términos y Condiciones"
        description="Reglas de uso del sitio Black Capital y alcance de la información inmobiliaria publicada."
        meta="Última actualización: junio 2026"
      />

      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 lg:py-16">
        <BlurFade>
          <div className="space-y-8 rounded-xl border border-[#2B3139] bg-[#1E2329] p-6 text-[#EAECEF]/75 sm:p-10">
            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                1. Aceptación de los Términos
              </h2>
              <p className="text-base leading-relaxed">
                Al usar el sitio de Black Capital aceptas estos Términos y Condiciones. Si no estás de acuerdo, no uses el sitio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                2. Descripción del Servicio
              </h2>
              <p className="text-base leading-relaxed">
                Black Capital publica información sobre propiedades residenciales, comerciales e industriales en Tijuana, Baja California. El sitio incluye listados, herramientas de cálculo y canales de contacto con asesores inmobiliarios.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                3. Uso Permitido
              </h2>
              <p className="text-base leading-relaxed">
                Usa el sitio solo para buscar, evaluar o solicitar información inmobiliaria. Queda prohibido:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-base">
                <li>Utilizar la Plataforma para fines comerciales no autorizados</li>
                <li>Intentar acceder a áreas restringidas del sistema</li>
                <li>Interferir con el funcionamiento normal de la Plataforma</li>
                <li>Reproducir, distribuir o modificar el contenido sin autorización expresa</li>
                <li>Utilizar bots, scrapers o herramientas automatizadas para extraer datos</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                4. Propiedad Intelectual
              </h2>
              <p className="text-base leading-relaxed">
                Los textos, gráficos, logotipos, imágenes, videos, software y código del sitio pertenecen a Black Capital o a sus licenciantes, y están protegidos por las leyes aplicables de propiedad intelectual.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                5. Información de Propiedades
              </h2>
              <p className="text-base leading-relaxed">
                La información de propiedades se publica de buena fe y puede cambiar sin aviso. Black Capital no garantiza exactitud, integridad ni disponibilidad actual. Los cálculos financieros son estimaciones y no constituyen asesoría financiera profesional.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                6. Registro y Datos Personales
              </h2>
              <p className="text-base leading-relaxed">
                Algunos servicios pueden pedir datos personales. Su tratamiento se rige por nuestro{" "}
                <Link href="/legal/aviso-privacidad" className="text-[#F0B90B] hover:underline">
                  Aviso de Privacidad
                </Link>
                . Si tienes credenciales de acceso, eres responsable de mantenerlas bajo resguardo.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                7. Limitación de Responsabilidad
              </h2>
              <p className="text-base leading-relaxed">
                En la medida permitida por la ley, Black Capital no será responsable por daños indirectos, pérdida de beneficios, pérdida de datos o afectaciones derivadas del uso o imposibilidad de uso del sitio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                8. Enlaces a Terceros
              </h2>
              <p className="text-base leading-relaxed">
                El sitio puede incluir enlaces a terceros. Black Capital no controla ni asume responsabilidad por su contenido, políticas de privacidad o prácticas.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                9. Modificaciones
              </h2>
              <p className="text-base leading-relaxed">
                Black Capital puede modificar estos Términos y Condiciones. Los cambios entrarán en vigor al publicarse en el sitio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                10. Ley Aplicable y Jurisdicción
              </h2>
              <p className="text-base leading-relaxed">
                Estos Términos y Condiciones se regirán e interpretarán de conformidad con las leyes de los Estados Unidos Mexicanos. Cualquier disputa estará sujeta a la jurisdicción de los tribunales competentes de Tijuana, Baja California.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="border-b border-[#2B3139] pb-3 text-xl font-semibold text-[#EAECEF]">
                11. Contacto
              </h2>
              <p className="text-base leading-relaxed">
                Si tienes preguntas sobre estos Términos y Condiciones, puedes contactarnos por:
              </p>
              <ul className="list-none space-y-2 text-base">
                <li>
                  <strong className="text-[#EAECEF]">Correo:</strong> {CONTACT_CONFIG.email}
                </li>
                <li>
                  <strong className="text-[#EAECEF]">WhatsApp:</strong> {CONTACT_CONFIG.phone}
                </li>
              </ul>
            </section>
          </div>
        </BlurFade>
      </div>
    </div>
  );
}
