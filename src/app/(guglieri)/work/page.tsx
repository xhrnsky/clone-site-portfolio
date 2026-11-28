import type { Metadata } from "next";
import { SiteFooter } from "@/components/sites/guglieri/site-footer";
import { WorkIndex } from "@/components/sites/guglieri/work-index";

export const metadata: Metadata = {
  title: "Work by Claudio guglieri",
  description: "Guglieri.com represents the work of Claudio Guglieri.",
};

export default function WorkPage() {
  return (
    <>
      <WorkIndex />
      <SiteFooter
        next={{
          label: "Talks.",
          href: "/work",
          image: "/sites/guglieri/images/V0H0vkRo8mCS0Iix5rcLeDFE.jpg",
          theme: "dark",
        }}
      />
    </>
  );
}
