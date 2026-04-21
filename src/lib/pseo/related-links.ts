import { getAllIndustries, getIndustry } from "@/data/industries";
import type { IndustryRecord } from "@/data/industries";
import type { IndustrySlug } from "@/lib/pseo/types";

const RELATED_MAX = 8;

export type RelatedNavItem =
  | { kind: "industry"; slug: IndustrySlug; title: string }
  | { kind: "hub"; title: string; href: "/hooks" };

function titleForSlug(slug: IndustrySlug): string {
  const row = getIndustry(slug);
  return row?.title ?? slug;
}

/**
 * Internal links for the Related panel: hub first, then prioritized industries.
 * Caps at RELATED_MAX so the block stays scannable as the corpus grows.
 */
export function buildRelatedNav(current: IndustryRecord): RelatedNavItem[] {
  const industryItems: RelatedNavItem[] = [];
  const seen = new Set<IndustrySlug>();

  const pushIndustry = (slug: IndustrySlug) => {
    if (slug === current.slug || seen.has(slug)) return;
    seen.add(slug);
    industryItems.push({ kind: "industry", slug, title: titleForSlug(slug) });
  };

  for (const slug of current.relatedSlugs) {
    pushIndustry(slug);
  }

  for (const row of getAllIndustries()) {
    pushIndustry(row.slug);
  }

  const hub: RelatedNavItem = {
    kind: "hub",
    title: "Hooks hub — browse every industry library",
    href: "/hooks",
  };

  return [hub, ...industryItems].slice(0, RELATED_MAX);
}
