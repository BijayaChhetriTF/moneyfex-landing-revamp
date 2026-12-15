"use client";

import {
  CurrencyAmountInput,
  type CurrencyAmountInputProps,
} from "@/components/common/send-money/amount-input";

type CurrencyConverterAmountInputProps = Omit<
  CurrencyAmountInputProps,
  "fontSizeClass"
>;

export function CurrencyConverterAmountInput(
  props: CurrencyConverterAmountInputProps,
) {
  return (
    <CurrencyAmountInput
      {...props}
      fontSizeClass="text-xl md:text-2xl!"
    />
  );
}
