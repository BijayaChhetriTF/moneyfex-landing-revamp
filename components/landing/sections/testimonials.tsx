"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import type { CarouselApi } from "@/components/ui/carousel";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import {
  BODY_LEAD,
  EYEBROW,
  HEADING,
  RADIUS,
  SURFACE_ROTATION,
} from "@/lib/design-tokens";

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

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const quoteY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const quoteRotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-x-clip rounded-t-[50px] bg-linear-to-b from-accent to-background section"
    >
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion ? undefined : { y: quoteY, rotate: quoteRotate }
        }
        className="pointer-events-none absolute -top-8 left-1/2 -z-10 -translate-x-1/2 select-none text-[22rem] font-black leading-none text-foreground opacity-5 sm:text-[32rem] lg:left-[8%] lg:top-0 lg:translate-x-0 lg:text-[44rem]"
      >
        “
      </motion.div>

      <div className="container">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: false,
              skipSnaps: false,
              slidesToScroll: 1,
              containScroll: "trimSnaps",
            }}
            className="testimonials-carousel w-full"
          >
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16 mb-10">
              <motion.div
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.12 } },
                }}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="max-w-2xl"
              >
                <motion.div
                  variants={fadeUp}
                  className="mb-6 flex items-center gap-3"
                >
                  <div className="flex items-center gap-0.5 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className={EYEBROW}>4.9 · 12,000+ reviews</span>
                </motion.div>

                <motion.h2
                  id="testimonials-heading"
                  variants={fadeUp}
                  className={HEADING}
                >
                  From our Customers
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  className={cn(BODY_LEAD, "mt-7 max-w-xl")}
                >
                  Customers rely on MoneyFex to move money quickly, securely,
                  and with confidence across borders. With convenient ways to
                  send and receive, staying connected with the people who matter
                  has never been easier.
                </motion.p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="hidden items-center gap-3 lg:flex mr-10"
              >
                <CarouselPrevious
                  className={cn(
                    "static size-12 ",
                    "rounded-full border border-primary",
                    "bg-primary text-primary-foreground",
                    "transition-colors duration-200",
                    "hover:bg-primary/90 hover:text-primary-foreground",
                    "disabled:pointer-events-none disabled:opacity-40",
                  )}
                />

                <CarouselNext
                  className={cn(
                    "static size-12  ",
                    "rounded-full border border-primary",
                    "bg-primary text-primary-foreground",
                    "transition-colors duration-200",
                    "hover:bg-primary/90 hover:text-primary-foreground",
                    "disabled:pointer-events-none disabled:opacity-40",
                  )}
                />
              </motion.div>
            </div>
            <div className="overflow-visible">
              <CarouselContent className="lg:-mr-[calc((100vw-100%)/2)]">
                {testimonials.map((t, index) => (
                  <CarouselItem
                    key={t.id}
                    className="basis-[88%] pl-5 sm:basis-105 lg:basis-110"
                  >
                    <article
                      className={cn(
                        "group relative flex h-full min-h-105 flex-col overflow-hidden p-8 transition-all duration-500 sm:min-h-115 sm:p-10",
                        "hover:-translate-x-1 ",
                        RADIUS.card,
                        SURFACE_ROTATION[index % SURFACE_ROTATION.length],
                      )}
                    >
                      <Quote
                        aria-hidden="true"
                        className="absolute right-6 top-6 size-16 rotate-180 opacity-[0.08] transition-opacity duration-500 group-hover:opacity-[0.15]"
                      />

                      <div className="relative mb-8 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background shadow-sm sm:mb-10">
                        <span
                          className={`fi fi-${t.countryCode} absolute inset-0 block h-full! w-full! rounded-none`}
                          aria-label={`${t.country} flag`}
                          role="img"
                        />
                      </div>

                      <blockquote className="mt-8 text-lg font-semibold leading-normal tracking-tight sm:text-xl">
                        {t.quote}
                      </blockquote>

                      <footer className="mt-auto flex items-center justify-between pt-10">
                        <div>
                          <p className="text-base font-bold sm:text-lg">
                            {t.name}
                          </p>
                          <p className="mt-1 text-sm font-medium opacity-70">
                            {t.country}
                          </p>
                        </div>
                      </footer>
                    </article>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
            <div className="mt-10 flex items-center justify-between gap-6 lg:hidden">
              <div className="flex items-center gap-3 ">
                <CarouselPrevious
                  className={cn(
                    "static size-10 translate-y-0",
                    "rounded-full border border-primary",
                    "bg-primary text-primary-foreground",
                    "transition-colors duration-200",
                    "hover:bg-primary/90 hover:text-primary-foreground",
                    "disabled:pointer-events-none disabled:opacity-40",
                  )}
                />

                <CarouselNext
                  className={cn(
                    "static size-10 translate-y-0",
                    "rounded-full border border-primary",
                    "bg-primary text-primary-foreground",
                    "transition-colors duration-200",
                    "hover:bg-primary/90 hover:text-primary-foreground",
                    "disabled:pointer-events-none disabled:opacity-40",
                  )}
                />
              </div>
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
