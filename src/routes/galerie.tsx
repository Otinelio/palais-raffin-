import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { PageTransition } from "@/components/PageTransition";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Galerie — Le Palais Raffiné" },
      { name: "description", content: "Plongez dans l'univers visuel du Palais Raffiné — plats, terrasse, ambiance." },
    ],
  }),
  component: GalleryPage,
});

type Img = { src: string; cat: string; caption: string };

const IMAGES: Img[] = [
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80", cat: "Plats", caption: "Rôti de bœuf signature" },
  { src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80", cat: "Plats", caption: "Plats raffinés" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80", cat: "Grillades", caption: "Brochettes maison" },
  { src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1200&q=80", cat: "Grillades", caption: "Plateau grillade" },
  { src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=1200&q=80", cat: "Bar & Cocktails", caption: "Mojito signature" },
  { src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80", cat: "Bar & Cocktails", caption: "Whisky sour" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80", cat: "Terrasse", caption: "Terrasse étoilée" },
  { src: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80", cat: "Terrasse", caption: "Cocktails en terrasse" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80", cat: "Ambiance", caption: "Salle intime" },
  { src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&q=80", cat: "Ambiance", caption: "Tables dressées" },
  { src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80", cat: "Ambiance", caption: "Lumière du soir" },
  { src: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=1200&q=80", cat: "Plats", caption: "Burger gourmet" },
  { src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&q=80", cat: "Plats", caption: "Pizza artisanale" },
  { src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1200&q=80", cat: "Plats", caption: "Fondant chocolat" },
];

const TABS = ["Tous", "Plats", "Grillades", "Bar & Cocktails", "Terrasse", "Ambiance"];

function GalleryPage() {
  const [tab, setTab] = useState("Tous");
  const [open, setOpen] = useState<number | null>(null);
  const list = tab === "Tous" ? IMAGES : IMAGES.filter((i) => i.cat === tab);

  const next = () => setOpen((i) => (i === null ? null : (i + 1) % list.length));
  const prev = () => setOpen((i) => (i === null ? null : (i - 1 + list.length) % list.length));

  return (
    <PublicLayout>
      <PageTransition>
        <section className="pt-40 pb-12 px-6 text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Visuel</p>
          <h1 className="font-serif text-6xl text-ivory">Galerie</h1>
          <motion.div className="gold-divider mx-auto mt-6" initial={{ width: 0 }} animate={{ width: 80 }} />
        </section>

        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-[11px] tracking-widest uppercase rounded-sm border transition-all ${tab === t ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70 hover:border-gold"}`}>{t}</button>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {list.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              onClick={() => setOpen(i)}
              className="relative w-full block break-inside-avoid overflow-hidden rounded-sm group"
            >
              <img src={img.src} alt={img.caption} loading="lazy" className="w-full h-auto group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/20 transition-colors flex items-end p-4">
                <span className="opacity-0 group-hover:opacity-100 text-xs tracking-widest uppercase text-ivory transition-opacity">{img.caption}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {open !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-6">
              <button onClick={() => setOpen(null)} className="absolute top-6 right-6 text-ivory p-2"><X size={28} /></button>
              <button onClick={prev} className="absolute left-6 text-ivory p-3 hover:text-gold"><ChevronLeft size={32} /></button>
              <motion.img key={open} initial={{ opacity: 0 }} animate={{ opacity: 1 }} src={list[open].src} alt={list[open].caption} className="max-h-[85vh] max-w-[90vw] object-contain" />
              <button onClick={next} className="absolute right-6 text-ivory p-3 hover:text-gold"><ChevronRight size={32} /></button>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory/80 text-sm tracking-widest uppercase">{list[open].caption}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </PageTransition>
    </PublicLayout>
  );
}
