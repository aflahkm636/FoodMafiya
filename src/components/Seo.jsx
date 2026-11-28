/* Page <head> tags, written into the prerendered HTML by vite-react-ssg.
   Every page gets: title, description, canonical, Open Graph, Twitter, and the
   Organization + Restaurant JSON-LD built from src/data/config.js. */
import { Head } from "vite-react-ssg";
import { site, brands } from "../data/config.js";
import { at } from "../lib/format.js";

export function schema() {
  const a = site.address;
  const address = { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.locality, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": site.url + "#org", name: site.legalName, url: site.url, email: site.email, telephone: site.phone, logo: site.url + "assets/logos/foodmafiya.png", sameAs: [site.instagram, site.facebook], address },
    ...brands.map((b) => ({ "@type": "Restaurant", "@id": `${site.url}#${b.slug}`, name: b.name, description: b.line, image: at(b.photo, 1200),
      servesCuisine: b.cuisine, priceRange: "₹₹", address, telephone: site.phone, openingHours: site.hours,
      url: `${site.url}brand/${b.menu || b.slug}`, parentOrganization: { "@id": site.url + "#org" } })),
  ] };
}
/* "<" escaped so the JSON can never close the <script> tag */
const ld = () => JSON.stringify(schema()).replace(/</g, "\\u003c");

/* path: route without the leading slash ("" for home, "brands", "brand/umamie")
   ogTitle / ogDescription: only where the original had different share text (home, brands)
   themeColor: false on privacy/terms (the original pages had none) */
export default function Seo({ title, description, path = "", ogTitle, ogDescription, themeColor = true, noindex = false, children }) {
  const url = site.url + path;
  const image = site.url + "assets/og.png";
  const shareTitle = ogTitle || title, shareDesc = ogDescription || description;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {themeColor && <meta name="theme-color" content="#FBF4E8" />}
      {noindex && <meta name="robots" content="noindex" />}
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Food Mafiya" />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={shareDesc} />
      {!noindex && <meta property="og:url" content={url} />}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={shareDesc} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">{ld()}</script>
      {children}
    </Head>
  );
}
