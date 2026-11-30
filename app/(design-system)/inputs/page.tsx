
"use client";

import * as React from "react";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Clock3,
  Landmark,
  Wallet,
  Building2,
  ShieldCheck,
  Zap,
  Info,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { CurrencyAmountInput } from "@/components/common/currency/currency-amount-input";

import {
  CURRENCIES,
  type Currency,
} from "@/components/common/currency/currency-data";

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

export default function CurrencyTransferPage() {
  const [sendCurrency, setSendCurrency] = React.useState("GBP");
  const [receiveCurrency, setReceiveCurrency] = React.useState("NPR");

  const [sendAmount, setSendAmount] = React.useState("100.00");

  const [receiveMethod, setReceiveMethod] =
    React.useState<ReceiveMethod>("bank");

  const selectedMethod = RECEIVE_METHODS.find(
    (method) => method.value === receiveMethod
  )!;

  const receiveAmount = (
    Number(sendAmount || 0) * EXCHANGE_RATE
  ).toFixed(2);

  // Total payable = Send amount + transfer fee
  const totalToPay = (
    Number(sendAmount || 0) + TRANSFER_FEE
  ).toFixed(2);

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
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 sm:py-14">
      <div className="mx-auto w-full max-w-[600px]">

        
        {/* Main transfer card */}
        
        <div className="overflow-visible rounded-[28px] border bg-card shadow-xs">

          <div className="space-y-8 p-5 sm:space-y-10 sm:p-9">

            {/* Sender amount */}
            <CurrencyAmountInput
              label="You send exactly"
              amount={sendAmount}
              currency={sendCurrency}
              onAmountChange={setSendAmount}
              onCurrencyChange={handleSendCurrency}
            />

            

            {/* Swap currencies */}
            <div className="relative flex items-center">
              <Separator />

              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap currencies"
                className="absolute left-1/2 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border bg-white text-[#173900] shadow-sm transition-transform hover:rotate-180"
              >
                <ArrowDown className="size-5" />
              </button>
            </div>

            {/* Recipient amount */}
            <CurrencyAmountInput
              label="Recipient gets"
              amount={receiveAmount}
              currency={receiveCurrency}
              onCurrencyChange={handleReceiveCurrency}
              readOnly
            />

            {/* Receive method */}
            <div className="space-y-3">
              <div>
                <h2 className="text-base font-semibold text-foreground sm:text-lg">
                  Receive method
                </h2>

                {/* <p className="mt-1 text-sm text-muted-foreground">
                  Select how the recipient wants to receive money.
                </p> */}
              </div>

              <Select
                value={receiveMethod}
                onValueChange={(value) =>
                  setReceiveMethod(value as ReceiveMethod)
                }
              >
                <SelectTrigger className="min-h-16 w-full text-left rounded-xl  px-4 ">
                  <SelectValue placeholder="Select receive method" />
                </SelectTrigger>

                <SelectContent className="rounded-xl p-3">
                  {RECEIVE_METHODS.map((method) => {
                    const Icon = method.icon;

                    return (
                      <SelectItem
                        key={method.value}
                        value={method.value}
                        className="py-3 px-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                            <Icon className="size-5" />
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span className="font-medium">
                              {method.label}
                            </span>

                            <span className="text-xs text-muted-foreground">
                              {method.description}
                            </span>
                          </div>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* Payment summary */}
            <div className="rounded-2xl border bg-input/50 p-4 sm:p-5 text-muted-foreground">

            

              {/* Exchange rate */}
              <div className="flex items-center justify-between gap-3 py-2 ">
                <div className="flex items-center gap-2 text-sm ">
                  <ArrowUpDown className="size-4" />
                  Exchange rate
                </div>

                <span className="text-right text-sm font-medium  ">
                  1 {sendCurrency} = {EXCHANGE_RATE.toLocaleString("en-US")} {receiveCurrency}
                </span>
              </div>

              {/* Transfer fee */}
              <div className="flex items-center justify-between gap-3 py-2">
                <div className="flex items-center gap-2 text-sm  ">
                  <Info className="size-4" />
                  Fee
                </div>

                <span className="text-sm font-medium  ">
                  {TRANSFER_FEE.toFixed(2)} {sendCurrency}
                </span>
              </div>

              {/* Transfer time */}
              <div className="flex items-center justify-between gap-3 py-2">
                <div className="flex items-center gap-2 text-sm ">
                  <Clock3 className="size-4" />
                  Transfer time
                </div>

                <span className="text-right text-sm font-medium  ">
                  {selectedMethod.transferTime}
                </span>
              </div>

              <Separator className="my-4" />

              {/* Total to pay */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-base font-semibold text-foreground/80">
                    Total to pay
                  </p>

                  <p className="mt-1 text-xs text-foreground/60">
                    Including transfer fee
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-extrabold tracking-tight text-foreground/80 sm:text-3xl">
                    {Number(totalToPay).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>

                  <p className="text-sm font-medium text-foreground/60">
                    {sendCurrency}
                  </p>
                </div>
              </div>
            </div>

            {/* Security notice */}
            {/* <div className="flex items-start gap-3 rounded-2xl border border-[#e8eee3] p-4">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#173900]" />

              <div>
                <p className="text-sm font-semibold text-[#173900]">
                  Secure international transfer
                </p>

                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Your transfer details and fees are shown clearly
                  before confirmation.
                </p>
              </div>
            </div> */}

            {/* Continue */}
            <Button
              className="h-14 w-full rounded-full bg-[#173900] text-base font-semibold text-white hover:bg-[#244d08]"
              disabled={!sendAmount || Number(sendAmount) <= 0}
              onClick={() => {
                console.log({
                  sendCurrency,
                  receiveCurrency,
                  sendAmount,
                  receiveAmount,
                  receiveMethod,
                  fee: TRANSFER_FEE,
                  transferTime: selectedMethod.transferTime,
                  totalToPay,
                });
              }}
            >
             Send Money
            </Button>

            {/* Footer */}
            {/* <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-[#173900]" />
                Secure transfer
              </span>

              <span className="flex items-center gap-1.5">
                <Zap className="size-4 text-[#173900]" />
                Fast processing
              </span>

              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-[#173900]" />
                Transparent fees
              </span>
            </div> */}

          </div>
        </div>

     
      </div>
    </main>
  );
}
