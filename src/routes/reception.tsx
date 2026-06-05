import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PinLogin } from "@/components/PinLogin";
import { loadConfig } from "@/store/configStore";
import { loadOrders, updateOrderStatus, type Order, type OrderStatus } from "@/store/ordersStore";
import { StatusBadge, statusColor } from "@/components/StatusBadge";
import { formatFCFA } from "@/lib/menu-data";
import { ChefHat, LogOut } from "lucide-react";
import { QRGenerator } from "@/components/QRGenerator";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/reception")({
  head: () => ({ meta: [{ title: "Réception — Le Palais Raffiné" }] }),
  component: ReceptionPage,
});

function timeAgo(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return `il y a ${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  return `il y a ${h}h`;
}

function ReceptionPage() {
  const [authed, setAuthed] = useState(false);
  const cfg = useMemo(() => loadConfig(), []);

  if (!authed) return <PinLogin correctPin={cfg.receptionPin} onSuccess={() => setAuthed(true)} title="Accès Réception" />;
  return <Dashboard onLogout={() => setAuthed(false)} />;
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<"live" | "qr">("live");
  const [lastCount, setLastCount] = useState(0);

  useEffect(() => {
    const load = () => setOrders(loadOrders());
    load();
    const t = setInterval(load, 5000);
    window.addEventListener("storage", load);
    return () => { clearInterval(t); window.removeEventListener("storage", load); };
  }, []);

  // Chime on new order
  useEffect(() => {
    const pending = orders.filter((o) => o.status !== "Servie").length;
    if (pending > lastCount && lastCount !== 0) {
      try {
        const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 880; g.gain.value = 0.05;
        o.start(); o.stop(ctx.currentTime + 0.25);
      } catch { /* ignore */ }
    }
    setLastCount(pending);
    document.title = pending > 0 ? `(${pending}) Nouvelles commandes — Réception` : "Réception — Le Palais Raffiné";
  }, [orders, lastCount]);

  const active = orders.filter((o) => o.status !== "Servie");
  const today = orders.filter((o) => new Date(o.createdAt).toDateString() === new Date().toDateString());
  const revenue = today.reduce((s, o) => s + o.total, 0);

  const itemCounts: Record<string, number> = {};
  today.forEach((o) => o.items.forEach((i) => { itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty; }));
  const topItem = Object.entries(itemCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const activeTables = new Set(active.map((o) => o.tableNumber)).size;

  const updateStatus = (id: string, s: OrderStatus) => { updateOrderStatus(id, s); setOrders(loadOrders()); };

  return (
    <div className="min-h-screen bg-midnight">
      <header className="border-b border-gold/20 bg-midnight-deep">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="font-serif text-lg">Le Palais <span className="text-gold">Raffiné</span></div>
            <span className="text-ivory/40">/</span>
            <span className="text-xs tracking-[0.2em] uppercase text-ivory/70">Réception</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-xs text-ivory/70"><ChefHat size={14} className="text-gold" /> En ligne</span>
            <button onClick={onLogout} className="text-ivory/60 hover:text-gold" aria-label="Déconnexion"><LogOut size={18} /></button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex gap-2 pb-3">
          <button onClick={() => setTab("live")} className={`px-3 py-1.5 text-[11px] tracking-widest uppercase rounded-sm border ${tab === "live" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`}>Commandes</button>
          <button onClick={() => setTab("qr")} className={`px-3 py-1.5 text-[11px] tracking-widest uppercase rounded-sm border ${tab === "qr" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`}>QR Codes</button>
        </div>
      </header>

      {tab === "qr" ? (
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h2 className="font-serif text-2xl mb-6">Générateur QR Tables</h2>
          <QRGenerator />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-serif text-2xl">Commandes en Direct</h2>
            {active.length === 0 && <div className="glass-card p-8 text-center text-ivory/50 text-sm">Aucune commande en cours.</div>}
            <AnimatePresence>
              {active.map((o) => (
                <motion.div key={o.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 50 }} className="glass-card p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-sm bg-gold text-midnight flex items-center justify-center font-serif text-xl shrink-0">{o.tableNumber}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div>
                          <div className="font-medium text-ivory">Table {o.tableNumber}{o.guestName && ` · ${o.guestName}`}</div>
                          <div className="text-xs text-ivory/40">{timeAgo(o.createdAt)}</div>
                        </div>
                        <StatusBadge color={statusColor(o.status)} label={o.status} />
                      </div>
                      <ul className="mt-3 space-y-1 text-sm text-ivory/75">
                        {o.items.map((i, idx) => (
                          <li key={idx} className="flex justify-between">
                            <span>{i.name} <span className="text-ivory/40">×{i.qty}</span></span>
                            <span className="text-ivory/50">{formatFCFA(i.price * i.qty)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                        <span className="font-serif text-xl text-gold">{formatFCFA(o.total)}</span>
                        <div className="flex gap-2 flex-wrap">
                          {o.status === "En attente" && <button onClick={() => updateStatus(o.id, "Confirmée")} className="px-3 py-1.5 text-[11px] tracking-widest uppercase border border-gold/40 text-gold rounded-sm hover:bg-gold hover:text-midnight">Confirmer</button>}
                          {o.status !== "En préparation" && o.status !== "Servie" && <button onClick={() => updateStatus(o.id, "En préparation")} className="px-3 py-1.5 text-[11px] tracking-widest uppercase border border-gold/40 text-gold rounded-sm hover:bg-gold hover:text-midnight">En préparation</button>}
                          <button onClick={() => updateStatus(o.id, "Servie")} className="px-3 py-1.5 text-[11px] tracking-widest uppercase bg-gold text-midnight rounded-sm">Marquer servie</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <aside className="space-y-4">
            <h2 className="font-serif text-2xl">Résumé du Jour</h2>
            <Stat label="Commandes" v={String(today.length)} />
            <Stat label="Revenu" v={formatFCFA(revenue)} />
            <Stat label="Plat le plus commandé" v={topItem} />
            <Stat label="Tables actives" v={String(activeTables)} />
          </aside>
        </div>
      )}
    </div>
  );
}

function Stat({ label, v }: { label: string; v: string }) {
  return (
    <div className="glass-card p-5">
      <div className="text-[10px] tracking-[0.25em] uppercase text-gold mb-2">{label}</div>
      <div className="font-serif text-2xl text-ivory">{v}</div>
    </div>
  );
}
