/* One brand's menu (brand.html?b=slug -> /brand/:slug).
   Unknown slug -> 404 page (fixed during the port; it used to show Umamie).
   Old slug listed in ALIASES (src/data/data.js) -> redirects to the new one. */
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { BRANDS, ALIASES } from "../data/data.js";
import { brands as featuredBrands } from "../data/config.js";
import { imgProps, rupee } from "../lib/format.js";
import { waLink, MSG } from "../lib/whatsapp.js";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import { usePanel } from "../hooks/usePanel.js";
import { BrandLogo } from "../components/BrandBits.jsx";
import { OrderButtons } from "../components/Bits.jsx";
import { Icon } from "../components/Sprite.jsx";
import Marquee from "../components/Marquee.jsx";
import Seo from "../components/Seo.jsx";
import NotFound from "./NotFound.jsx";

/* Which pages to prerender */
export const getStaticPaths = () => BRANDS.map((b) => `brand/${b.slug}`);

export default function BrandRoute() {
  const { slug } = useParams();
  const { hash } = useLocation();
  if (ALIASES[slug]) return <Navigate replace to={`/brand/${ALIASES[slug]}${hash}`} />;
  const brand = BRANDS.find((b) => b.slug === slug);
  if (!brand) return <NotFound />;
  return <Brand key={brand.slug} brand={brand} />; // key: a fresh page (and fresh animations) per brand
}

const SPICE = ["Mild", "A little heat", "Medium hot", "Hot"];
const startPrice = (p) => (p.sizes ? Math.min(...p.sizes.map((s) => s.price)) : p.price);
const vmark = (veg) => <span className={"vmark " + (veg ? "veg" : "nonveg")} role="img" aria-label={veg ? "Veg" : "Non-veg"}></span>;

