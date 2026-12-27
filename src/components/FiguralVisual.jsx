import React, { useId } from "react";

function Shape({ type, cx, cy, r, styleType, hatchId }) {
  const ink = "var(--text-primary)";
  const fill = styleType === "solid" ? ink : styleType === "hatch" ? `url(#${hatchId})` : "none";
  if (type === "tri") {
    const pts = `${cx},${cy - r} ${cx - r},${cy + r * 0.85} ${cx + r},${cy + r * 0.85}`;
    return <polygon points={pts} fill={fill} stroke={ink} strokeWidth="2" />;
  }
  if (type === "cir") {
    return <circle cx={cx} cy={cy} r={r * 0.9} fill={fill} stroke={ink} strokeWidth="2" />;
  }
  if (type === "sq") {
    return <rect x={cx - r * 0.85} y={cy - r * 0.85} width={r * 1.7} height={r * 1.7} fill={fill} stroke={ink} strokeWidth="2" />;
  }
  return null;
}

export default function FiguralVisual({ visualKey }) {
  const uid = useId().replace(/:/g, "");
  if (!visualKey) return null;

  const ink = "var(--text-primary)";
  const muted = "var(--text-muted)";
  const border = "var(--border-strong)";
  const surf = "var(--bg-surface)";
  const sub = "var(--bg-subtle)";
  const hatchId = `hatch_${uid}`;

  if (visualKey === "matrix_shape_fill") {
    const shapes = ["tri", "cir", "sq"];
    const fills = ["hollow", "hatch", "solid"];
    return (
      <div className="cat-visual">
        <svg viewBox="0 0 234 234" width="216" height="216">
          <defs>
            <pattern id={hatchId} width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke={ink} strokeWidth="2" />
            </pattern>
          </defs>
          {[0, 1, 2].map(r =>
            [0, 1, 2].map(c => {
              const x = 10 + c * 74, y = 10 + r * 74;
              return (
                <g key={`${r}_${c}`}>
                  <rect x={x} y={y} width="66" height="66" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
                  {r === 2 && c === 2 ? (
                    <text x={x + 33} y={y + 42} textAnchor="middle" fontFamily="var(--font-display)" fontSize="26" fontWeight="700" fill={muted}>?</text>
                  ) : (
                    <Shape type={shapes[r]} cx={x + 33} cy={y + 33} r={18} styleType={fills[c]} hatchId={hatchId} />
                  )}
                </g>
              );
            })
          )}
        </svg>
      </div>
    );
  }

  if (visualKey === "serial_arrow_cw") {
    const rots = [0, 90, 180, 270];
    return (
      <div className="cat-visual">
        <svg viewBox="0 0 380 88" width="350" height="82">
          {[0, 1, 2, 3, 4].map(i => {
            const x = 8 + i * 74;
            return (
              <g key={i}>
                <rect x={x} y="12" width="64" height="64" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
                {i < 4 ? (
                  <g transform={`translate(${x + 32},44) rotate(${rots[i]})`}>
                    <line x1="0" y1="16" x2="0" y2="-14" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
                    <polyline points="-9,-5 0,-16 9,-5" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ) : (
                  <text x={x + 32} y="53" textAnchor="middle" fontFamily="var(--font-display)" fontSize="24" fontWeight="700" fill={muted}>?</text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visualKey === "matrix_dots_sum") {
    const counts = [[1, 2, 3], [2, 3, 5], [3, 4, null]];
    const dotPos = {
      1: [[0, 0]],
      2: [[-10, 0], [10, 0]],
      3: [[-12, 8], [0, -10], [12, 8]],
      4: [[-11, -11], [11, -11], [-11, 11], [11, 11]],
      5: [[-12, -12], [12, -12], [0, 0], [-12, 12], [12, 12]]
    };
    return (
      <div className="cat-visual">
        <svg viewBox="0 0 234 234" width="216" height="216">
          {[0, 1, 2].map(r =>
            [0, 1, 2].map(c => {
              const x = 10 + c * 74, y = 10 + r * 74;
              const n = counts[r][c];
              return (
                <g key={`${r}_${c}`}>
                  <rect x={x} y={y} width="66" height="66" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
                  {n === null ? (
                    <text x={x + 33} y={y + 42} textAnchor="middle" fontFamily="var(--font-display)" fontSize="26" fontWeight="700" fill={muted}>?</text>
                  ) : (
                    dotPos[n].map(([dx, dy], idx) => <circle key={idx} cx={x + 33 + dx} cy={y + 33 + dy} r="4.8" fill={ink} />)
                  )}
                </g>
              );
            })
          )}
        </svg>
      </div>
    );
  }

  if (visualKey === "analogy_scale_fill") {
    return (
      <div className="cat-visual">
        <svg viewBox="0 0 360 92" width="340" height="86">
          <rect x="8" y="10" width="70" height="70" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
          <Shape type="tri" cx={43} cy={46} r={22} styleType="hollow" hatchId={hatchId} />
          <text x="92" y="51" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="106" y="10" width="70" height="70" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
          <Shape type="tri" cx={141} cy={46} r={11} styleType="solid" hatchId={hatchId} />
          <text x="191" y="51" textAnchor="middle" fontSize="16" fontWeight="700" fill={muted}>::</text>
          <rect x="206" y="10" width="70" height="70" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
          <Shape type="cir" cx={241} cy={45} r={22} styleType="hollow" hatchId={hatchId} />
          <text x="290" y="51" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="304" y="10" width="48" height="70" rx="4" fill={sub} stroke={border} strokeWidth="1.3" />
          <text x="328" y="53" textAnchor="middle" fontFamily="var(--font-display)" fontSize="24" fontWeight="700" fill={muted}>?</text>
        </svg>
      </div>
    );
  }

  if (visualKey === "matrix_latin_square") {
    const grid = [["tri", "cir", "sq"], ["cir", "sq", "tri"], ["sq", "tri", null]];
    return (
      <div className="cat-visual">
        <svg viewBox="0 0 234 234" width="216" height="216">
          {[0, 1, 2].map(r =>
            [0, 1, 2].map(c => {
              const x = 10 + c * 74, y = 10 + r * 74;
              return (
                <g key={`${r}_${c}`}>
                  <rect x={x} y={y} width="66" height="66" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
                  {!grid[r][c] ? (
                    <text x={x + 33} y={y + 42} textAnchor="middle" fontFamily="var(--font-display)" fontSize="26" fontWeight="700" fill={muted}>?</text>
                  ) : (
                    <Shape type={grid[r][c]} cx={x + 33} cy={y + 33} r={17} styleType="hollow" hatchId={hatchId} />
                  )}
                </g>
              );
            })
          )}
        </svg>
      </div>
    );
  }

  if (visualKey === "serial_polygon") {
    const polyPts = (sides, cx, cy, r) =>
      Array.from({ length: sides }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(" ");
    return (
      <div className="cat-visual">
        <svg viewBox="0 0 310 88" width="296" height="82">
          <rect x="8" y="10" width="66" height="66" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
          <polygon points={polyPts(3, 41, 45, 20)} fill="none" stroke={ink} strokeWidth="2" />
          <rect x="84" y="10" width="66" height="66" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
          <polygon points={polyPts(4, 117, 43, 21)} fill="none" stroke={ink} strokeWidth="2" />
          <rect x="160" y="10" width="66" height="66" rx="4" fill={surf} stroke={border} strokeWidth="1.3" />
          <polygon points={polyPts(5, 193, 44, 20)} fill="none" stroke={ink} strokeWidth="2" />
          <rect x="236" y="10" width="66" height="66" rx="4" fill={sub} stroke={border} strokeWidth="1.3" />
          <text x="269" y="52" textAnchor="middle" fontFamily="var(--font-display)" fontSize="24" fontWeight="700" fill={muted}>?</text>
        </svg>
      </div>
    );
  }

  return null;
}
