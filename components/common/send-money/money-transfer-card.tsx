"use client";

import * as React from "react";

import { ArrowUpDown, Info, ArrowLeftRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { CurrencyAmountInput } from "@/components/common/send-money/amount-input";
import { type Currency } from "@/components/common/send-money/currency-data";
import { useExchangeRate } from "@/components/common/send-money/use-exchange-rate";
import {
  ReceiveMethodSelect,
  type ReceiveMethod,
} from "@/components/common/send-money/receive-method-select";

const EXCHANGE_RATE = 189.08;
const TRANSFER_FEE = 2.35;

interface CurrencyTransferCardProps {
  defaultSendCurrency?: string;
  defaultReceiveCurrency?: string;
  liveExchangeRates?: boolean;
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

// const getAmountFontSize = (amount: string) => {
//   const length = amount.length;

//   if (length <= 7) return "text-3xl sm:text-4xl";
//   if (length <= 10) return "text-2xl sm:text-3xl";
//   if (length <= 13) return "text-xl sm:text-2xl";
//   if (length <= 16) return "text-lg sm:text-xl";

//   return "text-base sm:text-lg";
// };

export default function MoneyTransferCard({
  defaultSendCurrency = "GBP",
  defaultReceiveCurrency = "NPR",
  liveExchangeRates = false,
  onContinue,
}: CurrencyTransferCardProps) {
  const [sendCurrency, setSendCurrency] = React.useState(defaultSendCurrency);
  const [receiveCurrency, setReceiveCurrency] = React.useState(
    defaultReceiveCurrency,
  );
  const [sendAmount, setSendAmount] = React.useState("100.00");

  const [receiveMethod, setReceiveMethod] =
    React.useState<ReceiveMethod>("bank");

  const {
    rate: liveRate,
    isLoading: isRateLoading,
    error: rateError,
    updatedAt: rateUpdatedAt,
  } = useExchangeRate(sendCurrency, receiveCurrency, liveExchangeRates);
  const exchangeRate = liveExchangeRates ? liveRate : EXCHANGE_RATE;
  const receiveAmount = exchangeRate
    ? (Number(sendAmount || 0) * exchangeRate).toFixed(2)
    : "";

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

  return (
    <div className="mx-auto w-full overflow-visible rounded-4xl bg-background p-4 shadow-card-lg  md:p-8 lg:max-w-full">
      <div className="space-y-5">
        {/* Sender Amount */}
        <CurrencyAmountInput
          label="You send exactly"
          amount={sendAmount}
          currency={sendCurrency}
          onAmountChange={setSendAmount}
          onCurrencyChange={handleSendCurrency}
        />

        {/* Swap Currencies */}
        <div className="relative flex items-center py-1">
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

        {/* Recipient Amount */}
        <CurrencyAmountInput
          label="Recipient gets"
          amount={receiveAmount}
          currency={receiveCurrency}
          onCurrencyChange={handleReceiveCurrency}
          readOnly
        />

        {/* Receive Method */}
        <ReceiveMethodSelect
          value={receiveMethod}
          onValueChange={setReceiveMethod}
        />

        {/* Payment Summary */}
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="rounded-2xl border border-border bg-muted/50 p-4 sm:p-5">
            {/* Exchange Rate */}
            <div className="flex items-center justify-between gap-3 py-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ArrowLeftRight className="size-4 shrink-0" />
                Exchange rate
              </div>

              <span className="text-right text-sm font-semibold text-foreground">
                {isRateLoading
                  ? "Loading rate..."
                  : exchangeRate
                    ? `1 ${sendCurrency} = ${exchangeRate.toLocaleString(
                        "en-US",
                        { maximumFractionDigits: 6 },
                      )} ${receiveCurrency}`
                    : "Rate unavailable"}
              </span>
            </div>

            {liveExchangeRates && rateUpdatedAt && (
              <p className="pb-2 text-right text-xs text-muted-foreground">
                Rate updated{" "}
                {new Date(rateUpdatedAt).toLocaleString("en-GB", {
                  dateStyle: "medium",
                  timeStyle: "short",
                  timeZone: "UTC",
                })}{" "}
                UTC
              </p>
            )}

            {rateError && (
              <p
                role="alert"
                className="pb-2 text-right text-xs text-destructive"
              >
                {rateError}
              </p>
            )}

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
            <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
              <div className="min-w-0 shrink-0">
                <p className="text-base font-bold text-foreground">
                  Total to pay
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Including transfer fee
                </p>
              </div>

              <div className="flex min-w-0 flex-1 items-baseline justify-end gap-2 text-right">
                {/* <p
                  className={`font-extrabold leading-tight tracking-tight text-primary transition-all duration-200 ${getAmountFontSize(
                    formattedTotal,
                  )}`}
                > */}
                <p
                  className={`font-extrabold leading-tight tracking-tight text-primary transition-all duration-200  )}`}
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

        {/* Continue Button */}
        <Button
          size="lg"
          className="w-full"
          disabled={
            !sendAmount ||
            !Number.isFinite(Number(sendAmount)) ||
            Number(sendAmount) <= 0 ||
            isRateLoading ||
            !exchangeRate
          }
          onClick={handleContinue}
        >
          Send Money
        </Button>
      </div>
    </div>
  );
}
