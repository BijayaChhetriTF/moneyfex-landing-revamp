"use client";

import * as React from "react";

import { moneyfexRequest } from "@/lib/moneyfex/client";

import type { Currency } from "./currency-data";

let currenciesRequest: Promise<Currency[]> | null = null;

function loadCurrencies() {
  currenciesRequest ??= moneyfexRequest<Currency[]>(
    "ConfigurationCommon/Currencies",
  ).catch((error: unknown) => {
    currenciesRequest = null;
    throw error;
  });

  return currenciesRequest;
}

export function useCurrencies() {
  const [state, setState] = React.useState<{
    currencies: Currency[];
    isLoading: boolean;
    error: string | null;
  }>({ currencies: [], isLoading: true, error: null });

  React.useEffect(() => {
    let active = true;

    loadCurrencies()
      .then((currencies) => {
        if (active) setState({ currencies, isLoading: false, error: null });
      })
      .catch(() => {
        if (active) {
          setState({
            currencies: [],
            isLoading: false,
            error: "Currencies are unavailable. Please try again later.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
