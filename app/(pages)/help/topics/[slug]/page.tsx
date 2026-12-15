import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import HelpTopicAccordion from "@/components/faq/help-topic-accordion";
import { helpTopics } from "@/lib/help-topics";
import {
  BODY,
  BODY_LEAD,
  CARD_TITLE,
  EYEBROW,
  HEADING,
  RADIUS,
  SUBHEADING,
} from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

type HelpTopicPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return helpTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: HelpTopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = helpTopics.find((item) => item.slug === slug);

  return {
    title: `${topic?.title ?? "Help"} | MoneyFex Help Centre`,
    description:
      topic?.description ?? "Find answers to common questions about MoneyFex.",
  };
}

export default async function HelpTopicPage({ params }: HelpTopicPageProps) {
  const { slug } = await params;
  const topic = helpTopics.find((item) => item.slug === slug);

  if (!topic) notFound();

  return (
    <section
      className={cn(
        "bg-linear-to-b from-secondary/40 via-background to-background",
        "pb-20 pt-32 md:pb-28 md:pt-40",
      )}
    >
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/help"
            className="mb-8 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-muted-foreground transition-colors hover:text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Help Centre
          </Link>

          <header className="mb-10">
            <h1 className={SUBHEADING}>{topic.title}</h1>
            <p className={cn(BODY, "mt-2 max-w-2xl")}>{topic.description}</p>
          </header>

          <div>
            <HelpTopicAccordion questions={topic.questions} />
          </div>
        </div>
      </div>
    </section>
  );
}
