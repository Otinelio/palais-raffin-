import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PublicLayout } from "./PublicLayout-BhyYErdA.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { a as loadMenu, C as CATEGORIES } from "./configStore-G6EBjvsp.mjs";
import { M as MenuCard, C as CartDrawer, a as CartFab } from "./CartDrawer-CeIL7BAo.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/lucide-react.mjs";
import "./whatsapp-CYlVyU8n.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function MenuPage() {
  const menu = reactExports.useMemo(() => loadMenu(), []);
  const [active, setActive] = reactExports.useState(CATEGORIES[0]);
  const refs = reactExports.useRef({});
  const scrollTo = (c) => {
    setActive(c);
    refs.current[c]?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };
  reactExports.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.getAttribute("data-cat"));
    }, {
      rootMargin: "-30% 0px -60% 0px",
      threshold: [0.1, 0.5]
    });
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-40 pb-16 px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "La Carte" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-6xl text-ivory", children: "Notre Menu" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6", initial: {
        width: 0
      }, animate: {
        width: 80
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-ivory/60 max-w-xl mx-auto", children: "Une cuisine soignée, mise en valeur par des produits frais et une touche d'audace." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-20 z-30 bg-midnight-deep/95 backdrop-blur-md border-y border-gold/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto scrollbar-hide", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => scrollTo(c), className: `whitespace-nowrap px-4 py-2 text-[11px] tracking-widest uppercase rounded-sm border transition-all ${active === c ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70 hover:border-gold"}`, children: c }, c)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-10 py-16 space-y-24", children: CATEGORIES.map((c) => {
      const items = menu.filter((m) => m.category === c && m.available);
      if (items.length === 0) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: (el) => {
        refs.current[c] = el;
      }, "data-cat": c, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl text-ivory", children: c }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-4", initial: {
            width: 0
          }, whileInView: {
            width: 60
          }, viewport: {
            once: true
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: items.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuCard, { item: m }, m.id)) })
      ] }, c);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartFab, {})
  ] }) });
}
export {
  MenuPage as component
};
