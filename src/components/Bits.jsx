/* Small shared pieces from js/main.js: socials row and Swiggy/Zomato buttons */
import { site } from "../data/config.js";
import { waLink, MSG } from "../lib/whatsapp.js";
import { Icon } from "./Sprite.jsx";

export function Socials({ style }) {
  return (
    <div className="socials" style={style}>
      <a href={site.instagram} target="_blank" rel="noopener" aria-label="Food Mafiya on Instagram"><Icon id="insta" /></a>
      <a href={site.facebook} target="_blank" rel="noopener" aria-label="Food Mafiya on Facebook"><Icon id="fb" /></a>
      <a href={waLink(MSG.hello)} target="_blank" rel="noopener" aria-label="Chat with Food Mafiya on WhatsApp"><Icon id="wa" /></a>
    </div>
  );
}

/* tabIndex: -1 inside a marquee's copy track */
export function OrderButtons({ brand, cls = "pill pill-sm", tabIndex }) {
  return (
    <>
      <a className={cls} href={brand.swiggy} target="_blank" rel="noopener" tabIndex={tabIndex}><span>Order on Swiggy</span></a>
      <a className={cls} href={brand.zomato} target="_blank" rel="noopener" tabIndex={tabIndex}><span>Order on Zomato</span></a>
    </>
  );
}
