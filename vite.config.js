import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { ALIASES } from "./src/data/data.js";
import { site, brands } from "./src/data/config.js";

/* ---------- "Before going live" warning, printed at the end of every npm run build ----------
   PLACEHOLDER_URL is the stand-in domain the site was built with. If it turns out to be the real
   domain, set PLACEHOLDER_URL to "" to silence that line. */
const PLACEHOLDER_URL = "https://www.foodmafiya.in/";
function goLiveWarnings() {
  const out = [];
  if (PLACEHOLDER_URL && site.url === PLACEHOLDER_URL) out.push(`site.url is still the placeholder ${PLACEHOLDER_URL} (used for share previews, canonical links and Google business details)`);
  const swiggy = brands.filter((b) => /swiggy\.com\/search/.test(b.swiggy)).map((b) => b.name);
  const zomato = brands.filter((b) => /zomato\.com\/[^/]+\/restaurants\?q=/.test(b.zomato)).map((b) => b.name);
  if (swiggy.length) out.push(`Swiggy link is a search, not your outlet page: ${swiggy.join(", ")}`);
  if (zomato.length) out.push(`Zomato link is a guessed search, not your outlet page: ${zomato.join(", ")}`);
  if (!out.length) return;
  const y = (t) => "\x1b[33m" + t + "\x1b[0m", bold = (t) => "\x1b[1m" + t + "\x1b[22m";
  console.log("\n" + y(bold("⚠  BEFORE GOING LIVE: placeholders in src/data/config.js")));
  out.forEach((l) => console.log(y("   • " + l)));
  console.log(y('   The site builds and works, but fix these before publishing. See "Before going live" in README.md.') + "\n");
}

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

/* Base path for GitHub Pages project site (use "/" if deploying to a custom domain or root host) */
const BASE = "/FoodMafiya/";
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default defineConfig(({ isPreview }) => ({
  base: BASE,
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
      const preload = chunks.map((f) => `<link rel="modulepreload" crossorigin href="${BASE}assets/${f}">`).join("");
      const appRe = new RegExp(`(<script type="module"[^>]*src="${escapeRe(BASE)}assets/app-[^"]+"[^>]*></script>)`);
      return html.replace(appRe, `$1${preload}`);
    },
    /* Host config written into dist/, so dist/ can be uploaded to any of the three hosts unchanged */
    onFinished(dir) {
      goLiveWarnings();
      // Cloudflare Pages + Netlify: redirects file (404.html is picked up automatically by both)
      writeFileSync(join(dir, "_redirects"),
        "# Generated from ALIASES in src/data/data.js by npm run build\n" +
        aliasRules.map((r) => `${r.source}  ${r.destination}  301`).join("\n") + "\n");
      // Vercel (when dist/ itself is deployed)
      writeFileSync(join(dir, "vercel.json"), JSON.stringify({ cleanUrls: true, trailingSlash: false, redirects: aliasRules }, null, 2) + "\n");
      // GitHub Pages ignores _redirects and vercel.json, so emit static redirect pages for ALIASES
      for (const r of aliasRules) {
        const dest = `${BASE.replace(/\/$/, "")}${r.destination}`;
        const out = join(dir, r.source.replace(/^\//, "") + ".html");
        mkdirSync(dirname(out), { recursive: true });
        writeFileSync(out, `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=${dest}"><link rel="canonical" href="${dest}"><title>Redirecting…</title><script>location.replace(${JSON.stringify(dest)} + location.hash)</script></head><body><p>Moved to <a href="${dest}">${dest}</a>.</p></body></html>\n`);
      }
    },
  },
}));
