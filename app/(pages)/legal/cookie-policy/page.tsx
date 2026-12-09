import type { Metadata } from "next";

import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Cookie Policy | MoneyFex",
  description:
    "How MoneyFex uses cookies and similar technologies on its website.",
};

const sections: LegalSection[] = [
  {
    heading: "What cookies are",
    paragraphs: [
      "Cookies are small text files that are placed on your device when you visit a website. They help the site remember your actions and preferences over time, and help us understand how the site is used.",
    ],
  },
  {
    heading: "Cookies we use",
    list: [
      "Strictly necessary cookies. These are needed for the site to work, for example to keep you signed in and to remember your security settings. They cannot be switched off.",
      "Performance and analytics cookies. These help us understand how visitors use the site so we can improve it. They collect information in a way that does not directly identify you.",
      "Functionality cookies. These remember choices you make, such as your language or region, to give you a better experience.",
      "Marketing cookies. Where we use these, they help us measure the effectiveness of our campaigns. We only set them with your consent.",
    ],
  },
  {
    heading: "Third-party cookies",
    paragraphs: [
      "Some cookies are set by third parties whose services we use, such as analytics providers and payment partners. These third parties have their own privacy and cookie policies, which we recommend you read.",
    ],
  },
  {
    heading: "Managing cookies",
    paragraphs: [
      "You can control and delete cookies through your browser settings. The Help section of most browsers explains how to do this. If you disable strictly necessary cookies, parts of the site may not work.",
      "Where we rely on consent for non-essential cookies, you can change or withdraw your consent at any time using the cookie banner or settings on the site.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time to reflect changes in the cookies we use or in the law. The date at the top of this page shows when it was last changed.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "If you have questions about our use of cookies, contact us at customerservice@moneyfex.com.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      summary="How we use cookies and similar technologies, and how you can control them."
      lastUpdated="9 December 2026"
      sections={sections}
    />
  );
}
