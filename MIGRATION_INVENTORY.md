# Food Mafiya: React migration inventory

Source audited: `projects/foodmafiya/` (9 HTML pages, `css/style.css` 712 lines, `js/config.js`, `js/data.js`, `js/main.js`).
This file is the checklist the React build is tested against. Status column: ✅ matches (or matches apart from a logged intentional difference, section 11), ➖ not applicable, ❌ differs.

---

## 0. Data counts (must match exactly)

| Item | Source | Count |
|---|---|---|
| Home brands (`FM.brands`) | config.js | 5: umamie, food-mafia, smokecut, veg-and-co, biriyani-and-more (`menu: "biriyanees"`, `formerly: "Snack Bite"`) |
| Home signature dishes (`FM.dishes`) | config.js | 6 |
| Section photos (`FM.photos`) | config.js | 7: hero, roar, source, cook, deliver, cta, catering |
| Menu brands (`BRANDS`) | data.js | 12 |
| Menu dishes (`BRANDS[].products`) | data.js | 58 (8, 6, 6, 6, 5, 5, 5, 5, 4, 4, 2, 2) |
| Dishes with sizes (`BIRYANI_SIZES`, 5 sizes each) | data.js | 6, all in `biriyanees` |
| Brand categories | data.js | 10, plus "All" = 11 tabs |
| Licences (`LICENSES`) | data.js | 6 |
| Certificates (`AWARDS`) | data.js | 5 |
| Vision goals / timeline / targets | vision.html (hard-coded) | 6 / 4 / 4 |
| Founder milestones | founder.html (hard-coded) | 3 |
| Home steps | index.html (hard-coded) | 3 (Tamil ௧ ௨ ௩) |

Menu brands in display order: 1 umamie (flagship, logo), 2 food-mafia (logo), 3 biriyanees "Biriyani & More" (logo), 4 veg-and-co (pure veg, logo), 5 smokecut (text logo), 6 veg-combos (pure veg), 7 nonveg-combos, 8 snack-bite, 9 fresh-veg-bites (pure veg), 10 fresh-meat-bite, 11 mafiya-sweets (launching soon), 12 chai-mafiya (launching soon).

---

## 1. Pages and sections, in order

Every page: SVG icon sprite → skip link → `header.nav` → `#mobileMenu` → `<main id="main">` → `footer.footer` → `#scrim` → `#orderDrawer` (all injected by `main.js renderChrome()`).

| Route now | `data-page` | Sections in order | Status |
|---|---|---|---|
| `index.html` | home | 1 hero (eyebrow, 2-line h1 "bold flavor / five kitchens", sub, order-now pill + 2 links, photo + sticker + 2 doodles, **licence ticker**) · 2 intro `#about` (word-fade text) · 3 brands `#brands` (5 cards) · 4 roar (photo + 3 points) · 5 steps (3 Tamil-numeral steps with photos) · 6 spice marquee · 7 signature dishes `#menu` (6 cards → dish modal) · 8 CTA "hungry yet?" · 9 catering `#catering` (copy + form) · 10 newsletter. Also `#dishModal`. | ✅ |
| `brands.html` | brands | page-hero · logo-row marquee (12) · "find the right menu" (11 tabs + grid of 12 cards) | ✅ |
| `brand.html?b=slug` | brand | brand-hero (crumbs, logo tile, chips, h1, tagline, about, 3 facts, actions) · menu `#menu` (4 filter tabs + search + product grid) · other-brands marquee (11). Also `#productModal`. | ✅ |
| `awards.html` | awards | page-hero · certificate grid (5) · "all our numbers in one place" licence `<dl>` (6) · 96px spacer. Also `#lightbox`. | ✅ |
| `vision.html` | vision | page-hero · 6 goals · timeline (2026, 2027, 2029, 2031) · 4 targets | ✅ |
| `founder.html` | founder | page-hero with founder grid (photo, name, role, 2 paras, quote, 3 social links) · 3 milestones · 96px spacer | ✅ |
| `contact.html` | contact | page-hero · info list (5) + Google Map · contact form | ✅ |
| `privacy.html` | legal | `.doc` (no page-hero) | ✅ |
| `terms.html` | legal | `.doc` (no page-hero) | ✅ |

---

## 2. Interactive behaviour

