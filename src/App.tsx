import ThemeToggle from "./components/ThemeToggle";
import About from "./pages/About";
import Feed from "./pages/Feed";
import PostPage from "./pages/PostPage";
import Quotes from "./pages/Quotes";
import Writing from "./pages/Writing";
import { Link, usePath } from "./router";
import { site } from "./site";

const nav = [
  { label: "writing", to: "/writing" },
  { label: "quotes", to: "/quotes" },
  { label: "about", to: "/about" },
];

export default function App() {
  const path = usePath();

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-5 py-10 text-base/relaxed text-fg">
      <header className="mb-10 flex items-baseline justify-between">
        <Link to="/" className="font-semibold">
          Adam
        </Link>
        <nav className="flex items-baseline gap-x-4 text-sm">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={
                isActiveNavItem(item.to, path)
                  ? "text-fg"
                  : "text-muted transition-colors hover:text-fg"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <h3 className="text-lg font-semibold">Latest</h3>
      <br/>
      <main>{renderPage(path)}</main>

      <footer className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-24 text-sm text-muted">
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1">
          <span aria-hidden="true">&gt;</span>
          {site.links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-fg">
              {link.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </footer>
    </div>
  );
}

function isActiveNavItem(to: string, path: string) {
  if (to === "/writing" && /^\/posts\/[^/]+\/?$/.test(path)) return true;

  return path === to || path === `${to}/`;
}

function renderPage(path: string) {
  if (path === "/") return <Feed />;
  if (path === "/writing" || path === "/writing/") return <Writing />;
  if (path === "/quotes" || path === "/quotes/") return <Quotes />;
  if (path === "/about" || path === "/about/") return <About />;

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
