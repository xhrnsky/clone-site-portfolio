"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useLayoutEffect,
  useRef,
  type ComponentProps,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Magnetic hover measured on the source: within `radius` px of the area's centre the target
 * grows by up to `strength` and drifts `pull` × the cursor offset, both eased by (1 − d/r)².
 * Cards: r 120, +6%, 0.25. Nav items: r 57, +2%, 0.14. Smoothing comes from a CSS spring.
 */
export type MagnetConfig = { radius: number; strength: number; pull: number };

export const CARD_MAGNET: MagnetConfig = { radius: 120, strength: 0.06, pull: 0.25 };
export const NAV_MAGNET: MagnetConfig = { radius: 57, strength: 0.02, pull: 0.14 };

export function useMagnet<T extends HTMLElement>({ radius, strength, pull }: MagnetConfig) {
  const target = useRef<T>(null);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = target.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const f = Math.max(0, 1 - Math.hypot(dx, dy) / radius) ** 2;
    el.style.transform = `translate(${dx * pull * f}px, ${dy * pull * f}px) scale(${1 + strength * f})`;
  };
  const onPointerLeave = () => {
    if (target.current) target.current.style.transform = "";
  };

  return { target, handlers: { onPointerMove, onPointerLeave } };
}

/** Clipped card tile whose contents follow the cursor magnetically. */
export function MagnetTile({
  className,
  style,
  overlay,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  /** Rendered above the moving layer (e.g. hover badges). */
  overlay?: ReactNode;
  children: ReactNode;
}) {
  const { target, handlers } = useMagnet<HTMLDivElement>(CARD_MAGNET);
  return (
    <div className={className} style={style} {...handlers}>
      <div ref={target} className="gg-magnet absolute inset-0">
        {children}
      </div>
      {overlay}
    </div>
  );
}

/** Nav pill: the link is the hit area, the inner box carries the hover tint and moves. */
export function MagnetLabel({ className, children }: { className?: string; children: ReactNode }) {
  const { target, handlers } = useMagnet<HTMLSpanElement>(NAV_MAGNET);
  return (
    <span className="block" {...handlers}>
      <span ref={target} className={cn("gg-magnet gg-nav-pill block rounded-[8px] p-2", className)}>
        {children}
      </span>
    </span>
  );
}

/*
 * Page transition, as on the source: Framer wraps client navigation in
 * `document.startViewTransition` and wipes the new page in over the old one (CSS in guglieri.css).
 * React's <ViewTransition> skips the root snapshot when only boundary content changes, so the
 * transition is driven by hand: the callback resolves once the destination route has committed.
 */
let pendingRoute: { path: string; resolve: () => void } | null = null;

/** The static export uses trailing slashes (`/about/`) while usePathname() reports `/about`. */
const samePath = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");

function wipeTo(href: string, push: (href: string) => void): boolean {
  if (typeof document.startViewTransition !== "function") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const url = new URL(href, window.location.href);
  if (url.origin !== window.location.origin) return false;
  const path = url.pathname;
  if (samePath(path, window.location.pathname)) return false;
  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        pendingRoute = { path, resolve };
        // Never leave the page frozen if the route is slow to arrive.
        window.setTimeout(resolve, 1500);
        push(href);
      }),
  );
  return true;
}

/** Resolves the pending view transition after the new route has rendered. Mount once per layout. */
export function RouteTransitionListener() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    if (pendingRoute && samePath(pendingRoute.path, pathname)) {
      pendingRoute.resolve();
      pendingRoute = null;
    }
  }, [pathname]);
  return null;
}

/** next/link with the source's wipe transition on client navigation. */
export function TransitionLink({ href, onNavigate, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onNavigate={(e) => {
        onNavigate?.(e);
        if (wipeTo(href, router.push)) e.preventDefault();
      }}
      {...props}
    />
  );
}
