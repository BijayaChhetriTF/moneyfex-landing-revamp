"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import {
  BODY_LEAD,
  EYEBROW,
  HEADING,
  HEADING_GAP,
  RADIUS,
} from "@/lib/design-tokens";

const faqs = [
  {
    question: "How do I send money with MoneyFex?",
    answer:
      "Create an account, choose your recipient's country, enter the amount you want to send, and select your preferred delivery method. Follow the instructions to complete your transfer.",
  },
  {
    question: "Which countries can I send money to?",
    answer:
      "MoneyFex supports international transfers to multiple destinations. Available countries and currencies depend on your sending location and the services currently offered.",
  },
  {
    question: "What payment methods can I use?",
    answer:
      "Available payment methods depend on your country and account. You can view the supported options during the transfer process before confirming your payment.",
  },
  {
    question: "How can the recipient receive the money?",
    answer:
      "Depending on the destination, you may be able to send money directly to a bank account, mobile wallet, or through other available payout services.",
  },
  {
    question: "How long does an international transfer take?",
    answer:
      "Transfer times vary depending on the destination, receiving institution, payout method, and any additional checks required. You can check the estimated delivery information before confirming your transfer.",
  },
  {
    question: "How can I track my money transfer?",
    answer:
      "You can use the transfer tracking facility to check the progress of your transaction. Keep your transfer reference details handy when checking its status.",
  },
  {
    question: "Is it safe to send money through MoneyFex?",
    answer:
      "MoneyFex provides international money transfer services with security as an important part of its operations. Always protect your login details and never share your security codes.",
  },
  {
    question: "What should I do if my transfer is delayed?",
    answer:
      "If your transfer is taking longer than expected, contact the MoneyFex support team with your transaction reference so they can help you understand its status.",
  },
  {
    question: "Can I cancel a money transfer?",
    answer:
      "Cancellation depends on the transfer's current status and applicable terms. Contact MoneyFex support as soon as possible if you need assistance with a cancellation request.",
  },
  {
    question: "How can I contact MoneyFex support?",
    answer:
      "Visit the MoneyFex website and use the Contact Us section to find the available support channels and get assistance with your questions.",
  },
];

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
