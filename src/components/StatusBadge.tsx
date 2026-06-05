type DotColor = "green" | "red" | "orange" | "blue" | "purple" | "gray" | "gold";

const COLORS: Record<DotColor, string> = {
  green: "#22c55e",
  red: "#ef4444",
  orange: "#f59e0b",
  blue: "#3b82f6",
  purple: "#a855f7",
  gray: "#9ca3af",
  gold: "#c9a84c",
};

export function StatusDot({ color = "gold", className = "" }: { color?: DotColor; className?: string }) {
  return (
    <span
      className={`inline-block ${className}`}
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: COLORS[color],
        boxShadow: `0 0 8px ${COLORS[color]}80`,
      }}
    />
  );
}

export function StatusBadge({ color, label }: { color: DotColor; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm text-xs font-medium tracking-wide uppercase border border-border bg-secondary">
      <StatusDot color={color} />
      <span>{label}</span>
    </span>
  );
}

export function statusColor(s: string): DotColor {
  switch (s) {
    case "En attente": return "orange";
    case "Confirmée": return "blue";
    case "En préparation": return "purple";
    case "Servie": return "green";
    default: return "gray";
  }
}
