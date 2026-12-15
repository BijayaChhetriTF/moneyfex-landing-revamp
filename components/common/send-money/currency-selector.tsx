"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";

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
import { ScrollArea } from "@/components/ui/scroll-area";

import { POPULAR_CURRENCIES, type Currency } from "./currency-data";
import { CountryFlag } from "./CountryFlag";

interface CurrencySelectorProps {
  /** Selected currency id. */
  value: string | undefined;
  onChange: (currency: Currency) => void;
  currencies: Currency[];
  disabled?: boolean;
}

/* Shared sticky-heading override for both CommandGroups. */
const STICKY_GROUP_HEADING = cn(
  "overflow-visible",
  "**:[[cmdk-group-heading]]:sticky",
  "**:[[cmdk-group-heading]]:top-0",
  "**:[[cmdk-group-heading]]:z-10",
  "**:[[cmdk-group-heading]]:bg-popover",
  "**:[[cmdk-group-heading]]:px-3",
  "**:[[cmdk-group-heading]]:py-2",
  "**:[[cmdk-group-heading]]:text-xs",
  "**:[[cmdk-group-heading]]:font-semibold",
  "**:[[cmdk-group-heading]]:uppercase",
  "**:[[cmdk-group-heading]]:tracking-[0.18em]",
  "**:[[cmdk-group-heading]]:text-muted-foreground",
);

export function CurrencySelector({
  value,
  onChange,
  currencies,
  disabled = false,
}: CurrencySelectorProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const selectedCurrency = currencies.find((item) => item.id === value);

  const filtered = currencies.filter((currency) => {
    const query = search.toLowerCase();
    return (
      currency.code.toLowerCase().includes(query) ||
      currency.name.toLowerCase().includes(query) ||
      currency.countryName.toLowerCase().includes(query)
    );
  });

  const popular = filtered.filter((currency) =>
    POPULAR_CURRENCIES.includes(currency.code),
  );
  const others = filtered.filter(
    (currency) => !POPULAR_CURRENCIES.includes(currency.code),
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
          disabled={disabled || !selectedCurrency}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={
            selectedCurrency
              ? `Select currency, currently ${selectedCurrency.code} (${selectedCurrency.countryName})`
              : "Select currency"
          }
          className={cn(
            "inline-flex h-10 shrink-0 items-center gap-2",
            "rounded-full bg-accent px-3",
            "text-base font-semibold text-accent-foreground",
            "transition-colors hover:bg-secondary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            "disabled:cursor-not-allowed disabled:opacity-50",
          )}
        >
          {selectedCurrency ? (
            <>
              <CountryFlag
                countryCode={selectedCurrency.countryCode}
                aria-hidden="true"
              />
              <span>{selectedCurrency.code}</span>
            </>
          ) : (
            <span className="h-6 w-14 animate-pulse rounded-full bg-secondary" />
          )}
          <ChevronDown
            className="size-4 text-accent-foreground"
            aria-hidden="true"
          />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={10}
        className="z-50 w-[min(90vw,440px)] overflow-hidden p-0"
      >
        <Command shouldFilter={false}>
          <div className="border-b border-border/60 p-3">
            <CommandInput
              placeholder="Type a currency or country"
              value={search}
              onValueChange={setSearch}
              className="h-9 text-base"
            />
          </div>

          <ScrollArea className="h-96">
            <CommandList className="max-h-none overflow-visible p-2">
              <CommandEmpty>No currency found.</CommandEmpty>

              {popular.length > 0 && (
                <CommandGroup
                  heading="Popular currencies"
                  className={STICKY_GROUP_HEADING}
                >
                  {popular.map((currency) => (
                    <CurrencyItem
                      key={currency.id}
                      currency={currency}
                      selected={value === currency.id}
                      onSelect={() => selectCurrency(currency)}
                    />
                  ))}
                </CommandGroup>
              )}

              {popular.length > 0 && others.length > 0 && (
                <CommandSeparator className="my-1" />
              )}

              {others.length > 0 && (
                <CommandGroup
                  heading="All currencies"
                  className={STICKY_GROUP_HEADING}
                >
                  {others.map((currency) => (
                    <CurrencyItem
                      key={currency.id}
                      currency={currency}
                      selected={value === currency.id}
                      onSelect={() => selectCurrency(currency)}
                    />
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </ScrollArea>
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
      /* shouldFilter={false} — `value` only tracks cmdk selection state */
      value={currency.id}
      onSelect={onSelect}
      aria-selected={selected}
      className={cn(
        "my-0.5 flex h-12 cursor-pointer items-center gap-3 rounded-lg",
        "border border-transparent px-3",
        "aria-selected:border-primary/30 aria-selected:bg-secondary",
      )}
    >
      <CountryFlag countryCode={currency.countryCode} aria-hidden="true" />

      <span className="font-semibold text-foreground">{currency.code}</span>

      <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
        {currency.countryName} · {currency.name}
      </span>

      {selected && (
        <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
      )}
    </CommandItem>
  );
}
