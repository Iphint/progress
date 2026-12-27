import React, { useEffect, useMemo, useState } from "react";
import { useTracker } from "../context/TrackerContext";
import { ROADMAP_CHAPTERS } from "../data/roadmap";

const READINESS_OPTS = [
  { id: "ULANG", label: "Perlu Ulang", cls: "pill-warning" },
  { id: "CUKUP", label: "Cukup Siap", cls: "pill-neutral" },
  { id: "SIAP", label: "Siap Ujian", cls: "pill-success" }
];

export default function RoadmapPage({
  onExecuteSimulator,
  onOpenResearch,
  onOpenModule,
  onOpenFlashcard,
  onGoView
}) {
  const {
    state,
    roadmapProgress,
    toggleRoadmapStep,
    setRoadmapChapterDone,
    saveRoadmapReview,
    setSyllabusLevel,
    addStudyLog,
    exportMarkdown,
    showToast
  } = useTracker();

  const completedMap = roadmapProgress.completed || {};
  const stepsMap = roadmapProgress.steps || {};
  const reviewsMap = roadmapProgress.reviews || {};

  // Active (recommended next) chapter = first chapter not yet marked completed
  const currentChapter = useMemo(
    () => ROADMAP_CHAPTERS.find(ch => !completedMap[ch.id]) || ROADMAP_CHAPTERS[ROADMAP_CHAPTERS.length - 1],
    [completedMap]
  );

  const [phaseFilter, setPhaseFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState(() => currentChapter.id);
  const [reviewNoteDraft, setReviewNoteDraft] = useState("");

  const visibleChapters = useMemo(
    () => ROADMAP_CHAPTERS.filter(ch => phaseFilter === "ALL" || ch.phase === phaseFilter),
    [phaseFilter]
  );

  const selectedChapter = useMemo(
    () => ROADMAP_CHAPTERS.find(ch => ch.id === selectedId) || currentChapter,
    [selectedId, currentChapter]
  );

  const selectedReview = reviewsMap[selectedChapter.id] || {};

  useEffect(() => {
    setReviewNoteDraft(selectedReview.note || "");
  }, [selectedChapter.id, selectedReview.note]);

  // Aggregate stats
  const totalChapters = ROADMAP_CHAPTERS.length;
  const doneChapters = ROADMAP_CHAPTERS.filter(ch => !!completedMap[ch.id]).length;
  const allSteps = useMemo(() => ROADMAP_CHAPTERS.flatMap(ch => ch.steps), []);
  const doneSteps = allSteps.filter(s => !!stepsMap[s.id]).length;
  const overallPct = Math.round((doneSteps / (allSteps.length || 1)) * 100);
  const openErrors = state.errorLogs.filter(e => !e.mastered).length;
  const allFinished = doneChapters === totalChapters;

  // Chapter-specific computed stats
  const chStepsDone = selectedChapter.steps.filter(s => !!stepsMap[s.id]).length;
  const chStepsTotal = selectedChapter.steps.length;
  const chStepsPct = Math.round((chStepsDone / (chStepsTotal || 1)) * 100);
  const isChDone = !!completedMap[selectedChapter.id];
  const chIndex = ROADMAP_CHAPTERS.findIndex(ch => ch.id === selectedChapter.id);
  const prevChapter = chIndex > 0 ? ROADMAP_CHAPTERS[chIndex - 1] : null;
  const nextChapter = chIndex < totalChapters - 1 ? ROADMAP_CHAPTERS[chIndex + 1] : null;

  const linkedSyllabus = useMemo(
    () => state.syllabus.filter(item => selectedChapter.syllabusIds.includes(item.id)),
    [state.syllabus, selectedChapter.syllabusIds]
  );

  const runAction = action => {
    if (!action) return;
    if (action.type === "SIMULATOR") {
      onExecuteSimulator?.(action.presetId);
    } else if (action.type === "RESEARCH") {
      onOpenResearch?.({ subtest: action.subtest || "ALL", mode: action.mode || "EXPLORER" });
    } else if (action.type === "MODULE") {
      onOpenModule?.(action.moduleId);
    } else if (action.type === "FLASHCARD") {
      onOpenFlashcard?.();
    } else if (action.type === "ERRORLOG") {
      onGoView?.("errorlog");
    } else if (action.type === "VIEW") {
      onGoView?.(action.viewId);
    } else if (action.type === "LOG_STUDY") {
      addStudyLog(action.minutes || 30, action.topic || "SKD");
      showToast(`+${action.minutes || 30} menit (${action.topic}) tercatat ke Log Belajar`);
    } else if (action.type === "EXPORT_MD") {
      exportMarkdown();
    }
  };

  const commitReviewNote = (notify = false) => {
    const prev = selectedReview.note || "";
    if (reviewNoteDraft !== prev) {
      saveRoadmapReview(selectedChapter.id, { note: reviewNoteDraft });
      if (notify) showToast("Catatan review chapter tersimpan");
    }
  };

  const handleCompleteAndNext = () => {
    const stepIds = selectedChapter.steps.map(s => s.id);
    setRoadmapChapterDone(selectedChapter.id, true, stepIds);
    if (nextChapter) {
      setSelectedId(nextChapter.id);
      if (phaseFilter !== "ALL" && nextChapter.phase !== phaseFilter) {
        setPhaseFilter("ALL");
      }
      showToast(`${selectedChapter.code} selesai — lanjut ke ${nextChapter.code}`);
    } else {
      showToast("Seluruh Chapter 1 sampai Finish tuntas — siap ujian CAT Kemenkum!");
    }
  };

  const handleReopenChapter = () => {
    setRoadmapChapterDone(selectedChapter.id, false);
    showToast(`${selectedChapter.code} dibuka kembali untuk review`);
  };

  const jumpToCurrent = () => {
    setPhaseFilter("ALL");
    setSelectedId(currentChapter.id);
  };

  return (
    <section className="view active" data-od-id="view-roadmap">
      <div className="page-head" data-od-id="roadmap-header">
        <div>
          <h1>Roadmap Belajar · Chapter 1 → Finish</h1>
          <p>Alur belajar berurutan dari diagnostik baseline hingga hari-H CAT — eksekusi langsung, pantau kisi-kisi, dan review tiap chapter</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-ink btn-sm" onClick={jumpToCurrent}>
            {allFinished ? "Lihat Chapter Finish" : `Fokus ${currentChapter.code}`}
          </button>
        </div>
      </div>

      {/* KPI Ledger */}
      <div className="kpi-ledger" data-od-id="roadmap-ledger">
        <div className="kpi-cell kpi-cell-hero">
          <div className="kpi-label">PROGRES ROADMAP</div>
          <div className="kpi-value">
            {doneChapters}<span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-muted)" }}> / {totalChapters} Chapter</span>
          </div>
          <div className="progress-track" style={{ marginTop: 4 }}>
            <div className={`progress-fill ${allFinished ? "success" : ""}`} style={{ width: `${Math.round((doneChapters / totalChapters) * 100)}%` }} />
          </div>
        </div>

        <div className="kpi-cell">
          <div className="kpi-label">LANGKAH EKSEKUSI</div>
          <div className="kpi-value">{overallPct}%</div>
          <div className="kpi-meta">{doneSteps} dari {allSteps.length} langkah selesai</div>
        </div>

        <div className="kpi-cell">
          <div className="kpi-label">POSISI SAAT INI</div>
          <div className="kpi-value" style={{ color: allFinished ? "var(--success)" : "var(--text-primary)" }}>
            {allFinished ? "FINISH" : currentChapter.code}
          </div>
          <div className="kpi-meta">{allFinished ? "Seluruh chapter tuntas" : currentChapter.phaseLabel}</div>
        </div>

        <div className="kpi-cell">
          <div className="kpi-label">ANTREAN REVIEW</div>
          <div className="kpi-value">{openErrors}</div>
          <div className="kpi-meta">
            <span className={`status-dot ${openErrors === 0 ? "success" : "warning"}`} />
            {openErrors === 0 ? "0 error log terbuka" : "Error log siap flashcard"}
          </div>
        </div>
      </div>

      {/* Phase Filter Bar */}
      <div className="sub-bar" data-od-id="roadmap-filters">
        <div className="phase-pills">
          {[
            { id: "ALL", label: `Semua (${totalChapters})` },
            { id: "FASE0", label: "Fase 0 · Baseline (Ch. 1)" },
            { id: "SKD", label: "SKD · TWK/TIU/TKP (Ch. 2–7)" },
            { id: "SKB", label: "SKB Prakom (Ch. 8–9)" },
            { id: "FINISH", label: "Finish · Hari-H (Ch. 10)" }
          ].map(p => (
            <button
              key={p.id}
              className={`phase-pill ${phaseFilter === p.id ? "active" : ""}`}
              onClick={() => setPhaseFilter(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <span className="card-sub">Klik chapter mana saja di jalur kiri untuk eksekusi &amp; review</span>
      </div>

      {/* Sequential Track (Left) + Execution & Review Desk (Right) */}
      <div className="roadmap-grid" data-od-id="roadmap-workspace">
        {/* Left: Vertical Chapter Spine */}
        <div className="roadmap-spine" data-od-id="roadmap-spine">
          {visibleChapters.map((ch, idx) => {
            const chDone = !!completedMap[ch.id];
            const isCurrent = !allFinished && ch.id === currentChapter.id;
            const isSelected = ch.id === selectedChapter.id;
            const sDone = ch.steps.filter(s => !!stepsMap[s.id]).length;
            const sTotal = ch.steps.length;
            const readiness = READINESS_OPTS.find(r => r.id === reviewsMap[ch.id]?.readiness);
            const isLast = idx === visibleChapters.length - 1;

            return (
              <div className="roadmap-node-wrap" key={ch.id}>
                <div className="roadmap-rail" aria-hidden="true">
                  <div className={`roadmap-circle ${chDone ? "done" : isCurrent ? "current" : isSelected ? "selected" : ""}`}>
                    {ch.number === totalChapters ? "FIN" : String(ch.number).padStart(2, "0")}
                  </div>
                  {!isLast && <div className={`roadmap-line ${chDone ? "done" : ""}`} />}
                </div>

                <button
                  className={`roadmap-step-card ${isSelected ? "selected" : ""} ${chDone ? "done" : ""}`}
                  onClick={() => setSelectedId(ch.id)}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, marginBottom: 4, flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span className="roadmap-code">{ch.code}</span>
                      <span className="card-sub">{ch.phaseLabel}</span>
                    </div>
                    <span className={`pill ${chDone ? "pill-success" : isCurrent ? "pill-ink" : "pill-neutral"}`}>
                      {chDone ? "Selesai" : isCurrent ? "Aktif" : `${sDone}/${sTotal}`}
                    </span>
                  </div>

                  <div className="roadmap-card-title">{ch.title}</div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 7 }}>
                    <div className="progress-track" style={{ flex: 1 }}>
                      <div className={`progress-fill ${chDone ? "success" : ""}`} style={{ width: `${Math.round((sDone / sTotal) * 100)}%` }} />
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>
                      {sDone}/{sTotal}
                    </span>
                    {readiness && <span className={`pill ${readiness.cls}`}>{readiness.label}</span>}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Active Chapter Execution & Review Panel */}
        <div className="card roadmap-desk" data-od-id="roadmap-desk">
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span className="pill pill-ink">{selectedChapter.code} / {totalChapters}</span>
              <span className="pill pill-neutral">{selectedChapter.phaseLabel}</span>
              <span className="card-sub" style={{ fontFamily: "var(--font-mono)" }}>{selectedChapter.duration}</span>
            </div>
            {isChDone ? (
              <span className="pill pill-success">Tuntas · {completedMap[selectedChapter.id]}</span>
            ) : selectedChapter.id === currentChapter.id ? (
              <span className="pill pill-warning">Chapter Prioritas Sekarang</span>
            ) : (
              <span className="pill pill-neutral">Belum Selesai</span>
            )}
          </div>

          <h2 className="card-title" style={{ fontSize: 21, marginBottom: 6 }}>{selectedChapter.title}</h2>
          <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginBottom: 12 }}>{selectedChapter.goal}</p>

          <div className="lesson-callout" style={{ marginTop: 0, marginBottom: 18 }}>
            <span className={`status-dot ${isChDone ? "success" : "warning"}`} />
            <div><b>Standar Tuntas Chapter:</b> {selectedChapter.passCriteria}</div>
          </div>

          {/* 1. Direct Execution Actions */}
          <div className="roadmap-section" data-od-id="roadmap-exec-bar">
            <div className="kpi-label" style={{ marginBottom: 9 }}>1. EKSEKUSI LANGSUNG CHAPTER INI</div>
            <div className="roadmap-actions">
              <button
                className="btn btn-accent btn-sm"
                onClick={() => runAction(selectedChapter.primaryAction)}
              >
                {selectedChapter.primaryAction.label} →
              </button>
              {selectedChapter.secondaryActions.map((act, i) => (
                <button
                  key={i}
                  className={`btn btn-sm ${i === 0 ? "btn-ink" : ""}`}
                  onClick={() => runAction(act)}
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Sequential Steps Checklist */}
          <div className="roadmap-section" data-od-id="roadmap-steps">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div className="kpi-label">2. LANGKAH BERURUTAN ({chStepsDone}/{chStepsTotal})</div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-muted)" }}>{chStepsPct}%</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 10 }}>
              <div className={`progress-fill ${chStepsPct === 100 ? "success" : ""}`} style={{ width: `${chStepsPct}%` }} />
            </div>
            <div>
              {selectedChapter.steps.map((st, idx) => {
                const checked = !!stepsMap[st.id];
                return (
                  <label key={st.id} className={`check-row ${checked ? "done" : ""}`} style={{ marginBottom: 0, fontWeight: 400, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRoadmapStep(st.id)}
                    />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-muted)", minWidth: 18 }}>
                      {idx + 1}.
                    </span>
                    <span className="check-title">{st.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 3. Linked Syllabus Live Mastery */}
          {linkedSyllabus.length > 0 && (
            <div className="roadmap-section" data-od-id="roadmap-syllabus">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div className="kpi-label">3. PENGUASAAN KISI-KISI TERKAIT ({linkedSyllabus.length} TOPIK)</div>
                <button className="btn btn-xs btn-ghost" onClick={() => onGoView?.("syllabus")}>Lihat semua kisi-kisi ↗</button>
              </div>
              <div>
                {linkedSyllabus.map(item => (
                  <div className="mastery-item" key={item.id} style={{ padding: "8px 0" }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{item.title}</div>
                      {item.note && <div className="card-sub">{item.note}</div>}
                    </div>
                    <div className="mastery-seg">
                      {["Belum", "Paham", "Kuasai"].map((lbl, lv) => (
                        <button
                          key={lbl}
                          className={`m-opt ${item.level === lv ? `sel-${lv}` : ""}`}
                          onClick={() => setSyllabusLevel(item.id, lv)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Review & Chapter Completion Panel */}
          <div className="roadmap-section" style={{ borderBottom: "none", paddingBottom: 0 }} data-od-id="roadmap-review">
            <div className="kpi-label" style={{ marginBottom: 9 }}>
              {linkedSyllabus.length > 0 ? "4." : "3."} REVIEW &amp; EVALUASI CHAPTER
            </div>

            <div className="roadmap-actions" style={{ marginBottom: 14 }}>
              {selectedChapter.reviewActions.map((act, i) => (
                <button key={i} className="btn btn-sm" onClick={() => runAction(act)}>
                  {act.label}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-secondary)" }}>Hasil Self-Review Chapter:</span>
              <div className="segmented">
                {READINESS_OPTS.map(opt => (
                  <button
                    key={opt.id}
                    className={`seg-btn ${selectedReview.readiness === opt.id ? "active" : ""}`}
                    onClick={() => {
                      saveRoadmapReview(selectedChapter.id, { readiness: opt.id });
                      showToast(`Status review ${selectedChapter.code}: ${opt.label}`);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                <label style={{ marginBottom: 0 }}>Catatan Review / Poin Evaluasi Chapter</label>
                <button
                  className="btn btn-xs"
                  disabled={reviewNoteDraft === (selectedReview.note || "")}
                  onClick={() => commitReviewNote(true)}
                >
                  {reviewNoteDraft === (selectedReview.note || "") ? "Tersimpan" : "Simpan catatan"}
                </button>
              </div>
              <textarea
                rows="2"
                value={reviewNoteDraft}
                onChange={e => setReviewNoteDraft(e.target.value)}
                onBlur={() => commitReviewNote(false)}
                placeholder="Catat skor drill, topik yang masih sering salah, atau evaluasi waktu pengerjaan di chapter ini..."
              />
            </div>

            {/* Chapter Navigation & Complete Footer */}
            <div className="cat-foot">
              <button
                className="btn btn-sm"
                disabled={!prevChapter}
                onClick={() => prevChapter && setSelectedId(prevChapter.id)}
              >
                ← {prevChapter ? prevChapter.code : "Awal"}
              </button>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {isChDone ? (
                  <>
                    <button className="btn btn-sm" onClick={handleReopenChapter}>Buka ulang chapter</button>
                    {nextChapter && (
                      <button className="btn btn-sm btn-ink" onClick={() => setSelectedId(nextChapter.id)}>
                        Lanjut {nextChapter.code} →
                      </button>
                    )}
                  </>
                ) : (
                  <button className="btn btn-sm btn-success" onClick={handleCompleteAndNext}>
                    {nextChapter ? `Tandai Selesai & Lanjut ${nextChapter.code} →` : "Tandai FINISH Roadmap!"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