| # | Behaviour | Where | Details | Status |
|---|---|---|---|---|
| B1 | Navbar solid | main.js `wireChrome` | `.is-solid` when `scrollY > 80` (or `body[data-solid-nav="1"]`, which no page sets) | ✅ |
| B2 | Navbar hide | main.js | `.is-hidden` when `y > 240` and moving down > 2px; removed when moving up > 2px or `y <= 240`; frozen while the menu is open | ✅ |
| B3 | Active nav link | main.js `isCurrent` | `aria-current="page"` on the link whose id equals the page; `brand` page highlights "brands". Nav: brands, awards, vision, founder, catering (`index.html#catering`), contact | ✅ |
| B4 | Mobile menu | main.js | burger toggles; `hidden` removed then `.is-open` after 2 rAFs; `body.menu-open`; aria-expanded + label "Open/Close menu"; scroll lock; Esc closes; Tab trapped (in `document.body`); link click closes without focus restore; closes when resized wider than 1080px; hidden again after 450ms (0 if reduced motion); `--i` index set on each item for CSS stagger. Items: home + 6 nav + "order now" button + socials | ✅ |
| B5 | Order drawer | main.js `makePanel(#orderDrawer)` | opened by any `[data-open-order]` (nav pill, mobile "order now", hero pill, CTA pill, footer Swiggy/Zomato links); closes the mobile menu first. Content: 5 brand rows (72px photo, lowercase name, line, Order on Swiggy / Order on Zomato) + "or order directly on WhatsApp". **No cart, quantities or totals here** (those are in the brand-page dish modal, B12). Scrim click closes. | ✅ |
| B6 | Panel behaviour (drawer, dish modal, product modal, lightbox) | main.js `makePanel` | on open: remember trigger, `onOpen`, unhide panel + scrim, `.is-open` after 2 rAFs, lock scroll (`html{overflow:hidden}` + `lenis.stop()`), focus `[data-close]` after 60ms, Esc closes, Tab trapped in panel, scrim click closes. Backdrop click (target is the panel itself) closes only `.dish-modal` panels (dish modal, product modal, lightbox), not the drawer. On close: remove `.is-open`, re-hide after 600ms (0 if reduced motion), unlock, `onClose`, restore focus | ✅ |
| B7 | Marquee engine | main.js `buildMarquee` | content duplicated (2nd track `aria-hidden`, its links/buttons `tabindex=-1`); rAF loop, `x -= speed·dt·dir`, wraps in (-w, 0]; dt capped at 0.1s; pauses on hover/focus; pointer drag moves it; drag > 4px swallows the next click; native dragstart blocked; reduced motion runs at **0.35× speed** (does not stop) | ✅ |
| B8 | Hero licence ticker | main.js `renderHome` | `#licenceTicker`, speed 55, items `<span class="lt-item">{label} <b>{value}</b></span>` from all 6 LICENSES; label "licensed & registered" with receipt icon; `.ht-label::after` blink animation (off under reduced motion) | ✅ |
| B9 | Spice marquee | main.js | speed 70, `followScroll: true` (reverses when the page scrolls up); words: biriyani, smoked meats, multicuisine, pure veg, made in puducherry, each followed by `<i>•</i>` | ✅ |
| B10 | Logo-row marquee | brands.html | speed 40; 12 `.lr-card` links | ✅ |
| B11 | Brand category tabs | brands.html | "All" + 10 categories in first-appearance order, labels lowercase; default "All" (`aria-pressed=true`); click re-renders the grid instantly (**no transition**); card number `NO. 01`–`NO. 12` keeps the original index when filtered; `· PURE VEG` suffix; "view menu · N dishes" | ✅ |
| B12 | Brand page | brand.html | `?b=slug`, **unknown/missing slug falls back to `BRANDS[0]` (Umamie)**; `document.title` = `{name} menu | Food Mafiya, Puducherry`; description = `{name}: {tagline}. Full menu with prices, ordered on WhatsApp[, Swiggy or Zomato].`; "featured" = config brand whose `menu` equals the slug → Swiggy/Zomato pills (5 brands), otherwise "ask on WhatsApp" | ✅ |
| B13 | Dish filters + search | brand.html | filters all / veg / nonveg / best; search matches name + desc + ingredients, lowercase, trimmed; empty state "No dishes match that. Try another filter or search." | ✅ |
| B14 | Product modal | brand.html | opens from a dish-name button; default size = `sizes[1]` (Quarter), qty 1, clamped 1–50; size and qty buttons redraw and keep focus; slip shows `{qty} × {unit}` and Total; "send order on WhatsApp"; featured brands also get Swiggy/Zomato; **URL hash set to `#{productId}` on open, cleared on close; opening `brand.html?b=x#id` auto-opens that dish after 300ms** | ✅ |
| B15 | Card WhatsApp button | brand.html | each product card `.wa-btn` links the order message with default size `sizes[1]`, qty 1 | ✅ |
| B16 | Other-brands marquee | brand.html | speed 45; 11 `.ob-pill` (logo image or lowercase short name) | ✅ |
| B17 | Home dish modal | main.js | 6 dish cards → modal with photo, "signature dish", name, "from {brand lowercase}", desc, facts (spice chillies 1–3 + sr-only label, ready in, type, kitchen), Swiggy/Zomato pills, "see the full {brand} menu" link | ✅ |
| B18 | Catering form | main.js | fields name, phone, date (min = today, local time), headcount (≥10), message (optional); checks: name > 1 char, phone ≥ 10 digits, date set, headcount ≥ 10; validates on blur only if the field has a value; on submit shows errors (`aria-invalid`, `aria-describedby`, `.err` unhidden) and focuses the first bad field; success opens WhatsApp in a new tab and sets the note text | ✅ |
| B19 | Contact form | contact.html | name, phone, email (optional), enquiry type (6 options), brand (Any brand + 12 brand names), message; checks name > 1, phone ≥ 10 digits, message > 2; validates on submit only; success opens WhatsApp + note text | ✅ |
| B20 | Newsletter | main.js | email regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`, consent required, button disabled while sending; endpoint empty (it is) → `mailto:` umamiepondy@gmail.com; messages listed in §5 | ✅ |
| B21 | Certificate lightbox | awards.html | `.dish-modal.lightbox`; shows the image (or a placeholder if it is missing), kind, title, then "{number label} {value}" or the issuer | ✅ |
| B22 | Same-page anchors | main.js | clicks on `a[href*="#"]` for the current path scroll via Lenis (`offset -20, duration 1.2`) or `scrollIntoView` (smooth, auto if reduced motion); `history.replaceState` with the hash. On load with a hash, Lenis jumps to it (immediate, offset -20, after 50ms) | ✅ |
| B23 | Magnetic buttons | main.js | `.magnetic` (nav order pill, hero pill, CTA pill), fine pointers only; `gsap.quickTo` x/y, 0.5s power3.out; pull = offset × 0.25 (x), × 0.35 (y); reset on leave | ✅ |
| B24 | Skip link | main.js | "Skip to content" → `#main` | ✅ |

---

## 3. Motion (GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13)

Global gates: all GSAP and Lenis code is skipped if GSAP/ScrollTrigger fail to load **or** `prefers-reduced-motion: reduce`. `lowEnd` = `hardwareConcurrency ≤ 4` or `deviceMemory ≤ 3` or `saveData`. Content is never hidden by CSS before JS runs.
**privacy.html and terms.html load no GSAP or Lenis at all**, so they get native scrolling and no animation.

