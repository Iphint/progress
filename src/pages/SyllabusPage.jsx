import React, { useState } from "react";
import { useTracker } from "../context/TrackerContext";

export default function SyllabusPage() {
  const { state, setSyllabusLevel, updateSyllabusNote } = useTracker();
  const [examView, setExamView] = useState("SKD");

  const items = state.syllabus.filter(s => s.exam === examView);
  const cats = [...new Set(items.map(s => s.cat))];

  return (
    <section className="view active" data-od-id="view-syllabus">
      <div className="page-head" data-od-id="syllabus-header">
        <div>
          <h1>Kisi-Kisi SKD &amp; SKB</h1>
          <p>Pantau tingkat penguasaan tiap sub-materi resmi CPNS 2026 dan simpan catatan rumus</p>
        </div>
        <div className="page-actions">
          <div className="segmented">
            <button className={`seg-btn ${examView === "SKD" ? "active" : ""}`} onClick={() => setExamView("SKD")}>SKD 2026 (40%)</button>
            <button className={`seg-btn ${examView === "SKB" ? "active" : ""}`} onClick={() => setExamView("SKB")}>SKB Prakom (60%)</button>
          </div>
        </div>
      </div>

      <div data-od-id="syllabus-list">
        {cats.map(cat => {
          const list = items.filter(s => s.cat === cat);
          const pct = Math.round((list.reduce((a, x) => a + x.level, 0) / (list.length * 2)) * 100);
          return (
            <div className="card" style={{ marginBottom: 14 }} key={cat}>
              <div className="card-head" style={{ marginBottom: 10 }}>
                <h2 className="card-title">{cat}</h2>
                <span className={`pill ${pct >= 80 ? "pill-success" : pct >= 40 ? "pill-warning" : "pill-neutral"}`}>{pct}% dikuasai</span>
              </div>
              <div className="progress-track" style={{ marginBottom: 14 }}>
                <div className={`progress-fill ${pct >= 80 ? "success" : ""}`} style={{ width: `${pct}%` }} />
              </div>
              {list.map(s => (
                <div className="mastery-item" key={s.id}>
                  <div style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{s.title}</div>
                    <input
                      type="text"
                      defaultValue={s.note || ""}
                      placeholder="Catatan rumus / poin penting..."
                      onBlur={e => updateSyllabusNote(s.id, e.target.value)}
                      style={{ marginTop: 6, padding: "5px 9px", fontSize: 12 }}
                    />
                  </div>
                  <div className="mastery-seg">
                    {["Belum", "Paham", "Kuasai"].map((lbl, lvl) => (
                      <button
                        key={lvl}
                        className={`m-opt ${s.level === lvl ? `sel-${lvl}` : ""}`}
                        onClick={() => setSyllabusLevel(s.id, lvl)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
