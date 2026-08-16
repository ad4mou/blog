export type Theme = "light" | "dark";

const KEY = "theme";

/** A previously chosen theme, or whatever the operating system prefers. */
export function initialTheme(): Theme {
  const saved = localStorage.getItem(KEY);
  if (saved === "light" || saved === "dark") return saved;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Only called when the toggle is clicked, so we never store a choice nobody made. */
export function saveTheme(theme: Theme) {
  localStorage.setItem(KEY, theme);
}