| # | Target | Tween | Trigger / timing | Status |
|---|---|---|---|---|
| M1 | Lenis | `new Lenis({ lerp: 0.1, smoothWheel: true })`; `lenis.on("scroll", ScrollTrigger.update)`; `gsap.ticker.add(t => lenis.raf(t*1000))`; `gsap.ticker.lagSmoothing(0)` | not on low-end devices | ✅ |
| M2 | Hero timeline (defaults `ease: power3.out`) | `.hero-title .line > span` from `yPercent:110`, 1.1s, stagger 0.12 · `.hero .eyebrow, .hero-sub, .hero-actions` from `y:24, opacity:0`, 0.8s, stagger 0.08, at `-=0.8` · `.hero-photo` from `clipPath: inset(12% 12% 12% 12% round 40px)`, 1.3s, `expo.out`, at 0.1 · `.hero-photo img` from `scale:1.35`, 1.6s, `expo.out`, at 0.1 · `.hero-sticker` from `scale:0, rotate:-40`, 0.9s, `back.out(1.6)`, at 0.7 · `.hero-ticker` from `yPercent:100, opacity:0`, 0.8s, at 0.6 | on load | ✅ |
| M3 | Hero sticker spin | to `rotate:350`, `ease:none` | trigger `.hero`, `top top` → `bottom top`, scrub true; not on low-end | ✅ |
| M4 | Inner page h1 | words wrapped in `.mask > span`; from `yPercent:110`, 1s, power3.out, stagger 0.07 | on load, every `.page-hero h1` (includes brand page and founder) | ✅ |
| M5 | Inner page hero copy | `.page-hero .eyebrow, .ph-sub, .ph-actions` from `y:20, opacity:0`, 0.8s, power3.out, stagger 0.08, delay 0.2 | on load (runs once per h1; one h1 per page) | ✅ |
| M6 | `[data-lines]` headings | words wrapped in masks; from `yPercent:110`, 0.9s, power3.out, stagger 0.06 | trigger the heading, `top 88%`, once | ✅ |
| M7 | Intro `[data-words]` | words wrapped in `.w`; fromTo opacity 0.15 → 1, stagger 0.05, ease none | trigger intro, `top 80%` → `bottom 45%`, scrub true | ✅ |
| M8 | `.reveal-img` figures (not the hero) | figure from `opacity:0`, 1s, power2.out · img fromTo scale 1.26 → 1.14 if parallax (else 1.1 → 1), 1.4s, expo.out | trigger figure, `top 90%`, once | ✅ |
| M9 | `[data-parallax]` images (hero, roar, CTA) | fromTo `yPercent:-6` → `6`, ease none | trigger closest `figure, section`, `top bottom` → `bottom top`, scrub true; not on low-end | ✅ |
| M10 | Card groups `FM_RISE` | from `y:40, opacity:0`, 0.8s, power3.out, stagger 0.06, `clearProps: transform,opacity` | trigger parent, `top 88%`, once. Selectors: `#brandGrid > li`, `#dishGrid > li`, `.points li`, `.rise > *` (awards grid, vision goals/timeline/targets, founder milestones, contact info list) | ✅ |
| M11 | `.tamil` numerals | from `yPercent:40, opacity:0`, 1.1s, power3.out | each, `top 92%`, once | ✅ |
| M12 | Footer `.wordmark` | from `yPercent:60, opacity:0`, 1.2s, power3.out | `top 98%`, once | ✅ |
| M13 | Refresh | `ScrollTrigger.refresh()` on window `load` | — | ✅ |
| M14 | CSS motion | pill fill sweep, card hovers, drawer slide (`translateX(100%)`, .6s), modal rise (`translateY(48px)`), scrim fade .5s, mobile-menu stagger; under reduced motion all CSS transitions → .01ms, parallax transform none | style.css | ✅ |

---

## 4. Storage, URL params, hashes, globals

| Kind | Value | Status |
|---|---|---|
| localStorage / sessionStorage | **None used anywhere** | ✅ |
| Query param | `brand.html?b={slug}` (12 slugs from `BRANDS`; home cards and footer link to the `menu` slug, e.g. `biriyanees`) | ✅ |
| Hashes | `#main` (skip), `#about`, `#brands`, `#menu`, `#catering`, `#top` on home; `#menu` on brand page; `#{productId}` (e.g. `#bi3`) deep-links a dish modal | ✅ |
| Globals | `window.FM` (config), `LICENSES`, `BRANDS`, `AWARDS`, `IMG`, `U`, `BIRYANI_SIZES` (top-level `const`), `window.FMX` (helpers), `window.FM_PAGE` (page script), `window.FM_RISE`, `window.fmPlaceholder` | ➖ replaced by ES modules (src/data, src/lib); no globals |
| Inline `onclick` | **None** (all handlers use addEventListener) | ✅ |

---

## 5. External links and exact message text

WhatsApp format: `https://wa.me/919344234757?text={encodeURIComponent(msg)}` (number from `site.whatsapp`). `\n` line breaks.

