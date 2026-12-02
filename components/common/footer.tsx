
import Link from "next/link";
import Image from "next/image";
import {
  Apple,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Play,
  ArrowUpRight,
} from "lucide-react";

const footerGroups = [
  {
    title: "Quick Link",
    links: [
      "About Us",
      "News",
      "Career",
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
                <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:size-11"
                >
                    <Icon className="size-5 sm:size-[22px]" />
                </Link>
                ))}
            </div> */}
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-b border-primary/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.2fr] lg:gap-10 lg:pb-16">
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
                      className="group inline-flex items-center gap-1.5 text-sm text-accent-foreground/70 transition-colors hover:text-primary sm:text-lg font-medium"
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
            <h3 className="mb-5 text-sm font-semibold text-accent-foreground sm:text-lg">
              Get the MoneyFex App
            </h3>

            <div className="flex flex-wrap gap-2">
              <AppStoreLink type="google" />
              <AppStoreLink type="apple" />
            </div>

            <div className="mt-8 flex w-fit items-center gap-3 rounded-lg border border-primary/10 bg-card px-5 py-4">
              <Image src="/images/pci-security.png" alt="PCI" width={100} height={100} className="h-auto" />
              {/* <span className="self-start text-[9px]">®</span> */}
            </div>
            
          </div>
        </div>

        {/* Regulatory information */}
        <div className="space-y-5 pt-8 sm:pt-10">
          <p className="text-sm font-medium text-foreground sm:text-base">
            © MoneyFex Ltd. {new Date().getFullYear()}
          </p>

          <p className="max-w-6xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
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
