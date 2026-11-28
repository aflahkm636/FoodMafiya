/* Logo + flags for the 12 menu brands (brands.html / brand.html) */
import { asset } from "../lib/format.js";

/* Logo image, or a styled text logo when the brand has none */
export function BrandLogo({ b, alt = "", lazy = true }) {
  return b.logo
    ? <img src={asset(b.logo)} alt={alt} loading={lazy ? "lazy" : undefined} />
    : <span className="text-logo">{b.short}<small>{b.sub || ""}</small></span>;
}

export function Flags({ b }) {
  return <>
    {b.flagship && <span className="flag">flagship</span>}
    {b.comingSoon && <span className="flag soon">launching soon</span>}
  </>;
}
