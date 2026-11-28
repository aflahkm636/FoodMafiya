/* Main navigation (same order and labels as js/main.js).
   "catering" goes to the home page and scrolls smoothly to #catering. */
export const CATERING = { pathname: "/", hash: "#catering" };
export const NAV = [
  { id: "brands", label: "brands", to: "/brands" },
  { id: "awards", label: "awards", to: "/awards" },
  { id: "vision", label: "vision", to: "/vision" },
  { id: "founder", label: "founder", to: "/founder" },
  { id: "catering", label: "catering", to: CATERING, state: { smooth: true } },
  { id: "contact", label: "contact", to: "/contact" },
];

/* Which page is open, named as the original data-page values */
export function pageId(pathname) {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return "home";
  if (p.startsWith("/brand/")) return "brand";
  if (p === "/privacy" || p === "/terms") return "legal";
  return p.slice(1);
}
/* The brand page highlights "brands" */
export const isCurrent = (n, page) => n.id === page || (page === "brand" && n.id === "brands");
