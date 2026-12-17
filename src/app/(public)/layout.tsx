import { getSiteSettings } from "@/lib/site-settings";
import { PublicSettingsProvider } from "@/components/public/site-settings-provider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ErrorBoundary } from "@/components/error-boundary";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const readOnly = process.env.VERCEL_ENV === "preview";
  return (
    <PublicSettingsProvider settings={settings} readOnly={readOnly}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-medium focus:text-on-primary"
      >
        Saltar al contenido principal
      </a>
      {readOnly && (
        <div
          role="status"
          className="fixed bottom-3 right-3 z-50 max-w-xs rounded-2xl border border-border bg-surface-subtle/95 px-4 py-3 text-xs text-ink-body backdrop-blur-md"
        >
          Vista previa de revisión. Los envíos y el acceso administrativo están desactivados.
        </div>
      )}
      <ScrollProgress />
      <div className="flex min-h-dvh flex-col">
        <Header />
        <main id="main-content" className="flex flex-1 flex-col" tabIndex={-1}>
          {/* La transición de ruta vive en app/template.tsx (RouteTransition) */}
          <ErrorBoundary>{children}</ErrorBoundary>
        </main>
        <Footer />
      </div>
    </PublicSettingsProvider>
  );
}
