import { useState } from "react";

export default function DOBInput({ dark, onSubmit }) {
  const todayISO = new Date().toISOString().split("T")[0];
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    const v = e.target.value;
    setValue(v);
    if (!v) {
      setError("");
      return;
    }
    const picked = new Date(v + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (Number.isNaN(picked.getTime())) {
      setError("That date isn't valid.");
      return;
    }
    if (picked > now) {
      setError("Date of birth can't be in the future.");
      return;
    }
    setError("");
    onSubmit(picked);
  }

  const border = dark ? "border-white/15" : "border-black/15";
  const bg = dark ? "bg-[var(--ink-2)]" : "bg-[var(--parchment-2)]";

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor="dob"
        className="font-mono-ledger text-xs uppercase tracking-[0.18em] opacity-70"
      >
        Date of Birth
      </label>
      <input
        id="dob"
        type="date"
        value={value}
        max={todayISO}
        onChange={handleChange}
        className={`${bg} ${border} border rounded-md px-4 py-3 font-mono-ledger text-lg outline-none w-full sm:w-72`}
        aria-invalid={!!error}
        aria-describedby={error ? "dob-error" : undefined}
      />
      {error && (
        <p id="dob-error" role="alert" className="text-sm" style={{ color: "var(--mother)" }}>
          {error}
        </p>
      )}
    </div>
  );
}
