import React from "react";

export default function ScoreChart({ data }) {
  if (!data || !data.length) {
    return (
      <div className="empty-state">
        Belum ada data tryout SKD. Jalankan <b>Simulasi CAT</b> atau klik <b>Catat hasil tryout</b> di kanan atas untuk melihat grafik tren skor.
      </div>
    );
  }

  const W = Math.max(520, data.length * 72 + 74);
  const H = 225;
  const padL = 46, padR = 20, padT = 18, padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xPos = i => (data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW);
  const yPos = v => padT + plotH - (Math.min(550, Math.max(0, v)) / 550) * plotH;
  const pathOf = arr => arr.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(" ");

  const gridVals = [0, 150, 311, 445, 550];
  const series = [
    { k: "total", c: "var(--chart-total)", w: 2.6 },
    { k: "tkp", c: "var(--chart-tkp)", w: 1.7 },
    { k: "tiu", c: "var(--chart-tiu)", w: 1.7 },
    { k: "twk", c: "var(--chart-twk)", w: 1.7 }
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", maxHeight: 245 }}>
      {gridVals.map(v => {
        const y = yPos(v);
        const isT = v === 445;
        const isP = v === 311;
        const stroke = isT ? "var(--success)" : isP ? "var(--warning)" : "var(--border)";
        const lbl = isT ? "445" : isP ? "311 PG" : String(v);
        return (
          <g key={v}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke={stroke}
              strokeWidth={isT || isP ? 1.25 : 1}
              strokeDasharray={isT || isP ? "4,4" : undefined}
              opacity={isT || isP ? 0.85 : 0.7}
            />
            <text
              x={padL - 7}
              y={y + 3.5}
              textAnchor="end"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill={isT ? "var(--success)" : isP ? "var(--warning)" : "var(--text-muted)"}
              fontWeight={isT || isP ? 700 : 500}
            >
              {lbl}
            </text>
          </g>
        );
      })}

      {series.map(s => {
        const vals = data.map(d => d[s.k]);
        return (
          <g key={s.k}>
            <path d={pathOf(vals)} fill="none" stroke={s.c} strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" />
            {vals.map((v, i) => (
              <g key={i}>
                <circle cx={xPos(i)} cy={yPos(v)} r={s.k === "total" ? 4 : 2.8} fill={s.c} stroke="var(--bg-surface)" strokeWidth="1.5">
                  <title>{`TO #${i + 1} (${data[i].date}): ${s.k.toUpperCase()} = ${v}`}</title>
                </circle>
                {s.k === "total" && (
                  <text x={xPos(i)} y={yPos(v) - 8} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill={s.c}>
                    {v}
                  </text>
                )}
              </g>
            ))}
          </g>
        );
      })}

      {data.map((_, i) => (
        <text key={i} x={xPos(i)} y={H - 10} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {`TO #${i + 1}`}
        </text>
      ))}
    </svg>
  );
}
