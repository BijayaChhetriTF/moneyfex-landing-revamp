"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, ChevronRight } from "lucide-react";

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

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-border bg-white/95 backdrop-blur-xl"
          : "border-transparent   backdrop-blur-md"
      }`}
    >
      <div
        className={`container  flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "h-18" : "h-22"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="MoneyFex Home"
          className="shrink-0 transition-opacity hover:opacity-80"
        >
          <Image
            src="/images/moneyfex.svg"
            alt="MoneyFex Logo"
            width={180}
            height={55}
            priority
            className={`h-auto transition-all duration-300 ease-in-out ${
              isScrolled ? "w-24  lg:w-28" : "w-32 lg:w-36"
            }`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex xl:gap-11"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setActiveLink(item.label)}
              aria-current={activeLink === item.label ? "location" : undefined}
              className={`group relative py-3 text-medium font-semibold transition-colors duration-200  ${
                activeLink === item.label
                  ? "text-tertiary"
                  : "text-tertiary hover:text-primary"
              }`}
            >
              {item.label}

              <span
                className={`absolute bottom-1 left-0 h-0.5 rounded-full bg-primary transition-all duration-300 ${
                  activeLink === item.label
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          {/* Login */}
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="h-11 rounded-full px-5 text-base font-semibold text-tertiary hover:bg-secondary hover:text-tertiary"
          >
            <Link href="/login">Login</Link>
          </Button>

          {/* Sign Up */}
          <Button
            size="lg"
            asChild
            className="h-11 rounded-full bg-tertiary px-6 text-base font-semibold text-tertiary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-tertiary/90 hover:shadow-md"
          >
            <Link href="/signup">Sign Up</Link>
          </Button>

          {/* Download App */}
          <Button
            variant="outline"
            size="lg"
            asChild
            className="group h-11 gap-2 rounded-full border-border bg-background  px-5 text-base font-semibold text-tertiary transition-all duration-200 hover:border-tertiary hover:bg-secondary hover:text-tertiary"
          >
            <Link href="#download">
              Download App
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile / Tablet Navigation */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Open navigation menu"
              className="rounded-xl border-border bg-background  text-tertiary transition-colors hover:border-tertiary hover:bg-secondary lg:hidden"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex w-[85%] max-w-95 flex-col gap-0 border-l border-border bg-background  p-0"
          >
            {/* Mobile Header */}
            <SheetHeader className="border-b border-border px-6 py-6 text-left">
              <SheetTitle>
                <Link
                  href="/"
                  aria-label="MoneyFex Home"
                  className="shrink-0 transition-opacity hover:opacity-80"
                >
                  <Image
                    src="/images/moneyfex.svg"
                    alt="MoneyFex Logo"
                    width={180}
                    height={55}
                    priority
                    className={`h-auto transition-all duration-300 ease-in-out ${
                      isScrolled ? "w-24  lg:w-28" : "w-32 lg:w-36"
                    }`}
                  />
                </Link>
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-7">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1.5"
              >
                {navigation.map((item) => (
                  <SheetClose asChild key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setActiveLink(item.label)}
                      className="group flex min-h-14 items-center justify-between rounded-xl px-4 text-lg font-semibold text-tertiary transition-all duration-200 hover:bg-secondary hover:text-tertiary"
                    >
                      {item.label}

                      <ChevronRight className="size-5 text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:text-tertiary" />
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="my-7 border-t border-border" />

              {/* Account Actions */}
              <p className="mb-4 px-4 text-xs font-bold tracking-widest text-muted-foreground uppercase">
                Your Account
              </p>

              <div className="flex flex-col gap-3">
                <SheetClose asChild>
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="h-12 w-full rounded-full border-border text-base font-semibold text-tertiary hover:bg-secondary hover:text-tertiary"
                  >
                    <Link href="/login">Login</Link>
                  </Button>
                </SheetClose>

                <SheetClose asChild>
                  <Button
                    size="lg"
                    asChild
                    className="h-12 w-full rounded-full bg-tertiary text-base font-semibold text-tertiary-foreground hover:bg-tertiary/90"
                  >
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </SheetClose>

                <SheetClose asChild>
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="h-12 w-full gap-2 rounded-full border-border text-base font-semibold text-tertiary hover:bg-secondary hover:text-tertiary"
                  >
                    <Link href="#download">
                      Download App
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>
                </SheetClose>
              </div>

              {/* Footer */}
              <div className="mt-auto pt-10">
                <div className="rounded-2xl bg-secondary/60 p-5">
                  <p className="text-center text-sm font-medium leading-relaxed text-tertiary">
                    Send money globally with confidence. Simple, secure and
                    convenient transfers with MoneyFex.
                  </p>
                </div>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                  © {new Date().getFullYear()} MoneyFex. All rights reserved.
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
