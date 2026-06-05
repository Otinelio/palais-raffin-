import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinLogin } from "./PinLogin-BzglqP0b.mjs";
import { l as loadConfig, f as formatFCFA } from "./configStore-G6EBjvsp.mjs";
import { l as loadOrders, u as updateOrderStatus } from "./ordersStore-WqwTomwO.mjs";
import { S as StatusBadge, s as statusColor } from "./StatusBadge-BJk3BpJg.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { d as ChefHat, L as LogOut, e as Printer } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function QRGenerator() {
  const [n, setN] = reactExports.useState(10);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs tracking-widest uppercase text-gold mb-2", children: "Nombre de tables" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 50, value: n, onChange: (e) => setN(Number(e.target.value) || 1), className: "input-dark w-28" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => window.print(), className: "btn-gold-outline", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14 }),
        " Imprimer"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 print:grid-cols-3", children: Array.from({ length: n }, (_, i) => i + 1).map((num) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-ivory rounded-sm p-4 border-2 border-gold text-midnight text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: `${origin}/table/${num}`, size: 150, bgColor: "#F5F0E8", fgColor: "#0A1835", includeMargin: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-serif text-xl mt-2", children: [
        "Table ",
        num
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-widest uppercase text-midnight/60", children: "Scannez pour commander" })
    ] }, num)) })
  ] });
}
function timeAgo(iso) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1e3);
  if (s < 60) return `il y a ${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  return `il y a ${h}h`;
}
function ReceptionPage() {
  const [authed, setAuthed] = reactExports.useState(false);
  const cfg = reactExports.useMemo(() => loadConfig(), []);
  if (!authed) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinLogin, { correctPin: cfg.receptionPin, onSuccess: () => setAuthed(true), title: "Accès Réception" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, { onLogout: () => setAuthed(false) });
}
function Dashboard({
  onLogout
}) {
  const [orders, setOrders] = reactExports.useState([]);
  const [tab, setTab] = reactExports.useState("live");
  const [lastCount, setLastCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const load = () => setOrders(loadOrders());
    load();
    const t = setInterval(load, 5e3);
    window.addEventListener("storage", load);
    return () => {
      clearInterval(t);
      window.removeEventListener("storage", load);
    };
  }, []);
  reactExports.useEffect(() => {
    const pending = orders.filter((o) => o.status !== "Servie").length;
    if (pending > lastCount && lastCount !== 0) {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.frequency.value = 880;
        g.gain.value = 0.05;
        o.start();
        o.stop(ctx.currentTime + 0.25);
      } catch {
      }
    }
    setLastCount(pending);
    document.title = pending > 0 ? `(${pending}) Nouvelles commandes — Réception` : "Réception — Le Palais Raffiné";
  }, [orders, lastCount]);
  const active = orders.filter((o) => o.status !== "Servie");
  const today = orders.filter((o) => new Date(o.createdAt).toDateString() === (/* @__PURE__ */ new Date()).toDateString());
  const revenue = today.reduce((s, o) => s + o.total, 0);
  const itemCounts = {};
  today.forEach((o) => o.items.forEach((i) => {
    itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty;
  }));
  const topItem = Object.entries(itemCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const activeTables = new Set(active.map((o) => o.tableNumber)).size;
  const updateStatus = (id, s) => {
    updateOrderStatus(id, s);
    setOrders(loadOrders());
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-midnight", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "border-b border-gold/20 bg-midnight-deep", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-serif text-lg", children: [
            "Le Palais ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Raffiné" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ivory/40", children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-[0.2em] uppercase text-ivory/70", children: "Réception" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 text-xs text-ivory/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChefHat, { size: 14, className: "text-gold" }),
            " En ligne"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onLogout, className: "text-ivory/60 hover:text-gold", "aria-label": "Déconnexion", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 18 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 flex gap-2 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab("live"), className: `px-3 py-1.5 text-[11px] tracking-widest uppercase rounded-sm border ${tab === "live" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`, children: "Commandes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab("qr"), className: `px-3 py-1.5 text-[11px] tracking-widest uppercase rounded-sm border ${tab === "qr" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`, children: "QR Codes" })
      ] })
    ] }),
    tab === "qr" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl mb-6", children: "Générateur QR Tables" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(QRGenerator, {})
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl", children: "Commandes en Direct" }),
        active.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-8 text-center text-ivory/50 text-sm", children: "Aucune commande en cours." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: active.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layout: true, initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, exit: {
          opacity: 0,
          x: 50
        }, className: "glass-card p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-sm bg-gold text-midnight flex items-center justify-center font-serif text-xl shrink-0", children: o.tableNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium text-ivory", children: [
                  "Table ",
                  o.tableNumber,
                  o.guestName && ` · ${o.guestName}`
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-ivory/40", children: timeAgo(o.createdAt) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { color: statusColor(o.status), label: o.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-1 text-sm text-ivory/75", children: o.items.map((i, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                i.name,
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-ivory/40", children: [
                  "×",
                  i.qty
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ivory/50", children: formatFCFA(i.price * i.qty) })
            ] }, idx)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-xl text-gold", children: formatFCFA(o.total) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
                o.status === "En attente" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "Confirmée"), className: "px-3 py-1.5 text-[11px] tracking-widest uppercase border border-gold/40 text-gold rounded-sm hover:bg-gold hover:text-midnight", children: "Confirmer" }),
                o.status !== "En préparation" && o.status !== "Servie" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "En préparation"), className: "px-3 py-1.5 text-[11px] tracking-widest uppercase border border-gold/40 text-gold rounded-sm hover:bg-gold hover:text-midnight", children: "En préparation" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStatus(o.id, "Servie"), className: "px-3 py-1.5 text-[11px] tracking-widest uppercase bg-gold text-midnight rounded-sm", children: "Marquer servie" })
              ] })
            ] })
          ] })
        ] }) }, o.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl", children: "Résumé du Jour" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Commandes", v: String(today.length) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Revenu", v: formatFCFA(revenue) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Plat le plus commandé", v: topItem }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Tables actives", v: String(activeTables) })
      ] })
    ] })
  ] });
}
function Stat({
  label,
  v
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-[0.25em] uppercase text-gold mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-2xl text-ivory", children: v })
  ] });
}
export {
  ReceptionPage as component
};
