"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowUpRight } from "lucide-react";

import MoneyTransferCard from "@/components/common/send-money/money-transfer-card";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

import { cn } from "@/lib/utils";
import { BODY_LEAD, HEROTITLE, RADIUS } from "@/lib/design-tokens";

/* -------------------------------------------------------------------------- */
/* SERVICES                                                                   */
/* -------------------------------------------------------------------------- */

const services = [
  {
    number: "01",
    title: "Bank Account Deposit",
    description:
      "Send money directly to your recipient's bank account. A simple, secure way to support the people who matter.",
    background: "/images/hero/1.png",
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

/* -------------------------------------------------------------------------- */
/* DESKTOP DETECTION                                                          */
/* -------------------------------------------------------------------------- */

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const update = () => setIsDesktop(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

/* -------------------------------------------------------------------------- */
/* SERVICE CARD                                                               */
/* -------------------------------------------------------------------------- */

function ServiceCard({
  service,
  layout = "row",
}: {
  service: (typeof services)[number];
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
                "relative aspect-square w-24 shrink-0 overflow-hidden",
                "sm:w-32",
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
              <h3 className="text-xl font-bold text-secondary-foreground">
                {service.title}
              </h3>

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

/* -------------------------------------------------------------------------- */
/* HERO                                                                        */
/* -------------------------------------------------------------------------- */

export default function Hero() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = React.useState(0);

  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  /* ---------------------------------------------------------------------- */
  /* AUTOPLAY                                                               */
  /* ---------------------------------------------------------------------- */

  const autoplayPlugin = React.useMemo(
    () =>
      Autoplay({
        delay: 9000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    [],
  );

  /* ---------------------------------------------------------------------- */
  /* SYNC CAROUSEL WITH ACTIVE SERVICE                                     */
  /* ---------------------------------------------------------------------- */

  React.useEffect(() => {
    if (!api) return;

    const updateActiveIndex = () => {
      setActiveIndex(api.selectedScrollSnap());
    };

    updateActiveIndex();

    api.on("select", updateActiveIndex);
    api.on("reInit", updateActiveIndex);

    return () => {
      api.off("select", updateActiveIndex);
      api.off("reInit", updateActiveIndex);
    };
  }, [api]);

  /* ---------------------------------------------------------------------- */
  /* CAROUSEL NAVIGATION                                                    */
  /* ---------------------------------------------------------------------- */

  const goToIndex = React.useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api],
  );

  return (
    <>
      {/* ================================================================== */}
      {/* FULL-SCREEN HERO                                                   */}
      {/* ================================================================== */}

      <section className="relative isolate" aria-label="MoneyFex services">
        <div className="relative flex flex-col overflow-hidden bg-background">
          {/* ============================================================ */}
          {/* FULL-BLEED BACKGROUND                                        */}
          {/* ============================================================ */}

          <div className="absolute inset-0">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={false}
                animate={{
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
                style={{
                  backgroundImage: `url("${service.background}")`,
                }}
                aria-hidden="true"
              />
            ))}

            {/* BACKGROUND OVERLAYS */}

            <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/40 md:via-background md:to-background/5" />

            <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-background/10 md:from-background/70 md:to-background/5" />
          </div>

          {/* ============================================================ */}
          {/* CENTERED CONTAINER                                           */}
          {/* ============================================================ */}

          <div
            className={cn(
              "container relative z-50 flex flex-1 items-center",
              "pb-16 pt-32",
            )}
          >
            <div className="grid w-full items-center gap-10 lg:grid-cols-2 md:gap-12 lg:gap-14">
              {/* ====================================================== */}
              {/* LEFT — HERO CONTENT                                    */}
              {/* ====================================================== */}

              <div className="flex flex-col">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.7,
                  }}
                  className={cn(HEROTITLE, "text-balance")}
                >
                  Fast money <span className="text-primary">Transfer.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: 0.15,
                  }}
                  className={cn(BODY_LEAD, "mt-4 md:mt-6")}
                >
                  Send money instantly and securely — anytime, anywhere.
                </motion.p>

                {/* ================================================== */}
                {/* DESKTOP SERVICE CAROUSEL                            */}
                {/* ================================================== */}

                <div className="mt-6 hidden max-w-lg lg:block">
                  <Carousel
                    setApi={setApi}
                    plugins={shouldReduceMotion ? [] : [autoplayPlugin]}
                    opts={{
                      align: "start",
                      loop: false,
                      watchDrag: false,
                    }}
                    className="w-full"
                  >
                    <CarouselContent className="ml-0">
                      {services.map((service) => (
                        <CarouselItem
                          key={service.number}
                          className="basis-full pl-0"
                        >
                          <ServiceCard service={service} layout="row" />
                        </CarouselItem>
                      ))}
                    </CarouselContent>

                    {/* SHADCN NAVIGATION BUTTONS */}
                    <div className="mt-6 flex items-center justify-end gap-2">
                      <CarouselPrevious
                        className={cn(
                          "static size-12 translate-y-0",
                          "rounded-full border border-primary",
                          "bg-primary text-primary-foreground",
                          "transition-colors duration-200",
                          "hover:bg-primary/90 hover:text-primary-foreground",
                          "disabled:pointer-events-none disabled:opacity-40",
                        )}
                      />

                      <CarouselNext
                        className={cn(
                          "static size-12 translate-y-0",
                          "rounded-full border border-primary",
                          "bg-primary text-primary-foreground",
                          "transition-colors duration-200",
                          "hover:bg-primary/90 hover:text-primary-foreground",
                          "disabled:pointer-events-none disabled:opacity-40",
                        )}
                      />
                    </div>
                  </Carousel>
                </div>
              </div>

              {/* ====================================================== */}
              {/* RIGHT — MONEY TRANSFER CARD                            */}
              {/* ====================================================== */}

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.8,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative mx-auto w-full  md:max-w-full"
              >
                <MoneyTransferCard />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* MOBILE-ONLY SERVICES SECTION                                       */}
      {/* ================================================================== */}

      <section
        className="bg-background pt-8 pb-0 md:hidden"
        aria-label="MoneyFex services list"
      >
        <div className="container">
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {services.map((service, index) => (
              <motion.li
                key={service.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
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
