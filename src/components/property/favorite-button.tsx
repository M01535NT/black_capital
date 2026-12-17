"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  propertyId: string;
  title?: string;
  href?: string;
  variant?: "icon" | "pill";
  className?: string;
}

export function FavoriteButton({
  propertyId,
  title,
  href,
  variant = "icon",
  className,
}: FavoriteButtonProps) {
  const { isFavorite, toggle, hydrated } = useFavorites();
  const active = isFavorite(propertyId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(propertyId, title && href ? { title, href } : undefined);
  };

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          active
            ? "border-primary/40 bg-primary/10 text-primary"
            : "border-border bg-card text-muted-foreground hover:border-border-strong hover:bg-surface hover:text-foreground",
          !hydrated && "opacity-0",
          className,
        )}
        aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
        aria-pressed={active}
      >
        <Heart className={cn("h-4 w-4", active && "fill-current")} aria-hidden="true" />
        {active ? "Guardado" : "Guardar"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-md transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        active ? "text-error" : "text-foreground",
        !hydrated && "opacity-0",
        className,
      )}
      aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
      aria-pressed={active}
    >
      <Heart className={cn("h-4 w-4 transition-colors", active && "fill-current")} aria-hidden="true" />
    </button>
  );
}
