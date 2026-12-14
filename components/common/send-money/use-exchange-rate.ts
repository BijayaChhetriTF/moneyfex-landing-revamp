"use client";

import * as React from "react";

interface ExchangeRateResponse {
  result?: string;
  time_last_update_utc?: string;
  rates?: Record<string, number>;
}

interface ExchangeRateState {
  pair: string;
  rate: number | null;
  updatedAt: string | null;
  error: string | null;
}

export function useExchangeRate(
  sendCurrency: string,
  receiveCurrency: string,
  enabled = true,
) {
  const pair = `${sendCurrency}/${receiveCurrency}`;
  const [rateState, setRateState] = React.useState<ExchangeRateState>({
    pair: "",
    rate: null,
    updatedAt: null,
    error: null,
  });

  React.useEffect(() => {
    if (!enabled || sendCurrency === receiveCurrency) return;

    const controller = new AbortController();

    fetch(`https://open.er-api.com/v6/latest/${sendCurrency}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to load exchange rates.");
        }

        return (await response.json()) as ExchangeRateResponse;
      })
      .then((data) => {
        const rate = data.rates?.[receiveCurrency];

        if (data.result !== "success" || !rate || !Number.isFinite(rate)) {
          throw new Error("Exchange rate unavailable for this currency pair.");
        }

        setRateState({
          pair,
          rate,
          updatedAt: data.time_last_update_utc ?? null,
          error: null,
        });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setRateState({
          pair,
          rate: null,
          updatedAt: null,
          error: "Exchange rate unavailable. Please try again later.",
        });
      });

    return () => controller.abort();
  }, [enabled, pair, receiveCurrency, sendCurrency]);

  const currentRateState = rateState.pair === pair ? rateState : null;

  return {
    rate:
      enabled && sendCurrency === receiveCurrency
        ? 1
        : (currentRateState?.rate ?? null),
    isLoading:
      enabled && sendCurrency !== receiveCurrency && currentRateState === null,
    error: currentRateState?.error ?? null,
    updatedAt: currentRateState?.updatedAt ?? null,
  };
}
