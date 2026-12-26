/* Small helpers shared by every page (ported from js/main.js) */

export const rupee = (n) => "₹" + Number(n).toLocaleString("en-IN");

/* Data files keep paths like "assets/logos/umamie.png" (as in the original site).
   Routes are nested now (/brand/umamie) and GitHub Pages serves under a subpath, so prefix BASE_URL. */
export const asset = (p) => (/^(https?:)?\/\//.test(p) || p.startsWith("/") ? p : `${import.meta.env.BASE_URL}${p}`);

/* Images: Unsplash serves AVIF/WebP via auto=format */
const isUnsplash = (u) => String(u).startsWith("https://images.unsplash.com/");
const base = (u) => String(u).split("?")[0];
export const at = (u, w) => `${base(u)}?auto=format&fit=crop&w=${w}&q=70`;

/* Same output as imgAttrs()/fillImg() in main.js, as React props */
export function imgProps(src, sizes, widths = [480, 800, 1200]) {
  if (!isUnsplash(src)) return { src: asset(src) };
  return { src: at(src, widths[1]), srcSet: widths.map((w) => `${at(src, w)} ${w}w`).join(", "), sizes };
}

export const accentVars = (b) => ({ "--acc": b.accent, "--on-acc": b.ink });
