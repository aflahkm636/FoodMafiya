/* Routes. Every route is prerendered to static HTML by vite-react-ssg.
   Not ported yet (next step): /brands, /brand/:slug, /awards, /vision, /founder, /contact, /privacy, /terms */
import { StrictMode } from "react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";

export const routes = [
  {
    path: "/",
    element: <StrictMode><Layout /></StrictMode>,
    entry: "src/components/Layout.jsx",
    children: [
      { index: true, element: <Home />, entry: "src/pages/Home.jsx" },
      { path: "404", element: <NotFound />, entry: "src/pages/NotFound.jsx" }, // prerendered as 404.html
      { path: "*", element: <NotFound /> },
    ],
  },
];
