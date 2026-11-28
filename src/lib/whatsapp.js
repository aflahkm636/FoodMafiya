/* Every WhatsApp link on the site is built here.
   The number comes from src/data/config.js (site.whatsapp).
   Message text is word-for-word the same as the original site. */
import { site } from "../data/config.js";
import { rupee } from "./format.js";

export const waLink = (msg) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const MSG = {
  hello: "Hi Food Mafiya",
  order: "Hi Food Mafiya, I'd like to place an order",
  founder: "Hi, I'd like to get in touch with the founder of Food Mafiya",
  askBrand: (brandName) => `Hi Food Mafiya, I'd like to order from ${brandName}`,

  /* Brand page: one dish, optional size, quantity */
  product: (brandName, p, size, qty = 1) => {
    const unit = size ? size.price : p.price;
    return [`Hi Food Mafiya, I'd like to order:`, ``, `*${p.name}*${size ? ` (${size.name})` : ""}`, `Brand: ${brandName}`, `Type: ${p.veg ? "Veg" : "Non-veg"}`,
      `Price: ${rupee(unit)}`, `Quantity: ${qty}`, `Total: ${rupee(unit * qty)}`, ``, `Please confirm availability and delivery`].join("\n");
  },

  /* Home page catering form (d = name, phone, date, headcount, message) */
  catering: (d) => [`*Catering / bulk order enquiry*`, ``, `Name: ${d.name}`, `Phone: ${d.phone}`, `Event date: ${d.date}`, `Headcount: ${d.headcount}`, d.message ? `\n${d.message}` : ""].join("\n"),

  /* Home page offers sign-up */
  newsletter: (email) => [`*Offers list sign-up*`, ``, `Email: ${email}`, ``, `Please add me to the Food Mafiya offers list and send my 10% code for my first direct order.`].join("\n"),

  /* Contact page form (d = name, phone, email, type, brand, message) */
  contact: (d) => [`*Website enquiry*`, ``, `Name: ${d.name}`, `Phone: ${d.phone}`, d.email ? `Email: ${d.email}` : null, `Enquiry: ${d.type}`, d.brand ? `Brand: ${d.brand}` : null, ``, d.message].filter((x) => x !== null).join("\n"),
};
