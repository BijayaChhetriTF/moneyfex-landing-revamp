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

import {
  CURRENCIES,
  POPULAR_CURRENCIES,
  type Currency,
} from "./currency-data";
import { CountryFlag } from "./CountryFlag";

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
            "inline-flex max-h-10 shrink-0 items-center gap-2",
            "rounded-full bg-accent",
            "font-semibold text-accent-foreground",
            "transition-colors hover:bg-accent/80",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary disabled:opacity-50",
            "p-2"
          )}
        >
          <CountryFlag countryCode={selectedCurrency.flagCode} />

          <span className="text-base sm:text-base">
            {selectedCurrency.code}
          </span>

          <ChevronDown className="size-4 text-accent-foreground " />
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

          <ScrollArea className="h-95">
            <CommandList className="max-h-none overflow-visible px-2 pb-2">
              <CommandEmpty>No currency found.</CommandEmpty>

              {popular.length > 0 && (
                <CommandGroup
                  heading="Popular currencies"
                  className="overflow-visible **:[[cmdk-group-heading]]:sticky **:[[cmdk-group-heading]]:top-0 **:[[cmdk-group-heading]]:z-10 **:[[cmdk-group-heading]]:bg-popover"
                >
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
                <CommandGroup
                  heading="All currencies"
                  className="overflow-visible **:[[cmdk-group-heading]]:sticky **:[[cmdk-group-heading]]:top-0 **:[[cmdk-group-heading]]:z-10 **:[[cmdk-group-heading]]:bg-popover"
                >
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
      value={currency.code}
      onSelect={onSelect}
      className={cn(
        "my-1.5 flex h-12 cursor-pointer items-center gap-3",
        "border border-transparent px-3",
        selected && "border-primary bg-white"
      )}
    >
      <CountryFlag countryCode={currency.flagCode} />

      <span className="font-medium text-foreground">
        {currency.code}
      </span>

      <span className="min-w-0 flex-1 truncate text-muted-foreground">
        {currency.name}
      </span>

      {selected && (
        <Check className="size-6 shrink-0 text-primary" />
      )}
    </CommandItem>
  );
}