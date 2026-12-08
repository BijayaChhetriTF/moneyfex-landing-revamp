"use client";

import { motion, useReducedMotion } from "motion/react";
import { Headset, Star, UsersRound, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { SUBHEADING } from "@/lib/design-tokens";

const trustHighlights: {
  title: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Top rated by our customers",
    icon: Star,
  },
  {
    title: "24/7/365 human support",
    icon: Headset,
  },
  {
    title: "100,000s of new customers every week",
    icon: UsersRound,
  },
];

export default function Trusted() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="trusted"
      aria-labelledby="trusted-heading"
      className="relative overflow-x-clip bg-background section"
    >
      <div className="container">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Heading — kept at the original, smaller scale */}
          <div className="mx-auto max-w-4xl text-center">
            <h2 id="trusted-heading" className={SUBHEADING}>
              We move billions for millions worldwide,
              <span className="text-primary"> every year.</span>
            </h2>
          </div>

          {/* Highlights */}
          <div className="mt-12 grid grid-cols-1 justify-items-center gap-10 sm:mt-16 sm:grid-cols-3 sm:gap-8 lg:gap-10">
            {trustHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "group flex w-full max-w-sm flex-col items-center gap-4 text-center",
                    "sm:flex-row sm:items-center sm:gap-5 sm:text-left",
                  )}
                >
                  {/* Icon */}
                  <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-9 sm:size-10" aria-hidden="true" />
                  </div>

                  {/* Label */}
                  <h3 className="max-w-56 text-lg font-semibold leading-snug tracking-tight text-foreground/70 sm:text-xl">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
