"use client";

import * as React from "react";

import { Check, ChevronDown, Search } from "lucide-react";

import { cn } from "@/lib/utils";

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

import {
  CURRENCIES,
  POPULAR_CURRENCIES,
  type Currency,
} from "./currency-data";

function CountryFlag({
  countryCode,
  className,
}: {
  countryCode: string;
  className?: string;
}) {
  const code = countryCode.toUpperCase();
  const flag = /^[A-Z]{2}$/.test(code)
    ? String.fromCodePoint(
        ...Array.from(code, (letter) => letter.charCodeAt(0) + 127397)
      )
    : "🏳️";

  return (
    <span
      role="img"
      aria-label={`${countryCode} flag`}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full text-xl leading-none",
        className
      )}
    >
      {flag}
    </span>
  );
}

interface CurrencySelectorProps {
  value: string;
  onChange: (currency: Currency) => void;
  currencies?: Currency[];
  disabled?: boolean;
}

export function CurrencySelector({
  value,
  onChange,
  currencies = CURRENCIES,
  disabled = false,
}: CurrencySelectorProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const selectedCurrency =
    currencies.find((item) => item.code === value) ?? currencies[0];

  const filtered = currencies.filter((currency) => {
    const query = search.toLowerCase();

    return (
      currency.code.toLowerCase().includes(query) ||
      currency.name.toLowerCase().includes(query)
    );
  });

  const popular = filtered.filter((currency) =>
    POPULAR_CURRENCIES.includes(currency.code)
  );

  const others = filtered.filter(
    (currency) => !POPULAR_CURRENCIES.includes(currency.code)
  );

  const selectCurrency = (currency: Currency) => {
    onChange(currency);
    setOpen(false);
    setSearch("");
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-label={`Select currency, currently ${selectedCurrency.code}`}
          className={cn(
            "inline-flex h-12 shrink-0 items-center gap-2.5",
            "rounded-full bg-accent px-3.5",
            "font-semibold text-accent-foreground",
            "transition-colors hover:bg-accent/80",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary disabled:opacity-50",
            "sm:h-16 sm:gap-3 sm:px-4"
          )}
        >
          <CountryFlag
            countryCode={selectedCurrency.flagCode}
            className="size-4 sm:size-6"
          />

          <span className="text-base sm:text-lg">
            {selectedCurrency.code}
          </span>

          <ChevronDown className="size-4 sm:size-6 text-accent-foreground " />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={10}
        className="z-50 w-[min(90vw,440px)] border bg-white p-0 "
      >
        <Command shouldFilter={false}>
          <div className="p-3">
             
              <CommandInput
                placeholder="Type a currency / country"
                value={search}
                onValueChange={setSearch}
                className="h-full text-base  "
              />
            
          </div>

          <CommandList className="max-h-95 overflow-y-auto px-2 pb-2">
            <CommandEmpty>No currency found.</CommandEmpty>

            {popular.length > 0 && (
              <CommandGroup heading="Popular currencies">
                {popular.map((currency) => (
                  <CurrencyItem
                    key={currency.code}
                    currency={currency}
                    selected={value === currency.code}
                    onSelect={() => selectCurrency(currency)}
                  />
                ))}
              </CommandGroup>
            )}

            {popular.length > 0 && others.length > 0 && (
              <CommandSeparator className="my-2" />
            )}

            {others.length > 0 && (
              <CommandGroup heading="All currencies">
                {others.map((currency) => (
                  <CurrencyItem
                    key={currency.code}
                    currency={currency}
                    selected={value === currency.code}
                    onSelect={() => selectCurrency(currency)}
                  />
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function CurrencyItem({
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
        "my-1.5 flex h-12 cursor-pointer items-center gap-3",
        "border border-transparent px-3",
        selected && "border-primary bg-white"
      )}
    ><CountryFlag  countryCode={currency.flagCode} className="size-11" />

       

      <span className="font-medium text-foreground">
        {currency.code}
      </span>

      <span className="min-w-0 flex-1 truncate text-muted-foreground">
        {currency.name}
      </span>

      {selected && (
        <Check className="size-5 shrink-0 text-primary" />
      )}
    </CommandItem>
  );
}