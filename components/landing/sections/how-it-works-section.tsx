"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Check,
  CreditCard,
  Globe2,
  Landmark,
  Smartphone,
  Wallet,
} from "lucide-react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const transferMethods = {
  bank: {
    steps: [
      {
        number: "01",
        eyebrow: "GETTING STARTED",
        title: "Choose where your money goes.",
        description:
          "Select your recipient's country, enter the amount, and see exactly how much they'll receive before you send.",
        icon: Globe2,
        detail: "Country & amount",
      },
      {
        number: "02",
        eyebrow: "RECIPIENT DETAILS",
        title: "Tell us who you're sending to.",
        description:
          "Add your recipient's bank details. We'll help you make sure everything is correct before moving ahead.",
        icon: Landmark,
        detail: "Bank account details",
      },
      {
        number: "03",
        eyebrow: "SECURE PAYMENT",
        title: "Pay your way.",
        description:
          "Choose a convenient payment method and securely complete your transfer in just a few moments.",
        icon: CreditCard,
        detail: "Payment confirmation",
      },
      {
        number: "04",
        eyebrow: "ALL DONE",
        title: "Money delivered. Just like that.",
        description:
          "Your money is sent directly to your recipient's bank account, ready to access locally.",
        icon: Check,
        detail: "Successful delivery",
      },
    ],
  },

  wallet: {
    steps: [
      {
        number: "01",
        eyebrow: "GETTING STARTED",
        title: "Choose where your money goes.",
        description:
          "Select your recipient's country, enter the amount, and check the exchange rate before continuing.",
        icon: Globe2,
        detail: "Country & amount",
      },
      {
        number: "02",
        eyebrow: "RECIPIENT DETAILS",
        title: "Add their mobile number.",
        description:
          "Enter your recipient's mobile wallet number and the required details to make sure the money reaches the right person.",
        icon: Smartphone,
        detail: "Mobile wallet details",
      },
      {
        number: "03",
        eyebrow: "SECURE PAYMENT",
        title: "Pay your way.",
        description:
          "Choose your preferred payment method and securely complete your transfer online.",
        icon: CreditCard,
        detail: "Payment confirmation",
      },
      {
        number: "04",
        eyebrow: "ALL DONE",
        title: "Their wallet is topped up.",
        description:
          "The money arrives directly in your recipient's mobile wallet, ready to use.",
        icon: Check,
        detail: "Successful delivery",
      },
    ],
  },
};

type TransferMethod = keyof typeof transferMethods;

const surfaces = [
  {
    card: "bg-tertiary text-tertiary-foreground border-tertiary",
    muted: "text-tertiary-foreground/70",
    icon: "border-tertiary-foreground/20 bg-tertiary-foreground/10",
    divider: "border-tertiary-foreground/15",
  },
  {
    card: "bg-secondary text-secondary-foreground border-secondary",
    muted: "text-secondary-foreground/70",
    icon: "border-secondary-foreground/20 bg-secondary-foreground/40",
    divider: "border-secondary-foreground/15",
  },

  {
    card: "bg-accent text-accent-foreground border-accent",
    muted: "text-muted-foreground",
    icon: "border-neutral-foreground/20 bg-background",
    divider: "border-neutral-foreground/20",
  },
  {
    card: "bg-primary text-primary-foreground border-primary",
    muted: "text-primary-foreground/70",
    icon: "border-primary-foreground/20 bg-primary-foreground/10",
    divider: "border-primary-foreground/15",
  },
];

