/* Our founder (founder.html) */
import { useRef } from "react";
import { waLink, MSG } from "../lib/whatsapp.js";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import { asset } from "../lib/format.js";
import FallbackImg from "../components/FallbackImg.jsx";
import Seo from "../components/Seo.jsx";

export default function Founder() {
  const scope = useRef(null);
  usePageMotion(scope);
  return (
    <>
      <Seo
        title="Our founder | Food Mafiya, Puducherry"
        description="Meet the founder of Food Mafiya Hospitality Pvt Ltd, the Puducherry group behind Umamie Multicuisine and eleven more food brands."
        path="founder"
      />
      <main id="main" ref={scope}>
        <section className="page-hero" aria-labelledby="fName">
          <div className="wrap founder-grid">
            <figure className="founder-photo reveal-img">
              {/* FOUNDER PHOTO: save it as public/assets/founder.jpg (portrait, 4:5, at least 880 x 1100) */}
              <FallbackImg src={asset("assets/founder.jpg")} alt="Founder of Food Mafiya Hospitality" width="880" height="1100" icon="people" fallback="founder photo coming soon" />
            </figure>
            <div className="founder-copy">
              <p className="eyebrow">our founder</p>
              {/* TODO: replace the name, title and bio with the founder's own */}
              <h1 id="fName" {...words("founder name")} />
              <p className="role">Founder &amp; Managing Director, Food Mafiya Hospitality Pvt Ltd</p>
              <p>Started Food Mafiya Hospitality to build food brands that each do one thing well, beginning with the full Umamie Multicuisine menu.</p>
              <p>Runs the kitchen, the menus and the brand plan behind all twelve brands, from Umamie and Biriyani &amp; More to Veg &amp; Co and Snack Bite.</p>
              <blockquote className="quote">"Every brand gets one job, and every plate gets the same care."<cite>Founder, Food Mafiya Hospitality</cite></blockquote>
              <div className="socials" style={{ color: "var(--ink)" }}>
                <a href="#" aria-label="Founder on LinkedIn"><svg><use href="#i-people" /></svg></a>
                <a href="#" aria-label="Founder on Instagram"><svg><use href="#i-insta" /></svg></a>
                <a href={waLink(MSG.founder)} id="fWa" target="_blank" rel="noopener" aria-label="Message the founder on WhatsApp"><svg><use href="#i-wa" /></svg></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" aria-labelledby="storyTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">the story so far</p>
              <h2 id="storyTitle" className="h2" data-lines {...words("from one menu to twelve brands")} />
            </div>
            <div className="milestones rise">
              <div className="milestone"><span className="tamil" aria-hidden="true">௧</span><h3>one menu</h3><p>Umamie Multicuisine opens with a full Indian, Chinese and continental menu.</p></div>
              <div className="milestone"><span className="tamil" aria-hidden="true">௨</span><h3>one job per brand</h3><p>The menu splits into brands for budget, biryani, pure veg, oil-free, combos and snacks.</p></div>
              <div className="milestone"><span className="tamil" aria-hidden="true">௩</span><h3>twelve brands</h3><p>Food Mafiya Hospitality Pvt Ltd now runs ten live brands, with two more on the way.</p></div>
            </div>
          </div>
        </section>
        <div style={{ height: 96 }}></div>
      </main>
    </>
  );
}
