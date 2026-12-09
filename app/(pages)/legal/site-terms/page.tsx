import type { Metadata } from "next";

import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Website Terms of Use | MoneyFex",
  description: "The terms that govern your use of the MoneyFex website.",
};

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      "These terms apply to your use of the MoneyFex website. By browsing or using the site you agree to them. If you do not agree, please stop using the site.",
      "These terms cover the website only. The terms that govern a money transfer or wallet are set out separately in our Sender Terms and Conditions.",
    ],
  },
  {
    heading: "Who we are",
    paragraphs: [
      "MoneyFex is a trading name of the MoneyFex group. Our registered office is Unit 9, Astra Centre, Edinburgh Way, Harlow, Essex, CM20 2BN, United Kingdom.",
      "You can contact us at customerservice@moneyfex.com or on +44 2081445215.",
    ],
  },
  {
    heading: "Using the site",
    list: [
      "You must be at least 18 years old to use the transactional parts of this site.",
      "You agree to use the site only for lawful purposes and in a way that does not infringe the rights of, or restrict the use and enjoyment of, anyone else.",
      "You must not attempt to gain unauthorised access to any part of the site, the server it is hosted on, or any connected database.",
      "You must not introduce viruses, trojans, worms, logic bombs or any other material that is malicious or technologically harmful.",
    ],
  },
  {
    heading: "Information on the site",
    paragraphs: [
      "We take care to keep the information on this site accurate and up to date, but we do not guarantee that it is complete or current at all times. Exchange rates, fees and service availability shown on the site are indicative until confirmed at the point of a transaction.",
      "Nothing on this site is financial, legal or tax advice. You should take independent advice where appropriate.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "The MoneyFex name, logo, page designs and content on this site are owned by us or licensed to us. You may view, download and print pages for your own personal use. You may not reproduce, republish or redistribute any part of the site for commercial purposes without our written permission.",
    ],
  },
  {
    heading: "Links to other sites",
    paragraphs: [
      "Where we link to third-party websites, those links are provided for convenience only. We do not control those sites and are not responsible for their content, accuracy or privacy practices.",
    ],
  },
  {
    heading: "Our liability",
    paragraphs: [
      "We do not exclude or limit our liability where it would be unlawful to do so, including for death or personal injury caused by our negligence, or for fraud or fraudulent misrepresentation.",
      "Subject to that, we are not liable for any loss of profits, loss of business, loss of anticipated savings or any indirect or consequential loss arising from your use of, or inability to use, this website.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continued use of the site after a change means you accept the updated terms.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of England and Wales. The courts of England and Wales have exclusive jurisdiction over any dispute arising from them.",
    ],
  },
];

export default function SiteTermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Website Terms of Use"
      summary="The rules that apply when you visit and use the MoneyFex website."
      lastUpdated="9 December 2026"
      sections={sections}
      footer={
        <p className="text-sm leading-6 text-muted-foreground">
          Questions about these terms? Email{" "}
          <a
            href="mailto:customerservice@moneyfex.com"
            className="font-semibold text-primary hover:underline"
          >
            customerservice@moneyfex.com
          </a>
          .
        </p>
      }
    />
  );
}
