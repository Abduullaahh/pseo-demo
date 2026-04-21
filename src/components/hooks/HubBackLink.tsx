import Link from "next/link";

import styles from "./hooks-ui.module.css";

export function HubBackLink() {
  return (
    <nav aria-label="Hooks hub" className={styles.hubNav}>
      <Link href="/hooks" className={styles.hubBack}>
        ← All industries
      </Link>
    </nav>
  );
}
