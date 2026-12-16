"use client";

import type { TransferServiceMethod } from "@/lib/moneyfex/types";

import { toCurrencyPair, type Currency } from "./currency-data";
import { useMoneyfexPost } from "./use-moneyfex-request";

export function useTransferServiceMethods(
  sendCurrency: Currency | undefined,
  receiveCurrency: Currency | undefined,
) {
  const body =
    sendCurrency && receiveCurrency
      ? JSON.stringify(toCurrencyPair(sendCurrency, receiveCurrency))
      : null;

  const { data, error, isLoading } = useMoneyfexPost<TransferServiceMethod[]>(
    "ConfigurationCommon/TransferServiceMethods",
    body,
    "Receive methods unavailable. Please try again later.",
  );

  return { methods: data ?? [], error, isLoading };
}
