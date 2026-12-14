"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpDown, ArrowLeftRight } from "lucide-react";

import { CurrencyAmountInput } from "@/components/common/send-money/currency-amount-input";
import type { Currency } from "@/components/common/send-money/currency-data";
import { useExchangeRate } from "@/components/common/send-money/use-exchange-rate";
import { Button } from "@/components/ui/button";
import { Separator } from "../../ui/separator";

export default function CurrencyConverterForm() {
  const [sendCurrency, setSendCurrency] = React.useState("GBP");
  const [receiveCurrency, setReceiveCurrency] = React.useState("EUR");
  const [sendAmount, setSendAmount] = React.useState("100");

  const { rate, isLoading, error, updatedAt } = useExchangeRate(
    sendCurrency,
    receiveCurrency,
  );
  const receiveAmount = rate ? (Number(sendAmount || 0) * rate).toFixed(2) : "";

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

  return (
    <div className="mx-auto w-full overflow-visible rounded-4xl bg-background p-4 shadow-card-lg md:max-w-2xl md:p-8 lg:max-w-full space-y-8">
      {/* <div className="mx-auto w-full max-w-2xl rounded-3xl bg-background p-5 shadow-card-lg sm:p-8 space-y-8"> */}
      <div className="text-center">
        <div className="bg-secondary rounded-xl p-4">
          <p className="text-lg font-bold text-secondary-foreground sm:text-xl">
            {isLoading
              ? "Loading exchange rate..."
              : rate
                ? `1 ${sendCurrency} = ${rate.toLocaleString("en-GB", {
                    maximumFractionDigits: 4,
                  })} ${receiveCurrency}`
                : "Exchange rate unavailable"}
          </p>
          {updatedAt && (
            <p className="mt-1 text-sm font-semibold text-secondary-foreground/70">
              Updated{" "}
              {new Date(updatedAt).toLocaleString("en-GB", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "UTC",
              })}{" "}
              UTC
            </p>
          )}
        </div>
        {error && (
          <div className="bg-destructive rounded-xl p-4">
            <p
              role="alert"
              className="mt-2 text-sm text-destructive-foreground"
            >
              {error}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <p className="font-semibold text-foreground">Amount</p>
        <div className="rounded-full border-2 border-border px-4 py-4 transition-colors focus-within:border-primary sm:px-5 sm:py-3">
          <CurrencyAmountInput
            label="Amount"
            hideLabel
            amount={sendAmount}
            currency={sendCurrency}
            onAmountChange={setSendAmount}
            onCurrencyChange={handleSendCurrency}
          />
        </div>
      </div>

      {/* Swap Currencies */}
      <div className="relative flex items-center ">
        <Separator />

        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap currencies"
          className="absolute left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-background text-primary transition-all hover:rotate-180 hover:border-primary hover:bg-secondary"
        >
          <ArrowUpDown className="size-5" />
        </button>
      </div>

      <div className="space-y-2">
        <p className="font-semibold text-foreground">Converted to</p>
        <div className="rounded-full border border-border px-4 py-4 transition-colors focus-within:border-primary sm:px-5 sm:py-3">
          <CurrencyAmountInput
            label="Converted to"
            hideLabel
            amount={receiveAmount}
            currency={receiveCurrency}
            onCurrencyChange={handleReceiveCurrency}
            readOnly
          />
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-3xl bg-secondary p-5 text-secondary-foreground">
        <ArrowLeftRight
          className="size-7 shrink-0 text-tertiary"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          Sending {sendCurrency} to {receiveCurrency}? Check your estimated
          converted amount before starting a transfer.
        </p>
      </div>

      <Button asChild size="lg" className="w-full">
        <Link href="/#">Send money</Link>
      </Button>
    </div>
  );
}
