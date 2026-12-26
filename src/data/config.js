/* =========================================================
   FOOD MAFIYA — SITE CONFIG (React: src/data/config.js)
   The one place to edit brands, dishes, links and contact details.
   Add, rename or reorder a brand here and the whole site follows:
   brand cards, the "order now" drawer, the footer, the dish
   overlays and the search-engine (schema.org) data.
   ========================================================= */

export const FM = (() => {
  /* Unsplash stand-in photos. Unsplash serves AVIF/WebP automatically (auto=format).
     To use your own photo, put a path instead, e.g. "assets/food/butter-chicken.webp (file in public/assets/food/)" */
  const photo = (id) => `https://images.unsplash.com/photo-${id}`;

  /* Ordering links. TODO: paste each outlet's own Swiggy and Zomato page.
     Until then the buttons open a Swiggy / Zomato search for the brand in Puducherry. */
  const swiggy = (q) => `https://www.swiggy.com/search?query=${encodeURIComponent(q + " Puducherry")}`;
  const zomato = (q) => `https://www.zomato.com/pondicherry/restaurants?q=${encodeURIComponent(q)}`;

  const site = {
    name: "Food Mafiya",
    legalName: "Food Mafiya Hospitality Pvt Ltd",
    url: "https://aflahkm636.github.io/FoodMafiya/",          // TODO: update when moving to a custom domain (used for SEO + share images)
    email: "umamiepondy@gmail.com",
    phone: "+91 93442 34757",
    phoneHref: "+919344234757",
    whatsapp: "919344234757",                   // catering enquiries open WhatsApp with the form filled in
    address: {
      street: "Your street address",            // TODO
      locality: "Puducherry",
      region: "Puducherry",
      postalCode: "605001",                     // TODO
      country: "IN",
    },
    hours: "Mo-Su 11:00-23:00",                 // TODO: confirm opening hours
    instagram: "https://www.instagram.com/",    // TODO: your Instagram page
    facebook: "https://www.facebook.com/",      // TODO: your Facebook page
    /* Newsletter: paste a form endpoint (Mailchimp, Brevo, Formspree...) that accepts a POST
       with an "email" field. Left empty, the form opens WhatsApp with the email filled in (like the other forms). */
    newsletterEndpoint: "",
    fssai: "XXXXXXXXXXXXXX",                    // TODO: FSSAI licence number (shown in the footer)
    gstin: "XXXXXXXXXXXXXXX",                   // TODO
  };

  /* menu:   slug of the brand's full menu in js/data.js (/brand/...)
     accent: the brand's colour in the spice palette
     ink:    text colour that reads on the accent (keeps WCAG AA contrast) */
  const brands = [
    {
      slug: "umamie", menu: "umamie", name: "Umamie Multicuisine", short: "umamie",
      accent: "#B3261E", ink: "#FFF6E9",
      line: "The flagship, with Indian, Chinese, continental and grills on one menu",
      signature: ["butter chicken", "mixed grill platter", "chicken hakka noodles"],
      photo: photo("1565557623262-b51c2513a641"), alt: "Butter chicken in a white bowl next to a garlic naan",
      swiggy: swiggy("Umamie Multicuisine"), zomato: zomato("Umamie Multicuisine"),
      cuisine: ["North Indian", "Chinese", "Continental", "Grill"],
    },
    {
      slug: "food-mafia", menu: "food-mafia", name: "Food Mafia", short: "food mafia",
      accent: "#E8A317", ink: "#1C1410",
      line: "Our bestsellers at easy prices, with a deal every day",
      signature: ["chicken fried rice", "chilli chicken", "burger and fries combo"],
      photo: photo("1585032226651-759b368d7246"), alt: "Hakka noodles with chopsticks on a wooden plate",
      swiggy: swiggy("Food Mafia"), zomato: zomato("Food Mafia"),
      cuisine: ["Chinese", "Fast Food"],
    },
    {
      slug: "smokecut", menu: "smokecut", name: "Smokecut & Co", short: "smokecut",
      accent: "#6B3E26", ink: "#FFF6E9",
      line: "Smoked and grilled, with no oil and no sugar",
      signature: ["smoked chicken bowl", "tandoori fish", "chicken tikka"],
      photo: photo("1555939594-58d7cb561ad1"), alt: "Grilled chicken, kebabs and roast potatoes on a board with dips",
      swiggy: swiggy("Smokecut & Co"), zomato: zomato("Smokecut & Co"),
      cuisine: ["Healthy Food", "Grill"],
    },
    {
      slug: "veg-and-co", menu: "veg-and-co", name: "Veg & Co", short: "veg & co",
      accent: "#4C6B2F", ink: "#FFF6E9",
      line: "A 100% pure veg kitchen, with no meat or egg on the menu",
      signature: ["paneer butter masala", "dal makhani", "veg thali"],
      photo: photo("1542367592-8849eb950fd8"), alt: "A vegetarian thali with dal, curries, rice and a papad",
      swiggy: swiggy("Veg & Co"), zomato: zomato("Veg & Co"),
      cuisine: ["North Indian", "Vegetarian"],
    },
    {
      slug: "biriyani-and-more", menu: "biriyanees", name: "Biriyani & More", short: "biriyani & more",
      formerly: "Snack Bite",
      accent: "#C4581B", ink: "#1C1410",
      line: "Dum biryani by the quarter, the half or the family pot",
      signature: ["chicken dum biryani", "mutton biryani", "ghee roast biryani"],
      photo: photo("1563379091339-03b21ab4a4f8"), alt: "Chicken biryani in a copper handi",
      swiggy: swiggy("Biriyani & More"), zomato: zomato("Biriyani & More"),
      cuisine: ["Biryani", "South Indian"],
    },
  ];

  /* Signature dishes. brand = a slug from the list above. spice: 0 (mild) to 3 (hot) */
  const dishes = [
    { id: "butter-chicken", name: "butter chicken", brand: "umamie", minutes: 25, spice: 2, veg: false,
      photo: photo("1585937421612-70a008356fbe"), alt: "Butter chicken and paneer curry in steel handis",
      desc: "Tandoor-smoked chicken simmered in a tomato and butter gravy, finished with kasuri methi and fresh cream." },
    { id: "chicken-dum-biryani", name: "chicken dum biryani", brand: "biriyani-and-more", minutes: 20, spice: 2, veg: false,
      photo: photo("1589302168068-964664d93dc0"), alt: "Chicken biryani with mint and lemon on a plate",
      desc: "Long-grain basmati layered with marinated chicken, saffron, fried onions and mint, sealed and dum-cooked." },
    { id: "smoked-paneer-tikka", name: "smoked paneer tikka", brand: "smokecut", minutes: 20, spice: 2, veg: true,
      photo: photo("1567188040759-fb8a883dc6d8"), alt: "Paneer tikka with peppers and onions on a sizzling plate",
      desc: "Paneer, peppers and onions in a hung-curd tikka marinade, smoke-grilled without a drop of oil." },
    { id: "paneer-butter-masala", name: "paneer butter masala", brand: "veg-and-co", minutes: 18, spice: 1, veg: true,
      photo: photo("1631452180519-c014fe946bc7"), alt: "Paneer butter masala in a copper bowl with rice and papad",
      desc: "Soft paneer in a creamy, mildly sweet tomato and cashew gravy." },
    { id: "burger-fries-combo", name: "burger + fries combo", brand: "food-mafia", minutes: 15, spice: 1, veg: false,
      photo: photo("1568901346375-23c9450c58cd"), alt: "A tall chicken burger with lettuce, cheese and sauce",
      desc: "A crispy chicken burger with salted fries, at one flat price." },
    { id: "ghee-roast-biryani", name: "ghee roast biryani", brand: "biriyani-and-more", minutes: 25, spice: 3, veg: false,
      photo: photo("1599043513900-ed6fe01d3833"), alt: "A plate of biryani surrounded by whole spices and curry leaves",
      desc: "Fiery ghee-roast chicken folded into dum biryani. Only at Biriyani & More." },
  ];

  /* Section photos */
  const photos = {
    hero:     { src: photo("1596797038530-2c107229654b"), alt: "A pan of chicken curry topped with fresh coriander" },
    roar:     { src: photo("1504674900247-0877df9cc836"), alt: "Grilled meat, salad and dips laid out on a dark wooden table" },
    source:   { src: photo("1512621776951-a57141f2eefd"), alt: "A bowl of fresh vegetables, chickpeas and greens" },
    cook:     { src: photo("1600565193348-f74bd3c7ccdf"), alt: "A chef cooking over a high flame in a busy kitchen" },
    deliver:  { src: photo("1577219491135-ce391730fb2c"), alt: "A chef plating a dish under warm kitchen lights" },
    cta:      { src: photo("1599487488170-d11ec9c172f0"), alt: "Chicken skewers smoking on a charcoal grill" },
    catering: { src: photo("1414235077428-338989a2e8c0"), alt: "A long table set for a dinner party" },
  };

  return { site, brands, dishes, photos };
})();

export const { site, brands, dishes, photos } = FM;
