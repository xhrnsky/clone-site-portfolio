import type { MetadataRoute } from "next";
import { CASE_SLUGS, SITE_URL } from "@/components/sites/guglieri/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", ...CASE_SLUGS.map((slug) => `/work/${slug}/`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
