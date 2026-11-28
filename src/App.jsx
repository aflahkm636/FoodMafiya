/* Routes. Every route is prerendered to static HTML by vite-react-ssg. */
import { StrictMode } from "react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Brands from "./pages/Brands.jsx";
import BrandRoute, { getStaticPaths as brandPaths } from "./pages/Brand.jsx";
import Awards from "./pages/Awards.jsx";
import Vision from "./pages/Vision.jsx";
import Founder from "./pages/Founder.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import NotFound from "./pages/NotFound.jsx";

const page = (path, Comp, file) => ({ path, element: <Comp />, entry: `src/pages/${file}.jsx` });

export const routes = [
  {
    path: "/",
    element: <StrictMode><Layout /></StrictMode>,
    entry: "src/components/Layout.jsx",
    children: [
      { index: true, element: <Home />, entry: "src/pages/Home.jsx" },
      page("brands", Brands, "Brands"),
      { path: "brand/:slug", element: <BrandRoute />, entry: "src/pages/Brand.jsx", getStaticPaths: brandPaths },
      page("awards", Awards, "Awards"),
      page("vision", Vision, "Vision"),
      page("founder", Founder, "Founder"),
      page("contact", Contact, "Contact"),
      page("privacy", Privacy, "Privacy"),
      page("terms", Terms, "Terms"),
      page("404", NotFound, "NotFound"), // prerendered as 404.html
      { path: "*", element: <NotFound /> },
    ],
  },
];
