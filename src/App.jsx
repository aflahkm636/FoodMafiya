/* Routes. Every route is prerendered to static HTML by vite-react-ssg. */
import { StrictMode } from "react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Brands from "./pages/Brands.jsx";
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
      page("404", NotFound, "NotFound"), // prerendered as 404.html
      { path: "*", element: <NotFound /> },
    ],
  },
];
