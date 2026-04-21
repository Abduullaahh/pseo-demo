import type { Metadata } from "next";
import Link from "next/link";

import { getAllIndustries } from "@/data/industries";
import { clusterKeywordPhrase } from "@/lib/pseo/cluster-keywords";
import styles from "@/components/hooks/hooks-ui.module.css";

export const metadata: Metadata = {
  title: "Industry hook libraries",
  description:
    "Programmatic SEO hub: browse hook collections by industry, with unique intros, worked examples, and internal links designed for crawl paths.",
};

export default function HooksHubPage() {
  const rows = getAllIndustries();
  const clusterDemo = clusterKeywordPhrase("real estate hooks");

  return (
    <div className={styles.pageShell}>
      <div className={styles.pageShellInner}>
      <header className={styles.pageHeader}>
        <p className={styles.pageEyebrow}>Programmatic library</p>
        <h1 className={styles.pageTitle}>Hooks by industry</h1>
        <p className={styles.pageSubtitle}>
          Each route is backed by structured data (slug, metadata, intros, and
          cross-links) so you can scale pages without collapsing into one
          repetitive template.
        </p>
      </header>

      <section aria-labelledby="industries-heading">
        <h2 id="industries-heading" className={styles.sectionHeading}>
          Industries
        </h2>
        <p className={styles.sectionLead}>
          Start with the three canonical examples—real estate, mortgage, and
          insurance—then explore adjacent libraries we ship to keep internal
          linking dense as the set grows.
        </p>
        <div className={styles.hubGrid}>
          {rows.map((row) => (
            <Link
              key={row.slug}
              href={`/hooks/${row.slug}`}
              className={styles.hubCard}
            >
              <p className={styles.hubCardTitle}>{row.title}</p>
              <p className={styles.hubCardMeta}>/hooks/{row.slug}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.clusterBox} aria-labelledby="cluster-heading">
        <h2 id="cluster-heading" className={styles.clusterTitle}>
          Keyword clustering preview
        </h2>
        <p className={styles.sectionLead}>
          Example input{" "}
          <span className="monoInline">&quot;real estate hooks&quot;</span>{" "}
          expands into adjacent intents for landing clusters:
        </p>
        <ul className={styles.clusterList}>
          {clusterDemo.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      </div>
    </div>
  );
}
