"use client";

import { useState } from "react";

import {
  CurrencyAmountInput,
  type Currency,
} from "@/components/common/currency-amount-input";

export default function CurrencyConverter() {
  const [sendAmount, setSendAmount] = useState("100.00");
  const [sendCurrency, setSendCurrency] = useState("GBP");

  const [receiveAmount, setReceiveAmount] = useState("18908.00");
  const [receiveCurrency, setReceiveCurrency] = useState("NPR");

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 rounded-3xl border bg-white p-5 sm:p-8">

      <CurrencyAmountInput
        label="You send exactly"
        amount={sendAmount}
        currency={sendCurrency}
        onAmountChange={setSendAmount}
        onCurrencyChange={(currency: Currency) =>
          setSendCurrency(currency.code)
        }
      />

      <div className="border-t" />

      <CurrencyAmountInput
        label="Recipient gets"
        amount={receiveAmount}
        currency={receiveCurrency}
        onAmountChange={setReceiveAmount}
        onCurrencyChange={(currency: Currency) =>
          setReceiveCurrency(currency.code)
        }
      />

    </div>
  );
}