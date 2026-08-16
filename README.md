# damou.co

My personal site. React + TypeScript on Vite, no UI libraries, no CSS framework.
The point is that I can read and explain every file in here.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then writes dist/
npm run preview  # serve the built dist/
```

## How it fits together

| File | What it does |
| --- | --- |
| `index.html` | The only HTML page. Sets the theme before React boots so there's no colour flash. |
| `src/main.tsx` | Mounts `<App />` into `#root`. |
| `src/App.tsx` | Header plus the routing table: path in, page component out. |
| `src/router.tsx` | ~30 lines over the History API: `usePath`, `navigate`, `<Link>`. |
| `src/posts.ts` | Reads `src/content/posts/*.md` at build time, parses frontmatter, renders markdown. |
| `src/site.ts` | Name, bio, social links. |
| `src/styles.css` | All the styling. Colours are CSS variables swapped by `data-theme`. |
| `src/pages/` | One component per page. |
| `src/components/ThemeToggle.tsx` | Light/dark switch, remembered in `localStorage`. |

Because this is a single-page app, the server has to serve `index.html` for every
path. `vercel.json` does that.

## Adding a post

Create `src/content/posts/my-post.md`. The filename becomes the URL
(`/posts/my-post`).

```markdown
---
title: "My post"
date: "2026-08-16"
description: "One line about it."
---

Body in markdown.
```

Posts are sorted newest first by `date`.

## The old site

`damou.co/` is the previous Next.js + Tailwind version, kept around for reference.
