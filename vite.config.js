import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALIASES } from "./src/data/data.js";

/* Old brand links (ALIASES in src/data/data.js) as permanent redirects */
const aliasRules = Object.entries(ALIASES).map(([from, to]) => ({ source: `/brand/${from}`, destination: `/brand/${to}`, permanent: true }));

/* npm run preview only: answer unknown addresses with dist/404.html (status 404), like the hosts do */
const preview404 = {
  name: "preview-404",
  configurePreviewServer(server) {
    const out = server.config.build.outDir;
    server.middlewares.use((req, res, next) => {
      const p = decodeURIComponent(req.url.split(/[?#]/)[0]);
      const tries = p === "/" ? ["index.html"] : [p, p + ".html", join(p, "index.html")];
      if (tries.some((t) => { try { return statSync(join(out, t)).isFile(); } catch { return false; } })) return next();
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(readFileSync(join(out, "404.html")));
    });
  },
};

export default defineConfig(({ isPreview }) => ({
  plugins: [react(), preview404],
  /* npm run preview: behave like the real hosts (unknown address -> 404.html), not like a single-page app */
  appType: isPreview ? "mpa" : "spa",
  ssgOptions: {
    entry: "src/main.jsx",
    /* flat: /brands -> brands.html, /brand/umamie -> brand/umamie.html, /404 -> 404.html.
       Cloudflare Pages and Netlify serve these at /brands etc. on their own; vercel.json turns on cleanUrls. */
    dirStyle: "flat",
    /* Page tags are inserted at the top of <head>; move charset + viewport back in front of them
       (charset must be inside the first 1024 bytes, or ₹ and ௧௨௩ can render wrongly) */
    onPageRendered(route, html) {
      const keep = [/<meta charset="UTF-8">\s*/, /<meta name="viewport"[^>]*>\s*/];
      const found = keep.map((re) => (html.match(re) || [""])[0]);
      keep.forEach((re) => (html = html.replace(re, "")));
      html = html.replace("<head>", "<head>" + found.map((s) => s.trim()).join(""));
      /* The app script imports the React runtime chunk (client-*.js). Preload it, so it downloads
         straight away instead of queuing behind the page's images (it delays hydration otherwise). */
      const chunks = readdirSync("dist/assets").filter((f) => /^client-.*\.js$/.test(f));
      const preload = chunks.map((f) => `<link rel="modulepreload" crossorigin href="/assets/${f}">`).join("");
      return html.replace(/(<script type="module"[^>]*src="\/assets\/app-[^"]+"[^>]*><\/script>)/, `$1${preload}`);
    },
    /* Host config written into dist/, so dist/ can be uploaded to any of the three hosts unchanged */
    onFinished(dir) {
      // Cloudflare Pages + Netlify: redirects file (404.html is picked up automatically by both)
      writeFileSync(join(dir, "_redirects"),
        "# Generated from ALIASES in src/data/data.js by npm run build\n" +
        aliasRules.map((r) => `${r.source}  ${r.destination}  301`).join("\n") + "\n");
      // Vercel (when dist/ itself is deployed)
      writeFileSync(join(dir, "vercel.json"), JSON.stringify({ cleanUrls: true, trailingSlash: false, redirects: aliasRules }, null, 2) + "\n");
    },
  },
}));
