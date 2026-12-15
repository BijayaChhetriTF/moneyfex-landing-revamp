"use client";

import type { ExchangeRateAndFee } from "@/lib/moneyfex/types";

import { toCurrencyPair, type Currency } from "./currency-data";
import { useMoneyfexPost } from "./use-moneyfex-request";

/**
 * Fetches the rate and fee tiers for a currency pair and service type.
 * Amount changes never refetch — callers compute quotes locally from the tiers.
 */
export function useExchangeRateAndFee(
  sendCurrency: Currency | undefined,
  receiveCurrency: Currency | undefined,
  serviceType: number,
) {
  const body =
    sendCurrency && receiveCurrency
      ? JSON.stringify({
          ...toCurrencyPair(sendCurrency, receiveCurrency),
          serviceType,
        })
      : null;

  const { data, error, isLoading } = useMoneyfexPost<ExchangeRateAndFee>(
    "StaffTransfer/Web/ExchangeRateAndFee",
    body,
    "Exchange rate unavailable. Please try again later.",
  );

  return { rateConfig: data, error, isLoading };
}
