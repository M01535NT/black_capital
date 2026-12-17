"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqSplitProps {
  title: string;
  description?: string;
  items: FaqItem[];
  actionHref: string;
  actionLabel: string;
}

/** Bloque FAQ en 2 columnas limpio, sin ceja y con un solo divisor entre filas. */
export function FaqSplit({
  title,
  description,
  items,
  actionHref,
  actionLabel,
}: FaqSplitProps) {
  const [open, setOpen] = useState(-1);

  return (
    <section className="relative border-t border-[#2B3139] bg-[#0B0E11]">
      <div className="mx-auto max-w-[90rem] px-6 py-20 sm:px-10 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-16 lg:py-28">
        <BlurFade className="mb-10 lg:mb-0">
          <h2 className="text-display-2 text-balance mb-0 text-[#EAECEF]">{title}</h2>
          {description && (
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#848E9C]">
              {description}
            </p>
          )}
          <Link
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-[#2B3139] px-5 text-sm font-medium text-[#EAECEF] transition-[border-color,color,transform] duration-200 ease-out hover:border-[#F0B90B] hover:text-[#F0B90B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
          >
            <MessageCircle className="h-4 w-4 text-[#F0B90B]" aria-hidden="true" />
            <span>{actionLabel}</span>
          </Link>
        </BlurFade>

        <BlurFade delay={0.06} className="divide-y divide-[#2B3139]">
          {items.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-[#F0B90B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
                >
                  <span className="font-display text-lg font-medium leading-snug text-[#EAECEF]">
                    {faq.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-display text-2xl leading-none text-[#F0B90B] transition-transform duration-200 ease-out"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                  >
                    +
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-base leading-relaxed text-[#848E9C]">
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
