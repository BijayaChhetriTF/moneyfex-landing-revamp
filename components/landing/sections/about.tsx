"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  Wallet,
  BellRing,
  ReceiptText,
  Globe2,
  ShieldCheck,
  Building2,
  CreditCard,
  CircleDollarSign,
  Target,
  Lightbulb,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    icon: Wallet,
    title: "Smart Digital Wallets",
    description:
      "Create digital wallets for beneficiaries abroad, control how much you send, and manage how funds are accessed and used.",
  },
  {
    icon: BellRing,
    title: "Complete Spending Control",
    description:
      "Stay informed with transaction notifications and decide how much beneficiaries can withdraw or spend.",
  },
  {
    icon: ReceiptText,
    title: "Direct International Payments",
    description:
      "Pay school fees, hospital bills, utilities, accommodation, and other essential services directly in your home country.",
  },
  {
    icon: Globe2,
    title: "Flexible Money Transfers",
    description:
      "Send money through direct bank transfers, mobile money, and convenient cash pickup services.",
  },
];

const storyPoints = [
  "Regularly sending money abroad for charity projects was expensive and time-consuming.",
  "Managing how transferred funds were spent became difficult without being physically present.",
  "A lack of spending control often resulted in overspending and limited accountability.",
];

export function AboutUsSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: shouldReduceMotion ? 0 : 0.6 },
  };

  return (
    <section
      id="about"
      className="overflow-hidden bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        {/* Introduction */}
        <motion.div {...fadeUp} className="mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-primary" />
            About MoneyFex
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-6xl lg:leading-[1.12]">
            Making international money transfers{" "}
            <span className="text-primary">simpler and smarter.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            MoneyFex is transforming the way people send, manage, and spend
            money internationally. Through innovative money transfer management
            and payment solutions, we put you in control of where your money
            goes and how it is used.
          </p>
        </motion.div>

        {/* Solutions */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {solutions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 30,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
              >
                <Card className="group h-full rounded-2xl border-border/70 bg-card shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                  <CardContent className="p-6">
                    <div className="mb-7 flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" />
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Vision and Mission */}
        <motion.div
          {...fadeUp}
          className="relative mt-20 overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16 lg:mt-28 lg:px-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full border border-primary-foreground/10" />
          <div className="pointer-events-none absolute -right-8 -top-20 size-72 rounded-full border border-primary-foreground/10" />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10">
                <Target className="size-6" />
              </div>

              <p className="text-sm font-medium text-primary-foreground/70">
                Our Vision
              </p>

              <h3 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
                A world where sending money is simple, affordable, and
                accessible to everyone.
              </h3>
            </div>

            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10">
                <Lightbulb className="size-6" />
              </div>

              <p className="text-sm font-medium text-primary-foreground/70">
                Our Mission
              </p>

              <h3 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
                To become the fastest, easiest, and most affordable money
                transfer company, empowering customers with post-transfer
                management and international payment services.
              </h3>
            </div>
          </div>

          <div className="relative mt-12 border-t border-primary-foreground/20 pt-7">
            <p className="max-w-3xl text-sm leading-7 text-primary-foreground/75 sm:text-base">
              We believe sending money should be more than just transferring
              funds. It should give you the freedom and confidence to manage how
              your money makes a difference.
            </p>
          </div>
        </motion.div>

        {/* Our Story */}
        <div className="mt-20 grid items-start gap-12 lg:mt-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          {/* Story heading */}
          <motion.div {...fadeUp} className="lg:sticky lg:top-28">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              The beginning of MoneyFex
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              A better way to send money starts with a better idea.
            </h2>

            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Every great solution starts with a problem worth solving. For
              MoneyFex, that problem was the lack of control and accountability
              in international money transfers.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Globe2 className="size-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Built for a connected world
                </p>
                <p className="text-xs text-muted-foreground">
                  Simplifying international payments
                </p>
              </div>
            </div>
          </motion.div>

          {/* Story content */}
          <motion.div {...fadeUp}>
            <div className="space-y-6 text-base leading-8 text-muted-foreground">
              <p>
                Whilst studying in London, MoneyFex founder,
                <strong className="font-semibold text-foreground">
                  {" "}
                  Dr Louis Anegekuh
                </strong>
                , identified an opportunity to transform money transfers and
                international payment services. As the founder of a UK-based
                charity working across African countries, he frequently needed
                to send money abroad to support various projects.
              </p>

              <p>
                However, sending money was often expensive and inconvenient.
                More importantly, being away from the continent made it
                difficult to monitor how transferred funds were being spent by
                project managers.
              </p>

              <p>
                This lack of visibility frequently resulted in overspending and
                limited accountability. He realised that sending money should
                not mean losing control over it.
              </p>
            </div>

            {/* Problem cards */}
            <div className="my-9 space-y-3">
              {storyPoints.map((point, index) => (
                <div
                  key={point}
                  className="flex gap-4 rounded-xl border border-border/70 bg-card p-4"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-sm font-semibold text-primary">
                    0{index + 1}
                  </div>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-6 text-base leading-8 text-muted-foreground">
              <p>
                This inspired Dr Anegekuh to embark on a journey to develop a
                smarter money transfer solution. The idea was to create a
                virtual accounting wallet that would allow senders to register
                digital wallets for beneficiaries abroad, credit them remotely,
                and control how the funds were accessed and used.
              </p>

              <p>
                With MoneyFex, senders can set spending limits, receive
                transaction notifications, and schedule standing order payments
                to ensure funds are available whenever beneficiaries need them.
              </p>

              <p>
                What started as a solution to improve financial accountability
                for organisations evolved into something bigger: a platform that
                empowers individuals and organisations to manage international
                money transfers with greater confidence.
              </p>

              <p>
                Today, MoneyFex also provides traditional money transfer
                services, including direct bank transfers, cash pickup, and
                mobile money. Alongside these services, customers can pay
                directly for essential expenses such as education, healthcare,
                utilities, and accommodation in their home countries.
              </p>
            </div>

            {/* Closing statement */}
            <div className="mt-10 rounded-2xl bg-secondary/60 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-6 text-primary" />
                <h3 className="font-semibold text-foreground">
                  More than just a money transfer
                </h3>
              </div>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                We are building a future where international money transfers
                come with transparency, flexibility, and control, making it
                easier for people to support the ones who matter wherever they
                are.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          {...fadeUp}
          className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center lg:mt-28"
        >
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              Ready to experience a better way to send money?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Take control of your international money transfers with MoneyFex.
            </p>
          </div>
          <Button>Get Started</Button>
        </motion.div>
      </div>
    </section>
  );
}
