import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import PostPage from "./pages/PostPage";
import { Link, usePath } from "./router";
import { site } from "./site";

export default function App() {
  const path = usePath();

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-5 py-10 text-base/relaxed text-fg">
      <header className="mb-10 flex items-baseline justify-between">
        <Link to="/" className="font-semibold">
          Adam Damou
        </Link>
        <ThemeToggle />
      </header>
      <main>{renderPage(path)}</main>

      <footer className="mt-auto flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-24 text-sm text-muted">
        <span aria-hidden="true">&gt;</span>
        {site.links.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-fg">
            {link.label}
          </a>
        ))}
      </footer>
    </div>
  );
}

function renderPage(path: string) {
  if (path === "/") return <Home />;

  const postMatch = path.match(/^\/posts\/([^/]+)\/?$/);
  if (postMatch) return <PostPage slug={postMatch[1]} />;

  return (
    <p>
      Nothing here.{" "}
      <Link to="/" className="underline decoration-muted underline-offset-2">
        Go home
      </Link>
      .
    </p>
  );
}
