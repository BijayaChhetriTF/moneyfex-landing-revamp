"use client";

import {
  CurrencyAmountInput,
  type CurrencyAmountInputProps,
  getAmountFontSize,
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
      fontSizeClass={getAmountFontSize(props.amount)}
    />
  );
}
