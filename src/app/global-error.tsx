"use client";

import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es-MX">
      <body className="flex min-h-dvh items-center justify-center bg-background px-6 font-sans text-foreground">
        <div className="max-w-lg text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
            <AlertTriangle className="size-7" aria-hidden="true" />
          </div>
          <h1 className="text-page-title mb-3 text-foreground">Error inesperado</h1>
          <p className="mb-8 text-body text-muted-foreground">
            Se produjo un error al cargar esta página. Nuestro equipo ha sido notificado.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Reintentar
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-card px-6 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface active:scale-[0.97]"
            >
              <Home className="size-4" aria-hidden="true" />
              Ir al inicio
            </Link>
          </div>
          {error.digest && (
            <p className="mt-6 font-mono text-xs text-ink-tertiary">Código: {error.digest}</p>
          )}
        </div>
      </body>
    </html>
  );
}
