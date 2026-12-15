"use client";

import * as React from "react";

import { findDefaultCurrency, type Currency } from "./currency-data";
import { useCurrencies } from "./use-currencies";

/**
 * Tracks the selected sending/receiving currencies by id. Until the user
 * picks one, the defaults are resolved from the loaded list by currency code.
 */
export function useCurrencyPair(
  defaultSendCode: string,
  defaultReceiveCode: string,
) {
  const { currencies, isLoading, error } = useCurrencies();
  const [sendId, setSendId] = React.useState<string | null>(null);
  const [receiveId, setReceiveId] = React.useState<string | null>(null);

  const sendCurrency =
    currencies.find((c) => c.id === sendId) ??
    findDefaultCurrency(currencies, defaultSendCode);

  const receiveCurrency =
    currencies.find((c) => c.id === receiveId) ??
    findDefaultCurrency(currencies, defaultReceiveCode, sendCurrency?.id);

  const swap = () => {
    if (!sendCurrency || !receiveCurrency) return;
    setSendId(receiveCurrency.id);
    setReceiveId(sendCurrency.id);
  };

  return {
    currencies,
    isLoading,
    error,
    sendCurrency,
    receiveCurrency,
    setSendCurrency: (currency: Currency) => setSendId(currency.id),
    setReceiveCurrency: (currency: Currency) => setReceiveId(currency.id),
    swap,
  };
}
