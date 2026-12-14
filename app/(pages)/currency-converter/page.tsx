import type { Metadata } from "next";

import CurrencyConverter from "@/components/currency-converter/currency-converter";

export const metadata: Metadata = {
  title: "Currency Converter | MoneyFex",
  description:
    "Convert currencies and check indicative exchange rates with the MoneyFex currency converter.",
};

export default function CurrencyConverterPage() {
  return <CurrencyConverter />;
}
