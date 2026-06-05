import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function PinLogin({ correctPin, onSuccess, title }) {
  const [digits, setDigits] = reactExports.useState(["", "", "", ""]);
  const [error, setError] = reactExports.useState(false);
  const refs = reactExports.useRef([]);
  reactExports.useEffect(() => {
    refs.current[0]?.focus();
  }, []);
  const setDigit = (i, v) => {
    const ch = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = ch;
    setDigits(next);
    if (ch && i < 3) refs.current[i + 1]?.focus();
    if (next.every((d) => d !== "")) {
      const pin = next.join("");
      if (pin === correctPin) onSuccess();
      else {
        setError(true);
        setTimeout(() => {
          setDigits(["", "", "", ""]);
          setError(false);
          refs.current[0]?.focus();
        }, 600);
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-midnight-deep flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "glass-card p-10 max-w-md w-full text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-2xl text-ivory mb-2", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-gold mb-8", children: "Code PIN à 4 chiffres" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            animate: error ? { x: [-10, 10, -10, 10, 0] } : {},
            transition: { duration: 0.4 },
            className: "flex justify-center gap-3 mb-6",
            children: digits.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: (el) => {
                  refs.current[i] = el;
                },
                type: "password",
                inputMode: "numeric",
                maxLength: 1,
                value: d,
                onChange: (e) => setDigit(i, e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
                },
                className: `w-14 h-16 text-center text-2xl font-serif bg-midnight border rounded-sm text-ivory focus:outline-none ${error ? "border-destructive" : "border-gold/40 focus:border-gold"}`
              },
              i
            ))
          }
        ),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: "Code incorrect" })
      ]
    }
  ) });
}
export {
  PinLogin as P
};
