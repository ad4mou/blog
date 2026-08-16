import { useEffect, useState } from "react";
import { initialTheme, saveTheme } from "../theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
  }

  return (
    <button onClick={toggle} className="cursor-pointer text-sm text-muted hover:text-fg">
      {theme === "dark" ? "light" : "dark"}
    </button>
  );
}
