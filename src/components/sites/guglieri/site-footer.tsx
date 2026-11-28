import Image from "next/image";
import { cn } from "@/lib/utils";
import { EMAIL, SOCIALS } from "./data";
import { TransitionLink } from "./motion";

export type NextLink = { label: string; href: string; image: string; theme: "dark" | "light" };

function Contact() {
  return (
    <section className="relative flex flex-col gap-[42px] bg-white px-4 pt-[64px] pb-[67px] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[var(--gg-line)] min-[810px]:flex-row min-[810px]:gap-0 min-[810px]:py-[116px]">
      <div className="min-[810px]:w-1/2">
        <p className="gg-t-contact text-[var(--gg-ink)]">
          Reach out to connect
          <br />
          or collaborate
        </p>
        <a href={`mailto:${EMAIL}`} target="_blank" rel="noreferrer" className="gg-t-contact block text-[rgba(17,17,17,0.3)]">
          {EMAIL}
        </a>
      </div>
      <ul className="min-[810px]:w-1/2 min-[810px]:pl-[5px]">
        {SOCIALS.map((social) => (
          <li key={social.label} className="h-[38.4px]">
            {/* Source: text fades to 30% on hover (~250ms). */}
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="gg-t-social inline-block text-[var(--gg-ink)] transition-colors duration-[250ms] ease-out hover:text-[rgba(17,17,17,0.3)]"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NextProject({ next }: { next: NextLink }) {
  const light = next.theme === "light";
  const inner = (
    <>
      <Image src={next.image} alt="" fill sizes="100vw" className="gg-next-img object-cover" />
      <span className="relative flex items-baseline px-6 pt-8">
        <span className={cn("gg-t-next", light ? "text-[rgba(17,17,17,0.3)]" : "text-white/20")}>Next —&nbsp;</span>
        <span className={cn("gg-t-next-strong", light ? "text-[var(--gg-ink)]" : "text-white")}>{next.label}</span>
      </span>
    </>
  );
  const className = cn(
    "relative block h-[527px] overflow-hidden min-[810px]:h-[551px]",
    light ? "bg-[#e1e1e1]" : "bg-black",
  );
  // `gg-next` carries the hover (image settles 102% → 100% and dims to 60%); only links get it.
  return next.href ? (
    <TransitionLink href={next.href} className={cn("gg-next", className)}>
      {inner}
    </TransitionLink>
  ) : (
    <div className={className}>{inner}</div>
  );
}

export function SiteFooter({ next }: { next: NextLink }) {
  return (
    <footer>
      <Contact />
      <NextProject next={next} />
    </footer>
  );
}
