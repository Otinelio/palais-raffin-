import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, MessageCircle, Truck, Package, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cartStore";
import { formatFCFA } from "@/lib/menu-data";
import { waLink } from "@/lib/whatsapp";

type Mode = "delivery" | "takeaway";

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove, total, clear } = useCart();
  const [mode, setMode] = useState<Mode>("delivery");
  const [address, setAddress] = useState("");
  const [sent, setSent] = useState(false);

  const submit = () => {
    const lines = items.map((i) => `${i.name} x${i.qty} — ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = [
      "Nouvelle commande — Le Palais Raffiné",
      "─────────────────────────────────────",
      lines,
      "─────────────────────────────────────",
      `Total : ${formatFCFA(total())}`,
      `Type : ${mode === "delivery" ? "Livraison" : "À emporter"}`,
      mode === "delivery" ? `Adresse : ${address || "—"}` : "",
      "─────────────────────────────────────",
      "Merci de confirmer ma commande.",
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank");
    setSent(true);
    setTimeout(() => { clear(); setSent(false); close(); }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeOut", duration: 0.35 }}
            className="fixed top-0 right-0 bottom-0 z-[71] w-full max-w-md bg-midnight-deep border-l border-gold/30 flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-gold/20">
              <h3 className="font-serif text-2xl">Votre Commande</h3>
              <button onClick={close} className="text-ivory/70 hover:text-gold"><X /></button>
            </div>

            {sent ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-4">
                <CheckCircle className="text-gold" size={56} />
                <p className="font-serif text-2xl">Commande envoyée</p>
                <p className="text-ivory/60 text-sm">Nous vous recontactons sur WhatsApp.</p>
              </div>
            ) : items.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-ivory/50 text-sm">Votre panier est vide.</div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {items.map((i) => (
                    <div key={i.id} className="flex items-start gap-3 pb-4 border-b border-border">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-ivory">{i.name}</p>
                        <p className="text-xs text-gold mt-1">{formatFCFA(i.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setQty(i.id, i.qty - 1)} className="w-7 h-7 rounded-sm border border-border text-ivory/70 hover:border-gold hover:text-gold">−</button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button onClick={() => setQty(i.id, i.qty + 1)} className="w-7 h-7 rounded-sm border border-border text-ivory/70 hover:border-gold hover:text-gold">+</button>
                        <button onClick={() => remove(i.id)} className="ml-2 text-ivory/40 hover:text-destructive"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-5 border-t border-gold/20 space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setMode("delivery")}
                      className={`flex items-center justify-center gap-2 py-2.5 text-xs tracking-widest uppercase rounded-sm border ${mode === "delivery" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`}
                    ><Truck size={14} /> Livraison</button>
                    <button
                      onClick={() => setMode("takeaway")}
                      className={`flex items-center justify-center gap-2 py-2.5 text-xs tracking-widest uppercase rounded-sm border ${mode === "takeaway" ? "bg-gold text-midnight border-gold" : "border-border text-ivory/70"}`}
                    ><Package size={14} /> À emporter</button>
                  </div>
                  {mode === "delivery" && (
                    <input
                      className="input-dark"
                      placeholder="Votre adresse de livraison"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ivory/60">Total</span>
                    <span className="font-serif text-2xl text-gold">{formatFCFA(total())}</span>
                  </div>
                  <button onClick={submit} className="btn-gold w-full"><MessageCircle size={16} /> Commander via WhatsApp</button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function CartFab() {
  const { count, toggle } = useCart();
  const n = count();
  if (n === 0) return null;
  return (
    <motion.button
      initial={{ scale: 0 }} animate={{ scale: 1 }}
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gold text-midnight shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Panier"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
      <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-midnight text-gold text-[11px] font-bold flex items-center justify-center border border-gold">{n}</span>
    </motion.button>
  );
}
