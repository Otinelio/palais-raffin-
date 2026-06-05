import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PinLogin } from "@/components/PinLogin";
import { loadConfig, loadMenu, saveConfig, saveMenu, loadReviews, saveReviews, type Review } from "@/store/configStore";
import { CATEGORIES, formatFCFA, type MenuItem } from "@/lib/menu-data";
import { loadOrders, type Order } from "@/store/ordersStore";
import { Plus, Edit3, Trash2, LogOut, Star, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { StatusBadge, statusColor } from "@/components/StatusBadge";
import { motion } from "framer-motion";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Le Palais Raffiné" }] }),
  component: AdminPage,
});

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const cfg = useMemo(() => loadConfig(), []);
  if (!authed) return <PinLogin correctPin={cfg.adminPin} onSuccess={() => setAuthed(true)} title="Accès Admin" />;
  return <AdminDash onLogout={() => setAuthed(false)} />;
}

function AdminDash({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<"menu" | "orders" | "analytics" | "reviews" | "settings">("menu");
  return (
    <div className="min-h-screen bg-midnight">
      <header className="border-b border-gold/20 bg-midnight-deep">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="font-serif text-lg">Le Palais <span className="text-gold">Raffiné</span></div>
            <span className="text-ivory/40">/</span>
            <span className="text-xs tracking-[0.2em] uppercase text-ivory/70">Administration</span>
          </div>
          <button onClick={onLogout} className="text-ivory/60 hover:text-gold"><LogOut size={18} /></button>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex gap-2 pb-3 overflow-x-auto">
          {[
            ["menu", "Menu"], ["orders", "Commandes"], ["analytics", "Analytique"], ["reviews", "Avis"], ["settings", "Paramètres"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id as typeof tab)} className={`px-3 py-1.5 whitespace-nowrap text-[11px] tracking-widest uppercase rounded-sm border ${tab === id ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`}>{label}</button>
          ))}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {tab === "menu" && <MenuManager />}
        {tab === "orders" && <OrdersHistory />}
        {tab === "analytics" && <Analytics />}
        {tab === "reviews" && <ReviewsManager />}
        {tab === "settings" && <Settings />}
      </div>
    </div>
  );
}

