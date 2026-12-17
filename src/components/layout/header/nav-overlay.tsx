"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, MessageCircle, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { brandFont } from "@/lib/brand-font";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { usePublicContact } from "@/components/public/site-settings-provider";

const EASE = [0.22, 1, 0.36, 1] as const;

const MOBILE_LINKS = [
  { name: "Inicio", href: "/", uso: undefined },
  { name: "Todo el inventario", href: "/inventario", uso: null },
  { name: "Residencial", href: "/inventario?uso=Residencial", uso: "Residencial" },
  { name: "Comercial", href: "/inventario?uso=Comercial", uso: "Comercial" },
  { name: "Industrial", href: "/inventario?uso=Industrial", uso: "Industrial" },
  { name: "Para propietarios", href: "/propietarios", uso: undefined },
  { name: "Herramientas", href: "/herramientas", uso: undefined },
  { name: "Contacto", href: "/contacto", uso: undefined },
] as const;

const LEGAL_LINKS = [
  { name: "Aviso de privacidad", href: "/legal/aviso-privacidad" },
  { name: "Términos de uso", href: "/legal/terminos-condiciones" },
];

const backdrop: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.22, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.16, ease: EASE } },
};

interface NavOverlayProps {
  onClose: () => void;
  pathname: string;
}

function MobileLinksList({
  pathname,
  activeUso,
  onClose,
}: {
  pathname: string;
  activeUso: string | null;
  onClose: () => void;
}) {
  const isActive = (href: string, uso?: string | null) => {
    if (uso !== undefined) {
      if (uso === null) return pathname.startsWith("/inventario") && !activeUso;
      return pathname === "/inventario" && activeUso === uso;
    }
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav aria-label="Navegación móvil" className="flex flex-col">
      {MOBILE_LINKS.map((link) => {
        const active = isActive(link.href, link.uso);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex min-h-14 items-center justify-between border-b border-border py-3 text-lg font-medium tracking-[-0.015em] transition-colors",
              active ? "text-primary" : "text-foreground hover:text-primary",
            )}
          >
            <span>{link.name}</span>
            <ArrowRight
              className="h-4 w-4 text-ink-tertiary transition-transform duration-150 group-hover:translate-x-1 group-hover:text-foreground"
              aria-hidden="true"
            />
          </Link>
        );
      })}
    </nav>
  );
}

function MobileLinksWithParams({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const searchParams = useSearchParams();
  return <MobileLinksList pathname={pathname} activeUso={searchParams.get("uso")} onClose={onClose} />;
}

export function NavOverlay({ onClose, pathname }: NavOverlayProps) {
  const CONTACT_CONFIG = usePublicContact();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(CONTACT_CONFIG.whatsAppTemplate)}`;
  const reduce = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const elements = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex="0"]',
          ) || [],
        ).filter((el) => el.getClientRects().length > 0);
        const first = elements[0];
        const last = elements.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      ref={dialogRef}
      id="primary-navigation-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="Navegación principal"
      className={`${brandFont.className} fixed inset-0 z-50 overflow-y-auto bg-background lg:hidden`}
      variants={reduce ? undefined : backdrop}
      initial={reduce ? { opacity: 1 } : "hidden"}
      animate={reduce ? { opacity: 1 } : "show"}
      exit={reduce ? { opacity: 0 } : "exit"}
    >
      <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-5 pb-8 pt-4 sm:px-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <span className="text-sm font-medium text-muted-foreground">Menú</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar navegación"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-border-hover hover:bg-surface active:scale-[0.97]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex-1">
          <Suspense fallback={<MobileLinksList pathname={pathname} activeUso={null} onClose={onClose} />}>
            <MobileLinksWithParams pathname={pathname} onClose={onClose} />
          </Suspense>

          <div className="mt-8 space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Escribir por WhatsApp
            </a>
            <a
              href={`tel:+${CONTACT_CONFIG.phoneRaw}`}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-card px-5 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface active:scale-[0.97]"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="tabular-nums">{CONTACT_CONFIG.phone}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4">
          {LEGAL_LINKS.map((l) => (
            <Link
              key={l.name}
              href={l.href}
              onClick={onClose}
              className="inline-flex min-h-11 items-center text-xs text-ink-tertiary transition-colors hover:text-foreground"
            >
              {l.name}
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
