export default function FactorTable({ rows, dark }) {
  const ruleColor = dark ? "border-white/10" : "border-black/10";

  return (
    <div className="w-full">
      {/* Header */}
      <div
        className={`hidden sm:grid grid-cols-[1.6fr_2.2fr_0.7fr_0.7fr_0.7fr] gap-4 pb-3 border-b ${ruleColor} font-mono-ledger text-xs uppercase tracking-[0.14em] opacity-60`}
      >
        <span>Factor</span>
        <span>Mother ↔ Father</span>
        <span className="text-right">Mother</span>
        <span className="text-right">Father</span>
        <span className="text-right">Total</span>
      </div>

      {rows.map((r, i) => {
        const motherPct = (r.mother / r.total) * 100;
        const fatherPct = (r.father / r.total) * 100;
        return (
          <div
            key={r.key}
            className={`grid grid-cols-1 sm:grid-cols-[1.6fr_2.2fr_0.7fr_0.7fr_0.7fr] gap-2 sm:gap-4 items-center py-4 border-b ${ruleColor}`}
          >
            <div>
              <p className="font-display text-lg leading-tight">{r.name}</p>
              <p className="font-mono-ledger text-[11px] opacity-50">
                range {r.min.toFixed(3)}–{r.max.toFixed(3)}
              </p>
            </div>

            <div className="lineage-track" aria-hidden="true">
              <div className="lineage-spine" />
              <div
                className="lineage-bar mother"
                style={{ width: `${motherPct / 2}%` }}
              />
              <div
                className="lineage-bar father"
                style={{ width: `${fatherPct / 2}%` }}
              />
            </div>

            <div className="flex sm:block justify-between">
              <span className="sm:hidden font-mono-ledger text-[11px] opacity-60">Mother</span>
              <span className="font-mono-ledger text-right block" style={{ color: "var(--mother)" }}>
                {r.mother.toFixed(3)}
              </span>
            </div>
            <div className="flex sm:block justify-between">
              <span className="sm:hidden font-mono-ledger text-[11px] opacity-60">Father</span>
              <span className="font-mono-ledger text-right block" style={{ color: "var(--father)" }}>
                {r.father.toFixed(3)}
              </span>
            </div>
            <div className="flex sm:block justify-between">
              <span className="sm:hidden font-mono-ledger text-[11px] opacity-60">Total</span>
              <span className="font-mono-ledger text-right block font-semibold" style={{ color: "var(--gold)" }}>
                {r.total.toFixed(3)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
