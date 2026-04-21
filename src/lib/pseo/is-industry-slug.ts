import { INDUSTRY_SLUGS, type IndustrySlug } from "@/lib/pseo/types";

export function isIndustrySlug(slug: string): slug is IndustrySlug {
  return (INDUSTRY_SLUGS as readonly string[]).includes(slug);
}
