export function Totals({ motherTotal, fatherTotal, grandTotal }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-6">
      <TotalCard label="Mother Total" value={motherTotal} color="var(--mother)" />
      <TotalCard label="Father Total" value={fatherTotal} color="var(--father)" />
      <TotalCard label="Grand Total" value={grandTotal} color="var(--gold)" emphasise />
    </div>
  );
}

function TotalCard({ label, value, color, emphasise }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono-ledger text-[11px] uppercase tracking-[0.14em] opacity-60">
        {label}
      </span>
      <span
        className={`font-display ${emphasise ? "text-4xl" : "text-3xl"} leading-none`}
        style={{ color }}
      >
        {value.toFixed(3)}
      </span>
    </div>
  );
}

export function LegacyBadge({ dominantParent, isOddDay }) {
  const color = dominantParent === "mother" ? "var(--mother)" : "var(--father)";
  const label = dominantParent === "mother" ? "Mother's Legacy Leads" : "Father's Legacy Leads";
  return (
    <div
      className="inline-flex items-center gap-3 rounded-full px-4 py-2 border"
      style={{ borderColor: color }}
    >
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
      <span className="font-display text-base" style={{ color }}>
        {label}
      </span>
      <span className="font-mono-ledger text-[11px] opacity-50">
        · {isOddDay ? "odd day of birth" : "even day of birth"}
      </span>
    </div>
  );
}
