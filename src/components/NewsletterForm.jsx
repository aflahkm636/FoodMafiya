/* Newsletter (renderHome in js/main.js). With no endpoint in config it opens an email instead. */
import { useRef, useState } from "react";
import { site } from "../data/config.js";

export default function NewsletterForm() {
  const form = useRef(null), email = useRef(null), consent = useRef(null);
  const [msg, setMsg] = useState({ text: "", cls: "news-msg" });
  const [invalid, setInvalid] = useState();
  const [busy, setBusy] = useState(false);
  const say = (text, ok) => setMsg({ text, cls: "news-msg " + (ok ? "ok" : "bad") });

  const onSubmit = async (e) => {
    e.preventDefault();
    const value = email.current.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) { setInvalid("true"); say("Please enter a valid email address.", false); email.current.focus(); return; }
    setInvalid("false");
    if (!consent.current.checked) { say("Please tick the box so we can email you.", false); consent.current.focus(); return; }
    setBusy(true);
    try {
      if (site.newsletterEndpoint) {
        const r = await fetch(site.newsletterEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email: value }) });
        if (!r.ok) throw new Error(r.status);
        say("You're in. Your 10% code is on its way to your inbox.", true);
      } else {
        location.href = `mailto:${site.email}?subject=${encodeURIComponent("Sign me up for offers")}&body=${encodeURIComponent("Please add " + value + " to the Food Mafiya offers list.")}`;
        say("Almost there. Send the email that just opened and we'll reply with your code.", true);
      }
      form.current.reset();
    } catch (err) { say("That didn't go through. Please try again in a minute.", false); }
    finally { setBusy(false); }
  };

  return (
    <form className="news-form" id="newsForm" noValidate ref={form} onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="nf-email">Email address</label>
      <input id="nf-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" required aria-describedby="nf-msg" aria-invalid={invalid} ref={email} />
      <button className="pill pill-red" type="submit" disabled={busy}><span>get my code</span></button>
      <label className="consent"><input type="checkbox" name="consent" id="nf-consent" required ref={consent} /> I agree to receive offers by email from Food Mafiya. I can unsubscribe any time.</label>
      <p className={msg.cls} id="nf-msg" role="status" aria-live="polite">{msg.text}</p>
    </form>
  );
}
