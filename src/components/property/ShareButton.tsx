"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ShareButtonProps {
  href?: string;
  title: string;
  description?: string;
  variant?: "icon" | "pill";
  className?: string;
}

export function ShareButton({
  title,
  href,
  description,
  variant = "icon",
  className = "",
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = href ? new URL(href, window.location.origin).href : window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url,
        });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Enlace copiado al portapapeles");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("No se pudo copiar el enlace");
    }
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleShare}
        className={cn(
          baseClasses,
          "min-h-11 border border-border bg-card px-4 text-sm text-foreground hover:border-border-strong hover:bg-surface",
          className,
        )}
        aria-label="Compartir propiedad"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-primary" aria-hidden="true" />
            Copiado
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Compartir
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={cn(
        baseClasses,
        "h-11 w-11 border border-border bg-card text-foreground hover:border-border-strong hover:bg-surface",
        className,
      )}
      aria-label="Compartir propiedad"
      title="Compartir"
    >
      {copied ? (
        <Check className="h-4 w-4 text-primary" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
