import { useEffect } from "react";
import { apps, VIDEO } from "../apps";
import { Link } from "../router";
import { site } from "../site";

export default function Apps() {
  useEffect(() => {
    document.title = `Apps · ${site.name}`;
  }, []);

  return (
    <>
      <h1 className="text-xl font-semibold">Apps</h1>
      <div className="mt-6 space-y-4">
        <p>
          Four small Mac apps I built to replace bits of my Mac that annoyed me. I made them with
          Claude Code, without writing the code by hand. They're free.
        </p>
        <p className="text-muted">
          There's a{" "}
          <a href={VIDEO} className="text-fg underline decoration-muted underline-offset-2">
            short video
          </a>{" "}
          where I show what each one does and why I made it.
        </p>
      </div>

      <ul className="mt-10 space-y-8">
        {apps.map((app) => (
          <li key={app.slug}>
            <Link to={`/${app.slug}`} className="group flex items-start gap-4">
              <img
                src={app.icon}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-[11px]"
              />
              <div>
                <span className="font-semibold group-hover:underline group-hover:decoration-muted group-hover:underline-offset-2">
                  {app.name}
                </span>
                <p className="mt-0.5 text-sm text-muted">{app.tagline}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
