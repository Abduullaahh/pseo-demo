import type { WorkedExample } from "@/data/industries";
import styles from "./hooks-ui.module.css";

export function WorkedExamples({
  industryLabel,
  examples,
}: {
  industryLabel: string;
  examples: WorkedExample[];
}) {
  return (
    <section aria-labelledby="worked-heading">
      <h2 id="worked-heading" className={styles.sectionHeading}>
        Hooks that worked in {industryLabel}
      </h2>
      <p className={styles.sectionLead}>
        Short, anonymized snapshots—enough to show the shape of the opener, not
        enough to pretend every market behaves the same.
      </p>
      <ul className={styles.workedList}>
        {examples.map((ex, idx) => (
          <li key={idx} className={styles.workedCard}>
            <p className={styles.workedContext}>{ex.context}</p>
            <p className={styles.workedHook}>&ldquo;{ex.hookLine}&rdquo;</p>
            <p className={styles.workedResult}>{ex.result}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
