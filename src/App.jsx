import { useState, useMemo } from "react";
import DOBInput from "./components/DOBInput.jsx";
import FactorTable from "./components/FactorTable.jsx";
import { Totals, LegacyBadge } from "./components/Totals.jsx";
import Charts from "./components/Charts.jsx";
import ExportButtons from "./components/ExportButtons.jsx";
import SavedResults, { saveEntry } from "./components/SavedResults.jsx";
import { computeLifeFactors, formatDOB } from "./calc/lifeFactors.js";

export default function App() {
  const [dob, setDob] = useState(null);
  const [dark, setDark] = useState(true);
  const [savedFlash, setSavedFlash] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const result = useMemo(() => (dob ? computeLifeFactors(dob) : null), [dob]);
  const dobLabel = dob ? formatDOB(dob) : null;

  function handleSave() {
    if (!dob || !result) return;
    saveEntry({
      dobLabel,
      dominantParent: result.dominantParent,
      grandTotal: result.grandTotal,
    });
    setRefreshKey((k) => k + 1);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1800);
  }

  function handleSelectSaved(entry) {
    const [d, m, y] = entry.dobLabel.split("/").map(Number);
    setDob(new Date(y, m - 1, d));
  }

  const theme = dark ? "theme-dark" : "theme-light";
  const cardBg = dark ? "bg-[var(--ink-2)]" : "bg-[var(--parchment-2)]";
  const rule = dark ? "border-white/10" : "border-black/10";

  return (
    <div className={`${theme} min-h-screen transition-colors duration-300`}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
        <header className="flex items-start justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-ledger text-xs uppercase tracking-[0.2em] opacity-60 mb-2">
              Volume I · A Personal Ledger
            </p>
            <h1 className="font-display text-4xl sm:text-5xl leading-[1.05]">
              Parental Legacy
              <br />& Life Factors
            </h1>
          </div>
          <button
            onClick={() => setDark((d) => !d)}
            className={`font-mono-ledger text-xs uppercase tracking-[0.12em] px-3 py-2 rounded-md border shrink-0 ${
              dark ? "border-white/20 hover:bg-white/10" : "border-black/20 hover:bg-black/5"
            }`}
            aria-label="Toggle dark or light mode"
          >
            {dark ? "☾ Dark" : "☀ Light"}
          </button>
        </header>

        <section className={`${cardBg} border ${rule} rounded-xl p-6 sm:p-8 mb-10`}>
          <p className="max-w-prose opacity-75 mb-6 leading-relaxed">
            Enter a date of birth to open its ledger entry. Each of the seven life
            factors below is split between Mother and Father — the two always sum
            to the factor's total, and the seven totals always sum to exactly 100.
          </p>
          <DOBInput dark={dark} onSubmit={setDob} />
        </section>

        {result && (
          <>
            <section className="mb-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <LegacyBadge dominantParent={result.dominantParent} isOddDay={result.isOddDay} />
                <div className="flex items-center gap-3">
                  <ExportButtons dobLabel={dobLabel} result={result} dark={dark} />
                  <button
                    onClick={handleSave}
                    className={`font-mono-ledger text-xs uppercase tracking-[0.12em] px-4 py-2 rounded-md border ${
                      dark ? "border-white/20 hover:bg-white/10" : "border-black/20 hover:bg-black/5"
                    }`}
                    style={savedFlash ? { borderColor: "var(--gold)", color: "var(--gold)" } : undefined}
                  >
                    {savedFlash ? "Saved ✓" : "Save Result"}
                  </button>
                </div>
              </div>
              <div className={`${cardBg} border ${rule} rounded-xl p-6 sm:p-8`}>
                <Totals
                  motherTotal={result.motherTotal}
                  fatherTotal={result.fatherTotal}
                  grandTotal={result.grandTotal}
                />
              </div>
            </section>

            <section className={`${cardBg} border ${rule} rounded-xl p-6 sm:p-8 mb-10`}>
              <p className="font-mono-ledger text-xs uppercase tracking-[0.14em] opacity-60 mb-4">
                Ledger Entry — {dobLabel}
              </p>
              <FactorTable rows={result.rows} dark={dark} />
            </section>

            <section className={`${cardBg} border ${rule} rounded-xl p-6 sm:p-8 mb-10`}>
              <Charts
                rows={result.rows}
                motherTotal={result.motherTotal}
                fatherTotal={result.fatherTotal}
                dark={dark}
              />
            </section>
          </>
        )}

        <section className={`${cardBg} border ${rule} rounded-xl p-6 sm:p-8`}>
          <p className="font-mono-ledger text-xs uppercase tracking-[0.14em] opacity-60 mb-4">
            Saved Ledger Entries
          </p>
          <SavedResults dark={dark} onSelect={handleSelectSaved} refreshKey={refreshKey} />
        </section>

        <footer className="mt-14 text-center font-mono-ledger text-[11px] opacity-40">
          Values are generated deterministically from date of birth for demonstration purposes.
        </footer>
      </div>
    </div>
  );
}
