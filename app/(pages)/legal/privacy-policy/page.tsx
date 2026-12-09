import type { Metadata } from "next";

import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | MoneyFex",
  description:
    "How MoneyFex collects, uses and protects your personal information.",
};

const sections: LegalSection[] = [
  {
    heading: "Who this policy applies to",
    paragraphs: [
      "This policy explains how MoneyFex collects, uses, shares and protects personal information when you use our website, open a wallet, send money, or contact us.",
      "It applies to senders, beneficiaries and anyone who visits our site. It does not cover third-party websites we link to.",
    ],
  },
  {
    heading: "The information we collect",
    list: [
      "Identity information such as your name, date of birth, nationality and a copy of your identity document.",
      "Contact information such as your address, email address and phone number.",
      "Financial information such as bank account details, card details and transaction history.",
      "Information about beneficiaries, including their name, address, bank details and the wallet you register for them.",
      "Technical information such as your IP address, browser type and pages visited on our site.",
    ],
  },
  {
    heading: "Why we use it",
    list: [
      "To create and administer your account and any wallet you register.",
      "To process transfers and international payments and to keep you informed about their status.",
      "To verify your identity and to meet our anti-money laundering and counter-terrorist financing obligations.",
      "To detect and prevent fraud and to keep our systems secure.",
      "To respond to your enquiries and complaints.",
      "To meet legal, regulatory and tax obligations.",
    ],
  },
  {
    heading: "Our lawful bases",
    paragraphs: [
      "Where UK data protection law applies, we rely on the following lawful bases: performance of a contract (to provide the service you have asked for), legal obligation (for identity verification and record keeping), legitimate interests (for fraud prevention and service improvement) and consent (for marketing, where we ask for it).",
    ],
  },
  {
    heading: "Who we share it with",
    list: [
      "Payment partners, banks and payout agents who help us complete your transfer.",
      "Identity verification and fraud prevention providers.",
      "Regulators, law enforcement and tax authorities where the law requires it.",
      "Professional advisers such as auditors and lawyers, under duties of confidentiality.",
    ],
  },
  {
    heading: "International transfers",
    paragraphs: [
      "Because we send money to beneficiaries in other countries, your information may be transferred outside the UK. Where we do this, we put appropriate safeguards in place, such as standard contractual clauses approved by the UK Information Commissioner.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep records for as long as your account is open and for a further period after it closes, as required by money laundering and payment regulations. We do not keep personal information for longer than we need it.",
    ],
  },
  {
    heading: "Your rights",
    list: [
      "You can ask for a copy of the personal information we hold about you.",
      "You can ask us to correct information that is inaccurate.",
      "You can ask us to delete information where we no longer have a lawful reason to keep it.",
      "You can object to processing based on our legitimate interests.",
      "You can ask for your information in a portable format.",
      "Where we rely on consent, you can withdraw it at any time.",
    ],
  },
  {
    heading: "How to complain",
    paragraphs: [
      "If you are unhappy with how we have handled your information, contact us first at customerservice@moneyfex.com. You also have the right to complain to the UK Information Commissioner's Office at ico.org.uk.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      summary="How we collect, use and protect the personal information you give us."
      lastUpdated="9 December 2026"
      sections={sections}
      footer={
        <p className="text-sm leading-6 text-muted-foreground">
          Privacy questions? Email{" "}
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
