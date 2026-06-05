import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PublicLayout } from "./PublicLayout-BhyYErdA.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { A as Award, c as Users, H as Heart } from "../_libs/lucide-react.mjs";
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
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[60vh] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=2000&q=80", alt: "Intérieur", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-midnight/75" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full flex flex-col items-center justify-center text-center px-6 pt-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Notre Récit" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-6xl text-ivory", children: "Notre Histoire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mt-6", initial: {
          width: 0
        }, animate: {
          width: 80
        } })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 px-6 lg:px-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        x: -20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "aspect-[4/5] rounded-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80", alt: "Salle", className: "w-full h-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-4", children: "Depuis 2020" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl text-ivory leading-tight", children: "Un lieu pensé pour les moments qui comptent." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider my-8", initial: {
          width: 0
        }, whileInView: {
          width: 80
        }, viewport: {
          once: true
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 text-ivory/70 leading-relaxed", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Le Palais Raffiné est né d'un rêve : offrir à Lomé une adresse où la cuisine, l'art du service et le décor se rencontrent pour créer des soirées inoubliables." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Au rez-de-chaussée de l'Hôtel Jess, à Totsi, notre maison accueille familles, couples et professionnels en quête d'élégance — autour d'une carte qui célèbre les classiques de la gastronomie internationale et la richesse des saveurs locales." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "De la première bouchée au dernier cocktail, chaque détail est pensé pour vous offrir une parenthèse hors du temps." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 px-6 lg:px-10 max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Nos Valeurs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-5xl text-ivory", children: "Ce qui nous anime" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6", initial: {
          width: 0
        }, whileInView: {
          width: 80
        }, viewport: {
          once: true
        } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [{
        icon: Award,
        title: "L'Excellence",
        text: "Des produits choisis avec soin, une cuisine maison à chaque service, un dressage qui rend hommage au goût."
      }, {
        icon: Users,
        title: "La Convivialité",
        text: "Un accueil chaleureux, une ambiance feutrée — pour que chaque visite ressemble à un retour à la maison."
      }, {
        icon: Heart,
        title: "L'Authenticité",
        text: "Une rencontre entre l'héritage culinaire européen et la richesse des saveurs ouest-africaines."
      }].map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.1
      }, className: "glass-card p-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(v.icon, { className: "mx-auto text-gold mb-4", size: 36 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-2xl text-ivory mb-3", children: v.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/65 text-sm leading-relaxed", children: v.text })
      ] }, v.title)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 px-6 lg:px-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square rounded-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1200&q=80", alt: "Chef", className: "w-full h-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "L'Équipe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-5xl text-ivory", children: "Chef Étienne K." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gold italic mt-2", children: "Chef Exécutif" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider my-8", initial: {
          width: 0
        }, whileInView: {
          width: 80
        }, viewport: {
          once: true
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/70 leading-relaxed", children: "Formé entre Paris, Bordeaux et Lomé, le Chef Étienne signe une cuisine où la rigueur française dialogue avec les saveurs vibrantes du continent. Sa philosophie : un produit, une cuisson, une émotion." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6 lg:px-10 max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-gold/20 py-16", children: [["5+", "Années d'expérience"], ["80+", "Plats à la carte"], ["30", "Tables disponibles"], ["500+", "Avis 5 étoiles"]].map(([v, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-5xl text-gold", children: v }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs tracking-[0.2em] uppercase text-ivory/60", children: l })
    ] }, l)) }) })
  ] }) });
}
export {
  AboutPage as component
};
