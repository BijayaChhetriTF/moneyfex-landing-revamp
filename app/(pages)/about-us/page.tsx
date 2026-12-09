import { AboutUsSection } from "@/components/about/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | MoneyFex",
  description:
    "MoneyFex is a money transfer company specialising in post money transfer management and international payment services.",
};

export default function AboutPage() {
  return <AboutUsSection />;
}
