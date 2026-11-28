/* Runs on every route change, before the new page's animations are set up:
   - jump to the top instantly (or to the #hash, smoothly for the catering link)
   - refresh ScrollTrigger once fonts and the page's eager images have loaded
   It sits before <Outlet /> in Layout, so its layout effect runs before the page's. */
import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger, getLenis, scrollToEl, jumpToEl } from "../lib/motion.js";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function RouteEffects() {
  const loc = useLocation();
  const first = useRef(true);
  const lastPath = useRef(null);

  useIsoLayoutEffect(() => {
    const prev = lastPath.current;
    lastPath.current = loc.pathname;
    if (prev === null || prev === loc.pathname) return; // first load: the browser is already at the top (or at the #hash)
    const l = getLenis();
    if (l) l.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  useEffect(() => {
    const initial = first.current;
    first.current = false;
    let dead = false;
    const pending = [...document.querySelectorAll("main img")].filter((i) => !i.complete && i.loading !== "lazy");
    Promise.all([
      document.fonts ? document.fonts.ready : null,
      ...pending.map((i) => new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); })),
    ]).then(() => { if (!dead) ScrollTrigger.refresh(); });
    const onLoad = () => ScrollTrigger.refresh();
    if (initial) addEventListener("load", onLoad, { once: true });

    let t = 0;
    if (loc.hash.length > 1) {
      let target = null;
      try { target = document.querySelector(loc.hash); } catch { /* not a valid selector, e.g. a dish id hash */ }
      if (target) t = setTimeout(() => {
        if (loc.state && loc.state.smooth) scrollToEl(target);
        else if (initial) { const l = getLenis(); l && (l.resize(), l.scrollTo(target, { offset: -20, immediate: true })); }
        else jumpToEl(target);
      }, 50);
    }
    return () => { dead = true; clearTimeout(t); removeEventListener("load", onLoad); };
  }, [loc.pathname, loc.key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
