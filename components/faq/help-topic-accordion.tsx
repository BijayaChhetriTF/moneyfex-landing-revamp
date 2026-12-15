"use client";

import { useEffect, useState } from "react";

import FAQAnswer from "@/components/faq/faq-answer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RADIUS } from "@/lib/design-tokens";

type Question = {
  question: string;
  answer: string;
};

export default function HelpTopicAccordion({
  questions,
}: {
  questions: Question[];
}) {
  const [openQuestion, setOpenQuestion] = useState("");

  useEffect(() => {
    const syncWithHash = () => {
      const match = window.location.hash.match(/^#question-(\d+)$/);
      if (match) setOpenQuestion(`question-${match[1]}`);
    };

    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);

    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  useEffect(() => {
    if (!openQuestion) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(openQuestion)?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [openQuestion]);

  return (
    <Accordion
      type="single"
      collapsible
      value={openQuestion}
      onValueChange={setOpenQuestion}
      className={`w-full overflow-hidden border border-border bg-card ${RADIUS.control}`}
    >
      {questions.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          id={`question-${index}`}
          value={`question-${index}`}
          className="scroll-mt-28 px-5 transition-colors sm:px-8"
        >
          <AccordionTrigger>
            <span className="flex items-start gap-4">
              <span className="mt-0.5 text-xs font-semibold tabular-nums text-muted-foreground/60 sm:text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{faq.question}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-8">
            <FAQAnswer answer={faq.answer} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
