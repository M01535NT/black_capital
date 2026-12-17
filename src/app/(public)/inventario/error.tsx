"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[65dvh] items-center justify-center px-6 pb-20 pt-28">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-full border border-error/30 bg-error/10 text-error">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="text-display-3 text-foreground">Algo salió mal</h2>
          <p className="text-body-sm text-muted-foreground">
            Ocurrió un error inesperado al cargar esta página. Intenta nuevamente.
          </p>
        </div>
        <Button onClick={reset} variant="outline" className="min-h-11 px-6">
          <RefreshCw className="size-4" aria-hidden="true" />
          Reintentar
        </Button>
      </div>
    </div>
  );
}
