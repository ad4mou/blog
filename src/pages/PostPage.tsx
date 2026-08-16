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
        No post called “{slug}”. <Link to="/">Go home</Link>.
      </p>
    );
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p className="date">{formatDate(post.date)}</p>
      {/* The markdown is mine, written at build time, so rendering it as HTML is safe here. */}
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
      <p>
        <Link to="/">← back</Link>
      </p>
    </article>
  );
}
