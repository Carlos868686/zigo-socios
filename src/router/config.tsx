import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Gracias from "../pages/gracias/page";
import Legal from "../pages/legal/page";
import Destinos from "../pages/destinos/page";
import OgPreview from "../pages/og-preview/page";
import Admin from "../pages/admin/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/gracias",
    element: <Gracias />,
  },
  {
    path: "/legal",
    element: <Legal />,
  },
  {
    path: "/destinos",
    element: <Destinos />,
  },
  {
    path: "/og-preview",
    element: <OgPreview />,
  },
  {
    path: "/admin",
    element: <Admin />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
