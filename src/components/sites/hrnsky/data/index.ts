import caseStudiesJson from "./case-studies.generated.json";
import workJson from "./work.generated.json";
import aboutJson from "./about.generated.json";

/** `ratio` is the desktop crop; tablet/phone crops differ per tile on the source. */
export type MediaImage = { src: string; ratio: number; tabletRatio?: number; phoneRatio?: number };

export type CaseSection = {
  title: string | null;
  subtitle: string | null;
  subtitleRight: string | null;
  rows: { cols: number; radius: number; items: MediaImage[] }[];
};

export type CaseStudy = {
  title: string;
  year: string;
  hero: MediaImage & { radius: number };
  intro: string[];
  /** Spacing between intro paragraphs (Opal C1 uses 20px, others none). */
  introGap: number;
  credits: string[];
  creditSize: "sm" | "md";
  sections: CaseSection[];
  /** Gap between the last tile and the contact block. */
  bottomGap: number;
  /** An empty `href` renders the block without a link. */
  next: { label: string; href: string; image: string; theme: "dark" | "light" };
};

export type CaseSlug = "tadpole" | "composer" | "opalcamera";

const caseStudies = caseStudiesJson as Record<CaseSlug, CaseStudy>;

export const CASE_SLUGS: CaseSlug[] = ["tadpole", "composer", "opalcamera"];

export function getCaseStudy(slug: string): CaseStudy | null {
  if (!(CASE_SLUGS as string[]).includes(slug)) return null;
  return caseStudies[slug as CaseSlug];
}

export type Card = { title: string; subtitle: string; image: string; href: string };
type WorkCard = Card & { group: "case" | "personal" | "recent" };

const workCards = workJson as WorkCard[];
export const work = {
  caseStudies: workCards.filter((c) => c.group === "case"),
  personal: workCards.filter((c) => c.group === "personal"),
  recent: workCards.filter((c) => c.group === "recent"),
};

export type ExperienceEntry = {
  icon: string;
  /** Tighter card captions (measured row pitch on source is ~6px smaller). */
  compact: boolean;
  /** Card tile aspect at tablet width (not always square on the source). */
  tabletCardRatio: number;
  years: string;
  company: string;
  role: string;
  body: string[];
  selected: boolean;
  cards: Card[];
};

export const about = aboutJson as {
  heroImgs: string[];
  bio: string[];
  entries: ExperienceEntry[];
  early: { title: string; subtitle: string; body: string[] };
  logos: string[];
  nextImage: string;
};

/** Partner logos for the About carousel: white artwork on transparent 150×150 squares. */
export const PARTNER_LOGOS: readonly { src: string; alt: string }[] = [
  { file: "bp", alt: "BeerPort International" },
  { file: "csob", alt: "ČSOB" },
  { file: "denim", alt: "Denim" },
  { file: "heineken", alt: "Heineken" },
  { file: "illui", alt: "Illui Chocolaterie" },
  { file: "jt", alt: "J&T" },
  { file: "monly", alt: "Monly" },
  { file: "scase", alt: "S-Case" },
  { file: "sse", alt: "Stredoslovenská energetika" },
].map(({ file, alt }) => ({ src: `/sites/hrnsky/images/partners/${file}.png`, alt }));

export const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/** Main navigation (local routes only). */
export const NAV: readonly { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/" },
];

const SOCIAL_HREF = "https://hrnsky.com/#";

export const SOCIALS = [
  { label: "Twitter", href: SOCIAL_HREF },
  { label: "Instagram", href: SOCIAL_HREF },
  { label: "LinkedIn", href: SOCIAL_HREF },
] as const;

export const EMAIL = "tomas@hrnsky.com";

/** Production origin, used for absolute URLs (sitemap, robots). */
export const SITE_URL = "https://hrnsky.com";
