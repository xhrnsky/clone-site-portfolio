import type { ReactNode } from "react";

/** Right-column display statement used at the top of /work and /about. */
export function HeroStatement({ children }: { children: ReactNode }) {
  return (
    <section className="overflow-x-clip bg-white px-4 pt-[44px] pb-[64px] min-[810px]:pt-5 min-[810px]:pb-[109px] min-[1200px]:pb-[104px]">
      <h1 className="gg-t-display text-[var(--gg-ghost)] min-[810px]:ml-[50%] min-[1200px]:-mr-4">{children}</h1>
    </section>
  );
}

/** Black emphasis inside a grey statement. */
export function Em({ children }: { children: ReactNode }) {
  return <span className="text-[var(--gg-black)]">{children}</span>;
}
