import type { Metadata } from "next";

import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Sender Terms and Conditions | MoneyFex",
  description:
    "The terms and conditions that apply when you send money with MoneyFex.",
};

const sections: LegalSection[] = [
  {
    heading: "These terms",
    paragraphs: [
      "These terms and conditions form the agreement between you, the sender, and MoneyFex when you use our money transfer, wallet and international payment services.",
      "Please read them before you create an account or send money. If you do not agree to them, do not use the service.",
    ],
  },
  {
    heading: "The service we provide",
    paragraphs: [
      "MoneyFex provides money transfer services, including direct bank transfers, cash pickup, mobile money transfer, digital wallet management and international payment for goods and services.",
      "We are not a bank. Funds are handled by our payment partners and payout agents in the destination country.",
    ],
  },
  {
    heading: "Eligibility",
    list: [
      "You must be at least 18 years old and have the legal capacity to enter into this agreement.",
      "You must provide accurate identity information and complete our verification checks before we can process a transfer.",
      "You must not use the service on behalf of anyone else without our written agreement.",
    ],
  },
  {
    heading: "Placing a transfer",
    list: [
      "You are responsible for the accuracy of the beneficiary details you give us.",
      "The exchange rate and fees that apply to your transfer are shown before you confirm it. Once confirmed, they are fixed for that transfer.",
      "We may need to ask you for further information or documents before we can process a transfer, to meet our legal obligations.",
      "We may refuse or delay a transfer where we are required to do so by law, by a regulator or by our payment partners.",
    ],
  },
  {
    heading: "MoneyFex Control Number (MFCN)",
    paragraphs: [
      "Every transfer is given a unique MoneyFex Control Number. You can use it, together with your surname, on our Look up a Transfer page to check the status of a transfer.",
    ],
  },
  {
    heading: "Wallets and standing orders",
    paragraphs: [
      "Where you register a digital wallet for a beneficiary, you control how much is credited to the wallet and how much the beneficiary can withdraw. You can set standing order payments so that funds are available to the beneficiary when needed.",
      "Wallet funds are held for the purpose of the transfer and are not a deposit or savings product.",
    ],
  },
  {
    heading: "Cancellations and refunds",
    list: [
      "You may cancel a transfer before it has been paid out. If we have already incurred costs, we may deduct them from the refund.",
      "Once a transfer has been paid out or credited to a wallet, it cannot normally be reversed.",
      "If a transfer fails because of an error in the details you gave us, we will refund the amount of the transfer minus any costs we cannot recover, once the funds are returned to us.",
    ],
  },
  {
    heading: "Fees and exchange rates",
    paragraphs: [
      "Our fees are shown on the site and in the confirmation screen before you send. We do not charge hidden fees. Third parties such as banks or payout agents may charge their own fees, which are outside our control.",
    ],
  },
  {
    heading: "Your obligations",
    list: [
      "You must not use the service for unlawful purposes, including money laundering, terrorist financing or fraud.",
      "You must keep your account credentials secure and tell us immediately if you think someone else has access to your account.",
      "You must not use the service to send money to a beneficiary you know, or suspect, is involved in unlawful activity.",
    ],
  },
  {
    heading: "Our liability",
    paragraphs: [
      "We do not exclude or limit our liability where it would be unlawful to do so.",
      "Subject to that, our liability for any loss arising from a transfer is limited to the amount of that transfer, unless the loss was caused by our fraud or wilful misconduct.",
      "We are not liable for losses caused by events outside our reasonable control, including delays caused by banks, payout agents, or the beneficiary providing incorrect details.",
    ],
  },
  {
    heading: "Complaints",
    paragraphs: [
      "If you have a complaint, contact us at customerservice@moneyfex.com or on +44 2081445215. We will acknowledge your complaint promptly and aim to resolve it within the timescales required by our regulator.",
    ],
  },
  {
    heading: "Changes and governing law",
    paragraphs: [
      "We may update these terms from time to time. The version in force when you send a transfer applies to that transfer.",
      "These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute.",
    ],
  },
];

export default function SenderTermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Sender Terms and Conditions"
      summary="The agreement between you and MoneyFex when you send money or use a wallet."
      lastUpdated="9 December 2026"
      sections={sections}
      footer={
        <p className="text-sm leading-6 text-muted-foreground">
          Need help with these terms? Email{" "}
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
