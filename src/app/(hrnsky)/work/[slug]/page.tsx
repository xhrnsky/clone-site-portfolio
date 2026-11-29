import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sites/hrnsky/case-study";
import { CASE_SLUGS, getCaseStudy } from "@/components/sites/hrnsky/data";
import { SiteFooter } from "@/components/sites/hrnsky/site-footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getCaseStudy(slug);
  return {
    title: data ? `${data.title} — Work by Tomas Harensky` : "Work by Tomas Harensky",
    description: "hrnsky.com represents the work of Tomas Harensky.",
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