| Where | Message | Status |
|---|---|---|
| Socials WhatsApp icon (nav menu, footer), contact info card | `Hi Food Mafiya` | ✅ |
| Footer "WhatsApp", drawer "or order directly on WhatsApp" | `Hi Food Mafiya, I'd like to place an order` | ✅ |
| Brand page, non-featured brand | `Hi Food Mafiya, I'd like to order from {brand.name}` | ✅ |
| Product order (card + modal) | `Hi Food Mafiya, I'd like to order:` / `` / `*{name}*[ ({size})]` / `Brand: {brand}` / `Type: Veg|Non-veg` / `Price: ₹{unit}` / `Quantity: {qty}` / `Total: ₹{unit×qty}` / `` / `Please confirm availability and delivery` (₹ uses `en-IN` grouping) | ✅ |
| Catering form | `*Catering / bulk order enquiry*` / `` / `Name: …` / `Phone: …` / `Event date: {YYYY-MM-DD}` / `Headcount: …` / (if message: `\n{message}`, else an empty last line) | ✅ |
| Contact form | `*Website enquiry*` / `` / `Name: …` / `Phone: …` / [`Email: …`] / `Enquiry: …` / [`Brand: …`] / `` / `{message}` | ✅ |
| Founder WhatsApp icon | `Hi, I'd like to get in touch with the founder of Food Mafiya` | ✅ |
| Success notes | catering: "WhatsApp opened with your enquiry. Press send there and we'll get back to you." · contact: "WhatsApp opened with your message. Press send there and we'll reply soon." | ✅ |

Other links:

| Link | Pattern | Status |
|---|---|---|
| Swiggy | `https://www.swiggy.com/search?query={encodeURIComponent(name + " Puducherry")}` (placeholder until real outlet links) | ✅ |
| Zomato | `https://www.zomato.com/pondicherry/restaurants?q={encodeURIComponent(name)}` (guessed pattern) | ✅ |
| All Swiggy/Zomato/WhatsApp/social links | `target="_blank" rel="noopener"` | ✅ |
| Google Map | `<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Puducherry&output=embed">` | ✅ |
| Instagram / Facebook | `https://www.instagram.com/`, `https://www.facebook.com/` (placeholders) | ✅ |
| Founder LinkedIn / Instagram icons | `href="#"` (placeholders) | ✅ |
| Phone | `tel:+919344234757` | ✅ |
| Email | `mailto:umamiepondy@gmail.com`; careers `?subject=Careers%20at%20Food%20Mafiya`; newsletter `?subject=Sign me up for offers&body=Please add {email} to the Food Mafiya offers list.` | ✅ |
| Newsletter messages | invalid email "Please enter a valid email address." · no consent "Please tick the box so we can email you." · endpoint OK "You're in. Your 10% code is on its way to your inbox." · mailto "Almost there. Send the email that just opened and we'll reply with your code." · error "That didn't go through. Please try again in a minute." | ✅ |

---

## 6. SEO per page

Shared on all 9 pages: `charset`, `viewport` (`width=device-width, initial-scale=1, viewport-fit=cover`), favicon `assets/logos/umamie.png`, Google Fonts. `theme-color #FBF4E8` on all except privacy/terms. `og:image https://www.foodmafiya.in/assets/og.png` on all except privacy/terms.

| Page | `<title>` | Description | Extra tags |
|---|---|---|---|
| home | Food Mafiya \| Five cloud kitchens in Puducherry | Food Mafiya Hospitality runs five kitchens in Puducherry: Umamie Multicuisine, Food Mafia, Smokecut & Co, Veg & Co and Biriyani & More. Order on Swiggy or Zomato, or book catering. | canonical `https://www.foodmafiya.in/`, og:type website, og:site_name Food Mafiya, og:title "Food Mafiya \| Bold flavor, made in Pondy", og:description "Five kitchens, one Puducherry family. Biryani, smoked meats, multicuisine and pure veg, on Swiggy and Zomato.", og:image:width 1200, og:image:height 630, og:locale en_IN, twitter:card summary_large_image; hero image preload |
| brands | All 12 brands \| Food Mafiya, Puducherry | Every Food Mafiya kitchen in one place: Umamie Multicuisine, Food Mafia, Biriyani & More, Veg & Co, Smokecut & Co, combos, snacks and more. Open a brand to see its full menu. | og:title "All 12 Food Mafiya brands", og:description "Open a brand to see its full menu and order on WhatsApp, Swiggy or Zomato." |
| brand | static: Menu \| Food Mafiya, Puducherry → JS: `{name} menu \| Food Mafiya, Puducherry` | static: "Full menu with prices. Send any dish to Food Mafiya on WhatsApp, or order on Swiggy and Zomato." → JS per brand (B12) | — (crawlers without JS only see the static values) |
| awards | Certificates & awards \| Food Mafiya, Puducherry | FSSAI licence, GST registration and the other certificates behind every Food Mafiya Hospitality kitchen in Puducherry. | — |
| vision | Vision & goals \| Food Mafiya, Puducherry | Where Food Mafiya Hospitality is heading over the next three to five years: more kitchens, more cities and the same food. | — |
| founder | Our founder \| Food Mafiya, Puducherry | Meet the founder of Food Mafiya Hospitality Pvt Ltd, the Puducherry group behind Umamie Multicuisine and eleven more food brands. | — |
| contact | Contact \| Food Mafiya, Puducherry | Contact Food Mafiya Hospitality in Puducherry for orders, bulk and party orders, franchise and business enquiries. WhatsApp +91 93442 34757. | — |
| privacy | Privacy policy \| Food Mafiya | How Food Mafiya Hospitality Pvt Ltd handles the details you share through this website. | no theme-color, no og:image |
| terms | Terms of use \| Food Mafiya | Terms for using the Food Mafiya Hospitality Pvt Ltd website, offers and catering enquiries. | no theme-color, no og:image |

JSON-LD (`main.js addSchema`, appended to `<head>` by JS on **every page, including privacy/terms**; identical everywhere):

```
{ "@context": "https://schema.org", "@graph": [
  { "@type": "Organization", "@id": "{url}#org", name: legalName, url, email, telephone: phone,
    logo: "{url}assets/logos/foodmafiya.png", sameAs: [instagram, facebook], address },
  ...5 × { "@type": "Restaurant", "@id": "{url}#{slug}", name, description: line,
    image: "{photo}?auto=format&fit=crop&w=1200&q=70", servesCuisine: cuisine, priceRange: "₹₹",
    address, telephone: phone, openingHours: hours,
    url: "{url}brand.html?b={menu||slug}", parentOrganization: { "@id": "{url}#org" } } ] }
address = { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, postalCode, addressCountry }
```

