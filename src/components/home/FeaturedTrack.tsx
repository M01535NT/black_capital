"use client";

import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PropertyCard, type PropertyCardData } from "@/components/property/PropertyCard";
import { ensureGsapRegistered, GSAP_EASE, MOTION_MEDIA } from "@/lib/gsap-register";

export function FeaturedTrack({ properties }: { properties: PropertyCardData[] }) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      MOTION_MEDIA.allowMotion,
      () => {
        if (!track.current) return;
        const cards = track.current.querySelectorAll<HTMLElement>("[data-featured-slide]");
        if (cards.length === 0) return;

        gsap.fromTo(
          cards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: track.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      },
      track,
    );

    return () => mm.revert();
  }, []);

  function move(direction: number) {
    const node = track.current;
    if (!node) return;
    const firstCard = node.firstElementChild as HTMLElement | null;
    node.scrollBy({
      left:
        direction *
        ((firstCard?.offsetWidth ?? node.clientWidth) +
          parseFloat(getComputedStyle(node).columnGap || "0")),
      behavior: reduce ? "instant" : "smooth",
    });
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-end gap-2 px-6 sm:px-10 lg:px-16">
        <button
          type="button"
          aria-label="Propiedades anteriores"
          aria-controls={trackId}
          onClick={() => move(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121] bg-[#141414] text-[#9E9E9E] transition-colors duration-200 ease-out hover:border-[#2A2A2A] hover:bg-[#181818] hover:text-white active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Siguientes propiedades"
          aria-controls={trackId}
          onClick={() => move(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#212121] bg-[#141414] text-[#9E9E9E] transition-colors duration-200 ease-out hover:border-[#2A2A2A] hover:bg-[#181818] hover:text-white active:scale-95"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div
        ref={track}
        id={trackId}
        role="region"
        aria-label="Propiedades destacadas"
        tabIndex={0}
        className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 [scroll-padding-inline:1.5rem] sm:px-10 sm:[scroll-padding-inline:2.5rem] lg:px-16 lg:[scroll-padding-inline:4rem] focus-visible:outline-2 focus-visible:outline-[#F0B90B]"
      >
        {properties.map((property, i) => (
          <div
            key={property.id}
            data-featured-slide=""
            className="w-full shrink-0 snap-start md:w-[calc((100%-1.5rem)/2)] xl:w-[calc((100%-3rem)/3)]"
          >
            <PropertyCard property={property} variant="featured" index={i} disableMotion />
          </div>
        ))}
      </div>
    </div>
  );
}
