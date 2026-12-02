"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  KeyRound,
  ShieldCheck,
  Headset,
  Star,
  Download,
  Trophy,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const securityFeatures = [
  {
    number: "01",
    title: "Complete self-custody",
    description:
      "Your money stays under your control. Manage your funds with confidence, transparency, and complete peace of mind.",
    icon: KeyRound,
  },
  {
    number: "02",
    title: "Secure transactions",
    description:
      "Every transfer is handled with security-focused processes designed to help protect your money and personal information.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "24/7 human support",
    description:
      "Get help whenever you need it with dedicated customer support to guide you through your transfer journey.",
    icon: Headset,
  },
];

const trustStats = [
  {
    value: "4.7 ★",
    label: "App Store rating",
    icon: Star,
  },
  {
    value: "4.5 ★",
    label: "Google Play rating",
    icon: Star,
  },
  {
    value: "100M+",
    label: "Downloads worldwide",
    icon: Download,
  },
  {
    value: "#1",
    label: "Security-focused service",
    icon: Trophy,
  },
  {
    value: "$30B+",
    label: "In assets moved",
    icon: Wallet,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function SecuritySection() {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion ? false : "hidden";

  return (
    <section className="relative overflow-hidden bg-secondary/40 py-20 sm:py-24 lg:py-32">
      <div className="container relative">
        {/* Heading */}
        <div className="relative mb-12 grid items-end gap-8 lg:mb-16 lg:grid-cols-[1fr_auto]">
          <motion.div
            variants={stagger}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative z-10 max-w-4xl space-y-5"
          >
            <motion.div variants={reveal}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <ShieldCheck className="size-4" />
                Security & Trust
              </span>
            </motion.div>

            <motion.h2
              variants={reveal}
              className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[68px]"
            >
              Your money.
              <span className="block text-primary">Your security. Always.</span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
            >
              Your money deserves the highest level of care. We put security,
              transparency, and your control at the heart of every transfer.
            </motion.p>
          </motion.div>

          {/* Decorative Security Illustration */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scale: 0.8, rotate: -12 }
            }
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-0 top-0 hidden h-64 w-64 items-center justify-center lg:flex xl:h-72 xl:w-72"
            aria-hidden="true"
          >
            <div className="absolute size-56 rounded-full border border-primary/10 xl:size-64" />
            <div className="absolute size-44 rounded-full border border-dashed border-primary/20 xl:size-52" />

            <div className="relative flex size-36 items-center justify-center rounded-[2.5rem] border border-primary/15 bg-card shadow-2xl shadow-primary/10 xl:size-40">
              <div className="absolute inset-3 rounded-[2rem] bg-primary/5" />
              <ShieldCheck
                className="relative size-20 text-primary xl:size-24"
                strokeWidth={1.2}
              />

              <div className="absolute -right-5 -top-5 flex size-16 items-center justify-center rounded-2xl border border-primary/10 bg-card text-primary shadow-lg">
                <KeyRound className="size-8" strokeWidth={1.5} />
              </div>

              <div className="absolute -bottom-4 -left-5 flex size-12 items-center justify-center rounded-xl border border-primary/10 bg-card text-primary shadow-lg">
                <ShieldCheck className="size-6" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Security Feature Cards */}
        <motion.div
          variants={stagger}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 md:grid-cols-3 lg:gap-5"
        >
          {securityFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div key={feature.number} variants={reveal}>
                <Card className="group relative h-full overflow-hidden rounded-2xl border-border bg-card shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                  <CardContent className="flex h-full flex-col p-6 sm:p-8">
                    <div className="mb-9 flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-14">
                        <Icon className="size-6 sm:size-7" strokeWidth={1.8} />
                      </div>

                      <span className="text-sm font-semibold tracking-widest text-muted-foreground/50">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[26px]">
                      {feature.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground sm:text-base">
                      {feature.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                      <span className="text-sm font-semibold text-primary">
                        Security first
                      </span>

                      <div className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="size-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trust Statistics */}
        <motion.div
          variants={stagger}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
        >
          {trustStats.map((stat, index) => (
            <motion.div key={stat.label} variants={reveal}>
              <Card className="h-full rounded-2xl border-border bg-card shadow-none transition-all duration-300 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="flex h-full min-h-[130px] flex-col justify-center p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2">
                    {index < 2 && (
                      <Star className="size-4 fill-primary text-primary" />
                    )}

                    <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                      {stat.value}
                    </p>
                  </div>

                  <p className="text-xs leading-5 text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
