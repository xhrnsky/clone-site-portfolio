"use client";

import "./logo-carousel.css";
import Image from "next/image";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type CarouselLogo = { src: string; alt: string };

type LogoCarouselProps = {
  logos: readonly CarouselLogo[];
  /** Logos shown at once; the source shows 4. */
  columns?: number;
  /** Time between swaps in ms (source: 2000). */
  interval?: number;
  /** Delay before the first swap in ms (source: 500). */
  startDelay?: number;
  /** Stretch the grey band to the full viewport width, as on the source page. */
  bleed?: boolean;
  className?: string;
  /** Extra classes for every logo image, e.g. `brightness-0` to show white artwork in black. */
  logoClassName?: string;
};

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/**
 * Splits the logos into rows of `columns`, wrapping around the list until every logo has shown
 * equally often. With at least 2 × `columns` logos, consecutive rows never repeat a logo.
 */
function toRows(logos: readonly CarouselLogo[], columns: number): CarouselLogo[][] {
  if (!logos.length) return [];
  const count = logos.length / gcd(logos.length, columns);
  return Array.from({ length: count }, (_, row) =>
    Array.from({ length: columns }, (_, slot) => logos[(row * columns + slot) % logos.length]),
  );
}

/**
 * Rows of logos that swap on a timer: the visible row lifts out blurred while the next rises in,
 * staggered slot by slot. Recreated from https://rauno.me/craft/logo-carousel.
 */
export function LogoCarousel({
  logos,
  columns = 4,
  interval = 2000,
  startDelay = 500,
  bleed = false,
  className,
  logoClassName,
}: LogoCarouselProps) {
  const rows = useMemo(() => toRows(logos, columns), [logos, columns]);
  const [index, setIndex] = useState(0);
  const [pristine, setPristine] = useState(true);

  useEffect(() => {
    if (rows.length < 2) return;
    // Rows mount one at a time, so fetch every logo up front to avoid an empty slot on entry.
    for (const { src } of logos) new window.Image().src = src;
    const advance = () => setIndex((i) => (i + 1) % rows.length);
    // Same schedule as the source: one swap after `startDelay`, then every `interval` from mount.
    const first = window.setTimeout(() => {
      setPristine(false);
      advance();
    }, startDelay);
    const loop = window.setInterval(advance, interval);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
    };
  }, [rows.length, logos, interval, startDelay]);

  if (!rows.length) return null;

  const current = rows[index % rows.length];
  const next = rows[(index + 1) % rows.length];

  const renderRow = (row: CarouselLogo[], dir: "exit" | "enter") => (
    // Keyed by index so both rows remount, restarting their animations, on every swap.
    <div key={`${dir}-${index}`} className="lc-row" data-dir={dir} aria-hidden={dir === "exit" || undefined}>
      {row.map((logo, i) => (
        <div key={`${logo.src}-${i}`} className="lc-item" style={{ "--lc-i": i } as CSSProperties}>
          <Image
            src={logo.src}
            alt={dir === "exit" ? "" : logo.alt}
            width={150}
            height={150}
            unoptimized
            draggable={false}
            className={cn("lc-logo", logoClassName)}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className={cn("lc", className)} data-bleed={bleed || undefined} data-pristine={pristine || undefined}>
      <div className="lc-stage">
        {renderRow(current, "exit")}
        {renderRow(next, "enter")}
      </div>
    </div>
  );
}
