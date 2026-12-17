"use client";

import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex w-full flex-1 items-center justify-center px-6 pb-20 pt-28">
      <div className="max-w-lg text-center">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </div>
        <h1 className="text-display-3 mb-3 text-foreground">Algo salió mal</h1>
        <p className="mx-auto mb-8 max-w-md text-body-sm text-muted-foreground">
          No pudimos cargar esta página. Intenta de nuevo o regresa al inicio.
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
            <ArrowLeft className="size-4" aria-hidden="true" />
            Inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
