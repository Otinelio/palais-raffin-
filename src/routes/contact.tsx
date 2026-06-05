import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { isOpenNow, waLink } from "@/lib/whatsapp";
import { StatusBadge } from "@/components/StatusBadge";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Le Palais Raffiné" },
      { name: "description", content: "Trouvez-nous à Totsi, Lomé. Téléphone, WhatsApp, horaires et Instagram." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const open = isOpenNow();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Nouveau message — Le Palais Raffiné\n──────────────────────────────────────\nNom : ${form.name}\nEmail : ${form.email}\nMessage : ${form.message}`;
    window.open(waLink(msg), "_blank");
  };

  return (
    <PublicLayout>
      <PageTransition>
        <section className="pt-40 pb-12 px-6 text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Nous Rejoindre</p>
          <h1 className="font-serif text-6xl text-ivory">Contact & Localisation</h1>
          <motion.div className="gold-divider mx-auto mt-6 mb-6" initial={{ width: 0 }} animate={{ width: 80 }} />
          <StatusBadge color={open ? "green" : "red"} label={open ? "Ouvert Maintenant" : "Fermé"} />
        </section>

        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-2 gap-10">
          <div className="aspect-square lg:aspect-auto rounded-sm overflow-hidden border border-gold/30">
            <iframe src="https://www.google.com/maps?q=Totsi+Lome+Togo&output=embed" className="w-full h-full grayscale" loading="lazy" title="Carte" />
          </div>
          <div className="space-y-4">
            {[
              { icon: MapPin, t: "Adresse", v: "Totsi, Rez-de-chaussée de l'Hôtel Jess, Lomé, Togo" },
              { icon: Phone, t: "Téléphone", v: "+228 96 18 17 17", href: "tel:+22896181717" },
              { icon: MessageCircle, t: "WhatsApp", v: "Écrire un message", href: waLink("Bonjour Le Palais Raffiné,") },
              { icon: Clock, t: "Horaires", v: "Mardi – Dimanche : 09h00 – 00h00  ·  Lundi fermé" },
              { icon: ExternalLink, t: "Instagram", v: "@le_palais_raffine_by_jess", href: "https://instagram.com/le_palais_raffine_by_jess" },
            ].map((c) => (
              <a key={c.t} href={c.href || "#"} target={c.href ? "_blank" : undefined} rel="noopener noreferrer" className="glass-card p-5 flex items-start gap-4 hover:border-gold/60 transition-colors block">
                <c.icon className="text-gold mt-0.5 shrink-0" size={22} />
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1">{c.t}</div>
                  <div className="text-ivory">{c.v}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 lg:px-10 py-16">
          <div className="text-center mb-10">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Formulaire</p>
            <h2 className="font-serif text-4xl text-ivory">Une question, une demande ?</h2>
          </div>
          <form onSubmit={send} className="glass-card p-8 space-y-4">
            <input className="input-dark" placeholder="Votre nom" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type="email" className="input-dark" placeholder="Votre email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea className="input-dark min-h-32" placeholder="Votre message" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button type="submit" className="btn-gold w-full"><Send size={14} /> Envoyer</button>
          </form>
        </section>
      </PageTransition>
    </PublicLayout>
  );
}
