import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { Award, Users, Heart } from "lucide-react";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — Le Palais Raffiné" },
      { name: "description", content: "L'histoire et les valeurs du Palais Raffiné, restaurant raffiné au cœur de Lomé." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PublicLayout>
      <PageTransition>
        <section className="relative h-[60vh] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=2000&q=80" alt="Intérieur" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-midnight/75" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-6 pt-20">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Notre Récit</p>
            <h1 className="font-serif text-6xl text-ivory">Notre Histoire</h1>
            <motion.div className="gold-divider mt-6" initial={{ width: 0 }} animate={{ width: 80 }} />
          </div>
        </section>

        <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="aspect-[4/5] rounded-sm overflow-hidden">
            <img src="https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80" alt="Salle" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-4">Depuis 2020</p>
            <h2 className="font-serif text-4xl text-ivory leading-tight">Un lieu pensé pour les moments qui comptent.</h2>
            <motion.div className="gold-divider my-8" initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} />
            <div className="space-y-5 text-ivory/70 leading-relaxed">
              <p>Le Palais Raffiné est né d'un rêve : offrir à Lomé une adresse où la cuisine, l'art du service et le décor se rencontrent pour créer des soirées inoubliables.</p>
              <p>Au rez-de-chaussée de l'Hôtel Jess, à Totsi, notre maison accueille familles, couples et professionnels en quête d'élégance — autour d'une carte qui célèbre les classiques de la gastronomie internationale et la richesse des saveurs locales.</p>
              <p>De la première bouchée au dernier cocktail, chaque détail est pensé pour vous offrir une parenthèse hors du temps.</p>
            </div>
          </motion.div>
        </section>

        {/* VALEURS */}
        <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Nos Valeurs</p>
            <h2 className="font-serif text-5xl text-ivory">Ce qui nous anime</h2>
            <motion.div className="gold-divider mx-auto mt-6" initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "L'Excellence", text: "Des produits choisis avec soin, une cuisine maison à chaque service, un dressage qui rend hommage au goût." },
              { icon: Users, title: "La Convivialité", text: "Un accueil chaleureux, une ambiance feutrée — pour que chaque visite ressemble à un retour à la maison." },
              { icon: Heart, title: "L'Authenticité", text: "Une rencontre entre l'héritage culinaire européen et la richesse des saveurs ouest-africaines." },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 text-center"
              >
                <v.icon className="mx-auto text-gold mb-4" size={36} />
                <h3 className="font-serif text-2xl text-ivory mb-3">{v.title}</h3>
                <p className="text-ivory/65 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHEF */}
        <section className="py-24 px-6 lg:px-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-square rounded-sm overflow-hidden">
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1200&q=80" alt="Chef" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">L'Équipe</p>
            <h2 className="font-serif text-5xl text-ivory">Chef Étienne K.</h2>
            <p className="text-gold italic mt-2">Chef Exécutif</p>
            <motion.div className="gold-divider my-8" initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} />
            <p className="text-ivory/70 leading-relaxed">
              Formé entre Paris, Bordeaux et Lomé, le Chef Étienne signe une cuisine où la rigueur française dialogue avec les saveurs vibrantes du continent.
              Sa philosophie : un produit, une cuisson, une émotion.
            </p>
          </div>
        </section>

        {/* STATS */}
        <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-gold/20 py-16">
            {[
              ["5+", "Années d'expérience"],
              ["80+", "Plats à la carte"],
              ["30", "Tables disponibles"],
              ["500+", "Avis 5 étoiles"],
            ].map(([v, l]) => (
              <motion.div key={l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
                <div className="font-serif text-5xl text-gold">{v}</div>
                <div className="mt-2 text-xs tracking-[0.2em] uppercase text-ivory/60">{l}</div>
              </motion.div>
            ))}
          </div>
        </section>
      </PageTransition>
    </PublicLayout>
  );
}
