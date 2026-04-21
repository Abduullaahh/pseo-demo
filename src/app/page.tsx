import type { Metadata } from "next";
import Link from "next/link";

import styles from "@/components/hooks/hooks-ui.module.css";

export const metadata: Metadata = {
  title: "Programmatic SEO example",
  description:
    "Minimal Next.js App Router project demonstrating data-driven pages, metadata, sitemaps, and internal linking for programmatic SEO.",
};

export default function Home() {
  return (
    <div className={styles.pageShell}>
      <div className={styles.pageShellInner}>
        <main className={styles.landing}>
          <h1>Programmatic SEO with Next.js</h1>
          <p>
            This repo models a small PSEO system: typed industry records, static
            generation, canonical metadata, a sitemap, and crawl-friendly internal
            links between related intent pages.
          </p>
          <Link className={styles.primaryLink} href="/hooks">
            Open the hooks hub →
          </Link>
        </main>
      </div>
    </div>
  );
}
