"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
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
  {
    id: 4,
    quote:
      "The transfers are quick, and I always know where my money is going. It has made supporting my loved ones back home much more convenient.",
    name: "David M.",
    country: "United States",
    countryCode: "us",
  },
  {
    id: 5,
    quote:
      "What I like most is how easy everything feels. I can send money in just a few steps and feel confident that my family will receive it.",
    name: "Sofia R.",
    country: "Spain",
    countryCode: "es",
  },
  {
    id: 6,
    quote:
      "A simple and dependable way to send money home. The experience saves me time and makes staying connected with my family easier.",
    name: "James K.",
    country: "United Kingdom",
    countryCode: "gb",
  },
];

const cardColors = [
  "bg-tertiary text-tertiary-foreground",
  "bg-secondary text-secondary-foreground",
  "bg-card text-card-foreground",
  "bg-primary text-primary-foreground",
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

export default function Testimonials() {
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
    <section className="relative overflow-x-clip rounded-t-[50px] bg-linear-to-b from-accent to-bg-background py-20 sm:py-24 ">
      {/* Main Container */}
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-[0.55fr_1fr] lg:gap-10 xl:gap-12">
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
            className="relative z-10 lg:max-w-xl"
          >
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
                slidesToScroll: 1,
              }}
              className="w-full"
            >
              <CarouselContent className="lg:-ml-1 overflow-visible">
                {testimonials.map((testimonial, index) => (
                  <CarouselItem
                    key={testimonial.id}
                    className="basis-full pl-4 sm:basis-xl sm:pl-5 lg:basis-lg p-1"
                  >
                    <Card
                      className={`flex h-full min-h-97.5 border-0 shadow-none sm:min-h-107.5 lg:min-h-115 ${
                        cardColors[index % cardColors.length]
                      }`}
                    >
                      <CardContent className="flex w-full flex-col p-6 sm:p-8 lg:p-9">
                        {/* Country Flag */}
                        <div className="relative mb-8 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background shadow-sm sm:mb-10 sm:size-12 lg:size-14">
                          <span
                            className={`fi fi-${testimonial.countryCode} absolute inset-0 block h-full! w-full! rounded-none bg-cover! bg-center`}
                            aria-label={`${testimonial.country} flag`}
                            role="img"
                          />
                        </div>

                        {/* Quote */}
                        <blockquote className="text-lg leading-[1.48] font-semibold tracking-tight sm:text-[19px]">
                          “{testimonial.quote}”
                        </blockquote>

                        {/* Customer Details */}
                        <div className="mt-auto pt-10 sm:pt-12">
                          <h3 className="text-base font-bold sm:text-lg">
                            {testimonial.name}
                          </h3>

                          <p className="mt-2 text-sm font-medium opacity-70 sm:text-base">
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
