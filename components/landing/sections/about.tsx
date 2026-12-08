"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { Wallet, CreditCard, Target, ReceiptText } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BODY,
  BODY_LEAD,
  EYEBROW,
  HEADING,
  HEADING_GAP,
  RADIUS,
} from "@/lib/design-tokens";

/* --------------------------------
   Solutions
--------------------------------- */

const solutions = [
  {
    icon: Wallet,
    title: "Digital Wallet Management",
    description:
      "The control has been given back to you with our innovative solutions as you can now create a digital wallet for your beneficiary who lives abroad, have control on how much you credit into the wallet, see how the wallet is used by the beneficiary, get notifications whenever the wallet is used.",
  },
  {
    icon: ReceiptText,
    title: "International Payments",
    description:
      "Also, you can pay directly for services such as school fees, hospital and utility bills, accommodation and many others in your home country without the need for going through another person.",
  },
  {
    icon: CreditCard,
    title: "Traditional Money Transfers",
    description:
      "Apart from this new service that we are bringing to market, we are also active in traditional money transfer services such as direct bank transfers, cash pickup and mobile money transfer.",
  },
];

/* --------------------------------
   Founder story (deduplicated)
--------------------------------- */

const founderStory = [
  "Although, Dr Anegekuh regularly transferred money abroad for projects, his absence from the continent to manage or control how the money transferred was spent by project managers, resulted in overspending and a lack of proper accountability.",
  "He therefore embarked on a journey to try to create an improved money transfer service.",
  "This journey involved designing and developing an online solutions that gives organisations like his and people sending money abroad, the ability to control or manage money transferred as remittances. This control is achieved through a virtual accounting wallet system that allows a money sender to register a digital wallet in the name of a potential beneficiary who lives abroad. This wallet can be credited online from abroad and control usage by the money sender (registrar). A wallet registered by a money sender comes with a user-friendly dashboard that is instantly accessible to beneficiary (i.e. wallet user) who in most cases will be living in the money sender's home country.",
  "In addition to controlling withdrawal from a wallet, MoneyFex allows money sender to set standing order payments to ensure that money is always available when needed by the beneficiary.",
  "As the sender can determine how much is withdrawn from the wallet by the beneficiary, MoneyFex is helping to reduce overspending on projects and to an extent, giving some degree of accountability to the process of transferring money.",
  "Apart from this new service that we are bringing to market, we are also active in traditional money transfer services such as direct bank transfers, cash pickup and mobile money transfer. Our aim is to be the cheapest provider of these traditional services.",
  "Although Dr Anegekuh's initial journey was to develop a money transfer accounting solutions for organisations such as his, he also saw the need to include an international payment service that allows money senders to directly pay for services such as hospital and utility bills, school fees and accommodation in their home country while abroad.",
];

/* --------------------------------
   Main Component
--------------------------------- */

