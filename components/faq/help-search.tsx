"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SearchEntry = {
  question: string;
  topicTitle: string;
  href: string;
};

export default function HelpSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const normalizedQuery = query.trim().toLowerCase();
  const suggestions = normalizedQuery
    ? entries
        .filter((entry) =>
          entry.question.toLowerCase().includes(normalizedQuery),
        )
        .slice(0, 6)
    : [];
  const activeSuggestion = suggestions[activeIndex];

  return (
    <form
      role="search"
      className="relative mx-auto w-full max-w-2xl"
      onSubmit={(event) => {
        event.preventDefault();

        if (activeSuggestion) {
          router.push(activeSuggestion.href);
          setQuery("");
          setActiveIndex(-1);
        }
      }}
    >
      <label className="sr-only" htmlFor="help-search">
        Search help articles
      </label>

      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        />

        <Input
          id="help-search"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={Boolean(normalizedQuery)}
          aria-controls="help-search-suggestions"
          aria-activedescendant={
            activeIndex >= 0 && suggestions[activeIndex]
              ? `help-suggestion-${activeIndex}`
              : undefined
          }
          autoComplete="off"
          placeholder="Search for a question"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(-1);
          }}
          onKeyDown={(event) => {
            if (suggestions.length === 0) return;

            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActiveIndex((index) =>
                index < suggestions.length - 1 ? index + 1 : 0,
              );
            }

            if (event.key === "ArrowUp") {
              event.preventDefault();
              setActiveIndex((index) =>
                index > 0 ? index - 1 : suggestions.length - 1,
              );
            }

            if (event.key === "Enter" && activeSuggestion) {
              event.preventDefault();
              router.push(activeSuggestion.href);
              setQuery("");
              setActiveIndex(-1);
            }

            if (event.key === "Escape") {
              setQuery("");
              setActiveIndex(-1);
            }
          }}
          className="h-14 pl-12"
        />
      </div>

      {normalizedQuery && (
        <div
          id="help-search-suggestions"
          role="listbox"
          aria-label="Help article suggestions"
          className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-20 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-card-lg"
        >
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, index) => (
              <Link
                key={`${suggestion.href}-${suggestion.question}`}
                id={`help-suggestion-${index}`}
                role="option"
                aria-selected={activeIndex === index}
                href={suggestion.href}
                onClick={() => {
                  setQuery("");
                  setActiveIndex(-1);
                }}
                className={cn(
                  "flex items-center justify-between gap-4 rounded-xl px-4 py-3",
                  "text-left transition-colors hover:bg-secondary/60",
                  activeIndex === index && "bg-secondary/60",
                )}
              >
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground">
                    {suggestion.question}
                  </span>

                  <span className="mt-1 block text-sm text-muted-foreground">
                    {suggestion.topicTitle}
                  </span>
                </span>

                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              </Link>
            ))
          ) : (
            <p
              className="px-4 py-3 text-sm text-muted-foreground"
              role="status"
            >
              No matching help articles. Try another search.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
