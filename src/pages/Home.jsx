/* Home page: index.html + renderHome() from js/main.js */
import { useRef } from "react";
import { Link } from "react-router-dom";
import { brands, photos } from "../data/config.js";
import { imgProps, accentVars } from "../lib/format.js";
import { words } from "../lib/text.js";
import { usePageMotion } from "../hooks/usePageMotion.js";
import { useChrome } from "../components/ChromeContext.js";
import { Icon } from "../components/Sprite.jsx";
import { OrderButtons } from "../components/Bits.jsx";
import Seo from "../components/Seo.jsx";
import Marquee from "../components/Marquee.jsx";
import LicenceTicker from "../components/LicenceTicker.jsx";
import { DishGrid, DishModal, useDishModal } from "../components/DishGrid.jsx";
import CateringForm from "../components/CateringForm.jsx";
import NewsletterForm from "../components/NewsletterForm.jsx";

const HERO = "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop";
const heroSet = `${HERO}&w=640&q=70 640w, ${HERO}&w=1200&q=70 1200w, ${HERO}&w=1800&q=70 1800w`;

/* Section photos from config (fillImg in main.js: cta uses 100vw, the rest half width) */
const photo = (k) => {
  const p = photos[k];
  return { ...imgProps(p.src, k === "cta" ? "100vw" : "(min-width: 960px) 50vw, 100vw", k === "cta" ? [800, 1400, 2000] : [600, 900, 1400]), alt: p.alt, "data-src-key": k };
};

const SPICE_WORDS = ["biriyani", "smoked meats", "multicuisine", "pure veg", "made in puducherry"];

