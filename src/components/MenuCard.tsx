import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/lib/menu-data";
import { formatFCFA } from "@/lib/menu-data";
import { useCart } from "@/store/cartStore";

export function MenuCard({ item }: { item: MenuItem }) {
  const add = useCart((s) => s.add);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group bg-card border border-border rounded-sm overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-midnight-deep">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {item.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-widest uppercase bg-gold text-midnight font-semibold rounded-sm">
            {item.badge}
          </span>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-serif text-xl text-ivory leading-tight">{item.name}</h3>
        <p className="text-sm text-ivory/55 mt-2 flex-1 leading-relaxed">{item.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-gold font-medium tracking-wide">{formatFCFA(item.price)}</span>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => add({ id: item.id, name: item.name, price: item.price })}
            className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-gold border border-gold/50 px-3 py-1.5 rounded-sm hover:bg-gold hover:text-midnight transition-colors"
          >
            <Plus size={14} /> Ajouter
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
