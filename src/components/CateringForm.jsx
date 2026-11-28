/* Catering form -> WhatsApp (renderHome in js/main.js). Same fields, checks and text. */
import { useEffect, useRef, useState } from "react";
import { waLink, MSG } from "../lib/whatsapp.js";

const CHECKS = {
  "cf-name": (v) => v.trim().length > 1,
  "cf-phone": (v) => v.replace(/\D/g, "").length >= 10,
  "cf-date": (v) => !!v,
  "cf-count": (v) => Number(v) >= 10,
};

export default function CateringForm() {
  const form = useRef(null);
  const [bad, setBad] = useState({});           // id -> true (invalid) / false (valid); absent = not checked yet
  const [minDate, setMinDate] = useState();     // set in the browser, so the prerendered page isn't stuck on the build date
  const [note, setNote] = useState("Opens WhatsApp with your details filled in. We usually reply within the hour.");

  useEffect(() => {
    const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    setMinDate(today.toISOString().slice(0, 10));
  }, []);

  const field = (id) => form.current.querySelector("#" + id);
  const validate = (id) => { const ok = CHECKS[id](field(id).value); setBad((s) => ({ ...s, [id]: !ok })); return ok; };
  const a11y = (id) => (id in bad ? { "aria-invalid": bad[id] ? "true" : "false", "aria-describedby": bad[id] ? id + "-err" : undefined } : {});
  const onBlur = (e) => e.target.value && validate(e.target.id);

  const onSubmit = (e) => {
    e.preventDefault();
    const failed = Object.keys(CHECKS).filter((id) => !validate(id));
    if (failed.length) { field(failed[0]).focus(); return; }
    const d = Object.fromEntries(new FormData(form.current));
    window.open(waLink(MSG.catering(d)), "_blank", "noopener");
    setNote("WhatsApp opened with your enquiry. Press send there and we'll get back to you.");
  };

  return (
    <form className="card-form" id="cateringForm" noValidate ref={form} onSubmit={onSubmit}>
      <h3>tell us about your event</h3>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" autoComplete="name" required onBlur={onBlur} {...a11y("cf-name")} />
        <p className="err" id="cf-name-err" hidden={!bad["cf-name"]}>Please add your name</p>
      </div>
      <div className="field">
        <label htmlFor="cf-phone">Phone</label>
        <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9+\s\-]{10,15}" onBlur={onBlur} {...a11y("cf-phone")} />
        <p className="err" id="cf-phone-err" hidden={!bad["cf-phone"]}>Please add a 10-digit phone number</p>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="cf-date">Event date</label>
          <input id="cf-date" name="date" type="date" required min={minDate} onBlur={onBlur} {...a11y("cf-date")} />
          <p className="err" id="cf-date-err" hidden={!bad["cf-date"]}>Please pick a date</p>
        </div>
        <div className="field">
          <label htmlFor="cf-count">Headcount</label>
          <input id="cf-count" name="headcount" type="number" min="10" inputMode="numeric" required onBlur={onBlur} {...a11y("cf-count")} />
          <p className="err" id="cf-count-err" hidden={!bad["cf-count"]}>Please add at least 10 guests</p>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-msg">Message <span className="opt">(optional)</span></label>
        <textarea id="cf-msg" name="message" rows="4" placeholder="Venue, veg/non-veg split, dishes you'd like"></textarea>
      </div>
      <button className="pill pill-red pill-block" type="submit"><span>send enquiry on WhatsApp</span></button>
      <p className="form-note" id="cateringNote" role="status">{note}</p>
    </form>
  );
}
