/* Open/close logic for the mobile menu (js/main.js openMenu/closeMenu) */
import { useCallback, useEffect, useRef, useState } from "react";
import { env, lockScroll, unlockScroll, trap } from "../lib/motion.js";

export function useMobileMenu(burgerRef) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const openRef = useRef(false);

  const openMenu = useCallback(() => {
    openRef.current = true; setOpen(true); setHidden(false);
    document.body.classList.add("menu-open");
    requestAnimationFrame(() => requestAnimationFrame(() => setIsOpen(true)));
    lockScroll();
  }, []);

  const close = useCallback((restore = true) => {
    if (!openRef.current) return;
    openRef.current = false; setOpen(false); setIsOpen(false);
    document.body.classList.remove("menu-open");
    setTimeout(() => { if (!openRef.current) setHidden(true); }, env().reduce ? 0 : 450);
    unlockScroll();
    restore && burgerRef.current && burgerRef.current.focus();
  }, [burgerRef]);

  const toggle = useCallback(() => (openRef.current ? close() : openMenu()), [close, openMenu]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") close(); else trap([burgerRef.current, ref.current], e, true); };
    const onResize = () => { if (innerWidth > 1080) close(false); };
    document.addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => { document.removeEventListener("keydown", onKey); removeEventListener("resize", onResize); };
  }, [open, close, burgerRef]);

  return { ref, open, hidden, isOpen, toggle, close, isActive: () => openRef.current };
}
