import type { Metadata } from "next";

import TrackTransferForm from "@/components/track/track-transfer-form";
import { BODY_LEAD, EYEBROW, HEADING } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Look up a Transfer | MoneyFex",
  description:
    "Find the status of your MoneyFex transfer using your MoneyFex Control Number (MFCN) and surname.",
};

export default function TrackTransferPage() {
  return (
    <section className="bg-linear-to-b from-secondary/40 via-background to-background pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="container">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
           <h1 className={HEADING}>Look up a Transfer</h1>
          <p className={cn(BODY_LEAD, "mx-auto mt-5 max-w-2xl")}>
            Find the status of your transfer by entering the MoneyFex Control
            Number (MFCN) and your surname.
          </p>
        </div>

        <TrackTransferForm />

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-sm leading-6 text-muted-foreground">
            Your MFCN is the reference starting with{" "}
            <span className="font-mono font-semibold text-tertiary">MFCN-</span>{" "}
            that was sent to you by email when you created your transfer. The
            surname must match the one on the transfer exactly.
          </p>
        </div>
      </div>
    </section>
  );
}
