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
      <ul className="mt-8 space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/posts/${post.slug}`} className="underline decoration-muted underline-offset-2">
              {post.title}
            </Link>
            <p className="mt-1 text-[0.8125rem] text-muted">{formatDate(post.date)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
