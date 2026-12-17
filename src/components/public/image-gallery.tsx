"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { getPropertyPlaceholderImage } from "@/lib/property-placeholder-image";

interface ImageGalleryProps {
  images: string[];
  title: string;
  coverImage?: string | null;
  propertyUse?: string | null;
  videos?: string[];
}

export function ImageGallery({
  images,
  title,
  coverImage,
  propertyUse,
}: ImageGalleryProps) {
  const fallbackImage = getPropertyPlaceholderImage(propertyUse);
  const allImages: string[] = [];
  if (coverImage) allImages.push(coverImage);
  for (const img of images) {
    if (img && !allImages.includes(img)) allImages.push(img);
  }
  if (allImages.length === 0) allImages.push(fallbackImage.src);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [hasLoaded, setHasLoaded] = useState<Set<number>>(new Set([0]));

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const thumbContainerRef = useRef<HTMLDivElement>(null);

  const handleImageError = (idx: number) => {
    setImageErrors((prev) => new Set(prev).add(idx));
  };

  const markLoaded = (idx: number) => {
    setHasLoaded((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  const openLightbox = useCallback((index: number) => {
    returnFocusRef.current = document.activeElement as HTMLElement;
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
    returnFocusRef.current?.focus();
  }, []);

  const scrollThumbIntoView = useCallback((index: number) => {
    const container = thumbContainerRef.current;
    if (!container) return;
    const thumb = container.children[index] as HTMLElement | undefined;
    if (!thumb) return;

    const target = thumb.offsetLeft - (container.clientWidth - thumb.clientWidth) / 2;
    container.scrollTo({
      left: Math.max(0, target),
      behavior: "smooth",
    });
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (allImages.length === 0) return;
      const clamped = ((index % allImages.length) + allImages.length) % allImages.length;
      if (lightboxOpen) {
        setLightboxIndex(clamped);
      } else {
        setActiveIndex(clamped);
        scrollThumbIntoView(clamped);
      }
    },
    [lightboxOpen, allImages.length, scrollThumbIntoView],
  );

  const next = useCallback(() => {
    const idx = lightboxOpen ? lightboxIndex : activeIndex;
    goTo(idx + 1);
  }, [lightboxOpen, lightboxIndex, activeIndex, goTo]);

  const prev = useCallback(() => {
    const idx = lightboxOpen ? lightboxIndex : activeIndex;
    goTo(idx - 1);
  }, [lightboxOpen, lightboxIndex, activeIndex, goTo]);

  useEffect(() => {
    if (lightboxOpen) closeButtonRef.current?.focus();
  }, [lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Escape") closeLightbox();
      else if (e.key === "Tab") {
        const buttons = Array.from(
          lightboxRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
        ).filter((button) => button.getClientRects().length > 0);
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, next, prev, closeLightbox]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  };

  const lightboxTouchStartX = useRef(0);
  const lightboxTouchEndX = useRef(0);

  const displayIndex = lightboxOpen ? lightboxIndex : activeIndex;
  const hasError = imageErrors.has(displayIndex);
  const isLoading = !hasError && !hasLoaded.has(displayIndex);
  const displaySrc = hasError ? fallbackImage.src : allImages[displayIndex];

  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    lightboxTouchStartX.current = e.touches[0].clientX;
  };
  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    lightboxTouchEndX.current = e.changedTouches[0].clientX;
    const diff = lightboxTouchStartX.current - lightboxTouchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  };

  return (
    <>
      <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-border bg-card">
        <div
          className={cn(
            "group relative w-full cursor-pointer overflow-hidden",
            "aspect-[4/3] max-h-[440px]",
            "sm:aspect-[16/10] sm:max-h-[500px]",
            "md:aspect-[16/10] md:max-h-[58vh]",
            "lg:aspect-[3/2] lg:max-h-[62vh]",
            "xl:max-h-[66vh]",
          )}
          onClick={() => openLightbox(activeIndex)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="button"
          tabIndex={0}
          aria-label={`Ampliar imagen ${displayIndex + 1} de ${allImages.length}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLightbox(activeIndex);
            }
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={displayIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={displaySrc}
                alt={`${title} - Imagen ${displayIndex + 1}`}
                fill
                priority={displayIndex === 0}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, (max-width: 1024px) 80vw, 1200px"
                className={cn(
                  "object-cover object-center transition-[transform,opacity] duration-500 ease-out",
                  "group-hover:scale-[1.02] motion-reduce:transform-none",
                  isLoading ? "opacity-0" : "opacity-100",
                )}
                onLoad={() => markLoaded(displayIndex)}
                onError={() => handleImageError(displayIndex)}
              />

              {isLoading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface-subtle">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="absolute right-4 top-4 z-20 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <div className="flex size-10 items-center justify-center rounded-full border border-border-strong bg-background/80 backdrop-blur-md">
              <ZoomIn className="size-4 text-foreground" aria-hidden="true" />
            </div>
          </div>

          <div className="absolute left-4 top-4 z-20">
            <span className="rounded-full border border-border-strong bg-background/80 px-3 py-1.5 text-xs font-medium tabular-nums text-foreground backdrop-blur-md">
              {displayIndex + 1} / {allImages.length}
            </span>
          </div>

          {allImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-background/80 text-foreground opacity-0 backdrop-blur-md transition-[opacity,background-color,border-color,color,transform] duration-200 hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:opacity-100 active:scale-95 group-hover:opacity-100 sm:flex"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-background/80 text-foreground opacity-0 backdrop-blur-md transition-[opacity,background-color,border-color,color,transform] duration-200 hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:opacity-100 active:scale-95 group-hover:opacity-100 sm:flex"
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {allImages.length > 1 && (
          <div className="w-full border-t border-border bg-surface-subtle px-3 py-2.5 sm:px-4 sm:py-3">
            <div
              ref={thumbContainerRef}
              className="scrollbar-none flex max-w-full snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-px-3 sm:gap-3 sm:scroll-px-4"
            >
              {allImages.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={cn(
                    "relative h-12 w-12 shrink-0 snap-center overflow-hidden rounded-lg border-2 transition-[border-color,opacity] duration-200 md:h-[60px] md:w-[60px] lg:h-[72px] lg:w-[72px]",
                    idx === activeIndex
                      ? "border-primary"
                      : "border-transparent opacity-55 hover:border-border-strong hover:opacity-85",
                  )}
                  aria-label={`Ver imagen ${idx + 1}`}
                >
                  <Image
                    src={imageErrors.has(idx) ? fallbackImage.src : src}
                    alt={`${title} - Miniatura ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 48px, (max-width: 768px) 60px, 72px"
                    className="object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-xl"
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Galería de ${title}`}
            onClick={closeLightbox}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-border-strong bg-card text-foreground transition-[background-color,transform] duration-150 hover:bg-surface active:scale-95"
              aria-label="Cerrar galería"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2">
              <span className="rounded-full border border-border-strong bg-card px-4 py-2 text-xs font-medium tabular-nums text-foreground">
                {lightboxIndex + 1} / {allImages.length}
              </span>
            </div>

            <div
              className="relative flex h-full max-h-[85vh] w-full max-w-[90vw] items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={imageErrors.has(lightboxIndex) ? fallbackImage.src : allImages[lightboxIndex]}
                    alt={`${title} - Vista completa ${lightboxIndex + 1}`}
                    fill
                    sizes="90vw"
                    priority
                    className="object-contain"
                    onError={() => handleImageError(lightboxIndex)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className="absolute left-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-card text-foreground transition-[background-color,transform] duration-150 hover:bg-surface active:scale-95 sm:flex"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className="absolute right-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-card text-foreground transition-[background-color,transform] duration-150 hover:bg-surface active:scale-95 sm:flex"
                  aria-label="Imagen siguiente"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}

            {allImages.length > 1 && (
              <div className="scrollbar-none absolute bottom-6 left-1/2 z-10 flex max-w-[90vw] -translate-x-1/2 gap-2 overflow-x-auto rounded-xl border border-border-strong bg-card/90 p-2 backdrop-blur-md">
                {allImages.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={cn(
                      "relative size-10 shrink-0 overflow-hidden rounded-md border-2 transition-[border-color,opacity] duration-150",
                      idx === lightboxIndex
                        ? "border-primary"
                        : "border-transparent opacity-45 hover:opacity-75",
                    )}
                    aria-label={`Ir a imagen ${idx + 1}`}
                  >
                    <Image
                      src={imageErrors.has(idx) ? fallbackImage.src : src}
                      alt={`Miniatura ${idx + 1}`}
                      fill
                      sizes="40px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
