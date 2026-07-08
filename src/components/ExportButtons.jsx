import { jsPDF } from "jspdf";

export default function ExportButtons({ dobLabel, result, dark }) {
  function exportCSV() {
    const header = ["Factor", "Min", "Max", "Mother", "Father", "Total"];
    const lines = [header.join(",")];
    result.rows.forEach((r) => {
      lines.push([r.name, r.min, r.max, r.mother, r.father, r.total].join(","));
    });
    lines.push("");
    lines.push(`Mother Total,,,${result.motherTotal},,`);
    lines.push(`Father Total,,,,${result.fatherTotal},`);
    lines.push(`Grand Total,,,,,${result.grandTotal}`);

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    downloadBlob(blob, `legacy-ledger-${dobLabel.replace(/\//g, "-")}.csv`);
  }

  function exportPDF() {
    const doc = new jsPDF();
    doc.setFont("times", "bold");
    doc.setFontSize(18);
    doc.text("Parental Legacy & Life Factors Ledger", 14, 18);
    doc.setFontSize(11);
    doc.setFont("times", "normal");
    doc.text(`Date of Birth: ${dobLabel}`, 14, 27);
    doc.text(`Dominant Parent: ${result.dominantParent === "mother" ? "Mother" : "Father"}`, 14, 33);

    let y = 45;
    doc.setFont("courier", "bold");
    doc.setFontSize(10);
    doc.text("Factor", 14, y);
    doc.text("Mother", 100, y);
    doc.text("Father", 130, y);
    doc.text("Total", 160, y);
    y += 4;
    doc.setDrawColor(180);
    doc.line(14, y, 196, y);
    y += 6;

    doc.setFont("courier", "normal");
    result.rows.forEach((r) => {
      doc.text(r.name, 14, y);
      doc.text(r.mother.toFixed(3), 100, y);
      doc.text(r.father.toFixed(3), 130, y);
      doc.text(r.total.toFixed(3), 160, y);
      y += 8;
    });

    y += 2;
    doc.line(14, y, 196, y);
    y += 8;
    doc.setFont("courier", "bold");
    doc.text(`Mother Total: ${result.motherTotal.toFixed(3)}`, 14, y);
    y += 7;
    doc.text(`Father Total: ${result.fatherTotal.toFixed(3)}`, 14, y);
    y += 7;
    doc.text(`Grand Total: ${result.grandTotal.toFixed(3)}`, 14, y);

    doc.save(`legacy-ledger-${dobLabel.replace(/\//g, "-")}.pdf`);
  }

  const btn = `font-mono-ledger text-xs uppercase tracking-[0.12em] px-4 py-2 rounded-md border transition-colors ${
    dark ? "border-white/20 hover:bg-white/10" : "border-black/20 hover:bg-black/5"
  }`;

  return (
    <div className="flex gap-3">
      <button className={btn} onClick={exportCSV}>
        Export CSV
      </button>
      <button className={btn} onClick={exportPDF}>
        Export PDF
      </button>
    </div>
  );
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
