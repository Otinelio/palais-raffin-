import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-midnight-deep text-ivory border-t border-gold/20 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="font-serif text-2xl text-ivory mb-3">
            Le Palais <span className="text-gold">Raffiné</span>
          </div>
          <p className="text-sm text-ivory/60 leading-relaxed mb-6 max-w-xs">
            L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — pour les moments qui comptent.
          </p>
          <a
            href="https://instagram.com/le_palais_raffine_by_jess"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-soft transition-colors"
          >
            <ExternalLink size={14} /> @le_palais_raffine_by_jess
          </a>
        </div>

        <div>
          <h4 className="text-[11px] tracking-[0.2em] uppercase text-gold mb-5">Navigation rapide</h4>
          <ul className="space-y-3 text-sm">
            {[
              ["/", "Accueil"],
              ["/menu", "Menu"],
              ["/a-propos", "Notre Histoire"],
              ["/galerie", "Galerie"],
              ["/reserver", "Réserver"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-ivory/70 hover:text-gold transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] tracking-[0.2em] uppercase text-gold mb-5">Contact</h4>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li className="flex items-start gap-3"><MapPin size={16} className="text-gold mt-0.5 shrink-0" /> Totsi, Hôtel Jess, RDC, Lomé, Togo</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-gold shrink-0" /> +228 96 18 17 17</li>
            <li className="flex items-center gap-3"><Clock size={16} className="text-gold shrink-0" /> Mar – Dim : 09h00 – 00h00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 text-center text-xs text-ivory/40 tracking-wider">
          © 2025 Le Palais Raffiné — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
