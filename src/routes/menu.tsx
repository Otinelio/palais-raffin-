import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { PageTransition } from "@/components/PageTransition";
import { useEffect, useMemo, useRef, useState } from "react";
import { loadMenu } from "@/store/configStore";
import { CATEGORIES } from "@/lib/menu-data";
import { MenuCard } from "@/components/MenuCard";
import { CartDrawer, CartFab } from "@/components/CartDrawer";
import { motion } from "framer-motion";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Le Palais Raffiné" },
      { name: "description", content: "Découvrez notre carte : entrées, grillades, pizzas, desserts et cocktails signature." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const menu = useMemo(() => loadMenu(), []);
  const [active, setActive] = useState<string>(CATEGORIES[0]);
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollTo = (c: string) => {
    setActive(c);
    refs.current[c]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.getAttribute("data-cat")!);
    }, { rootMargin: "-30% 0px -60% 0px", threshold: [0.1, 0.5] });
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <PublicLayout>
      <PageTransition>
        <section className="pt-40 pb-16 px-6 text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">La Carte</p>
          <h1 className="font-serif text-6xl text-ivory">Notre Menu</h1>
          <motion.div className="gold-divider mx-auto mt-6" initial={{ width: 0 }} animate={{ width: 80 }} />
          <p className="mt-6 text-ivory/60 max-w-xl mx-auto">Une cuisine soignée, mise en valeur par des produits frais et une touche d'audace.</p>
        </section>

        {/* Sticky tabs */}
        <div className="sticky top-20 z-30 bg-midnight-deep/95 backdrop-blur-md border-y border-gold/20">
          <div className="max-w-7xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => scrollTo(c)}
                className={`whitespace-nowrap px-4 py-2 text-[11px] tracking-widest uppercase rounded-sm border transition-all ${active === c ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70 hover:border-gold"}`}
              >{c}</button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 space-y-24">
          {CATEGORIES.map((c) => {
            const items = menu.filter((m) => m.category === c && m.available);
            if (items.length === 0) return null;
            return (
              <div key={c} ref={(el) => { refs.current[c] = el; }} data-cat={c}>
                <div className="text-center mb-10">
                  <h2 className="font-serif text-4xl text-ivory">{c}</h2>
                  <motion.div className="gold-divider mx-auto mt-4" initial={{ width: 0 }} whileInView={{ width: 60 }} viewport={{ once: true }} />
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((m) => <MenuCard key={m.id} item={m} />)}
                </div>
              </div>
            );
          })}
        </div>

        <CartDrawer />
        <CartFab />
      </PageTransition>
    </PublicLayout>
  );
}
