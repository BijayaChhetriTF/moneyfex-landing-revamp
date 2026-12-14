"use client";

import { useState, type ReactNode } from "react";

import { BODY, BODY_LEAD, EYEBROW, HEADING, RADIUS } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

export type LegalListItem = {
  text: string;
  children?: string[];
};

export type LegalTable = {
  headers: string[];
  rows: string[][];
};

export type LegalLink = {
  label: string;
  href: string;
};

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  paragraphsAfter?: string[];
  list?: string[];
  orderedList?: LegalListItem[];
  table?: LegalTable;
  links?: LegalLink[];
};

export type LegalRegion = {
  id: string;
  label: string;
  flag: string;
  sections: LegalSection[];
  comingSoon?: boolean;
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections?: LegalSection[];
  regionSections?: LegalRegion[];
  footer?: ReactNode;
};

const URL_RE = /(https?:\/\/[^\s)]+)/g;
const EMAIL_RE = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
const PHONE_RE = /(\+?\d[\d\s()-]{7,}\d)/g;

function renderText(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const combined = new RegExp(
    `${URL_RE.source}|${EMAIL_RE.source}|${PHONE_RE.source}`,
    "g",
  );

  while ((match = combined.exec(text)) !== null) {
    const [value] = match;
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (URL_RE.test(value)) {
      parts.push(
        <a
          key={`${value}-${match.index}`}
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline break-all"
        >
          {value}
        </a>,
      );
      URL_RE.lastIndex = 0;
    } else if (EMAIL_RE.test(value)) {
      parts.push(
        <a
          key={`${value}-${match.index}`}
          href={`mailto:${value}`}
          className="text-primary hover:underline"
        >
          {value}
        </a>,
      );
      EMAIL_RE.lastIndex = 0;
    } else if (PHONE_RE.test(value)) {
      const tel = value.replace(/[^\d+]/g, "");
      parts.push(
        <a
          key={`${value}-${match.index}`}
          href={`tel:${tel}`}
          className="text-primary hover:underline"
        >
          {value}
        </a>,
      );
      PHONE_RE.lastIndex = 0;
    } else {
      parts.push(value);
    }

    lastIndex = match.index + value.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

export default function LegalPage({
  title,
  summary,
  lastUpdated,
  sections,
  regionSections,
  footer,
}: LegalPageProps) {
  const [activeRegion, setActiveRegion] = useState(
    regionSections?.[0]?.id ?? "",
  );

  const hasTabs = !!regionSections && regionSections.length > 0;

  const activeSections = hasTabs
    ? (regionSections!.find((region) => region.id === activeRegion)?.sections ??
      [])
    : (sections ?? []);

  return (
    <section className="bg-linear-to-b from-secondary/40 via-background to-background pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="container-sm">
        <div className="mx-auto mb-10 md:mb-14">
          {/* <p className={cn(EYEBROW, "mb-5")}>{eyebrow}</p> */}
          <h1 className={HEADING}>{title}</h1>
          <p className={cn(BODY_LEAD, "mt-5")}>{summary}</p>
          <p className="mt-4 text-sm font-medium text-muted-foreground italic">
            Last updated: {lastUpdated}
          </p>
        </div>

        {hasTabs && (
          <div className="mx-auto" role="tablist" aria-label="Select region">
            <div className="flex flex-wrap gap-2 pb-px">
              {regionSections!.map((region) => {
                const isActive = activeRegion === region.id;
                return (
                  <button
                    key={region.id}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${region.id}`}
                    id={`tab-${region.id}`}
                    onClick={() => setActiveRegion(region.id)}
                    className={cn(
                      "flex items-center gap-2 whitespace-nowrap rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
                      isActive
                        ? "border-primary bg-card text-primary rounded-tl-none"
                        : "border-transparent text-muted-foreground hover:bg-muted/40 hover:text-foreground",
                    )}
                  >
                    <span className="text-lg leading-none" aria-hidden="true">
                      {region.flag}
                    </span>
                    {region.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          className={cn(
            "mx-auto border border-border/70 bg-card p-7 sm:p-10 md:p-14",
            RADIUS.shell,
            hasTabs && "rounded-t-none",
          )}
          {...(hasTabs
            ? {
                role: "tabpanel",
                id: `panel-${activeRegion}`,
                "aria-labelledby": `tab-${activeRegion}`,
              }
            : {})}
        >
          <div className="space-y-10">
            {activeSections.map((section, index) => (
              <section
                key={`${section.heading}-${index}`}
                aria-labelledby={`s-${index}`}
              >
                <h2
                  id={`s-${index}`}
                  className="text-xl font-bold tracking-tight text-tertiary sm:text-2xl"
                >
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className={cn(BODY, "mt-4")}>
                    {renderText(paragraph)}
                  </p>
                ))}

                {section.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    {section.list.map((item) => (
                      <li key={item} className={cn(BODY, "pl-1")}>
                        {renderText(item)}
                      </li>
                    ))}
                  </ul>
                )}

                {section.orderedList && (
                  <ol
                    type="A"
                    className="mt-4 list-[upper-alpha] space-y-2 pl-5"
                  >
                    {section.orderedList.map((item) => (
                      <li key={item.text} className={cn(BODY, "pl-1")}>
                        {renderText(item.text)}
                        {item.children && (
                          <ul className="mt-2 list-disc space-y-2 pl-5">
                            {item.children.map((child) => (
                              <li key={child} className={cn(BODY, "pl-1")}>
                                {renderText(child)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                )}

                {section.table && (
                  <div className="mt-4 overflow-x-auto rounded-lg border border-border/70">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-muted/50">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 font-semibold text-tertiary"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr
                            key={rowIndex}
                            className="border-t border-border/70 align-top"
                          >
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className={cn(BODY, "px-4 py-3")}
                              >
                                {renderText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.links && (
                  <ul className="mt-4 space-y-2">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-primary hover:underline break-all"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {section.paragraphsAfter?.map((paragraph) => (
                  <p key={paragraph} className={cn(BODY, "mt-4")}>
                    {renderText(paragraph)}
                  </p>
                ))}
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
