import React, { useEffect, useMemo, useState } from "react";
import { useTracker } from "../context/TrackerContext";
import { STUDY_MODULES } from "../data/studyModules";

const LETTERS = ["A", "B", "C", "D"];
const PDF_EBOOK_HREF = "./Modul_Belajar_Lengkap_CPNS_2026_Prakom_Kemenkum.pdf";

export default function ModulesPage({
  initialModuleId,
  onExecuteSimulator,
  onOpenResearch
}) {
  const {
    moduleProgress,
    setModuleDone,
    saveModuleQuiz,
    saveModuleNote,
    addStudyLog,
    showToast
  } = useTracker();

  const completedMap = moduleProgress?.completed || {};
  const quizScoresMap = moduleProgress?.quizScores || {};
  const notesMap = moduleProgress?.notes || {};

  const [subFilter, setSubFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(initialModuleId || STUDY_MODULES[0].id);
  const [recallMode, setRecallMode] = useState(false);
  const [revealedCells, setRevealedCells] = useState({});
  const [caseOpen, setCaseOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [noteDraft, setNoteDraft] = useState("");

  useEffect(() => {
    if (initialModuleId) {
      setSubFilter("ALL");
      setSearch("");
      setSelectedId(initialModuleId);
    }
  }, [initialModuleId]);

  const filteredModules = useMemo(() => {
    const kw = search.trim().toLowerCase();
    return STUDY_MODULES.filter(m => {
      if (subFilter !== "ALL" && m.subtest !== subFilter) return false;
      if (!kw) return true;
      const hay = [
        m.code, m.title, m.regBasis, m.summary,
        ...m.sections.map(s => `${s.heading} ${s.intro || ""} ${(s.bullets || []).join(" ")} ${(s.table?.rows || []).flat().join(" ")}`)
      ].join(" ").toLowerCase();
      return hay.includes(kw);
    });
  }, [subFilter, search]);

  const activeMod = useMemo(
    () => filteredModules.find(m => m.id === selectedId) || filteredModules[0] || STUDY_MODULES[0],
    [filteredModules, selectedId]
  );

  // Reset per-module interactive state when switching module
  useEffect(() => {
    setCaseOpen(false);
    setRevealedCells({});
    setQuizAnswers({});
    setNoteDraft(notesMap[activeMod.id] || "");
  }, [activeMod.id]);

  useEffect(() => {
    setNoteDraft(notesMap[activeMod.id] || "");
  }, [notesMap, activeMod.id]);

  const doneCount = STUDY_MODULES.filter(m => !!completedMap[m.id]).length;
  const totalCount = STUDY_MODULES.length;
  const isDone = !!completedMap[activeMod.id];
  const savedQuiz = quizScoresMap[activeMod.id];
  const modIdx = STUDY_MODULES.findIndex(m => m.id === activeMod.id);
  const prevMod = modIdx > 0 ? STUDY_MODULES[modIdx - 1] : null;
  const nextMod = modIdx < totalCount - 1 ? STUDY_MODULES[modIdx + 1] : null;

  const answeredCount = Object.keys(quizAnswers).length;
  const currentQuizRight = activeMod.miniQuiz.reduce(
    (acc, q, idx) => acc + (quizAnswers[idx] === q.ans ? 1 : 0),
    0
  );

  const handleSelectQuizOption = (qIdx, optIdx) => {
    const nextAns = { ...quizAnswers, [qIdx]: optIdx };
    setQuizAnswers(nextAns);
    if (Object.keys(nextAns).length === activeMod.miniQuiz.length) {
      const right = activeMod.miniQuiz.reduce((a, q, i) => a + (nextAns[i] === q.ans ? 1 : 0), 0);
      saveModuleQuiz(activeMod.id, right, activeMod.miniQuiz.length);
      showToast(`Cek pemahaman ${activeMod.code}: ${right}/${activeMod.miniQuiz.length} benar`);
    }
  };

  const toggleRevealCell = key => {
    setRevealedCells(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const commitNote = (notify = false) => {
    const prev = notesMap[activeMod.id] || "";
    if (noteDraft !== prev) {
      saveModuleNote(activeMod.id, noteDraft);
      if (notify) showToast("Catatan modul tersimpan");
    }
  };

  const handleCompleteAndNext = () => {
    setModuleDone(activeMod.id, true);
    addStudyLog(activeMod.estMinutes || 20, activeMod.subtest === "SKB" ? "SKB Prakom" : activeMod.subtest);
    if (nextMod) {
      setSelectedId(nextMod.id);
      if (subFilter !== "ALL" && nextMod.subtest !== subFilter) setSubFilter("ALL");
      showToast(`${activeMod.code} selesai (+${activeMod.estMinutes} mnt dicatat) — lanjut ${nextMod.code}`);
    } else {
      showToast("Seluruh 10 Modul Belajar CPNS 2026 tuntas!");
    }
  };

  const handlePrintCurrentModule = () => {
    showToast("Membuka pratinjau cetak / Save as PDF untuk modul ini...");
    setTimeout(() => window.print(), 120);
  };

  return (
    <section className="view active" data-od-id="view-modules">
      {/* Header (hidden when printing) */}
      <div className="page-head no-print" data-od-id="modules-header">
        <div>
          <h1>Modul Pembelajaran Live &amp; PDF</h1>
          <p>10 modul terstruktur berbasis regulasi resmi CPNS 2026 (SKD KepmenPAN-RB 674/2026 &amp; SKB Prakom Kemenkum) + mode uji hafalan &amp; kuis live</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-ink btn-sm" onClick={handlePrintCurrentModule}>
            Cetak / PDF Modul Ini
          </button>
          <a
            className="btn btn-accent btn-sm"
            href={PDF_EBOOK_HREF}
            download="Modul_Belajar_Lengkap_CPNS_2026_Prakom_Kemenkum.pdf"
          >
            Unduh E-Book PDF (10 Modul)
          </a>
        </div>
      </div>

      {/* Progress & Filter Bar (hidden when printing) */}
      <div className="card no-print" style={{ marginBottom: 16, padding: "14px 16px" }} data-od-id="modules-toolbar">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", flex: 1 }}>
            <div style={{ flex: "1 1 200px", maxWidth: 320 }}>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cari materi: SPBE, EYD V, CIDR, BerAKHLAK, UU PDP..."
              />
            </div>
            <div className="segmented">
              {["ALL", "TWK", "TIU", "TKP", "SKB"].map(s => (
                <button
                  key={s}
                  className={`seg-btn ${subFilter === s ? "active" : ""}`}
                  onClick={() => setSubFilter(s)}
                >
                  {s === "ALL" ? `Semua (${totalCount})` : s}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-secondary)" }}>
              Tuntas: <b>{doneCount}/{totalCount}</b>
            </span>
            <button
              className={`btn btn-sm ${recallMode ? "btn-ink" : ""}`}
              onClick={() => { setRecallMode(r => !r); setRevealedCells({}); }}
              title="Sembunyikan kolom penjelasan tabel untuk latihan hafalan aktif"
            >
              {recallMode ? "Mode Uji Hafalan: AKTIF" : "Mode Uji Hafalan"}
            </button>
          </div>
        </div>
      </div>

      {/* Master-Detail Study Workspace */}
      <div className="module-grid" data-od-id="modules-workspace">
        {/* Left: Module Index (hidden on print) */}
        <aside className="no-print" data-od-id="modules-list">
          <div className="kpi-label" style={{ marginBottom: 8 }}>
            DAFTAR MODUL ({filteredModules.length}/{totalCount})
          </div>
          <div className="research-list">
            {!filteredModules.length ? (
              <div className="empty-state" style={{ margin: 14 }}>Tidak ada modul yang cocok dengan kata kunci tersebut.</div>
            ) : filteredModules.map(m => {
              const sel = activeMod.id === m.id;
              const done = !!completedMap[m.id];
              const qz = quizScoresMap[m.id];
              return (
                <button
                  key={m.id}
                  className={`research-list-item ${sel ? "active" : ""}`}
                  onClick={() => setSelectedId(m.id)}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, marginBottom: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span className="roadmap-code">{m.code}</span>
                      <span className="pill pill-neutral">{m.subtest}</span>
                    </div>
                    {done ? (
                      <span className="pill pill-success">Selesai</span>
                    ) : qz ? (
                      <span className="pill pill-neutral">Kuis {qz.right}/{qz.total}</span>
                    ) : (
                      <span className="card-sub" style={{ fontFamily: "var(--font-mono)" }}>{m.estMinutes}m</span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.38 }}>
                    {m.title}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Printable Live Learning Reader */}
        <article className="card module-reader" data-od-id="modules-reader">
          {/* Print-only top masthead */}
          <div className="print-only-header">
            CPNS 2026 Study Desk · Modul Pembelajaran Resmi · Muhammad Arifin (Pranata Komputer Ahli Pertama — Kemenkum Kanwil)
          </div>

          {/* Module Meta Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span className="pill pill-ink">{activeMod.code}</span>
              <span className="pill pill-neutral">{activeMod.category}</span>
              <span className="card-sub" style={{ fontFamily: "var(--font-mono)" }}>±{activeMod.estMinutes} menit baca &amp; kuis</span>
            </div>
            <div className="no-print" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button
                className={`btn btn-xs ${isDone ? "btn-success" : ""}`}
                onClick={() => {
                  setModuleDone(activeMod.id, !isDone);
                  showToast(!isDone ? `${activeMod.code} ditandai selesai` : `${activeMod.code} dibuka kembali`);
                }}
              >
                {isDone ? "Modul Selesai" : "Tandai Selesai"}
              </button>
            </div>
          </div>

          <h2 className="card-title" style={{ fontSize: 22, marginBottom: 6 }}>{activeMod.title}</h2>
          <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: 10 }}>
            Dasar Resmi: {activeMod.regBasis}
          </div>
          <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginBottom: 16, paddingBottom: 14, borderBottom: "1px solid var(--border)" }}>
            {activeMod.summary}
          </p>

          {recallMode && (
            <div className="lesson-callout no-print" style={{ marginTop: 0, marginBottom: 16 }}>
              <span className="status-dot warning" />
              <div><b>Mode Uji Hafalan Aktif:</b> Kolom penjelasan pada tabel disamarkan. Uji ingatanmu dulu, lalu <b>klik sel yang buram</b> untuk membuka jawabannya.</div>
            </div>
          )}

          {/* Sections */}
          {activeMod.sections.map((sec, sIdx) => (
            <div className="module-section" key={sIdx}>
              <h3 className="module-sec-heading">{sec.heading}</h3>
              {sec.intro && <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginBottom: 10 }}>{sec.intro}</p>}

              {sec.table && (
                <div className="table-wrap" style={{ marginBottom: 10 }}>
                  <table className="module-table">
                    <thead>
                      <tr>
                        {sec.table.headers.map((h, hi) => <th key={hi}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => {
                            const key = `${sIdx}_${ri}_${ci}`;
                            const maskable = recallMode && ci > 0;
                            const isRevealed = !!revealedCells[key];
                            return (
                              <td
                                key={ci}
                                className={ci === 0 ? "module-td-key" : maskable && !isRevealed ? "recall-blur" : ""}
                                onClick={maskable ? () => toggleRevealCell(key) : undefined}
                                title={maskable ? (isRevealed ? "Klik untuk sembunyikan lagi" : "Klik untuk membuka jawaban") : undefined}
                              >
                                {cell}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.bullets && (
                <ul className="module-bullets">
                  {sec.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                </ul>
              )}

              {sec.trap && (
                <div className="lesson-callout" style={{ marginTop: 8 }}>
                  <span className="status-dot danger" />
                  <div>{sec.trap}</div>
                </div>
              )}
            </div>
          ))}

          {/* Worked Example (Live Case Study) */}
          {activeMod.workedExample && (
            <div className="module-section" data-od-id="module-worked-example">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div className="kpi-label">STUDI KASUS LIVE (UJI APLIKASI KONSEP)</div>
                <button className="btn btn-xs no-print" onClick={() => setCaseOpen(o => !o)}>
                  {caseOpen ? "Sembunyikan Pembahasan" : "Lihat Pembahasan Kasus"}
                </button>
              </div>
              <div className="module-case-box">
                <div style={{ fontSize: 13.5, whiteSpace: "pre-line", color: "var(--text-primary)" }}>
                  {activeMod.workedExample.prompt}
                </div>
                <div className={`module-case-ans ${caseOpen ? "open" : ""}`}>
                  <div className="lesson-callout" style={{ marginTop: 10 }}>
                    <span className="status-dot success" />
                    <div>
                      <div><b>Jawaban Tepat:</b> {activeMod.workedExample.answer}</div>
                      <div style={{ marginTop: 3, color: "var(--text-secondary)" }}><b>Analisis:</b> {activeMod.workedExample.analysis}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live Quick-Check Mini Quiz */}
          <div className="module-section" data-od-id="module-live-quiz">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
              <div>
                <div className="kpi-label">CEK PEMAHAMAN LIVE ({activeMod.miniQuiz.length} SOAL CEPAT)</div>
                <div className="card-sub no-print">
                  {answeredCount === activeMod.miniQuiz.length
                    ? `Skor sesi ini: ${currentQuizRight}/${activeMod.miniQuiz.length} benar`
                    : savedQuiz
                      ? `Skor terakhir tersimpan: ${savedQuiz.right}/${savedQuiz.total} (${savedQuiz.date})`
                      : "Pilih jawaban untuk umpan balik instan"}
                </div>
              </div>
              {answeredCount > 0 && (
                <button className="btn btn-xs no-print" onClick={() => setQuizAnswers({})}>Ulangi kuis</button>
              )}
            </div>

            {activeMod.miniQuiz.map((item, qIdx) => {
              const picked = quizAnswers[qIdx];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === item.ans;
              return (
                <div className="module-quiz-card" key={qIdx}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 8 }}>
                    {qIdx + 1}. {item.q}
                  </div>
                  <div className="module-quiz-opts">
                    {item.opts.map((opt, oIdx) => {
                      let cls = "module-quiz-opt";
                      if (isAnswered) {
                        if (oIdx === item.ans) cls += " correct";
                        else if (oIdx === picked) cls += " wrong";
                      }
                      return (
                        <button
                          key={oIdx}
                          className={cls}
                          onClick={() => handleSelectQuizOption(qIdx, oIdx)}
                        >
                          <span className="cat-opt-key" style={{ width: 21, height: 21, fontSize: 11 }}>{LETTERS[oIdx]}</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="lesson-callout" style={{ marginTop: 8 }}>
                      <span className={`status-dot ${isCorrect ? "success" : "danger"}`} />
                      <div>
                        <b>{isCorrect ? "Tepat!" : `Belum tepat (Kunci ${LETTERS[item.ans]}):`}</b> {item.exp}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Personal Module Notes */}
          <div className="module-section" data-od-id="module-notes">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
              <label style={{ marginBottom: 0 }}>Catatan Pribadi / Rumus Hafalan Modul Ini</label>
              <button
                className="btn btn-xs no-print"
                disabled={noteDraft === (notesMap[activeMod.id] || "")}
                onClick={() => commitNote(true)}
              >
                {noteDraft === (notesMap[activeMod.id] || "") ? "Tersimpan" : "Simpan catatan"}
              </button>
            </div>
            <textarea
              className="no-print"
              rows="2"
              value={noteDraft}
              onChange={e => setNoteDraft(e.target.value)}
              onBlur={() => commitNote(false)}
              placeholder="Tulis rangkuman versimu sendiri untuk modul ini (ikut tercetak saat Cetak / PDF Modul Ini)..."
            />
            {noteDraft && (
              <div className="print-only-note">
                <b>Catatan Pribadi:</b> {noteDraft}
              </div>
            )}
          </div>

          {/* Official Sources & Direct Execution Loop */}
          <div className="module-section no-print" style={{ borderBottom: "none", paddingBottom: 0 }} data-od-id="module-actions">
            <div className="kpi-label" style={{ marginBottom: 8 }}>EKSEKUSI LANJUTAN &amp; SUMBER RESMI</div>
            <div className="roadmap-actions" style={{ marginBottom: 14 }}>
              <button className="btn btn-sm btn-ink" onClick={() => onExecuteSimulator?.(activeMod.actionLinks.simulatorPresetId)}>
                Latihan CAT {activeMod.subtest} →
              </button>
              <button className="btn btn-sm" onClick={() => onOpenResearch?.({ subtest: activeMod.actionLinks.researchSubtest, mode: "EXPLORER" })}>
                Bedah Soal {activeMod.subtest}
              </button>
              <button className="btn btn-sm" onClick={() => {
                addStudyLog(activeMod.estMinutes || 20, activeMod.subtest === "SKB" ? "SKB Prakom" : activeMod.subtest);
                showToast(`+${activeMod.estMinutes} menit (${activeMod.subtest}) dicatat ke Log Belajar`);
              }}>
                Catat +{activeMod.estMinutes}m Belajar
              </button>
            </div>

            {activeMod.sources?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                {activeMod.sources.map((src, i) => (
                  <a key={i} className="ref-link" href={src.url} target="_blank" rel="noopener noreferrer">
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>{src.label}</span>
                    <span style={{ color: "var(--text-muted)" }}>↗</span>
                  </a>
                ))}
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="cat-foot">
              <button className="btn btn-sm" disabled={!prevMod} onClick={() => prevMod && setSelectedId(prevMod.id)}>
                ← {prevMod ? prevMod.code : "Awal"}
              </button>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {!isDone ? (
                  <button className="btn btn-sm btn-success" onClick={handleCompleteAndNext}>
                    {nextMod ? `Tandai Selesai & Lanjut ${nextMod.code} →` : "Tandai Semua Modul Tuntas!"}
                  </button>
                ) : nextMod ? (
                  <button className="btn btn-sm btn-ink" onClick={() => setSelectedId(nextMod.id)}>
                    Lanjut {nextMod.code} →
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
