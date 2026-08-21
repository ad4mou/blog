import type { Quote as QuoteData } from "../quotes";

export default function Quote({ quote }: { quote: QuoteData }) {
  return (
    <figure>
      <blockquote>
        {quote.text.split(/\n\n+/).map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex} className={paragraphIndex === 0 ? undefined : "mt-4"}>
            {paragraph}
          </p>
        ))}
      </blockquote>
      <figcaption className="mt-3 text-[0.8125rem] text-muted">
        —{" "}
        {quote.source ? (
          <a
            href={quote.source}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-muted underline-offset-2 transition-colors hover:text-fg"
          >
            {quote.author}
          </a>
        ) : (
          quote.author
        )}
      </figcaption>
    </figure>
  );
}
