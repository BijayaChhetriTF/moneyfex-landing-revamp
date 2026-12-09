"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  AnimatePresence,
} from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import MoneyTransferCard from "@/components/common/send-money/money-transfer-card";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BODY_LEAD, EYEBROW, HEROTITLE, RADIUS } from "@/lib/design-tokens";

const services = [
  {
    number: "01",
    title: "Bank Account Deposit",
    description:
      "Send money directly to your recipient's bank account. A simple, secure way to support the people who matter.",
    background: "/images/hero/1.jpg",
  },
  {
    number: "02",
    title: "Mobile Money Transfer",
    description:
      "Send money straight to a mobile wallet. Fast, convenient transfers that keep your loved ones connected.",
    background: "/images/hero/2.jpg",
  },
  {
    number: "03",
    title: "Cash Pickup",
    description:
      "Let your recipient collect cash from a convenient pickup location. Sending money has never been easier.",
    background: "/images/hero/3.jpg",
  },
  {
    number: "04",
    title: "KiiBank",
    description:
      "Experience convenient digital banking with KiiBank. A smarter way to manage your money and stay connected.",
    background: "/images/hero/4.jpg",
  },
];

/** md+ gets the sticky scroll experience; below md gets a static layout. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)"); // md
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

/* -------------------------------------------------------------------------- */
/*  Shared service card (used by carousel on md+ and static list on mobile)    */
/* -------------------------------------------------------------------------- */
function ServiceCard({
  service,
  layout = "row",
}: {
  service: (typeof services)[number];
  /** "row" = horizontal (md+ carousel); "stacked" = mobile static card */
  layout?: "row" | "stacked";
}) {
  return (
    <Link
      href={`/services/${service.number}`}
      className="group block focus-visible:outline-none"
    >
      <Card
        className={cn(
          "group relative border-0 bg-secondary shadow-xs",
          "transition-all duration-300",
          "hover:-translate-y-0.5 hover:shadow-sm",
          "focus-visible:ring-2 focus-visible:ring-primary",
          RADIUS.card,
        )}
      >
        {layout === "row" ? (
          <div className="flex items-stretch gap-4 px-4 sm:gap-5 sm:px-5">
            <div
              className={cn(
                "relative aspect-square w-24 shrink-0 overflow-hidden sm:w-32",
                RADIUS.control,
              )}
            >
              <Image
                src={service.background}
                alt={service.title}
                fill
                sizes="(max-width: 640px) 96px, 128px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-secondary-foreground sm:truncate sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-secondary-foreground/70 sm:text-base">
                  {service.description}
                </p>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "mt-3 inline-flex size-9 items-center justify-center self-start",
                  "rounded-full bg-tertiary/60 text-tertiary-foreground/60",
                  "transition-all duration-300",
                  "group-hover:bg-primary group-hover:text-primary-foreground",
                )}
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 px-4 py-0">
            <div
              className={cn(
                "relative aspect-video w-full overflow-hidden",
                RADIUS.control,
              )}
            >
              <Image
                src={service.background}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, 0px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-secondary-foreground">
                  {service.title}
                </h3>
              </div>
              <p className="mt-1.5 text-sm leading-6 text-secondary-foreground/70">
                {service.description}
              </p>
              <span
                aria-hidden="true"
                className={cn(
                  "mt-4 inline-flex size-9 items-center justify-center self-start",
                  "rounded-full bg-tertiary/60 text-tertiary-foreground/60",
                  "transition-all duration-300",
                  "group-hover:bg-primary group-hover:text-primary-foreground",
                )}
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
        )}
      </Card>
    </Link>
  );
}

