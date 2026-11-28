import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sites/guglieri/case-study";
import { CASE_SLUGS, getCaseStudy } from "@/components/sites/guglieri/data";
import { SiteFooter } from "@/components/sites/guglieri/site-footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getCaseStudy(slug);
  return {
    title: data ? `${data.title} — Work by Claudio guglieri` : "Work by Claudio guglieri",
    description: "Guglieri.com represents the work of Claudio Guglieri.",
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getCaseStudy(slug);
  if (!data) notFound();
  return (
    <>
      <CaseStudy data={data} />
      <SiteFooter next={data.next} />
    </>
  );
}
