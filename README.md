# Food Mafiya website (React)

## ✅ Before going live

The site works as it is, but these are still stand-ins. `npm run build` prints a yellow warning while the first two are left.

- [ ] **Real domain.** Set `url` in `src/data/config.js` (now `https://www.foodmafiya.in/`). Share previews, canonical links and Google's business details all use it.
- [ ] **Real Swiggy and Zomato links for all 5 home-page brands.** In `src/data/config.js`, replace each brand's `swiggy:` and `zomato:` search with the outlet's own page: Umamie Multicuisine, Food Mafia, Smokecut & Co, Veg & Co, Biriyani & More.
- [ ] **Certificate images.** Save them in `public/assets/awards/` with the names listed under `AWARDS` in `src/data/data.js` (`fssai.jpg`, `gst.jpg`, `incorporation.jpg`, `udyam.jpg`, `trade-licence.jpg`). Until then each card shows "certificate image coming soon".
- [ ] **Founder photo.** Save it as `public/assets/founder.jpg` (portrait, 4:5, at least 880 × 1100). Also replace the placeholder name and bio in `src/pages/Founder.jsx`.
- [ ] **Our own dish photos.** Every food photo is an Unsplash stand-in. Put your photos in `public/assets/food/` and change the `photo:` / `img:` values in `src/data/config.js` (home page) and `src/data/data.js` (menus), e.g. `"assets/food/butter-chicken.webp"`.

Then run `npm run build` again and upload `dist/` (see **Deploying** below).

---

The Food Mafiya Hospitality website, rebuilt in React with the same design, content and behaviour as the original HTML site in `../foodmafiya/`.

- **Vite 8** builds the site, **React 19** draws the pages, **React Router 6** handles the links between pages.
- **vite-react-ssg** turns every page into a finished HTML file when you build, so WhatsApp, Facebook and Google see the titles, share images and business details without running any code.
- **GSAP 3.12.5 + ScrollTrigger** and **Lenis 1.1.13** run the animations and smooth scrolling, with the same settings as the original.
- All the styling is still the one file `src/styles/style.css`, unchanged from the original.

Pages: `/` (home), `/brands`, `/brand/<slug>` (12 menus, e.g. `/brand/umamie`), `/awards`, `/vision`, `/founder`, `/contact`, `/privacy`, `/terms`, plus a "not on the menu" 404 page. `MIGRATION_INVENTORY.md` lists everything that was checked against the original, and every intentional difference.

---

## Running it on your computer

