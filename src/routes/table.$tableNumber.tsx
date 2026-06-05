import { createFileRoute, useParams } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { useEffect, useMemo, useState } from "react";
import { loadMenu } from "@/store/configStore";
import { CATEGORIES, formatFCFA } from "@/lib/menu-data";
import { MenuCard } from "@/components/MenuCard";
import { CartDrawer, CartFab } from "@/components/CartDrawer";
import { useCart } from "@/store/cartStore";
import { addOrder, cartToOrderItems, loadOrders } from "@/store/ordersStore";
import { motion } from "framer-motion";
import { CheckCircle, TableProperties } from "lucide-react";
import { StatusBadge, statusColor } from "@/components/StatusBadge";

export const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({ meta: [{ title: "Commande en salle — Le Palais Raffiné" }] }),
  component: TablePage,
});

function TablePage() {
  const { tableNumber } = useParams({ from: "/table/$tableNumber" });
  const menu = useMemo(() => loadMenu(), []);
  const [tab, setTab] = useState<string>(CATEGORIES[0]);
  const [guestName, setGuestName] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [status, setStatus] = useState<string>("En attente");
  const { items, total, clear } = useCart();

  // Poll status
  useEffect(() => {
    if (!orderId) return;
    const tick = () => {
      const o = loadOrders().find((x) => x.id === orderId);
      if (o) setStatus(o.status);
    };
    tick();
    const t = setInterval(tick, 3000);
    return () => clearInterval(t);
  }, [orderId]);

  const submit = () => {
    if (items.length === 0) return;
    const o = addOrder({
      tableNumber,
      guestName: guestName || undefined,
      items: cartToOrderItems(items),
      total: total(),
    });
    setOrderId(o.id);
    setStatus(o.status);
    clear();
  };

  if (orderId) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-midnight flex items-center justify-center px-6 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card max-w-md w-full p-10 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
              <CheckCircle className="mx-auto text-gold" size={72} />
            </motion.div>
            <h1 className="font-serif text-3xl mt-6">Commande reçue</h1>
            <p className="text-ivory/65 mt-3 text-sm">La réception va confirmer dans quelques instants.</p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="text-xs tracking-[0.2em] uppercase text-ivory/50">Statut</span>
              <StatusBadge color={statusColor(status)} label={status} />
            </div>
            <div className="mt-6 pt-6 border-t border-border text-sm text-ivory/70">
              <div>Table {tableNumber}{guestName && ` · ${guestName}`}</div>
              <div className="text-gold mt-2 font-serif text-2xl">{formatFCFA(total())}</div>
            </div>
            <button onClick={() => { setOrderId(null); setStatus("En attente"); }} className="btn-gold-outline mt-8">Nouvelle commande</button>
          </motion.div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-midnight">
        {/* Hero */}
        <header className="text-center py-10 px-6 border-b border-gold/20">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="font-serif text-3xl text-ivory">Le Palais <span className="text-gold">Raffiné</span></div>
            <div className="flex items-center justify-center gap-2 mt-3 text-gold">
              <TableProperties size={16} />
              <span className="text-xs tracking-[0.25em] uppercase">Table {tableNumber}</span>
            </div>
            <motion.div className="gold-divider mx-auto mt-4" initial={{ width: 0 }} animate={{ width: 60 }} transition={{ delay: 0.3 }} />
          </motion.div>
        </header>

        {/* Tabs */}
        <div className="sticky top-0 z-30 bg-midnight-deep/95 backdrop-blur-md border-b border-gold/20">
          <div className="max-w-5xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setTab(c)} className={`whitespace-nowrap px-3 py-1.5 text-[10px] tracking-widest uppercase rounded-sm border ${tab === c ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`}>{c}</button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {menu.filter((m) => m.category === tab && m.available).map((m) => <MenuCard key={m.id} item={m} />)}
        </div>

        {/* Name + Submit */}
        <div className="max-w-2xl mx-auto px-4 pb-32">
          <div className="glass-card p-6">
            <label className="block text-[10px] tracking-[0.25em] uppercase text-gold mb-2">Votre prénom (optionnel)</label>
            <input className="input-dark mb-4" placeholder="Marie" value={guestName} onChange={(e) => setGuestName(e.target.value)} />
            <div className="flex items-center justify-between mb-4">
              <span className="text-ivory/60 text-sm">Total</span>
              <span className="font-serif text-2xl text-gold">{formatFCFA(total())}</span>
            </div>
            <button onClick={submit} disabled={items.length === 0} className="btn-gold w-full disabled:opacity-40 disabled:cursor-not-allowed">Envoyer la commande</button>
          </div>
        </div>

        <CartDrawer />
        <CartFab />
      </div>
    </PageTransition>
  );
}
