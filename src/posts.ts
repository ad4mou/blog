import { marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  html: string;
};

// Vite reads every markdown file in the folder at build time and gives us its raw text.
const files = import.meta.glob("./content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parsePost(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date));

export function findPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

function parsePost(path: string, raw: string): Post {
  const { fields, body } = splitFrontmatter(raw);

  return {
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    title: fields.title ?? "Untitled",
    date: fields.date ?? "",
    description: fields.description ?? "",
    html: marked.parse(body, { async: false }),
  };
}

/**
 * Splits the `---` block at the top of a post from its body.
 * Only handles `key: value` lines, which is all these posts need.
 */
function splitFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { fields: {} as Record<string, string>, body: raw };

  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    fields[key] = value.replace(/^["']|["']$/g, "");
  }

  return { fields, body: raw.slice(match[0].length) };
}

export function formatDate(date: string): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
