import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Clock, MapPin, Phone, Star, ChevronLeft, ChevronRight, Calendar, Users } from "lucide-react";
import { loadMenu, loadReviews } from "@/store/configStore";
import { formatFCFA } from "@/lib/menu-data";
import { MenuCard } from "@/components/MenuCard";
import { CartDrawer, CartFab } from "@/components/CartDrawer";
import { isOpenNow, waLink } from "@/lib/whatsapp";
import { StatusDot } from "@/components/StatusBadge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { name: "description", content: "L'art de recevoir au cœur de Lomé. Cuisine raffinée, bar à cocktails, terrasse étoilée." },
    ],
  }),
  component: HomePage,
});

function useTypewriter(text: string, speed = 60) {
  const [out, setOut] = useState("");
  useEffect(() => {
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

function Counter({ to, suffix = "", label }: { to: number; suffix?: string; label: string }) {
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!started) return;
    const dur = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(p * to * 10) / 10);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, to]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setStarted(true)}
      className="text-center"
    >
      <div className="font-serif text-5xl text-gold">{Number.isInteger(to) ? Math.floor(n) : n.toFixed(1)}{suffix}</div>
      <div className="mt-2 text-xs tracking-[0.2em] uppercase text-ivory/60">{label}</div>
    </motion.div>
  );
}

