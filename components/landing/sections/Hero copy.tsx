"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowDown, ArrowUpRight, CheckCircle2 } from "lucide-react";

import MoneyTransferCard from "@/components/common/send-money/money-transfer-card";
import { Button } from "@/components/ui/button";

const services = [
  {
    number: "01",
    title: "Bank Account Deposit",
    description:
      "Send money directly to your recipient's bank account. A simple, secure way to support the people who matter.",
    background: "/images/hero/bank-account-deposit.png",
  },
  {
    number: "02",
    title: "Mobile Money Transfer",
    description:
      "Send money straight to a mobile wallet. Fast, convenient transfers that keep your loved ones connected.",
    background: "/images/hero/mobile-money-transfer.png",
  },
  {
    number: "03",
    title: "Cash Pickup",
    description:
      "Let your recipient collect cash from a convenient pickup location. Sending money has never been easier.",
    background: "/images/hero/cash-pickup.png",
  },
  {
    number: "04",
    title: "KiiBank",
    description:
      "Experience convenient digital banking with KiiBank. A smarter way to manage your money and stay connected.",
    background: "/images/hero/kiibank.png",
  },
];

export default function HeroCopy() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(
      services.length - 1,
      Math.floor(latest * services.length),
    );

    setActiveIndex(index);
  });

  const activeService = services[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative isolate xl:h-[400svh] pt-28  lg:pt-40 pb-24 lg:pb-40 rounded-b-[50px]"
      aria-label="MoneyFex services"
    >
      <div className="relative min-h-svh overflow-hidden bg-background xl:sticky xl:top-0 xl:h-svh xl:min-h-0">
        {/* Background image transitions */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={false}
              animate={{
                opacity: activeIndex === index ? 1 : 0,
                scale: activeIndex === index || shouldReduceMotion ? 1 : 1.06,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${service.background}")`,
              }}
            />
          ))}

          {/* Readability overlays */}
          <div className="absolute inset-0 bg-background/75" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 to-background/55" />
          <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-background/30" />
        </div>

        {/* Main content */}
        <div className="container relative z-10 flex min-h-svh items-center py-28 xl:h-full xl:min-h-0 xl:py-20">
          <div className="grid w-full items-center gap-14 lg:grid-cols-2 lg:gap-16">
            {/* Left content */}
            <div className="flex flex-col">
              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="max-w-xl text-5xl font-semibold leading-[1.06] tracking-[-0.045em] text-foreground sm:text-6xl xl:text-[76px]"
              >
                Fast money.
                <span className="block text-primary">Transfer.</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-7 max-w-md text-base leading-8 text-muted-foreground sm:text-lg"
              >
                Send money instantly and securely, anytime
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center gap-5"
              >
                <Button
                  asChild
                  size="lg"
                  className="h-13 rounded-full px-8 text-sm font-semibold"
                >
                  <Link href="#download">
                    Download App
                    <ArrowUpRight className="ml-2 size-4" />
                  </Link>
                </Button>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 text-primary" />
                  Simple and convenient
                </div>
              </motion.div>

              {/* Service selector */}
              <div className="mt-14 max-w-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Explore our services
                  </span>

                  <span className="font-mono text-xs text-muted-foreground">
                    {activeService.number}
                    <span className="mx-1.5 text-border">/</span>
                    04
                  </span>
                </div>

                {/* Progress indicators */}
                {/* <div className="mt-5 grid grid-cols-4 gap-2">
                  {services.map((service, index) => (
                    <div
                      key={service.number}
                      className="h-1 overflow-hidden rounded-full bg-border/80"
                    >
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={false}
                        animate={{
                          width: activeIndex >= index ? "100%" : "0%",
                        }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.5,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  ))}
                </div> */}

                {/* Active service details */}
                <motion.div
                  key={activeService.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="mt-7 min-h-32 bg-card rounded-3xl border p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-medium text-primary">
                      {activeService.number}
                    </span>

                    <span className="h-px w-6 bg-primary/40" />

                    <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {activeService.title}
                    </h2>
                  </div>

                  <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                    {activeService.description}
                  </p>
                </motion.div>
              </div>

              {/* Scroll hint */}
              <div className="mt-8 hidden items-center gap-3 xl:flex">
                <div className="flex size-8 items-center justify-center rounded-full border border-border bg-background/50">
                  <ArrowDown className="size-4 text-primary" />
                </div>

                <span className="text-xs font-medium tracking-wide text-muted-foreground">
                  Scroll to explore
                </span>
              </div>
            </div>

            {/* Right transfer card */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full max-w-[627px]"
            >
              {/* Ambient background */}
              <div className="absolute -inset-10 -z-10 rounded-[48px] bg-primary/10 blur-[70px]" />

              <div className="relative">
                <MoneyTransferCard />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile service list */}
      <div className="container relative z-10 space-y-3 pb-16 xl:hidden">
        <div className="mb-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            More ways to send
          </span>
        </div>

        {services.map((service) => (
          <div
            key={service.number}
            className="rounded-2xl border border-border/70 bg-card/90 p-5 backdrop-blur-sm"
          >
            <div className="flex items-start gap-4">
              <span className="mt-0.5 font-mono text-sm font-medium text-primary">
                {service.number}
              </span>

              <div className="min-w-0">
                <h3 className="font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
