import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const entry = "src/main.tsx";

/** The page every visitor gets. Tags differ between dev and build, so they're passed in. */
function page(tags: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" href="/favicon.png" />
${tags}
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`;
}

function generatedHtml(): Plugin {
  return {
    name: "generated-html",

    // Dev: answer every page request with the generated HTML. transformIndexHtml
    // adds Vite's own tags on top (the dev client, React fast refresh).
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== "GET" || !req.headers.accept?.includes("text/html")) return next();

        const html = page(`    <script type="module" src="/${entry}"></script>`);
        res.setHeader("Content-Type", "text/html");
        res.end(await server.transformIndexHtml(req.url ?? "/", html));
      });
    },

    // Build: the filenames aren't known until the bundle exists, so write the
    // file here, once they are.
    generateBundle(_options, bundle) {
      const js = Object.values(bundle).find((file) => file.type === "chunk" && file.isEntry);
      const css = Object.keys(bundle).find((name) => name.endsWith(".css"));

      if (!js) throw new Error(`No entry chunk was built from ${entry}`);

      const tags = [
        `    <script type="module" src="/${js.fileName}"></script>`,
        css && `    <link rel="stylesheet" href="/${css}" />`,
      ].filter(Boolean);

      this.emitFile({
        type: "asset",
        fileName: "index.html",
        source: page(tags.join("\n")),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), generatedHtml()],
  build: {
    // Normally Vite starts from index.html. There isn't one, so start from the script.
    rollupOptions: { input: entry },
  },
});
