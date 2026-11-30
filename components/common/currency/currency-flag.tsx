
import { cn } from "@/lib/utils";

interface CountryFlagProps {
  countryCode: string;
  className?: string;
}

export function CountryFlag({
  countryCode,
  className,
}: CountryFlagProps) {
  return (
    <span
      role="img"
      aria-label={`${countryCode.toUpperCase()} flag`}
      className={cn(
        "relative inline-flex aspect-square shrink-0",
        "size-9 overflow-hidden rounded-full",
        "border border-black/10",
        "[&_.fi]:!absolute [&_.fi]:!inset-0",
        "[&_.fi]:!h-full [&_.fi]:!w-full",
        "[&_.fi]:!rounded-full",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "fi",
          `fi-${countryCode.toLowerCase()}`,
          "!absolute !inset-0 !block",
          "!h-full !w-full",
          "!bg-cover !bg-center"
        )}
      />
    </span>
  );
}
