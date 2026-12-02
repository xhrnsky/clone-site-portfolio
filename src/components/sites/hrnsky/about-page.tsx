import type { CSSProperties } from "react";
import Image from "next/image";
import { LogoCarousel } from "@/components/logo-carousel/logo-carousel";
import { about, PARTNER_LOGOS, type ExperienceEntry } from "./data";
import { Appear, AppearWords } from "./appear";
import { Em, HeroStatement } from "./hero-statement";
import { WorkCard } from "./work-card";

function GoldenGate() {
  return (
    <Image
      src="/sites/hrnsky/images/N8mFr4U5E9C2xU5TKcXoyf6Fo.svg"
      alt="Golden Gate Bridge"
      width={85}
      height={73}
      preload
      className="mx-[0.06em] inline-block h-[1.14em] w-[1.33em] -translate-y-[0.03em] object-contain align-top"
    />
  );
}

function Entry({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="border-b border-[rgba(0,0,0,0.1)] pt-7 pb-8 first:pt-0 min-[1200px]:pt-9">
      <div className="flex items-center justify-between">
        <Image src={entry.icon} alt="" width={68} height={68} unoptimized className="size-[68px]" />
        <span className="hr-t-pill rounded-[20px] bg-[var(--hr-tile)] px-4 py-[9px] text-[var(--hr-ink)]">
          {entry.years}
        </span>
      </div>
      <h3 className="hr-t-company mt-4 text-[var(--hr-ink)] min-[1200px]:mt-6">{entry.company}</h3>
      <p className="hr-t-role text-[var(--hr-ink)]">{entry.role}</p>
      <div className="mt-4 flex flex-col gap-5 min-[1200px]:mt-6">
        {entry.body.map((p) => (
          <p key={p.slice(0, 32)} className="hr-t-body text-[var(--hr-muted)]">
            {p}
          </p>
        ))}
      </div>
      {entry.cards.length ? (
        <div className="mt-12 -mb-4">
          {entry.selected ? <p className="hr-t-role mb-[17px] text-[rgba(17,17,17,0.3)]">Selected projects</p> : null}
          <div className="grid grid-cols-3 gap-x-1">
            {entry.cards.map((card, i) => (
              <WorkCard
                key={`${card.title}-${i}`}
                card={card}
                sizes="(min-width: 810px) 16vw, 33vw"
                captionClassName={entry.compact ? "pb-[20px]" : "pb-[26px] min-[1200px]:pb-[25px]"}
                tileClassName="min-[810px]:max-[1199px]:aspect-(--rt)"
                tileStyle={{ "--rt": entry.tabletCardRatio } as CSSProperties}
                badge={card.href.startsWith("/work/") ? "CASE STUDY" : undefined}
              />
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function AboutPage() {
  const [heroLeft, heroRight] = about.heroImgs;
  return (
    <main>
      <HeroStatement>
        {/* Per-word delays copied from the source's appear animations. */}
        <AppearWords text="Tomas is a" delays={[0.1, 0.3, 0.35]} />{" "}
        <Em>
          <Appear delay={0.4}>designer,</Appear>
        </Em>{" "}
        <AppearWords text="lecturer, and director, based in" delays={[0.45, 0.5, 0.6, 0.65, 0.7]} />{" "}
        <Appear delay={0.25}>
          <GoldenGate />
        </Appear>{" "}
        <Appear delay={0.8} className="whitespace-nowrap">
          <Em>San Francisco,</Em>
        </Appear>{" "}
        <Appear delay={0.9}>California.</Appear>
      </HeroStatement>

      <div className="grid grid-cols-1 gap-1 px-4 min-[810px]:grid-cols-2">
        <div className="relative hidden aspect-[482/540] overflow-hidden rounded-2xl min-[810px]:block min-[1200px]:aspect-[702/723]">
          <Image src={heroLeft} alt="Tomas Harensky at work" fill sizes="50vw" preload className="object-cover" />
        </div>
        <div className="relative aspect-[358/630] overflow-hidden rounded-2xl min-[810px]:aspect-[482/540] min-[1200px]:aspect-[702/723]">
          <Image
            src={heroRight}
            alt="Portrait of Tomas Harensky"
            fill
            sizes="(min-width: 810px) 50vw, 100vw"
            preload
            className="object-cover"
          />
        </div>
      </div>

      <section className="px-4 pt-16 pb-[23px] min-[810px]:flex min-[810px]:pt-[72px] min-[810px]:pb-[73px]">
        <div className="hidden min-[810px]:block min-[810px]:w-1/2">
          <h2 className="hr-t-section sticky top-[64px] text-black">Info</h2>
        </div>
        <div className="flex flex-col gap-5 min-[810px]:w-1/2 min-[1200px]:pr-4">
          {about.bio.map((p) => (
            <p key={p.slice(0, 32)} className="hr-t-intro text-[var(--hr-ink)]">
              {p}
            </p>
          ))}
          {/* Partner artwork is white, so it is drawn black and inset like the source's logos. */}
          <LogoCarousel logos={PARTNER_LOGOS} className="mt-11" logoClassName="p-[12.5%] brightness-0" />
        </div>
      </section>

      <div className="mx-4 h-px bg-[rgba(0,0,0,0.1)]" />

      <section className="px-4 pt-[64px] min-[810px]:flex min-[810px]:pt-[94px] min-[1200px]:pt-[128px]">
        <div className="mb-[10px] min-[810px]:mb-0 min-[810px]:w-1/2">
          <h2 className="hr-t-section text-black min-[810px]:sticky min-[810px]:top-[64px]">Work Experience</h2>
        </div>
        <div className="min-[810px]:w-1/2 min-[1200px]:pr-4">
          {about.entries.map((entry) => (
            <Entry key={entry.company} entry={entry} />
          ))}

          <div className="pt-[30px]">
            <p className="hr-t-company text-[var(--hr-ink)]">{about.early.title}</p>
            <p className="hr-t-company text-[var(--hr-ink)]">{about.early.subtitle}</p>
            {about.early.body.map((p) => (
              <p key={p.slice(0, 32)} className="hr-t-body mt-[35px] text-[var(--hr-muted)]">
                {p}
              </p>
            ))}
          </div>

          <ul className="grid grid-cols-7 gap-y-6 px-2 pt-[72px] pb-[61px] opacity-70 min-[810px]:pr-2 min-[810px]:pl-0">
            {about.logos.map((src) => (
              <li key={src} className="aspect-[97/41]">
                <Image src={src} alt="" width={97} height={41} unoptimized className="size-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