export function AboutUsSection() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  return (
    <section id="about" className="overflow-x-clip bg-background section">
      {/* =================================
            ABOUT INTRODUCTION
        ================================== */}

      <motion.div
        {...reveal}
        className={cn(
          "relative isolate overflow-hidden bg-secondary/40 px-6 py-16",
          "mb-20",
        )}
      >
        <div className="container">
          <p className={cn(EYEBROW, "mb-5")}>About MoneyFex</p>

          <h2 className={HEADING}>What is it that we do?</h2>

          <div className="mt-10 space-y-7">
            <p className={cn(BODY_LEAD, "text-foreground/85")}>
              MoneyFex is a money transfer company that specialises in post
              money transfer management and international payment services.
            </p>

            <p className={BODY}>
              We are bringing innovation to money transfer service, gone are the
              days of filling long forms and sending money abroad without having
              control on when the money should be received by the beneficiary.
              The control has been given back to you with our innovative
              solutions as you can now create a digital wallet for your
              beneficiary who lives abroad, have control on how much you credit
              into the wallet, see how the wallet is used by the beneficiary,
              get notifications whenever the wallet is used.
            </p>

            <p className={BODY}>
              Also, you can pay directly for services such as school fees,
              hospital and utility bills, accommodation and many others in your
              home country without the need for going through another person.
            </p>

            <p className={BODY}>
              We want to make money transfer and international payment services
              fast, easy and cheap.
            </p>

            <p className={BODY}>
              Our service is trusted and available in most African countries and
              is expanding to the Asian and South American continents.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="container space-y-20">
        {/* =================================
            SERVICES
        ================================== */}

        <div className="grid gap-5 md:grid-cols-3">
          {solutions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Card
                  className={cn(
                    "group h-full border-border/70 bg-card shadow-none",
                    "transition-all duration-300",
                    "hover:-translate-y-1 hover:border-primary/30",
                    RADIUS.control,
                  )}
                >
                  <CardContent className="p-7 sm:p-8">
                    <div className="mb-8 flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-7" aria-hidden="true" />
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className={cn(BODY, "mt-5")}>{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* =================================
            VISION AND MISSION
        ================================== */}

        <motion.div
          {...reveal}
          className={cn(
            "relative isolate overflow-hidden bg-primary text-primary-foreground",
            "px-7 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24",
            RADIUS.shell,
          )}
        >
          <div className="relative grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-20">
            <div>
              <div className="flex size-14 items-center justify-center rounded-2xl bg-primary-foreground/10">
                <Target className="size-7" aria-hidden="true" />
              </div>

              <h2 className="mt-7 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Vision and mission
              </h2>
            </div>

            <div>
              <p className="text-xl font-medium leading-9 text-primary-foreground/90 sm:text-2xl sm:leading-10 lg:text-3xl lg:leading-[1.4]">
                To be the fastest, easiest and cheapest money transfer company
                in the world that offers a post money transfer management and
                payment services to its customers.
              </p>
            </div>
          </div>
        </motion.div>

        {/* =================================
            HOW IT STARTED
        ================================== */}

        <div>
          {/* Founder Profile */}

          <motion.div
            {...reveal}
            className={cn(
              "relative isolate overflow-hidden border border-border/70 bg-tertiary",
              RADIUS.shell,
            )}
          >
            <div className="relative grid lg:grid-cols-2">
              {/* Founder Image */}

              <div className="relative min-h-115 overflow-hidden sm:min-h-145 lg:min-h-170">
                <div
                  className={cn(
                    "absolute inset-4 overflow-hidden sm:inset-7",
                    RADIUS.control,
                  )}
                >
                  <Image
                    src="/images/dr-louis-anegekuh.png"
                    alt="Dr. Louis Anegekuh, founder of MoneyFex"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>

                {/* Image bottom overlay — inset matches image container */}
                <div className="absolute inset-x-4 bottom-4 z-10 sm:inset-x-7 sm:bottom-7">
                  <div className="rounded-2xl border border-white/20 bg-background/95 p-5 shadow-lg backdrop-blur-xl sm:p-6">
                    <p className="text-xl font-semibold text-tertiary-foreground sm:text-2xl">
                      Dr Louis Anegekuh
                    </p>
                    <p className="mt-1 text-sm font-medium text-primary">
                      Founder of MoneyFex
                    </p>
                  </div>
                </div>
              </div>

              {/* Founder Introduction */}

              <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14 lg:py-20">
                <p className={cn(EYEBROW, "text-primary")}>The Founder</p>

                <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-tertiary-foreground sm:text-3xl lg:text-4xl">
                  How it started
                </h3>

                <p className={cn(BODY, "mt-8 text-tertiary-foreground/85")}>
                  Whilst studying in London, MoneyFex founder, Dr Louis Anegekuh
                  saw an opportunity to innovate money transfer and
                  international payment services. As the founder of a UK based
                  charity organisation that was doing work in some African
                  countries, the need to send money abroad became paramount.
                  This would often require regular money transfers online or
                  traveling to a money transfer agent who would charge an
                  extortionate premium for small transactions.
                </p>
              </div>
            </div>
          </motion.div>

          {/* =================================
              FULL FOUNDER STORY
          ================================== */}

          <div className="mx-auto mt-14 max-w-5xl space-y-8">
            {founderStory.map((paragraph, i) => (
              <motion.p
                key={i}
                {...reveal}
                className={cn(BODY_LEAD, "text-foreground/80")}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        {/* =================================
            CLOSING SECTION
        ================================== */}

        <motion.div
          {...reveal}
          className={cn(
            "relative isolate overflow-hidden bg-secondary",
            "px-7 py-12 sm:px-12 sm:py-16",
            RADIUS.shell,
          )}
        >
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold tracking-tight text-secondary-foreground sm:text-3xl">
                MoneyFex
              </h3>

              <p className={cn(BODY, "mt-4 text-secondary-foreground/70")}>
                We want to make money transfer and international payment
                services fast, easy and cheap.
              </p>
            </div>
            <Button size="lg">Send Money Now</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
