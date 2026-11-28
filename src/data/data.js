/* =========================================================
   FOOD MAFIYA — MENU DATA (all brands, dishes, licences, certificates)
   Edit this file to change menus, prices, licence numbers and certificates.
   Homepage copy, order links and contact details are in src/data/config.js.
   ========================================================= */

/* Contact details live in src/data/config.js (site) */

/* Licence numbers shown in the marquee at the bottom of the home page.
   TODO: replace every value below with your real registration numbers. */
export const LICENSES = [
  { label: "GSTIN", value: "XXXXXXXXXXXXXXX" },
  { label: "FSSAI Lic. No.", value: "XXXXXXXXXXXXXX" },
  { label: "CIN", value: "UXXXXXXXXXXXXXXXXXXXXX" },
  { label: "Udyam Reg. No.", value: "UDYAM-XX-00-0000000" },
  { label: "Trade Licence", value: "XXXX/XXXX/XXXX" },
  { label: "PAN", value: "XXXXX0000X" },
];

/* Unsplash helper for placeholder food photography.
   Replace any `img` value with your own path, e.g. "assets/dishes/chicken-biryani.jpg" */
export const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;
export const IMG = {
  biryani: U("1563379091339-03b21ab4a4f8"),
  biryani2: U("1589302168068-964664d93dc0"),
  curry: U("1585937421612-70a008356fbe"),
  curry2: U("1565557623262-b51c2513a641"),
  paneer: U("1631452180519-c014fe946bc7"),
  spread: U("1504674900247-0877df9cc836"),
  grill: U("1599487488170-d11ec9c172f0"),
  skewers: U("1555939594-58d7cb561ad1"),
  fried: U("1626082927389-6cd097cdc6ec"),
  fried2: U("1562967914-608f82629710"),
  samosa: U("1601050690597-df0568f70950"),
  salad: U("1512621776951-a57141f2eefd"),
  bowl: U("1546069901-ba9599a7e63c"),
  salad2: U("1540189549336-e6e99c3679fe"),
  burger: U("1568901346375-23c9450c58cd"),
  pizza: U("1565299624946-b28f40a0ae38"),
  noodles: U("1585032226651-759b368d7246"),
  ramen: U("1569718212165-3a8278d5f624"),
  fries: U("1573080496219-bb080dd4f877"),
  dessert: U("1551024506-0bccd828d307"),
  dessert2: U("1488477181946-6428a0291777"),
  tea: U("1571934811356-5cc061b6821f"),
  tea2: U("1544787219-7f47ccb76574"),
  fish: U("1519708227418-c8fd9a32b7a2"),
  wrap: U("1626700051175-6818013e1d4f"),
  momos: U("1534422298391-e4f8c172dddb"),
  kitchen: U("1556910103-1c02745aae4d"),
  chef: U("1577219491135-ce391730fb2c"),
  restaurant: U("1414235077428-338989a2e8c0"),
};

/* Biryani portion options (Biriyanees sells biryani in different quantities) */
export const BIRYANI_SIZES = (base) => [
  { name: "Plain", price: base - 40 },
  { name: "Quarter", price: base },
  { name: "Half", price: base + 70 },
  { name: "Full", price: base + 170 },
  { name: "Family", price: base * 3 + 120 },
];

/* ---------------------------------------------------------
   12 SUB-BRANDS (order = display order; Umamie first)
   logo: path to image OR null to render a styled text logo
   bg:   background colour behind the logo
   c:    accent colour of the brand
   --------------------------------------------------------- */
