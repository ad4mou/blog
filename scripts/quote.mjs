import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const inputUrl = process.argv[2];
const userAgent =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
const quotesPath = resolve(dirname(fileURLToPath(import.meta.url)), "../src/quotes.ts");
const anchor = "export const quotes: Quote[] = [";

const namedEntities = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "…",
  ldquo: "“",
  lsquo: "‘",
  lt: "<",
  mdash: "—",
  nbsp: " ",
  ndash: "–",
  quot: '"',
  rdquo: "”",
  rsquo: "’",
};

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (match, digits) => {
      const codePoint = Number.parseInt(digits, 16);
      return Number.isSafeInteger(codePoint) && codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : match;
    })
    .replace(/&#([0-9]+);?/g, (match, digits) => {
      const codePoint = Number.parseInt(digits, 10);
      return Number.isSafeInteger(codePoint) && codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : match;
    })
    .replace(/&([a-z]+);/gi, (match, name) => namedEntities[name.toLowerCase()] ?? match);
}

function clean(value = "") {
  return decodeEntities(value)
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n(?:[ \t]*\n){2,}/g, "\n\n")
    .trim();
}

function extractMetadata(html) {
  const metadata = new Map();
  const metaTags = html.match(/<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi) ?? [];
  const attributePattern =
    /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;

  for (const tag of metaTags) {
    const attributes = {};
    for (const match of tag.matchAll(attributePattern)) {
      attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
    }

    const key = (attributes.property ?? attributes.name)?.toLowerCase();
    if (key && attributes.content !== undefined && !metadata.has(key)) {
      metadata.set(key, clean(attributes.content));
    }
  }

  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  metadata.set("page:title", clean(titleMatch?.[1]));
  return metadata;
}

function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildEntry({ text, author, date, source }) {
  return [
    "  {",
    `    text: ${JSON.stringify(text)},`,
    `    author: ${JSON.stringify(author)},`,
    `    date: ${JSON.stringify(date)},`,
    `    source: ${JSON.stringify(source)},`,
    "  },",
  ].join("\n");
}

async function main() {
  if (!inputUrl) {
    console.error("Usage: node scripts/quote.mjs <url>");
    process.exitCode = 1;
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(inputUrl);
  } catch {
    throw new Error(`Could not fetch ${inputUrl}: invalid URL`);
  }

  const quotesFile = await readFile(quotesPath, "utf8");
  if (quotesFile.includes(JSON.stringify(inputUrl))) {
    console.log(`Quote already exists for ${inputUrl}`);
    return;
  }

  let response;
  try {
    response = await fetch(inputUrl, {
      redirect: "follow",
      headers: { "User-Agent": userAgent },
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "network error";
    throw new Error(`Could not fetch ${inputUrl}: ${reason}`);
  }

  if (!response.ok) {
    throw new Error(`Could not fetch ${inputUrl}: HTTP ${response.status}`);
  }

  const metadata = extractMetadata(await response.text());
  const isX = ["x.com", "twitter.com"].includes(parsedUrl.hostname.toLowerCase());
  let text;
  let author;

  if (isX) {
    text = metadata.get("og:description") ?? "";
    author = (metadata.get("og:title") ?? "").replace(/\s+on (?:X|Twitter)$/i, "");
  } else {
    // Page descriptions are usually summaries, so general web entries often need editing.
    text =
      metadata.get("og:description") ??
      metadata.get("twitter:description") ??
      metadata.get("description") ??
      "";
    author =
      metadata.get("article:author") ??
      metadata.get("og:site_name") ??
      metadata.get("page:title") ??
      "";
  }

  text = clean(text);
  author = clean(author);

  const anchorIndex = quotesFile.indexOf(anchor);
  if (anchorIndex === -1) {
    throw new Error(`Could not update src/quotes.ts: anchor line not found`);
  }

  const insertionPoint = anchorIndex + anchor.length;
  const entry = buildEntry({ text, author, date: localDate(), source: inputUrl });
  const updated =
    quotesFile.slice(0, insertionPoint) + `\n${entry}` + quotesFile.slice(insertionPoint);
  await writeFile(quotesPath, updated);

  if (!text) {
    console.warn("Warning: No quote text found. Fill it in by hand in src/quotes.ts.");
  }

  console.log(`Added quote:
Author: ${author}
Text: ${text}
Source: ${inputUrl}
Edit it in src/quotes.ts if needed.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "Could not add quote.");
  process.exitCode = 1;
});
