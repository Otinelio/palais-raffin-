import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const appCss = "/assets/styles-Cya9pqSX.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-midnight px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-serif text-gold", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-serif text-ivory", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-ivory/60", children: "Cette page n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "btn-gold", children: "Retour à l'accueil" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-midnight px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-serif text-ivory", children: "Une erreur s'est produite" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-ivory/60", children: "Veuillez réessayer ou retourner à l'accueil." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        router.invalidate();
        reset();
      }, className: "btn-gold", children: "Réessayer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "btn-gold-outline", children: "Accueil" })
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { name: "description", content: "L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — cuisine raffinée, ambiance intimiste." },
      { name: "theme-color", content: "#0A1835" },
      { property: "og:title", content: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { property: "og:description", content: "L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — cuisine raffinée, ambiance intimiste." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { name: "twitter:description", content: "L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — cuisine raffinée, ambiance intimiste." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ede8ac6c-527e-4f27-8b9c-c1d1a9d0481c/id-preview-49b77e2e--d559c620-0234-4350-bd4c-a6ac26df170a.lovable.app-1780587633540.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ede8ac6c-527e-4f27-8b9c-c1d1a9d0481c/id-preview-49b77e2e--d559c620-0234-4350-bd4c-a6ac26df170a.lovable.app-1780587633540.png" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$8 = () => import("./reserver-BGmt4iR9.mjs");
const Route$8 = createFileRoute("/reserver")({
  head: () => ({
    meta: [{
      title: "Réserver — Le Palais Raffiné"
    }, {
      name: "description",
      content: "Réservez votre table — salle intérieure ou terrasse. Confirmation rapide via WhatsApp."
    }]
  }),
  validateSearch: (s) => ({
    pref: s.pref || ""
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./reception-BKW1R9i-.mjs");
const Route$7 = createFileRoute("/reception")({
  head: () => ({
    meta: [{
      title: "Réception — Le Palais Raffiné"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./menu-C4xR0w7b.mjs");
const Route$6 = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu — Le Palais Raffiné"
    }, {
      name: "description",
      content: "Découvrez notre carte : entrées, grillades, pizzas, desserts et cocktails signature."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./galerie-OlBINY_e.mjs");
const Route$5 = createFileRoute("/galerie")({
  head: () => ({
    meta: [{
      title: "Galerie — Le Palais Raffiné"
    }, {
      name: "description",
      content: "Plongez dans l'univers visuel du Palais Raffiné — plats, terrasse, ambiance."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-Bat0gHaF.mjs");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — Le Palais Raffiné"
    }, {
      name: "description",
      content: "Trouvez-nous à Totsi, Lomé. Téléphone, WhatsApp, horaires et Instagram."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin-H2vfFYUd.mjs");
const Route$3 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — Le Palais Raffiné"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./a-propos-B-sfirzE.mjs");
const Route$2 = createFileRoute("/a-propos")({
  head: () => ({
    meta: [{
      title: "Notre Histoire — Le Palais Raffiné"
    }, {
      name: "description",
      content: "L'histoire et les valeurs du Palais Raffiné, restaurant raffiné au cœur de Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-BT0imYBY.mjs");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé"
    }, {
      name: "description",
      content: "L'art de recevoir au cœur de Lomé. Cuisine raffinée, bar à cocktails, terrasse étoilée."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./table._tableNumber-CkbJ-y0F.mjs");
const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [{
      title: "Commande en salle — Le Palais Raffiné"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ReserverRoute = Route$8.update({
  id: "/reserver",
  path: "/reserver",
  getParentRoute: () => Route$9
});
const ReceptionRoute = Route$7.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$9
});
const MenuRoute = Route$6.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$9
});
const GalerieRoute = Route$5.update({
  id: "/galerie",
  path: "/galerie",
  getParentRoute: () => Route$9
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$9
});
const AdminRoute = Route$3.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$9
});
const AProposRoute = Route$2.update({
  id: "/a-propos",
  path: "/a-propos",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const TableTableNumberRoute = Route.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  AProposRoute,
  AdminRoute,
  ContactRoute,
  GalerieRoute,
  MenuRoute,
  ReceptionRoute,
  ReserverRoute,
  TableTableNumberRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
