"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { AdminTooltip } from "@/components/admin/admin-tooltip";

const PUBLIC_SITE_ITEMS = [
  { title: "Inicio", href: "/" },
  { title: "Inventario", href: "/inventario" },
  { title: "Residencial", href: "/inventario?uso=Residencial" },
  { title: "Comercial", href: "/inventario?uso=Comercial" },
  { title: "Industrial", href: "/inventario?uso=Industrial" },
  { title: "Propietarios", href: "/propietarios" },
  { title: "Contacto", href: "/contacto" },
];

export function AdminPublicLinksMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative hidden sm:block">
      <AdminTooltip label="Abrir páginas públicas">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-4 text-xs font-medium text-ink-body transition-colors hover:border-border-hover hover:bg-surface-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Ir al sitio
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </AdminTooltip>

      {isOpen ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-60 overflow-hidden rounded-2xl border border-border-strong bg-card p-1 text-foreground shadow-2xl shadow-black/60"
        >
          {PUBLIC_SITE_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-body transition-colors hover:bg-surface hover:text-foreground focus-visible:bg-surface focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              {item.title}
              <ExternalLink className="h-3.5 w-3.5 text-ink-tertiary" />
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
