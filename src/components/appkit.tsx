import type { ReactNode } from "react";

/** Small shared building blocks for the app pages, so they all look the same
    and match the rest of the site (same colours, rules and type scale). */

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="my-6">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full rounded-lg border border-rule"
      />
      {caption && <figcaption className="mt-2 text-[0.8125rem] text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Two screenshots side by side on wider screens, stacked on a phone. */
export function ShotPair({
  a,
  b,
}: {
  a: { src: string; alt: string; caption?: string };
  b: { src: string; alt: string; caption?: string };
}) {
  return (
    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {[a, b].map((s) => (
        <figure key={s.src}>
          <img
            src={s.src}
            alt={s.alt}
            loading="lazy"
            className="w-full rounded-lg border border-rule"
          />
          {s.caption && (
            <figcaption className="mt-2 text-[0.8125rem] text-muted">{s.caption}</figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-rule px-1.5 py-0.5 text-[0.8125rem] whitespace-nowrap">
      {children}
    </kbd>
  );
}

/** A compact "key → what it does" list. */
export function Shortcuts({ rows }: { rows: [ReactNode, string][] }) {
  return (
    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-sm">
      {rows.map((row, i) => (
        <div key={i} className="contents">
          <dt className="whitespace-nowrap">{row[0]}</dt>
          <dd className="text-muted">{row[1]}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Bordered note for things a visitor must read before downloading. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-rule px-4 py-3 text-sm text-muted [&_a]:text-fg [&_a]:underline [&_a]:decoration-muted [&_a]:underline-offset-2">
      {children}
    </div>
  );
}
