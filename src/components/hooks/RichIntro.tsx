import Link from "next/link";

import type { IntroBlock } from "@/data/industries";
import styles from "./hooks-ui.module.css";

type IntroStyle = "pain" | "curiosity" | "authority" | "story";

const styleClass: Record<IntroStyle, string> = {
  pain: styles.introPain,
  curiosity: styles.introCuriosity,
  authority: styles.introAuthority,
  story: styles.introStory,
};

function renderBlock(block: IntroBlock, idx: number) {
  return (
    <p key={idx} className={styles.introParagraph}>
      {block.parts.map((part, i) => {
        if (part.type === "text") {
          return <span key={i}>{part.value}</span>;
        }
        return (
          <Link
            key={i}
            href={`/hooks/${part.slug}`}
            className={styles.inlineLink}
          >
            {part.label}
          </Link>
        );
      })}
    </p>
  );
}

export function RichIntro({
  blocks,
  introStyle,
}: {
  blocks: IntroBlock[];
  introStyle: IntroStyle;
}) {
  const rootClass = styleClass[introStyle] ?? styles.introPain;

  return (
    <section aria-labelledby="intro-heading" className={rootClass}>
      <h2 id="intro-heading" className={styles.sectionHeading}>
        Why this page exists
      </h2>
      <div className={styles.introBody}>{blocks.map(renderBlock)}</div>
    </section>
  );
}
