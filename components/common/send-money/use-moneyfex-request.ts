"use client";

import * as React from "react";

import { moneyfexRequest } from "@/lib/moneyfex/client";

interface RequestState<T> {
  body: string;
  data: T | null;
  error: string | null;
}

/**
 * POSTs `body` (already serialised) to a MoneyFex endpoint and refetches
 * only when the serialised body changes. Pass `null` to skip the request.
 */
export function useMoneyfexPost<T>(
  path: string,
  body: string | null,
  errorMessage: string,
) {
  const [state, setState] = React.useState<RequestState<T>>({
    body: "",
    data: null,
    error: null,
  });

  React.useEffect(() => {
    if (body === null) return;

    const controller = new AbortController();

    moneyfexRequest<T>(path, {
      method: "POST",
      body,
      signal: controller.signal,
    })
      .then((data) => setState({ body, data, error: null }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setState({ body, data: null, error: errorMessage });
      });

    return () => controller.abort();
  }, [path, body, errorMessage]);

  const current = body !== null && state.body === body ? state : null;

  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    isLoading: body !== null && current === null,
  };
}
