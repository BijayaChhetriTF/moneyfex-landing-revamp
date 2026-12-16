import {
  SERVICE_TYPE,
  type ExchangeRateAndFee,
  type ExchangeRateFeeRange,
  type ExchangeRateRange,
} from "./types";

const AMOUNT_DECIMALS = 2;
const RATE_DECIMALS = 6;
const BASIS_POINT_FACTOR = 10_000;

const FEE_TYPE = { FLAT: 1, PERCENT: 2 } as const;
const BASIS_POINT_OPERATOR = { ADD: 1, SUBTRACT: 2 } as const;

interface Range {
  minimumRange: number;
  maximumRange: number;
  serviceType: number;
}

export interface TransferQuote {
  rate: number;
  receiveAmount: number;
  fee: number;
  totalToPay: number;
}

const round = (value: number, decimals: number) =>
  Number(value.toFixed(decimals));

/**
 * Picks the tier containing `amount` for the service type. A 0–0 tier applies
 * to any amount, and service type 7 is the catch-all when nothing else matches.
 */
function findRange<T extends Range>(
  ranges: T[],
  amount: number,
  serviceType: number,
): T | undefined {
  const forType = (type: number) =>
    ranges.find(
      (r) =>
        r.serviceType === type &&
        amount >= r.minimumRange &&
        amount <= r.maximumRange,
    ) ??
    ranges.find(
      (r) =>
        r.serviceType === type && r.minimumRange === 0 && r.maximumRange === 0,
    );

  return forType(serviceType) ?? forType(SERVICE_TYPE.DEFAULT);
}

function applyBasisPoints(
  value: number,
  range: Pick<
    ExchangeRateRange | ExchangeRateFeeRange,
    "isBpsEnable" | "basisPointOperator" | "basisPointPoints"
  >,
) {
  if (!range.isBpsEnable || !range.basisPointPoints) return value;

  const factor = range.basisPointPoints / BASIS_POINT_FACTOR;

  if (range.basisPointOperator === BASIS_POINT_OPERATOR.ADD) {
    return value * (1 + factor);
  }
  if (range.basisPointOperator === BASIS_POINT_OPERATOR.SUBTRACT) {
    return value * (1 - factor);
  }
  return value;
}

export function calculateTransferQuote(
  config: ExchangeRateAndFee,
  sendAmount: number,
  serviceType: number,
): TransferQuote | null {
  const amount = Number.isFinite(sendAmount) && sendAmount > 0 ? sendAmount : 0;

  const rateRange = findRange(config.exchangeRateResponse, amount, serviceType);
  if (!rateRange) return null;

  const rate = round(
    applyBasisPoints(rateRange.rate, rateRange),
    RATE_DECIMALS,
  );
  if (!rate) return null;

  const rawReceive = amount * rate;
  const receiveAmount =
    serviceType === SERVICE_TYPE.MOBILE_WALLET
      ? Math.floor(rawReceive)
      : round(rawReceive, AMOUNT_DECIMALS);

  const feeRange = findRange(
    config.exchangeRateFeeResponse,
    amount,
    serviceType,
  );
  let fee = 0;

  if (feeRange && amount > 0) {
    const feeValue = applyBasisPoints(feeRange.fee, feeRange);
    fee = round(
      feeRange.feeType === FEE_TYPE.FLAT ? feeValue : (amount * feeValue) / 100,
      AMOUNT_DECIMALS,
    );
  }

  return {
    rate,
    receiveAmount,
    fee,
    totalToPay: round(amount + fee, AMOUNT_DECIMALS),
  };
}
