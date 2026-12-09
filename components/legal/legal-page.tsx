import type { ReactNode } from "react";

import { BODY, BODY_LEAD, EYEBROW, HEADING, RADIUS } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
  footer?: ReactNode;
};

export default function LegalPage({
  title,
  summary,
  lastUpdated,
  sections,
  footer,
}: LegalPageProps) {
  return (
    <section className="bg-linear-to-b from-secondary/40 via-background to-background pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="container-sm">
        <div className="mx-auto mb-10   md:mb-14">
          {/* <p className={cn(EYEBROW, "mb-5")}>{eyebrow}</p> */}
          <h1 className={HEADING}>{title}</h1>
          <p className={cn(BODY_LEAD, "mt-5")}>{summary}</p>
          <p className="mt-4 text-sm font-medium text-muted-foreground italic">
            Last updated: {lastUpdated}
          </p>
        </div>

        <div
          className={cn(
            "mx-auto   border border-border/70 bg-card p-7 sm:p-10 md:p-14",
            RADIUS.shell,
          )}
        >
          <div className="space-y-10">
            {sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={`s-${index}`}>
                <h2
                  id={`s-${index}`}
                  className="text-xl font-bold tracking-tight text-tertiary sm:text-2xl"
                >
                  {index + 1}. {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className={cn(BODY, "mt-4")}>
                    {paragraph}
                  </p>
                ))}

                {section.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    {section.list.map((item) => (
                      <li key={item} className={cn(BODY, "pl-1")}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {footer && (
            <div className="mt-12 border-t border-border/70 pt-6">{footer}</div>
          )}
        </div>
      </div>
    </section>
  );
}