function MenuManager() {
  const [items, setItems] = useState<MenuItem[]>(() => loadMenu());
  const [editing, setEditing] = useState<MenuItem | null>(null);

  const save = (it: MenuItem) => {
    const next = items.some((x) => x.id === it.id) ? items.map((x) => x.id === it.id ? it : x) : [...items, it];
    setItems(next); saveMenu(next); setEditing(null);
  };
  const del = (id: string) => { const next = items.filter((x) => x.id !== id); setItems(next); saveMenu(next); };
  const toggle = (id: string) => { const next = items.map((x) => x.id === id ? { ...x, available: !x.available } : x); setItems(next); saveMenu(next); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl">Menu ({items.length})</h2>
        <button onClick={() => setEditing({ id: crypto.randomUUID(), name: "", description: "", price: 0, category: CATEGORIES[0], image: "", available: true })} className="btn-gold"><Plus size={14} /> Ajouter un plat</button>
      </div>
      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-midnight-deep text-[10px] tracking-widest uppercase text-gold">
            <tr><th className="p-3 text-left"></th><th className="p-3 text-left">Nom</th><th className="p-3 text-left">Catégorie</th><th className="p-3 text-right">Prix</th><th className="p-3 text-center">Dispo</th><th className="p-3"></th></tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-border">
                <td className="p-2"><img src={it.image} alt="" className="w-12 h-12 object-cover rounded-sm" /></td>
                <td className="p-3 text-ivory">{it.name}</td>
                <td className="p-3 text-ivory/60 text-xs">{it.category}</td>
                <td className="p-3 text-right text-gold">{formatFCFA(it.price)}</td>
                <td className="p-3 text-center">
                  <button onClick={() => toggle(it.id)} className={`w-10 h-5 rounded-full relative transition-colors ${it.available ? "bg-gold" : "bg-ivory/20"}`}>
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-midnight transition-all ${it.available ? "left-5" : "left-0.5"}`} />
                  </button>
                </td>
                <td className="p-3 text-right">
                  <button onClick={() => setEditing(it)} className="text-ivory/60 hover:text-gold mr-3"><Edit3 size={15} /></button>
                  <button onClick={() => del(it.id)} className="text-ivory/60 hover:text-destructive"><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && <ItemModal item={editing} onSave={save} onClose={() => setEditing(null)} />}
    </div>
  );
}

function ItemModal({ item, onSave, onClose }: { item: MenuItem; onSave: (it: MenuItem) => void; onClose: () => void }) {
  const [f, setF] = useState<MenuItem>(item);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="glass-card p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <h3 className="font-serif text-2xl mb-5">{item.name ? "Modifier" : "Nouveau plat"}</h3>
        <div className="space-y-3">
          <input className="input-dark" placeholder="Image URL" value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} />
          <input className="input-dark" placeholder="Nom" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <textarea className="input-dark" placeholder="Description" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
          <select className="input-dark" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input className="input-dark" type="number" placeholder="Prix FCFA" value={f.price} onChange={(e) => setF({ ...f, price: Number(e.target.value) })} />
          <input className="input-dark" placeholder="Badge (optionnel)" value={f.badge || ""} onChange={(e) => setF({ ...f, badge: e.target.value || undefined })} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.available} onChange={(e) => setF({ ...f, available: e.target.checked })} /> Disponible</label>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={() => onSave(f)} className="btn-gold flex-1">Enregistrer</button>
          <button onClick={onClose} className="btn-gold-outline flex-1">Annuler</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function OrdersHistory() {
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [filterStatus, setFilterStatus] = useState("Tous");
  const [filterTable, setFilterTable] = useState("");

  useEffect(() => { const t = setInterval(() => setOrders(loadOrders()), 5000); return () => clearInterval(t); }, []);

  const filtered = orders.filter((o) =>
    (filterStatus === "Tous" || o.status === filterStatus) &&
    (filterTable === "" || o.tableNumber === filterTable)
  );

  const exportText = () => {
    const text = filtered.map((o) => `[${new Date(o.createdAt).toLocaleString("fr-FR")}] Table ${o.tableNumber} — ${o.status}\n${o.items.map(i => `  ${i.name} ×${i.qty} — ${formatFCFA(i.price * i.qty)}`).join("\n")}\n  Total : ${formatFCFA(o.total)}`).join("\n\n");
    navigator.clipboard.writeText(text); alert("Historique copié dans le presse-papiers.");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h2 className="font-serif text-2xl">Historique des commandes</h2>
        <button onClick={exportText} className="btn-gold-outline"><Download size={14} /> Exporter</button>
      </div>
      <div className="flex gap-3 mb-4 flex-wrap">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="input-dark w-auto">
          <option>Tous</option><option>En attente</option><option>Confirmée</option><option>En préparation</option><option>Servie</option>
        </select>
        <input className="input-dark w-32" placeholder="Table" value={filterTable} onChange={(e) => setFilterTable(e.target.value)} />
      </div>
      <div className="space-y-3">
        {filtered.map((o) => (
          <div key={o.id} className="glass-card p-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="font-medium">Table {o.tableNumber}{o.guestName && ` · ${o.guestName}`}</div>
              <div className="text-xs text-ivory/50">{new Date(o.createdAt).toLocaleString("fr-FR")} · {o.items.length} articles</div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gold font-serif text-lg">{formatFCFA(o.total)}</span>
              <StatusBadge color={statusColor(o.status)} label={o.status} />
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center text-ivory/50 py-8">Aucune commande.</div>}
      </div>
    </div>
  );
}

function Analytics() {
  const orders = useMemo(() => loadOrders(), []);
  const today = orders.filter((o) => new Date(o.createdAt).toDateString() === new Date().toDateString());
  const todayRev = today.reduce((s, o) => s + o.total, 0);
  const weekRev = orders.filter((o) => Date.now() - new Date(o.createdAt).getTime() < 7 * 86400000).reduce((s, o) => s + o.total, 0);

  // Week data
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const key = d.toLocaleDateString("fr-FR", { weekday: "short" });
    const r = orders.filter((o) => new Date(o.createdAt).toDateString() === d.toDateString()).reduce((s, o) => s + o.total, 0);
    return { jour: key, revenu: r };
  });

  // Top dishes
  const counts: Record<string, number> = {};
  orders.forEach((o) => o.items.forEach((i) => { counts[i.name] = (counts[i.name] || 0) + i.qty; }));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([nom, qte]) => ({ nom, qte }));

  // Hours
  const hours: Record<number, number> = {};
  orders.forEach((o) => { const h = new Date(o.createdAt).getHours(); hours[h] = (hours[h] || 0) + 1; });
  const hoursData = Array.from({ length: 15 }, (_, i) => ({ heure: `${9 + i}h`, commandes: hours[9 + i] || 0 }));

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="glass-card p-5"><div className="text-[10px] tracking-widest uppercase text-gold">Revenu aujourd'hui</div><div className="font-serif text-3xl text-ivory mt-2">{formatFCFA(todayRev)}</div></div>
        <div className="glass-card p-5"><div className="text-[10px] tracking-widest uppercase text-gold">Revenu (7j)</div><div className="font-serif text-3xl text-ivory mt-2">{formatFCFA(weekRev)}</div></div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-serif text-xl mb-4">Revenu hebdomadaire</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weekData}>
            <XAxis dataKey="jour" stroke="#F5F0E8" tick={{ fontSize: 11 }} />
            <YAxis stroke="#F5F0E8" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ background: "#0A1835", border: "1px solid #C9A84C" }} />
            <Bar dataKey="revenu" fill="#C9A84C" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <h3 className="font-serif text-xl mb-4">Top 5 plats</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={top} layout="vertical">
              <XAxis type="number" stroke="#F5F0E8" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="nom" stroke="#F5F0E8" tick={{ fontSize: 10 }} width={140} />
              <Tooltip contentStyle={{ background: "#0A1835", border: "1px solid #C9A84C" }} />
              <Bar dataKey="qte" fill="#C9A84C" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-card p-5">
          <h3 className="font-serif text-xl mb-4">Heures de pointe</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={hoursData}>
              <XAxis dataKey="heure" stroke="#F5F0E8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#F5F0E8" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#0A1835", border: "1px solid #C9A84C" }} />
              <Bar dataKey="commandes" fill="#C9A84C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function ReviewsManager() {
  const [reviews, setReviews] = useState<Review[]>(() => loadReviews());
  const [f, setF] = useState<Review>({ id: "", name: "", rating: 5, text: "", date: new Date().toISOString().slice(0, 10) });

  const add = () => {
    if (!f.name || !f.text) return;
    const next = [...reviews, { ...f, id: crypto.randomUUID() }];
    setReviews(next); saveReviews(next);
    setF({ id: "", name: "", rating: 5, text: "", date: new Date().toISOString().slice(0, 10) });
  };
  const remove = (id: string) => { const next = reviews.filter((r) => r.id !== id); setReviews(next); saveReviews(next); };

  return (
    <div>
      <h2 className="font-serif text-2xl mb-6">Avis Clients</h2>
      <div className="glass-card p-5 mb-6 space-y-3">
        <input className="input-dark" placeholder="Nom" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <textarea className="input-dark" placeholder="Texte de l'avis" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} />
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setF({ ...f, rating: n })}>
              <Star size={20} fill={n <= f.rating ? "#C9A84C" : "transparent"} className="text-gold" />
            </button>
          ))}
        </div>
        <button onClick={add} className="btn-gold"><Plus size={14} /> Ajouter</button>
      </div>
      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="glass-card p-4 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={12} fill="#C9A84C" className="text-gold" />)}
                <span className="text-sm font-medium ml-2">{r.name}</span>
                <span className="text-xs text-ivory/40">· {r.date}</span>
              </div>
              <p className="text-sm text-ivory/70">{r.text}</p>
            </div>
            <button onClick={() => remove(r.id)} className="text-ivory/60 hover:text-destructive"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Settings() {
  const [cfg, setCfg] = useState(() => loadConfig());
  const save = () => { saveConfig(cfg); alert("PINs mis à jour."); };
  return (
    <div className="max-w-md">
      <h2 className="font-serif text-2xl mb-6">Gestion des PINs</h2>
      <div className="glass-card p-6 space-y-4">
        <label className="block">
          <span className="text-[10px] tracking-widest uppercase text-gold">PIN Réception</span>
          <input className="input-dark mt-2" maxLength={4} value={cfg.receptionPin} onChange={(e) => setCfg({ ...cfg, receptionPin: e.target.value.replace(/\D/g, "") })} />
        </label>
        <label className="block">
          <span className="text-[10px] tracking-widest uppercase text-gold">PIN Admin</span>
          <input className="input-dark mt-2" maxLength={4} value={cfg.adminPin} onChange={(e) => setCfg({ ...cfg, adminPin: e.target.value.replace(/\D/g, "") })} />
        </label>
        <button onClick={save} className="btn-gold w-full">Enregistrer</button>
      </div>
    </div>
  );
}
