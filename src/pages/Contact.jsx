/* Contact (contact.html): details, map, enquiry form -> WhatsApp */
import { useRef, useState } from "react";
import { site } from "../data/config.js";
import { BRANDS } from "../data/data.js";
import { waLink, MSG } from "../lib/whatsapp.js";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import Seo from "../components/Seo.jsx";

const CHECKS = {
  "c-name": (v) => v.trim().length > 1,
  "c-phone": (v) => v.replace(/\D/g, "").length >= 10,
  "c-msg": (v) => v.trim().length > 2,
};
const ENQUIRIES = ["Food order", "Bulk or party order", "Franchise", "Business partnership", "Feedback", "Careers"];

export default function Contact() {
  const scope = useRef(null), form = useRef(null);
  usePageMotion(scope);
  const a = site.address;
  const [bad, setBad] = useState({});
  const [note, setNote] = useState("Opens WhatsApp with your message filled in, ready to send.");

  const field = (id) => form.current.querySelector("#" + id);
  const validate = (id) => { const ok = CHECKS[id](field(id).value); setBad((s) => ({ ...s, [id]: !ok })); return ok; };
  const a11y = (id) => (id in bad ? { "aria-invalid": bad[id] ? "true" : "false", "aria-describedby": bad[id] ? id + "-err" : undefined } : {});
  const onSubmit = (e) => {
    e.preventDefault();
    const failed = Object.keys(CHECKS).filter((id) => !validate(id));
    if (failed.length) { field(failed[0]).focus(); return; }
    const d = Object.fromEntries(new FormData(form.current));
    window.open(waLink(MSG.contact(d)), "_blank", "noopener");
    setNote("WhatsApp opened with your message. Press send there and we'll reply soon.");
  };

  return (
    <>
      <Seo
        title="Contact | Food Mafiya, Puducherry"
        description="Contact Food Mafiya Hospitality in Puducherry for orders, bulk and party orders, franchise and business enquiries. WhatsApp +91 93442 34757."
        path="contact"
      />
      <main id="main" ref={scope}>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">contact</p>
            <h1 {...words("order, cater or partner with us")} />
            <p className="ph-sub">Food orders, bulk and party orders, franchise and business enquiries. WhatsApp gets the fastest reply.</p>
          </div>
          <svg className="doodle" aria-hidden="true" style={{ stroke: "var(--chilli)" }}><use href="#i-garlic" /></svg>
        </section>

        <section className="section" style={{ paddingTop: 24 }} aria-label="Contact details and form">
          <div className="wrap contact-grid">
            <div>
              <div className="info-list rise" id="infoList">
                <a className="info" href={waLink(MSG.hello)} target="_blank" rel="noopener"><span className="pt-ic"><svg aria-hidden="true"><use href="#i-wa" /></svg></span><span><small>WhatsApp · orders and enquiries</small><b>{site.phone}</b></span></a>
                <a className="info" href={`tel:${site.phoneHref}`}><span className="pt-ic"><svg aria-hidden="true"><use href="#i-phone" /></svg></span><span><small>Phone</small><b>{site.phone}</b></span></a>
                <a className="info" href={`mailto:${site.email}`}><span className="pt-ic"><svg aria-hidden="true"><use href="#i-mail" /></svg></span><span><small>Email</small><b>{site.email}</b></span></a>
                <div className="info"><span className="pt-ic"><svg aria-hidden="true"><use href="#i-map" /></svg></span><span><small>Kitchen</small><b>{`${a.street}, ${a.locality} ${a.postalCode}`}</b></span></div>
                <div className="info"><span className="pt-ic"><svg aria-hidden="true"><use href="#i-clock" /></svg></span><span><small>Hours</small><b>11:00 – 23:00, every day</b></span></div>
              </div>
              <div className="map">
                {/* TODO: replace the q= value with your full kitchen address */}
                <iframe loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Food Mafiya kitchen location on Google Maps" src="https://www.google.com/maps?q=Puducherry&output=embed"></iframe>
              </div>
            </div>

            <form className="card-form" id="contactForm" noValidate ref={form} onSubmit={onSubmit}>
              <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 32, letterSpacing: "-0.025em", lineHeight: 1.05 }}>send us a message</h2>
              <div className="row2">
                <div className="field"><label htmlFor="c-name">Name</label><input id="c-name" name="name" autoComplete="name" required {...a11y("c-name")} /><p className="err" id="c-name-err" hidden={!bad["c-name"]}>Please add your name</p></div>
                <div className="field"><label htmlFor="c-phone">Phone</label><input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required {...a11y("c-phone")} /><p className="err" id="c-phone-err" hidden={!bad["c-phone"]}>Please add a 10-digit phone number</p></div>
              </div>
              <div className="row2">
                <div className="field"><label htmlFor="c-email">Email <span className="opt">(optional)</span></label><input id="c-email" name="email" type="email" autoComplete="email" /></div>
                <div className="field"><label htmlFor="c-type">Enquiry</label>
                  <select id="c-type" name="type">{ENQUIRIES.map((o) => <option key={o}>{o}</option>)}</select></div>
              </div>
              <div className="field"><label htmlFor="c-brand">Brand</label><select id="c-brand" name="brand"><option value="">Any brand</option>{BRANDS.map((b) => <option key={b.slug}>{b.name}</option>)}</select></div>
              <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" rows="5" required {...a11y("c-msg")}></textarea><p className="err" id="c-msg-err" hidden={!bad["c-msg"]}>Please write a short message</p></div>
              <button className="pill pill-red pill-block" type="submit"><svg className="ic" aria-hidden="true"><use href="#i-wa" /></svg><span>send on WhatsApp</span></button>
              <p className="form-note" id="contactNote" role="status">{note}</p>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
