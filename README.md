# ad4mou.com

Source for my personal site: short essays, quotes I like, and an about page.

It's a small single-page app built with React, TypeScript, Vite and Tailwind. There's no
UI library and no router package. Posts are markdown files in the repo.

## Run it locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then builds into dist/
npm run preview  # serves the built site
```

## How it's organised

| Path | What it does |
| --- | --- |
| `vite.config.ts` | Generates the HTML page, so there's no `index.html` in the repo. It sets the theme before React loads, so the page doesn't flash the wrong colours. |
| `src/main.tsx` | Starts the app. |
| `src/App.tsx` | Header, nav, and the list of pages for each URL. |
| `src/router.tsx` | A small router (about 30 lines) built on the browser's History API. |
| `src/posts.ts` | Loads the markdown posts at build time and turns them into HTML. |
| `src/quotes.ts` | The list of quotes. |
| `src/feed.ts` | Mixes posts and quotes into the home page feed, newest first. |
| `src/site.ts` | Name, bio, and social links. |
| `src/styles.css` | Tailwind setup and colour variables for light and dark mode. |
| `src/pages/` | One component per page. |
| `src/components/` | Small shared pieces, like the light/dark switch. |

Every URL is served by the same page, and the app works out what to show.
`vercel.json` sets this up when the site is deployed on Vercel.

## Content

**Posts** are markdown files in `src/content/posts/`. The filename becomes the URL, so
`my-post.md` is served at `/posts/my-post`.

```markdown
---
title: "My post"
date: "2026-08-16"
description: "One line about it."
---

Body in markdown.
```

**Quotes** go in `src/quotes.ts`. To add one from a link, for example an X post, run:

```bash
npm run quote -- <url>
```
