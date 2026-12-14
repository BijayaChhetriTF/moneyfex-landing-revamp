import CurrencyConverterForm from "@/components/common/currency-converter/currency-converter-form";
import { BODY, BODY_LEAD, EYEBROW, HEADING, RADIUS } from "@/lib/design-tokens";
import { cn } from "cn";

export default function CurrencyConverter() {
  return (
    <>
      <section
        className={cn(
          "relative overflow-hidden bg-linear-to-b from-secondary/40 via-background to-background",
          "pb-20 pt-32 md:pb-28 md:pt-40",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="container relative mx-auto flex max-w-3xl flex-col items-center">
          <div className=" text-center">
            <h1 className={HEADING}>Currency Converter</h1>
            <p className={cn(BODY_LEAD, "mt-6 max-w-2xl")}>
              Check how much your money is worth in another currency. Choose a
              currency pair and amount to see the latest indicative exchange
              rate.
            </p>
          </div>

          <div className={cn("mt-10 w-full max-w-xl", RADIUS.shell, "p-0")}>
            <CurrencyConverterForm />
            <p className={cn(BODY, "mt-4 text-center text-xs")}>
              Indicative exchange rates are updated periodically and may differ
              from the rate available when you make a transfer.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
