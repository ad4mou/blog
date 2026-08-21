import { posts, type Post } from "./posts";
import { quotes, type Quote } from "./quotes";

export type FeedItem =
  | { kind: "post"; date: string; post: Post }
  | { kind: "quote"; date: string; quote: Quote };

// Roughly one screenful; change this value to resize the feed.
export const FEED_LIMIT = 8;

export const feed: FeedItem[] = [
  ...posts.map((post): FeedItem => ({ kind: "post", date: post.date, post })),
  ...quotes.map((quote): FeedItem => ({ kind: "quote", date: quote.date, quote })),
]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, FEED_LIMIT);
