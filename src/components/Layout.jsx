/* Shared chrome, rendered once for every route (replaces renderChrome + wireChrome in js/main.js).
   DOM order matches the original: sprite, skip link, nav, mobile menu, page, footer, scrim, drawer. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sprite from "./Sprite.jsx";
import Navbar from "./Navbar.jsx";
import MobileMenu from "./MobileMenu.jsx";
import Footer from "./Footer.jsx";
import OrderDrawer from "./OrderDrawer.jsx";
import RouteEffects from "./RouteEffects.jsx";
import { ChromeContext } from "./ChromeContext.js";
import { pageId } from "./nav.js";
import { useLenis } from "../hooks/useLenis.js";
import { useMobileMenu } from "../hooks/useMobileMenu.js";
import { magnetic } from "../hooks/usePageMotion.js";
import { gsap, useGSAP, isLegal, motionAllowed, scrollToEl } from "../lib/motion.js";

export default function Layout() {
  const { pathname } = useLocation();
  const page = pageId(pathname);
  useLenis(!isLegal(pathname));

  /* One scrim shared by every panel */
  const [scrimHidden, setScrimHidden] = useState(true);
  const [scrimOpen, setScrimOpen] = useState(false);
  const scrimClick = useRef(null), scrimTimer = useRef(null);
  /* The scrim owns its own hide timer (bug 13 fix): showing it cancels a pending hide, so closing one
     panel and opening another straight after can no longer hide the backdrop behind the new panel. */
  const scrim = useMemo(() => ({
    show: (onClick) => { clearTimeout(scrimTimer.current); scrimClick.current = onClick; setScrimHidden(false); },
    setOpen: setScrimOpen,
    hideLater: (ms) => { clearTimeout(scrimTimer.current); scrimTimer.current = setTimeout(() => setScrimHidden(true), ms); },
  }), []);

  const burgerRef = useRef(null);
  const menu = useMobileMenu(burgerRef);
  const drawer = useRef(null);
  const openOrder = useCallback((trigger) => {
    if (menu.isActive()) menu.close(false);
    drawer.current && drawer.current.open(trigger);
  }, [menu]);
  const chrome = useMemo(() => ({ openOrder, scrim }), [openOrder, scrim]);

  /* Same-page #anchors scroll through Lenis (capture phase, so <Link> skips its own navigation) */
  useEffect(() => {
    const onClick = (e) => {
      const l = e.target.closest && e.target.closest('a[href*="#"]');
      if (!l || e.defaultPrevented) return;
      const url = new URL(l.href, location.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash.length < 2) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      requestAnimationFrame(() => scrollToEl(target)); // after the mobile menu has unlocked scrolling
      history.replaceState(history.state, "", url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  /* Footer wordmark rise (once per page view) + magnetic nav button */
  useGSAP(() => {
    if (!motionAllowed(pathname)) return;
    const undo = [];
    gsap.from(".wordmark", { yPercent: 60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".wordmark", start: "top 98%", once: true } });
    magnetic([...document.querySelectorAll(".nav .magnetic")], undo);
    return () => undo.forEach((f) => f());
  }, { dependencies: [pathname], revertOnUpdate: true });

  return (
    <ChromeContext.Provider value={chrome}>
      <Sprite />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar page={page} menuOpen={menu.open} onBurger={menu.toggle} burgerRef={burgerRef} />
      <MobileMenu menu={menu} onOrder={openOrder} />
      <RouteEffects />
      <Outlet />
      <Footer />
      <div className={"scrim" + (scrimOpen ? " is-open" : "")} id="scrim" hidden={scrimHidden} onClick={() => scrimClick.current && scrimClick.current()} />
      <OrderDrawer apiRef={drawer} />
    </ChromeContext.Provider>
  );
}
