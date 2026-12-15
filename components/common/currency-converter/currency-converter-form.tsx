"use client";

import * as React from "react";
import { ArrowUpDown, ArrowLeftRight } from "lucide-react";

import { CurrencyAmountInput } from "@/components/common/send-money/currency-amount-input";
import { useCurrencyPair } from "@/components/common/send-money/use-currency-pair";
import { useExchangeRateAndFee } from "@/components/common/send-money/use-exchange-rate";
import { Button } from "@/components/ui/button";
import { LOGIN_URL } from "@/lib/external-links";
import { calculateTransferQuote } from "@/lib/moneyfex/calculate";
import { SERVICE_TYPE } from "@/lib/moneyfex/types";
import { Separator } from "../../ui/separator";

const SERVICE_TYPE_FOR_RATES = SERVICE_TYPE.BANK_ACCOUNT;

export default function CurrencyConverterForm() {
  const {
    currencies,
    error: currenciesError,
    sendCurrency,
    receiveCurrency,
    setSendCurrency,
    setReceiveCurrency,
    swap,
  } = useCurrencyPair("GBP", "EUR");
  const [sendAmount, setSendAmount] = React.useState("100");

  const {
    rateConfig,
    isLoading,
    error: rateError,
  } = useExchangeRateAndFee(
    sendCurrency,
    receiveCurrency,
    SERVICE_TYPE_FOR_RATES,
  );

  const quote = rateConfig
    ? calculateTransferQuote(
        rateConfig,
        Number(sendAmount || 0),
        SERVICE_TYPE_FOR_RATES,
      )
    : null;
  const rate = quote?.rate ?? null;
  const receiveAmount = quote ? quote.receiveAmount.toFixed(2) : "";
  const error = currenciesError ?? rateError;

  const sendCode = sendCurrency?.code ?? "";
  const receiveCode = receiveCurrency?.code ?? "";

  return (
    <div className="mx-auto w-full overflow-visible rounded-4xl bg-background p-4 shadow-card-lg md:max-w-2xl md:p-8 lg:max-w-full space-y-8">
      {/* <div className="mx-auto w-full max-w-2xl rounded-3xl bg-background p-5 shadow-card-lg sm:p-8 space-y-8"> */}
      <div className="text-center">
        <div className="bg-secondary rounded-xl p-4">
          <p className="text-lg font-bold text-secondary-foreground sm:text-xl">
            {isLoading
              ? "Loading exchange rate..."
              : rate
                ? `1 ${sendCode} = ${rate.toLocaleString("en-GB", {
                    maximumFractionDigits: 6,
                  })} ${receiveCode}`
                : "Exchange rate unavailable"}
          </p>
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
            currency={sendCurrency?.id}
            currencies={currencies}
            onAmountChange={setSendAmount}
            onCurrencyChange={setSendCurrency}
          />
        </div>
      </div>

      {/* Swap Currencies */}
      <div className="relative flex items-center ">
        <Separator />

        <button
          type="button"
          onClick={swap}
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
            currency={receiveCurrency?.id}
            currencies={currencies}
            onCurrencyChange={setReceiveCurrency}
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
          Sending {sendCode} to {receiveCode}? Check your estimated
          converted amount before starting a transfer.
        </p>
      </div>

      <Button asChild size="lg" className="w-full">
        <a href={LOGIN_URL}>Send money</a>
      </Button>
    </div>
  );
}
