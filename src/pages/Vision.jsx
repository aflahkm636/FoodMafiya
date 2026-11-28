/* Vision & goals (vision.html) */
import { useRef } from "react";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import Seo from "../components/Seo.jsx";

/* TODO: every goal, milestone and target on this page is a draft. Edit to match your real plan */
const GOALS = [
  ["scroll", "clean kitchens", "Stay FSSAI compliant at every kitchen we open, with pure veg brands kept apart from meat and egg."],
  ["pan", "one job per brand", "Each brand serves one kind of customer and does not drift into the others' menus."],
  ["flame", "cooked to order", "Every dish is made when it's ordered, with fresh ingredients bought locally."],
  ["people", "grow our people", "Train cooks into chefs and kitchen staff into kitchen managers."],
  ["star", "same taste everywhere", "Written recipes and portion sizes, so a biryani tastes the same in every kitchen."],
  ["bag", "better packaging", "Move to recyclable, tamper-proof containers across all twelve brands."],
];
const TIMELINE = [
  ["2026", "now", "twelve brands live", ["Ten brands live, two launching soon", "Umamie Multicuisine as the premium flagship", "Orders on Swiggy, Zomato and WhatsApp"]],
  ["2027", "next year", "across the city", ["Three to five new kitchens covering all of Puducherry", "Our own ordering on this website", "Brands 11 and 12 fully live"]],
  ["2029", "year 3", "across the state", ["25 or more kitchens in several cities", "The first Umamie Multicuisine dine-in restaurant", "Franchises for the strongest brands", "A central kitchen to keep recipes consistent"]],
  ["2031", "year 5", "across south india", ["100 or more kitchens across South India", "Umamie Multicuisine as a restaurant chain", "Ready-to-cook packs and sauces from our own recipes"]],
];
const TARGETS = [["100+", "kitchens"], ["20+", "cities"], ["1,000+", "team members"], ["10M+", "meals served"]];

export default function Vision() {
  const scope = useRef(null);
  usePageMotion(scope);
  return (
    <>
      <Seo
        title="Vision & goals | Food Mafiya, Puducherry"
        description="Where Food Mafiya Hospitality is heading over the next three to five years: more kitchens, more cities and the same food."
        path="vision"
      />
      <main id="main" ref={scope}>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">goals &amp; vision</p>
            <h1 {...words("where food mafiya goes next")} />
            <p className="ph-sub">A brand for every kind of order, in more kitchens and more cities, without losing what makes each menu good.</p>
          </div>
          <svg className="doodle" aria-hidden="true"><use href="#i-anise" /></svg>
        </section>

        <section className="section" style={{ paddingTop: 24 }} aria-labelledby="goalsTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">what we hold to</p>
              <h2 id="goalsTitle" className="h2" data-lines {...words("six goals behind every brand")} />
            </div>
            <div className="goal-grid rise">
              {GOALS.map(([icon, h, p]) => (
                <div className="goal" key={h}><span className="pt-ic"><svg aria-hidden="true"><use href={"#i-" + icon} /></svg></span><h3>{h}</h3><p>{p}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" aria-labelledby="roadTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">roadmap</p>
              <h2 id="roadTitle" className="h2" data-lines {...words("the next three to five years")} />
            </div>
            <ol className="timeline rise">
              {TIMELINE.map(([year, when, h, items]) => (
                <li className="t-item" key={year}><p className="t-year">{year}<small>{when}</small></p><div><h3>{h}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="targetTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">targets for 2031</p>
              <h2 id="targetTitle" className="h2" data-lines {...words("what year five looks like")} />
            </div>
            <div className="targets rise">
              {TARGETS.map(([n, label]) => <div className="target" key={label}><b>{n}</b><span>{label}</span></div>)}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
