/* Motion environment, the single Lenis instance, scroll lock and focus trap.
   Same rules as js/main.js:
   - prefers-reduced-motion: no GSAP, no Lenis (marquees still move at 0.35x)
   - low-end devices: no Lenis, no parallax, no sticker spin
   - privacy/terms: no GSAP, no Lenis (the original pages never loaded them) */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
export { gsap, ScrollTrigger, useGSAP };
/* Test builds only (VITE_EXPOSE_ST=1 npm run build): lets the test script count live ScrollTriggers */
if (import.meta.env.VITE_EXPOSE_ST && typeof window !== "undefined") window.__ST = ScrollTrigger;

const isBrowser = typeof window !== "undefined";
let cached = null;
/* Read once, in the browser only (never during prerendering) */
export function env() {
  if (!isBrowser) return { reduce: false, lowEnd: false, fine: false };
  if (!cached) {
    cached = {
      reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
      lowEnd: (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3 || !!(navigator.connection && navigator.connection.saveData),
      fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
    };
  }
  return cached;
}

export const LEGAL = ["/privacy", "/terms"];
export const isLegal = (pathname) => LEGAL.includes(pathname.replace(/\/+$/, "") || "/");
/* GSAP animations run when this is true */
export const motionAllowed = (pathname) => !env().reduce && !isLegal(pathname);

/* ---------- The one Lenis instance (created in hooks/useLenis.js) ---------- */
let lenis = null;
export const getLenis = () => lenis;
export const setLenis = (l) => (lenis = l);

export const lockScroll = () => { document.documentElement.style.overflow = "hidden"; lenis && lenis.stop(); };
export const unlockScroll = () => { document.documentElement.style.overflow = ""; lenis && lenis.start(); };

/* Same-page anchor scroll (offset -20, 1.2s through Lenis; native smooth otherwise) */
export function scrollToEl(el) {
  /* resize(): after a route change Lenis may still hold the previous page height and stop short */
  if (lenis) { lenis.resize(); lenis.scrollTo(el, { offset: -20, duration: 1.2 }); }
  else el.scrollIntoView({ behavior: env().reduce ? "auto" : "smooth" });
}
/* Jump without animation (used when a page opens with a #hash) */
export function jumpToEl(el) {
  if (lenis) { lenis.resize(); lenis.scrollTo(el, { offset: -20, immediate: true }); }
  else el.scrollIntoView();
}

/* ---------- Focus trap (same as trap() in main.js) ---------- */
const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';
/* contain: also pull focus back in if it is outside (used by the mobile menu fix) */
export function trap(containers, e, contain = false) {
  if (e.key !== "Tab") return;
  const list = (Array.isArray(containers) ? containers : [containers]).filter(Boolean);
  const f = list.flatMap((c) => (c.matches && c.matches(FOCUSABLE) ? [c] : [...c.querySelectorAll(FOCUSABLE)])).filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  else if (contain && !f.includes(document.activeElement)) { e.preventDefault(); first.focus(); }
}
