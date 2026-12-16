import type { MoneyfexCurrency } from "@/lib/moneyfex/types";

export type Currency = MoneyfexCurrency;

export const POPULAR_CURRENCIES = ["GBP", "EUR", "USD", "NGN"];

/**
 * The same currency code can exist for several countries (e.g. XAF), so a
 * code alone is ambiguous. Prefer the country whose ISO code matches the
 * currency prefix (GBP → GB), then any match, then the first other option.
 */
export function findDefaultCurrency(
  currencies: Currency[],
  code: string,
  excludeId?: string,
): Currency | undefined {
  const candidates = currencies.filter((c) => c.id !== excludeId);

  return (
    candidates.find(
      (c) => c.code === code && c.countryCode === code.slice(0, 2),
    ) ??
    candidates.find((c) => c.code === code) ??
    candidates[0]
  );
}

export function toCurrencyPair(send: Currency, receive: Currency) {
  return {
    sendingCountryId: send.countryId,
    sendingCurrencyId: send.id,
    receivingCountryId: receive.countryId,
    receivingCurrencyId: receive.id,
  };
}
