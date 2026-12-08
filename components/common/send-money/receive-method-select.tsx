"use client";

import * as React from "react";

import {
  Clock3,
  Landmark,
  Wallet,
  Building2,
  Check,
  ChevronDown,
} from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";

// ─── Data ────────────────────────────────────────────────────────────

export const RECEIVE_METHODS = [
  {
    value: "bank",
    label: "Bank Account",
    description: "Receive directly into a bank account",
    icon: Landmark,
    transferTime: "1–2 business days",
  },
  {
    value: "wallet",
    label: "Mobile Wallet",
    description: "Receive through a mobile wallet",
    icon: Wallet,
    transferTime: "Within minutes",
  },
  {
    value: "kiibank",
    label: "KiiBank",
    description: "Receive instantly into KiiBank",
    icon: Building2,
    transferTime: "Instant",
  },
] as const;

export type ReceiveMethod = (typeof RECEIVE_METHODS)[number]["value"];

// ─── Types ───────────────────────────────────────────────────────────

interface ReceiveMethodSelectProps {
  value: ReceiveMethod;
  onValueChange: (value: ReceiveMethod) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────

export function ReceiveMethodSelect({
  value,
  onValueChange,
  label = "Receive method",
  placeholder = "Select receive method",
  className,
  disabled,
}: ReceiveMethodSelectProps) {
  const [open, setOpen] = React.useState(false);

  const selectedMethod =
    RECEIVE_METHODS.find((m) => m.value === value) ?? RECEIVE_METHODS[0];

  const SelectedIcon = selectedMethod.icon;

  const handleSelect = (next: ReceiveMethod) => {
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
        <PopoverTrigger asChild disabled={disabled}>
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
                {selectedMethod.label}
              </span>
              <span className="hidden shrink-0 items-center gap-1 text-xs font-medium text-success sm:flex">
                <Clock3 className="size-3.5" />
                {selectedMethod.transferTime}
              </span>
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
            {RECEIVE_METHODS.map((method) => {
              const Icon = method.icon;
              const isSelected = value === method.value;

              return (
                <button
                  key={method.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(method.value)}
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
                      {method.label}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-normal text-success">
                      <Clock3 className="size-3 text-" />
                      {method.transferTime}
                    </span>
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
