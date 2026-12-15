import { cn } from "@/lib/utils";

interface CountryFlagProps {
  countryCode: string;
  className?: string;
}

export function CountryFlag({ countryCode, className }: CountryFlagProps) {
  return (
    <span
      role="img"
      aria-label={`${countryCode.toUpperCase()} flag`}
      className={cn(
        "relative inline-flex h-5 w-5 md:h-6 md:w-6 shrink-0",
        "overflow-hidden rounded-full",
        "border border-black/10",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "fi",
          `fi-${countryCode.toLowerCase()}`,
          "absolute! inset-0! m-0!",
          "block! h-full! w-full!",
          "rounded-none!",
          "bg-cover! bg-center!",
        )}
      />
    </span>
  );
}
