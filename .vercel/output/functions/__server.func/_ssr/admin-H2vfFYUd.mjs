import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinLogin } from "./PinLogin-BzglqP0b.mjs";
import { l as loadConfig, a as loadMenu, C as CATEGORIES, f as formatFCFA, b as loadReviews, s as saveMenu, c as saveReviews, d as saveConfig } from "./configStore-G6EBjvsp.mjs";
import { l as loadOrders } from "./ordersStore-WqwTomwO.mjs";
import { S as StatusBadge, s as statusColor } from "./StatusBadge-BJk3BpJg.mjs";
import { L as LogOut, i as Plus, j as PenLine, T as Trash2, D as Download, k as Star } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, B as BarChart, X as XAxis, Y as YAxis, T as Tooltip, a as Bar } from "../_libs/recharts.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/clsx.mjs";
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function AdminPage() {
  const [authed, setAuthed] = reactExports.useState(false);
  const cfg = reactExports.useMemo(() => loadConfig(), []);
  if (!authed) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinLogin, { correctPin: cfg.adminPin, onSuccess: () => setAuthed(true), title: "Accès Admin" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDash, { onLogout: () => setAuthed(false) });
}
function AdminDash({
  onLogout
}) {
  const [tab, setTab] = reactExports.useState("menu");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-midnight", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "border-b border-gold/20 bg-midnight-deep", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-serif text-lg", children: [
            "Le Palais ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Raffiné" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ivory/40", children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-[0.2em] uppercase text-ivory/70", children: "Administration" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onLogout, className: "text-ivory/60 hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 flex gap-2 pb-3 overflow-x-auto", children: [["menu", "Menu"], ["orders", "Commandes"], ["analytics", "Analytique"], ["reviews", "Avis"], ["settings", "Paramètres"]].map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(id), className: `px-3 py-1.5 whitespace-nowrap text-[11px] tracking-widest uppercase rounded-sm border ${tab === id ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`, children: label }, id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-8", children: [
      tab === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuManager, {}),
      tab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersHistory, {}),
      tab === "analytics" && /* @__PURE__ */ jsxRuntimeExports.jsx(Analytics, {}),
      tab === "reviews" && /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewsManager, {}),
      tab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, {})
    ] })
  ] });
}
function MenuManager() {
  const [items, setItems] = reactExports.useState(() => loadMenu());
  const [editing, setEditing] = reactExports.useState(null);
  const save = (it) => {
    const next = items.some((x) => x.id === it.id) ? items.map((x) => x.id === it.id ? it : x) : [...items, it];
    setItems(next);
    saveMenu(next);
    setEditing(null);
  };
  const del = (id) => {
    const next = items.filter((x) => x.id !== id);
    setItems(next);
    saveMenu(next);
  };
  const toggle = (id) => {
    const next = items.map((x) => x.id === id ? {
      ...x,
      available: !x.available
    } : x);
    setItems(next);
    saveMenu(next);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-serif text-2xl", children: [
        "Menu (",
        items.length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing({
        id: crypto.randomUUID(),
        name: "",
        description: "",
        price: 0,
        category: CATEGORIES[0],
        image: "",
        available: true
      }), className: "btn-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
        " Ajouter un plat"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-midnight-deep text-[10px] tracking-widest uppercase text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left", children: "Nom" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left", children: "Catégorie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right", children: "Prix" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-center", children: "Dispo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.image, alt: "", className: "w-12 h-12 object-cover rounded-sm" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-ivory", children: it.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-ivory/60 text-xs", children: it.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right text-gold", children: formatFCFA(it.price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(it.id), className: `w-10 h-5 rounded-full relative transition-colors ${it.available ? "bg-gold" : "bg-ivory/20"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-0.5 w-4 h-4 rounded-full bg-midnight transition-all ${it.available ? "left-5" : "left-0.5"}` }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3 text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(it), className: "text-ivory/60 hover:text-gold mr-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 15 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => del(it.id), className: "text-ivory/60 hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 }) })
        ] })
      ] }, it.id)) })
    ] }) }),
    editing && /* @__PURE__ */ jsxRuntimeExports.jsx(ItemModal, { item: editing, onSave: save, onClose: () => setEditing(null) })
  ] });
}
function ItemModal({
  item,
  onSave,
  onClose
}) {
  const [f, setF] = reactExports.useState(item);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
    opacity: 0
  }, animate: {
    opacity: 1
  }, className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    scale: 0.95
  }, animate: {
    scale: 1
  }, className: "glass-card p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-2xl mb-5", children: item.name ? "Modifier" : "Nouveau plat" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", placeholder: "Image URL", value: f.image, onChange: (e) => setF({
        ...f,
        image: e.target.value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", placeholder: "Nom", value: f.name, onChange: (e) => setF({
        ...f,
        name: e.target.value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "input-dark", placeholder: "Description", value: f.description, onChange: (e) => setF({
        ...f,
        description: e.target.value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "input-dark", value: f.category, onChange: (e) => setF({
        ...f,
        category: e.target.value
      }), children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", type: "number", placeholder: "Prix FCFA", value: f.price, onChange: (e) => setF({
        ...f,
        price: Number(e.target.value)
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", placeholder: "Badge (optionnel)", value: f.badge || "", onChange: (e) => setF({
        ...f,
        badge: e.target.value || void 0
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: f.available, onChange: (e) => setF({
          ...f,
          available: e.target.checked
        }) }),
        " Disponible"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(f), className: "btn-gold flex-1", children: "Enregistrer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "btn-gold-outline flex-1", children: "Annuler" })
    ] })
  ] }) });
}
function OrdersHistory() {
  const [orders, setOrders] = reactExports.useState(() => loadOrders());
  const [filterStatus, setFilterStatus] = reactExports.useState("Tous");
  const [filterTable, setFilterTable] = reactExports.useState("");
  reactExports.useEffect(() => {
    const t = setInterval(() => setOrders(loadOrders()), 5e3);
    return () => clearInterval(t);
  }, []);
  const filtered = orders.filter((o) => (filterStatus === "Tous" || o.status === filterStatus) && (filterTable === "" || o.tableNumber === filterTable));
  const exportText = () => {
    const text = filtered.map((o) => `[${new Date(o.createdAt).toLocaleString("fr-FR")}] Table ${o.tableNumber} — ${o.status}
${o.items.map((i) => `  ${i.name} ×${i.qty} — ${formatFCFA(i.price * i.qty)}`).join("\n")}
  Total : ${formatFCFA(o.total)}`).join("\n\n");
    navigator.clipboard.writeText(text);
    alert("Historique copié dans le presse-papiers.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6 flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl", children: "Historique des commandes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportText, className: "btn-gold-outline", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
        " Exporter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mb-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filterStatus, onChange: (e) => setFilterStatus(e.target.value), className: "input-dark w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Tous" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "En attente" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Confirmée" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "En préparation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Servie" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark w-32", placeholder: "Table", value: filterTable, onChange: (e) => setFilterTable(e.target.value) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      filtered.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4 flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
            "Table ",
            o.tableNumber,
            o.guestName && ` · ${o.guestName}`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-ivory/50", children: [
            new Date(o.createdAt).toLocaleString("fr-FR"),
            " · ",
            o.items.length,
            " articles"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold font-serif text-lg", children: formatFCFA(o.total) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { color: statusColor(o.status), label: o.status })
        ] })
      ] }, o.id)),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-ivory/50 py-8", children: "Aucune commande." })
    ] })
  ] });
}
function Analytics() {
  const orders = reactExports.useMemo(() => loadOrders(), []);
  const today = orders.filter((o) => new Date(o.createdAt).toDateString() === (/* @__PURE__ */ new Date()).toDateString());
  const todayRev = today.reduce((s, o) => s + o.total, 0);
  const weekRev = orders.filter((o) => Date.now() - new Date(o.createdAt).getTime() < 7 * 864e5).reduce((s, o) => s + o.total, 0);
  const weekData = Array.from({
    length: 7
  }, (_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toLocaleDateString("fr-FR", {
      weekday: "short"
    });
    const r = orders.filter((o) => new Date(o.createdAt).toDateString() === d.toDateString()).reduce((s, o) => s + o.total, 0);
    return {
      jour: key,
      revenu: r
    };
  });
  const counts = {};
  orders.forEach((o) => o.items.forEach((i) => {
    counts[i.name] = (counts[i.name] || 0) + i.qty;
  }));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([nom, qte]) => ({
    nom,
    qte
  }));
  const hours = {};
  orders.forEach((o) => {
    const h = new Date(o.createdAt).getHours();
    hours[h] = (hours[h] || 0) + 1;
  });
  const hoursData = Array.from({
    length: 15
  }, (_, i) => ({
    heure: `${9 + i}h`,
    commandes: hours[9 + i] || 0
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-widest uppercase text-gold", children: "Revenu aujourd'hui" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-3xl text-ivory mt-2", children: formatFCFA(todayRev) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-widest uppercase text-gold", children: "Revenu (7j)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-3xl text-ivory mt-2", children: formatFCFA(weekRev) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl mb-4", children: "Revenu hebdomadaire" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: weekData, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "jour", stroke: "#F5F0E8", tick: {
          fontSize: 11
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { stroke: "#F5F0E8", tick: {
          fontSize: 11
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          background: "#0A1835",
          border: "1px solid #C9A84C"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "revenu", fill: "#C9A84C", radius: [4, 4, 0, 0] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl mb-4", children: "Top 5 plats" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: top, layout: "vertical", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { type: "number", stroke: "#F5F0E8", tick: {
            fontSize: 11
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { type: "category", dataKey: "nom", stroke: "#F5F0E8", tick: {
            fontSize: 10
          }, width: 140 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "#0A1835",
            border: "1px solid #C9A84C"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "qte", fill: "#C9A84C", radius: [0, 4, 4, 0] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl mb-4", children: "Heures de pointe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: hoursData, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "heure", stroke: "#F5F0E8", tick: {
            fontSize: 10
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { stroke: "#F5F0E8", tick: {
            fontSize: 11
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "#0A1835",
            border: "1px solid #C9A84C"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "commandes", fill: "#C9A84C", radius: [4, 4, 0, 0] })
        ] }) })
      ] })
    ] })
  ] });
}
function ReviewsManager() {
  const [reviews, setReviews] = reactExports.useState(() => loadReviews());
  const [f, setF] = reactExports.useState({
    id: "",
    name: "",
    rating: 5,
    text: "",
    date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
  });
  const add = () => {
    if (!f.name || !f.text) return;
    const next = [...reviews, {
      ...f,
      id: crypto.randomUUID()
    }];
    setReviews(next);
    saveReviews(next);
    setF({
      id: "",
      name: "",
      rating: 5,
      text: "",
      date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    });
  };
  const remove = (id) => {
    const next = reviews.filter((r) => r.id !== id);
    setReviews(next);
    saveReviews(next);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl mb-6", children: "Avis Clients" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5 mb-6 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", placeholder: "Nom", value: f.name, onChange: (e) => setF({
        ...f,
        name: e.target.value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "input-dark", placeholder: "Texte de l'avis", value: f.text, onChange: (e) => setF({
        ...f,
        text: e.target.value
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setF({
        ...f,
        rating: n
      }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 20, fill: n <= f.rating ? "#C9A84C" : "transparent", className: "text-gold" }) }, n)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: add, className: "btn-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
        " Ajouter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: reviews.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4 flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          Array.from({
            length: r.rating
          }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 12, fill: "#C9A84C", className: "text-gold" }, i)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium ml-2", children: r.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-ivory/40", children: [
            "· ",
            r.date
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ivory/70", children: r.text })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(r.id), className: "text-ivory/60 hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 }) })
    ] }, r.id)) })
  ] });
}
function Settings() {
  const [cfg, setCfg] = reactExports.useState(() => loadConfig());
  const save = () => {
    saveConfig(cfg);
    alert("PINs mis à jour.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl mb-6", children: "Gestion des PINs" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-widest uppercase text-gold", children: "PIN Réception" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark mt-2", maxLength: 4, value: cfg.receptionPin, onChange: (e) => setCfg({
          ...cfg,
          receptionPin: e.target.value.replace(/\D/g, "")
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-widest uppercase text-gold", children: "PIN Admin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark mt-2", maxLength: 4, value: cfg.adminPin, onChange: (e) => setCfg({
          ...cfg,
          adminPin: e.target.value.replace(/\D/g, "")
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "btn-gold w-full", children: "Enregistrer" })
    ] })
  ] });
}
export {
  AdminPage as component
};
