import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQAnswer({ answer }: { answer: string }) {
  const answerClassName =
    "whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base";

  if (answer.length <= 280) {
    return <p className={answerClassName}>{answer}</p>;
  }

  return (
    <details className="group">
      <summary className="cursor-pointer list-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        <p
          className={`line-clamp-4 group-open:line-clamp-none ${answerClassName}`}
        >
          {answer}
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-tertiary transition-colors group-hover:text-primary">
          <span className="group-open:hidden">Read more</span>
          <span className="hidden group-open:inline">Read less</span>
          <ChevronDown
            className="size-4 group-open:hidden"
            aria-hidden="true"
          />
          <ChevronUp
            className="hidden size-4 group-open:inline"
            aria-hidden="true"
          />
        </span>
      </summary>
    </details>
  );
}
