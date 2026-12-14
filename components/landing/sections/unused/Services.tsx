"use client";

import { Card } from "@/components/ui/card";
import { motion, useReducedMotion } from "motion/react";
import { Building2, Smartphone, Banknote, Wallet } from "lucide-react";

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

export default function Services() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden -mt-16 pb-20 lg:-mt-24 lg:pb-28">
      <div className="container relative">
        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                className=""
              >
                <Card className="group relative h-full border-0 shadow-none bg-background">
                  <div className="flex flex-col gap-3 m:gap-4 px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-14">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-foreground sm:text-lg lg:text-xl">
                      {service.title}
                    </h3>

                    <p className=" flex-1 text-sm leading-6 text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
