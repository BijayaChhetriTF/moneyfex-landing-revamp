"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  Check,
  CreditCard,
  Globe2,
  Landmark,
  Smartphone,
  Wallet,
} from "lucide-react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ---------------------------------------------
// Animation Variants
// ---------------------------------------------

const ease = [0.22, 1, 0.36, 1] as const;

const sidebarVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease,
    },
  },
};

// ---------------------------------------------
// Transfer Methods
// ---------------------------------------------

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

// ---------------------------------------------
// Card Surfaces
// ---------------------------------------------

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
    icon: "border-secondary-foreground bg-secondary-foreground/40",
    divider: "border-secondary-foreground",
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

// ---------------------------------------------
// Main Component
// ---------------------------------------------

export default function HowItWorks() {
  const [activeMethod, setActiveMethod] = useState<TransferMethod>("bank");

  const shouldReduceMotion = useReducedMotion();

  const currentMethod = transferMethods[activeMethod];

  // Tab Change
  const handleTabChange = (value: string) => {
    setActiveMethod(value as TransferMethod);

    document.getElementById("how-it-works")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 bg-background py-16 sm:py-20 md:py-24 lg:py-32"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 xl:gap-20">
          {/* ---------------------------------- */}
          {/* LEFT: Sticky Sidebar */}
          {/* ---------------------------------- */}

          <motion.aside
            variants={sidebarVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="relative min-w-0 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="mx-auto w-full max-w-xl lg:mx-0">
              {/* Heading */}

              <motion.h2
                variants={itemVariants}
                className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-5xl"
              >
                How it <span className="text-primary">Works</span>
              </motion.h2>

              {/* Eyebrow */}

              {/* <motion.p
                variants={itemVariants}
                className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
              >
                How would you like to send?
              </motion.p> */}

              {/* Transfer Method Tabs */}

              <motion.div
                variants={itemVariants}
                className="mt-6 md:my-8 w-full"
              >
                <Tabs
                  value={activeMethod}
                  onValueChange={handleTabChange}
                  className="w-full"
                >
                  <TabsList className="grid min-h-14 grid-cols-2 gap-1 rounded-full border border-border bg-card p-1.5 md:max-w-max">
                    <TabsTrigger
                      value="bank"
                      className="flex h-10 gap-2 rounded-full border-0 px-6 text-xs font-semibold text-muted-foreground shadow-none outline-none ring-0 transition-all focus-visible:border-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=active]:border-0 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none sm:text-sm"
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
              </motion.div>

              {/* Intro Content */}
              <motion.div variants={itemVariants} className="hidden md:block">
                <h3 className="text-xl font-semibold leading-tight tracking-tight text-foreground/80 sm:text-2xl">
                  Sending money, made simple.
                </h3>

                <p className="mt-4 max-w-md text-base font-medium leading-8 text-muted-foreground sm:text-lg">
                  A straightforward process designed to make every transfer
                  quick, easy, and hassle-free. Just a few simple steps, and
                  your money is on its way.
                </p>
              </motion.div>

              {/* Supporting visual */}
              <motion.div
                variants={itemVariants}
                className="hidden lg:block relative mt-8 overflow-hidden rounded-3xl border border-accentd p-6 sm:mt-10 sm:p-8"
              >
                <div className="relative z-10">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-tertiary text-tertiary-foreground">
                    <Globe2 className="size-5" />
                  </div>

                  <h4 className="mt-7 max-w-65 text-2xl font-semibold leading-tight tracking-tight text-secondary-foreground">
                    Stay connected, no matter the distance.
                  </h4>

                  <p className="mt-3 max-w-70 text-sm leading-6 text-muted-foreground">
                    Distance shouldn&apos;t make a difference. Send money
                    effortlessly and support the people who matter most,
                    wherever they are.
                  </p>
                </div>

                <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full border border-primary/10" />
                <div className="pointer-events-none absolute -right-4 -top-4 size-32 rounded-full border border-primary/15" />
                <div className="pointer-events-none absolute -bottom-20 right-8 size-40 rounded-full bg-tertiary/5 blur-2xl" />

                <ArrowUpRight className="absolute bottom-7 right-7 size-5 text-primary" />
              </motion.div>
            </div>
          </motion.aside>

          {/* ---------------------------------- */}
          {/* RIGHT: Transfer Steps */}
          {/* ---------------------------------- */}

          <div className="relative min-w-0">
            {/* Timeline Connector */}

            <div className="absolute bottom-12 left-5.75 top-12 hidden w-px bg-border sm:block" />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeMethod}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  ease,
                }}
                className="relative space-y-4 sm:space-y-5"
              >
                {currentMethod.steps.map((step, index) => {
                  const Icon = step.icon;
                  const style = surfaces[index];

                  return (
                    <motion.article
                      key={`${activeMethod}-${step.number}`}
                      variants={cardVariants}
                      initial={shouldReduceMotion ? false : "hidden"}
                      whileInView="visible"
                      viewport={{
                        once: true,
                        amount: 0.2,
                      }}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: -5,
                              transition: {
                                duration: 0.3,
                                ease,
                              },
                            }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.75,
                        delay: shouldReduceMotion ? 0 : index * 0.1,
                        ease,
                      }}
                      className={`group relative flex min-h-65 flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-shadow duration-500 hover:shadow-lg sm:min-h-72.5 sm:rounded-[2rem] sm:p-8 md:p-9 lg:min-h-[310px] lg:p-10 ${style.card}`}
                    >
                      {/* Card Header */}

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

                        {/* Animated Icon */}

                        {/* <motion.div
                          initial={
                            shouldReduceMotion
                              ? false
                              : {
                                  opacity: 0,
                                  scale: 0.7,
                                  rotate: -12,
                                }
                          }
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                            rotate: 0,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 0.6,
                            delay: shouldReduceMotion ? 0 : 0.15 + index * 0.08,
                            ease,
                          }}
                          className={`flex size-10 shrink-0 items-center justify-center rounded-xl border-0 transition-transform duration-500 group-hover:scale-110 sm:size-12 ${style.icon}`}
                        >
                          <Icon className="size-5" strokeWidth={1.7} />
                        </motion.div> */}
                      </div>

                      {/* Card Content */}

                      <div className="relative z-10 my-9 max-w-xl sm:my-12">
                        <h3 className="max-w-lg text-2xl font-bold leading-[1.15] tracking-[-0.035em] sm:text-3xl  ">
                          {step.title}
                        </h3>

                        <p
                          className={`mt-4 max-w-lg text-sm leading-7 sm:text-base ${style.muted}`}
                        >
                          {step.description}
                        </p>
                      </div>

                      {/* Decorative Background Number */}

                      <motion.span
                        initial={
                          shouldReduceMotion
                            ? false
                            : {
                                opacity: 0,
                                x: 20,
                              }
                        }
                        whileInView={{
                          opacity: 0.035,
                          x: 0,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 0.9,
                          delay: shouldReduceMotion ? 0 : 0.2,
                          ease,
                        }}
                        className="pointer-events-none absolute -bottom-10 -right-2 select-none text-[9rem] font-bold leading-none tracking-tighter sm:text-[12rem]"
                      >
                        {step.number}
                      </motion.span>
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
