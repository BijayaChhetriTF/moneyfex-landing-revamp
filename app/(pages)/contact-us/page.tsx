import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import ContactForm from "@/components/contact/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact Us | MoneyFex",
  description:
    "Get in touch with MoneyFex. Find our office address, contact details, and opening hours.",
};

const officeHours = [
  ["Monday", "9:00 - 17:00"],
  ["Tuesday", "9:00 - 17:00"],
  ["Wednesday", "9:00 - 17:00"],
  ["Thursday", "9:00 - 17:00"],
  ["Friday", "9:00 - 17:00"],
  ["Saturday", "9:30 - 15:30"],
  ["Sunday", "Closed"],
];

export default function ContactUsPage() {
  return (
    <section className="bg-linear-to-b from-secondary/40 via-background to-background pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-tertiary sm:text-5xl md:text-6xl">
            Let’s talk
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            If you would like further information about any of our services,
            please use one of the following means and we will respond to you as
            quickly as possible.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="space-y-12">
            <Card className="border-0 bg-tertiary text-tertiary-foreground">
              <CardHeader className="pb-2">
                <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-white/10">
                  <Building2 className="size-6" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-tertiary-foreground">
                  Our office address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-3 text-sm leading-6 text-tertiary-foreground">
                  <MapPin
                    className="mt-1 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <address className="not-italic">
                    Unit 9, Astra Centre, Edinburgh Way, Harlow, Essex, CM20
                    2BN, United Kingdom
                  </address>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-5">
                  <a
                    href="tel:+442081445215"
                    className="flex items-center gap-3 text-sm font-medium text-tertiary-foreground transition-colors hover:text-primary"
                  >
                    <Phone
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    +44 2081445215
                  </a>
                  <a
                    href="mailto:customerservice@moneyfex.com"
                    className="flex items-center gap-3 text-sm font-medium text-tertiary-foreground transition-colors hover:text-primary"
                  >
                    <Mail
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    customerservice@moneyfex.com
                  </a>
                </div>

                <a
                  href="https://maps.google.com/?q=Unit+9,+Astra+Centre,+Edinburgh+Way,+Harlow,+Essex,+CM20+2BN,+United+Kingdom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-white"
                >
                  Get directions
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </CardContent>
            </Card>

            <Card className="border-border/70 shadow-none">
              <CardHeader className="pb-3">
                <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-secondary text-tertiary">
                  <Clock3 className="size-6" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-tertiary">
                  Our office hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="divide-y divide-border">
                  {officeHours.map(([day, hours]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="text-sm font-medium text-foreground">
                        {day}
                      </dt>
                      <dd
                        className={`text-sm ${
                          hours === "Closed"
                            ? "font-medium text-destructive"
                            : "font-semibold text-tertiary"
                        }`}
                      >
                        {hours}
                      </dd>
                    </div>
                  ))}
                </dl>
                {/* <p className="mt-5 text-xs leading-5 text-muted-foreground">
                  All times are in UK local time.
                </p> */}
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/70 shadow-none">
            <CardHeader className="border-b border-border/70 pb-6">
              <CardTitle className="text-2xl font-bold text-tertiary sm:text-3xl">
                Send us a message
              </CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">
                Fill in the form and your email app will open with your message
                ready to send.
              </p>
              <p className="text-xs italic">
                Fields marked with <span className="text-destructive">*</span>{" "}
                are required.
              </p>
            </CardHeader>
            <CardContent className="pt-6">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
