/* Terms of use (terms.html). No animation or smooth scroll on this page, as before. */
import { site } from "../data/config.js";
import Seo from "../components/Seo.jsx";

export default function Terms() {
  return (
    <>
      <Seo title="Terms of use | Food Mafiya" description="Terms for using the Food Mafiya Hospitality Pvt Ltd website, offers and catering enquiries." path="terms" themeColor={false} />
      <main className="doc" id="main"><div className="wrap">
        <p className="eyebrow">legal</p>
        <h1>terms of use</h1>
        {/* TODO: have this reviewed before launch */}
        <h2>orders</h2>
        <p>Orders are placed and paid on Swiggy or Zomato, and their terms, prices and refund rules apply. Menu items, prices and timings on those apps can change without notice.</p>
        <h2>photos</h2>
        <p>Photos on this website show how dishes are served and may differ from what you receive.</p>
        <h2>offers</h2>
        <p>The 10% first-order offer applies to one direct order per customer and can't be combined with other offers. We can change or end it at any time.</p>
        <h2>catering</h2>
        <p>A catering booking is confirmed only after we agree a menu, a price and an advance payment with you.</p>
        <h2>contact</h2>
        <p>{`${site.legalName}, Puducherry. `}<a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p>Last updated: November 2026</p>
      </div></main>
    </>
  );
}
