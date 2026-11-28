import "@/components/sites/guglieri/guglieri.css";
import { MobileMenu } from "@/components/sites/guglieri/mobile-menu";
import { RouteTransitionListener } from "@/components/sites/guglieri/motion";
import { SiteHeader } from "@/components/sites/guglieri/site-header";

export default function GuglieriLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="gg">
      <SiteHeader />
      {children}
      <RouteTransitionListener />
      <MobileMenu />
    </div>
  );
}
