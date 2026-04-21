import type { ReactNode } from "react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/ThemeToggle";

import styles from "./app-chrome.module.css";

export function AppChrome({ children }: { children: ReactNode }) {
  return (
    <div className="appFrame">
      <header className="appBar">
        <div className="appBarInner">
          <Link href="/" className="appBarBrand">
            Hook Library
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            <Link href="/hooks" className={styles.navLink}>
              Industries
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <div className="appMain">{children}</div>
      <footer className="appFooter">
        <div className="appFooterInner">
          <span>Minimal PSEO system (Next.js App Router, SSG, sitemap).</span>
          <span>
            Tip: try the theme toggle, then open{" "}
            <Link href="/hooks">/hooks</Link>.
          </span>
        </div>
      </footer>
    </div>
  );
}
