"use client";

import { Suspense, useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { brandFont } from "@/lib/brand-font";
import { Logo } from "../Logo";
import { cn } from "@/lib/utils";
import { SavedProperties } from "@/components/property/SavedProperties";
import { NavOverlay } from "./nav-overlay";

const DESKTOP_LINKS = [
  { name: "Propiedades", href: "/inventario", uso: null },
  { name: "Residencial", href: "/inventario?uso=Residencial", uso: "Residencial" },
  { name: "Comercial", href: "/inventario?uso=Comercial", uso: "Comercial" },
  { name: "Industrial", href: "/inventario?uso=Industrial", uso: "Industrial" },
  { name: "Propietarios", href: "/propietarios", uso: undefined },
] as const;

function isNavLinkActive(pathname: string, activeUso: string | null, href: string, linkUso?: string | null) {
  if (linkUso !== undefined) {
    if (linkUso === null) return pathname.startsWith("/inventario") && !activeUso;
    return pathname === "/inventario" && activeUso === linkUso;
  }
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

function DesktopNavLinks({ pathname, activeUso }: { pathname: string; activeUso: string | null }) {
  return (
    <nav
      aria-label="Accesos principales"
      className="hidden items-center gap-1 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
    >
      {DESKTOP_LINKS.map((link) => {
        const active = isNavLinkActive(pathname, activeUso, link.href, link.uso);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium text-muted-foreground transition-[background-color,color] duration-150 hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current=page]:bg-surface aria-[current=page]:text-foreground"
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavWithParams({ pathname }: { pathname: string }) {
  const searchParams = useSearchParams();
  const activeUso = searchParams.get("uso");
  return <DesktopNavLinks pathname={pathname} activeUso={activeUso} />;
}

/** Header estilo Polar Orbit × Black Capital: enlaces centrados con píldoras y CTA de alto contraste. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-6 w-px"
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-200",
          scrolled
            ? "border-border bg-background/85 backdrop-blur-xl"
            : "border-border/70 bg-background/95",
        )}
        role="banner"
      >
        <div
          className={`${brandFont.className} relative mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.5rem] lg:px-10`}
        >
          <Logo href="/" variant="mark" size="md" tone="gold" className="shrink-0" />

          <Suspense fallback={<DesktopNavLinks pathname={pathname} activeUso={null} />}>
            <DesktopNavWithParams pathname={pathname} />
          </Suspense>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <SavedProperties compact />
            <Link
              href="/contacto"
              aria-current={pathname.startsWith("/contacto") ? "page" : undefined}
              className="hidden min-h-10 items-center whitespace-nowrap rounded-full bg-foreground px-4 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-ink-body active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:inline-flex"
            >
              Contacto
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir navegación"
              aria-expanded={open}
              aria-controls="primary-navigation-dialog"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <NavOverlay onClose={closeMenu} pathname={pathname} />}
      </AnimatePresence>
    </>
  );
}
