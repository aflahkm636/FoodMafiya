/* 404, built only from existing classes (page-hero, eyebrow, ph-sub, ph-actions, pill).
   Also shown for an unknown /brand/:slug. */
import { useRef } from "react";
import { Link } from "react-router-dom";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import { Icon } from "../components/Sprite.jsx";
import Seo from "../components/Seo.jsx";

/* One wording for every case: a direct visit to a missing address is served the prerendered
   404.html, which React then takes over, so the in-app version must render the same HTML. */
export default function NotFound() {
  const scope = useRef(null);
  usePageMotion(scope);
  return (
    <>
      <Seo title="Page not found | Food Mafiya" description="This page isn't on the menu. See all Food Mafiya brands in Puducherry." path="404" noindex />
      <main id="main" ref={scope}>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">404</p>
            <h1 {...words("this page isn't on the menu")} />
            <p className="ph-sub">The link may be old or mistyped. Every Food Mafiya kitchen is on the brands page.</p>
            <div className="ph-actions">
              <Link className="pill pill-red" to="/brands"><span>see all brands</span> <Icon id="arrow" className="ic" /></Link>
              <Link className="link-under" to="/">back to home</Link>
            </div>
          </div>
          <svg className="doodle" aria-hidden="true" style={{ stroke: "var(--chilli)" }}><use href="#i-chilli" /></svg>
        </section>
        <div style={{ height: 96 }}></div>
      </main>
    </>
  );
}
