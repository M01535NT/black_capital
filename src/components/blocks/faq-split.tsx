"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqSplitProps {
  eyebrow?: string;
  title: string;
  description: string;
  items: FaqItem[];
  actionHref: string;
  actionLabel: string;
}

/** Bloque FAQ en 2 columnas estilo Tailwind Plus con entrada BlurFade y acordeón fluido. */
export function FaqSplit({
  eyebrow = "Preguntas frecuentes",
  title,
  description,
  items,
  actionHref,
  actionLabel,
}: FaqSplitProps) {
  const [open, setOpen] = useState(-1);

  return (
    <section className="relative border-t border-[#2B3139] bg-[#0B0E11]">
      <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-10 lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-16 lg:py-24">
        <BlurFade className="mb-10 lg:mb-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
            <AnimatedShinyText>{eyebrow}</AnimatedShinyText>
          </p>
          <h2 className="text-display-2 mb-0 text-[#EAECEF]">{title}</h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[#848E9C]">{description}</p>
          <Link
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-[#2B3139] bg-[#1E2329] px-4 text-xs font-semibold uppercase tracking-[0.04em] text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
          >
            <MessageCircle className="h-4 w-4 text-[#F0B90B]" aria-hidden="true" />
            <span>{actionLabel}</span>
          </Link>
        </BlurFade>

        <BlurFade delay={0.08} className="border-b border-[#2B3139]">
          {items.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={faq.q} className="border-t border-[#2B3139]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#F0B90B]"
                >
                  <span className="font-display text-base font-semibold leading-snug text-[#EAECEF] sm:text-lg">
                    {faq.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-display text-2xl leading-none text-[#F0B90B] transition-transform duration-300"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                  >
                    +
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-sm leading-relaxed text-[#848E9C] sm:text-base">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </BlurFade>
      </div>
    </section>
  );
}
