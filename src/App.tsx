import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import PostPage from "./pages/PostPage";
import { Link, usePath } from "./router";

export default function App() {
  const path = usePath();

  return (
    <div className="mx-auto max-w-xl px-5 pt-10 pb-24 text-base/relaxed text-fg">
      <header className="mb-10 flex items-baseline justify-between">
        <Link to="/" className="font-semibold">
          Adam Damou
        </Link>
        <ThemeToggle />
      </header>
      <main>{renderPage(path)}</main>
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
