"use client";

import * as React from "react";

import { ArrowUpDown, Info, ArrowLeftRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LOGIN_URL } from "@/lib/external-links";

import { calculateTransferQuote } from "@/lib/moneyfex/calculate";
import { SERVICE_TYPE } from "@/lib/moneyfex/types";
import { CurrencyAmountInput } from "@/components/common/send-money/amount-input";
import { useCurrencyPair } from "@/components/common/send-money/use-currency-pair";
import { useExchangeRateAndFee } from "@/components/common/send-money/use-exchange-rate";
import { useTransferServiceMethods } from "@/components/common/send-money/use-transfer-service-methods";
import { ReceiveMethodSelect } from "@/components/common/send-money/receive-method-select";

interface CurrencyTransferCardProps {
  defaultSendCurrency?: string;
  defaultReceiveCurrency?: string;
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
  defaultReceiveCurrency = "NGN",
}: CurrencyTransferCardProps) {
  const {
    currencies,
    error: currenciesError,
    sendCurrency,
    receiveCurrency,
    setSendCurrency,
    setReceiveCurrency,
    swap,
  } = useCurrencyPair(defaultSendCurrency, defaultReceiveCurrency);
  const [sendAmount, setSendAmount] = React.useState("100.00");
  const [selectedMethodId, setSelectedMethodId] = React.useState<number | null>(
    null,
  );

  const {
    methods,
    isLoading: isMethodsLoading,
    error: methodsError,
  } = useTransferServiceMethods(sendCurrency, receiveCurrency);

  const receiveMethod =
    methods.find((m) => m.id === selectedMethodId) ??
    methods.find((m) => m.id === SERVICE_TYPE.BANK_ACCOUNT) ??
    methods[0];
  const serviceType = receiveMethod?.id ?? SERVICE_TYPE.BANK_ACCOUNT;

  const {
    rateConfig,
    isLoading: isRateLoading,
    error: rateError,
  } = useExchangeRateAndFee(sendCurrency, receiveCurrency, serviceType);

  const quote = rateConfig
    ? calculateTransferQuote(rateConfig, Number(sendAmount || 0), serviceType)
    : null;
  const exchangeRate = quote?.rate ?? null;
  const fee = quote?.fee ?? 0;
  const receiveAmount = quote ? quote.receiveAmount.toFixed(2) : "";

  const sendCode = sendCurrency?.code ?? "";
  const receiveCode = receiveCurrency?.code ?? "";

  const formattedTotal = (quote?.totalToPay ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const errorMessage = currenciesError ?? rateError ?? methodsError;

  return (
    <div className="mx-auto w-full overflow-visible rounded-4xl bg-background p-4 shadow-card-lg  md:p-8 lg:max-w-full">
      <div className="space-y-5">
        {/* Sender Amount */}
        <CurrencyAmountInput
          label="You send exactly"
          amount={sendAmount}
          currency={sendCurrency?.id}
          currencies={currencies}
          onAmountChange={setSendAmount}
          onCurrencyChange={setSendCurrency}
        />

        {/* Swap Currencies */}
        <div className="relative flex items-center py-1">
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

        {/* Recipient Amount */}
        <CurrencyAmountInput
          label="Recipient gets"
          amount={receiveAmount}
          currency={receiveCurrency?.id}
          currencies={currencies}
          onCurrencyChange={setReceiveCurrency}
          readOnly
        />

        {/* Receive Method */}
        <ReceiveMethodSelect
          methods={methods}
          value={receiveMethod?.id}
          onValueChange={setSelectedMethodId}
          isLoading={isMethodsLoading}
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
                    ? `1 ${sendCode} = ${exchangeRate.toLocaleString("en-US", {
                        maximumFractionDigits: 6,
                      })} ${receiveCode}`
                    : "Rate unavailable"}
              </span>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="pb-2 text-right text-xs text-destructive"
              >
                {errorMessage}
              </p>
            )}

            {/* Transfer Fee */}
            <div className="flex items-center justify-between gap-3 py-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Info className="size-4 shrink-0" />
                Transfer fee
              </div>

              <span className="text-sm font-semibold text-foreground">
                {fee.toFixed(2)} {sendCode}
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
                  {sendCode}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <Button asChild size="lg" className="w-full">
          <a href={LOGIN_URL}>Send Money</a>
        </Button>
      </div>
    </div>
  );
}
