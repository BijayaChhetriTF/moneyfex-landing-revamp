"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { cn } from "@/lib/utils";

const steps = [
  {
    id: "01",
    title: "Choose where your money goes.",
    description:
      "Select your recipient's country, enter the amount, and see exactly how much they'll receive before you send.",
    image: "/images/how-it-works/bank.png",
    imageAlt: "MoneyFex transfer destination screen",
  },
  {
    id: "02",
    title: "Tell us who you're sending to.",
    description:
      "Add your recipient's bank details. We'll help you make sure everything is correct before moving ahead.",
    image: "/images/how-it-works/recipients.png",
    imageAlt: "MoneyFex recipient details screen",
  },
  {
    id: "03",
    title: "Pay your way.",
    description:
      "Choose a convenient payment method and securely complete your transfer in just a few moments.",
    image: "/images/how-it-works/payment.png",
    imageAlt: "MoneyFex payment screen",
  },
  {
    id: "04",
    title: "Money delivered. Just like that.",
    description:
      "Your money is sent directly to your recipient's bank account, ready to access locally.",
    image: "/images/how-it-works/success.png",
    imageAlt: "MoneyFex successful transfer screen",
  },
];

const STACK_CONFIG = {
  stickyTop: 96,
  scale: 0.94,
  animationStart: "85%",
  overlayOpacity: 0.08,

  spring: {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  },
} as const;

const CARD_STYLES = [
  "bg-secondary text-secondary-foreground",
  "bg-accent text-accent-foreground",
  "bg-primary text-primary-foreground",
  "bg-tertiary text-tertiary-foreground",
];

type Step = (typeof steps)[number];

type StepCardProps = {
  step: Step;
  index: number;
  total: number;
};

function StepCard({ step, index, total }: StepCardProps) {
  const markerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isLast = index === total - 1;

  // Track the position of the approaching card.
  const { scrollYProgress } = useScroll({
    target: markerRef,
    offset: [
      `start ${STACK_CONFIG.animationStart}`,
      `start ${STACK_CONFIG.stickyTop}px`,
    ],
  });

  // Smooth the scroll-driven animation.
  const smoothProgress = useSpring(scrollYProgress, STACK_CONFIG.spring);

  // Scale the card as the next card approaches.
  const scale = useTransform(smoothProgress, [0, 1], [1, STACK_CONFIG.scale]);

  // Add subtle depth to the outgoing card.
  const overlayOpacity = useTransform(
    smoothProgress,
    [0, 1],
    [0, STACK_CONFIG.overlayOpacity],
  );

  const shouldAnimate = !isLast && !shouldReduceMotion;

  return (
    <>
      {/* Sticky Card Wrapper */}
      <div
        className="sticky motion-reduce:static"
        style={{
          top: STACK_CONFIG.stickyTop,
          zIndex: index + 1,
        }}
      >
        <motion.article
          initial={false}
          style={{
            scale: shouldAnimate ? scale : 1,
            transformOrigin: "top center",
          }}
          aria-labelledby={`step-title-${step.id}`}
          className={cn(
            "relative overflow-hidden rounded-3xl",
            "min-h-[640px] lg:h-[460px] lg:min-h-0",
            "will-change-transform",
            CARD_STYLES[index % CARD_STYLES.length],
          )}
        >
          {/* Two Column Layout */}
          <div
            className={cn(
              "grid min-h-[640px] grid-cols-1",
              "grid-rows-[auto_320px]",
              "lg:h-full lg:min-h-0",
              "lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)]",
            )}
          >
            {/* Left: Step Content */}
            <div
              className={cn(
                "relative z-10 flex min-w-0 flex-col",
                "justify-center gap-12",
                "p-8 sm:p-10 lg:p-14",
              )}
            >
              {/* Step Number */}
              <div className="flex items-center gap-3">
                <span className="text-base font-semibold">{step.id}</span>
              </div>

              {/* Title and Description */}
              <div className="max-w-xl">
                <h3
                  id={`step-title-${step.id}`}
                  className={cn(
                    "text-4xl font-bold",
                    "leading-[1.05] tracking-tight",
                  )}
                >
                  {step.title}
                </h3>

                <p
                  className={cn(
                    "mt-5",
                    "text-base leading-relaxed opacity-80",
                    "sm:text-lg",
                  )}
                >
                  {step.description}
                </p>
              </div>
            </div>

            {/* Right: Step Illustration */}
            <div
              className={cn(
                "relative flex min-h-0 min-w-0",
                "items-start justify-center overflow-hidden",
                "h-[320px] px-8 pt-4",
                "lg:h-full lg:px-10 lg:pt-10",
              )}
            >
              {/* Controlled Image Container */}
              <div
                className={cn(
                  "relative h-full w-full",
                  "max-w-[440px] overflow-hidden",
                )}
              >
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 970vw, 440px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Animated Overlay */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-foreground"
            style={{
              opacity: shouldAnimate ? overlayOpacity : 0,
            }}
          />
        </motion.article>
      </div>

      {/* Normal-flow Scroll Marker */}
      <div
        ref={markerRef}
        aria-hidden="true"
        className={isLast ? "h-0" : "h-6"}
      />
    </>
  );
}

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative bg-background section"
    >
      <div className="container-sm">
        {/* Section Heading */}
        <div className="mb-12 lg:mb-16">
          <h2
            id="how-it-works-heading"
            className={cn(
              "text-center text-4xl font-extrabold",
              "leading-[1.08] tracking-tight text-foreground",
              "sm:text-5xl lg:text-5xl",
            )}
          >
            Send money in 4 simple steps.
          </h2>
        </div>

        {/* Sticky Card Stack */}
        <div className="relative isolate">
          {steps.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              total={steps.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
