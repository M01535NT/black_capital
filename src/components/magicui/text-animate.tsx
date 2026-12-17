"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface TextAnimateProps {
  children: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}

/** Magic UI TextAnimate: revela texto palabra por palabra con efecto blurInUp sin desbordar en móvil. */
export function TextAnimate({
  children,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  duration = 0.52,
}: TextAnimateProps) {
  const reduce = useReducedMotion();
  const words = children.split(" ");

  if (reduce) {
    return <span className={cn("inline", className)}>{children}</span>;
  }

  return (
    <span className={cn("inline", className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block">
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration,
              delay: delay + index * stagger,
              ease: EASE_OUT,
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}
