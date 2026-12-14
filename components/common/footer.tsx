"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import {
  LinkedInIcon,
  YouTubeIcon,
  InstagramIcon,
  FacebookIcon,
  XIcon,
} from "@/components/social-icons";
import { cn } from "@/lib/utils";
import { EYEBROW } from "@/lib/design-tokens";

const socialLinks = [
  {
    name: "Facebook",
    icon: FacebookIcon,
    url: "https://www.facebook.com/people/KiiBank/61557862498647/",
  },
  {
    name: "Twitter",
    icon: XIcon,
    url: "https://x.com/kiibankofficial",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    url: "https://www.instagram.com/kiibankofficial",
  },
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    url: "https://www.linkedin.com/company/kiibank/",
  },
  {
    name: "YouTube",
    icon: YouTubeIcon,
    url: "https://www.youtube.com/channel/UCgXran8-FCqguW7lqtK9UXw",
  },
];

const footerGroups = [
  {
    title: "Quick Link",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Help", href: "/help" },
      { label: "Login as an Agent", href: "/agent/login" },
      // { label: "Report a Fraud", href: "/report-fraud" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Find Locations", href: "/find-locations" },
      { label: "Track a Transfer", href: "/track" },
      { label: "Daily Rates", href: "/currency-converter" },
      // { label: "How To Send Money", href: "/how-to-send-money" },
      // { label: "Managing Your Account", href: "/managing-your-account" },
      // { label: "Daily Rates", href: "/daily-rates" },
      { label: "MoneyFex App", href: "/moneyfex-app" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Site Terms of Use", href: "/legal/site-terms" },
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms and Conditions", href: "/legal/terms-and-conditions" },
      { label: "AML Policy", href: "/legal/aml" },
      { label: "Cookie Policy", href: "/legal/cookie-policy" },
    ],
  },
];

const APP_BADGES = [
  { src: "/images/appstore.svg", alt: "Download on the App Store", href: "#" },
  { src: "/images/playstore.svg", alt: "Get it on Google Play", href: "#" },
];

function FooterLink({
  href,
  label,
  isActive,
}: {
  href: string;
  label: string;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group inline-flex items-center gap-1 text-sm font-medium transition-colors sm:text-base",
        isActive
          ? "text-primary"
          : "text-accent-foreground/70 hover:text-accent-foreground",
      )}
    >
      {label}
      <ArrowUpRight
        aria-hidden="true"
        className={cn(
          "size-4 transition-all",
          isActive
            ? "opacity-100"
            : "opacity-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100",
        )}
      />
    </Link>
  );
}

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-accent">
      <div className="container py-20">
        <div className="grid grid-cols-2 gap-10 border-b border-border/40 pb-12 sm:grid-cols-3 lg:grid-cols-4">
          {/* Link groups */}
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className={cn(EYEBROW, "mb-5 text-accent-foreground/60")}>
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(`${link.href}/`));

                  return (
                    <li key={link.label}>
                      <FooterLink
                        href={link.href}
                        label={link.label}
                        isActive={isActive}
                      />
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          {/* App downloads + PCI */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h3 className={cn(EYEBROW, "mb-5 text-accent-foreground/60")}>
              Get the App
            </h3>

            <div className="flex flex-wrap gap-3">
              {APP_BADGES.map((badge) => (
                <Link
                  key={badge.alt}
                  href={badge.href}
                  aria-label={badge.alt}
                  className="transition-opacity hover:opacity-80"
                >
                  <Image
                    src={badge.src}
                    alt=""
                    width={140}
                    height={42}
                    sizes="140px"
                    className="h-auto w-35"
                  />
                </Link>
              ))}
            </div>

            <div className="mt-8 inline-flex w-fit items-center gap-3 rounded-2xl border border-border/60 bg-card px-5 py-4">
              <Image
                src="/images/pci-security.png"
                alt="PCI DSS compliant"
                width={140}
                height={40}
                sizes="140px"
                className="h-auto"
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 sm:pt-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-accent-foreground/70">
              © MoneyFex Ltd. {new Date().getFullYear()}
            </p>

            <div className="flex items-center gap-1">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-transform hover:-translate-y-1"
                >
                  <link.icon className="size-5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-6 max-w-5xl text-xs leading-relaxed text-accent-foreground/55 sm:text-sm">
            MoneyFex Ltd. Unit 9, Astra Centre, Edinburgh Way, Harlow, Essex,
            CM20 2BN, United Kingdom | Company Registration Number: 10105082.
            MoneyFex is Authorised and Regulated by the Financial Conduct
            Authority (FCA) under the Payment Service Regulations 2017 for the
            provision of payment service. Registration number: 745989.
          </p>
        </div>
      </div>
    </footer>
  );
}