export default function Home() {
  const scope = useRef(null);
  const { openOrder } = useChrome();
  usePageMotion(scope);
  const dm = useDishModal();
  const order = (e) => openOrder(e.currentTarget);

  return (
    <>
      <Seo
        title="Food Mafiya | Five cloud kitchens in Puducherry"
        description="Food Mafiya Hospitality runs five kitchens in Puducherry: Umamie Multicuisine, Food Mafia, Smokecut & Co, Veg & Co and Biriyani & More. Order on Swiggy or Zomato, or book catering."
        path=""
        ogTitle="Food Mafiya | Bold flavor, made in Pondy"
        ogDescription="Five kitchens, one Puducherry family. Biryani, smoked meats, multicuisine and pure veg, on Swiggy and Zomato."
      >
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preload" as="image" href={`${HERO}&w=1200&q=70`} imagesrcset={heroSet} imagesizes="(min-width: 960px) 50vw, 100vw" fetchpriority="high" />
      </Seo>

      <main id="main" ref={scope}>
        {/* 1. Hero */}
        <section className="hero" id="top" aria-labelledby="heroTitle">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">puducherry's cloud kitchen family</p>
              <h1 id="heroTitle" className="hero-title">
                <span className="line"><span>bold flavor</span></span>
                <span className="line"><span>five kitchens</span></span>
              </h1>
              <p className="hero-sub">Biryani, smoked meats, multicuisine and pure veg, cooked to order in Pondy and on its way to you through Swiggy and Zomato.</p>
              <div className="hero-actions">
                <button className="pill pill-red pill-lg magnetic" type="button" data-open-order onClick={order}><span>order now</span> <Icon id="arrow" className="ic" /></button>
                <a className="link-under" href="#brands">meet the five kitchens</a>
                <Link className="link-under" to="/brands">all 12 brands</Link>
              </div>
            </div>
            <div className="hero-media">
              <figure className="hero-photo reveal-img">
                <img data-parallax src={`${HERO}&w=1200&q=70`} srcSet={heroSet}
                  sizes="(min-width: 960px) 50vw, 100vw" width="1200" height="1400"
                  alt="A pan of chicken curry topped with fresh coriander" fetchPriority="high" />
              </figure>
              <div className="hero-sticker" aria-hidden="true"><Icon id="chilli" className="ic" /><span>made in<br />pondy</span></div>
              <svg className="doodle d-leaf" aria-hidden="true"><use href="#i-leaf" /></svg>
              <svg className="doodle d-anise" aria-hidden="true"><use href="#i-anise" /></svg>
            </div>
          </div>
          <div className="hero-ticker" role="region" aria-label="Licence and registration numbers">
            <span className="ht-label"><Icon id="receipt" className="ic" aria-hidden="true" /><span>licensed &amp; registered</span></span>
            <LicenceTicker />
          </div>
        </section>

        {/* 2. Intro statement */}
        <section className="intro" id="about" aria-label="Who we are">
          <div className="wrap">
            <p className="eyebrow center">who we are</p>
            <p className="intro-text" data-words {...words("We're Food Mafiya, a Puducherry family of five kitchens. Each one does a single thing properly, from the dum biryani pot to the oil-free grill, and every order is cooked the moment it comes in.")} />
            <svg className="doodle d-garlic" aria-hidden="true"><use href="#i-garlic" /></svg>
          </div>
        </section>

        {/* 3. Brands */}
        <section className="brands" id="brands" aria-labelledby="brandsTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">our brands</p>
              <h2 id="brandsTitle" className="h2" data-lines {...words("five kitchens, one family")} />
              <p className="sec-sub">Pick a kitchen, then order it on Swiggy or Zomato.</p>
            </div>
            <ul className="brand-grid" id="brandGrid">
              {brands.map((b) => (
                <li key={b.slug}>
                  <article className="brand-card" style={accentVars(b)} aria-labelledby={`b-${b.slug}`}>
                    <div className="bc-photo">
                      <img {...imgProps(b.photo, "(min-width: 960px) 40vw, 84vw")} width="800" height="500" loading="lazy" alt={b.alt} />
                      {b.formerly && <span className="bc-tag">{`formerly ${b.formerly.toLowerCase()}`}</span>}
                    </div>
                    <div className="bc-body">
                      <h3 className="bc-name" id={`b-${b.slug}`}><Link to={`/brand/${b.menu || b.slug}`}>{b.name.toLowerCase()}</Link></h3>
                      <p className="bc-line">{b.line}.</p>
                      <p className="bc-sig"><b>Signature:</b> {b.signature.join(", ")}</p>
                      <div className="bc-actions"><OrderButtons brand={b} /></div>
                      <Link className="bc-menu" to={`/brand/${b.menu || b.slug}`}>see the full menu <Icon id="arrow" className="ic" /></Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. What makes it roar */}
        <section className="roar" aria-labelledby="roarTitle">
          <div className="wrap roar-grid">
            <figure className="roar-photo reveal-img">
              <img {...photo("roar")} data-parallax loading="lazy" width="900" height="1100" />
            </figure>
            <div className="roar-copy">
              <p className="eyebrow">what makes it roar</p>
              <h2 id="roarTitle" className="h2" data-lines {...words("three rules, every kitchen")} />
              <ul className="points">
                <li>
                  <span className="pt-ic"><Icon id="basket" /></span>
                  <div><h3>fresh ingredients daily</h3><p>Vegetables, meat and fish come in every morning, bought fresh for that day's orders.</p></div>
                </li>
                <li>
                  <span className="pt-ic"><Icon id="drop" /></span>
                  <div><h3>no artificial colours</h3><p>The red in our chicken 65 is Kashmiri chilli, and the yellow in our biryani is saffron.</p></div>
                </li>
                <li>
                  <span className="pt-ic"><Icon id="flame" /></span>
                  <div><h3>cooked to order</h3><p>Nothing sits under a heat lamp. Your dish goes on the flame when your order comes in.</p></div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. From our kitchen */}
        <section className="steps" aria-labelledby="stepsTitle">
          <div className="wrap">
            <div className="sec-head center">
              <p className="eyebrow">from our kitchen</p>
              <h2 id="stepsTitle" className="h2" data-lines {...words("source, cook, deliver")} />
            </div>
            <ol className="step-list">
              <li className="step">
                <figure className="step-photo reveal-img"><img {...photo("source")} loading="lazy" width="900" height="700" /></figure>
                <div className="step-copy">
                  <span className="tamil" aria-hidden="true">௧</span>
                  <p className="step-no">step one</p>
                  <h3>source</h3>
                  <p>Every morning starts at the market. We buy what's fresh that day and plan the prep around it.</p>
                </div>
              </li>
              <li className="step">
                <figure className="step-photo reveal-img"><img {...photo("cook")} loading="lazy" width="900" height="700" /></figure>
                <div className="step-copy">
                  <span className="tamil" aria-hidden="true">௨</span>
                  <p className="step-no">step two</p>
                  <h3>cook</h3>
                  <p>Each kitchen sticks to its own recipes. Biryani is sealed and dum-cooked, grills go over the coals, and curries are made from scratch.</p>
                </div>
              </li>
              <li className="step">
                <figure className="step-photo reveal-img"><img {...photo("deliver")} loading="lazy" width="900" height="700" /></figure>
                <div className="step-copy">
                  <span className="tamil" aria-hidden="true">௩</span>
                  <p className="step-no">step three</p>
                  <h3>deliver</h3>
                  <p>It's packed hot and sealed, then handed to your Swiggy or Zomato rider and sent across Pondy.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* 6. Marquee */}
        <div className="marquee" aria-hidden="true">
          <Marquee id="spiceMarquee" speed={70} followScroll>
            {() => SPICE_WORDS.map((w) => [<span key={w}>{w}</span>, <i key={w + "-dot"}>•</i>])}
          </Marquee>
        </div>

        {/* 7. Signature dishes */}
        <section className="dishes" id="menu" aria-labelledby="dishesTitle">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">signature dishes</p>
              <h2 id="dishesTitle" className="h2" data-lines {...words("the ones pondy keeps reordering")} />
              <p className="sec-sub">Tap a dish to see what's in it and where to order it.</p>
            </div>
            <DishGrid onOpen={dm.open} />
          </div>
        </section>

        {/* 8. Full-width CTA */}
        <section className="cta" aria-labelledby="ctaTitle">
          <img className="cta-img" {...photo("cta")} data-parallax loading="lazy" width="1800" height="1000" />
          <div className="cta-copy wrap">
            <h2 id="ctaTitle" className="cta-title" data-lines {...words("hungry yet?")} />
            <button className="pill pill-yellow pill-lg magnetic" type="button" data-open-order onClick={order}><span>order now</span> <Icon id="arrow" className="ic" /></button>
          </div>
        </section>

        {/* 9. Catering & bulk orders */}
        <section className="catering" id="catering" aria-labelledby="cateringTitle">
          <div className="wrap catering-grid">
            <div className="catering-copy">
              <p className="eyebrow">catering &amp; bulk orders</p>
              <h2 id="cateringTitle" className="h2" data-lines {...words("feeding a crowd?")} />
              <p>Office lunches, birthdays, weddings and get-togethers across Puducherry. Mix dishes from any of our five kitchens, from 20 plates to a few hundred.</p>
              <ul className="ticks">
                <li>One menu across all five brands</li>
                <li>Biryani by the family pot or the bucket</li>
                <li>Veg and non-veg cooked and packed separately</li>
              </ul>
              <figure className="catering-photo reveal-img"><img {...photo("catering")} loading="lazy" width="900" height="600" /></figure>
            </div>
            <CateringForm />
          </div>
        </section>

        {/* 10. Newsletter */}
        <section className="news" aria-labelledby="newsTitle">
          <div className="wrap news-inner">
            <svg className="doodle d-chilli" aria-hidden="true"><use href="#i-chilli" /></svg>
            <p className="eyebrow center">offers</p>
            <h2 id="newsTitle" className="h2 center" data-lines {...words("get 10% off your first direct order")} />
            <p className="center news-sub">Join the list for new dishes, festival menus and a code for your first direct order.</p>
            <NewsletterForm />
          </div>
        </section>
      </main>

      {/* Dish overlay */}
      <DishModal dm={dm} />
    </>
  );
}
