/* Privacy policy (privacy.html). No animation or smooth scroll on this page, as before. */
import { site } from "../data/config.js";
import Seo from "../components/Seo.jsx";

export default function Privacy() {
  return (
    <>
      <Seo title="Privacy policy | Food Mafiya" description="How Food Mafiya Hospitality Pvt Ltd handles the details you share through this website." path="privacy" themeColor={false} />
      <main className="doc" id="main"><div className="wrap">
        <p className="eyebrow">legal</p>
        <h1>privacy policy</h1>
        {/* TODO: have this reviewed before launch */}
        <p>Food Mafiya Hospitality Pvt Ltd ("we") runs this website. This page explains what we collect and why.</p>
        <h2>what we collect</h2>
        <ul>
          <li>Catering enquiries: the name, phone number, event date, headcount and message you type. These go to us over WhatsApp only when you press send in WhatsApp.</li>
          <li>Offers list: your email address, only after you tick the consent box. It reaches us over WhatsApp only when you press send in WhatsApp.</li>
        </ul>
        <h2>how we use it</h2>
        <p>We use these details to reply to your enquiry and, if you joined the offers list, to email you offers. We don't sell or share them.</p>
        <h2>orders</h2>
        <p>Orders are placed on Swiggy or Zomato, and their own privacy policies apply to those orders.</p>
        <h2>your choices</h2>
        <p>To unsubscribe or have your details deleted, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <p>Last updated: November 2026</p>
      </div></main>
    </>
  );
}