Fonts: most pages load Bricolage Grotesque `opsz,wght@12..96,600;12..96,800` + DM Sans `opsz,wght@9..40,400;9..40,500;9..40,700`, `display=swap`. Home and founder also load Catamaran 800 subset to `௧௨௩` (`&text=`). Privacy/terms load a smaller set (Bricolage 800, DM Sans 400/700).

---

## 7. Missing images

| Image | Current behaviour |
|---|---|
| `assets/founder.jpg` (not present) | `<img data-fallback="founder photo coming soon" data-icon="people">`; on error (or already broken at boot) it is replaced with `<div class="ph"><svg><use href="#i-people"/></svg><span>founder photo coming soon</span></div>` |
| `assets/awards/*.jpg` (folder empty) | same, label "certificate image coming soon", icon `scroll`; the lightbox then shows a 320px-high `.ph` "Certificate image coming soon" |
| Unsplash photos | no fallback (browser broken-image) |
| Logos | brands without `logo` render a `.text-logo` (short name + `sub`) |

---

## 8. Bugs and oddities found in the original (not fixed; listed for your decision)

1. **Unknown brand slug shows Umamie.** `brand.html?b=nonsense` silently renders the Umamie menu instead of a "not found" page. The port keeps this unless you say otherwise.
2. **"catering" nav link reloads the home page.** The link is `index.html#catering`; when the home page is opened as `/`, the path check (`/index.html` ≠ `/`) fails, so the browser does a full reload instead of a smooth scroll.
3. **Mobile menu focus trap is too wide.** It traps Tab inside `document.body`, not the menu, so keyboard focus can move to page content hidden behind the menu.
4. **SEO tags are uneven.** Only home has canonical, og:title/description, og:type and twitter:card; brands has og:title/description; other pages only have og:image; privacy/terms have neither theme-color nor og:image. The brand page's title and description are set by JavaScript, so link previews of a brand page show the generic "Menu | Food Mafiya" text.
5. **JSON-LD only exists after JavaScript runs.** Crawlers that don't run JS see no structured data.
6. **Domain is a placeholder.** `https://www.foodmafiya.in/` is a TODO, so canonical, og:image and JSON-LD URLs point at a domain that may not be yours.
7. **Brands page tabs don't animate.** Filtering replaces the grid instantly, and the cards have no rise animation (they are not inside `.rise`).
8. **Hero sticker rotation.** The intro tween animates `rotate` from -40 to 0 while a scrubbed tween drives `rotate` to 350 on the same element, so if the page loads already scrolled the sticker can jump.
9. **Newsletter "Almost there" message** shows even if no email app opens.
10. **Favicon** is the Umamie logo, not the Food Mafiya logo.
11. **Zomato link pattern is guessed** and Swiggy links are searches, not outlet pages (placeholders).
12. **Marquee loops never stop** (rAF + window listeners). Harmless on separate pages; in a single-page app they must be cancelled on route change or they would leak.

---

## 9. Decisions I need from you before porting

| # | Question | My default if you say "OK" |
|---|---|---|
| D1 | Prerenderer | **vite-react-ssg**: it prerenders every route, including the 12 `/brand/:slug` pages, to static HTML through `getStaticPaths`, and it keeps the plain Vite + React Router setup you asked for. React Router 7's own prerender needs its framework mode, which replaces that setup. |
| D2 | Meta tags | vite-react-ssg's built-in `<Head>` component, which comes with the package, so nothing extra to install. I'll confirm this when I install it. |
| D3 | SEO tags (bug 4) | Keep them **identical** per page, as asked. The brand pages get their JS title/description baked into the HTML, because that is what the page shows today. |
| D4 | JSON-LD Restaurant `url` | Change `brand.html?b=x` to the new `/brand/x` route (the old URL would only redirect). Content otherwise identical. |
| D5 | Privacy/terms motion | Keep them as they are now: no Lenis and no GSAP animations on those two routes (Lenis is stopped there). |
| D6 | Fonts | One `index.html` loads the superset (all weights + Catamaran subset), because every route shares one HTML shell. Rendering is unchanged. |
| D7 | Hosting | **Which host do you use?** (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger/cPanel, other). I'll add that host's redirect and 404 config next to the stub files. |
| D8 | Bugs 1–3 | Keep as-is (port, not fix) unless you want them fixed. |
| D9 | Extra dependencies | Only those you listed: `react`, `react-dom`, `react-router-dom`, `vite`, `@vitejs/plugin-react`, `gsap`, `@gsap/react`, `lenis`, `vite-react-ssg`. No others. |

---

## 10. Decisions (approved 2026-11-28)

| # | Decision |
|---|---|
| D1 | vite-react-ssg 0.9.2. It supports React Router **6** only, so the router is react-router-dom 6.30.6 (latest v6), not v7. |
| D2 | Head tags through vite-react-ssg's `<Head>` (react-helmet-async, bundled with it). |
| D7 | Host undecided (Cloudflare Pages, Netlify or Vercel). The build is host-neutral: `dist/404.html`, `dist/_redirects`, `dist/vercel.json`, plus `netlify.toml` and `vercel.json` in the project for Git builds. No stubs for old `.html` URLs (the site was never live). |
| Versions | react / react-dom 19.3.1, react-router-dom 6.30.6, vite 8.3.8, @vitejs/plugin-react 6.3.0, gsap 3.12.5, @gsap/react 2.1.2, lenis 1.1.13, vite-react-ssg 0.9.2 (all exact; vite 8.4.0 was skipped because it was released 2 days ago) |