export const BRANDS = [
  {
    slug: "umamie", name: "Umamie Multicuisine", short: "Umamie", flagship: true,
    logo: "assets/logos/umamie-wide.png", bg: "#141414", c: "#CC0D0D", icon: "fa-utensils",
    tagline: "Our flagship, with the full menu",
    about: "Our premium multicuisine kitchen and the heart of Food Mafiya. Umamie carries the complete menu — Indian, Chinese, continental and grills — cooked with premium ingredients and plated for people who care about taste first.",
    focus: "Premium", offers: "No offers, no discounts — ever", menu: "All items (full menu)",
    category: "Multicuisine",
    products: [
      { id: "um1", name: "Butter Chicken", veg: false, price: 329, img: IMG.curry, best: true, spice: 2, serves: "1–2", time: "25 min",
        desc: "Tandoor-smoked chicken simmered in a velvety tomato-butter gravy finished with kasuri methi and fresh cream.",
        ingredients: ["Chicken thigh", "Tomato", "Butter", "Cream", "Kasuri methi", "Kashmiri chilli"] },
      { id: "um2", name: "Paneer Tikka Masala", veg: true, price: 289, img: IMG.paneer, spice: 2, serves: "1–2", time: "20 min",
        desc: "Char-grilled cottage cheese cubes tossed in a rich, smoky onion-tomato masala with bell peppers.",
        ingredients: ["Paneer", "Capsicum", "Onion", "Tomato", "Hung curd", "Garam masala"] },
      { id: "um3", name: "Chicken Hakka Noodles", veg: false, price: 249, img: IMG.noodles, spice: 1, serves: "1", time: "15 min",
        desc: "Wok-tossed noodles with shredded chicken, crunchy vegetables, soy and a hint of chilli vinegar.",
        ingredients: ["Noodles", "Chicken", "Cabbage", "Carrot", "Spring onion", "Soy sauce"] },
      { id: "um4", name: "Mixed Grill Platter", veg: false, price: 549, img: IMG.skewers, best: true, spice: 2, serves: "2–3", time: "30 min",
        desc: "Chicken tikka, malai tikka, seekh kebab and tandoori prawns served with mint chutney and lachha onions.",
        ingredients: ["Chicken", "Mutton mince", "Prawns", "Yogurt marinade", "Mint chutney"] },
      { id: "um5", name: "Grilled Fish Lemon Butter", veg: false, price: 459, img: IMG.fish, spice: 0, serves: "1", time: "25 min",
        desc: "Pan-seared fish fillet with lemon-butter sauce, herbed rice and sautéed seasonal vegetables.",
        ingredients: ["Fish fillet", "Butter", "Lemon", "Garlic", "Herbs", "Seasonal veg"] },
      { id: "um6", name: "Royal Veg Thali", veg: true, price: 299, img: IMG.spread, spice: 1, serves: "1", time: "20 min",
        desc: "A complete meal — dal makhani, paneer curry, seasonal sabzi, jeera rice, butter naan, raita and dessert.",
        ingredients: ["Dal makhani", "Paneer", "Seasonal sabzi", "Jeera rice", "Naan", "Raita", "Sweet"] },
      { id: "um7", name: "Classic Chicken Burger", veg: false, price: 229, img: IMG.burger, spice: 1, serves: "1", time: "15 min",
        desc: "Crispy chicken fillet, house sauce, cheddar, lettuce and pickles in a toasted brioche bun with fries.",
        ingredients: ["Chicken fillet", "Brioche bun", "Cheddar", "Lettuce", "House sauce"] },
      { id: "um8", name: "Chocolate Lava Cake", veg: true, price: 179, img: IMG.dessert, spice: 0, serves: "1", time: "10 min",
        desc: "Warm dark-chocolate cake with a molten centre, served with vanilla ice cream.",
        ingredients: ["Dark chocolate", "Butter", "Flour", "Vanilla ice cream"] },
    ],
  },
  {
    slug: "food-mafia", name: "Food Mafia", short: "Food Mafia",
    logo: "assets/logos/foodmafiya.png", bg: "#FBBA0E", c: "#FBBA0E", icon: "fa-fire",
    tagline: "Our bestsellers, with a deal every day",
    about: "The deals brand. Food Mafia serves our restaurant's fastest-moving, best-selling items with daily offers and flat combo pricing — great food that's easy on the pocket.",
    focus: "Budget-friendly", offers: "Daily offers & flat combo pricing", menu: "Best-selling / fast-moving items",
    category: "Value Meals",
    products: [
      { id: "fm1", name: "Chicken Fried Rice", veg: false, price: 159, img: IMG.noodles, best: true, spice: 1, serves: "1", time: "15 min",
        desc: "Our top seller — smoky wok fried rice with egg, chicken and spring onions.", ingredients: ["Rice", "Chicken", "Egg", "Spring onion", "Soy"] },
      { id: "fm2", name: "Chilli Chicken (Dry)", veg: false, price: 189, img: IMG.fried2, spice: 3, serves: "1–2", time: "15 min",
        desc: "Crispy chicken tossed with green chillies, onions, capsicum and Indo-Chinese sauces.", ingredients: ["Chicken", "Capsicum", "Green chilli", "Soy", "Garlic"] },
      { id: "fm3", name: "Veg Noodles", veg: true, price: 129, img: IMG.ramen, spice: 1, serves: "1", time: "12 min",
        desc: "Classic street-style hakka noodles with crunchy vegetables.", ingredients: ["Noodles", "Cabbage", "Carrot", "Capsicum"] },
      { id: "fm4", name: "Chicken Burger + Fries Combo", veg: false, price: 199, img: IMG.burger, best: true, spice: 1, serves: "1", time: "15 min",
        desc: "Crispy chicken burger with salted fries — a flat-price combo.", ingredients: ["Chicken patty", "Bun", "Fries", "Mayo"] },
      { id: "fm5", name: "Margherita Pizza (8\")", veg: true, price: 169, img: IMG.pizza, spice: 0, serves: "1", time: "18 min",
        desc: "Hand-stretched base, tangy tomato sauce and loads of mozzarella.", ingredients: ["Pizza base", "Tomato sauce", "Mozzarella", "Basil"] },
      { id: "fm6", name: "Peri Peri Fries", veg: true, price: 99, img: IMG.fries, spice: 2, serves: "1", time: "10 min",
        desc: "Golden fries dusted with our house peri peri spice.", ingredients: ["Potato", "Peri peri seasoning"] },
    ],
  },
  {
    slug: "biriyanees", name: "Biriyani & More", short: "Biriyani & More", sub: "Biriyanees",
    logo: "assets/logos/biriyanees.png", bg: "#FBEBD8", c: "#7A1F1F", icon: "fa-bowl-rice",
    tagline: "Dum biryani from a quarter to a family pot",
    about: "A biryani-only kitchen for biryani lovers. Slow dum-cooked in handis, sold in plain, quarter, half, full and family portions — with 2–3 exclusive varieties you won't find on any other brand.",
    focus: "Biryani lovers", offers: "Occasional offers on slow days & festivals", menu: "Biryani in plain, quarter, half, full & family",
    category: "Biryani",
    products: [
      { id: "bi1", name: "Chicken Dum Biryani", veg: false, price: 179, img: IMG.biryani, best: true, spice: 2, serves: "by size", time: "20 min", sizes: BIRYANI_SIZES(179),
        desc: "Long-grain basmati layered with marinated chicken, saffron, fried onions and mint — sealed and dum-cooked.", ingredients: ["Basmati rice", "Chicken", "Saffron", "Fried onion", "Mint", "Ghee"] },
      { id: "bi2", name: "Mutton Biryani", veg: false, price: 259, img: IMG.biryani2, spice: 2, serves: "by size", time: "25 min", sizes: BIRYANI_SIZES(259),
        desc: "Tender mutton pieces slow-cooked with aromatic whole spices and fragrant basmati.", ingredients: ["Basmati rice", "Mutton", "Whole spices", "Yogurt", "Ghee"] },
      { id: "bi3", name: "Biriyanees Special Ghee Roast Biryani", veg: false, price: 219, img: IMG.biryani, exclusive: true, spice: 3, serves: "by size", time: "25 min", sizes: BIRYANI_SIZES(219),
        desc: "Exclusive to Biriyanees — fiery ghee-roast chicken folded into dum biryani.", ingredients: ["Basmati rice", "Chicken", "Ghee roast masala", "Curry leaves"] },
      { id: "bi4", name: "Egg Biryani", veg: false, price: 149, img: IMG.biryani2, spice: 2, serves: "by size", time: "18 min", sizes: BIRYANI_SIZES(149),
        desc: "Masala-fried boiled eggs layered with spiced biryani rice.", ingredients: ["Basmati rice", "Egg", "Biryani masala", "Fried onion"] },
      { id: "bi5", name: "Veg Dum Biryani", veg: true, price: 139, img: IMG.biryani, spice: 1, serves: "by size", time: "18 min", sizes: BIRYANI_SIZES(139),
        desc: "Seasonal vegetables and paneer dum-cooked with saffron rice.", ingredients: ["Basmati rice", "Mixed veg", "Paneer", "Saffron"] },
      { id: "bi6", name: "Prawn Biryani (Exclusive)", veg: false, price: 289, img: IMG.biryani2, exclusive: true, spice: 2, serves: "by size", time: "25 min", sizes: BIRYANI_SIZES(289),
        desc: "Coastal-style prawn biryani — only on Biriyanees.", ingredients: ["Basmati rice", "Prawns", "Coconut", "Coastal masala"] },
    ],
  },
  {
    slug: "veg-and-co", name: "Veg & Co", short: "Veg & Co", sub: "Fresh, Delicious & Pure",
    logo: "assets/logos/vegandco.png", bg: "#F8F7F2", c: "#2FA85A", icon: "fa-leaf", pureVeg: true,
    tagline: "100% pure veg kitchen",
    about: "Our 100% pure veg brand. North Indian curries, rice, thalis and sweets, with no meat or egg on the menu.",
    focus: "Pure veg customers", offers: "Occasional festival & weekend offers", menu: "Veg items only",
    category: "Pure Veg",
    products: [
      { id: "vc1", name: "Paneer Butter Masala", veg: true, price: 239, img: IMG.paneer, best: true, spice: 1, serves: "1–2", time: "18 min",
        desc: "Soft paneer in a creamy, mildly sweet tomato-cashew gravy.", ingredients: ["Paneer", "Tomato", "Cashew", "Butter", "Cream"] },
      { id: "vc2", name: "Dal Makhani", veg: true, price: 199, img: IMG.curry2, spice: 1, serves: "1–2", time: "15 min",
        desc: "Black lentils slow-cooked overnight with butter and cream.", ingredients: ["Black urad", "Rajma", "Butter", "Cream"] },
      { id: "vc3", name: "Veg Kolhapuri", veg: true, price: 209, img: IMG.curry, spice: 3, serves: "1–2", time: "18 min",
        desc: "Mixed vegetables in a fiery Kolhapuri masala.", ingredients: ["Mixed veg", "Coconut", "Kolhapuri masala"] },
      { id: "vc4", name: "Veg Pulao", veg: true, price: 169, img: IMG.biryani, spice: 0, serves: "1", time: "15 min",
        desc: "Fragrant basmati cooked with vegetables and whole spices.", ingredients: ["Basmati", "Peas", "Carrot", "Whole spices"] },
      { id: "vc5", name: "Veg Thali", veg: true, price: 219, img: IMG.spread, spice: 1, serves: "1", time: "20 min",
        desc: "Two curries, dal, rice, 2 rotis, salad, pickle and sweet.", ingredients: ["Dal", "Sabzi", "Rice", "Roti", "Sweet"] },
      { id: "vc6", name: "Gulab Jamun (2 pcs)", veg: true, price: 79, img: IMG.dessert2, spice: 0, serves: "1", time: "5 min",
        desc: "Soft khoya dumplings soaked in rose-cardamom syrup.", ingredients: ["Khoya", "Sugar syrup", "Cardamom", "Rose water"] },
    ],
  },
  {
    slug: "smokecut", name: "Smokecut & Co", short: "Smokecut & Co", sub: "Oil & Sugar Free",
    logo: null, bg: "#1F2A1C", c: "#7FB241", icon: "fa-heart-pulse",
    tagline: "Oil-free, sugar-free, high protein",
    about: "The health brand. Every dish is cooked oil-free and sugar-free — grilled, smoked, steamed or air-fried — built for fitness lovers and health-conscious eaters.",
    focus: "Health-conscious customers", offers: "No discounts (health premium) — small trial offers only", menu: "Oil & sugar-free food only",
    category: "Healthy",
    products: [
      { id: "sm1", name: "Smoked Chicken Breast Bowl", veg: false, price: 299, img: IMG.bowl, best: true, spice: 1, serves: "1", time: "20 min",
        desc: "Oil-free smoked chicken breast with brown rice, greens and a yogurt-herb dressing. ~42g protein.", ingredients: ["Chicken breast", "Brown rice", "Greens", "Hung curd dressing"] },
      { id: "sm2", name: "Grilled Paneer Protein Salad", veg: true, price: 259, img: IMG.salad, spice: 0, serves: "1", time: "15 min",
        desc: "Grilled low-fat paneer, chickpeas, cucumber, cherry tomatoes and lemon dressing.", ingredients: ["Paneer", "Chickpeas", "Cucumber", "Tomato", "Lemon"] },
      { id: "sm3", name: "Tandoori Fish (Oil-free)", veg: false, price: 349, img: IMG.fish, spice: 2, serves: "1", time: "25 min",
        desc: "Fish fillet marinated in yogurt and spices, charcoal-grilled without a drop of oil.", ingredients: ["Fish fillet", "Yogurt", "Spices", "Lemon"] },
      { id: "sm4", name: "Chicken Tikka (No Oil)", veg: false, price: 279, img: IMG.grill, spice: 2, serves: "1–2", time: "20 min",
        desc: "Classic tikka, smoke-grilled — all flavour, zero oil.", ingredients: ["Chicken", "Hung curd", "Tikka spices"] },
      { id: "sm5", name: "Quinoa Veg Bowl", veg: true, price: 249, img: IMG.salad2, spice: 0, serves: "1", time: "15 min",
        desc: "Quinoa with roasted veggies, sprouts and mint chutney.", ingredients: ["Quinoa", "Roasted veg", "Sprouts", "Mint"] },
    ],
  },
  {
    slug: "veg-combos", name: "Veg Combos", short: "Veg Combos", sub: "Solo Meal Boxes",
    logo: null, bg: "#1E6B3E", c: "#2E9E5B", icon: "fa-box-open", pureVeg: true,
    tagline: "One person, one box, a full veg meal",
    about: "Quick single-serve veg meal boxes for lunch and solo dining. Fixed combo price — the price is the offer.",
    focus: "Single person", offers: "Fixed combo price", menu: "1-person veg combos only",
    category: "Combos",
    products: [
      { id: "vb1", name: "Paneer Rice Bowl Combo", veg: true, price: 179, img: IMG.paneer, best: true, spice: 1, serves: "1", time: "15 min",
        desc: "Paneer butter masala + jeera rice + salad + a sweet.", ingredients: ["Paneer curry", "Jeera rice", "Salad", "Sweet"] },
      { id: "vb2", name: "Dal Rice Comfort Box", veg: true, price: 139, img: IMG.curry2, spice: 1, serves: "1", time: "12 min",
        desc: "Dal tadka, steamed rice, papad and pickle.", ingredients: ["Dal tadka", "Rice", "Papad", "Pickle"] },
      { id: "vb3", name: "Chole Kulcha Box", veg: true, price: 149, img: IMG.curry, spice: 2, serves: "1", time: "12 min",
        desc: "Spicy Punjabi chole with 2 butter kulchas and onions.", ingredients: ["Chole", "Kulcha", "Onion", "Lemon"] },
      { id: "vb4", name: "Veg Biryani Box", veg: true, price: 159, img: IMG.biryani, spice: 1, serves: "1", time: "15 min",
        desc: "Veg biryani with raita and salan.", ingredients: ["Veg biryani", "Raita", "Salan"] },
      { id: "vb5", name: "Veg Noodles + Manchurian", veg: true, price: 169, img: IMG.ramen, spice: 2, serves: "1", time: "15 min",
        desc: "Hakka noodles with gravy veg manchurian.", ingredients: ["Noodles", "Veg manchurian"] },
    ],
  },
  {
    slug: "nonveg-combos", name: "Non Veg Combos", short: "Non Veg Combos", sub: "Solo Meal Boxes",
    logo: null, bg: "#7E1A14", c: "#C9372C", icon: "fa-drumstick-bite",
    tagline: "Solo non-veg meal boxes at a fixed price",
    about: "Single-serve non-veg meal boxes built for lunch and solo cravings. Fixed combo price — no coupons needed.",
    focus: "Single person", offers: "Fixed combo price", menu: "1-person non-veg combos only",
    category: "Combos",
    products: [
      { id: "nb1", name: "Butter Chicken Rice Box", veg: false, price: 199, img: IMG.curry, best: true, spice: 2, serves: "1", time: "15 min",
        desc: "Butter chicken + jeera rice + salad.", ingredients: ["Butter chicken", "Jeera rice", "Salad"] },
      { id: "nb2", name: "Chicken Biryani Box", veg: false, price: 189, img: IMG.biryani2, spice: 2, serves: "1", time: "15 min",
        desc: "Chicken dum biryani + raita + boiled egg.", ingredients: ["Chicken biryani", "Raita", "Egg"] },
      { id: "nb3", name: "Chilli Chicken + Fried Rice", veg: false, price: 209, img: IMG.noodles, spice: 3, serves: "1", time: "15 min",
        desc: "Indo-Chinese favourite in one box.", ingredients: ["Chilli chicken", "Fried rice"] },
      { id: "nb4", name: "Fish Curry Meal", veg: false, price: 219, img: IMG.curry2, spice: 2, serves: "1", time: "18 min",
        desc: "Home-style fish curry with steamed rice and thoran.", ingredients: ["Fish curry", "Rice", "Thoran"] },
      { id: "nb5", name: "Chicken Wrap Meal", veg: false, price: 179, img: IMG.wrap, spice: 1, serves: "1", time: "12 min",
        desc: "Grilled chicken wrap with fries and a dip.", ingredients: ["Chicken wrap", "Fries", "Dip"] },
    ],
  },
  {
    slug: "snack-bite", name: "Snack Bite", short: "Snack Bite", sub: "All Snacks, One Place",
    logo: null, bg: "#F28C28", c: "#F28C28", icon: "fa-cookie-bite",
    tagline: "Every snack on the menu, veg and non-veg",
    about: "The full snacks menu — veg and non-veg — in one place. Built for evening cravings with snack combo boxes for groups.",
    focus: "Mixed (veg & non-veg)", offers: "Combo pricing in slow hours", menu: "All snack items (veg & non-veg)",
    category: "Snacks",
    products: [
      { id: "sb1", name: "Evening Snack Box", veg: false, price: 299, img: IMG.fried, best: true, spice: 2, serves: "2–3", time: "20 min",
        desc: "Chicken popcorn, veg samosa, fries and two dips.", ingredients: ["Chicken popcorn", "Samosa", "Fries", "Dips"] },
      { id: "sb2", name: "Punjabi Samosa (2 pcs)", veg: true, price: 59, img: IMG.samosa, spice: 1, serves: "1", time: "8 min",
        desc: "Crisp pastry stuffed with spiced potato and peas.", ingredients: ["Potato", "Peas", "Spices"] },
      { id: "sb3", name: "Chicken Momos (8 pcs)", veg: false, price: 149, img: IMG.momos, spice: 1, serves: "1", time: "15 min",
        desc: "Steamed chicken dumplings with fiery red chutney.", ingredients: ["Chicken", "Flour wrapper", "Red chutney"] },
      { id: "sb4", name: "Loaded Fries", veg: true, price: 139, img: IMG.fries, spice: 1, serves: "1", time: "10 min",
        desc: "Fries with cheese sauce, jalapeños and herbs.", ingredients: ["Fries", "Cheese sauce", "Jalapeño"] },
      { id: "sb5", name: "Crispy Fried Chicken (4 pcs)", veg: false, price: 249, img: IMG.fried2, spice: 2, serves: "1–2", time: "18 min",
        desc: "Buttermilk-brined, double-crumbed and fried golden.", ingredients: ["Chicken", "Buttermilk", "Crumb"] },
    ],
  },
  {
    slug: "fresh-veg-bites", name: "Fresh Veg Bites", short: "Fresh Veg Bites", sub: "100% Pure Veg Snacks",
    logo: null, bg: "#4E9A2A", c: "#6BBF3A", icon: "fa-seedling", pureVeg: true,
    tagline: "100% pure veg snacks",
    about: "Pure veg snacks made fresh — crispy, saucy and perfect with chai. Snack combo boxes are the main deal.",
    focus: "Pure veg snack lovers", offers: "Festival / weekend offers & snack combo box", menu: "Veg snacks only",
    category: "Pure Veg",
    products: [
      { id: "fv1", name: "Veg Snack Combo Box", veg: true, price: 219, img: IMG.samosa, best: true, spice: 1, serves: "2", time: "15 min",
        desc: "Samosa, paneer pakora, veg spring rolls and fries.", ingredients: ["Samosa", "Paneer pakora", "Spring rolls", "Fries"] },
      { id: "fv2", name: "Paneer Tikka (6 pcs)", veg: true, price: 199, img: IMG.paneer, spice: 2, serves: "1–2", time: "15 min",
        desc: "Smoky tandoori paneer with mint chutney.", ingredients: ["Paneer", "Capsicum", "Tikka marinade"] },
      { id: "fv3", name: "Veg Momos (8 pcs)", veg: true, price: 119, img: IMG.momos, spice: 1, serves: "1", time: "12 min",
        desc: "Steamed veg dumplings with spicy chutney.", ingredients: ["Cabbage", "Carrot", "Onion", "Wrapper"] },
      { id: "fv4", name: "Peri Peri Fries", veg: true, price: 99, img: IMG.fries, spice: 2, serves: "1", time: "8 min",
        desc: "Crispy fries in house peri peri.", ingredients: ["Potato", "Peri peri"] },
    ],
  },
  {
    slug: "fresh-meat-bite", name: "Fresh Meat Bite", short: "Fresh Meat Bite", sub: "Non-Veg Starters",
    logo: null, bg: "#8E1B1B", c: "#D33A2C", icon: "fa-bacon",
    tagline: "Non-veg starters and crispy bites",
    about: "Non-veg starters and crispy bites. The starter combo box is the main deal.",
    focus: "Non-veg starter lovers", offers: "Slow-day offers & starter combo box", menu: "Non-veg snacks & starters only",
    category: "Starters",
    products: [
      { id: "mb1", name: "Starter Combo Box", veg: false, price: 399, img: IMG.skewers, best: true, spice: 2, serves: "2–3", time: "25 min",
        desc: "Chicken tikka, chicken 65, fish fingers and seekh kebab.", ingredients: ["Chicken tikka", "Chicken 65", "Fish fingers", "Seekh kebab"] },
      { id: "mb2", name: "Chicken 65", veg: false, price: 219, img: IMG.fried2, spice: 3, serves: "1–2", time: "15 min",
        desc: "South-Indian style spicy fried chicken with curry leaves.", ingredients: ["Chicken", "Curry leaves", "Red chilli"] },
      { id: "mb3", name: "Tandoori Chicken (Half)", veg: false, price: 279, img: IMG.grill, spice: 2, serves: "1–2", time: "25 min",
        desc: "Classic tandoori chicken, charred and juicy.", ingredients: ["Chicken", "Yogurt", "Tandoori masala"] },
      { id: "mb4", name: "Crispy Chicken Wings", veg: false, price: 229, img: IMG.fried, spice: 2, serves: "1–2", time: "18 min",
        desc: "Crunchy wings tossed in hot & sticky glaze.", ingredients: ["Chicken wings", "Hot glaze"] },
    ],
  },
  /* ----- Brands 11 & 12: placeholders — rename and fill in when ready ----- */
  {
    slug: "mafiya-sweets", name: "Mafiya Sweets", short: "Mafiya Sweets", sub: "Desserts & Shakes", comingSoon: true,
    logo: null, bg: "#7A2E3A", c: "#B5525F", icon: "fa-ice-cream",
    tagline: "Desserts and shakes, launching soon",
    about: "A dessert and shake brand from the Food Mafiya kitchen, launching soon." /* TODO: brand 11 placeholder — rename and fill in */,
    focus: "Dessert lovers", offers: "Announced at launch", menu: "Desserts & shakes",
    category: "Desserts",
    products: [
      { id: "ms1", name: "Chocolate Lava Cake", veg: true, price: 179, img: IMG.dessert, spice: 0, serves: "1", time: "10 min",
        desc: "Molten chocolate cake with ice cream.", ingredients: ["Chocolate", "Butter", "Ice cream"] },
      { id: "ms2", name: "Fruit Custard Cup", veg: true, price: 119, img: IMG.dessert2, spice: 0, serves: "1", time: "5 min",
        desc: "Chilled vanilla custard with fresh fruits.", ingredients: ["Custard", "Seasonal fruits"] },
    ],
  },
  {
    slug: "chai-mafiya", name: "Chai Mafiya", short: "Chai Mafiya", sub: "Chai & Quick Bites", comingSoon: true,
    logo: null, bg: "#6B4423", c: "#C08A4B", icon: "fa-mug-hot",
    tagline: "Kadak chai and quick bites, launching soon",
    about: "A chai and quick-bite brand from the Food Mafiya kitchen, launching soon." /* TODO: brand 12 placeholder — rename and fill in */,
    focus: "Tea-time crowd", offers: "Announced at launch", menu: "Chai, coffee & quick bites",
    category: "Beverages",
    products: [
      { id: "cm1", name: "Masala Chai", veg: true, price: 39, img: IMG.tea, spice: 0, serves: "1", time: "5 min",
        desc: "Strong kadak chai brewed with ginger and cardamom.", ingredients: ["Tea", "Milk", "Ginger", "Cardamom"] },
      { id: "cm2", name: "Chai + Samosa Combo", veg: true, price: 79, img: IMG.samosa, spice: 1, serves: "1", time: "8 min",
        desc: "The classic evening combo.", ingredients: ["Masala chai", "Samosa"] },
    ],
  },
];