You need [Node.js](https://nodejs.org) version 20 or newer (22 recommended).

```bash
cd foodmafiya-react
npm install        # first time only: downloads the libraries (about a minute)
npm run dev        # starts the site at http://localhost:5173 and reloads as you edit
```

Press `Ctrl + C` in the terminal to stop it.

## Building the site to upload

```bash
npm run build      # makes the finished site in the dist/ folder
npm run preview    # optional: look at the built site at http://localhost:4173
```

Everything in `dist/` is the website. Upload that folder (see **Deploying** below). The build also writes the host settings into `dist/`, so the same folder works on Cloudflare Pages, Netlify and Vercel without changes:

| File in `dist/` | What it does |
|---|---|
| `index.html`, `brands.html`, `brand/umamie.html` … `terms.html` | One finished HTML file per page (21 in total) |
| `404.html` | Shown for any address that doesn't exist (all three hosts use it automatically) |
| `_redirects` | Old brand links → new ones, for Cloudflare Pages and Netlify (made from `ALIASES` in `src/data/data.js`) |
| `vercel.json` | The same redirects for Vercel, plus clean addresses (`/brands` instead of `/brands.html`) |

---

## Where to edit

| To change | Edit |
|---|---|
| Phone, WhatsApp number, email, address, opening hours, social links, website address | `src/data/config.js` (`site`) |
| The 5 home-page brands and their Swiggy/Zomato links | `src/data/config.js` (`brands`) |
| The 6 signature dishes on the home page | `src/data/config.js` (`dishes`) |
| Home page photos | `src/data/config.js` (`photos`) |
| Licence numbers (hero ticker, footer, awards page) | `src/data/data.js` (`LICENSES`) |
| All 12 brand menus, dishes and prices | `src/data/data.js` (`BRANDS`) |
| Certificate list | `src/data/data.js` (`AWARDS`) |
| Old brand links that should go to a renamed brand | `src/data/data.js` (`ALIASES`, e.g. `"snack-bite": "biriyanees"` if Snack Bite's page is ever retired) |
| Certificate images | Put the files in `public/assets/awards/`, named as listed in `AWARDS` |
| Founder photo | Save it as `public/assets/founder.jpg` |
| Logos and the share image | `public/assets/logos/`, `public/assets/og.png` (keep logos around 30–60 KB; the full-size originals are in `_compare/original-logos/`) |
| Browser-tab icon | `public/favicon.ico`, `public/favicon-32x32.png`, `public/apple-touch-icon.png` |
| Colours and fonts | The variables at the top of `src/styles/style.css` |
| Text of WhatsApp messages | `src/lib/whatsapp.js` |
| Navbar, mobile menu, footer, order drawer | `src/components/` (`Navbar.jsx`, `MobileMenu.jsx`, `Footer.jsx`, `OrderDrawer.jsx`) |
| Page wording | `src/pages/` (one file per page) |

The navbar and footer now live in `src/components/` and appear on every page automatically.

Before publishing, go through the **Before going live** checklist at the top of this file.

---

## Deploying

The site is plain files after `npm run build`, so any of these three free hosts works. Pick one. You don't need to change any code to switch between them.

### Deploying to Cloudflare Pages

**Option A: upload the folder (simplest, no GitHub needed)**

1. On your computer, open a terminal in the `foodmafiya-react` folder and run `npm run build`. Wait for "Build finished".
2. Go to [dash.cloudflare.com](https://dash.cloudflare.com) and sign in (or create a free account).
3. In the left menu choose **Workers & Pages**, then **Create**, then the **Pages** tab, then **Upload assets**.
4. Type a project name, for example `foodmafiya`. This becomes your free address, `foodmafiya.pages.dev`.
5. Drag the **`dist`** folder (inside `foodmafiya-react`) onto the upload box. Upload the `dist` folder itself, not the whole project.
6. Click **Deploy site**. After a minute the site is live at the address shown.
7. To update the site later: run `npm run build` again, open the project in Cloudflare, click **Create deployment**, and drag in the new `dist` folder.

**Option B: connect GitHub (updates go live automatically)**

1. Put the `foodmafiya-react` folder in a GitHub repository.
2. In Cloudflare: **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, and pick the repository.
3. Set **Build command** to `npm run build` and **Build output directory** to `dist`. Leave the rest as it is.
4. Click **Save and Deploy**. Every time you push a change to GitHub, Cloudflare rebuilds the site.

**Your own domain:** in the project, open **Custom domains** → **Set up a custom domain**, type your domain (e.g. `www.foodmafiya.in`) and follow the steps it shows.

### Deploying to Netlify

**Option A: drag and drop**

1. Run `npm run build` in the `foodmafiya-react` folder.
2. Go to [app.netlify.com](https://app.netlify.com) and sign in.
3. Open **Sites** and drag the **`dist`** folder onto the area that says "drag and drop your site output folder here".
4. The site is live within a minute at a `something.netlify.app` address. You can rename it under **Site configuration** → **Change site name**.
5. To update: open the site → **Deploys** → drag in the new `dist` folder.

**Option B: connect GitHub**

1. Put the `foodmafiya-react` folder in a GitHub repository.
2. In Netlify: **Add new site** → **Import an existing project** → GitHub → pick the repository.
3. Netlify reads `netlify.toml` from the project and fills in the build settings for you (`npm run build`, publish folder `dist`). Click **Deploy**.

**Your own domain:** **Domain management** → **Add a domain**, then follow the steps.

### Deploying to Vercel

**Option A: connect GitHub (recommended for Vercel)**

1. Put the `foodmafiya-react` folder in a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in, click **Add New…** → **Project**, and import the repository.
3. Vercel reads `vercel.json` from the project (build command `npm run build`, output folder `dist`). Click **Deploy**.

**Option B: from your computer, without GitHub**

1. Run `npm run build` in the `foodmafiya-react` folder.
2. Run `npx vercel deploy dist --prod` and answer the questions (log in, accept the defaults). It uploads the `dist` folder, including the `vercel.json` inside it.

**Your own domain:** open the project → **Settings** → **Domains** → add your domain and follow the steps.

---

## How it's put together

```
foodmafiya-react/
├── index.html              Page shell: fonts and favicon (shared by every page)
├── vite.config.js          Build settings + writes _redirects / vercel.json into dist/
├── netlify.toml, vercel.json   Build settings for Netlify / Vercel when building from GitHub
├── public/                 Copied into the site as-is (assets/logos, assets/awards, og.png, your original .jpeg files)
└── src/
    ├── main.jsx            Starts the app
    ├── App.jsx             The list of pages (routes)
    ├── styles/style.css    All styles (unchanged from the original)
    ├── data/               config.js and data.js: all editable content
    ├── lib/                whatsapp.js (every WhatsApp link), format.js, motion.js (Lenis + GSAP setup), text.js
    ├── hooks/              usePageMotion (all scroll animations), useLenis, usePanel (drawer/modals), useMobileMenu
    ├── components/         Layout, Navbar, MobileMenu, Footer, OrderDrawer, Marquee, LicenceTicker, Seo, forms…
    └── pages/              Home, Brands, Brand, Awards, Vision, Founder, Contact, Privacy, Terms, NotFound
```

`_compare/` holds the screenshots and Lighthouse reports from checking the port against the original. Git ignores it, so it's never uploaded and you can delete it any time.

### Undoing a change

The project uses git, with one commit per stage of the port (`git log --oneline` lists them). To throw away edits you haven't committed: `git restore .`. To go back to an earlier stage: `git checkout <commit-id>` (and `git checkout main` to return).

Motion rules are the same as the original: with "reduce motion" switched on in the device settings, there is no smooth scrolling and no scroll animation (the marquees still move slowly). Phones and laptops with 4 or fewer CPU cores or 3 GB or less memory, or with data saver on, skip smooth scrolling and parallax.
