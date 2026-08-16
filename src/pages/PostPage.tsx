import { useEffect } from "react";
import { findPost, formatDate } from "../posts";
import { Link } from "../router";

export default function PostPage({ slug }: { slug: string }) {
  const post = findPost(slug);

  useEffect(() => {
    document.title = post ? post.title : "Not found";
  }, [post]);

  if (!post) {
    return (
      <p>
        No post called “{slug}”.{" "}
        <Link to="/" className="underline decoration-muted underline-offset-2">
          Go home
        </Link>
        .
      </p>
    );
  }

  return (
    <article>
      <h1 className="text-xl font-semibold">{post.title}</h1>
      <p className="mt-1 mb-8 text-[0.8125rem] text-muted">{formatDate(post.date)}</p>
      {/* The markdown is mine, written at build time, so rendering it as HTML is safe here. */}
      <div className="post" dangerouslySetInnerHTML={{ __html: post.html }} />
      <p className="mt-10">
        <Link to="/" className="text-sm text-muted hover:text-fg">
          ← back
        </Link>
      </p>
    </article>
  );
}
