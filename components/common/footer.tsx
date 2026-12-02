import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  LinkedInIcon,
  YouTubeIcon,
  InstagramIcon,
  FacebookIcon,
  XIcon,
} from "@/components/social-icons";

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
  //   {
  //     name: "TikTok",
  //     icon: TikTokIcon,
  //     url: "https://www.tiktok.com/@kiibankofficial",
  //   },
];
const footerGroups = [
  {
    title: "Quick Link",
    links: [
      "About Us",
      // "News",
      // "Career",
      "Contact Us",
      "FAQ",
      "Login as an Agent",
      "Report a Fraud",
    ],
  },
  {
    title: "Tools",
    links: [
      "Find Locations",
      "Track a Transfer",
      "How To Send Money",
      "Managing Your Account",
      "Daily Rates",
      "MoneyFex App",
    ],
  },
  {
    title: "Legal",
    links: [
      "Site Terms of use",
      "Privacy Policy",
      "Terms and Conditions",
      "AML Policy",
      "Cookie Policy",
    ],
  },
];

<<<<<<< HEAD
export default function Footer() {
  return (
    <footer className="bg-accent py-10">
      <div className="container divide-y">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 pb-12 gap-10">
          {/* Brand and social links */}
          {/* <div className="flex flex-col">
            <Link href="/" aria-label="MoneyFex home">
              <Image
                src="/images/moneyfex_logo.svg"
                alt="MoneyFex"
                width={190}
                height={48}
                className="h-auto w-36"
              />
            </Link>

            <div className="mt-6 flex items-center gap-2">
              <Facebook className="size-5" />
              {socialLinks.map((link) => (
=======
// const socials = [
//   { label: "Facebook", icon: Facebook, href: "#" },
//   { label: "LinkedIn", icon: Linkedin, href: "#" },
//   { label: "Instagram", icon: Instagram, href: "#" },
//   { label: "YouTube", icon: Youtube, href: "#" },
// ];

export default function Footer() {
  return (
    <footer className="bg-accent text-primary">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16">
        {/* Top divider */}

        {/* Brand and social links */}
        <div className="flex flex-col justify-between gap-8 py-10 sm:flex-row sm:items-center sm:py-14">
          <Link href="/" aria-label="MoneyFex home">
            <Image
              src="/images/moneyfex_logo.svg"
              alt="MoneyFex"
              width={190}
              height={48}
              className="h-auto w-36 sm:w-44"
            />
          </Link>

          {/* <div className="flex items-center gap-3 sm:gap-5">
                {socials.map(({ label, icon: Icon, href }) => (
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)
                <Link
                  key={link.name}
                  href={link.url}
                  className="inline-flex size-9 items-center justify-center rounded-full bg-tertiary transition hover:bg-tertiary/10"
                  aria-label={link.name}
                  target="_blank"
                >
                  <Image
                    src={link.icon}
                    alt={link.name}
                    width={16}
                    height={16}
                  />
                </Link>
              ))}
            </div>

           
          </div> */}

          {footerGroups.map((group) => (
            <div key={group.title}>
              {/* <h3 className="mb-5 text-sm font-semibold text-accent-foreground sm:text-lg">
                {group.title}
              </h3> */}

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="group inline-flex items-center gap-1 text-sm text-accent-foreground/70 transition-colors hover:text-accent-foreground sm:text-lg font-medium"
                    >
                      {link}
                      <ArrowUpRight className="size-4 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* App downloads and PCI */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold text-accent-foreground sm:text-lg">
              Follow us on
            </h3>
            <div className="mt-2 mb-4 flex items-center gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.url}
                  className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:-translate-y-1 transition-transform"
                  aria-label={link.name}
                  target="_blank"
                >
                  <link.icon className="size-7" />
                </Link>
              ))}
            </div>
            {/* <h3 className="mb-5 text-sm font-semibold text-accent-foreground sm:text-lg">
              Get the MoneyFex App
            </h3> */}

            <div className="flex flex-wrap gap-4">
              <Link href="#">
                <Image
                  src="/images/appstore.svg"
                  alt="App Store"
                  width={140}
                  height={100}
                  className="h-auto"
                />
              </Link>

              <Link href="#">
                <Image
                  src="/images/playstore.svg"
                  alt="App Store"
                  width={140}
                  height={100}
                  className="h-auto"
                />
              </Link>
            </div>

<<<<<<< HEAD
            <div className="mt-4 flex w-fit items-center gap-3 rounded-lg border border-primary/10 bg-card px-5 py-4">
              <Image
                src="/images/pci-security.png"
                alt="PCI"
                width={140}
                height={100}
                className="h-auto"
              />
=======
            <div className="mt-8 flex w-fit items-center gap-3 rounded-lg border border-primary/10 bg-card px-5 py-4">
              <Image
                src="/images/pci-security.png"
                alt="PCI"
                width={100}
                height={100}
                className="h-auto"
              />
              {/* <span className="self-start text-[9px]">®</span> */}
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-8 sm:pt-10">
          <p className="text-sm font-medium text-foreground">
            &copy; MoneyFex Ltd. {new Date().getFullYear()}
          </p>

          <p className="text-xs text-muted-foreground sm:text-sm">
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
