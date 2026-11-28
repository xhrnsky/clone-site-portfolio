import type { Metadata } from "next";
import { AboutPage } from "@/components/sites/guglieri/about-page";
import { about } from "@/components/sites/guglieri/data";
import { SiteFooter } from "@/components/sites/guglieri/site-footer";

export const metadata: Metadata = {
  title: "About — Claudio guglieri",
  description: "Guglieri.com represents the work of Claudio Guglieri.",
};

export default function About() {
  return (
    <>
      <AboutPage />
      <SiteFooter next={{ label: "Work", href: "/work", image: about.nextImage, theme: "light" }} />
    </>
  );
}