export default function Hero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Scroll-driven active index only on md+.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isDesktop) return;
    const raw = Math.floor(latest * services.length);
    const index = Math.max(0, Math.min(services.length - 1, raw));
    setActiveIndex((prev) => (prev === index ? prev : index));
  });

  /**
   * md+: scroll the page so the given index becomes active.
   * mobile: no-op (there's no carousel to advance).
   */
  const goToIndex = React.useCallback(
    (index: number) => {
      if (!isDesktop) return;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const scrollableDistance = el.offsetHeight - window.innerHeight;
      const targetProgress = (index + 0.5) / services.length;
      const targetY = sectionTop + scrollableDistance * targetProgress;

      window.scrollTo({
        top: targetY,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    },
    [isDesktop, shouldReduceMotion],
  );

  const goToPrevious = React.useCallback(() => {
    goToIndex(Math.max(0, activeIndex - 1));
  }, [activeIndex, goToIndex]);

  const goToNext = React.useCallback(() => {
    goToIndex(Math.min(services.length - 1, activeIndex + 1));
  }, [activeIndex, goToIndex]);

  const activeService = services[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === services.length - 1;

  return (
    <>
      {/* =================================================================== */}
      {/* HERO                                                                */}
      {/* =================================================================== */}
      <section
        ref={sectionRef}
        className="relative isolate md:h-[400svh]"
        aria-label="MoneyFex services"
      >
        <div
          className={cn(
            "relative overflow-hidden bg-background",
            // Mobile: natural height, comfortable padding
            "pb-12 pt-18",
            // md+: sticky full-viewport scroll stage
            "md:sticky md:top-0 md:h-svh md:min-h-0 md:pb-0",
          )}
        >
          {/* ── FULL-BLEED image layer ── */}
          <div className="absolute inset-0">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={false}
                animate={{
                  // On mobile the section is static — keep a single ambient image.
                  opacity: isDesktop
                    ? activeIndex === index
                      ? 1
                      : 0
                    : index === 0
                      ? 1
                      : 0,
                  scale: activeIndex === index || shouldReduceMotion ? 1 : 1.05,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url("${service.background}")` }}
                aria-hidden="true"
              />
            ))}

            {/* Softer on mobile, tuned for legibility; md+ matches original */}
            <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/40 md:via-background md:to-background/5" />
            <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-background/10 md:from-background/70 md:to-background/5" />
          </div>

          {/* ── CONTAINER ── */}
          <div
            className={cn(
              "container relative z-50",
              "py-10",
              "md:flex md:h-full md:min-h-0 md:items-center md:py-20",
            )}
          >
            <div className="grid w-full items-center gap-10 md:grid-cols-2 md:gap-12 md:gap-14">
              {/* LEFT — text (+ carousel on md+) */}
              <div className="flex flex-col">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className={cn(HEROTITLE, "text-balance")}
                >
                  Fast money <span className="text-primary">Transfer.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className={cn(BODY_LEAD, "mt-4 md:mt-6")}
                >
                  Send money instantly and securely — anytime, anywhere.
                </motion.p>

                {/* Carousel + progress bars: md+ ONLY */}
                <div className="mt-10 hidden max-w-lg md:block">
                  <div className="flex items-center justify-between">
                    <span className={EYEBROW}>Services</span>

                    <div className="flex items-center gap-3">
                      

                      {/* <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        <span className="text-primary">
                          {activeService.number}
                        </span>
                        <span className="mx-1.5 text-border">/</span>04
                      </span> */}
                      {/* Prev / Next controls */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={goToPrevious}
                          disabled={isFirst}
                          aria-label="Previous service"
                          className={cn(
                            "inline-flex size-7 items-center justify-center rounded-full",
                            "bg-primary text-primary-foreground",
                            "transition-all duration-200",
                            "hover:bg-primary/90",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                            "disabled:pointer-events-none disabled:opacity-40",
                          )}
                        >
                          <ChevronLeft className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goToNext}
                          disabled={isLast}
                          aria-label="Next service"
                          className={cn(
                            "inline-flex size-7 items-center justify-center rounded-full",
                            "bg-primary text-primary-foreground",
                            "transition-all duration-200",
                            "hover:bg-primary/90",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                            "disabled:pointer-events-none disabled:opacity-40",
                          )}
                        >
                          <ChevronRight className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className="mt-4 grid grid-cols-4 gap-2"
                    role="tablist"
                    aria-label="Select a service"
                  >
                    {services.map((service, index) => (
                      <button
                        key={service.number}
                        type="button"
                        role="tab"
                        aria-selected={activeIndex === index}
                        aria-label={`Go to ${service.title}`}
                        onClick={() => goToIndex(index)}
                        className="group flex h-6 cursor-pointer items-center focus-visible:outline-none"
                      >
                        <span className="h-0.5 w-full overflow-hidden rounded-full bg-border/60 transition-colors group-hover:bg-border">
                          <motion.span
                            className="block h-full rounded-full bg-primary"
                            initial={false}
                            animate={{
                              width: activeIndex >= index ? "100%" : "0%",
                            }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.5,
                              ease: "easeOut",
                            }}
                          />
                        </span>
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.number}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="mt-10"
                    >
                      <ServiceCard service={activeService} layout="row" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* RIGHT — estimate card */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.8,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative mx-auto w-full md:max-w-120 md:mx-0 md:ml-auto"
              >
                <MoneyTransferCard />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* MOBILE-ONLY SERVICES SECTION                                        */}
      {/* =================================================================== */}
      <section
        className="bg-background pt-8 -mt-24 pb-0 md:hidden"
        aria-label="MoneyFex services list"
      >
        <div className="container">
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:hidden">
            {services.map((service, index) => (
              <motion.li
                key={service.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                }}
              >
                <ServiceCard service={service} layout="stacked" />
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}