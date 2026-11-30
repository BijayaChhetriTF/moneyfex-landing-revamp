"use client";

import * as React from "react";

import { Check, ChevronsUpDown, Search } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

import { Input } from "@/components/ui/input";

import {
  CURRENCIES,
  POPULAR_CURRENCIES,
  type Currency,
} from "./currency-data";

interface CurrencyAmountInputProps {
  amount?: string;
  currency?: string;
  onAmountChange?: (amount: string) => void;
  onCurrencyChange?: (currency: Currency) => void;
  currencies?: Currency[];
  placeholder?: string;
  label?: string;
  className?: string;
  disabled?: boolean;
}

function getNumericValue(value: string) {
  return value.replace(/,/g, "");
}

/**
 * Format amount with thousands separators.
 * Example: 1000000 -> 1,000,000
 */
function formatAmount(value: string) {
  if (!value) return "";

  const [integerPart, decimalPart] = value.split(".");

  const formattedInteger = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );

  return decimalPart !== undefined
    ? `${formattedInteger}.${decimalPart}`
    : formattedInteger;
}

/**
 * Dynamic font sizing based on integer digit count.
 */
function getAmountFontSize(value: string): number {
  const numericValue = getNumericValue(value);

  const integerPart = numericValue.split(".")[0] || "";

  const digits = integerPart.replace(/^0+(?=\d)/, "").length;

  if (digits <= 3) return 50;
  if (digits === 4) return 44;
  if (digits === 5) return 36;
  if (digits === 6) return 30;
  if (digits === 7) return 24;

  return 20;
}

