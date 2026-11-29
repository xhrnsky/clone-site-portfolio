import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Load-in fade used by the source's hero statements (Framer appear: opacity 0 → 1,
 * spring stiffness 400 / damping 30). `delay` is in seconds, taken per word from the source.
 */
export function Appear({ delay, className, children }: { delay: number; className?: string; children: ReactNode }) {
  return (
    <span className={cn("hr-appear", className)} style={{ "--hr-appear-delay": `${delay}s` } as CSSProperties}>
      {children}
    </span>
  );
}

/** Splits a phrase into words that fade in at the given delays (one delay per word). */
export function AppearWords({ text, delays, className }: { text: string; delays: number[]; className?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Appear key={`${word}-${i}`} delay={delays[i] ?? delays[delays.length - 1]} className={className}>
          {word}
          {i < words.length - 1 ? " " : null}
        </Appear>
      ))}
    </>
  );
}
