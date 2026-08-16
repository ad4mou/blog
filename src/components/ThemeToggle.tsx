import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  // index.html already set this attribute, so we start from whatever it chose.
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) ?? "light",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {theme === "dark" ? "light" : "dark"}
    </button>
  );
}
