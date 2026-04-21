import type { ReactNode } from "react";

import type { IndustryRecord } from "@/data/industries";
import type { RelatedNavItem } from "@/lib/pseo/related-links";
import type { SectionKey } from "@/lib/pseo/types";

import { HooksList } from "./HooksList";
import { RichIntro } from "./RichIntro";
import { RelatedHooks } from "./RelatedHooks";
import { WorkedExamples } from "./WorkedExamples";
import styles from "./hooks-ui.module.css";

export function IndustryPage({
  industry,
  sectionOrder,
  related,
}: {
  industry: IndustryRecord;
  sectionOrder: SectionKey[];
  related: RelatedNavItem[];
}) {
  const mainOrder = sectionOrder.filter((key) => key !== "related");

  const sections: Record<SectionKey, ReactNode> = {
    intro: (
      <RichIntro
        key="intro"
        blocks={industry.introBlocks}
        introStyle={industry.introStyle}
      />
    ),
    hooks: <HooksList key="hooks" hooks={industry.hooks} />,
    worked: (
      <WorkedExamples
        key="worked"
        industryLabel={industry.industryLabel}
        examples={industry.workedExamples}
      />
    ),
    related: <RelatedHooks key="related" items={related} />,
  };

  return (
    <div className={styles.industryLayout}>
      <div className={styles.stack}>{mainOrder.map((key) => sections[key])}</div>
      <aside className={styles.relatedAside} aria-label="Related navigation">
        {sections.related}
      </aside>
    </div>
  );
}
