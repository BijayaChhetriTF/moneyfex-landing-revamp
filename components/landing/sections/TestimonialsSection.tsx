"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import type { CarouselApi } from "@/components/ui/carousel";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    id: 1,
    quote:
      "Being able to quickly and easily transfer money internationally means I can support my family without worrying about complicated processes or unnecessary delays.",
    name: "Henry S.",
    country: "Argentina",
    countryCode: "ar",
  },
  {
    id: 2,
    quote:
      "Sending money to my family has become so much easier. The process is straightforward, reliable, and gives me confidence every time I make a transfer.",
    name: "Christian L.",
    country: "Honduras",
    countryCode: "hn",
  },
  {
    id: 3,
    quote:
      "I appreciate how simple the experience is. I can send money when my family needs it and stay connected with them, even from thousands of miles away.",
    name: "Maria R.",
    country: "Philippines",
    countryCode: "ph",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function TestimonialsSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const shouldReduceMotion = useReducedMotion();

  const scroll = React.useCallback(
    (direction: "prev" | "next") => {
      if (!api) return;

      if (direction === "next") {
        api.scrollNext();
      } else {
        api.scrollPrev();
      }
    },
    [api],
  );

  return (
    <section className="relative overflow-x-clip rounded-t-[50px] rounded-b-[50px] bg-accent py-20 sm:py-24 ">
      {/* Main Container */}
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.35fr] lg:gap-16">
          {/* Left Content */}
          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10 max-w-xl"
          >
            {/* Verified Label */}
            <motion.div variants={fadeUp}>
              <div className="mb-8 inline-flex items-center gap-3 text-foreground">
                <ShieldCheck className="size-7" strokeWidth={1.8} />

                <span className="text-lg font-bold underline underline-offset-4 sm:text-xl">
                  Verified reviews
                </span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-5xl"
            >
              From our Customers
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base font-medium leading-8 text-muted-foreground sm:text-lg"
            >
              Customers rely on MoneyFex to move money quickly, securely, and
              with confidence across borders. With convenient ways to send and
              receive, staying connected with the people who matter has never
              been easier.
            </motion.p>

            {/* Navigation */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-4"
            >
              <Button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => scroll("prev")}
                className="size-16 rounded-full bg-primary text-primary-foreground shadow-none transition-all hover:bg-primary/90"
              >
                <ArrowLeft className="size-7" />
              </Button>

              <Button
                type="button"
                aria-label="Next testimonial"
                onClick={() => scroll("next")}
                className="size-16 rounded-full bg-primary text-primary-foreground shadow-none transition-all hover:bg-primary/90"
              >
                <ArrowRight className="size-7" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Full-Bleed Carousel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0 lg:-mr-[calc((100vw-100%)/2)]"
          >
            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: true,
                skipSnaps: false,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-6">
                {testimonials.map((testimonial) => (
                  <CarouselItem
                    key={testimonial.id}
                    className="basis-full pl-6 sm:basis-[85%] lg:basis-152.5"
                  >
                    <Card className="flex h-full min-h-125  border-0 shadow-none sm:min-h-135">
                      <CardContent className="flex min-h-125 w-full flex-col p-8 sm:min-h-135 sm:p-12">
                        {/* Country Flag */}
                        <div className="relative mb-10 flex size-16 items-center justify-center overflow-hidden rounded-full bg-secondary shadow-sm">
                          <span
                            className={`fi fi-${testimonial.countryCode} absolute inset-0 m-0 block h-full! w-full! rounded-none bg-cover! bg-center`}
                            aria-label={`${testimonial.country} flag`}
                            role="img"
                          />
                        </div>

                        {/* Quote */}
                        <blockquote className="max-w-120 text-2xl font-bold leading-[1.55] tracking-tight text-foreground ">
                          “{testimonial.quote}”
                        </blockquote>

                        {/* Customer Details */}
                        <div className="mt-auto pt-12">
                          <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                            {testimonial.name}
                          </h3>

                          <p className="mt-2 text-lg font-medium text-muted-foreground sm:text-xl">
                            {testimonial.country}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
