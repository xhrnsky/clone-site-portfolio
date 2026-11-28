import type { CSSProperties } from "react";
import Image from "next/image";
import { work, type Card } from "./data";
import { Appear, AppearWords } from "./appear";
import { Em, HeroStatement } from "./hero-statement";
import { WorkCard } from "./work-card";

function Idea() {
  // The word sits under a fluffy orange render, offset like the source (−8px, −16px at 64px type).
  return (
    <span className="relative inline-block">
      <Appear delay={0.65}>
        <Em>idea</Em>
      </Appear>
      <Image
        src="/sites/guglieri/images/Fezn3nhoJcnMIOjfNb7rJDFENc.webp"
        alt=""
        width={187}
        height={132}
        preload
        style={{ "--gg-appear-delay": "0.1s" } as CSSProperties}
        className="gg-appear pointer-events-none absolute top-[-0.25em] left-[-0.125em] h-[2.0625em] w-[2.92em] max-w-none object-contain"
      />
    </span>
  );
}

function FinalFinal() {
  return (
    <span className="relative mr-[0.125em] ml-[0.125em] inline-block text-[var(--gg-black)]">
      <span
        aria-hidden="true"
        style={{ "--gg-appear-delay": "0.1s" } as CSSProperties}
        className="gg-appear absolute -top-[0.03em] -right-[0.14em] -bottom-[0.09em] -left-[0.25em] rounded-[100px] bg-[var(--gg-yellow)]"
      />
      <Appear delay={0.75} className="relative">
        final_final
      </Appear>
    </span>
  );
}

function SectionHeading({ children, as = "h2", className = "gg-t-h2" }: { children: string; as?: "h2"; className?: string }) {
  const Tag = as;
  return <Tag className={`${className} text-[var(--gg-black)] min-[810px]:ml-[50%]`}>{children}</Tag>;
}

function Grid({ cards, variant }: { cards: Card[]; variant: "large" | "small" }) {
  const cols =
    variant === "large"
      ? "grid-cols-1 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3"
      : "grid-cols-2 min-[810px]:grid-cols-4 min-[1200px]:grid-cols-6";
  const sizes =
    variant === "large"
      ? "(min-width: 1200px) 33vw, (min-width: 810px) 50vw, 100vw"
      : "(min-width: 1200px) 17vw, (min-width: 810px) 25vw, 50vw";
  return (
    <div className={`mt-7 grid gap-x-1 ${cols}`}>
      {cards.map((card) => (
        <WorkCard
          key={card.title}
          card={card}
          sizes={sizes}
          captionClassName={
            variant === "large"
              ? "pb-[43px] min-[810px]:pb-[44px] min-[1200px]:pb-[25px]"
              : "pb-[34px] min-[810px]:pb-[31px] min-[1200px]:pb-[25px]"
          }
        />
      ))}
    </div>
  );
}

export function WorkIndex() {
  return (
    <main>
      <HeroStatement>
        {/* Per-word delays copied from the source's appear animations. */}
        <AppearWords text="I design and" delays={[0.1, 0.3, 0.35]} />{" "}
        <Em>
          <AppearWords text="lead teams" delays={[0.4, 0.4]} />
        </Em>{" "}
        <AppearWords text="designing software and experiences from" delays={[0.45, 0.5, 0.6, 0.65, 0.7]} /> <Idea />{" "}
        <Appear delay={0.9}>to</Appear> <FinalFinal />{" "}
        <Em>
          <Appear delay={0.8}>product.</Appear>
        </Em>
      </HeroStatement>

      <div className="px-4 pt-4 pb-[15px] min-[810px]:pb-[59px] min-[1200px]:pb-[58px]">
        <SectionHeading className="gg-t-display">Case studies</SectionHeading>
        <Grid cards={work.caseStudies} variant="large" />

        <div className="pt-[19px] min-[810px]:-mt-[63px] min-[810px]:pt-0 min-[1200px]:mt-0 min-[1200px]:pt-[63px]">
          <SectionHeading>Personal projects</SectionHeading>
          <Grid cards={work.personal} variant="small" />
        </div>

        <div className="pt-[21px] min-[810px]:pt-[49px] min-[1200px]:pt-[51px]">
          <SectionHeading>Recent work</SectionHeading>
          <Grid cards={work.recent} variant="small" />
        </div>
      </div>
    </main>
  );
}
