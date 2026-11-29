import type { CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Card } from "./data";
import { MagnetTile, TransitionLink } from "./motion";

type Props = {
  card: Card;
  /** Rendered width hint for next/image `sizes`. */
  sizes: string;
  className?: string;
  /** Bottom padding of the caption block; varies per grid in the source. */
  captionClassName?: string;
  /** Overrides the square tile aspect (e.g. per-breakpoint crops). */
  tileClassName?: string;
  tileStyle?: CSSProperties;
  /** Pill revealed on hover in the tile's top-right corner (About: "CASE STUDY"). */
  badge?: string;
};

/** Square grey tile with caption; the image is magnetic on hover and dims to 90%. */
export function WorkCard({ card, sizes, className, captionClassName = "pb-[26px]", tileClassName, tileStyle, badge }: Props) {
  const body = (
    <>
      <MagnetTile
        className={cn("hr-tile relative aspect-square overflow-hidden rounded-2xl bg-[var(--hr-tile)]", tileClassName)}
        style={tileStyle}
        overlay={
          badge ? (
            <span className="hr-badge hr-t-badge absolute top-[10px] right-[10px] rounded-[30px] bg-black/5 px-3 py-2 text-[#666]">
              {badge}
            </span>
          ) : null
        }
      >
        <Image src={card.image} alt={card.title} fill sizes={sizes} className="object-cover" />
      </MagnetTile>
      <div className={cn("flex flex-col gap-[2px] pt-3 pl-2", captionClassName)}>
        <p className="hr-t-label text-[var(--hr-ink)]">{card.title}</p>
        {card.subtitle ? <p className="hr-t-sublabel text-[var(--hr-muted)]">{card.subtitle}</p> : null}
      </div>
    </>
  );

  if (!card.href) return <div className={cn("hr-tile-link block", className)}>{body}</div>;
  return (
    <TransitionLink href={card.href} className={cn("hr-tile-link block", className)}>
      {body}
    </TransitionLink>
  );
}
