import type { CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { CaseSection, CaseStudy as CaseStudyData, MediaImage } from "./data";

const COLS: Record<number, string> = {
  1: "min-[810px]:grid-cols-1",
  2: "min-[810px]:grid-cols-2",
  3: "min-[810px]:grid-cols-3",
  4: "min-[810px]:grid-cols-4",
};

function Tile({ image, radius, sizes, alt, preload }: { image: MediaImage; radius: number; sizes: string; alt: string; preload?: boolean }) {
  return (
    <div
      className={cn(
        "relative aspect-(--rp) overflow-hidden min-[810px]:aspect-(--rt) min-[1200px]:aspect-(--r)",
        radius === 16 && "rounded-2xl",
        radius === 8 && "rounded-lg",
      )}
      style={
        {
          "--r": image.ratio,
          "--rt": image.tabletRatio ?? image.ratio,
          "--rp": image.phoneRatio ?? image.ratio,
        } as CSSProperties
      }
    >
      <Image src={image.src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
    </div>
  );
}

function Section({ section, title }: { section: CaseSection; title: string }) {
  const label = section.title ?? title;
  return (
    <section>
      {section.title || section.subtitle ? (
        <div
          className={cn(
            "flex flex-col gap-[2px] pt-8 pb-3 min-[810px]:flex-row min-[810px]:gap-0",
            // Two-column labels are hidden on phone in the source.
            section.subtitleRight && "hidden min-[810px]:flex",
          )}
        >
          <div className="flex flex-col gap-[2px] min-[810px]:w-1/2">
            {section.title ? <p className="hr-t-label text-[var(--hr-ink)]">{section.title}</p> : null}
            {section.subtitle ? <p className="hr-t-sublabel text-[var(--hr-muted)]">{section.subtitle}</p> : null}
          </div>
          {section.subtitleRight ? (
            <p className="hr-t-sublabel hidden text-[var(--hr-muted)] min-[810px]:block min-[810px]:w-1/2 min-[810px]:self-end min-[810px]:pl-[5px]">
              {section.subtitleRight}
            </p>
          ) : null}
        </div>
      ) : null}
      <div className="flex flex-col gap-1">
        {section.rows.map((row, i) => (
          <div key={i} className={cn("grid grid-cols-1 gap-1", COLS[row.cols])}>
            {row.items.map((item) => (
              <Tile
                key={item.src}
                image={item}
                radius={row.radius}
                alt={label}
                sizes={row.cols === 1 ? "100vw" : `(min-width: 810px) ${Math.round(100 / row.cols)}vw, 100vw`}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function CaseStudy({ data }: { data: CaseStudyData }) {
  return (
    <main>
      <div
        className={cn(
          "flex items-end justify-between gap-4 bg-white px-4 pt-6 min-[810px]:pt-0",
          // The borderless (radius 0) hero sits directly under the title on the source.
          data.hero.radius === 0 ? "pb-2" : "pb-8",
        )}
      >
        <h1 className="hr-t-display text-[var(--hr-black)] min-[810px]:ml-[50%]">{data.title}</h1>
        <p className="hr-t-header mb-[7px] shrink-0 text-[#cccccc]">{data.year}</p>
      </div>

      <div className="px-4">
        <Tile image={data.hero} radius={data.hero.radius} alt={data.title} sizes="100vw" preload />
      </div>

      <div className="px-4 pt-[48px] pb-[36px] min-[810px]:pt-[87px] min-[810px]:pb-[80px]">
        <div className="min-[810px]:ml-[50%] min-[810px]:pr-4">
          <div className={cn("flex flex-col", data.introGap === 20 && "gap-5")}>
            {data.intro.map((p) => (
              <p key={p.slice(0, 32)} className="hr-t-intro text-[var(--hr-ink)]">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-11">
            {data.credits.map((c) => (
              <li
                key={c}
                className={cn(
                  "hr-t-credits text-[var(--hr-muted)]",
                  data.creditSize === "md" && "hr-t-credits-md",
                )}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-1 px-4" style={{ paddingBottom: data.bottomGap }}>
        {data.sections.map((s, i) => (
          <Section key={i} section={s} title={data.title} />
        ))}
      </div>
    </main>
  );
}
