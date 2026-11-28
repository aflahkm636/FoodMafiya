/* Footer (js/main.js renderChrome) */
import { Link } from "react-router-dom";
import { site, brands } from "../data/config.js";
import { LICENSES } from "../data/data.js";
import { waLink, MSG } from "../lib/whatsapp.js";
import { Socials } from "./Bits.jsx";
import { useChrome } from "./ChromeContext.js";
import { CATERING } from "./nav.js";

const licenceText = () => LICENSES.slice(0, 2).map((l) => `${l.label} ${l.value}`).join(" · ") || `FSSAI ${site.fssai}`;

export default function Footer() {
  const { openOrder } = useChrome();
  const a = site.address;
  const order = (e) => { e.preventDefault(); openOrder(e.currentTarget); };
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col"><h2 className="foot-h">brands</h2><ul>
            {brands.map((b) => <li key={b.slug}><Link to={`/brand/${b.menu || b.slug}`}>{b.name}</Link></li>)}
            <li><Link to="/brands">all brands</Link></li></ul></div>
          <div className="foot-col"><h2 className="foot-h">company</h2><ul>
            <li><Link to={{ pathname: "/", hash: "#about" }}>about</Link></li>
            <li><Link to="/founder">our founder</Link></li>
            <li><Link to="/vision">vision</Link></li>
            <li><Link to="/awards">certificates &amp; awards</Link></li>
            <li><a href={`mailto:${site.email}?subject=${encodeURIComponent("Careers at Food Mafiya")}`}>careers</a></li>
            <li><Link to="/contact">contact</Link></li></ul></div>
          <div className="foot-col"><h2 className="foot-h">order</h2><ul>
            <li><a href="#" data-open-order onClick={order}>Swiggy</a></li>
            <li><a href="#" data-open-order onClick={order}>Zomato</a></li>
            <li><a href={waLink(MSG.order)} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><Link to={CATERING} state={{ smooth: true }}>catering &amp; bulk</Link></li></ul></div>
          <div className="foot-col foot-contact"><h2 className="foot-h">find us</h2>
            <address>
              <span>{`${a.street}, ${a.locality} ${a.postalCode}`}</span>
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address><Socials /></div>
        </div>
        <p className="wordmark" aria-hidden="true">food mafiya</p>
        <div className="legal">
          <span>{`© 2026 ${site.legalName}`}</span>
          <span>{licenceText()}</span>
          <span className="legal-links"><Link to="/privacy">privacy policy</Link><Link to="/terms">terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
