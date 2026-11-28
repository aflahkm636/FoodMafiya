/* Hero licence ticker: breaking-news style marquee of LICENSES (speed 55) */
import { LICENSES } from "../data/data.js";
import Marquee from "./Marquee.jsx";

export default function LicenceTicker() {
  if (!LICENSES.length) return <div className="ht-run" id="licenceTicker"></div>;
  return (
    <Marquee id="licenceTicker" className="ht-run" speed={55}>
      {() => LICENSES.map((l) => <span className="lt-item" key={l.label}>{l.label + " "}<b>{l.value}</b></span>)}
    </Marquee>
  );
}