## 11. Intentional differences (logged as asked)

| # | Difference | Why |
|---|---|---|
| I1 | URLs: `/brands`, `/brand/{slug}`, `/awards`… instead of `brands.html`, `brand.html?b={slug}`… | React routes. JSON-LD Restaurant `url` now `{site.url}brand/{slug}` (D4). |
| I2 | Every page has a canonical link, og:type/site_name/title/description/url/image (+ width/height)/locale and twitter:card/title/description/image, all with `assets/og.png` and the page's own title/description. Home and brands keep their own share titles. JSON-LD is in the prerendered HTML of every page. | Approved SEO addition. Nothing visible changes. |
| I3 | Brand pages: title and description are baked into each brand's HTML file. | Was set by JavaScript only. |
| I4 | Unknown `/brand/{slug}` shows the 404 page (link to /brands); old slugs in `ALIASES` redirect to the new slug. | Bug 1 fix. |
| I5 | "catering" links (nav, mobile menu, footer "catering & bulk") scroll smoothly through Lenis on the home page; from any other page they open home and then scroll smoothly to #catering. | Bug 2 fix. |
| I6 | Mobile menu: Tab/Shift+Tab loop inside the menu and its close button (the burger); Esc closes and focuses the burger. | Bug 3 fix. The burger is included so keyboard users can still reach the close button. |
| I7 | New 404 page (built from existing classes: page-hero, eyebrow, ph-sub, ph-actions, pill, link-under), one wording for every missing address ("this page isn't on the menu") with links to /brands and home. Has `noindex`, no canonical. Served with HTTP status 404. | The original had no 404 page. |
| I8 | Fonts: every page loads the full set (Bricolage 600/800, DM Sans 400/500/700, Catamaran ௧௨௩ subset). Privacy/terms used a smaller set before. | One HTML shell for all routes. Only visible effect: on privacy/terms the nav links now use real DM Sans 500 like every other page (the original fell back to 400 there; see bug 14). |
| I9 | Image paths in the data files (`assets/...`) are served from `/assets/...`. | Routes are nested now (`/brand/umamie`). The data files keep the same values. |
| I11 | Every page preloads the React runtime chunk (`<link rel="modulepreload">`). | Performance only; nothing visible. |
| I10 | On a route change the page jumps to the top (or to the `#hash`), and Lenis re-measures the page height before any scroll. | SPA navigation. Without the re-measure, Lenis stopped short at the previous page's height (found and fixed in testing). |

## 12. Checkpoint 1 test log (layout + Home), 2026-11-28

Original served with `serve.js` on :5500, React `dist/` served with a host-like static server on :4173 (`/x` → `x.html`, unknown → `404.html` with status 404, `_redirects` applied). Headless Edge via puppeteer-core (test tooling lives in the scratchpad, not in the project).

| Check | Result |
|---|---|
| Full-page screenshots at 375 / 768 / 1024 / 1440 | Page heights identical at every width (13509 / 13107 / 9996 / 11339 px). Pixel diff 0.006–0.015%. Every differing pixel is compression noise inside Unsplash photos (two separate downloads); no text, spacing, colour or layout differences. |
| Console | No errors or warnings on either site (production build and `npm run dev` with StrictMode). |
| Licence ticker | 6 items + 6 copies, moves, same speed. |
| Drawer | Open/close, focus to close button, Esc, scrim click, focus return, scroll lock: identical to original. |
| Dish modal | Content, image, 2 chillies for biryani, focus, backdrop close: identical (link is `/brand/biriyanees` instead of `brand.html?b=biriyanees`, I1). |
| Catering form | Same 4 errors, focus on first bad field, aria-invalid/describedby, min date, byte-identical WhatsApp URL, same note. |
| Newsletter | Same messages and classes. |
| `#brands` anchor | Smooth scroll lands 20px below the top in both, hash set. |
| Catering link | Home: smooth scroll to #catering (both). From the 404 page: opens home and scrolls to #catering (I5). |
| Mobile menu | Same open state, classes, label; Esc closes and focuses the burger. Tab now loops inside (I6); the original let focus escape to the page. |
| Route changes | 4 rounds of home ↔ 404 with back/forward: ScrollTrigger count stays constant (no duplicates); scroll resets. |
| StrictMode (dev) | Headings split once (no nested masks), no warnings. |
| Reduced motion | No Lenis, no word masks, ticker still moves slowly. |
| Prerendered HTML | `dist/index.html` and `dist/404.html` contain title, description, canonical (home), OG/Twitter tags and JSON-LD; `<meta charset>` is first in `<head>`. |

**Found and fixed during the port (React-only problems, not in the original):** marquee animation frame could run once after its page unmounted (null ref error); Lenis stopped short when scrolling to a hash on a taller page after navigation (I10).

## 13. Final test log (all pages), 2026-11-28

Same setup as section 12. Screenshots, diffs and Lighthouse reports are in `_compare/<page>/` and `_compare/lighthouse/` (ignored by git).

**Screenshots (full page, 375 / 768 / 1024 / 1440 px).** Page height is identical at every width on every page. Remaining pixel differences are only compression noise inside Unsplash photos and, on Brands, one logo-row card caught mid-way through its hover transition.

| Page | Max pixel diff | Notes |
|---|---|---|
| Home | 0.018% | photo noise only |
| Brands | 0.146% (1024) / 0% (1440) | logo-row card hover timing only |
| 12 × brand pages | ≤ 0.04% | photo noise only; 1440 and 768 mostly 0% |
| Awards | 0% | identical |
| Vision | 0% | identical (a first run caught the original mid-animation; re-run 0%) |
| Founder | 0% | identical |
| Contact | 0% | identical, map included |
| Privacy / Terms | 0% at 375–1024; 0.09% at 1440 | nav links: real DM Sans 500 in React, fallback 400 in the original (I8, bug 14) |

