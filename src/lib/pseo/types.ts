export const INDUSTRY_SLUGS = [
  "real-estate",
  "mortgage",
  "insurance",
  "legal",
  "saas",
  "ecommerce",
] as const;

export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];

export type SectionKey = "intro" | "hooks" | "worked" | "related";
