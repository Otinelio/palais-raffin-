import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export function PinLogin({ correctPin, onSuccess, title }: { correctPin: string; onSuccess: () => void; title: string }) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => { refs.current[0]?.focus(); }, []);

  const setDigit = (i: number, v: string) => {
    const ch = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = ch;
    setDigits(next);
    if (ch && i < 3) refs.current[i + 1]?.focus();
    if (next.every((d) => d !== "")) {
      const pin = next.join("");
      if (pin === correctPin) onSuccess();
      else { setError(true); setTimeout(() => { setDigits(["", "", "", ""]); setError(false); refs.current[0]?.focus(); }, 600); }
    }
  };

  return (
    <div className="min-h-screen bg-midnight-deep flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card p-10 max-w-md w-full text-center"
      >
        <div className="font-serif text-2xl text-ivory mb-2">{title}</div>
        <p className="text-xs tracking-widest uppercase text-gold mb-8">Code PIN à 4 chiffres</p>
        <motion.div
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="flex justify-center gap-3 mb-6"
        >
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              type="password"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => { if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus(); }}
              className={`w-14 h-16 text-center text-2xl font-serif bg-midnight border rounded-sm text-ivory focus:outline-none ${error ? "border-destructive" : "border-gold/40 focus:border-gold"}`}
            />
          ))}
        </motion.div>
        {error && <p className="text-xs text-destructive">Code incorrect</p>}
      </motion.div>
    </div>
  );
}
