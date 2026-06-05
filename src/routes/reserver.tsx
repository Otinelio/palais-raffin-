import { createFileRoute, useSearch } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { PageTransition } from "@/components/PageTransition";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Phone, Calendar, Clock, Users, CheckCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/reserver")({
  head: () => ({
    meta: [
      { title: "Réserver — Le Palais Raffiné" },
      { name: "description", content: "Réservez votre table — salle intérieure ou terrasse. Confirmation rapide via WhatsApp." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({ pref: (s.pref as string) || "" }),
  component: ReservePage,
});

const TIMES = Array.from({ length: 15 }, (_, i) => `${String(9 + i).padStart(2, "0")}:00`);

function ReservePage() {
  const { pref } = useSearch({ from: "/reserver" });
  const [form, setForm] = useState({
    name: "", phone: "", date: "", time: "19:30", pax: 2,
    placement: pref || "Peu importe", occasion: "Aucune", message: "",
  });
  const [done, setDone] = useState(false);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "DEMANDE DE RESERVATION — Le Palais Raffiné",
      "──────────────────────────────────────────",
      `Nom : ${form.name}`,
      `Téléphone : ${form.phone}`,
      `Date : ${form.date}`,
      `Heure : ${form.time}`,
      `Nombre de personnes : ${form.pax}`,
      `Placement : ${form.placement}`,
      `Occasion : ${form.occasion}`,
      `Message : ${form.message || "—"}`,
      "──────────────────────────────────────────",
      "Merci de confirmer ma réservation.",
    ].join("\n");
    window.open(waLink(msg), "_blank");
    setDone(true);
  };

  return (
    <PublicLayout>
      <PageTransition>
        <section className="pt-40 pb-12 px-6 text-center">
          <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3">Votre Table</p>
          <h1 className="font-serif text-6xl text-ivory">Réserver une Table</h1>
          <motion.div className="gold-divider mx-auto mt-6" initial={{ width: 0 }} animate={{ width: 80 }} />
        </section>

        <section className="max-w-2xl mx-auto px-6 pb-24">
          {done ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-12 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
                <CheckCircle className="mx-auto text-gold" size={72} />
              </motion.div>
              <h2 className="font-serif text-3xl text-ivory mt-6">Votre demande a été envoyée</h2>
              <p className="text-ivory/65 mt-3">Nous confirmerons votre réservation sous peu sur WhatsApp.</p>
              <button onClick={() => setDone(false)} className="btn-gold-outline mt-8">Nouvelle réservation</button>
            </motion.div>
          ) : (
            <form onSubmit={send} className="glass-card p-8 space-y-5">
              <Field icon={<User size={16} />} label="Nom complet">
                <input className="input-dark" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </Field>
              <Field icon={<Phone size={16} />} label="Téléphone">
                <input className="input-dark" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+228 ..." />
              </Field>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field icon={<Calendar size={16} />} label="Date">
                  <input type="date" className="input-dark" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </Field>
                <Field icon={<Clock size={16} />} label="Heure">
                  <select className="input-dark" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>
                    {TIMES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
              </div>
              <Field icon={<Users size={16} />} label="Nombre de personnes">
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setForm({ ...form, pax: Math.max(1, form.pax - 1) })} className="w-10 h-10 border border-gold/40 rounded-sm text-gold hover:bg-gold hover:text-midnight">−</button>
                  <input type="number" min={1} max={20} value={form.pax} onChange={(e) => setForm({ ...form, pax: Number(e.target.value) })} className="input-dark w-20 text-center" />
                  <button type="button" onClick={() => setForm({ ...form, pax: Math.min(20, form.pax + 1) })} className="w-10 h-10 border border-gold/40 rounded-sm text-gold hover:bg-gold hover:text-midnight">+</button>
                </div>
              </Field>
              <Field label="Préférence de placement">
                <select className="input-dark" value={form.placement} onChange={(e) => setForm({ ...form, placement: e.target.value })}>
                  <option>Salle Intérieure</option>
                  <option>Terrasse</option>
                  <option>Peu importe</option>
                </select>
              </Field>
              <Field label="Occasion (optionnel)">
                <select className="input-dark" value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })}>
                  <option>Aucune</option>
                  <option>Anniversaire</option>
                  <option>Repas d'Affaires</option>
                  <option>Dîner Romantique</option>
                  <option>Autre</option>
                </select>
              </Field>
              <Field label="Message ou demande particulière">
                <textarea className="input-dark min-h-24" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </Field>
              <button type="submit" className="btn-gold w-full">Envoyer la demande</button>
            </form>
          )}
        </section>
      </PageTransition>
    </PublicLayout>
  );
}

function Field({ icon, label, children }: { icon?: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-[0.25em] uppercase text-gold mb-2 flex items-center gap-2">{icon}{label}</span>
      {children}
    </label>
  );
}
