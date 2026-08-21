import { useEffect } from "react";
import { feed } from "../feed";
import { formatDate } from "../posts";
import { Link } from "../router";
import { site } from "../site";

export default function Feed() {
  useEffect(() => {
    document.title = site.name;
  }, []);

  return (
    <div className="space-y-10">
      {feed.map((item) =>
        item.kind === "post" ? (
          <div key={item.post.slug}>
            <h2 className="text-lg font-semibold">
              <Link
                to={`/posts/${item.post.slug}`}
                className="transition-colors hover:underline hover:decoration-muted hover:underline-offset-2"
              >
                {item.post.title}
              </Link>
            </h2>
            <p className="mt-1 text-[0.8125rem] text-muted">{formatDate(item.post.date)}</p>
          </div>
        ) : (
          <blockquote
            key={item.quote.source ?? `${item.quote.date}-${item.quote.author}-${item.quote.text}`}
            className="line-clamp-3 border-l-2 border-rule pl-4 text-muted"
          >
            {/* A single inline string is required for line-clamp to truncate multiline quotes. */}
            {item.quote.text.replace(/\s+/g, " ").trim()}
          </blockquote>
        ),
      )}
    </div>
  );
}
