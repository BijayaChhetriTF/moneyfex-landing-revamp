import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import HelpSearch from "@/components/faq/help-search";
import { Card, CardContent } from "@/components/ui/card";
import { helpSearchEntries, helpTopics } from "@/lib/help-topics";
import {
  BODY,
  BODY_LEAD,
  BODYSM,
  CARD_TITLE,
   HEADING,
  RADIUS,
} from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Help Centre | MoneyFex",
  description:
    "Find answers about sending money, managing your account, receiving transfers, and using MoneyFex services.",
};

export default function HelpPage() {
  return (
    <section
      className={cn(
        "bg-linear-to-b from-secondary/40 via-background to-background",
        "pb-20 pt-32 md:pb-28 md:pt-40",
      )}
    >
      <div className="container">
        <header className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <h1 className={cn(HEADING, "")}>Hi, how can we help?</h1>
          <p className={cn(BODY_LEAD, "mx-auto mt-5 max-w-2xl")}>
            Search for an answer or browse our help topics.
          </p>
          <div className="mt-8">
            <HelpSearch entries={helpSearchEntries} />
          </div>
        </header>

        <section aria-labelledby="help-topics-heading" className="container-sm">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="help-topics-heading"
                className="text-2xl font-bold tracking-tight text-foreground"
              >
                Explore all topics
              </h2>
              <p className={cn(BODY, "mt-2")}>
                Browse answers by the service or task you need help with.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {helpTopics.length} topics
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpTopics.map((topic) => (
              <Link
                key={topic.slug}
                href={`/help/topics/${topic.slug}`}
                className="group block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Card
                  className={cn(
                    "h-full border-border bg-card shadow-none",
                    "transition-all duration-300",
                    "group-hover:-translate-y-1 group-hover:border-primary/20 group-hover:shadow-sm",
                    RADIUS.card,
                  )}
                >
                  <CardContent className="flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-tertiary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <topic.icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className={cn(CARD_TITLE, "mt-5 text-tertiary")}>
                      {topic.title}
                    </h3>
                    <p className={cn(BODYSM, "mt-3 flex-1")}>
                      {topic.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
