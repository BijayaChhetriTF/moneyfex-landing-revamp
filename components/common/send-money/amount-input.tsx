"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

import { CurrencySelector } from "./currency-selector";

import type { Currency } from "./currency-data";

export interface CurrencyAmountInputProps {
  label: string;
  amount: string;
  /** Selected currency id. */
  currency: string | undefined;
  currencies: Currency[];
  onAmountChange?: (value: string) => void;
  onCurrencyChange: (currency: Currency) => void;
  disabled?: boolean;
  readOnly?: boolean;
  hideLabel?: boolean;
  className?: string;
  fontSizeClass?: string;
}

export function getAmountFontSize(value: string): string {
  const integerPart = value.split(".")[0] || "";

  const digits = integerPart.replace(/^0+(?=\d)/, "").length;

  if (digits <= 3) return "text-4xl sm:text-5xl md:text-5xl!";
  if (digits <= 5) return "text-3xl sm:text-5xl md:text-5xl!";
  if (digits <= 7) return "text-2xl sm:text-3xl md:text-3xl!";

  return "text-xl sm:text-2xl md:text-2xl!";
}

export function formatAmount(value: string): string {
  if (!value) return "";

  const [integerPart, decimalPart] = value.split(".");

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return decimalPart !== undefined
    ? `${formattedInteger}.${decimalPart}`
    : formattedInteger;
}

export function CurrencyAmountInput({
  label,
  amount,
  currency,
  currencies,
  onAmountChange,
  onCurrencyChange,
  disabled = false,
  readOnly = false,
  hideLabel = false,
  className,
  fontSizeClass,
}: CurrencyAmountInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const cursorRef = React.useRef<number | null>(null);

  React.useLayoutEffect(() => {
    if (cursorRef.current === null || !inputRef.current) return;

    inputRef.current.setSelectionRange(cursorRef.current, cursorRef.current);

    cursorRef.current = null;
  }, [amount]);

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!onAmountChange) return;

    const inputValue = event.target.value;
    const cursorPosition = event.target.selectionStart ?? inputValue.length;

    // Allow only numbers and one decimal point.
    const cleaned = inputValue
      .replace(/,/g, "")
      .replace(/[^\d.]/g, "")
      .replace(/(\..*)\./g, "$1");

    const formatted = formatAmount(cleaned);

    const digitsBeforeCursor = inputValue
      .slice(0, cursorPosition)
      .replace(/[^\d.]/g, "").length;

    let newCursor = 0;
    let count = 0;

    while (newCursor < formatted.length && count < digitsBeforeCursor) {
      if (/[\d.]/.test(formatted[newCursor])) {
        count++;
      }

      newCursor++;
    }

    cursorRef.current = newCursor;

    onAmountChange(cleaned);
  };

  return (
    <div className={cn("w-full space-y-2", className)}>
      {!hideLabel && (
        <label
          className="block font-medium text-foreground/80"
          htmlFor="amount-input"
        >
          {label}
        </label>
      )}

      <div className="flex min-w-0 items-center justify-between gap-2 sm:gap-4">
        <div className="flex min-w-0 flex-1 items-center justify-end overflow-hidden">
          <Input
            ref={inputRef}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            value={formatAmount(amount)}
            onChange={handleAmountChange}
            disabled={disabled}
            readOnly={readOnly}
            placeholder="0.00"
            aria-label={`${label} amount`}
            className={cn(
              "h-auto min-w-0 w-full rounded-none border-0 bg-transparent p-0",
              "text-left font-extrabold tracking-[-0.055em]",
              "text-foreground shadow-none",
              "placeholder:text-foreground/30",
              "focus-visible:ring-0 focus-visible:ring-offset-0",
              "disabled:opacity-100",
              fontSizeClass ?? getAmountFontSize(amount),
            )}
            style={{
              lineHeight: 1.15,
              fontVariantNumeric: "tabular-nums",
              transition: "font-size 220ms ease-in-out",
            }}
          />
        </div>
        <CurrencySelector
          value={currency}
          currencies={currencies}
          onChange={onCurrencyChange}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