**Behaviour (run on both sites, results compared field by field).**

| Check | Result |
|---|---|
| 12 brand pages: hero chips, title, description, action links | 12/12 identical |
| Product cards: name, price, tags, card WhatsApp link | 12/12 identical (58 dishes) |
| Filters (veg / non-veg / bestsellers / all), search, empty message | 12/12 identical |
| Dish popup on every brand: open, size → Full (biriyanees), qty 1 → 3, slip, total, WhatsApp message, Swiggy/Zomato, image, focus, qty floor 1, hash set/cleared | 12/12 identical (e.g. "Biriyanees Special Ghee Roast Biryani (Full) 3 × ₹389 = ₹1,167") |
| Deep link `/brand/biriyanees#bi3` | opens the dish popup in both |
| Unknown brand `/brand/nope` | React: 404 page, HTTP 404, link to /brands (I4). Original: Umamie menu, HTTP 200 |
| Alias `/brand/biriyani-and-more` | direct visit: 301 → /brand/biriyanees; in-app with `#bi1`: redirects and opens the dish |
| Other-brands marquee navigation | new brand renders, scroll at top, animation runs once (no nested masks) |
| Brands tabs (initial, Pure Veg, Combos, Desserts, Multicuisine, All) | identical pressed state, cards, numbering and links |
| Awards lightbox (placeholder, Esc, backdrop, focus return, scroll lock, licence text) | identical; with a real image added, the card and lightbox show it |
| Contact: info cards, enquiry/brand options, map embed (loads Google Maps), validation, WhatsApp with and without optional fields, note | identical |
| Founder WhatsApp/social links, photo placeholder | identical |
| Privacy/terms | no Lenis, no GSAP; Lenis comes back on the next page |
| Back/forward across 8 routes | correct pages, no duplicated animations |
| Console | no errors on any page apart from the 404s for the missing certificate images and founder photo (same in the original) |
| Prerendered HTML (21 files) | every page has charset first, title, description, canonical (except 404), og:title/description/url/image, twitter card/image, JSON-LD with 5 Restaurants; 404 has `noindex` |

**Lighthouse 12.6 (mobile, both sites served gzip from the same local server).**

| Page | Original perf / a11y / BP / SEO | React perf / a11y / BP / SEO |
|---|---|---|
| Home | 60–67 / 96 / 100 / 100 | 55–70 / 96 / 100 / 100 |
| Brands | 98–99 / 95 / 100 / 100 | 69–72 / 95 / 100 / 100 (see note) |
| Brand (Umamie) | 77–80 / 98 / 100 / 100 | 81–86 / 98 / 100 / 100 |
| Awards | 81–99 / 98 / 96 / 100 | 94–97 / 98 / 96 / 100 |
| Contact | 96–97 / 100 / 100 / 100 | 95–96 / 100 / 100 / 100 |

Accessibility, Best Practices and SEO are equal on every page. Performance is within run-to-run noise except **Brands under Lighthouse's default simulated throttling**. Observed LCP there is the same (original 1,361 ms, React 1,355 ms), and with real DevTools throttling the scores match (original 71 and 74, React 82 and 72). The simulated figure is lower because the prerendered HTML exposes the logo-marquee `<img>` tags immediately, so Lighthouse's estimator counts ~2 MB of logo PNGs as LCP dependencies. Compressing those logos (bug 15) removes it for both sites.

## 14. Bugs in the original, for your decision

Fixed during the port as agreed: 1 (unknown brand slug), 2 (catering link), 3 (mobile menu focus). The other nine, as listed in section 8:

| # | Bug | Impact | Status in the React port |
|---|---|---|---|
| 4 | SEO tags uneven (only Home had canonical / full OG) | Poor link previews and weaker search signals on inner pages | Already resolved by the approved SEO change (I2, I3) |
| 5 | JSON-LD only added by JavaScript | Crawlers that don't run JS saw no business details | Already resolved by prerendering |
| 6 | Domain `https://www.foodmafiya.in/` is a placeholder | Canonical, share image and JSON-LD URLs point at a domain that may not be yours | Open: set `url` in `src/data/config.js` |
| 7 | Brands tabs swap instantly, cards don't animate | Cosmetic; filtering feels abrupt next to the rest of the site | Kept as is |
| 8 | Hero sticker: intro and scroll tweens both drive `rotate` | Sticker can jump if the page loads already scrolled | Kept as is |
| 9 | Newsletter says "Almost there…" even if no email app opens | Visitors without a mail app think they signed up but nothing is sent | Kept as is (no endpoint configured) |
| 10 | Favicon is the Umamie logo | Browser tabs show Umamie, not Food Mafiya | Kept as is |
| 11 | Swiggy links are searches; Zomato URL pattern is guessed | "Order on Swiggy/Zomato" may land on a search or a wrong page | Open: paste real outlet links in `src/data/config.js` |
| 12 | Marquee animation loops never stop | None in the original (separate pages) | Not applicable: the React marquee stops when its page closes (needed in a single-page app) |

Found while porting (not in section 8):

| # | Bug | Impact | Status |
|---|---|---|---|
| 13 | Closing one panel and opening another within 0.6 s lets the first panel's timer hide the shared scrim | Rare: backdrop disappears behind an open drawer/popup | Kept as is (ported faithfully) |
| 14 | Privacy/terms didn't load DM Sans 500, which the nav links use | Nav links looked lighter on those two pages | Resolved by I8 (one font set for all pages) |
| 15 | Logo PNGs are very large (foodmafiya.png 694 KB, biriyanees.png 521 KB, vegandco.png 515 KB) for ~280 px tiles | Slow Brands and brand pages on mobile data; lowers simulated Lighthouse scores | Open: export them as ~30–60 KB WebP/PNG (same file names) |
| 16 | Awards: certificate placeholders replace the images after load | Layout shift (Lighthouse CLS 0.355 in one original run) | Kept as is |