/* Certificates & awards
   - Save each image in public/assets/awards/ under the file name given in "img".
   - "number" links a certificate to its entry in LICENSES (shown in mono).
   - To add a real award, copy a line and set kind: "Award", title, by and year. */
export const AWARDS = [
  { img: "assets/awards/fssai.jpg", kind: "Certificate", title: "FSSAI food business licence", by: "Food Safety and Standards Authority of India", number: "FSSAI Lic. No." },
  { img: "assets/awards/gst.jpg", kind: "Certificate", title: "GST registration", by: "Goods and Services Tax Network", number: "GSTIN" },
  { img: "assets/awards/incorporation.jpg", kind: "Certificate", title: "Certificate of incorporation", by: "Ministry of Corporate Affairs", number: "CIN" },
  { img: "assets/awards/udyam.jpg", kind: "Certificate", title: "Udyam registration", by: "Ministry of MSME", number: "Udyam Reg. No." },
  { img: "assets/awards/trade-licence.jpg", kind: "Certificate", title: "Trade licence", by: "Local municipal body", number: "Trade Licence" },
  // { img: "assets/awards/award-1.jpg", kind: "Award", title: "Award name", by: "Who gave it", year: "2026" },
];

/* Old brand links -> current brand.
   If a brand is renamed and gets a new slug, add  "old-slug": "new-slug"  here.
   /brand/old-slug then redirects to /brand/new-slug (in the browser, and through
   _redirects / vercel.json, which are generated from this list when you run npm run build).
   Only list slugs that are NOT live brands. "snack-bite" is still its own brand, so it is not here. */
export const ALIASES = {
  "biriyani-and-more": "biriyanees",   // the home-page slug for Biriyani & More
};
