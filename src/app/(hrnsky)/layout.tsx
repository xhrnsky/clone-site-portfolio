import "@/components/sites/hrnsky/hrnsky.css";
import { MobileMenu } from "@/components/sites/hrnsky/mobile-menu";
import { RouteTransitionListener } from "@/components/sites/hrnsky/motion";
import { SiteHeader } from "@/components/sites/hrnsky/site-header";

export default function HrnskyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="gg">
      <SiteHeader />
      {children}
      <RouteTransitionListener />
      <MobileMenu />
    </div>
  );
}
