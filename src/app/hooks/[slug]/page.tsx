import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getIndustry } from "@/data/industries";
import { HubBackLink } from "@/components/hooks/HubBackLink";
import { IndustryPage } from "@/components/hooks/IndustryPage";
import styles from "@/components/hooks/hooks-ui.module.css";
import { buildRelatedNav } from "@/lib/pseo/related-links";
import { isIndustrySlug } from "@/lib/pseo/is-industry-slug";
import { getSectionOrder } from "@/lib/pseo/section-order";
import { INDUSTRY_SLUGS, type IndustrySlug } from "@/lib/pseo/types";

export const dynamicParams = false;

type PageParams = { slug: string };

export function generateStaticParams(): PageParams[] {
  return INDUSTRY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (!isIndustrySlug(slug)) {
    return { title: "Not found" };
  }

  const industry = getIndustry(slug);
  if (!industry) {
    return { title: "Not found" };
  }

  return {
    title: industry.title,
    description: industry.metaDescription,
    alternates: {
      canonical: `/hooks/${industry.slug}`,
    },
  };
}

export default async function IndustryHooksPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;

  if (!isIndustrySlug(slug)) {
    notFound();
  }

  const industry = getIndustry(slug);
  if (!industry) {
    notFound();
  }

  const sectionOrder = getSectionOrder(slug as IndustrySlug);
  const related = buildRelatedNav(industry);

  return (
    <div className={styles.pageShell}>
      <div className={styles.pageShellInner}>
      <HubBackLink />
      <article>
        <header className={styles.pageHeader}>
          <p className={styles.pageEyebrow}>Industry hooks</p>
          <h1 className={styles.pageTitle}>{industry.title}</h1>
          <p className={styles.pageSubtitle}>{industry.metaDescription}</p>
        </header>

        <IndustryPage
          industry={industry}
          sectionOrder={sectionOrder}
          related={related}
        />
      </article>
      </div>
    </div>
  );
}
