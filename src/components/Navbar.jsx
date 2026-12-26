/* Navbar: transparent, solid after 80px, hides when scrolling down past 240px (js/main.js wireChrome) */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { NAV, isCurrent } from "./nav.js";
import { useChrome } from "./ChromeContext.js";
import { asset } from "../lib/format.js";

export default function Navbar({ page, menuOpen, onBurger, burgerRef }) {
  const { openOrder } = useChrome();
  const [solid, setSolid] = useState(false);
  const [hiddenNav, setHiddenNav] = useState(false);
  const menuRef = useRef(menuOpen);
  menuRef.current = menuOpen;

  useEffect(() => {
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > 80 || document.body.dataset.solidNav === "1");
      if (!menuRef.current) {
        if (y > 240 && y > lastY + 2) setHiddenNav(true);
        else if (y < lastY - 2 || y <= 240) setHiddenNav(false);
      }
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { if (menuOpen) setHiddenNav(false); }, [menuOpen]);

  return (
    <header className={"nav" + (solid ? " is-solid" : "") + (hiddenNav ? " is-hidden" : "")} id="nav">
      <div className="wrap nav-inner">
        <Link to="/" className="nav-logo" aria-label="Food Mafiya home">
          <img src={asset("assets/logos/foodmafiya-nav.png")} alt="Food Mafiya Hospitality" width="156" height="50" />
        </Link>
        <nav aria-label="Main"><ul className="nav-links">
          {NAV.map((n) => (
            <li key={n.id}><Link to={n.to} state={n.state} aria-current={isCurrent(n, page) ? "page" : undefined}>{n.label}</Link></li>
          ))}
        </ul></nav>
        <div className="nav-end">
          <button className="pill pill-red magnetic" type="button" data-open-order onClick={(e) => openOrder(e.currentTarget)}><span>order now</span></button>
          <button className="burger" type="button" id="burger" ref={burgerRef} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen ? "true" : "false"} aria-controls="mobileMenu" onClick={onBurger}><span></span><span></span></button>
        </div>
      </div>
    </header>
  );
}
