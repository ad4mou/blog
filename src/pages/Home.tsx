import { useEffect } from "react";
import { formatDate, posts } from "../posts";
import { Link } from "../router";
import { site } from "../site";

export default function Home() {
  useEffect(() => {
    document.title = site.name;
  }, []);

  return (
    <>
      <p>{site.bio}</p>

      <h2 className="mt-10 mb-3 text-muted">Writing</h2>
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

      <h2 className="mt-10 mb-3 text-muted">Elsewhere</h2>
      <ul>
        {site.links.map((link) => (
          <li key={link.href} className="py-1.5">
            <a href={link.href} className="underline decoration-muted underline-offset-2">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
