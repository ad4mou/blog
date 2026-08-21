import { useEffect } from "react";
import { formatDate, posts } from "../posts";
import { Link } from "../router";
import { site } from "../site";

export default function Writing() {
  useEffect(() => {
    document.title = `Writing · ${site.name}`;
  }, []);

  return (
    <>
      <h1 className="text-xl font-semibold">Writing</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} className="py-1.5">
            <Link to={`/posts/${post.slug}`} className="underline decoration-muted underline-offset-2">
              {post.title}
            </Link>
            <span className="ml-2 text-[0.8125rem] whitespace-nowrap text-muted">
              {formatDate(post.date)}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
