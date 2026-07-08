import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Charts({ rows, motherTotal, fatherTotal, dark }) {
  const barData = rows.map((r) => ({
    name: shortName(r.name),
    Mother: r.mother,
    Father: r.father,
  }));

  const pieData = [
    { name: "Mother", value: motherTotal },
    { name: "Father", value: fatherTotal },
  ];

  const gridColor = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
  const textColor = dark ? "#ede8dc" : "#262138";
  const tooltipBg = dark ? "#1e2036" : "#fffbf2";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8">
      <div>
        <ChartLabel>Mother vs Father — by factor</ChartLabel>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={barData} margin={{ top: 8, right: 8, left: -12, bottom: 8 }}>
            <CartesianGrid stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: textColor, fontSize: 11, fontFamily: "IBM Plex Mono" }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fill: textColor, fontSize: 11, fontFamily: "IBM Plex Mono" }} />
            <Tooltip
              contentStyle={{ background: tooltipBg, border: "none", borderRadius: 8, fontFamily: "IBM Plex Mono", fontSize: 12 }}
              labelStyle={{ color: textColor }}
            />
            <Bar dataKey="Mother" fill="var(--mother)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Father" fill="var(--father)" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <ChartLabel>Grand Total Split</ChartLabel>
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={2}
              stroke="none"
            >
              <Cell fill="var(--mother)" />
              <Cell fill="var(--father)" />
            </Pie>
            <Tooltip
              contentStyle={{ background: tooltipBg, border: "none", borderRadius: 8, fontFamily: "IBM Plex Mono", fontSize: 12 }}
            />
            <Legend
              formatter={(v) => <span style={{ color: textColor, fontFamily: "IBM Plex Mono", fontSize: 12 }}>{v}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ChartLabel({ children }) {
  return (
    <p className="font-mono-ledger text-xs uppercase tracking-[0.14em] opacity-60 mb-2">
      {children}
    </p>
  );
}

function shortName(name) {
  const map = {
    "Genetic Inheritance": "Genetic",
    "Constitutional Vitality": "Constitution",
    "Mental Patterns": "Mental",
    "Intellectual Capacity": "Intellect",
    "Emotional Foundation": "Emotional",
    "Spiritual Lineage": "Spiritual",
    "Soul Connections": "Soul",
  };
  return map[name] || name;
}
