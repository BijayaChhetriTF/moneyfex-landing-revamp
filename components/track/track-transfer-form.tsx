"use client";

import { useId, useState } from "react";
import { Loader2, Search, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BODY, CARD_TITLE, RADIUS } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

type TransferStatus = {
  mfcn: string;
  surname: string;
  status: "paid" | "processing" | "pending" | "cancelled" | "on_hold";
  amount?: string;
  currency?: string;
  beneficiary?: string;
  createdAt?: string;
  updatedAt?: string;
};

const STATUS_LABELS: Record<TransferStatus["status"], string> = {
  paid: "Paid out",
  processing: "Processing",
  pending: "Pending",
  cancelled: "Cancelled",
  on_hold: "On hold",
};

export default function TrackTransferForm() {
  const mfcnId = useId();
  const surnameId = useId();

  const [mfcn, setMfcn] = useState("");
  const [surname, setSurname] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TransferStatus | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setResult(null);

    const cleanMfcn = mfcn.trim().toUpperCase();
    const cleanSurname = surname.trim();

    if (!/^MFCN-[A-Z0-9]{6,}$/.test(cleanMfcn)) {
      setError(
        "That does not look like a MoneyFex Control Number. It should start with MFCN- followed by at least 6 letters or digits.",
      );
      return;
    }

    if (cleanSurname.length < 2) {
      setError("Please enter the surname on the transfer.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mfcn: cleanMfcn, surname: cleanSurname }),
      });

      if (response.status === 404) {
        setError(
          "We could not find a transfer with those details. Check the MFCN and the surname spelling on your confirmation email.",
        );
        return;
      }

      if (!response.ok) {
        setError(
          "Something went wrong on our side. Please try again in a moment, or contact customer service if the problem continues.",
        );
        return;
      }

      const data = (await response.json()) as TransferStatus;
      setResult(data);
    } catch {
      setError(
        "We could not reach the transfer service. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card
      className={cn(
        "mx-auto max-w-2xl border-border/70 shadow-none",
        RADIUS.shell,
      )}
    >
      <CardContent className="p-7 sm:p-10">
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          <div className="space-y-3">
            <Label
              htmlFor={mfcnId}
              className="text-sm font-semibold block w-full"
            >
              MoneyFex Control Number (MFCN)
            </Label>
            <Input
              id={mfcnId}
              name="mfcn"
              value={mfcn}
              onChange={(event) => setMfcn(event.target.value)}
              placeholder="MFCN-XXXXXXXX"
              autoComplete="off"
              spellCheck={false}
              required
              className="h-12 rounded-xl border-border bg-background px-4 shadow-none focus-visible:border-primary focus-visible:ring-primary/20"
            />
          </div>

          <div className="space-y-3">
            <Label
              htmlFor={surnameId}
              className="text-sm font-semibold block w-full"
            >
              Surname
            </Label>
            <Input
              id={surnameId}
              name="surname"
              value={surname}
              onChange={(event) => setSurname(event.target.value)}
              placeholder="Surname on the transfer"
              autoComplete="family-name"
              required
              className="h-12 rounded-xl border-border bg-background px-4 shadow-none focus-visible:border-primary focus-visible:ring-primary/20"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
            >
              <TriangleAlert
                className="mt-0.5 size-4 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <p className={cn(BODY, "text-destructive")}>{error}</p>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Checking status
              </>
            ) : (
              <>
                <Search className="size-4" aria-hidden="true" />
                Track transfer
              </>
            )}
          </Button>
        </form>

        {result && (
          <div
            aria-live="polite"
            className="mt-8 rounded-2xl border border-border bg-secondary/40 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className={cn(CARD_TITLE, "text-tertiary")}>
                Transfer status
              </h2>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide",
                  result.status === "paid" && "bg-primary/15 text-primary",
                  result.status === "processing" &&
                    "bg-secondary text-tertiary",
                  result.status === "pending" && "bg-secondary text-tertiary",
                  result.status === "on_hold" &&
                    "bg-destructive/10 text-destructive",
                  result.status === "cancelled" &&
                    "bg-destructive/10 text-destructive",
                )}
              >
                {STATUS_LABELS[result.status]}
              </span>
            </div>

            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-medium text-muted-foreground">MFCN</dt>
                <dd className="mt-0.5 font-mono font-semibold text-foreground">
                  {result.mfcn}
                </dd>
              </div>
              {result.amount && (
                <div>
                  <dt className="font-medium text-muted-foreground">Amount</dt>
                  <dd className="mt-0.5 font-semibold text-foreground">
                    {result.amount} {result.currency}
                  </dd>
                </div>
              )}
              {result.beneficiary && (
                <div>
                  <dt className="font-medium text-muted-foreground">
                    Beneficiary
                  </dt>
                  <dd className="mt-0.5 font-semibold text-foreground">
                    {result.beneficiary}
                  </dd>
                </div>
              )}
              {result.createdAt && (
                <div>
                  <dt className="font-medium text-muted-foreground">Created</dt>
                  <dd className="mt-0.5 font-semibold text-foreground">
                    {new Date(result.createdAt).toLocaleString("en-GB")}
                  </dd>
                </div>
              )}
              {result.updatedAt && (
                <div>
                  <dt className="font-medium text-muted-foreground">
                    Last update
                  </dt>
                  <dd className="mt-0.5 font-semibold text-foreground">
                    {new Date(result.updatedAt).toLocaleString("en-GB")}
                  </dd>
                </div>
              )}
            </dl>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              If this status looks wrong, wait an hour and check again. If it is
              still wrong, contact customer service with the MFCN above.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
