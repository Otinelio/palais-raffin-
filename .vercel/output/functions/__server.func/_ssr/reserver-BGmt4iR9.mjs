import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useSearch } from "../_libs/tanstack__react-router.mjs";
import { P as PublicLayout } from "./PublicLayout-BhyYErdA.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { w as waLink } from "./whatsapp-CYlVyU8n.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { C as CircleCheckBig, U as User, P as Phone, a as Calendar, b as Clock, c as Users } from "../_libs/lucide-react.mjs";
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
const TIMES = Array.from({
  length: 15
}, (_, i) => `${String(9 + i).padStart(2, "0")}:00`);
function ReservePage() {
  const {
    pref
  } = useSearch({
    from: "/reserver"
  });
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    date: "",
    time: "19:30",
    pax: 2,
    placement: pref || "Peu importe",
    occasion: "Aucune",
    message: ""
  });
  const [done, setDone] = reactExports.useState(false);
  const send = (e) => {
    e.preventDefault();
    const msg = ["DEMANDE DE RESERVATION — Le Palais Raffiné", "──────────────────────────────────────────", `Nom : ${form.name}`, `Téléphone : ${form.phone}`, `Date : ${form.date}`, `Heure : ${form.time}`, `Nombre de personnes : ${form.pax}`, `Placement : ${form.placement}`, `Occasion : ${form.occasion}`, `Message : ${form.message || "—"}`, "──────────────────────────────────────────", "Merci de confirmer ma réservation."].join("\n");
    window.open(waLink(msg), "_blank");
    setDone(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-40 pb-12 px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Votre Table" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-6xl text-ivory", children: "Réserver une Table" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6", initial: {
        width: 0
      }, animate: {
        width: 80
      } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-2xl mx-auto px-6 pb-24", children: done ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      scale: 0.95
    }, animate: {
      opacity: 1,
      scale: 1
    }, className: "glass-card p-12 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        scale: 0
      }, animate: {
        scale: 1
      }, transition: {
        type: "spring",
        delay: 0.2
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "mx-auto text-gold", size: 72 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-3xl text-ivory mt-6", children: "Votre demande a été envoyée" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/65 mt-3", children: "Nous confirmerons votre réservation sous peu sur WhatsApp." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDone(false), className: "btn-gold-outline mt-8", children: "Nouvelle réservation" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: send, className: "glass-card p-8 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 16 }), label: "Nom complet", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", required: true, value: form.name, onChange: (e) => setForm({
        ...form,
        name: e.target.value
      }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16 }), label: "Téléphone", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", required: true, value: form.phone, onChange: (e) => setForm({
        ...form,
        phone: e.target.value
      }), placeholder: "+228 ..." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 16 }), label: "Date", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input-dark", required: true, value: form.date, onChange: (e) => setForm({
          ...form,
          date: e.target.value
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 16 }), label: "Heure", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "input-dark", value: form.time, onChange: (e) => setForm({
          ...form,
          time: e.target.value
        }), children: TIMES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: t }, t)) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 16 }), label: "Nombre de personnes", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setForm({
          ...form,
          pax: Math.max(1, form.pax - 1)
        }), className: "w-10 h-10 border border-gold/40 rounded-sm text-gold hover:bg-gold hover:text-midnight", children: "−" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 20, value: form.pax, onChange: (e) => setForm({
          ...form,
          pax: Number(e.target.value)
        }), className: "input-dark w-20 text-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setForm({
          ...form,
          pax: Math.min(20, form.pax + 1)
        }), className: "w-10 h-10 border border-gold/40 rounded-sm text-gold hover:bg-gold hover:text-midnight", children: "+" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Préférence de placement", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input-dark", value: form.placement, onChange: (e) => setForm({
        ...form,
        placement: e.target.value
      }), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Salle Intérieure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Terrasse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Peu importe" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Occasion (optionnel)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input-dark", value: form.occasion, onChange: (e) => setForm({
        ...form,
        occasion: e.target.value
      }), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Aucune" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Anniversaire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Repas d'Affaires" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Dîner Romantique" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Autre" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Message ou demande particulière", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "input-dark min-h-24", value: form.message, onChange: (e) => setForm({
        ...form,
        message: e.target.value
      }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold w-full", children: "Envoyer la demande" })
    ] }) })
  ] }) });
}
function Field({
  icon,
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[10px] tracking-[0.25em] uppercase text-gold mb-2 flex items-center gap-2", children: [
      icon,
      label
    ] }),
    children
  ] });
}
export {
  ReservePage as component
};
