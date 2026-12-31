import ThemeToggle from "./components/ThemeToggle";
import { apps } from "./apps";
import About from "./pages/About";
import Apps from "./pages/Apps";
import Feed from "./pages/Feed";
import PostPage from "./pages/PostPage";
import Quotes from "./pages/Quotes";
import Writing from "./pages/Writing";
import Flow from "./pages/apps/Flow";
import Sift from "./pages/apps/Sift";
import Deck from "./pages/apps/Deck";
import AltTab4Code from "./pages/apps/AltTab4Code";
import type { ComponentType } from "react";
import { Link, usePath } from "./router";
import { site } from "./site";

const nav = [
  { label: "apps", to: "/apps" },
  { label: "writing", to: "/writing" },
  { label: "quotes", to: "/quotes" },
  { label: "about", to: "/about" },
];

const appPages: Record<string, ComponentType> = {
  flow: Flow,
  sift: Sift,
  deck: Deck,
  alttab4code: AltTab4Code,
};

export default function App() {
  const path = usePath();

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-5 py-10 text-base/relaxed text-fg">
      <header className="mb-10 flex items-center justify-between">
        <Link to="/" aria-label="Home" className="shrink-0">
          <img src="/favicon.png" alt="" width={38} height={38} className="logo-light size-[38px] rounded-lg" />
          <img src="/favicon-dark.png" alt="" width={38} height={38} className="logo-dark size-[38px] rounded-lg" />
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
  // The four app pages live at the top level (/flow, /sift…); highlight "apps" on them.
  if (to === "/apps" && apps.some((a) => path === `/${a.slug}` || path === `/${a.slug}/`)) return true;

  return path === to || path === `${to}/`;
}

function renderPage(path: string) {
  if (path === "/") return <Feed />;
  if (path === "/apps" || path === "/apps/") return <Apps />;
  if (path === "/writing" || path === "/writing/") return <Writing />;
  if (path === "/quotes" || path === "/quotes/") return <Quotes />;
  if (path === "/about" || path === "/about/") return <About />;

  const appMatch = path.match(/^\/([^/]+)\/?$/);
  if (appMatch && appPages[appMatch[1]]) {
    const AppComponent = appPages[appMatch[1]];
    return <AppComponent />;
  }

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
