"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";

export function SavedProperties({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const { saved, count, toggle } = useFavorites();

  return (
    <Drawer autoFocus direction="right" open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button
          type="button"
          aria-label={`Abrir guardados (${count})`}
          className={`relative inline-flex h-11 items-center rounded-full border border-border bg-card text-muted-foreground transition-[border-color,background-color,color,transform] duration-150 hover:border-border-hover hover:bg-surface hover:text-foreground active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
            compact ? "w-11 justify-center" : "gap-2 px-4"
          }`}
        >
          <Heart className="h-4 w-4" aria-hidden="true" />
          {!compact && <span className="hidden text-sm font-medium lg:inline">Guardados</span>}
          {count > 0 && (
            <span
              className={
                compact
                  ? "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold leading-none tabular-nums text-on-primary"
                  : "text-xs font-semibold tabular-nums text-primary"
              }
            >
              {count}
            </span>
          )}
        </button>
      </DrawerTrigger>
      <DrawerContent
        accessibleTitle="Propiedades guardadas"
        className="z-50 w-[92%] border-l border-border bg-background sm:max-w-md"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border p-6">
          <h2 className="text-base font-medium text-foreground">
            Propiedades guardadas{" "}
            <span className="tabular-nums text-primary">({count})</span>
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar guardados"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <p className="mb-6 text-body-sm text-muted-foreground">
            Tu selección se guarda en este navegador.
          </p>
          {saved.length === 0 ? (
            <p className="text-body-sm text-ink-body">Todavía no has guardado propiedades.</p>
          ) : (
            <ul className="space-y-3">
              {saved.map((property) => (
                <li
                  key={property.id}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                  <Link
                    href={property.href}
                    onClick={() => setOpen(false)}
                    className="flex-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {property.title}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggle(property.id)}
                    aria-label={`Quitar ${property.title}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link
          href="/inventario"
          onClick={() => setOpen(false)}
          className="m-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
        >
          Explorar propiedades
        </Link>
      </DrawerContent>
    </Drawer>
  );
}
