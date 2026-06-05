import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/a-propos", label: "À Propos" },
  { to: "/galerie", label: "Galerie" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const isHome = location.pathname === "/";
  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solid ? "bg-midnight-deep/95 backdrop-blur-md border-b border-gold/30" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <svg width="26" height="26" viewBox="0 0 24 24" className="text-gold" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M12 2 L14 8 L20 8 L15 12 L17 18 L12 14 L7 18 L9 12 L4 8 L10 8 Z" />
            </svg>
            <div className="font-serif text-xl tracking-wider text-ivory leading-none">
              Le Palais <span className="text-gold">Raffiné</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((l) => {
              const active = location.pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className="relative text-[11px] tracking-[0.18em] uppercase font-medium text-ivory/80 hover:text-gold transition-colors"
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[1px] bg-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link to="/reserver" className="btn-gold">Réserver une Table</Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-ivory p-2"
            aria-label="Menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-midnight-deep flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button onClick={() => setOpen(false)} className="text-ivory p-2"><X size={28} /></button>
            </div>
            <nav className="flex-1 flex flex-col items-center justify-center gap-8">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="font-serif text-4xl text-ivory hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/reserver" className="btn-gold mt-6">Réserver une Table</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
