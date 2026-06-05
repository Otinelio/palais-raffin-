import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PublicLayout } from "./PublicLayout-BhyYErdA.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { a as loadMenu, b as loadReviews, f as formatFCFA } from "./configStore-G6EBjvsp.mjs";
import { M as MenuCard, C as CartDrawer, a as CartFab } from "./CartDrawer-CeIL7BAo.mjs";
import { i as isOpenNow, w as waLink } from "./whatsapp-CYlVyU8n.mjs";
import { a as StatusDot } from "./StatusBadge-BJk3BpJg.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { b as Clock, a as Calendar, c as Users, k as Star, f as ChevronLeft, g as ChevronRight, M as MapPin, P as Phone } from "../_libs/lucide-react.mjs";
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
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function useTypewriter(text, speed = 60) {
  const [out, setOut] = reactExports.useState("");
  reactExports.useEffect(() => {
    setOut("");
    let i = 0;
    const t = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, speed);
    return () => clearInterval(t);
  }, [text, speed]);
  return out;
}
function Counter({
  to,
  suffix = "",
  label
}) {
  const [n, setN] = reactExports.useState(0);
  const [started, setStarted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!started) return;
    const dur = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(p * to * 10) / 10);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, to]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0,
    y: 16
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true
  }, onViewportEnter: () => setStarted(true), className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-serif text-5xl text-gold", children: [
      Number.isInteger(to) ? Math.floor(n) : n.toFixed(1),
      suffix
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs tracking-[0.2em] uppercase text-ivory/60", children: label })
  ] });
}
function HomePage() {
  const tag = useTypewriter("L'Art de Recevoir", 90);
  const menu = reactExports.useMemo(() => loadMenu(), []);
  const reviews = reactExports.useMemo(() => loadReviews(), []);
  const open = isOpenNow();
  const [cat, setCat] = reactExports.useState("Plats de Résistance");
  const cats = ["Entrées", "Plats de Résistance", "Desserts", "Cocktails & Bar"];
  const featured = menu.filter((m) => m.category === cat).slice(0, 6);
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("19:30");
  const [pax, setPax] = reactExports.useState(2);
  const quickReserve = () => {
    const msg = `DEMANDE DE RESERVATION — Le Palais Raffiné
──────────────────────────────────────────
Date : ${date || "—"}
Heure : ${time}
Nombre de personnes : ${pax}
──────────────────────────────────────────
Merci de confirmer ma réservation.`;
    window.open(waLink(msg), "_blank");
  };
  const [ri, setRi] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setRi((i) => (i + 1) % reviews.length), 6e3);
    return () => clearInterval(t);
  }, [reviews.length]);
  const [eta, setEta] = reactExports.useState("");
  reactExports.useEffect(() => {
    const tick = () => {
      const now = /* @__PURE__ */ new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      const s = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1e3));
      const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      setEta(`${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(sec).padStart(2, "0")}s`);
    };
    tick();
    const t = setInterval(tick, 1e3);
    return () => clearInterval(t);
  }, []);
  const [scrollY, setScrollY] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const f = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-screen w-full overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center", style: {
        backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=80)",
        transform: `translateY(${scrollY * 0.3}px)`
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-midnight/70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-midnight-deep/40 via-transparent to-midnight" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 h-full flex flex-col items-center justify-center text-center px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.2
        }, className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-midnight-deep/60 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { color: open ? "green" : "red" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] tracking-[0.25em] uppercase text-ivory/80", children: open ? "Ouvert · Mar – Dim" : "Fermé" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { initial: {
          opacity: 0,
          y: 30
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.4,
          duration: 0.8
        }, className: "font-serif text-5xl sm:text-7xl lg:text-8xl text-ivory leading-tight", children: [
          "Le Palais ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold italic", children: "Raffiné" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "mt-6 font-serif italic text-2xl text-gold/90 h-9", children: [
          tag,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "|" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          width: 0
        }, animate: {
          width: 96
        }, transition: {
          delay: 1.4,
          duration: 0.8
        }, className: "h-px bg-gold mt-8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          delay: 1.6
        }, className: "mt-8 text-sm tracking-[0.2em] uppercase text-ivory/70", children: "Restaurant · Bar · Terrasse — Lomé, Togo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 1.8
        }, className: "mt-10 flex flex-col sm:flex-row gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "btn-gold-outline", children: "Voir le Menu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserver", className: "btn-gold", children: "Réserver une Table" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, transition: {
        delay: 2.4
      }, className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/40 text-[10px] tracking-[0.3em] uppercase", children: "Faites défiler" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-28 px-6 lg:px-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: -30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "relative aspect-[4/5] overflow-hidden rounded-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80", alt: "Terrasse", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 border border-gold/30 m-3 pointer-events-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-4", children: "Notre Identité" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl lg:text-5xl text-ivory leading-tight", children: "Une parenthèse hors du temps, au cœur de Lomé." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider my-8", initial: {
          width: 0
        }, whileInView: {
          width: 80
        }, viewport: {
          once: true
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/70 leading-relaxed text-[15px]", children: "Le Palais Raffiné réunit l'élégance d'une brasserie parisienne et la chaleur de l'art de vivre africain. Une cuisine soignée, une carte de cocktails créatifs et une terrasse pensée pour les soirs où l'on a envie que le temps s'arrête." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-6 mt-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 5, suffix: "+", label: "Années d'expérience" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 200, suffix: "+", label: "Plats / semaine" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 4.8, label: "Note client" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/a-propos", className: "btn-gold-outline mt-10", children: "Découvrir Notre Histoire" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 px-6 lg:px-10 max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Carte du Soir" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-5xl text-ivory", children: "Ce Soir au Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6", initial: {
          width: 0
        }, whileInView: {
          width: 80
        }, viewport: {
          once: true
        } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mb-12", children: cats.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c), className: `px-5 py-2 text-xs tracking-widest uppercase rounded-sm border transition-all ${cat === c ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70 hover:border-gold hover:text-gold"}`, children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: featured.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuCard, { item: m }, m.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "btn-gold", children: "Voir le menu complet" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-6 lg:px-10 max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 30
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, className: "glass-card p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8 border border-gold/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "text-gold shrink-0", size: 48 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center lg:text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-2", children: "Spécial du Jour" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-3xl text-ivory", children: "Côtelettes d'Agneau · Sauce à la Menthe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ivory/60 mt-2", children: "Servies avec ratatouille provençale et pommes grenailles dorées." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-serif text-gold", children: formatFCFA(10500) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] tracking-[0.2em] uppercase text-ivory/50 mt-2", children: "Fin de service dans" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm text-ivory mt-1", children: eta })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[60vh] my-24 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=80", alt: "Terrasse", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-midnight-deep/70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full flex flex-col items-center justify-center text-center px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.h2, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, className: "font-serif italic text-5xl lg:text-6xl text-ivory", children: "Dîner sous les étoiles" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-xl text-ivory/70 leading-relaxed", children: "Notre terrasse, baignée de lumière douce et de cocktails signature, est l'endroit idéal pour conclure une journée — ou en commencer une mémorable." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserver", search: {
          pref: "Terrasse"
        }, className: "btn-gold mt-8", children: "Réserver en terrasse" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-6 lg:px-10 max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 lg:p-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-[10px] tracking-[0.2em] uppercase text-gold mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12, className: "inline mr-1" }),
          " Date"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), className: "input-dark" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-[10px] tracking-[0.2em] uppercase text-gold mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "inline mr-1" }),
          " Heure"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: time, onChange: (e) => setTime(e.target.value), className: "input-dark", children: Array.from({
          length: 15
        }, (_, i) => 9 + i).map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: `${String(h).padStart(2, "0")}:00`, children: [
          String(h).padStart(2, "0"),
          ":00"
        ] }, h)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-[10px] tracking-[0.2em] uppercase text-gold mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 12, className: "inline mr-1" }),
          " Personnes"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 20, value: pax, onChange: (e) => setPax(Number(e.target.value)), className: "input-dark" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: quickReserve, className: "btn-gold h-[46px]", children: "Vérifier la disponibilité" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-28 px-6 lg:px-10 max-w-5xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold mb-3", children: "Avis Clients" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-5xl text-ivory", children: "Ils ont vécu l'expérience" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "gold-divider mx-auto mt-6 mb-12", initial: {
        width: 0
      }, whileInView: {
        width: 80
      }, viewport: {
        once: true
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.6
        }, className: "glass-card p-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1 mb-6", children: Array.from({
            length: reviews[ri].rating
          }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 18, fill: "#C9A84C", className: "text-gold" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-serif italic text-xl lg:text-2xl text-ivory/90 leading-relaxed", children: [
            '"',
            reviews[ri].text,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-sm text-gold tracking-widest uppercase", children: reviews[ri].name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-ivory/40", children: reviews[ri].date })
        ] }, ri),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-2 mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setRi((i) => (i - 1 + reviews.length) % reviews.length), className: "p-2 text-ivory/60 hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, {}) }),
          reviews.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setRi(i), className: `w-2 h-2 rounded-full ${i === ri ? "bg-gold" : "bg-ivory/30"}` }, i)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setRi((i) => (i + 1) % reviews.length), className: "p-2 text-ivory/60 hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {}) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 px-6 lg:px-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video lg:aspect-auto rounded-sm overflow-hidden border border-gold/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: "https://www.google.com/maps?q=Totsi+Lome+Togo&output=embed", className: "w-full h-full grayscale", loading: "lazy", title: "Carte" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.25em] uppercase text-gold", children: "Nous Trouver" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl text-ivory", children: "Au cœur de Totsi, Lomé." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-ivory/75 text-sm pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "text-gold mt-0.5", size: 18 }),
            " Totsi, Rez-de-chaussée de l'Hôtel Jess, Lomé, Togo"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "text-gold", size: 18 }),
            " +228 96 18 17 17"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "text-gold", size: 18 }),
            " Mardi – Dimanche : 09h00 – 00h00 · Lundi fermé"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-gold-outline", children: "Voir les détails" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartFab, {})
  ] }) });
}
export {
  HomePage as component
};
