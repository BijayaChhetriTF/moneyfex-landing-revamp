import type { Metadata } from "next";

import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Anti-Money Laundering | MoneyFex",
  description:
    "MoneyFex's anti-money laundering and counter-terrorist financing policy.",
};

const sections: LegalSection[] = [
  {
    heading: "Our commitment",
    paragraphs: [
      "MoneyFex is committed to preventing money laundering, terrorist financing and other financial crime. We maintain policies, controls and procedures designed to meet our obligations under UK money laundering regulations and the rules of our regulator.",
    ],
  },
  {
    heading: "Customer due diligence",
    paragraphs: [
      "Before we process a transfer, we verify the identity of the sender and, where required, the beneficiary. We may ask for a copy of your identity document, proof of address, or information about the source of your funds.",
      "We may repeat these checks during our relationship with you, including when your transaction patterns change.",
    ],
  },
  {
    heading: "Ongoing monitoring",
    paragraphs: [
      "We monitor transactions for signs of unusual or suspicious activity. This includes checking the size, frequency, destination and pattern of transfers against what we would expect for a customer in your circumstances.",
    ],
  },
  {
    heading: "Reporting suspicions",
    paragraphs: [
      "Where we know or suspect that a person is engaged in money laundering or terrorist financing, we are required to report that suspicion to the National Crime Agency and, in some cases, to our regulator.",
      "We may not be able to tell you that a report has been made or that a transaction has been delayed as a result. This is a legal requirement and not a reflection on you.",
    ],
  },
  {
    heading: "Record keeping",
    paragraphs: [
      "We keep records of customer identification, transactions and the checks we carry out for the periods required by law. These records are kept securely and are only accessible to staff who need them for their role.",
    ],
  },
  {
    heading: "Sanctions and PEPs",
    paragraphs: [
      "We screen customers and beneficiaries against UK, EU, UN and other applicable sanctions lists. We also identify politically exposed persons and apply enhanced due diligence where required.",
    ],
  },
  {
    heading: "Staff training",
    paragraphs: [
      "All relevant staff receive regular training on money laundering and terrorist financing risks, our policies and their reporting obligations.",
    ],
  },
  {
    heading: "What we ask of you",
    list: [
      "Provide accurate and complete information when you register and when we ask for it.",
      "Tell us promptly if your circumstances change.",
      "Do not use the service on behalf of a third party without our written agreement.",
      "Do not split transfers to avoid verification thresholds or monitoring.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "If you have questions about our anti-money laundering policies, contact our compliance team at customerservice@moneyfex.com.",
    ],
  },
];

export default function AMLPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Anti-Money Laundering Policy"
      summary="How MoneyFex prevents money laundering, terrorist financing and other financial crime."
      lastUpdated="9 December 2026"
      sections={sections}
    />
  );
}
