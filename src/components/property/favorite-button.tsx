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
        onClick={handleClick}
        className={cn(
          "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 property-tag-type transition-colors",
          active
            ? "border-[var(--color-accent)]/35 bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
            : "border-[#212121] bg-[#141414] text-[#9E9E9E] hover:border-[#2A2A2A] hover:bg-[#181818] hover:text-white",
          !hydrated && "opacity-0",
          className
        )}
        aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
        aria-pressed={active}
      >
        <Heart
          className={cn("w-4 h-4", active && "fill-current")}
        />
        {active ? "Guardado" : "Guardar"}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center justify-center w-10 h-10 rounded-full transition-all",
        "bg-[#090909]/75 backdrop-blur-md border border-[#212121]",
        "hover:bg-[#181818] hover:border-[#2A2A2A]",
        active
          ? "text-red-400"
          : "text-white/80",
        !hydrated && "opacity-0",
        className
      )}
      aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
      aria-pressed={active}
    >
      <Heart
        className={cn("w-5 h-5 transition-colors", active && "fill-current")}
      />
    </button>
  );
}
