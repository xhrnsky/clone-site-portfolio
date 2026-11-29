"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isExternal, NAV } from "./data";
import { LocalTime } from "./local-time";
import { MagnetLabel, TransitionLink } from "./motion";

export function SiteHeader() {
  const pathname = usePathname();
  // The homepage is the Work index, so "Work" is active there and on case studies.
  const isActive = (href: string) => pathname === href || (href === "/" && pathname.startsWith("/work/"));

  return (
    <>
      <header
        className={cn(
          "group/header relative bg-white px-4 pt-4 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[var(--gg-line)]",
          // Source case pages reserve space above the phone header (48px Tadpole, 96px Composer/Opal C1).
          pathname === "/work/tadpole" && "pt-16 min-[810px]:pt-4",
          (pathname === "/work/composer" || pathname === "/work/opalcamera") && "pt-28 min-[810px]:pt-4",
        )}
      >
        <div className="flex flex-col gap-4 pb-6 min-[810px]:flex-row min-[810px]:gap-0 min-[810px]:pb-[46px]">
          <div className="min-[810px]:w-1/2">
            <p className="gg-t-name text-[var(--gg-ink)]">Claudio Guglieri</p>
            <p className="gg-t-header text-[var(--gg-faint)]">
              Local time — <LocalTime /> San Francisco, CA.
            </p>
          </div>
          {/* Source: hovering the header darkens the lede (~250ms). */}
          <p className="gg-t-lede text-[var(--gg-faint)] transition-colors duration-[250ms] ease-out group-hover/header:text-[var(--gg-ink)] min-[810px]:w-1/2 min-[810px]:pr-0">
            Designer and educator with two decades of experience specialized in designing products, digital
            experiences, and building overpowered teams obsessed with craft.
          </p>
        </div>
      </header>

      <nav
        aria-label="Primary"
        className="sticky top-0 z-[2] hidden h-[60px] items-center bg-white pt-[14px] pr-4 pb-[14px] pl-2 min-[810px]:flex"
      >
        {NAV.map((item) => {
          // Home also points to the Work index; only "Work" shows the active state.
          const active = item.label !== "Home" && isActive(item.href);
          const label = (
            <MagnetLabel className={active ? "text-[var(--gg-ink)]" : "text-[var(--gg-faint)]"}>{item.label}</MagnetLabel>
          );
          return isExternal(item.href) ? (
            <a key={item.label} href={item.href} className="gg-t-nav block">
              {label}
            </a>
          ) : (
            <TransitionLink key={item.label} href={item.href} className="gg-t-nav block" aria-current={active ? "page" : undefined}>
              {label}
            </TransitionLink>
          );
        })}
      </nav>
    </>
  );
}
