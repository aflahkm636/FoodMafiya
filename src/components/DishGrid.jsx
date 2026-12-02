/* Home "signature dishes" grid + its overlay (renderHome in js/main.js) */
import { useState } from "react";
import { Link } from "react-router-dom";
import { brands, dishes } from "../data/config.js";
import { imgProps } from "../lib/format.js";
import { usePanel } from "../hooks/usePanel.js";
import { OrderButtons } from "./Bits.jsx";
import { Icon } from "./Sprite.jsx";

const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));
const SPICE = ["mild", "a little heat", "medium hot", "hot"];
const Chilli = ({ on }) => <svg className={on ? "on" : "off"} aria-hidden="true"><use href="#i-chilli" /></svg>;

export function useDishModal() {
  const [dish, setDish] = useState(null);
  const panel = usePanel({ backdrop: true, onOpen: (t) => setDish(dishes.find((x) => x.id === t.dataset.dish)) });
  return { ...panel, dish };
}

export function DishGrid({ onOpen }) {
  return (
    <ul className="dish-grid" id="dishGrid">
      {dishes.map((d) => {
        const b = brandBySlug[d.brand];
        return (
          <li key={d.id}>
            <button className="dish-card" type="button" data-dish={d.id} aria-haspopup="dialog" onClick={(e) => onOpen(e.currentTarget)}>
              <span className="dc-photo">
                <img {...imgProps(d.photo, "(min-width: 960px) 33vw, (min-width: 600px) 50vw, 100vw", [480, 700, 1000])} width="700" height="700" loading="lazy" alt={d.alt} />
                <span className="badge"><Icon id="clock" className="ic" />{`ready in ${d.minutes} min`}</span>
              </span>
              <span className="dc-name">{d.name}<svg className="ic" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              <span className="dc-brand"><span className={"vmark " + (d.veg ? "veg" : "nonveg")} role="img" aria-label={d.veg ? "Vegetarian" : "Non-vegetarian"}></span>{`from ${b.name}`}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function DishModal({ dm }) {
  const d = dm.dish, b = d && brandBySlug[d.brand];
  const img = d ? { ...imgProps(d.photo, "(min-width: 960px) 490px, 100vw", [600, 900, 1200]), alt: d.alt } : { alt: "" };
  return (
    <div className={"dish-modal" + (dm.isOpen ? " is-open" : "")} id="dishModal" role="dialog" aria-modal="true" aria-labelledby="dmTitle" {...dm.panelProps}>
      <div className="dm-box" data-lenis-prevent-touch>
        <button className="icon-btn dm-close" type="button" data-close aria-label="Close"><Icon id="close" /></button>
        <div className="dm-media"><img id="dmImg" {...img} /></div>
        <div className="dm-body" id="dmBody">
          {d && <>
            <p className="eyebrow">signature dish</p>
            <h2 id="dmTitle">{d.name}</h2>
            <p className="dm-from">{`from ${b.name.toLowerCase()}`}</p>
            <p className="dm-desc">{d.desc}</p>
            <dl className="dm-facts">
              <div><dt>Spice level</dt><dd className="chilli-meter">{[1, 2, 3].map((n) => <Chilli key={n} on={n <= d.spice} />)}<span className="sr-only">{SPICE[d.spice]}</span></dd></div>
              <div><dt>Ready in</dt><dd>{`${d.minutes} min`}</dd></div>
              <div><dt>Type</dt><dd><span className={"vmark " + (d.veg ? "veg" : "nonveg")} aria-hidden="true"></span>{d.veg ? "Veg" : "Non-veg"}</dd></div>
              <div><dt>Kitchen</dt><dd>{b.name}</dd></div>
            </dl>
            <div className="bc-actions"><OrderButtons brand={b} cls="pill" /></div>
            <Link className="link-under" to={`/brand/${b.menu || b.slug}`}>{`see the full ${b.name} menu`}</Link>
          </>}
        </div>
      </div>
    </div>
  );
}
