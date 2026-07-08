// Life Factor calculation engine
// Deterministically derives Mother / Father / Total values for each factor
// from a Date of Birth, so the same DOB always reproduces the same ledger.

export const FACTORS = [
  { key: "genetic", name: "Genetic Inheritance", min: 9.333, max: 10.777 },
  { key: "constitutional", name: "Constitutional Vitality", min: 8.111, max: 9.111 },
  { key: "mental", name: "Mental Patterns", min: 6.111, max: 7.111 },
  { key: "intellectual", name: "Intellectual Capacity", min: 6.333, max: 6.999 },
  { key: "emotional", name: "Emotional Foundation", min: 7.111, max: 7.999 },
  { key: "spiritual", name: "Spiritual Lineage", min: 5.011, max: 6.011 },
  { key: "soul", name: "Soul Connections", min: 5.111, max: 6.222 },
];

// mulberry32 seeded PRNG — small, fast, deterministic
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFrom(day, month, year, salt) {
  return (day * 8191 + month * 131071 + (year % 1000) * 17 + salt * 92821) >>> 0;
}

/**
 * Compute the full ledger for a given DOB.
 * @param {Date} dob
 * @returns {{
 *   isOddDay: boolean,
 *   dominantParent: 'mother' | 'father',
 *   rows: Array<{key,name,min,max,mother,father,total}>,
 *   motherTotal: number,
 *   fatherTotal: number,
 *   grandTotal: number
 * }}
 */
export function computeLifeFactors(dob) {
  const day = dob.getDate();
  const month = dob.getMonth() + 1;
  const year = dob.getFullYear();
  const isOddDay = day % 2 === 1;

  // 1. Raw value per factor, positioned within its [min,max] band by a
  //    per-factor seeded random draw (deterministic for a given DOB).
  const rawTotals = FACTORS.map((f, i) => {
    const rand = mulberry32(seedFrom(day, month, year, i + 1))();
    return f.min + rand * (f.max - f.min);
  });

  // 2. Normalise so the grand total across all factors is exactly 100,
  //    while preserving each factor's relative proportion.
  const rawSum = rawTotals.reduce((a, b) => a + b, 0);
  const scaledTotals = rawTotals.map((v) => (v / rawSum) * 100);

  // 3. Split each factor's total between Mother and Father. The parent
  //    matching the odd/even day rule takes the majority share, and the
  //    exact split (52%-68%) is itself derived from the DOB per factor,
  //    so no two birth dates produce an identical ledger.
  const rows = FACTORS.map((f, i) => {
    const rand2 = mulberry32(seedFrom(day, month, year, i + 500))();
    const majority = 0.52 + rand2 * 0.16; // 52%..68%
    const total = scaledTotals[i];
    let motherShare, fatherShare;
    if (isOddDay) {
      motherShare = majority;
      fatherShare = 1 - majority;
    } else {
      fatherShare = majority;
      motherShare = 1 - majority;
    }
    const roundedTotal = round3(total);
    const roundedMother = round3(total * motherShare);
    // Derive father from the rounded total/mother so the two always sum
    // exactly to the total, with no floating-point drift.
    const roundedFather = round3(roundedTotal - roundedMother);
    return {
      key: f.key,
      name: f.name,
      min: f.min,
      max: f.max,
      mother: roundedMother,
      father: roundedFather,
      total: roundedTotal,
    };
  });

  const motherTotal = round3(rows.reduce((a, r) => a + r.mother, 0));
  const fatherTotal = round3(rows.reduce((a, r) => a + r.father, 0));
  const grandTotal = round3(motherTotal + fatherTotal);

  return {
    isOddDay,
    dominantParent: motherTotal >= fatherTotal ? "mother" : "father",
    rows,
    motherTotal,
    fatherTotal,
    grandTotal,
  };
}

function round3(n) {
  return Math.round(n * 1000) / 1000;
}

export function formatDOB(dob) {
  const d = String(dob.getDate()).padStart(2, "0");
  const m = String(dob.getMonth() + 1).padStart(2, "0");
  const y = dob.getFullYear();
  return `${d}/${m}/${y}`;
}
