import {
  CircleHelp,
  CreditCard,
  LockKeyhole,
  Send,
  UserCog,
  UserRoundPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import faqData from "@/components/faq/faq-data.json";

const categoryIcons: Record<string, LucideIcon> = {
  General: CircleHelp,
  "My Account": UserRoundPlus,
  "Managing Your Account": UserCog,
  "Sending Money Online": Send,
  "Cancellations and Refunds": CircleHelp,
  "Receiving money": Wallet,
  "Sending Money using MoneyFex KiiPay wallet": Wallet,
  "Paying for goods and services abroad": CreditCard,
  "Standing order payments": CreditCard,
  "Identity verification": LockKeyhole,
  "Security and Privacy with MoneyFex": LockKeyhole,
  "Preventing Fraud": LockKeyhole,
};

const topicDescriptions: Record<string, string> = {
  General:
    "Learn about MoneyFex, transfer times, fees, and the countries we support.",
  "My Account":
    "Get started with your account, registration, and identity documents.",
  "Managing Your Account":
    "Update your personal details, beneficiaries, wallets, and account settings.",
  "Sending Money Online":
    "Learn how to create a transfer, choose a payout method, and check rates.",
  "Cancellations and Refunds":
    "Find out how to cancel a transfer and what to expect from a refund.",
  "Receiving money":
    "Understand cash pickup, wallet credits, and collecting a transfer.",
  "Sending Money using MoneyFex KiiPay wallet":
    "Set up a KiiPay wallet, add funds, and manage beneficiary withdrawals.",
  "Paying for goods and services abroad":
    "Learn how to pay bills, school fees, and other services directly.",
  "Standing order payments":
    "Set up, pause, or cancel recurring payments to your beneficiaries.",
  "Identity verification":
    "Prepare your documents and resolve common verification issues.",
  "Security and Privacy with MoneyFex":
    "Learn how we protect your account, personal information, and money.",
  "Preventing Fraud":
    "Spot suspicious requests and learn what to do if you suspect fraud.",
};

const slugify = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const helpTopics = faqData.groups.map((group) => {
  const title = group.title === "General" ? "Services" : group.title;

  return {
    ...group,
    title,
    slug: slugify(title),
    description:
      topicDescriptions[group.title] ??
      "Browse answers to frequently asked questions about MoneyFex.",
    icon: categoryIcons[group.title] ?? CircleHelp,
  };
});

export type HelpTopic = (typeof helpTopics)[number];

export const helpSearchEntries = helpTopics.flatMap((topic) =>
  topic.questions.map((faq, index) => ({
    question: faq.question,
    topicTitle: topic.title,
    href: `/help/topics/${topic.slug}#question-${index}`,
  })),
);
