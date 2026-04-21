import type { IndustrySlug, SectionKey } from "@/lib/pseo/types";

const ORDERS: Record<IndustrySlug, SectionKey[]> = {
  "real-estate": ["intro", "hooks", "worked", "related"],
  mortgage: ["intro", "worked", "hooks", "related"],
  insurance: ["hooks", "intro", "worked", "related"],
  legal: ["worked", "intro", "hooks", "related"],
  saas: ["hooks", "worked", "intro", "related"],
  ecommerce: ["intro", "hooks", "related", "worked"],
};

export function getSectionOrder(slug: IndustrySlug): SectionKey[] {
  return ORDERS[slug];
}
