import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import PostPage from "./pages/PostPage";
import { Link, usePath } from "./router";

export default function App() {
  const path = usePath();

  return (
    <>
      <header>
        <Link to="/">Adam Damou</Link>
        <ThemeToggle />
      </header>
      <main>{renderPage(path)}</main>
    </>
  );
}

function renderPage(path: string) {
  if (path === "/") return <Home />;

  const postMatch = path.match(/^\/posts\/([^/]+)\/?$/);
  if (postMatch) return <PostPage slug={postMatch[1]} />;

  return (
    <p>
      Nothing here. <Link to="/">Go home</Link>.
    </p>
  );
}
