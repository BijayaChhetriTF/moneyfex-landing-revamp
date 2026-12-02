import { Headset, UsersRound } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const trustHighlights = [
  {
    id: "trustpilot",
    title: "Excellent on Trustpilot",
    icon: "trustpilot",
  },
  {
    id: "support",
    title: (
      <>
        24/7/365 human support
        <sup className="ml-0.5 text-xs text-primary">2</sup>
      </>
    ),
    icon: "support",
  },
  {
    id: "customers",
    title: (
      <>
        100,000s of new
        <br className="hidden xl:block" /> customers every week
      </>
    ),
    icon: "customers",
  },
];

function TrustpilotIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-11 w-11"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 1.5 24.4 14.9H38.5L27.1 23.2 31.5 36.5 20 28.3 8.5 36.5 12.9 23.2 1.5 14.9H15.6L20 1.5Z" />
    </svg>
  );
}

function HighlightIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "trustpilot":
      return <TrustpilotIcon />;

    case "support":
      return <Headset strokeWidth={2.2} />;

    default:
      return <UsersRound strokeWidth={2.2} />;
  }
}

export default function TrustHighlights() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-5xl text-center sm:mb-16 lg:mb-20">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.04] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Trusted worldwide
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[48px] lg:leading-[1.15]">
            We move billions for millions worldwide,
            <span className="text-primary"> every year.</span>
          </h2>
        </div>

        {/* Trust Highlights */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-0">
          {trustHighlights.map((item, index) => (
            <Card
              key={item.id}
              className={`group border-0 bg-transparent shadow-none ${
                index !== 2 ? "md:border-r md:border-border" : ""
              }`}
            >
              <CardContent className="flex min-h-[120px] items-center gap-5 px-4 py-5 sm:gap-6 md:justify-center md:px-7 lg:gap-7">
                {/* Icon */}
                <div className="flex size-[88px] shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground sm:size-[100px] lg:size-[112px]">
                  <div className="[&>svg]:size-10 sm:[&>svg]:size-11">
                    <HighlightIcon icon={item.icon} />
                  </div>
                </div>

                {/* Text */}
                <div className="max-w-[230px]">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl lg:text-[22px]">
                    {item.title}
                  </h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
