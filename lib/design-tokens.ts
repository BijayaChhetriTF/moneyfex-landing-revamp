export const HEROTITLE =
  "text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-5xl";

export const HEADING =
  "text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-5xl";

export const SUBHEADING =
  "text-balance text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl";

export const CARD_TITLE =
  "text-xl font-bold  tracking-tight text-foreground sm:text-xl";

export const EYEBROW =
  "text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground";

export const BODY_LEAD =
  "text-base font-medium leading-8 text-muted-foreground sm:text-lg";

export const BODY = "text-base leading-7 text-muted-foreground";
export const BODYSM = "text-sm leading-6 text-muted-foreground";

export const HEADING_GAP = "mb-12 lg:mb-16";

export const SURFACE_ROTATION = [
  "bg-secondary text-secondary-foreground",
  "bg-accent text-accent-foreground",
  "bg-primary text-primary-foreground",
  "bg-tertiary text-tertiary-foreground",
] as const;

export const RADIUS = {
  control: "rounded-2xl",
  card: "rounded-3xl",
  shell: "rounded-[40px]",
} as const;
