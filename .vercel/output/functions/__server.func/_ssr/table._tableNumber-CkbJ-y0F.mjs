import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useParams } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { a as loadMenu, C as CATEGORIES, f as formatFCFA } from "./configStore-G6EBjvsp.mjs";
import { u as useCart, M as MenuCard, C as CartDrawer, a as CartFab } from "./CartDrawer-CeIL7BAo.mjs";
import { l as loadOrders, a as addOrder, c as cartToOrderItems } from "./ordersStore-WqwTomwO.mjs";
import { S as StatusBadge, s as statusColor } from "./StatusBadge-BJk3BpJg.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { C as CircleCheckBig, m as TableProperties } from "../_libs/lucide-react.mjs";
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
import "./whatsapp-CYlVyU8n.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function TablePage() {
  const {
    tableNumber
  } = useParams({
    from: "/table/$tableNumber"
  });
  const menu = reactExports.useMemo(() => loadMenu(), []);
  const [tab, setTab] = reactExports.useState(CATEGORIES[0]);
  const [guestName, setGuestName] = reactExports.useState("");
  const [orderId, setOrderId] = reactExports.useState(null);
  const [status, setStatus] = reactExports.useState("En attente");
  const {
    items,
    total,
    clear
  } = useCart();
  reactExports.useEffect(() => {
    if (!orderId) return;
    const tick = () => {
      const o = loadOrders().find((x) => x.id === orderId);
      if (o) setStatus(o.status);
    };
    tick();
    const t = setInterval(tick, 3e3);
    return () => clearInterval(t);
  }, [orderId]);
  const submit = () => {
    if (items.length === 0) return;
    const o = addOrder({
      tableNumber,
      guestName: guestName || void 0,
      items: cartToOrderItems(items),
      total: total()
    });
    setOrderId(o.id);
    setStatus(o.status);
    clear();
  };
  if (orderId) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-midnight flex items-center justify-center px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "glass-card max-w-md w-full p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        scale: 0
      }, animate: {
        scale: 1
      }, transition: {
        type: "spring",
        delay: 0.2
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "mx-auto text-gold", size: 72 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-3xl mt-6", children: "Commande reçue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/65 mt-3 text-sm", children: "La réception va confirmer dans quelques instants." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center justify-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-[0.2em] uppercase text-ivory/50", children: "Statut" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { color: statusColor(status), label: status })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 pt-6 border-t border-border text-sm text-ivory/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          "Table ",
          tableNumber,
          guestName && ` · ${guestName}`
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gold mt-2 font-serif text-2xl", children: formatFCFA(total()) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        setOrderId(null);
        setStatus("En attente");
      }, className: "btn-gold-outline mt-8", children: "Nouvelle commande" })
    ] }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-midnight", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "text-center py-10 px-6 border-b border-gold/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      scale: 0.9,
      opacity: 0
    }, animate: {
      scale: 1,
      opacity: 1
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-serif text-3xl text-ivory", children: [
        "Le Palais ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Raffiné" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-3 text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableProperties, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs tracking-[0.25em] uppercase", children: [
          "Table ",
          tableNumber
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-4", initial: {
        width: 0
      }, animate: {
        width: 60
      }, transition: {
        delay: 0.3
      } })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-30 bg-midnight-deep/95 backdrop-blur-md border-b border-gold/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(c), className: `whitespace-nowrap px-3 py-1.5 text-[10px] tracking-widest uppercase rounded-sm border ${tab === c ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`, children: c }, c)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: menu.filter((m) => m.category === tab && m.available).map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuCard, { item: m }, m.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 pb-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.25em] uppercase text-gold mb-2", children: "Votre prénom (optionnel)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark mb-4", placeholder: "Marie", value: guestName, onChange: (e) => setGuestName(e.target.value) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ivory/60 text-sm", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-2xl text-gold", children: formatFCFA(total()) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, disabled: items.length === 0, className: "btn-gold w-full disabled:opacity-40 disabled:cursor-not-allowed", children: "Envoyer la commande" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartFab, {})
  ] }) });
}
export {
  TablePage as component
};
