import { useEffect, useState } from "react";

const STORAGE_KEY = "legacy-ledger-entries";

export function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveEntry(entry) {
  const entries = loadEntries();
  const withoutDup = entries.filter((e) => e.dobLabel !== entry.dobLabel);
  const next = [entry, ...withoutDup].slice(0, 20);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export default function SavedResults({ dark, onSelect, refreshKey }) {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    setEntries(loadEntries());
  }, [refreshKey]);

  function remove(dobLabel) {
    const next = loadEntries().filter((e) => e.dobLabel !== dobLabel);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setEntries(next);
  }

  if (entries.length === 0) {
    return (
      <p className="font-mono-ledger text-xs opacity-50">
        No saved entries yet — save a result to build your ledger history.
      </p>
    );
  }

  const rule = dark ? "border-white/10" : "border-black/10";

  return (
    <ul className="flex flex-col gap-2">
      {entries.map((e) => (
        <li
          key={e.dobLabel}
          className={`flex items-center justify-between gap-3 border ${rule} rounded-md px-3 py-2`}
        >
          <button
            className="font-mono-ledger text-sm text-left flex-1"
            onClick={() => onSelect(e)}
          >
            {e.dobLabel}
            <span className="opacity-50">
              {" "}
              — {e.dominantParent === "mother" ? "Mother" : "Father"} leads
            </span>
          </button>
          <button
            aria-label={`Delete saved entry ${e.dobLabel}`}
            className="text-xs opacity-50 hover:opacity-100"
            onClick={() => remove(e.dobLabel)}
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
