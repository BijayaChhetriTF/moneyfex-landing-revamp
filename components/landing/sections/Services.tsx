"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Smartphone,
  Banknote,
  Wallet,
  Headset,
  UsersRound,
  Star,
} from "lucide-react";

const services = [
  {
    title: "Bank Account Deposit",
    description:
      "Send money directly to bank accounts with fast, secure, and reliable international transfers.",
    icon: Building2,
    number: "01",
  },
  {
    title: "Mobile Money Transfer",
    description:
      "Transfer money straight to mobile wallets and give recipients quick access to their funds.",
    icon: Smartphone,
    number: "02",
  },
  {
    title: "Cash Pickup",
    description:
      "Let your loved ones collect money conveniently from supported cash pickup locations.",
    icon: Banknote,
    number: "03",
  },
  {
    title: "KiiPay Wallet",
    description:
      "Enjoy seamless digital payments and convenient money management with your KiiPay Wallet.",
    icon: Wallet,
    number: "04",
  },
];

const trustHighlights = [
  {
    title: "Top rated by our customers",
    icon: "trustpilot",
  },
  {
    title: <>24/7/365 human support</>,
    icon: "support",
  },
  {
    title: <>100,000s of new customers every week</>,
    icon: "customers",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function TrustpilotIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      className="size-10"
      aria-hidden="true"
    >
      <path d="M20 1.5 24.4 14.9H38.5L27.1 23.2 31.5 36.5 20 28.3 8.5 36.5 12.9 23.2 1.5 14.9H15.6L20 1.5Z" />
    </svg>
  );
}

function TrustIcon({ icon }: { icon: string }) {
  if (icon === "trustpilot") {
    return <Star size={40} strokeWidth={2} />;
  }

  if (icon === "support") {
    return <Headset size={40} strokeWidth={2} />;
  }

  return <UsersRound size={40} strokeWidth={2} />;
}

export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden -mt-16 pb-20 lg:-mt-32 lg:pb-28">
      <div className="container relative">
        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                className=""
              >
<<<<<<< HEAD
                <Card className="group relative border-0 shadow-none">
=======
                <Card className="group relative border-0 shadow-none h-full">
>>>>>>> 74993fe8335de18274f3ee8b5c9cce04fbd6484a
                  <CardContent className="flex flex-col gap-3 p-5 sm:gap-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-14">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-foreground sm:text-lg lg:text-xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground  sm:leading-7">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trusted Highlights */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 pt-12"
        >
          {/* Heading */}
          <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-16">
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              We move billions for millions worldwide,
              <span className="text-primary"> every year.</span>
            </h2>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-8">
            {trustHighlights.map((item, index) => (
              <motion.div
                key={index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
                className="group flex w-full max-w-sm flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-5 sm:text-left lg:gap-6"
              >
                {/* Icon */}
                <div className="flex size-19 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 sm:size-22 lg:size-25">
                  <TrustIcon icon={item.icon} />
                </div>

                {/* Text */}
                <h3 className="max-w-57.5 text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl  ">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
