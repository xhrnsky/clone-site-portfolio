"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isExternal, NAV, SOCIALS } from "./data";
import { TransitionLink } from "./motion";

const MENU_ITEMS = NAV.filter((item) => ["Feed", "About", "Work", "Talks", "Press"].includes(item.label));
const MENU_SOCIALS = [SOCIALS[0], SOCIALS[2], SOCIALS[1]];

function HouseIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" aria-hidden="true">
      <path d="M16 17V7.71429L8 0L0 7.71429V17H6H10H16Z" fill="#111111" />
    </svg>
  );
}

/** Phone-only navigation: floating round button that opens a fullscreen black menu. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close when the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="min-[810px]:hidden">
      <div
        id="gg-mobile-menu"
        className="gg-menu-overlay fixed inset-0 z-[3] overflow-hidden bg-black"
        data-open={open}
        aria-hidden={!open}
      >
        <div className="gg-menu-content flex h-full flex-col items-center justify-center pb-[66px]">
          <ul className="flex flex-col items-center">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                {isExternal(item.href) ? (
                  <a href={item.href} className="gg-t-menu block text-white" tabIndex={open ? 0 : -1}>
                    {item.label}
                  </a>
                ) : (
                  <TransitionLink
                    href={item.href}
                    className="gg-t-menu block text-white"
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </TransitionLink>
                )}
              </li>
            ))}
          </ul>
          <ul className="mt-[40px] flex gap-4">
            {MENU_SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="gg-t-menu-social text-[#575757]"
                  tabIndex={open ? 0 : -1}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="gg-mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 left-1/2 z-[4] flex size-14 -translate-x-1/2 items-center justify-center rounded-[32px] bg-[#ededed]"
      >
        <HouseIcon />
      </button>
    </div>
  );
}
