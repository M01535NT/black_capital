"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface TextAnimateProps {
  children: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  variant?: "mask-rise" | "blur-up";
}

/**
 * TextAnimate: revela texto palabra por palabra con máscara editorial ascendente ("mask-rise")
 * o desenfoque ascendente ("blur-up"), sin desbordar a 320px y con degradación inmediata en reduced-motion.
 */
export function TextAnimate({
  children,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.05,
  duration = 0.56,
  variant = "mask-rise",
}: TextAnimateProps) {
  const reduce = usePrefersReducedMotion();
  const words = children.split(" ");

  return (
    <span className={cn("inline", className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={cn(
            "inline-block align-bottom",
            !reduce && variant === "mask-rise" && "overflow-y-clip pb-[0.08em] -mb-[0.08em]",
          )}
        >
          {reduce ? (
            <span className={cn("inline-block", wordClassName)}>{word}</span>
          ) : (
            <motion.span
              className={cn("inline-block will-change-transform", wordClassName)}
              initial={
                variant === "mask-rise"
                  ? { opacity: 0, y: "108%" }
                  : { opacity: 0, y: 14 }
              }
              animate={
                variant === "mask-rise"
                  ? { opacity: 1, y: "0%" }
                  : { opacity: 1, y: 0 }
              }
              transition={{
                duration,
                delay: delay + index * stagger,
                ease: EASE_OUT,
              }}
            >
              {word}
            </motion.span>
          )}
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}