function HomePage() {
  const tag = useTypewriter("L'Art de Recevoir", 90);
  const menu = useMemo(() => loadMenu(), []);
  const reviews = useMemo(() => loadReviews(), []);
  const open = isOpenNow();

  const [cat, setCat] = useState("Plats de Résistance");
  const cats = ["Entrées", "Plats de Résistance", "Desserts", "Cocktails & Bar"];
  const featured = menu.filter((m) => m.category === cat).slice(0, 6);

  // Reservation strip
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [pax, setPax] = useState(2);
  const quickReserve = () => {
    const msg = `DEMANDE DE RESERVATION — Le Palais Raffiné\n──────────────────────────────────────────\nDate : ${date || "—"}\nHeure : ${time}\nNombre de personnes : ${pax}\n──────────────────────────────────────────\nMerci de confirmer ma réservation.`;
    window.open(waLink(msg), "_blank");
  };

  // Carousel
  const [ri, setRi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRi((i) => (i + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, [reviews.length]);

  // Countdown to midnight
  const [eta, setEta] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now); end.setHours(24, 0, 0, 0);
      const s = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
      setEta(`${String(h).padStart(2,"0")}h ${String(m).padStart(2,"0")}m ${String(sec).padStart(2,"0")}s`);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const f = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <PublicLayout>
      <PageTransition>
        {/* HERO */}
        <section className="relative h-screen w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=80)",
              transform: `translateY(${scrollY * 0.3}px)`,
            }}
          />
          <div className="absolute inset-0 bg-midnight/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight-deep/40 via-transparent to-midnight" />

          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-midnight-deep/60 mb-8"
            >
              <StatusDot color={open ? "green" : "red"} />
              <span className="text-[11px] tracking-[0.25em] uppercase text-ivory/80">{open ? "Ouvert · Mar – Dim" : "Fermé"}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif text-5xl sm:text-7xl lg:text-8xl text-ivory leading-tight"
            >
              Le Palais <span className="text-gold italic">Raffiné</span>
            </motion.h1>

            <motion.div className="mt-6 font-serif italic text-2xl text-gold/90 h-9">
              {tag}<span className="animate-pulse">|</span>
            </motion.div>

            <motion.div
              initial={{ width: 0 }} animate={{ width: 96 }} transition={{ delay: 1.4, duration: 0.8 }}
              className="h-px bg-gold mt-8"
            />

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
              className="mt-8 text-sm tracking-[0.2em] uppercase text-ivory/70"
            >
              Restaurant · Bar · Terrasse — Lomé, Togo
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Link to="/menu" className="btn-gold-outline">Voir le Menu</Link>
              <Link to="/reserver" className="btn-gold">Réserver une Table</Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/40 text-[10px] tracking-[0.3em] uppercase"
          >
            Faites défiler
          </motion.div>
        </section>

        {/* ABOUT PREVIEW */}
        <section className="py-28 px-6 lg:px-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm"
          >
            <img src="https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80" alt="Terrasse" className="w-full h-full object-cover" />
            <div className="absolute inset-0 border border-gold/30 m-3 pointer-events-none" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-4">Notre Identité</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-ivory leading-tight">
              Une parenthèse hors du temps, au cœur de Lomé.
            </h2>
            <motion.div className="gold-divider my-8" initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} />
            <p className="text-ivory/70 leading-relaxed text-[15px]">
              Le Palais Raffiné réunit l'élégance d'une brasserie parisienne et la chaleur de l'art de vivre africain.
              Une cuisine soignée, une carte de cocktails créatifs et une terrasse pensée pour les soirs où l'on a envie
              que le temps s'arrête.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-12">
              <Counter to={5} suffix="+" label="Années d'expérience" />
              <Counter to={200} suffix="+" label="Plats / semaine" />
              <Counter to={4.8} label="Note client" />
            </div>
            <Link to="/a-propos" className="btn-gold-outline mt-10">Découvrir Notre Histoire</Link>
          </motion.div>
        </section>

        {/* MENU PREVIEW */}
        <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Carte du Soir</p>
            <h2 className="font-serif text-5xl text-ivory">Ce Soir au Menu</h2>
            <motion.div className="gold-divider mx-auto mt-6" initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} />
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-5 py-2 text-xs tracking-widest uppercase rounded-sm border transition-all ${cat === c ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70 hover:border-gold hover:text-gold"}`}
              >{c}</button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((m) => <MenuCard key={m.id} item={m} />)}
          </div>

          <div className="text-center mt-14">
            <Link to="/menu" className="btn-gold">Voir le menu complet</Link>
          </div>
        </section>

        {/* SPECIAL DU JOUR */}
        <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-card p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8 border border-gold/40"
          >
            <Clock className="text-gold shrink-0" size={48} />
            <div className="flex-1 text-center lg:text-left">
              <p className="text-xs tracking-[0.25em] uppercase text-gold mb-2">Spécial du Jour</p>
              <h3 className="font-serif text-3xl text-ivory">Côtelettes d'Agneau · Sauce à la Menthe</h3>
              <p className="text-ivory/60 mt-2">Servies avec ratatouille provençale et pommes grenailles dorées.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif text-gold">{formatFCFA(10500)}</div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-ivory/50 mt-2">Fin de service dans</div>
              <div className="font-mono text-sm text-ivory mt-1">{eta}</div>
            </div>
          </motion.div>
        </section>

        {/* TERRASSE */}
        <section className="relative h-[60vh] my-24 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=80" alt="Terrasse" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-midnight-deep/70" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="font-serif italic text-5xl lg:text-6xl text-ivory"
            >
              Dîner sous les étoiles
            </motion.h2>
            <p className="mt-6 max-w-xl text-ivory/70 leading-relaxed">
              Notre terrasse, baignée de lumière douce et de cocktails signature, est l'endroit idéal pour conclure une journée — ou en commencer une mémorable.
            </p>
            <Link to="/reserver" search={{ pref: "Terrasse" } as never} className="btn-gold mt-8">Réserver en terrasse</Link>
          </div>
        </section>

        {/* QUICK RESERVE STRIP */}
        <section className="px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="glass-card p-6 lg:p-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-gold mb-2"><Calendar size={12} className="inline mr-1" /> Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-dark" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-gold mb-2"><Clock size={12} className="inline mr-1" /> Heure</label>
              <select value={time} onChange={(e) => setTime(e.target.value)} className="input-dark">
                {Array.from({ length: 15 }, (_, i) => 9 + i).map((h) => (
                  <option key={h} value={`${String(h).padStart(2,"0")}:00`}>{String(h).padStart(2,"0")}:00</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-gold mb-2"><Users size={12} className="inline mr-1" /> Personnes</label>
              <input type="number" min={1} max={20} value={pax} onChange={(e) => setPax(Number(e.target.value))} className="input-dark" />
            </div>
            <button onClick={quickReserve} className="btn-gold h-[46px]">Vérifier la disponibilité</button>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-28 px-6 lg:px-10 max-w-5xl mx-auto text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Avis Clients</p>
          <h2 className="font-serif text-5xl text-ivory">Ils ont vécu l'expérience</h2>
          <motion.div className="gold-divider mx-auto mt-6 mb-12" initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} />

          <div className="relative">
            <motion.div key={ri} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="glass-card p-10">
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[ri].rating }).map((_, i) => (
                  <Star key={i} size={18} fill="#C9A84C" className="text-gold" />
                ))}
              </div>
              <p className="font-serif italic text-xl lg:text-2xl text-ivory/90 leading-relaxed">"{reviews[ri].text}"</p>
              <div className="mt-6 text-sm text-gold tracking-widest uppercase">{reviews[ri].name}</div>
              <div className="text-xs text-ivory/40">{reviews[ri].date}</div>
            </motion.div>
            <div className="flex justify-center gap-2 mt-6">
              <button onClick={() => setRi((i) => (i - 1 + reviews.length) % reviews.length)} className="p-2 text-ivory/60 hover:text-gold"><ChevronLeft /></button>
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setRi(i)} className={`w-2 h-2 rounded-full ${i === ri ? "bg-gold" : "bg-ivory/30"}`} />
              ))}
              <button onClick={() => setRi((i) => (i + 1) % reviews.length)} className="p-2 text-ivory/60 hover:text-gold"><ChevronRight /></button>
            </div>
          </div>
        </section>

        {/* CONTACT PREVIEW */}
        <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          <div className="aspect-video lg:aspect-auto rounded-sm overflow-hidden border border-gold/30">
            <iframe
              src="https://www.google.com/maps?q=Totsi+Lome+Togo&output=embed"
              className="w-full h-full grayscale" loading="lazy" title="Carte"
            />
          </div>
          <div className="space-y-6">
            <p className="text-xs tracking-[0.25em] uppercase text-gold">Nous Trouver</p>
            <h2 className="font-serif text-4xl text-ivory">Au cœur de Totsi, Lomé.</h2>
            <div className="space-y-4 text-ivory/75 text-sm pt-4">
              <div className="flex items-start gap-3"><MapPin className="text-gold mt-0.5" size={18} /> Totsi, Rez-de-chaussée de l'Hôtel Jess, Lomé, Togo</div>
              <div className="flex items-center gap-3"><Phone className="text-gold" size={18} /> +228 96 18 17 17</div>
              <div className="flex items-center gap-3"><Clock className="text-gold" size={18} /> Mardi – Dimanche : 09h00 – 00h00 · Lundi fermé</div>
            </div>
            <Link to="/contact" className="btn-gold-outline">Voir les détails</Link>
          </div>
        </section>

        <CartDrawer />
        <CartFab />
      </PageTransition>
    </PublicLayout>
  );
}
