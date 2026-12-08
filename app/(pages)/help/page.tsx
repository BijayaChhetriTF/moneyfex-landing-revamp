import type { Metadata } from "next";
import {
  CircleHelp,
  CreditCard,
  LockKeyhole,
  Send,
  UserRoundPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import faqData from "@/components/faq/faq-data.json";
import FAQAnswer from "@/components/faq/faq-answer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BODY_LEAD, EYEBROW, HEADING, RADIUS } from "@/lib/design-tokens";

export const metadata: Metadata = {
  title: "Help | MoneyFex",
  description: "Browse MoneyFex help topics and answers.",
};

const categoryIcons: Record<string, LucideIcon> = {
  General: CircleHelp,
  "My Account": UserRoundPlus,
  "Sending Money Online": Send,
  "Cancellations and Refunds": CircleHelp,
  "Receiving money": Wallet,
  "Sending Money using MoneyFex KiiPay wallet": Wallet,
  "Paying for goods and services abroad": CreditCard,
  "Standing order payments": CreditCard,
  "Identity verification": LockKeyhole,
  "Security and Privacy with MoneyFex": LockKeyhole,
  "Preventing Fraud": LockKeyhole,
};

const slugify = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const faqGroups = faqData.groups.map((group) => {
  const title = group.title === "General" ? "Services" : group.title;
  return {
    ...group,
    title,
    id: slugify(title),
    icon: categoryIcons[group.title],
  };
});

// Derive the :has() active-topic selectors from the data, so adding a
// category needs no extra CSS.
const activeTopicStyles = faqGroups
  .flatMap((group) => [
    `[&:has(#${group.id}:target)_aside_nav_a[href='#${group.id}']]:bg-secondary`,
    `[&:has(#${group.id}:target)_aside_nav_a[href='#${group.id}']]:text-tertiary`,
  ])
  .join(" ");

export default function FAQPage() {
  return (
    <section
      className={cn(
        "bg-linear-to-b from-secondary/40 via-background to-background",
        "pb-20 pt-32 md:pb-28 md:pt-40",
      )}
    >
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <p className={cn(EYEBROW, "mb-5")}>MoneyFex help centre</p>

          <h1 className={HEADING}>Help</h1>

          <p className={cn(BODY_LEAD, "mx-auto mt-5 max-w-2xl")}>
            Find answers to common questions about MoneyFex.
          </p>
        </div>

        <div
          className={cn(
            "mx-auto grid max-w-6xl items-start gap-8",
            "lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10",
            activeTopicStyles,
          )}
        >
          <aside className="lg:sticky lg:top-24">
            <Card
              className={cn("border-border/70 shadow-none", RADIUS.control)}
            >
              <CardContent className="p-4 sm:p-5">
                <h2 className={cn(EYEBROW, "mb-3 px-3")}>Browse by topic</h2>

                <nav aria-label="Help topics" className="flex flex-col gap-1">
                  {faqGroups.map((group) => (
                    <a
                      key={group.id}
                      href={`#${group.id}`}
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2",
                        "text-sm font-semibold text-muted-foreground",
                        "transition-colors hover:bg-secondary/70 hover:text-tertiary",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      )}
                    >
                      <group.icon
                        className="size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {group.title}
                    </a>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </aside>

          <div className="space-y-6">
            {faqGroups.map((group) => (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-title`}
                className="scroll-mt-24"
              >
                <Card
                  className={cn("border-border/70 shadow-none", RADIUS.control)}
                >
                  <CardContent className="p-5 sm:p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-tertiary">
                        <group.icon className="size-5" aria-hidden="true" />
                      </span>
                      <h2
                        id={`${group.id}-title`}
                        className="text-xl font-bold text-tertiary sm:text-2xl"
                      >
                        {group.title}
                      </h2>
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                      {group.questions.map((faq, index) => (
                        <AccordionItem
                          key={faq.question}
                          value={`${group.id}-${index}`}
                          className="px-1"
                        >
                          <AccordionTrigger className="py-5 text-left text-base">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent>
                            <FAQAnswer answer={faq.answer} />
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
