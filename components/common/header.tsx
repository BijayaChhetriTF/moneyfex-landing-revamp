"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navigation = [
  { label: "Personal", href: "#personal" },
  { label: "Business", href: "#business" },
  { label: "Help", href: "#help" },
];

const HEADER_CONFIG = {
  height: 72,
  hideAfter: 100,
  hideThreshold: 24,
  revealThreshold: 12,
  animationDuration: 0.3,
};

export default function Header() {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const previousScrollY = useRef(0);
  const accumulatedScroll = useRef(0);
  const scrollDirection = useRef<"up" | "down" | null>(null);
  const headerVisibleRef = useRef(true);
  const isScrolledRef = useRef(false);
  const isMenuOpenRef = useRef(false);
  const frameId = useRef<number | null>(null);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const getScrollPosition = () => {
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      return Math.max(0, Math.min(window.scrollY, maxScrollY));
    };

    previousScrollY.current = getScrollPosition();

    const updateVisibility = (visible: boolean) => {
      if (headerVisibleRef.current === visible) return;

      headerVisibleRef.current = visible;
      setIsHeaderVisible(visible);
    };

    const updateBackground = (scrolled: boolean) => {
      if (isScrolledRef.current === scrolled) return;

      isScrolledRef.current = scrolled;
      setIsScrolled(scrolled);
    };

    const updateScroll = () => {
      frameId.current = null;

      const currentScrollY = getScrollPosition();
      const difference = currentScrollY - previousScrollY.current;

      previousScrollY.current = currentScrollY;

      updateBackground(currentScrollY > 10);

      // Keep the header visible while the mobile menu is open.
      if (isMenuOpenRef.current) {
        updateVisibility(true);
        accumulatedScroll.current = 0;
        scrollDirection.current = null;
        return;
      }

      // Always show the header near the top of the page.
      if (currentScrollY <= HEADER_CONFIG.hideAfter) {
        updateVisibility(true);
        accumulatedScroll.current = 0;
        scrollDirection.current = null;
        return;
      }

      // Ignore insignificant scroll movements.
      if (Math.abs(difference) < 1) return;

      const direction = difference > 0 ? "down" : "up";

      // Reset accumulated movement when direction changes.
      if (scrollDirection.current !== direction) {
        accumulatedScroll.current = 0;
        scrollDirection.current = direction;
      }

      accumulatedScroll.current += Math.abs(difference);

      // Hide on downward scroll.
      if (
        direction === "down" &&
        headerVisibleRef.current &&
        accumulatedScroll.current >= HEADER_CONFIG.hideThreshold
      ) {
        updateVisibility(false);
        accumulatedScroll.current = 0;
      }

      // Reveal on upward scroll.
      if (
        direction === "up" &&
        !headerVisibleRef.current &&
        accumulatedScroll.current >= HEADER_CONFIG.revealThreshold
      ) {
        updateVisibility(true);
        accumulatedScroll.current = 0;
      }
    };

    const handleScroll = () => {
      if (frameId.current !== null) return;

      frameId.current = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId.current !== null) {
        window.cancelAnimationFrame(frameId.current);
        frameId.current = null;
      }
    };
  }, []);

  const handleMenuChange = (open: boolean) => {
    isMenuOpenRef.current = open;
    setIsMenuOpen(open);

    if (open) {
      headerVisibleRef.current = true;
      setIsHeaderVisible(true);
    }

    previousScrollY.current = Math.max(0, window.scrollY);
    accumulatedScroll.current = 0;
    scrollDirection.current = null;
  };

  const shouldShowHeader = isHeaderVisible || isMenuOpen || isFocused;

  return (
    <>
      {/* Maintain consistent document spacing */}
      <div
        aria-hidden="true"
        className="shrink-0"
        style={{ height: HEADER_CONFIG.height }}
      />

      <motion.header
        initial={false}
        animate={{
          y: shouldShowHeader ? "0%" : "-100%",
        }}
        transition={{
          type: "tween",
          duration: shouldReduceMotion ? 0 : HEADER_CONFIG.animationDuration,
          ease: shouldShowHeader ? [0.22, 1, 0.36, 1] : [0.4, 0, 1, 1],
        }}
        onFocusCapture={(event) => {
          if (
            event.target instanceof HTMLElement &&
            event.target.matches(":focus-visible")
          ) {
            setIsFocused(true);
          }
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsFocused(false);
          }
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-50",
          "box-border border-b bg-background",
          "will-change-transform",
          isScrolled ? "border-border" : "border-transparent",
        )}
        style={{
          height: HEADER_CONFIG.height,
        }}
      >
        <div className="container flex h-full items-center justify-between">
          {/* Logo */}
          <Link href="/" aria-label="MoneyFex Home" className="shrink-0">
            <Image
              src="/images/moneyfex_logo.svg"
              alt="MoneyFex Logo"
              width={180}
              height={55}
              priority
              className="h-auto w-28 lg:w-32"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex xl:gap-11"
          >
            {navigation.map((item) => {
              const isActive = activeLink === item.label;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveLink(item.label)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative py-3 text-medium font-semibold",
                    "transition-colors duration-200",
                    isActive
                      ? "text-tertiary"
                      : "text-tertiary hover:text-primary",
                  )}
                >
                  {item.label}

                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-1 left-0 h-0.5",
                      "rounded-full bg-primary",
                      "transition-all duration-300",
                      "motion-reduce:transition-none",
                      isActive ? "w-full" : "w-0 group-hover:w-full",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Account Actions */}
          <div className="hidden items-center gap-2 lg:flex xl:gap-3">
            <Button
              size="sm"
              variant="ghost"
              asChild
              className={cn(
                "text-tertiary",
                "hover:bg-secondary hover:text-tertiary",
              )}
            >
              <Link href="/login">Login</Link>
            </Button>

            <Button size="sm" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          {/* Mobile and Tablet Navigation */}
          <Sheet open={isMenuOpen} onOpenChange={handleMenuChange}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Open navigation menu"
                className={cn("text-tertiary", "lg:hidden")}
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className={cn(
                "flex w-[85%] max-w-95 flex-col gap-0",
                "border-l border-border bg-background p-0",
                "shadow-none",
              )}
            >
              {/* Mobile Header */}
              <SheetHeader className="border-b border-border p-4 text-left">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>

                <SheetClose asChild>
                  <Link
                    href="/"
                    aria-label="MoneyFex Home"
                    className="w-fit shrink-0 transition-opacity hover:opacity-80"
                  >
                    <Image
                      src="/images/moneyfex_logo.svg"
                      alt="MoneyFex Logo"
                      width={180}
                      height={55}
                      className="h-auto w-24"
                    />
                  </Link>
                </SheetClose>
              </SheetHeader>

              {/* Mobile Navigation Content */}
              <div className="flex flex-1 flex-col overflow-y-auto p-4">
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1.5"
                >
                  {navigation.map((item) => {
                    const isActive = activeLink === item.label;

                    return (
                      <SheetClose asChild key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setActiveLink(item.label)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "group flex min-h-12 items-center",
                            "justify-between rounded-xl ",
                            "text-lg font-semibold text-tertiary",
                            "transition-colors duration-200",
                            "hover:bg-secondary",
                            isActive && "bg-secondary",
                          )}
                        >
                          {item.label}

                          <ChevronRight
                            aria-hidden="true"
                            className={cn(
                              "size-5 text-muted-foreground",
                              "transition-transform duration-200",
                              "group-hover:translate-x-1",
                              "motion-reduce:transform-none",
                            )}
                          />
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>

                {/* Mobile Footer */}
                <div className="mt-auto pt-10">
                  <div className="flex flex-col gap-2">
                    <SheetClose asChild>
                      <Button
                        variant="outline"
                        size="lg"
                        asChild
                        className={cn(
                          "h-12 w-full rounded-full border-border",
                          "text-base font-semibold text-tertiary",
                          "hover:bg-secondary hover:text-tertiary",
                        )}
                      >
                        <Link href="/login">Login</Link>
                      </Button>
                    </SheetClose>

                    <SheetClose asChild>
                      <Button size="lg" asChild>
                        <Link href="/signup">Sign Up</Link>
                      </Button>
                    </SheetClose>
                  </div>
                  <p className="mt-6 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} MoneyFex. All rights reserved.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </motion.header>
    </>
  );
}
