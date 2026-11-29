import type { Metadata } from "next";
import { AboutPage } from "@/components/sites/hrnsky/about-page";
import { about } from "@/components/sites/hrnsky/data";
import { SiteFooter } from "@/components/sites/hrnsky/site-footer";

export const metadata: Metadata = {
  title: "About — Tomas Harensky",
  description: "hrnsky.com represents the work of Tomas Harensky.",
};

export default function About() {
  return (
    <>
      <AboutPage />
      <SiteFooter next={{ label: "Work", href: "/", image: about.nextImage, theme: "light" }} />
    </>
  );
}
