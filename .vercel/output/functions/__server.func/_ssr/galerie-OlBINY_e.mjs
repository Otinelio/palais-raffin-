import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PublicLayout } from "./PublicLayout-BhyYErdA.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { X, f as ChevronLeft, g as ChevronRight } from "../_libs/lucide-react.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const IMAGES = [{
  src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80",
  cat: "Plats",
  caption: "Rôti de bœuf signature"
}, {
  src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80",
  cat: "Plats",
  caption: "Plats raffinés"
}, {
  src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80",
  cat: "Grillades",
  caption: "Brochettes maison"
}, {
  src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1200&q=80",
  cat: "Grillades",
  caption: "Plateau grillade"
}, {
  src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=1200&q=80",
  cat: "Bar & Cocktails",
  caption: "Mojito signature"
}, {
  src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80",
  cat: "Bar & Cocktails",
  caption: "Whisky sour"
}, {
  src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
  cat: "Terrasse",
  caption: "Terrasse étoilée"
}, {
  src: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80",
  cat: "Terrasse",
  caption: "Cocktails en terrasse"
}, {
  src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
  cat: "Ambiance",
  caption: "Salle intime"
}, {
  src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&q=80",
  cat: "Ambiance",
  caption: "Tables dressées"
}, {
  src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80",
  cat: "Ambiance",
  caption: "Lumière du soir"
}, {
  src: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=1200&q=80",
  cat: "Plats",
  caption: "Burger gourmet"
}, {
  src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&q=80",
  cat: "Plats",
  caption: "Pizza artisanale"
}, {
  src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1200&q=80",
  cat: "Plats",
  caption: "Fondant chocolat"
}];
const TABS = ["Tous", "Plats", "Grillades", "Bar & Cocktails", "Terrasse", "Ambiance"];
function GalleryPage() {
  const [tab, setTab] = reactExports.useState("Tous");
  const [open, setOpen] = reactExports.useState(null);
  const list = tab === "Tous" ? IMAGES : IMAGES.filter((i) => i.cat === tab);
  const next = () => setOpen((i) => i === null ? null : (i + 1) % list.length);
  const prev = () => setOpen((i) => i === null ? null : (i - 1 + list.length) % list.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-40 pb-12 px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Visuel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-6xl text-ivory", children: "Galerie" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6", initial: {
        width: 0
      }, animate: {
        width: 80
      } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 py-8 flex flex-wrap justify-center gap-2", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `px-4 py-2 text-[11px] tracking-widest uppercase rounded-sm border transition-all ${tab === t ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70 hover:border-gold"}`, children: t }, t)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-10 pb-24 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4", children: list.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { initial: {
      opacity: 0,
      scale: 0.96
    }, whileInView: {
      opacity: 1,
      scale: 1
    }, viewport: {
      once: true
    }, onClick: () => setOpen(i), className: "relative w-full block break-inside-avoid overflow-hidden rounded-sm group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img.src, alt: img.caption, loading: "lazy", className: "w-full h-auto group-hover:scale-105 transition-transform duration-500" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gold/0 group-hover:bg-gold/20 transition-colors flex items-end p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-0 group-hover:opacity-100 text-xs tracking-widest uppercase text-ivory transition-opacity", children: img.caption }) })
    ] }, img.src)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(null), className: "absolute top-6 right-6 text-ivory p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 28 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: prev, className: "absolute left-6 text-ivory p-3 hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 32 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, src: list[open].src, alt: list[open].caption, className: "max-h-[85vh] max-w-[90vw] object-contain" }, open),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: next, className: "absolute right-6 text-ivory p-3 hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 32 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory/80 text-sm tracking-widest uppercase", children: list[open].caption })
    ] }) })
  ] }) });
}
export {
  GalleryPage as component
};
