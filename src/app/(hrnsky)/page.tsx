import type { Metadata } from "next";
import { SiteFooter } from "@/components/sites/hrnsky/site-footer";
import { WorkIndex } from "@/components/sites/hrnsky/work-index";

export const metadata: Metadata = {
  title: "Work by Tomas Harensky",
  description: "hrnsky.com represents the work of Tomas Harensky.",
};

export default function HomePage() {
  return (
    <>
      <WorkIndex />
      <SiteFooter
        next={{
          label: "Talks.",
          href: "/",
          image: "/sites/hrnsky/images/V0H0vkRo8mCS0Iix5rcLeDFE.jpg",
          theme: "dark",
        }}
      />
    </>
  );
}