export default function HowItWorksSection() {
  const [activeMethod, setActiveMethod] = useState<TransferMethod>("bank");

  const shouldReduceMotion = useReducedMotion();
  const currentMethod = transferMethods[activeMethod];

  //   scroll
  const handleTabChange = (value: string) => {
    setActiveMethod(value as TransferMethod);

    document.getElementById("how-it-works")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <section
      id="how-it-works"
      className="relative bg-background   py-16   sm:py-20 md:py-24  lg:py-32"
    >
      <div className="mx-auto container">
        {/* Main layout */}
        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 xl:gap-20">
          {/* LEFT: Sticky sidebar */}
          <aside className="relative min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="mx-auto w-full max-w-xl lg:mx-0">
              <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-5xl">
                How it <span className="text-primary">Works</span>
              </h2>
              <p className="text-xs mt-4 font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                How would you like to send?
              </p>

              {/* Transfer method tabs */}
              <Tabs
                value={activeMethod}
                onValueChange={(value) => handleTabChange(value)}
                className="mt-5 w-full"
              >
                <TabsList className="grid min-h-14 w-full grid-cols-2 gap-1 rounded-full border border-border bg-card p-1.5">
                  <TabsTrigger
                    value="bank"
                    className="flex h-10 gap-2 rounded-full border-0 px-2 text-xs font-semibold text-muted-foreground shadow-none outline-none ring-0 transition-all focus-visible:border-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=active]:border-0 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none sm:text-sm"
                  >
                    <Landmark className="size-4 shrink-0" />
                    Bank Deposit
                  </TabsTrigger>

                  <TabsTrigger
                    value="wallet"
                    className="flex h-10 gap-2 rounded-full border-0 px-2 text-xs font-semibold text-muted-foreground shadow-none outline-none ring-0 transition-all focus-visible:border-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=active]:border-0 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none sm:text-sm"
                  >
                    <Wallet className="size-4 shrink-0" />
                    Mobile Wallet
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Intro */}
              <div className="mt-8 sm:mt-10">
                <h3 className="text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl">
                  Your transfer, simplified.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
                  No complicated processes. Just a few easy steps to get your
                  money where it needs to be.
                </p>
              </div>

              {/* Supporting visual */}
              {/* <div className="relative mt-8 overflow-hidden rounded-3xl bg-secondary p-6 sm:mt-10 sm:p-8">

                <div className="relative z-10">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Globe2 className="size-5" />
                  </div>

                  <h4 className="mt-7 max-w-65 text-2xl font-semibold leading-tight tracking-tight text-secondary-foreground">
                    Wherever they are, you&apos;re closer than ever.
                  </h4>

                  <p className="mt-3 max-w-70 text-sm leading-6 text-muted-foreground">
                    A simpler way to support the people who
                    matter most, wherever life takes them.
                  </p>
                </div>


                <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full border border-primary/10" />
                <div className="pointer-events-none absolute -right-4 -top-4 size-32 rounded-full border border-primary/15" />
                <div className="pointer-events-none absolute -bottom-20 right-8 size-40 rounded-full bg-primary/5 blur-2xl" />

                <ArrowUpRight className="absolute bottom-7 right-7 size-5 text-primary" />
              </div> */}
            </div>
          </aside>

          {/* RIGHT: Transfer steps */}
          <div className="relative min-w-0">
            {/* Timeline connector */}
            <div className="absolute bottom-12 left-5.75 top-12 hidden w-px bg-border sm:block" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMethod}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.3,
                  ease: "easeOut",
                }}
                className="relative space-y-4 sm:space-y-5"
              >
                {currentMethod.steps.map((step, index) => {
                  const Icon = step.icon;
                  const style = surfaces[index];

                  return (
                    <motion.article
                      key={`${activeMethod}-${step.number}`}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.4,
                        delay: shouldReduceMotion ? 0 : index * 0.07,
                      }}
                      className={`group relative flex min-h-65 flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:min-h-72.5 sm:rounded-[2rem] sm:p-8 md:p-9 lg:min-h-[310px] lg:p-10 ${style.card}`}
                    >
                      {/* Card top */}
                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold tracking-widest opacity-60">
                            {step.number}
                          </span>

                          <span
                            className={`text-[10px] font-bold tracking-[0.16em] sm:text-xs ${style.muted}`}
                          >
                            {step.eyebrow}
                          </span>
                        </div>

                        <div
                          className={`flex size-10 shrink-0 items-center justify-center rounded-xl border sm:size-12 ${style.icon}`}
                        >
                          <Icon className="size-5" strokeWidth={1.7} />
                        </div>
                      </div>

                      {/* Card content */}
                      <div className="relative z-10 my-9 max-w-xl sm:my-12">
                        <h3 className="max-w-lg text-2xl font-bold leading-[1.15] tracking-[-0.035em] sm:text-3xl lg:text-4xl">
                          {step.title}
                        </h3>

                        <p
                          className={`mt-4 max-w-lg text-sm leading-7 sm:text-base ${style.muted}`}
                        >
                          {step.description}
                        </p>
                      </div>

                      {/* Card footer */}
                      {/* <div
                        className={`relative z-10 flex items-center justify-between gap-3 border-t pt-5 ${style.divider}`}
                      >
                        <span
                          className={`text-xs font-semibold sm:text-sm ${style.muted}`}
                        >
                          {step.detail}
                        </span>

                        <div className="flex shrink-0 items-center gap-2 text-[10px] font-bold tracking-wider sm:text-xs">
                          <span>STEP {step.number}</span>

                          {index !== 3 ? (
                            <ArrowDownRight className="size-4" />
                          ) : (
                            <Check className="size-4" />
                          )}
                        </div>
                      </div> */}

                      {/* Decorative number */}
                      <span className="pointer-events-none absolute -bottom-10 -right-2 select-none text-[9rem] font-bold leading-none tracking-tighter opacity-[0.035] sm:text-[12rem]">
                        {step.number}
                      </span>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
