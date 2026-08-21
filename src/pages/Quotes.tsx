import { useEffect } from "react";
import Quote from "../components/Quote";
import { quotes } from "../quotes";
import { site } from "../site";

export default function Quotes() {
  useEffect(() => {
    document.title = `Quotes · ${site.name}`;
  }, []);

  return (
    <>
      <h1 className="text-xl font-semibold">Quotes</h1>
      <div className="mt-8 space-y-10">
        {quotes.map((quote) => (
          <Quote
            key={quote.source ?? `${quote.date}-${quote.author}-${quote.text}`}
            quote={quote}
          />
        ))}
      </div>
    </>
  );
}
