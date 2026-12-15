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
import {
  HEADING,
  HEADING_GAP,
  RADIUS,
  SUBHEADING,
  SURFACE_ROTATION,
} from "@/lib/design-tokens";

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

  const { scrollYProgress } = useScroll({
    target: markerRef,
    offset: [
      `start ${STACK_CONFIG.animationStart}`,
      `start ${STACK_CONFIG.stickyTop}px`,
    ],
  });

  const smoothProgress = useSpring(scrollYProgress, STACK_CONFIG.spring);
  const scale = useTransform(smoothProgress, [0, 1], [1, STACK_CONFIG.scale]);
  const overlayOpacity = useTransform(
    smoothProgress,
    [0, 1],
    [0, STACK_CONFIG.overlayOpacity],
  );

  const shouldAnimate = !isLast && !shouldReduceMotion;

  return (
    <>
      <div
        className="sticky motion-reduce:static"
        style={{ top: STACK_CONFIG.stickyTop, zIndex: index + 1 }}
      >
        <motion.article
          initial={false}
          style={{
            scale: shouldAnimate ? scale : 1,
            transformOrigin: "top center",
          }}
          aria-labelledby={`step-title-${step.id}`}
          className={cn(
            "relative overflow-hidden will-change-transform",
            RADIUS.card,
            "min-h-160 lg:h-115 lg:min-h-0",
            SURFACE_ROTATION[index % SURFACE_ROTATION.length],
          )}
        >
          <div
            className={cn(
              "grid min-h-160 grid-cols-1",
              "grid-rows-[auto_320px]",
              "lg:h-full lg:min-h-0",
              "lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)]",
            )}
          >
            <div
              className={cn(
                "relative z-10 flex min-w-0 flex-col",
                "justify-center gap-12",
                "p-8 sm:p-10 lg:p-14",
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-base font-semibold">{step.id}</span>
              </div>

              <div className="max-w-xl">
                <h3
                  id={`step-title-${step.id}`}
                  className={cn(SUBHEADING, "text-tight")}
                >
                  {step.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed opacity-80 sm:text-lg">
                  {/* <p    className={cn(BODY, "mt-5 opacity-80")} > */}

                  {step.description}
                </p>
              </div>
            </div>

            <div
              className={cn(
                "relative flex min-h-0 min-w-0",
                "items-start justify-center overflow-hidden",
                "h-80 px-8 pt-4",
                "lg:h-full lg:px-10 lg:pt-10",
              )}
            >
              <div className="relative h-full w-full max-w-110 overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 440px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-foreground"
            style={{ opacity: shouldAnimate ? overlayOpacity : 0 }}
          />
        </motion.article>
      </div>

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
      className="relative overflow-x-clip bg-background section-sm pt-0"
    >
      <div className="container-sm">
        <div className={cn("text-center", HEADING_GAP)}>
          <h2 id="how-it-works-heading" className={HEADING}>
            Send money in 4 simple steps.
          </h2>
        </div>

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
