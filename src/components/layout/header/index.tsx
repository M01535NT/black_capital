"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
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
    <nav aria-label="Accesos principales" className="hidden items-center gap-6 lg:flex xl:gap-8">
      {DESKTOP_LINKS.map((link) => {
        const active = isNavLinkActive(pathname, activeUso, link.href, link.uso);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className="inline-flex min-h-11 items-center text-sm font-medium text-[#EAECEF] transition-colors hover:text-[#F0B90B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B] aria-[current=page]:text-[#F0B90B]"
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

/** Single-row desktop header; compact mobile menu drawer on < lg viewports. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled((prev) => {
          const next = window.scrollY > 24;
          return next === prev ? prev : next;
        });
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-[#2B3139] transition-colors duration-300",
          scrolled ? "bg-[#0B0E11]/95 backdrop-blur-xl" : "bg-[#0B0E11]",
        )}
        role="banner"
      >
        <div
          className={`${brandFont.className} mx-auto flex h-16 max-w-[96rem] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10`}
        >
          <Logo href="/" variant="mark" size="md" tone="gold" className="shrink-0" />

          <Suspense fallback={<DesktopNavLinks pathname={pathname} activeUso={null} />}>
            <DesktopNavWithParams pathname={pathname} />
          </Suspense>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <SavedProperties compact />
            <Link
              href="/contacto"
              aria-current={pathname.startsWith("/contacto") ? "page" : undefined}
              className="hidden min-h-10 items-center rounded-lg bg-[#F0B90B] px-4 text-sm font-semibold text-[#1E2329] transition-colors hover:bg-[#FCD535] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B] sm:inline-flex"
            >
              Contacto
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir navegación"
              aria-expanded={open}
              aria-controls="primary-navigation-dialog"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#2B3139] bg-[#1E2329] text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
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
