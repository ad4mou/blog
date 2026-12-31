import { useEffect, type ReactNode } from "react";
import { apps, type AppMeta } from "../apps";
import { posts } from "../posts";
import { Link } from "../router";
import { site } from "../site";
import CopyLink from "./CopyLink";

function DownloadButton({ app }: { app: AppMeta }) {
  const file = app.dmg.split("/").pop();
  return (
    <div>
      {/* A plain cross-origin link to the release asset: GitHub serves it with
          Content-Disposition: attachment, so one click downloads the .dmg and
          the visitor stays on this page. No sign-up, no interstitial. */}
      <a
        href={app.dmg}
        download={file}
        className="inline-flex w-full items-center justify-center rounded-lg bg-fg px-6 py-3.5 text-base font-semibold text-bg transition-opacity hover:opacity-90 sm:w-auto"
      >
        Download for Mac
      </a>
      <p className="mt-2 text-[0.8125rem] text-muted">
        Free · macOS {app.minMacOS} or later · {app.chips}
      </p>
    </div>
  );
}

export default function AppPage({
  app,
  downloadNote,
  screenshot,
  permissions,
  extraSmallPrint,
  children,
}: {
  app: AppMeta;
  downloadNote?: ReactNode;
  screenshot?: ReactNode;
  permissions: ReactNode;
  extraSmallPrint?: ReactNode;
  children: ReactNode;
}) {
  useEffect(() => {
    document.title = `${app.name} · ${site.name}`;
  }, [app.name]);

  const others = apps.filter((a) => a.slug !== app.slug);
  const file = app.dmg.split("/").pop();
  const recentPosts = posts.slice(0, 3);

  return (
    <article>
      {/* 1 — icon, name, one sentence */}
      <header className="flex items-start gap-4">
        <img
          src={app.icon}
          alt={`${app.name} icon`}
          width={64}
          height={64}
          className="size-16 shrink-0 rounded-[14px]"
        />
        <div>
          <h1 className="text-2xl font-semibold">{app.name}</h1>
          <p className="mt-1 text-muted">{app.tagline}</p>
        </div>
      </header>

      {/* 2 — big download button, above the fold */}
      <div className="mt-8 space-y-4">
        <DownloadButton app={app} />
        {downloadNote}
        <p className="text-[0.8125rem] text-muted sm:hidden">
          On your phone? {app.name} is a Mac app. <CopyLink className="underline decoration-muted underline-offset-2" /> and open this page on your Mac.
        </p>
      </div>

      {/* 3 — main screenshot */}
      {screenshot ??
        (app.shot && (
          <img
            src={app.shot}
            alt={`${app.name} screenshot`}
            className="mt-10 w-full rounded-lg border border-rule"
          />
        ))}

      {/* 4 — the short version of the README */}
      <div className="mt-2">{children}</div>

      {/* 5 — install + permissions */}
      <section className="mt-12">
        <h2 className="text-lg font-semibold">Installing it</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5">
          <li>
            Open the downloaded <strong>{file}</strong>.
          </li>
          <li>
            Drag <strong>{app.name}</strong> into your Applications folder.
          </li>
          <li>Open it from Applications or Spotlight.</li>
        </ol>
        <div className="mt-6 space-y-4">{permissions}</div>
      </section>

      {/* 6 — download again */}
      <div className="mt-12">
        <DownloadButton app={app} />
      </div>

      {/* 7 — small links */}
      <div className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted">
        <a href={app.video} className="hover:text-fg">
          See it in the video
        </a>
        <a href={app.github} className="hover:text-fg">
          GitHub
        </a>
        <CopyLink />
      </div>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted">
        <span aria-hidden="true">My other apps:</span>
        {others.map((a) => (
          <Link key={a.slug} to={`/${a.slug}`} className="hover:text-fg">
            {a.name}
          </Link>
        ))}
      </div>
      {extraSmallPrint && <div className="mt-6 text-[0.8125rem] text-muted">{extraSmallPrint}</div>}

      {/* 8 — more from me, kept well below the app so it never competes */}
      <section className="mt-20 border-t border-rule pt-8">
        <p className="text-muted">
          I'm Adam, a CS student who builds apps and tools and writes about what I learn. More on
          my{" "}
          <Link to="/" className="text-fg underline decoration-muted underline-offset-2">
            home page
          </Link>
          .
        </p>
        <ul className="mt-4 space-y-2">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/posts/${post.slug}`}
                className="underline decoration-muted underline-offset-2"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
