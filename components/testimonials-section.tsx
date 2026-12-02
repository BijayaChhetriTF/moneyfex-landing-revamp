"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
<<<<<<< HEAD
import { motion, useReducedMotion } from "motion/react";
=======
import { motion, useReducedMotion } from "framer-motion";
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)

import { Button } from "./ui/button";

const testimonials = [
  {
    name: "Gerald Thompson",
    country: "United Kingdom",
    countryCode: "gb",
    quote:
      "I use Moneyfex to support my family back home. The whole process is quick, clear, and I always know exactly when the money will arrive.",
  },
  {
    name: "Gemma Williams",
    country: "United States",
    countryCode: "us",
    quote:
      "Sending money used to take up so much of my day. Now it takes a couple of minutes, and the exchange rate is always easy to understand.",
  },
  {
    name: "Stefani Jensen",
    country: "Denmark",
    countryCode: "dk",
    quote:
      "Moneyfex has made it so much easier to take care of my family from abroad. It is reliable, straightforward, and gives me real peace of mind.",
  },
  {
    name: "David Osei",
    country: "Ghana",
    countryCode: "gh",
    quote:
      "I can send money home whenever I need to, without the stress. My family receives it quickly and I can follow every step in the app.",
  },
  {
    name: "Aisha Rahman",
    country: "Australia",
    countryCode: "au",
    quote:
      "The fees are clear before I send, and the money gets there when promised. Moneyfex has become part of how I look after home.",
  },
];

<<<<<<< HEAD
export default function TestimonialsSectionBold() {
=======
export default function TestimonialsSection() {
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)
  const [activeIndex, setActiveIndex] = useState(0);
  const [positions, setPositions] = useState<number[]>([]);

  const trackRef = useRef<HTMLDivElement>(null);
<<<<<<< HEAD
  const cardRefs = useRef<(HTMLArticleElement | null)[]>([]);
=======
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)

  const shouldReduceMotion = useReducedMotion();

  const isFirst = activeIndex === 0;
  const isLast = activeIndex === testimonials.length - 1;

  // Measure actual card positions, including gaps.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const updatePositions = () => {
      const firstCard = cardRefs.current[0];

      if (!firstCard) return;

      const firstOffset = firstCard.offsetLeft;

      const nextPositions = cardRefs.current.map(
        (card) => (card?.offsetLeft ?? firstOffset) - firstOffset,
      );

      setPositions(nextPositions);
    };

    updatePositions();

    const observer = new ResizeObserver(updatePositions);

    observer.observe(track);

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const nextIndex = Math.max(0, Math.min(index, testimonials.length - 1));

    setActiveIndex(nextIndex);
  };

  const slideTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        type: "spring" as const,
        stiffness: 110,
        damping: 24,
        mass: 0.9,
      };

  const fadeTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.35,
        ease: "easeInOut" as const,
      };

  return (
    <main className="min-h-svh overflow-hidden bg-background">
      <section
        aria-labelledby="testimonials-heading"
        className="mx-auto grid min-h-svh max-w-[1800px] grid-cols-1 items-center gap-10 py-12 md:grid-cols-[minmax(375px,0.88fr)_minmax(0,1.52fr)] md:gap-8 md:py-16"
      >
        {/* Left Content */}
        <div className="px-5 sm:px-8 md:pl-10 lg:pl-16">
          {/* <div className="mb-5 flex items-center gap-2 text-sm">
            <span className="font-semibold">4.8</span>
            <span className="flex size-5 items-center justify-center rounded-full bg-amber-500 text-background">
              <Star className="size-3 fill-current" aria-hidden="true" />
            </span>
            <span className="text-muted-foreground">400+ reviews</span>
          </div> */}

          <h1
            id="testimonials-heading"
            className="max-w-155 text-[clamp(3rem,4vw,5rem)] leading-[0.86] font-black tracking-tighter uppercase"
          >
            From our customers
          </h1>
          <p className="mt-6 text-muted-foreground text-base lg:text-lg">
            Hear how MoneyFex helps people send money, support loved ones, and
            stay connected across borders.
          </p>

          {/* Slider Navigation */}
          <div className="mt-8 flex gap-3">
            <Button
              type="button"
              size="icon-lg"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous testimonial"
              disabled={isFirst}
              className="transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50"
            >
              <ArrowLeft aria-hidden="true" />
            </Button>

            <Button
              type="button"
              size="icon-lg"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next testimonial"
              disabled={isLast}
              className="transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50"
            >
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Slider Viewport */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          className="overflow-hidden px-5 sm:px-8 md:pr-0 md:pl-0"
        >
          {/* Animated Track */}
          <motion.div
            ref={trackRef}
            initial={false}
            animate={{
              x: -(positions[activeIndex] ?? 0),
            }}
            transition={slideTransition}
            className="flex w-max gap-5"
          >
            {testimonials.map((testimonial, index) => {
              const isDarkCard = index % 2 === 0;

              // Cards before the active card fade out.
              const isVisible = index >= activeIndex;

              return (
                <motion.article
                  key={testimonial.name}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  initial={false}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                  }}
                  transition={fadeTransition}
                  aria-label={`${testimonial.name}, ${testimonial.country}`}
                  aria-hidden={!isVisible}
                  className={`flex h-[410px] w-[min(82vw,330px)] shrink-0 flex-col overflow-hidden rounded-[28px] p-7 sm:h-[440px] sm:p-8 ${
                    isDarkCard
                      ? "bg-tertiary text-tertiary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {/* Country Flag */}
                  <span
<<<<<<< HEAD
                    className="relative mb-6 flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background/15"
=======
                    className="mb-6 flex size-23 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background/15"
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)
                    aria-label={testimonial.country}
                    role="img"
                  >
                    <span
                      className={`fi fis fi-${testimonial.countryCode} absolute inset-0 m-0 block h-full! w-full! rounded-full bg-cover! bg-center`}
                      aria-hidden="true"
                    />
                  </span>

                  {/* Testimonial Quote */}
                  <p className="text-lg leading-[1.45] font-semibold tracking-tight sm:text-[19px]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* Customer */}
                  <div className="mt-auto pt-8">
                    <p className="text-sm font-semibold tracking-[-0.01em]">
                      {testimonial.name}
                    </p>

                    <p className="mt-1 text-xs font-medium opacity-70">
                      {testimonial.country}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
