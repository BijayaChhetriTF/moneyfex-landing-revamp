"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, useReducedMotion } from "framer-motion";

import faqData from "@/components/faq/faq-data.json";
import { cn } from "@/lib/utils";
import { BODY_LEAD, HEADING, HEADING_GAP, RADIUS } from "@/lib/design-tokens";

/**
 * Landing page subset, resolved against faq-data.json so copy lives in one place.
 * Each entry is [groupTitle, question].
 */
const LANDING_FAQS: Array<[group: string, question: string]> = [
  ["Sending Money Online", "How do I send money with MoneyFex?"],
  ["General", "Which countries can I send money to?"],
  ["Sending Money Online", "What payment methods can I use?"],
  ["Receiving money", "How will I know money has been sent to me?"],
  ["General", "How long does a transfer take?"],
  ["General", "What is a MoneyFex Control Number (MFCN)?"],
  [
    "Security and Privacy with MoneyFex",
    "How does MoneyFex keep my money safe?",
  ],
  ["Cancellations and Refunds", "Can I cancel a transfer?"],
  [
    "Cancellations and Refunds",
    "What if the beneficiary has not received the money?",
  ],
  ["General", "What does MoneyFex charge?"],
];

type ResolvedFaq = { question: string; answer: string };

function resolveLandingFaqs(): ResolvedFaq[] {
  return LANDING_FAQS.flatMap(([groupTitle, question]) => {
    const group = faqData.groups.find((g) => g.title === groupTitle);
    const match = group?.questions.find((q) => q.question === question);
    return match ? [match] : [];
  });
}

const faqs = resolveLandingFaqs();

const ease = [0.22, 1, 0.36, 1] as const;

export default function FAQSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="faq" className="relative overflow-x-clip section">
      <div className="container mx-auto">
        <div
          className={cn(
            "bg-linear-to-b from-accent to-background px-5 py-16 sm:px-8",
            RADIUS.shell,
          )}
        >
          {/* Section heading */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease }}
            className={cn("mx-auto max-w-2xl text-center", HEADING_GAP)}
          >
            {/* <p className={cn(EYEBROW, "mb-5")}>FAQ</p> */}
            <h2 className={HEADING}>Sending made simple.</h2>
            <p className={cn(BODY_LEAD, "mx-auto mt-5 max-w-xl")}>
              From making your first transfer to tracking your money, find
              straightforward answers to the questions that matter.
            </p>
          </motion.div>

          {/* FAQ accordion */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease,
            }}
            className="mx-auto max-w-4xl"
          >
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className={cn(
                "w-full overflow-hidden border border-border bg-card",
                RADIUS.control,
              )}
            >
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="px-5 transition-colors sm:px-8"
                >
                  <AccordionTrigger>
                    <span className="flex items-start gap-4">
                      <span className="mt-0.5 text-xs font-semibold tabular-nums text-muted-foreground/60 sm:text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>

                  <AccordionContent>
                    <p className="max-w-3xl pl-8 text-sm leading-7 sm:text-base">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
