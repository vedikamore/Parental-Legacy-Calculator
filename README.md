# Parental Legacy & Life Factors Ledger

A React app that turns a Date of Birth into a "ledger" of seven life factors,
each split between Mother and Father. Built for the MERN Full Stack Developer
assessment task.

**Live demo:** _add your deployed URL here_
**Repo:** _add your GitHub URL here_

## What it does

- Enter a Date of Birth (date picker, validated so it can't be blank, invalid, or in the future).
- On selection, the app deterministically generates seven factor values (Genetic
  Inheritance, Constitutional Vitality, Mental Patterns, Intellectual Capacity,
  Emotional Foundation, Spiritual Lineage, Soul Connections).
- For every factor: `Mother + Father = Total`.
- Across all seven factors: `sum(Mother) + sum(Father) = 100` (Grand Total).
- Odd day-of-month → Mother gets the majority share on most factors. Even day → Father does.
  The exact split (52–68%) and each factor's position in its allowed range are both
  derived from the date itself, so the same DOB always reproduces the same ledger.
- Results display as a ledger table, a bidirectional "lineage bar" per factor, a grouped
  bar chart and a donut chart (Mother vs Father), and a badge showing which parent leads.
- Export the ledger as CSV or PDF, or save it to a local history (localStorage) you can
  reopen later.
- Dark/Light mode toggle ("Night ledger" vs "Day ledger").
- Fully responsive, down to mobile.

## Calculation logic

See `src/calc/lifeFactors.js`. In short:

1. Each factor has a fixed `[min, max]` range (given in the assessment brief).
2. A seeded pseudo-random function (seeded from day/month/year + a per-factor salt)
   picks where in that range the factor's raw total falls — deterministic per DOB,
   but different for every factor.
3. All seven raw totals are rescaled proportionally so they sum to exactly 100.
4. Each total is split into Mother/Father using a majority share (52–68%) assigned to
   the parent indicated by the odd/even day rule; the losing parent gets the remainder.
   Rounding is done so `Mother + Father` always equals the row's `Total` exactly.

## Tech stack

- React 19 (functional components, hooks: `useState`, `useMemo`)
- Vite
- Tailwind CSS v4
- Recharts (bar + donut charts)
- jsPDF (PDF export)
- Browser `localStorage` for saved results (no backend/database required)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to /dist
npm run preview   # preview the production build locally
```

## Deploying

Any static host works since there's no backend — e.g. Vercel, Netlify, or GitHub Pages:

```bash
npm run build
# then upload/deploy the generated dist/ folder
```

## Project structure

```
src/
  calc/lifeFactors.js       # calculation engine
  components/
    DOBInput.jsx             # date picker + validation
    FactorTable.jsx          # ledger table + lineage bars
    Totals.jsx                # totals strip + legacy badge
    Charts.jsx                # Recharts bar + donut
    ExportButtons.jsx         # CSV / PDF export
    SavedResults.jsx          # localStorage history
  App.jsx
  index.css
```

## Notes

The "life factor" values are generated deterministically from the date of birth for
demonstration purposes as specified by the assessment brief; they are not derived from
any real genetic, psychological, or astrological data.
