/* Headings that GSAP splits into words ([data-lines], .page-hero h1, [data-words]) get their
   text as HTML, so the animation can re-wrap the words without React losing its text node.
   Usage: <h2 className="h2" data-lines {...words("five kitchens, one family")} /> */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const words = (text) => ({ dangerouslySetInnerHTML: { __html: esc(text) } });
