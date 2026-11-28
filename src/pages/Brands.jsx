/* All 12 brands (brands.html): logo marquee, category tabs, brand grid */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BRANDS } from "../data/data.js";
import { words } from "../lib/text.js";
import { gsap, env } from "../lib/motion.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import { BrandLogo, Flags } from "../components/BrandBits.jsx";
import Marquee from "../components/Marquee.jsx";
import Seo from "../components/Seo.jsx";

/* "All" + each category in the order it first appears */
const CATS = ["All", ...new Set(BRANDS.map((b) => b.category))];

export default function Brands() {
  const scope = useRef(null);
  usePageMotion(scope);
  const [cat, setCat] = useState("All"); // default tab
  const shown = BRANDS.map((b, i) => ({ b, i })).filter(({ b }) => cat === "All" || b.category === cat);

  /* Tab switch: short fade-in of the new cards (bug 7). 0.25 s, power3.out = the site's --ease-out.
     Not on first load, and not with reduced motion (the grid then swaps instantly). */
  const grid = useRef(null), shownCat = useRef(cat);
  useEffect(() => {
    if (shownCat.current === cat) return;
    shownCat.current = cat;
    if (env().reduce || !grid.current) return;
    const t = gsap.fromTo(grid.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power3.out", clearProps: "opacity" });
    return () => t.kill();
  }, [cat]);

  return (
    <>
      <Seo
        title="All 12 brands | Food Mafiya, Puducherry"
        description="Every Food Mafiya kitchen in one place: Umamie Multicuisine, Food Mafia, Biriyani & More, Veg & Co, Smokecut & Co, combos, snacks and more. Open a brand to see its full menu."
        path="brands"
        ogTitle="All 12 Food Mafiya brands"
        ogDescription="Open a brand to see its full menu and order on WhatsApp, Swiggy or Zomato."
      />
      <main id="main" ref={scope}>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">our brands</p>
            <h1 {...words("twelve brands, one for every order")} />
            <p className="ph-sub">Umamie Multicuisine is the flagship with the full menu. Every other kitchen focuses on one kind of order. Open a brand to see its dishes.</p>
          </div>
          <svg className="doodle" aria-hidden="true" style={{ stroke: "var(--chilli)" }}><use href="#i-chilli" /></svg>
        </section>

        {/* Continuous logo row: moves on its own, drag or swipe to scroll */}
        <section className="logo-row" aria-label="All brands at a glance">
          <Marquee id="logoRow" speed={40}>
            {(copy) => BRANDS.map((b) => (
              <Link className="lr-card" to={`/brand/${b.slug}`} key={b.slug} tabIndex={copy ? -1 : undefined}>
                <div className="logo-tile" style={{ "--bg": b.bg }}><Flags b={b} /><BrandLogo b={b} /></div>
                <div className="lr-body"><h3>{b.name}</h3><p>{b.tagline}</p></div>
              </Link>
            ))}
          </Marquee>
        </section>

        <section className="section" style={{ paddingTop: 40 }} aria-labelledby="allTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">all brands</p>
              <h2 id="allTitle" className="h2" data-lines {...words("find the right menu")} />
            </div>
            <div className="tabs" id="cats" role="group" aria-label="Filter brands by category">
              {CATS.map((c) => <button type="button" key={c} aria-pressed={String(c === cat)} data-cat={c} onClick={() => setCat(c)}>{c.toLowerCase()}</button>)}
            </div>
            <div className="all-grid" id="allGrid" ref={grid}>
              {shown.map(({ b, i }) => (
                <Link className="ab-card" to={`/brand/${b.slug}`} key={b.slug}>
                  <div className="logo-tile" style={{ "--bg": b.bg }}><Flags b={b} /><BrandLogo b={b} /></div>
                  <div className="ab-body">
                    <span className="ab-no">{`NO. ${String(i + 1).padStart(2, "0")}${b.pureVeg ? " · PURE VEG" : ""}`}</span>
                    <h3>{b.name}</h3>
                    <p>{b.about}</p>
                    <dl className="facts"><dt>For</dt><dd>{b.focus}</dd><dt>Menu</dt><dd>{b.menu}</dd><dt>Offers</dt><dd>{b.offers}</dd></dl>
                    <span className="ab-go">{`view menu · ${b.products.length} dishes `}<svg className="ic" aria-hidden="true"><use href="#i-arrow" /></svg></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
