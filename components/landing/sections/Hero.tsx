"use client";

import MoneyTransferCard from "@/components/common/send-money/money-transfer-card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? false : "hidden";

  return (
    <section className="relative isolate bg-secondary  pt-28  lg:pt-40 pb-24 lg:pb-40 rounded-b-[50px]">
      {/* //  <section className="relative isolate bg-linear-to-b from-secondary via-secondary/50 to-background pt-28 pb-40 lg:pt-40 ">  */}
      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* LEFT CONTENT - STICKY */}
          <div className="relative">
            <motion.div
              variants={staggerContainer}
              initial={initial}
              animate="visible"
              className="space-y-8 lg:sticky lg:top-32 lg:self-start"
            >
              <motion.div
                variants={fadeUp}
                className="space-y-6 text-center lg:text-left"
              >
                <h1 className="text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl lg:text-6xl">
                  Fast, Secure & <br /> Hassle-Free Money
                  <span className="relative block text-primary">Transfers</span>
                </h1>

                <p className="mx-auto lg:mx-0 max-w-xl text-base font-medium  text-muted-foreground sm:text-lg">
                  Send money across borders in just a few clicks with fast,
                  reliable, and secure transfers. Enjoy a seamless way to send
                  money anytime, anywhere, with complete peace of mind.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="group border-tertiary bg-transparent text-tertiary transition-all duration-200 hover:border-tertiary hover:bg-tertiary hover:text-tertiary-foreground"
                >
                  <Link href="#download">
                    Download App
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT CONTENT - TRANSFER CARD */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative   w-full  "
          >
            <MoneyTransferCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
