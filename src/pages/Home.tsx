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

      <h2>Writing</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/posts/${post.slug}`}>{post.title}</Link>
            <span className="date">{formatDate(post.date)}</span>
          </li>
        ))}
      </ul>

      <h2>Elsewhere</h2>
      <ul>
        {site.links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
