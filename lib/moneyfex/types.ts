export interface MoneyfexResponse<T> {
  status: number;
  message: string;
  data: T;
}

export interface MoneyfexCurrency {
  id: string;
  code: string;
  symbol: string;
  name: string;
  countryId: string;
  countryCode: string;
  mobileCode: string;
  countryName: string;
}

export interface TransferServiceMethod {
  id: number;
  name: string;
}

export interface CurrencyPairPayload {
  sendingCountryId: string;
  sendingCurrencyId: string;
  receivingCountryId: string;
  receivingCurrencyId: string;
}

export interface ExchangeRateAndFeePayload extends CurrencyPairPayload {
  serviceType: number;
}

export interface ExchangeRateRange {
  minimumRange: number;
  maximumRange: number;
  rate: number;
  isBpsEnable: boolean;
  basisPointPoints: number | null;
  basisPointOperator: number | null;
  serviceType: number;
}

export interface ExchangeRateFeeRange {
  minimumRange: number;
  maximumRange: number;
  fee: number;
  feeType: number;
  isBpsEnable?: boolean;
  basisPointPoints?: number | null;
  basisPointOperator?: number | null;
  serviceType: number;
}

export interface ExchangeRateAndFee {
  exchangeRateResponse: ExchangeRateRange[];
  exchangeRateFeeResponse: ExchangeRateFeeRange[];
}

export const SERVICE_TYPE = {
  KII_BANK: 1,
  MOBILE_WALLET: 2,
  BANK_ACCOUNT: 3,
  DEFAULT: 7,
} as const;
