import type { ReactNode } from "react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/ThemeToggle";

import styles from "./app-chrome.module.css";

export function AppChrome({ children }: { children: ReactNode }) {
  return (
    <div className="appFrame">
      <header className="appBar">
        <Link href="/" className="appBarBrand">
          Hook Library
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/hooks" className={styles.navLink}>
            Industries
          </Link>
          <ThemeToggle />
        </nav>
      </header>
      <div className="appMain">{children}</div>
    </div>
  );
}
