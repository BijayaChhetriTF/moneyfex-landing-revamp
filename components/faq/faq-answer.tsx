export default function FAQAnswer({ answer }: { answer: string }) {
  return (
    <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
      {answer}
    </p>
  );
}