function Brand({ brand }) {
  const scope = useRef(null);
  usePageMotion(scope);
  const no = String(BRANDS.indexOf(brand) + 1).padStart(2, "0");
  const featured = featuredBrands.find((f) => f.menu === brand.slug); // has Swiggy/Zomato links
  const orderMsg = (p, size, qty) => MSG.product(brand.name, p, size, qty);

  /* Filters + search */
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const list = brand.products.filter((p) =>
    (filter === "all" || (filter === "veg" && p.veg) || (filter === "nonveg" && !p.veg) || (filter === "best" && p.best)) &&
    (!query || (p.name + " " + p.desc + " " + (p.ingredients || []).join(" ")).toLowerCase().includes(query)));
  const FILTERS = [["all", "all"], ["veg", "veg"], ["nonveg", "non-veg"], ["best", "bestsellers"]];

  /* Dish detail with sizes, quantity and an order slip */
  const [cur, setCur] = useState(null);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const modal = usePanel({
    backdrop: true,
    onOpen: (t) => {
      const p = brand.products.find((x) => x.id === t.dataset.id);
      setCur(p); setSize(p.sizes ? p.sizes[1] : null); setQty(1);
      history.replaceState(history.state, "", "#" + p.id);
    },
    onClose: () => history.replaceState(history.state, "", location.pathname + location.search),
  });
  /* brand/slug#dishId opens that dish */
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1), btn = document.querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (!btn) return;
    const t = setTimeout(() => modal.open(btn), 300);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const p = cur, unit = p ? (size ? size.price : p.price) : 0;

  return (
    <>
      <Seo
        title={`${brand.name} menu | Food Mafiya, Puducherry`}
        description={`${brand.name}: ${brand.tagline}. Full menu with prices, ordered on WhatsApp${featured ? ", Swiggy or Zomato" : ""}.`}
        path={`brand/${brand.slug}`}
      >
        <link rel="preconnect" href="https://images.unsplash.com" />
      </Seo>

      <main id="main" ref={scope}>
        <section className="page-hero brand-hero" id="brandHero">
          <div className="wrap" style={{ display: "block", marginTop: 0 }}><nav className="crumbs" aria-label="Breadcrumb"><Link to="/">home</Link> / <Link to="/brands">brands</Link> / <span aria-current="page">{brand.name.toLowerCase()}</span></nav></div>
          <div className="wrap">
            <div className="logo-tile" style={{ "--bg": brand.bg }}><BrandLogo b={brand} alt={`${brand.name} logo`} lazy={false} /></div>
            <div>
              <div className="bh-chips">
                <span className="chip dark">{`No. ${no}`}</span>
                {brand.flagship && <span className="chip hot">flagship</span>}
                {brand.pureVeg && <span className="chip veg">pure veg</span>}
                {brand.comingSoon && <span className="chip hot">launching soon</span>}
                <span className="chip">{brand.category.toLowerCase()}</span>
              </div>
              <h1 {...words(brand.name)} />
              <p className="bh-tag">{brand.tagline}</p>
              <p className="ph-sub">{brand.about}</p>
              <div className="bh-facts">
                <div><small>Made for</small><b>{brand.focus}</b></div>
                <div><small>On the menu</small><b>{brand.menu}</b></div>
                <div><small>Offers</small><b>{brand.offers}</b></div>
              </div>
              <div className="ph-actions">
                <a className="pill pill-red" href="#menu"><span>see the menu</span> <Icon id="down" className="ic" /></a>
                {featured
                  ? <OrderButtons brand={featured} cls="pill pill-yellow" />
                  : <a className="pill pill-yellow" target="_blank" rel="noopener" href={waLink(MSG.askBrand(brand.name))}><span>ask on WhatsApp</span></a>}
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 24 }} id="menu" aria-label="Menu">
          <div className="wrap">
            <div className="shop-bar">
              <div className="tabs" id="pFilters" role="group" aria-label="Filter dishes">
                {FILTERS.map(([f, label]) => (
                  <button type="button" key={f} aria-pressed={String(filter === f)} data-f={f} onClick={() => setFilter(f)}>
                    {f === "veg" || f === "nonveg" ? <><span className={"vmark " + f} aria-hidden="true"></span>{label}</> : label}
                  </button>
                ))}
              </div>
              <label className="search"><Icon id="search" className="ic" aria-hidden="true" /><input id="q" type="search" placeholder="Search dishes" aria-label="Search dishes" onInput={(e) => setQuery(e.target.value.trim().toLowerCase())} /></label>
            </div>
            <div className="product-grid" id="products" aria-live="polite">
              {list.length ? list.map((p) => (
                <article className="product" key={p.id}>
                  <div className="pr-img">
                    <img {...imgProps(p.img, "(min-width: 1080px) 33vw, (min-width: 600px) 50vw, 100vw", [480, 700, 1000])} width="700" height="525" loading="lazy" alt={p.name} />
                    <div className="pr-tags">
                      {p.best && <span className="best">bestseller</span>}
                      {p.exclusive && <span>{`only at ${brand.short.toLowerCase()}`}</span>}
                      {p.sizes && <span>{`${p.sizes.length} sizes`}</span>}
                    </div>
                  </div>
                  <div className="pr-body">
                    <h3>{vmark(p.veg)}<button type="button" data-id={p.id} aria-haspopup="dialog" onClick={(e) => modal.open(e.currentTarget)}>{p.name}</button></h3>
                    <p>{p.desc}</p>
                    <div className="pr-foot">
                      <span className="price">{p.sizes && <small>from </small>}{rupee(startPrice(p))}</span>
                      <a className="wa-btn" target="_blank" rel="noopener" href={waLink(orderMsg(p, p.sizes ? p.sizes[1] : null, 1))} aria-label={`Order ${p.name} on WhatsApp`}><Icon id="wa" className="ic" aria-hidden="true" />order</a>
                    </div>
                  </div>
                </article>
              )) : <p className="empty">No dishes match that. Try another filter or search.</p>}
            </div>
          </div>
        </section>

        <section className="other-brands" aria-label="More from Food Mafiya">
          <p className="eyebrow">more from food mafiya</p>
          <Marquee id="otherBrands" speed={45}>
            {(copy) => BRANDS.filter((b) => b !== brand).map((b) => (
              <Link className="ob-pill" to={`/brand/${b.slug}`} style={{ "--bg": b.bg }} aria-label={b.name} key={b.slug} tabIndex={copy ? -1 : undefined}>
                {b.logo ? <BrandLogo b={b} lazy={false} /> : b.short.toLowerCase()}
              </Link>
            ))}
          </Marquee>
        </section>
      </main>

      {/* Dish detail */}
      <div className={"dish-modal" + (modal.isOpen ? " is-open" : "")} id="productModal" role="dialog" aria-modal="true" aria-labelledby="pmTitle" {...modal.panelProps}>
        <div className="dm-box" data-lenis-prevent-touch>
          <button className="icon-btn dm-close" type="button" data-close aria-label="Close"><Icon id="close" /></button>
          <div className="dm-media"><img id="pmImg" {...(p ? { ...imgProps(p.img, "(min-width: 960px) 490px, 100vw", [600, 900, 1200]), alt: p.name } : { alt: "" })} /></div>
          <div className="dm-body pm-body" id="pmBody">
            {p && <>
              <p className="eyebrow">{brand.name}</p>
              <h2 id="pmTitle">{vmark(p.veg)}{p.name}</h2>
              <p className="dm-desc">{p.desc}</p>
              <dl className="dm-facts">
                <div><dt>Serves</dt><dd>{size ? size.name : p.serves}</dd></div>
                <div><dt>Spice</dt><dd className="chilli-meter">{[1, 2, 3].map((n) => <svg key={n} className={n <= p.spice ? "on" : "off"} aria-hidden="true"><use href="#i-chilli" /></svg>)}<span className="sr-only">{SPICE[p.spice || 0]}</span></dd></div>
                <div><dt>Ready in</dt><dd>{p.time || "—"}</dd></div>
                <div><dt>Price</dt><dd>{rupee(unit)}</dd></div>
              </dl>
              {p.sizes && <><p className="pm-label">size</p><div className="sizes">{p.sizes.map((s, i) => <button type="button" key={s.name} data-size={i} aria-pressed={String(s === size)} onClick={() => setSize(s)}>{s.name}<b>{rupee(s.price)}</b></button>)}</div></>}
              {p.ingredients && <><p className="pm-label">what's inside</p><div className="ingredients">{p.ingredients.map((x) => <span className="chip" key={x}>{x}</span>)}</div></>}
              <p className="pm-label">quantity</p>
              <div className="qty">
                <button type="button" data-q="-1" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, Math.min(50, q - 1)))}>−</button>
                <output aria-live="polite">{qty}</output>
                <button type="button" data-q="1" aria-label="Increase quantity" onClick={() => setQty((q) => Math.max(1, Math.min(50, q + 1)))}>+</button>
              </div>
              <div className="slip" aria-label="Order summary">
                <div><span>{p.name + (size ? ` (${size.name})` : "")}</span><span>{`${qty} × ${rupee(unit)}`}</span></div>
                <div className="total"><span>Total</span><span>{rupee(unit * qty)}</span></div>
              </div>
              <a className="pill pill-red pill-block" target="_blank" rel="noopener" href={waLink(orderMsg(p, size, qty))}><Icon id="wa" className="ic" aria-hidden="true" /><span>send order on WhatsApp</span></a>
              {featured && <div className="bc-actions"><OrderButtons brand={featured} /></div>}
              <p className="pm-note">We'll reply with availability and delivery time.</p>
            </>}
          </div>
        </div>
      </div>
    </>
  );
}
