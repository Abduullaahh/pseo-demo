import type { HookEntry } from "@/data/industries";
import styles from "./hooks-ui.module.css";

export function HooksList({ hooks }: { hooks: HookEntry[] }) {
  return (
    <section aria-labelledby="hooks-heading">
      <h2 id="hooks-heading" className={styles.sectionHeading}>
        Hooks you can steal
      </h2>
      <ol className={styles.hookList}>
        {hooks.map((hook, idx) => (
          <li key={idx} className={styles.hookItem}>
            <blockquote className={styles.hookQuote}>{hook.text}</blockquote>
            <p className={styles.hookMeta}>
              <span className={styles.hookMetaLabel}>Best when</span>{" "}
              {hook.trigger}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
