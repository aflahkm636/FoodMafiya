/* Certificates & awards (awards.html): certificate cards, lightbox, licence numbers */
import { useRef, useState } from "react";
import { AWARDS, LICENSES } from "../data/data.js";
import { asset } from "../lib/format.js";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import { usePanel } from "../hooks/usePanel.js";
import FallbackImg, { Placeholder } from "../components/FallbackImg.jsx";
import { Icon } from "../components/Sprite.jsx";
import Seo from "../components/Seo.jsx";

const numberFor = (a) => (LICENSES.find((l) => l.label === a.number) || {}).value || "";

export default function Awards() {
  const scope = useRef(null);
  usePageMotion(scope);
  const [shown, setShown] = useState(null); // { a, src } for the lightbox
  const lb = usePanel({
    backdrop: true,
    onOpen: (t) => {
      const img = t.querySelector("img"); // gone if the image is missing (placeholder shown instead)
      setShown({ a: AWARDS[t.dataset.i], src: img ? img.src : null });
    },
  });
  const a = shown && shown.a;

  return (
    <>
      <Seo
        title="Certificates & awards | Food Mafiya, Puducherry"
        description="FSSAI licence, GST registration and the other certificates behind every Food Mafiya Hospitality kitchen in Puducherry."
        path="awards"
      />
      <main id="main" ref={scope}>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">certificates &amp; awards</p>
            <h1 {...words("licensed, registered and on record")} />
            <p className="ph-sub">The registrations behind every Food Mafiya kitchen. Tap a certificate to see it full size.</p>
          </div>
          <svg className="doodle" aria-hidden="true" style={{ stroke: "var(--leaf)" }}><use href="#i-leaf" /></svg>
        </section>

        <section className="section" style={{ paddingTop: 24 }} aria-label="Certificates">
          <div className="wrap">
            {/* Certificate images go in public/assets/awards/ (file names are listed in src/data/data.js under AWARDS).
                The frame is always 4:3 (.aw-frame in style.css, plus width/height here), so the layout never moves
                while an image or its "coming soon" placeholder loads. Any image shape is cropped to fit. */}
            <div className="award-grid rise" id="awards">
              {AWARDS.map((aw, i) => (
                <button className="award" type="button" data-i={i} aria-haspopup="dialog" key={aw.img} onClick={(e) => lb.open(e.currentTarget)}>
                  <span className="aw-frame"><FallbackImg src={asset(aw.img)} alt={aw.title} width="800" height="600" loading="lazy" icon="scroll" fallback="certificate image coming soon" /></span>
                  <span className="aw-body">
                    <span className="aw-kind">{aw.kind + (aw.year ? ` · ${aw.year}` : "")}</span>
                    <h3>{aw.title}</h3>
                    <p>{aw.by}</p>
                    {numberFor(aw) && <span className="aw-no">{`${aw.number} ${numberFor(aw)}`}</span>}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" aria-labelledby="licTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">registration numbers</p>
              <h2 id="licTitle" className="h2" data-lines {...words("all our numbers in one place")} />
            </div>
            <dl className="lic-grid" id="licGrid">
              {LICENSES.map((l) => <div key={l.label}><dt>{l.label}</dt><dd>{l.value}</dd></div>)}
            </dl>
          </div>
        </section>
        <div style={{ height: 96 }}></div>
      </main>

      <div className={"dish-modal lightbox" + (lb.isOpen ? " is-open" : "")} id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lbTitle" {...lb.panelProps}>
        <div className="dm-box" data-lenis-prevent-touch>
          <button className="icon-btn dm-close" type="button" data-close aria-label="Close"><Icon id="close" /></button>
          <div className="lb-img" id="lbImg">
            {a && (shown.src ? <img src={shown.src} alt={a.title} /> : <Placeholder icon="scroll" label="Certificate image coming soon" style={{ minHeight: 320 }} />)}
          </div>
          <div className="lb-cap"><p className="eyebrow" id="lbKind">{a ? a.kind : ""}</p><h2 id="lbTitle">{a ? a.title : ""}</h2><p className="aw-no" id="lbNo" style={{ marginTop: 10 }}>{a ? (numberFor(a) ? `${a.number} ${numberFor(a)}` : a.by) : ""}</p></div>
        </div>
      </div>
    </>
  );
}
