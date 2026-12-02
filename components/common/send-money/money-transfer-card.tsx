"use client";

import * as React from "react";

import {
  ArrowDown,
  ArrowUpDown,
  Clock3,
  Landmark,
  Wallet,
  Building2,
  Info,
  ArrowLeftRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { CurrencyAmountInput } from "@/components/common/send-money/currency-amount-input";
import { type Currency } from "@/components/common/send-money/currency-data";

const EXCHANGE_RATE = 189.08;
const TRANSFER_FEE = 2.35;

const RECEIVE_METHODS = [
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

type ReceiveMethod = (typeof RECEIVE_METHODS)[number]["value"];

interface CurrencyTransferCardProps {
  onContinue?: (details: {
    sendCurrency: string;
    receiveCurrency: string;
    sendAmount: string;
    receiveAmount: string;
    receiveMethod: ReceiveMethod;
    fee: number;
    totalToPay: string;
  }) => void;
}

const getAmountFontSize = (amount: string) => {
  const length = amount.length;

  if (length <= 7) return "text-3xl sm:text-4xl";
  if (length <= 10) return "text-2xl sm:text-3xl";
  if (length <= 13) return "text-xl sm:text-2xl";
  if (length <= 16) return "text-lg sm:text-xl";

  return "text-base sm:text-lg";
};

export default function MoneyTransferCard({
  onContinue,
}: CurrencyTransferCardProps) {
  const [sendCurrency, setSendCurrency] = React.useState("GBP");
  const [receiveCurrency, setReceiveCurrency] = React.useState("NPR");
  const [sendAmount, setSendAmount] = React.useState("100.00");

  const [receiveMethod, setReceiveMethod] =
    React.useState<ReceiveMethod>("bank");

  // Show payment summary after amount input receives focus
  const [showPaymentSummary, setShowPaymentSummary] = React.useState(false);

  const selectedMethod = RECEIVE_METHODS.find(
    (method) => method.value === receiveMethod,
  )!;

  const receiveAmount = (Number(sendAmount || 0) * EXCHANGE_RATE).toFixed(2);

  const totalToPay = (Number(sendAmount || 0) + TRANSFER_FEE).toFixed(2);

  const formattedTotal = Number(totalToPay).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleSendCurrency = (currency: Currency) => {
    setSendCurrency(currency.code);
  };

  const handleReceiveCurrency = (currency: Currency) => {
    setReceiveCurrency(currency.code);
  };

  const handleSwap = () => {
    setSendCurrency(receiveCurrency);
    setReceiveCurrency(sendCurrency);
  };

  const handleContinue = () => {
    onContinue?.({
      sendCurrency,
      receiveCurrency,
      sendAmount,
      receiveAmount,
      receiveMethod,
      fee: TRANSFER_FEE,
      totalToPay,
    });
  };

  const handleAmountFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLInputElement) {
      setShowPaymentSummary(true);
    }
  };

  return (
    <Card className="w-full overflow-visible shadow-xs">
      <CardContent className="space-y-5">
        {/* Sender Amount */}
        <div onFocusCapture={handleAmountFocus}>
          <CurrencyAmountInput
            label="You send exactly"
            amount={sendAmount}
            currency={sendCurrency}
            onAmountChange={setSendAmount}
            onCurrencyChange={handleSendCurrency}
          />
        </div>

        {/* Swap Currencies */}
        <div className="relative flex items-center py-1">
          <Separator />

          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap currencies"
            className="absolute left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-background text-primary shadow-sm transition-all hover:rotate-180 hover:border-primary hover:bg-secondary"
          >
            <ArrowUpDown className="size-5" />
          </button>
        </div>

        {/* Recipient Amount */}
        <div onFocusCapture={handleAmountFocus}>
          <CurrencyAmountInput
            label="Recipient gets"
            amount={receiveAmount}
            currency={receiveCurrency}
            onCurrencyChange={handleReceiveCurrency}
            readOnly
          />
        </div>

        {/* Receive Method */}
        <div className="space-y-3">
          <div className="space-y-1 text-left">
            <h3 className="text-base font-bold tracking-tight text-foreground">
              Receive method
            </h3>
          </div>

          <Select
            value={receiveMethod}
            onValueChange={(value) => setReceiveMethod(value as ReceiveMethod)}
          >
            <SelectTrigger className="min-h-16 w-full rounded-xl border-border bg-background px-3 text-left shadow-xs transition-all hover:border-primary/50 hover:bg-accent focus:ring-ring/20">
              <SelectValue placeholder="Select receive method" />
            </SelectTrigger>

            <SelectContent className="rounded-xl p-1">
              {RECEIVE_METHODS.map((method) => {
                const Icon = method.icon;
                const isSelected = receiveMethod === method.value;

                return (
                  <SelectItem
                    key={method.value}
                    value={method.value}
                    className="
                      cursor-pointer rounded-lg py-3 pl-3 pr-8
                      text-foreground
                      focus:bg-accent focus:text-foreground!
                      data-highlighted:text-foreground!
                      data-[state=checked]:bg-accent
                      data-[state=checked]:text-foreground!
                      mb-1.5
                    "
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        <Icon className="size-5" />
                      </div>

                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="text-sm font-semibold text-foreground!">
                          {method.label}
                        </span>

                        {/* <span className="text-xs text-muted-foreground!">
                          {method.description}
                        </span> */}

                        <span className="flex items-center gap-1 text-xs font-medium text-success!">
                          <Clock3 className="size-4 text-success!" />
                          {method.transferTime}
                        </span>
                      </div>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        {/* Payment Summary - Visible After Input Focus */}
        {showPaymentSummary && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="rounded-2xl border border-border bg-muted/50 p-4 sm:p-5">
              {/* Exchange Rate */}
              <div className="flex items-center justify-between gap-3 py-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ArrowLeftRight className="size-4 shrink-0" />
                  Exchange rate
                </div>

                <span className="text-right text-sm font-semibold text-foreground">
                  1 {sendCurrency} = {EXCHANGE_RATE.toLocaleString("en-US")}{" "}
                  {receiveCurrency}
                </span>
              </div>

              {/* Transfer Fee */}
              <div className="flex items-center justify-between gap-3 py-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Info className="size-4 shrink-0" />
                  Transfer fee
                </div>

                <span className="text-sm font-semibold text-foreground">
                  {TRANSFER_FEE.toFixed(2)} {sendCurrency}
                </span>
              </div>

              <Separator className="my-4" />

              {/* Total Payable */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <div className="min-w-0 shrink-0">
                  <p className="text-base font-bold text-foreground">
                    Total to pay
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Including transfer fee
                  </p>
                </div>

                <div className="min-w-0 flex-1 text-right flex justify-end items-baseline gap-2">
                  <p
                    className={`font-extrabold leading-tight tracking-tight text-primary transition-all duration-200 ${getAmountFontSize(
                      formattedTotal,
                    )}`}
                  >
                    {formattedTotal}
                  </p>

                  <p className="text-base font-semibold text-foreground">
                    {sendCurrency}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Continue Button */}
        <Button
          size={"lg"}
          className="w-full"
          disabled={
            !sendAmount ||
            !Number.isFinite(Number(sendAmount)) ||
            Number(sendAmount) <= 0
          }
          onClick={handleContinue}
        >
          Send Money
        </Button>
      </CardContent>
    </Card>
  );
}
