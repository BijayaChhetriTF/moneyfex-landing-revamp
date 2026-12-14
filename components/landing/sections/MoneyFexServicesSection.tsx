
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

const features = [
  {
    id: "rates",
    title: "Best Exchange Rates",
    description:
      "Get the most value for your money with competitive, real-time exchange rates across all major currencies.",
    link: "View Live Rates",
    href: "#rates",
    image: "/images/hero/1.jpg",
  },
  {
    id: "transfer",
    title: "Fast Money Transfer",
    description:
      "Send money to family and friends in minutes with our secure and reliable transfer network.",
    link: "Start a Transfer",
    href: "#transfer",
    image: "/images/hero/2.jpg",
  },
  {
    id: "security",
    title: "Secure & Regulated",
    description:
      "Your money is safe with bank-level encryption and fully regulated compliance standards.",
    link: "Learn about Security",
    href: "#security",
    image: "/images/hero/3.jpg",
  },
  {
    id: "mobile",
    title: "Mobile App",
    description:
      "Manage your transfers on the go. Available on iOS and Android for quick access anywhere.",
    link: "Download the App",
    href: "#mobile",
    image: "/images/hero/4.jpg",
  },
  {
    id: "support",
    title: "24/7 Customer Support",
    description:
      "Our dedicated team is here to help you with any questions or issues, any time of day.",
    link: "Contact Support",
    href: "#support",
    image: "/images/hero/2.jpg",
  },
];

export default function StickyImageDashboard() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const activeFeature = features[activeIndex];

  // Smoothly navigate to a feature.
  const handleFeatureClick = useCallback(
    (index: number) => {
      setActiveIndex(index);

      sectionRefs.current[index]?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    },
    [prefersReducedMotion]
  );

  // Scroll-based active feature detection.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isDesktop = window.matchMedia("(min-width: 1024px)");

    if (!isDesktop.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter(
          (entry) => entry.isIntersecting
        );

        if (!visibleEntries.length) return;

        const viewportCenter = window.innerHeight / 2;

        const closestEntry = visibleEntries.reduce((closest, current) => {
          const closestDistance = Math.abs(
            closest.boundingClientRect.top +
              closest.boundingClientRect.height / 2 -
              viewportCenter
          );

          const currentDistance = Math.abs(
            current.boundingClientRect.top +
              current.boundingClientRect.height / 2 -
              viewportCenter
          );

          return currentDistance < closestDistance ? current : closest;
        });

        const index = Number(
          closestEntry.target.getAttribute("data-index")
        );

        if (Number.isInteger(index) && index >= 0 && index < features.length) {
          setActiveIndex(index);
        }
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    sectionRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const imageTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: "easeInOut" as const };

  return (
    <section className="relative overflow-clip bg-tertiary/5 text-foreground  section">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT: FEATURE CONTENT */}
          <div className="relative w-full">

            {/* Mobile Navigation */}
            <div className="-mx-4 mb-8 overflow-x-auto px-4 pb-3 scrollbar-hide lg:hidden">
              <div className="flex w-max gap-2">
                {features.map((feature, index) => {
                  const isActive = activeIndex === index;

                  return (
                    <button
                      key={feature.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      {feature.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop Scrollable Features */}
            <div className="relative hidden border-l border-border lg:block">
              {features.map((feature, index) => {
                const isActive = activeIndex === index;

                return (
                  <div
                    key={feature.id}
                    ref={(element) => {
                      sectionRefs.current[index] = element;
                    }}
                    data-index={index}
                    className={`relative flex min-h-60 flex-col justify-center py-14 pl-10 transition-opacity duration-500 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-40 hover:opacity-70"
                    }`}
                  >
                    {/* Active Indicator */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scaleY: isActive ? 1 : 0.6,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute -left-px top-0 bottom-0 w-0.75 origin-center rounded-full bg-primary"
                    />

                    {/* Feature Title */}
                    <button
                      type="button"
                      onClick={() => handleFeatureClick(index)}
                      aria-pressed={isActive}
                      className="w-fit text-left outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <h3  
                        className={`text-2xl font-semibold tracking-tight leading-[1.05] transition-colors duration-300 md:text-4xl ${
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {feature.title}
                      </h3>
                    </button>

                    {/* Expandable Description */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        isActive
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mb-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
                          {feature.description}
                        </p>

                        <a
                          href={feature.href}
                          className="inline-flex items-center gap-2 text-base font-semibold text-primary transition-all duration-300 hover:gap-3 hover:underline hover:underline-offset-4"
                        >
                          {feature.link}
                          <ArrowRight className="h-5 w-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Feature Content */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeFeature.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: -8 }
                }
                transition={imageTransition}
                className="mb-8 lg:hidden"
              >
                <h3 className="mb-3 text-2xl font-semibold tracking-tight text-foreground">
                  {activeFeature.title}
                </h3>

                <p className="mb-5 text-base leading-relaxed text-muted-foreground">
                  {activeFeature.description}
                </p>

                <a
                  href={activeFeature.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
                >
                  {activeFeature.link}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: STICKY IMAGE */}
          <div className="relative w-full lg:sticky lg:top-24 lg:h-fit lg:self-start">

            {/* Desktop Image */}
            <div className="relative hidden h-[min(65vh,640px)] min-h-105 w-full overflow-hidden rounded-2xl bg-muted lg:block">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFeature.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 1.025 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.99 }
                  }
                  transition={imageTransition}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeFeature.image}
                    alt={activeFeature.title}
                    fill
                    priority={activeIndex === 0}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Image Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-tertiary/20 via-transparent to-transparent" />
            </div>

            {/* Mobile Image */}
            <div className="rounded-3xl bg-muted p-4 sm:p-6 lg:hidden">
              <div className="mx-auto w-full max-w-105 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">

                {/* Card Header */}
                <div className="flex items-center gap-3 border-b border-border p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="text-xs font-bold">M</span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-card-foreground">
                      MoneyFex
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Your money, moving forward.
                    </p>
                  </div>
                </div>

                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-muted my-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeFeature.id}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 1.025 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0 }
                      }
                      transition={imageTransition}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeFeature.image}
                        alt={activeFeature.title}
                        fill
                        sizes="420px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Card Footer */}
                <div className="p-4">
                  <p className="text-sm font-semibold text-card-foreground">
                    {activeFeature.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {activeFeature.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