export function CurrencyAmountInput({
  amount = "100.00",
  currency = "GBP",
  onAmountChange,
  onCurrencyChange,
  currencies = CURRENCIES,
  placeholder = "0.00",
  label = "You send exactly",
  className,
  disabled = false,
}: CurrencyAmountInputProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const inputRef = React.useRef<HTMLInputElement>(null);
  const caretRef = React.useRef<number | null>(null);

  const selectedCurrency =
    currencies.find((item) => item.code === currency) ?? currencies[0];

  const fontSize = getAmountFontSize(amount);

  /**
   * Keep the caret position stable when adding commas.
   */
  React.useLayoutEffect(() => {
    if (caretRef.current === null || !inputRef.current) return;

    inputRef.current.setSelectionRange(
      caretRef.current,
      caretRef.current
    );

    caretRef.current = null;
  }, [amount]);

  const handleAmountChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const input = event.target;
    const cursorPosition = input.selectionStart ?? input.value.length;

    const previousValue = input.value;

    // Only allow digits and one decimal point.
    const cleaned = previousValue
      .replace(/,/g, "")
      .replace(/[^\d.]/g, "")
      .replace(/(\..*)\./g, "$1");

    const formatted = formatAmount(cleaned);

    // Calculate cursor position after inserting thousands separators.
    const digitsBeforeCursor = previousValue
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

    caretRef.current = newCursor;

    onAmountChange?.(cleaned);
  };

  const handleCurrencyChange = (value: string) => {
    const selected = currencies.find((item) => item.code === value);

    if (selected) {
      onCurrencyChange?.(selected);
    }
  };

  const filteredCurrencies = currencies.filter((item) => {
    const query = search.toLowerCase();

    return (
      item.code.toLowerCase().includes(query) ||
      item.name.toLowerCase().includes(query)
    );
  });

  const popularCurrencies = filteredCurrencies.filter((item) =>
    POPULAR_CURRENCIES.includes(item.code)
  );

  const otherCurrencies = filteredCurrencies.filter(
    (item) => !POPULAR_CURRENCIES.includes(item.code)
  );

  return (
    <div className={cn("w-full space-y-3", className)}>
      {label && (
        <label className="text-base font-medium text-foreground sm:text-lg">
          {label}
        </label>
      )}

      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        {/* Currency selector */}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              disabled={disabled}
              className={cn(
                "flex h-12 shrink-0 items-center gap-2 rounded-full",
                "bg-muted px-3 text-base font-semibold",
                "transition-colors hover:bg-muted/80",
                "sm:h-16 sm:gap-3 sm:px-5 sm:text-xl",
                "disabled:cursor-not-allowed disabled:opacity-50"
              )}
            >
              <span className="text-2xl leading-none sm:text-3xl">
                {selectedCurrency.flag}
              </span>

              <span>{selectedCurrency.code}</span>

              <ChevronsUpDown className="size-4 text-foreground sm:size-5" />
            </button>
          </PopoverTrigger>

          <PopoverContent
            align="start"
            sideOffset={10}
            className="w-[min(90vw,440px)] overflow-hidden rounded-2xl p-0 shadow-xl"
          >
            <Command shouldFilter={false}>
              <div className="p-3">
                <CommandInput
                  placeholder="Type a currency / country"
                  value={search}
                  onValueChange={setSearch}
                  className="h-12 text-base"
                />
              </div>

              <CommandList className="max-h-[380px] overflow-y-auto px-2 pb-2">
                <CommandEmpty>No currency found.</CommandEmpty>

                {popularCurrencies.length > 0 && (
                  <CommandGroup heading="Popular currencies">
                    {popularCurrencies.map((item) => (
                      <CurrencyOption
                        key={item.code}
                        currency={item}
                        selected={selectedCurrency.code === item.code}
                        onSelect={() => {
                          handleCurrencyChange(item.code);
                          setOpen(false);
                          setSearch("");
                        }}
                      />
                    ))}
                  </CommandGroup>
                )}

                {popularCurrencies.length > 0 &&
                  otherCurrencies.length > 0 && <CommandSeparator />}

                {otherCurrencies.length > 0 && (
                  <CommandGroup heading="All currencies">
                    {otherCurrencies.map((item) => (
                      <CurrencyOption
                        key={item.code}
                        currency={item}
                        selected={selectedCurrency.code === item.code}
                        onSelect={() => {
                          handleCurrencyChange(item.code);
                          setOpen(false);
                          setSearch("");
                        }}
                      />
                    ))}
                  </CommandGroup>
                )}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Dynamic amount input */}
        <div className="flex min-w-0 flex-1 items-center justify-end overflow-hidden">
          <Input
            ref={inputRef}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            disabled={disabled}
            value={formatAmount(amount)}
            onChange={handleAmountChange}
            placeholder={placeholder}
            aria-label={`${label} amount`}
            className={cn(
              "h-auto min-w-0 w-full border-0 bg-transparent p-0",
              "text-right font-extrabold tracking-tight text-green-950",
              "shadow-none outline-none ring-0",
              "placeholder:text-muted-foreground/50",
              "focus-visible:ring-0 focus-visible:ring-offset-0",
              "disabled:opacity-50"
            )}
            style={{
              fontSize: `clamp(20px, ${fontSize}px, ${fontSize}px)`,
              lineHeight: 1.15,
              transition: "font-size 220ms ease-in-out",
              fontVariantNumeric: "tabular-nums",
            }}
          />

          <ChevronsUpDown className="ml-2 size-4 shrink-0 text-green-950 sm:size-5" />
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable currency option.
 */
function CurrencyOption({
  currency,
  selected,
  onSelect,
}: {
  currency: Currency;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <CommandItem
      value={currency.code}
      onSelect={onSelect}
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3",
        "aria-selected:bg-muted"
      )}
    >
      <span className="text-2xl leading-none">{currency.flag}</span>

      <span className="font-medium text-foreground">
        {currency.code}
      </span>

      <span className="min-w-0 flex-1 truncate text-muted-foreground">
        {currency.name}
      </span>

      {selected && (
        <Check className="size-5 shrink-0 text-green-950" />
      )}
    </CommandItem>
  );
}