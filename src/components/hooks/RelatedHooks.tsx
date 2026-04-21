import Link from "next/link";

import type { RelatedNavItem } from "@/lib/pseo/related-links";
import styles from "./hooks-ui.module.css";

export function RelatedHooks({ items }: { items: RelatedNavItem[] }) {
  return (
    <section aria-labelledby="related-heading">
      <h2 id="related-heading" className={styles.sectionHeading}>
        Related hooks
      </h2>
      <p className={styles.sectionLead}>
        Internal routes only: mix the hub with adjacent industries so crawlers
        and readers can move sideways without hunting the footer.
      </p>
      <ul className={styles.relatedList}>
        {items.map((item) => {
          if (item.kind === "hub") {
            return (
              <li key="hub">
                <Link href={item.href} className={styles.relatedLink}>
                  <span className={styles.relatedTitle}>{item.title}</span>
                  <span className={styles.relatedSlug}>{item.href}</span>
                </Link>
              </li>
            );
          }

          return (
            <li key={item.slug}>
              <Link href={`/hooks/${item.slug}`} className={styles.relatedLink}>
                <span className={styles.relatedTitle}>{item.title}</span>
                <span className={styles.relatedSlug}>/hooks/{item.slug}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