## 15. Fixes after the port (approved 2026-11-28), one commit each

| Bug | Fix | Commit | Verified |
|---|---|---|---|
| 15 | Logos compressed: foodmafiya.png 694→50 KB, biriyanees.png 521→37 KB, vegandco.png 515→53 KB, umamie-wide.png 145→43 KB. Same names, 600–640 px wide (2× the largest display), reduced palette. The originals were fully opaque (no transparent pixels), so nothing was lost there. umamie.png (42 KB) and foodmafiya-nav.png (41 KB) were already in range. Full-size originals in `_compare/original-logos/`. | `1f5462c` | Side-by-side sheet `_compare/original-logos/side-by-side.png`; page diffs 0.04–0.33 %, only logo edges |
| 10 | Favicon: the hat, knife and fork from the Food Mafiya logo on its yellow. `favicon.ico` (16/32/48), `favicon-32x32.png`, 180 px `apple-touch-icon.png`. | `0607d69` | Preview `_compare/favicon-preview.png` |
| 8 | Hero sticker: the scroll spin drives the CSS `rotate` property (0→360°) instead of the same transform rotation as the entrance. Rests at -10°, ends at 350°. | `1cb1131` | Angle at scroll 0/2/10/40 px: original -10 → **-39** → -36 → -25 (jump); React -10 → -9.3 → -6.5 → 3.8 (smooth) |
| 9 | Newsletter (no endpoint configured) opens WhatsApp to the site number with: `*Offers list sign-up*` / `Email: …` / `Please add me to the Food Mafiya offers list and send my 10% code for my first direct order.` The success text only shows once the WhatsApp tab has opened; if pop-ups are blocked it says so, gives the number and keeps the form filled in. Privacy page line and config comment updated. | `73fa900` | Both paths tested; exact URL checked |
| 13 | The shared scrim owns its hide timer; showing it cancels a pending hide. | `5b32f4d` | Drawer → Esc → dish popup after 150/400/900 ms: original loses the backdrop at 150 and 400 ms; React keeps it every time; scrim click still closes |
| 16 | Certificate `<img>` gets width/height (4:3) on top of the 4:3 `.aw-frame`. | `d65bc83` | Throttled 3G, 3 runs: original CLS 0.32–0.40 (licence section pushed down by the JS-built grid); React 0.007 with images missing and with images present (web-font text reflow only) |
| 7 | Brands tabs: 0.25 s opacity fade-in of the new cards, `power3.out` (= `--ease-out`); not on first load; none with reduced motion. | `38ae782` | Sampled opacity 0.59 → 0.87 → 0.98 → 1.00 within ~200 ms; reduced motion stays at 1.00 |
| 6, 11 | `npm run build` ends with a yellow "BEFORE GOING LIVE" warning while `site.url` is the placeholder or any home-page brand still has a search-style Swiggy/Zomato link. README opens with a go-live checklist. | `4b3566b` | Warning lists the domain and all 5 brands for both apps |

Status of the section 14 list after this round: 4, 5, 7, 8, 9, 10, 13, 14, 15, 16 fixed; 6 and 11 waiting for the real domain and links (build warns); 12 not applicable.

## 16. Re-check after the fixes, 2026-11-28

| Check | Result |
|---|---|
| Screenshots, 21 pages × 4 widths | Page heights identical everywhere except Privacy (+27 px from the new offers-list sentence, bug 9). Differences: Home 0.02–0.05 % (sticker now at its correct resting angle after scrolling back up, bug 8, plus photo noise); Brands 0.12–0.33 % and brand pages 0.04–0.17 % (compressed logo edges); Awards, Vision, Founder, Contact 0 %; Terms 0–0.09 % (nav font weight, I8) |
| Home behaviour (drawer, dish popup, catering, newsletter validation, anchors, menu) | Same results as before; only the 4 known differences (URL format, I5, I6) |
| 12 brand pages (popup, sizes, qty, total, WhatsApp, filters, search, links) | 144 checks identical; the other 12 are whitespace-only text reads, as before |
| Deep link, unknown brand 404, alias redirect (direct 301 and in-app) | Pass |
| Awards lightbox, Contact form + map, Brands tabs, Founder links, legal pages without motion | Identical / pass |
| Back and forward across 5 routes | Correct pages and titles, no duplicated animations, no errors (Puppeteer's own `goBack()` helper timed out waiting for a full navigation on these in-page navigations; tested with `history.back()/forward()` instead) |
| ScrollTrigger count over 4 rounds of home ↔ 404 | Constant (10 / 1) |
| Console | Clean apart from the expected 404s for the missing certificate images and founder photo |
| Build output | No debug global in the production bundle; go-live warning printed |

**Lighthouse (mobile, gzip, same local server for both).**

| Page | Original perf | React perf | Notes |
|---|---|---|---|
| Brands | 90 | **89** | was 69–72 before the logo compression |
| Brand (Umamie) | 76 | 92 | |
| Awards | 95–99 | 92–95 | CLS 0.063 in 1 of 4 runs from the `<h1>` reflowing when the web font loads; 0 in the others |
| Contact | 92 | 94 | |
| Home | 68–75 | 59–63 | LCP equal (4.8 s). The gap is Total Blocking Time (React ~490–630 ms vs ~260–470 ms): one ~580 ms task in which React hydrates the whole Home page. Not caused by these fixes. Splitting the JavaScript per page and hydrating less at once would reduce it; not done, pending your go-ahead. |

Accessibility, Best Practices and SEO are unchanged and equal to the original on every page.
