/* Port of makePanel() from js/main.js: drawer, dish modal, product modal, lightbox.
   Open:  remember the trigger, run onOpen, unhide panel + scrim, add .is-open two frames later,
          lock scroll, focus [data-close] after 60ms, Esc closes, Tab stays inside, scrim click closes.
   Close: remove .is-open, hide again after 600ms (0 with reduced motion), unlock scroll,
          run onClose, give focus back to the trigger.
   backdrop: true for .dish-modal panels (a click on the panel itself, outside the box, closes it). */
import { useCallback, useEffect, useRef, useState } from "react";
import { useChrome } from "../components/ChromeContext.js";
import { env, lockScroll, unlockScroll, trap } from "../lib/motion.js";

export function usePanel({ onOpen, onClose, backdrop = false } = {}) {
  const { scrim } = useChrome();
  const ref = useRef(null);
  const [hidden, setHidden] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(false);
  const openRef = useRef(false), lastFocus = useRef(null), timer = useRef(null);
  const cb = useRef({ onOpen, onClose });
  cb.current = { onOpen, onClose };

  const close = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setIsOpen(false); scrim.setOpen(false); setActive(false);
    timer.current = setTimeout(() => { setHidden(true); scrim.setHidden(true); }, env().reduce ? 0 : 600);
    unlockScroll();
    cb.current.onClose && cb.current.onClose();
    lastFocus.current && lastFocus.current.focus && lastFocus.current.focus({ preventScroll: true });
  }, [scrim]);

  const open = useCallback((trigger) => {
    clearTimeout(timer.current);
    lastFocus.current = trigger || document.activeElement;
    cb.current.onOpen && cb.current.onOpen(trigger);
    setHidden(false); scrim.setHidden(false); scrim.setOnClick(close);
    openRef.current = true; setActive(true);
    requestAnimationFrame(() => requestAnimationFrame(() => { setIsOpen(true); scrim.setOpen(true); }));
    lockScroll();
    setTimeout(() => { const p = ref.current; p && (p.querySelector("[data-close]") || p).focus({ preventScroll: true }); }, 60);
  }, [scrim, close]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => { if (e.key === "Escape") close(); else trap(ref.current, e); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, close]);

  /* Leaving the page with a panel open: unlock scroll */
  useEffect(() => () => { clearTimeout(timer.current); if (openRef.current) { openRef.current = false; unlockScroll(); scrim.setOpen(false); scrim.setHidden(true); } }, [scrim]);

  const onClick = (e) => {
    if (e.target.closest("[data-close]") || (backdrop && e.target === ref.current)) close();
  };

  return { ref, hidden, isOpen, open, close, isActive: () => openRef.current, panelProps: { ref, hidden, onClick } };
}
