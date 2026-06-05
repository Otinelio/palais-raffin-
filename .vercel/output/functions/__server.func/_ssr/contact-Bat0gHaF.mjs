import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PublicLayout } from "./PublicLayout-BhyYErdA.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { i as isOpenNow, w as waLink } from "./whatsapp-CYlVyU8n.mjs";
import { S as StatusBadge } from "./StatusBadge-BJk3BpJg.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { M as MapPin, P as Phone, h as MessageCircle, b as Clock, E as ExternalLink, S as Send } from "../_libs/lucide-react.mjs";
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
function ContactPage() {
  const open = isOpenNow();
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    message: ""
  });
  const send = (e) => {
    e.preventDefault();
    const msg = `Nouveau message — Le Palais Raffiné
──────────────────────────────────────
Nom : ${form.name}
Email : ${form.email}
Message : ${form.message}`;
    window.open(waLink(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-40 pb-12 px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Nous Rejoindre" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-6xl text-ivory", children: "Contact & Localisation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6 mb-6", initial: {
        width: 0
      }, animate: {
        width: 80
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { color: open ? "green" : "red", label: open ? "Ouvert Maintenant" : "Fermé" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square lg:aspect-auto rounded-sm overflow-hidden border border-gold/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: "https://www.google.com/maps?q=Totsi+Lome+Togo&output=embed", className: "w-full h-full grayscale", loading: "lazy", title: "Carte" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [{
        icon: MapPin,
        t: "Adresse",
        v: "Totsi, Rez-de-chaussée de l'Hôtel Jess, Lomé, Togo"
      }, {
        icon: Phone,
        t: "Téléphone",
        v: "+228 96 18 17 17",
        href: "tel:+22896181717"
      }, {
        icon: MessageCircle,
        t: "WhatsApp",
        v: "Écrire un message",
        href: waLink("Bonjour Le Palais Raffiné,")
      }, {
        icon: Clock,
        t: "Horaires",
        v: "Mardi – Dimanche : 09h00 – 00h00  ·  Lundi fermé"
      }, {
        icon: ExternalLink,
        t: "Instagram",
        v: "@le_palais_raffine_by_jess",
        href: "https://instagram.com/le_palais_raffine_by_jess"
      }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: c.href || "#", target: c.href ? "_blank" : void 0, rel: "noopener noreferrer", className: "glass-card p-5 flex items-start gap-4 hover:border-gold/60 transition-colors block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "text-gold mt-0.5 shrink-0", size: 22 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-[0.25em] uppercase text-gold mb-1", children: c.t }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-ivory", children: c.v })
        ] })
      ] }, c.t)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-3xl mx-auto px-6 lg:px-10 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Formulaire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl text-ivory", children: "Une question, une demande ?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: send, className: "glass-card p-8 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-dark", placeholder: "Votre nom", required: true, value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", className: "input-dark", placeholder: "Votre email", required: true, value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "input-dark min-h-32", placeholder: "Votre message", required: true, value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", className: "btn-gold w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 14 }),
          " Envoyer"
        ] })
      ] })
    ] })
  ] }) });
}
export {
  ContactPage as component
};
