import { j as jsxRuntimeExports } from "../_libs/react.mjs";
const COLORS = {
  green: "#22c55e",
  red: "#ef4444",
  orange: "#f59e0b",
  blue: "#3b82f6",
  purple: "#a855f7",
  gray: "#9ca3af",
  gold: "#c9a84c"
};
function StatusDot({ color = "gold", className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-block ${className}`,
      style: {
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: COLORS[color],
        boxShadow: `0 0 8px ${COLORS[color]}80`
      }
    }
  );
}
function StatusBadge({ color, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-sm text-xs font-medium tracking-wide uppercase border border-border bg-secondary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { color }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
  ] });
}
function statusColor(s) {
  switch (s) {
    case "En attente":
      return "orange";
    case "Confirmée":
      return "blue";
    case "En préparation":
      return "purple";
    case "Servie":
      return "green";
    default:
      return "gray";
  }
}
export {
  StatusBadge as S,
  StatusDot as a,
  statusColor as s
};
