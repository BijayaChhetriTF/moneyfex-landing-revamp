"use client";

import * as React from "react";

import {
  Clock3,
  Landmark,
  Wallet,
  Building2,
  Check,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";
import { SERVICE_TYPE, type TransferServiceMethod } from "@/lib/moneyfex/types";

// ─── Data ────────────────────────────────────────────────────────────

const METHOD_DETAILS: Record<
  number,
  { icon: LucideIcon; transferTime: string }
> = {
  [SERVICE_TYPE.BANK_ACCOUNT]: {
    icon: Landmark,
    transferTime: "1–2 business days",
  },
  [SERVICE_TYPE.MOBILE_WALLET]: {
    icon: Wallet,
    transferTime: "Within minutes",
  },
  [SERVICE_TYPE.KII_BANK]: { icon: Building2, transferTime: "Instant" },
};

const getMethodDetails = (id: number) =>
  METHOD_DETAILS[id] ?? { icon: Landmark, transferTime: "" };

// ─── Types ───────────────────────────────────────────────────────────

interface ReceiveMethodSelectProps {
  methods: TransferServiceMethod[];
  value: number | undefined;
  onValueChange: (value: number) => void;
  isLoading?: boolean;
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────

export function ReceiveMethodSelect({
  methods,
  value,
  onValueChange,
  isLoading = false,
  label = "Receive method",
  placeholder = "Receive methods unavailable",
  className,
  disabled,
}: ReceiveMethodSelectProps) {
  const [open, setOpen] = React.useState(false);

  const selectedMethod = methods.find((m) => m.id === value);
  const selectedDetails = selectedMethod
    ? getMethodDetails(selectedMethod.id)
    : null;
  const SelectedIcon = selectedDetails?.icon ?? Landmark;

  const handleSelect = (next: number) => {
    onValueChange(next);
    setOpen(false);
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <h3 className="text-left text-sm font-semibold tracking-tight text-foreground">
          {label}
        </h3>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild disabled={disabled || !selectedMethod}>
          <button
            type="button"
            className={cn(
              "flex h-12 w-full items-center gap-3 rounded-xl border border-border bg-background px-2 text-left shadow-xs",
              "transition-colors hover:border-primary/50 hover:bg-accent",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              "disabled:cursor-not-allowed disabled:opacity-50",
            )}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <SelectedIcon className="size-4" />
            </span>

            <span className="flex min-w-0 flex-1 items-center gap-2 justify-between">
              <span className="truncate text-sm font-semibold text-foreground">
                {selectedMethod?.name ??
                  (isLoading ? "Loading receive methods..." : placeholder)}
              </span>
              {selectedDetails?.transferTime && (
                <span className="hidden shrink-0 items-center gap-1 text-xs font-medium text-success sm:flex">
                  <Clock3 className="size-3.5" />
                  {selectedDetails.transferTime}
                </span>
              )}
            </span>

            <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </button>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          sideOffset={6}
          className="w-(--radix-popover-trigger-width) rounded-xl border-border p-1 shadow-md"
        >
          <div
            role="listbox"
            aria-label="Receive methods"
            className="flex flex-col"
          >
            {methods.map((method) => {
              const { icon: Icon, transferTime } = getMethodDetails(method.id);
              const isSelected = value === method.id;

              return (
                <button
                  key={method.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(method.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors",
                    "hover:bg-accent focus-visible:bg-accent focus-visible:outline-none",
                    isSelected && "bg-accent/60",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-semibold text-foreground mb-0.5">
                      {method.name}
                    </span>
                    {transferTime && (
                      <span className="flex items-center gap-1 text-xs font-normal text-success">
                        <Clock3 className="size-3" />
                        {transferTime}
                      </span>
                    )}
                  </span>

                  {isSelected && (
                    <Check className="size-4 shrink-0 text-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
