/* Full-screen mobile menu (js/main.js wireChrome).
   Fixed during the port: Tab stays inside the menu and its close button (the burger),
   and Esc closes it and puts focus back on the burger. */
import { Link } from "react-router-dom";
import { NAV } from "./nav.js";
import { Socials } from "./Bits.jsx";

export default function MobileMenu({ menu, onOrder }) {
  const { hidden, isOpen, close, ref } = menu;
  let i = 0;
  const item = () => ({ "--i": i++ });
  return (
    <div className={"mobile-menu" + (isOpen ? " is-open" : "")} id="mobileMenu" data-lenis-prevent-touch hidden={hidden} ref={ref}>
      <ul className="mm-links">
        <li><Link to="/" style={item()} onClick={() => close(false)}>home</Link></li>
        {NAV.map((n) => <li key={n.id}><Link to={n.to} state={n.state} style={item()} onClick={() => close(false)}>{n.label}</Link></li>)}
        <li><button type="button" className="mm-order" data-open-order style={item()} onClick={(e) => onOrder(e.currentTarget)}>order now</button></li>
      </ul>
      <div className="mm-social"><Socials /></div>
    </div>
  );
}
