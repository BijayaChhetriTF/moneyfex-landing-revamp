"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BODY_LEAD, HEADING } from "@/lib/design-tokens";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/app-links";
import { cn } from "@/lib/utils";
import HowItWorksSection from "../landing/sections/how-it-works-sticky";
import Testimonials from "../landing/sections/testimonials";
import { AnimatePresence, motion, prefersReducedMotion } from "framer-motion";

type DeviceType = "detecting" | "android" | "ios" | "desktop";

function detectDevice(): Exclude<DeviceType, "detecting"> {
  const userAgent = navigator.userAgent || navigator.vendor || "";
  const iPadOS =
    navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;

  if (/android/i.test(userAgent)) return "android";
  if (/iPad|iPhone|iPod/i.test(userAgent) || iPadOS) return "ios";

  return "desktop";
}

export function AppDownload() {
  const [device, setDevice] = useState<DeviceType>("detecting");

  useEffect(() => {
    const detectedDevice = detectDevice();

    if (detectedDevice === "android") {
      window.location.replace(GOOGLE_PLAY_URL);
    } else if (detectedDevice === "ios") {
      window.location.replace(APP_STORE_URL);
    } else {
      queueMicrotask(() => setDevice("desktop"));
    }
  }, []);

  if (device === "detecting" || device === "android" || device === "ios") {
    const storeName =
      device === "ios"
        ? "App Store"
        : device === "android"
          ? "Google Play"
          : "the right app store";

    return (
      <section
        className="flex min-h-[calc(100svh-5rem)] items-center justify-center bg-linear-to-b from-secondary/40 via-background to-background   pb-16 pt-32"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="mx-auto max-w-md text-center">
          <LoaderCircle
            className="mx-auto size-10 animate-spin text-primary"
            aria-hidden="true"
          />
          <p className="mt-5 text-base font-semibold text-foreground">
            Opening {storeName}...
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            If you are not redirected automatically, use the store link below.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                App Store
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Play
              </a>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="overflow-hidden bg-linear-to-b from-secondary/40 via-background to-background pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="max-w-2xl">
              <h1 className={cn(HEADING, "")}>
                Money transfers,{" "}
                <span className="text-primary block">made simpler.</span>
              </h1>
              <p className={cn(BODY_LEAD, "mt-6 max-w-xl")}>
                Send money, manage transfers, and stay connected with the people
                who matter most, wherever you are.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download MoneyFex on the App Store"
                  className="transition-transform hover:-translate-y-0.5"
                >
                  <Image
                    src="/images/appstore.svg"
                    alt=""
                    width={140}
                    height={42}
                    sizes="140px"
                    className="h-auto w-48"
                  />
                </a>
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get MoneyFex on Google Play"
                  className="transition-transform hover:-translate-y-0.5"
                >
                  <Image
                    src="/images/playstore.svg"
                    alt=""
                    width={140}
                    height={42}
                    sizes="140px"
                    className="h-auto w-48"
                  />
                </a>
              </div>
            </div>

            <div>
              <div className="grid gap-4">
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl  ">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 1.025 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src="/images/download-app.png"
                        alt="Download App"

                        sizes="420px"
                        width={1000}
                        height={1000}
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Testimonials />
      <HowItWorksSection />
    </>
  );
}
