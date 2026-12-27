import React from "react";
import { REFERENCES } from "../data/defaults";
import { useTracker } from "../context/TrackerContext";

export default function ReferencesPage() {
  const { resetAll } = useTracker();

  return (
    <section className="view active" data-od-id="view-references">
      <div className="page-head" data-od-id="references-header">
        <div>
          <h1>Referensi &amp; Strategi CAT</h1>
          <p>Alokasi waktu 100 menit SKD, platform tryout terpercaya, channel YouTube, dan 4 regulasi SKB</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }} data-od-id="references-cat-timing">
        <div className="card-head">
          <div>
            <h2 className="card-title">Alokasi Waktu CAT SKD (110 Soal · 100 Menit)</h2>
            <div className="card-sub">Urutan optimal agar fokus penuh pada soal panjang &amp; tidak kehabisan waktu</div>
          </div>
        </div>
        <div className="timing-grid">
          {REFERENCES.catStrategy.map(s => (
            <div className="timing-cell" key={s.time}>
              <div className="kpi-label">{s.time}</div>
              <div style={{ fontWeight: 700, fontSize: 14, margin: "4px 0" }}>{s.title}</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{s.tip}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 16 }} data-od-id="references-links">
        {REFERENCES.groups.map(g => (
          <div className="card" key={g.title}>
            <div className="card-head"><h2 className="card-title">{g.title}</h2></div>
            {g.links.map(l => (
              <a className="ref-link" key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>
                    {l.name}{" "}
                    {l.badge && (
                      <span className={`pill ${l.badgeCls === "pill-accent" ? "pill-ink" : l.badgeCls}`}>{l.badge}</span>
                    )}
                  </div>
                  <div className="card-sub">{l.desc}</div>
                </div>
                <span style={{ color: "var(--text-muted)" }}>↗</span>
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }} data-od-id="references-reset">
        <div>
          <div style={{ fontWeight: 650 }}>Reset Data Aplikasi</div>
          <div className="card-sub">Kosongkan seluruh progres ke kondisi awal (unduh Backup JSON di sidebar terlebih dahulu).</div>
        </div>
        <button className="btn btn-sm btn-danger-soft" onClick={resetAll}>Reset semua data</button>
      </div>
    </section>
  );
}
