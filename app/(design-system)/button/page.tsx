<<<<<<< HEAD
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Download,
  Heart,
  Plus,
  Search,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const buttonVariants = [
  {
    name: "Primary",
    description: "Use for the main action.",
    variant: "default",
    children: "Continue",
  },
  {
    name: "Secondary",
    description: "For supporting actions.",
    variant: "secondary",
    children: "Learn more",
  },
  {
    name: "Outline",
    description: "A quieter, bordered action.",
    variant: "outline",
    children: "View details",
  },
  {
    name: "Ghost",
    description: "For low-emphasis actions.",
    variant: "ghost",
    children: "Maybe later",
  },
  {
    name: "Link",
    description: "For actions that read like links.",
    variant: "link",
    children: "Read the guide",
  },
  {
    name: "Destructive",
    description: "For irreversible actions.",
    variant: "destructive",
    children: "Delete account",
  },
  {
    name: "Success",
    description: "For positive confirmations.",
    variant: "success",
    children: "Approved",
  },
  {
    name: "Caution",
    description: "For actions needing attention.",
    variant: "caution",
    children: "Review changes",
  },
] as const

const buttonSizes = [
  { name: "Extra small", size: "xs", dimensions: "32 px" },
  { name: "Small", size: "sm", dimensions: "40 px" },
  { name: "Default", size: "default", dimensions: "48 px" },
  { name: "Large", size: "lg", dimensions: "56 px" },
] as const

const iconSizes = [
  { name: "Extra small", size: "icon-xs", dimensions: "32 px" },
  { name: "Small", size: "icon-sm", dimensions: "40 px" },
  { name: "Default", size: "icon", dimensions: "48 px" },
  { name: "Large", size: "icon-lg", dimensions: "56 px" },
] as const
=======
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
>>>>>>> 0fc17e6 (fix: standardize code formatting and import statements across components)

export default function Page() {
  return (
    <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-10 space-y-4">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Buttons
              </h1>
              <p className="text-sm leading-6 text-muted-foreground sm:text-base">
                A consistent set of actions for moving through Moneyfex. Choose
                a style and size that matches the importance of the task.
              </p>
            </div>
            <div className="flex shrink-0 gap-2 text-xs text-muted-foreground">
              <span className="rounded-lg border bg-card px-3 py-2">
                8 variants
              </span>
              <span className="rounded-lg border bg-card px-3 py-2">
                4 sizes
              </span>
            </div>
          </div>
        </header>

        <div className="space-y-6">
          <section
            aria-labelledby="variants-heading"
            className="rounded-2xl border bg-card p-5 shadow-xs sm:p-7"
          >
            <div className="mb-6">
              <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground">
                STYLES
              </p>
              <h2 id="variants-heading" className="text-lg font-semibold">
                Button variants
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {buttonVariants.map(
                ({ name, description, variant, children }) => (
                  <div
                    key={name}
                    className="flex min-h-32 flex-col items-start justify-between gap-5 rounded-xl border bg-background p-4"
                  >
                    <div>
                      <h3 className="text-sm font-medium">{name}</h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {description}
                      </p>
                    </div>
                    <Button variant={variant}>{children}</Button>
                  </div>
                )
              )}
            </div>
          </section>

          <section
            aria-labelledby="sizes-heading"
            className="rounded-2xl border bg-card p-5 shadow-xs sm:p-7"
          >
            <div className="mb-6">
              <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground">
                SCALE
              </p>
              <h2 id="sizes-heading" className="text-lg font-semibold">
                Button sizes
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Heights are shown in pixels. Use the same size for actions that
                share a row.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {buttonSizes.map(({ name, size, dimensions }) => (
                <div
                  key={size}
                  className="flex min-h-32 flex-col items-center justify-center gap-4 rounded-xl border bg-background p-4"
                >
                  <Button size={size}>Continue</Button>
                  <div className="text-center">
                    <p className="text-sm font-medium">{name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {dimensions} high
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="icons-heading"
            className="rounded-2xl border bg-card p-5 shadow-xs sm:p-7"
          >
            <div className="mb-6">
              <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground">
                COMBINATIONS
              </p>
              <h2 id="icons-heading" className="text-lg font-semibold">
                Icon placement
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Keep icons supportive and use the same spacing on either side of
                the label.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-5 rounded-xl border bg-background p-5">
                <div>
                  <h3 className="text-sm font-medium">Start icon</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Best for clarifying an action before its label.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button data-icon="inline-start">
                    <Plus />
                    Add recipient
                  </Button>
                  <Button variant="outline" size="sm" data-icon="inline-start">
                    <Download />
                    Download
                  </Button>
                </div>
              </div>
              <div className="flex flex-col gap-5 rounded-xl border bg-background p-5">
                <div>
                  <h3 className="text-sm font-medium">End icon</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Use to signal progression or reveal what comes next.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button data-icon="inline-end">
                    Continue
                    <ArrowRight />
                  </Button>
                  <Button variant="secondary" size="sm" data-icon="inline-end">
                    View details
                    <ChevronRight />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="icon-buttons-heading"
            className="rounded-2xl border bg-card p-5 shadow-xs sm:p-7"
          >
            <div className="mb-6">
              <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground">
                ICON ONLY
              </p>
              <h2 id="icon-buttons-heading" className="text-lg font-semibold">
                Icon buttons
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Icon-only buttons need an accessible label describing their
                action.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {iconSizes.map(({ name, size, dimensions }) => (
                <div
                  key={size}
                  className="flex min-h-32 flex-col items-center justify-center gap-4 rounded-xl border bg-background p-4"
                >
                  <div className="flex items-center gap-2">
                    <Button size={size} aria-label="Search">
                      <Search />
                    </Button>
                    <Button size={size} variant="outline" aria-label="Like">
                      <Heart />
                    </Button>
                    <Button size={size} variant="ghost" aria-label="Close">
                      <X />
                    </Button>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">{name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {dimensions} square
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border bg-background p-4">
              <span className="mr-1 text-xs font-medium text-muted-foreground">
                VARIANTS
              </span>
              <Button size="icon-sm" aria-label="Confirm">
                <Check />
              </Button>
              <Button size="icon-sm" variant="secondary" aria-label="Add">
                <Plus />
              </Button>
              <Button size="icon-sm" variant="outline" aria-label="Search">
                <Search />
              </Button>
              <Button size="icon-sm" variant="ghost" aria-label="Back">
                <ArrowDown className="rotate-90" />
              </Button>
              <Button size="icon-sm" variant="destructive" aria-label="Delete">
                <X />
              </Button>
              <Button size="icon-sm" variant="success" aria-label="Approved">
                <Check />
              </Button>
              <Button size="icon-sm" variant="caution" aria-label="Attention">
                <Heart />
              </Button>
            </div>
          </section>
        </div>
      </div>
<<<<<<< HEAD
    </main>
  )
=======
      <div className="mt-4 flex gap-2">
        <Button className="" variant="secondary">
          Secondary
        </Button>
        <Select>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="blueberry">Blueberry</SelectItem>
              <SelectItem value="grapes">Grapes</SelectItem>
              <SelectItem value="pineapple">Pineapple</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="mt-4 flex gap-2"></div>
    </div>
  );
>>>>>>> 0fc17e6 (fix: standardize code formatting and import statements across components)
}
