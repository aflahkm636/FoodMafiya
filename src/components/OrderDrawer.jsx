/* "order now" drawer: a list of the 5 kitchens with Swiggy/Zomato, plus WhatsApp (js/main.js) */
import { useImperativeHandle } from "react";
import { brands } from "../data/config.js";
import { imgProps, accentVars } from "../lib/format.js";
import { waLink, MSG } from "../lib/whatsapp.js";
import { usePanel } from "../hooks/usePanel.js";
import { OrderButtons } from "./Bits.jsx";
import { Icon } from "./Sprite.jsx";

export default function OrderDrawer({ apiRef }) {
  const panel = usePanel();
  useImperativeHandle(apiRef, () => ({ open: panel.open }), [panel.open]);
  return (
    <aside className={"drawer" + (panel.isOpen ? " is-open" : "")} id="orderDrawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" data-lenis-prevent-touch {...panel.panelProps}>
      <div className="drawer-head">
        <h2 id="drawerTitle">order now</h2>
        <button className="icon-btn" type="button" data-close aria-label="Close"><Icon id="close" /></button>
      </div>
      <p className="drawer-sub">Pick a kitchen and order on the app you like.</p>
      <ul className="drawer-list">
        {brands.map((b) => (
          <li className="drawer-item" style={accentVars(b)} key={b.slug}>
            <img {...imgProps(b.photo, "72px", [160, 160, 240])} width="72" height="72" loading="lazy" alt="" />
            <div><h3>{b.name.toLowerCase()}</h3><p>{b.line}</p></div>
            <div className="bc-actions"><OrderButtons brand={b} /></div>
          </li>
        ))}
      </ul>
      <a className="drawer-wa" href={waLink(MSG.order)} target="_blank" rel="noopener"><Icon id="wa" className="ic" /> or order directly on WhatsApp</a>
    </aside>
  );
}
