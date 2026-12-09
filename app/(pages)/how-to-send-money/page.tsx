import HowItWorksSection from "@/components/landing/sections/how-it-works-sticky";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to send money| MoneyFex",
  description:
    "MoneyFex is a money transfer company specialising in post money transfer management and international payment services.",
};

export default function AboutPage() {
  return <HowItWorksSection />;
}
