import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { f as formatFCFA } from "./configStore-G6EBjvsp.mjs";
import { w as waLink } from "./whatsapp-CYlVyU8n.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { i as Plus, X, C as CircleCheckBig, T as Trash2, n as Truck, o as Package, h as MessageCircle } from "../_libs/lucide-react.mjs";
import { c as create } from "../_libs/zustand.mjs";
const useCart = create((set, get) => ({
  items: [],
  isOpen: false,
  add: (item) => set((s) => {
    const ex = s.items.find((i) => i.id === item.id);
    if (ex) return { items: s.items.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
    return { items: [...s.items, { ...item, qty: 1 }] };
  }),
  remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
  setQty: (id, qty) => set((s) => ({
    items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => i.id === id ? { ...i, qty } : i)
  })),
  clear: () => set({ items: [] }),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
  count: () => get().items.reduce((s, i) => s + i.qty, 0)
}));
function MenuCard({ item }) {
  const add = useCart((s) => s.add);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-50px" },
      transition: { duration: 0.5 },
      whileHover: { y: -4 },
      className: "group bg-card border border-border rounded-sm overflow-hidden flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden bg-midnight-deep", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.image,
              alt: item.name,
              loading: "lazy",
              className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            }
          ),
          item.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-widest uppercase bg-gold text-midnight font-semibold rounded-sm", children: item.badge })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex-1 flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-ivory leading-tight", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ivory/55 mt-2 flex-1 leading-relaxed", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold font-medium tracking-wide", children: formatFCFA(item.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.button,
              {
                whileTap: { scale: 0.92 },
                onClick: () => add({ id: item.id, name: item.name, price: item.price }),
                className: "inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-gold border border-gold/50 px-3 py-1.5 rounded-sm hover:bg-gold hover:text-midnight transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
                  " Ajouter"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function CartDrawer() {
  const { items, isOpen, close, setQty, remove, total, clear } = useCart();
  const [mode, setMode] = reactExports.useState("delivery");
  const [address, setAddress] = reactExports.useState("");
  const [sent, setSent] = reactExports.useState(false);
  const submit = () => {
    const lines = items.map((i) => `${i.name} x${i.qty} — ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = [
      "Nouvelle commande — Le Palais Raffiné",
      "─────────────────────────────────────",
      lines,
      "─────────────────────────────────────",
      `Total : ${formatFCFA(total())}`,
      `Type : ${mode === "delivery" ? "Livraison" : "À emporter"}`,
      mode === "delivery" ? `Adresse : ${address || "—"}` : "",
      "─────────────────────────────────────",
      "Merci de confirmer ma commande."
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank");
    setSent(true);
    setTimeout(() => {
      clear();
      setSent(false);
      close();
    }, 1800);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: close,
        className: "fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "tween", ease: "easeOut", duration: 0.35 },
        className: "fixed top-0 right-0 bottom-0 z-[71] w-full max-w-md bg-midnight-deep border-l border-gold/30 flex flex-col",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-5 border-b border-gold/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-2xl", children: "Votre Commande" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "text-ivory/70 hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) })
          ] }),
          sent ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center px-6 text-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "text-gold", size: 56 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-2xl", children: "Commande envoyée" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 text-sm", children: "Nous vous recontactons sur WhatsApp." })
          ] }) : items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center text-ivory/50 text-sm", children: "Votre panier est vide." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 pb-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-ivory", children: i.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gold mt-1", children: formatFCFA(i.price) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(i.id, i.qty - 1), className: "w-7 h-7 rounded-sm border border-border text-ivory/70 hover:border-gold hover:text-gold", children: "−" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center text-sm", children: i.qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(i.id, i.qty + 1), className: "w-7 h-7 rounded-sm border border-border text-ivory/70 hover:border-gold hover:text-gold", children: "+" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(i.id), className: "ml-2 text-ivory/40 hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
              ] })
            ] }, i.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-t border-gold/20 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setMode("delivery"),
                    className: `flex items-center justify-center gap-2 py-2.5 text-xs tracking-widest uppercase rounded-sm border ${mode === "delivery" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 14 }),
                      " Livraison"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setMode("takeaway"),
                    className: `flex items-center justify-center gap-2 py-2.5 text-xs tracking-widest uppercase rounded-sm border ${mode === "takeaway" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 14 }),
                      " À emporter"
                    ]
                  }
                )
              ] }),
              mode === "delivery" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  className: "input-dark",
                  placeholder: "Votre adresse de livraison",
                  value: address,
                  onChange: (e) => setAddress(e.target.value)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ivory/60", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-2xl text-gold", children: formatFCFA(total()) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: submit, className: "btn-gold w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 16 }),
                " Commander via WhatsApp"
              ] })
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function CartFab() {
  const { count, toggle } = useCart();
  const n = count();
  if (n === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      initial: { scale: 0 },
      animate: { scale: 1 },
      onClick: toggle,
      className: "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gold text-midnight shadow-lg flex items-center justify-center hover:scale-110 transition-transform",
      "aria-label": "Panier",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "21", r: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "20", cy: "21", r: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-midnight text-gold text-[11px] font-bold flex items-center justify-center border border-gold", children: n })
      ]
    }
  );
}
export {
  CartDrawer as C,
  MenuCard as M,
  CartFab as a,
  useCart as u
};
