import React, { useEffect, useState } from "react";
import { useTracker, daysUntil, calcStreak } from "../context/TrackerContext";
import { MILESTONES } from "../data/defaults";
import ScoreChart from "../components/ScoreChart";

export default function DashboardPage({ onGoTryout, onGoView }) {
  const { state, addStudyLog, deleteStudyLog, saveReflection, showToast } = useTracker();

  const [timerTotal, setTimerTotal] = useState(30 * 60);
  const [timerRemain, setTimerRemain] = useState(30 * 60);
  const [running, setRunning] = useState(false);
  const [manualMin, setManualMin] = useState("");
  const [manualTopic, setManualTopic] = useState("TWK");
  const [reflectionText, setReflectionText] = useState(state.reflection || "");

  useEffect(() => {
    setReflectionText(state.reflection || "");
  }, [state.reflection]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTimerRemain(prev => {
        if (prev <= 1) {
          setRunning(false);
          showToast("Waktu sesi selesai — klik Catat sesi untuk menyimpan.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, showToast]);

  const setPreset = mins => {
    setRunning(false);
    setTimerTotal(mins * 60);
    setTimerRemain(mins * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setTimerRemain(timerTotal);
  };

  const logTimerSession = () => {
    const elapsed = timerTotal - timerRemain;
    const mins = Math.max(1, Math.round((elapsed > 30 ? elapsed : timerTotal) / 60));
    addStudyLog(mins, manualTopic);
    resetTimer();
    showToast(`Sesi ${mins} menit (${manualTopic}) tersimpan`);
  };

  const handleManualLog = () => {
    const mins = parseInt(manualMin, 10);
    if (!mins || mins < 1) {
      showToast("Isi durasi menit yang valid");
      return;
    }
    addStudyLog(mins, manualTopic);
    setManualMin("");
    showToast(`Tercatat ${mins} menit (${manualTopic})`);
  };

  // KPI metrics
  const doneCl = state.checklist.filter(c => c.done).length;
  const totalCl = state.checklist.length || 1;
  const clPct = Math.round((doneCl / totalCl) * 100);
  const sylPts = state.syllabus.reduce((a, s) => a + s.level, 0);
  const sylPct = Math.round((sylPts / ((state.syllabus.length || 1) * 2)) * 100);
  const lastSkd = state.skdTryouts.length ? state.skdTryouts[state.skdTryouts.length - 1] : null;
  const bestSkd = state.skdTryouts.length ? Math.max(...state.skdTryouts.map(t => t.total)) : null;
  const totalMin = state.studyLogs.reduce((a, l) => a + (Number(l.minutes) || 0), 0);
  const streak = calcStreak(state);
  const openErr = state.errorLogs.filter(e => !e.mastered);

  // Auto-review items
  const reviewItems = [];
  if (!state.skdTryouts.length) {
    reviewItems.push({
      dot: "warning",
      title: "Langkah #1: Ambil skor baseline di Simulasi CAT",
      body: "Kerjakan TO #1 Diagnostik (Mini CAT 32 menit atau Full CAT 100 menit) agar peta kekuatan awal TWK, TIU, dan TKP langsung terlihat."
    });
  } else {
    const prev = state.skdTryouts.length > 1 ? state.skdTryouts[state.skdTryouts.length - 2] : null;
    const delta = prev ? lastSkd.total - prev.total : 0;
    if (!lastSkd.passPG) {
      const fails = [];
      if (lastSkd.twk < 65) fails.push(`TWK (${lastSkd.twk} < 65)`);
      if (lastSkd.tiu < 80) fails.push(`TIU (${lastSkd.tiu} < 80)`);
      if (lastSkd.tkp < 166) fails.push(`TKP (${lastSkd.tkp} < 166)`);
      reviewItems.push({
        dot: "danger",
        title: "Prioritas utama: loloskan Passing Grade",
        body: `Subtes di bawah PG pada TO terakhir: ${fails.join(", ")}. Fokuskan sesi drilling & Riset Soal ke subtes ini.`
      });
    } else if (lastSkd.total >= 445) {
      reviewItems.push({
        dot: "success",
        title: `Zona kompetitif Top 240 tercapai (${lastSkd.total}/550)`,
        body: `Performa sudah kuat${prev ? ` (${delta >= 0 ? "+" : ""}${delta} dari TO sebelumnya)` : ""}. Jaga konsistensi & mulai cicil SKB Prakom.`
      });
    } else {
      reviewItems.push({
        dot: "warning",
        title: `Lulus PG · kurang ${445 - lastSkd.total} poin ke target aman (445)`,
        body: `TO terakhir: Total ${lastSkd.total} (TWK ${lastSkd.twk}, TIU ${lastSkd.tiu}, TKP ${lastSkd.tkp})${prev ? `, tren ${delta >= 0 ? "+" : ""}${delta} poin` : ""}.`
      });
    }

    const gaps = [
      { name: "TIU", val: lastSkd.tiu, target: 150, tip: "Latih kecepatan silogisme, kecukupan data & penalaran matriks (selesai ≤ 30 menit)." },
      { name: "TKP", val: lastSkd.tkp, target: 195, tip: "Baca pertanyaan terakhir dulu & pilih opsi paling prosedural, solutif, serta pro-pelayanan." },
      { name: "TWK", val: lastSkd.twk, target: 100, tip: "Perkuat penalaran kasus Integritas, Bela Negara, Nasionalisme, UUD 1945 & EYD V." }
    ].sort((a, b) => (b.target - b.val) - (a.target - a.val));

    if (gaps[0].target - gaps[0].val > 0) {
      reviewItems.push({
        dot: "",
        title: `Potensi kenaikan tercepat: ${gaps[0].name} (+${gaps[0].target - gaps[0].val} poin ke target)`,
        body: gaps[0].tip
      });
    }
  }

  if (openErr.length) {
    const byC = {};
    openErr.forEach(e => { byC[e.cause] = (byC[e.cause] || 0) + 1; });
    const top = Object.entries(byC).sort((a, b) => b[1] - a[1])[0];
    reviewItems.push({
      dot: "warning",
      title: `${openErr.length} catatan Error Log menunggu review`,
      body: `Penyebab tersering: ${top[0]} (${top[1]} kasus). Jalankan Uji ulang kesalahan selama 10 menit malam ini.`
    });
  }

  const unstartedSkd = state.syllabus.filter(s => s.exam === "SKD" && s.level === 0).length;
  if (unstartedSkd) {
    reviewItems.push({
      dot: "",
      title: `${unstartedSkd} sub-topik kisi-kisi SKD belum dimulai`,
      body: "Manfaatkan Fase 0 (libur akhir tahun) & tab Riset Soal untuk menaikkan semua topik SKD minimal ke status Paham."
    });
  }

  const mm = String(Math.floor(timerRemain / 60)).padStart(2, "0");
  const ss = String(timerRemain % 60).padStart(2, "0");
  const recentLogs = state.studyLogs.slice(-5).reverse();

  return (
    <section className="view active" data-od-id="view-dashboard">
      <div className="page-head" data-od-id="dashboard-header">
        <div>
          <h1>Dashboard &amp; Review</h1>
          <p>Muhammad Arifin · Pranata Komputer Ahli Pertama · Kemenkum Kanwil (80 kuota → Top 240)</p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => onGoView("roadmap")}>Lanjut Roadmap</button>
          <button className="btn" onClick={() => onGoView("simulator")}>Mulai Simulasi CAT</button>
          <button className="btn btn-accent" onClick={onGoTryout}>Catat hasil tryout</button>
        </div>
      </div>

      {/* Milestone Ribbon */}
      <div className="milestone-ribbon" data-od-id="dashboard-milestones">
        {MILESTONES.map(m => {
          const d = daysUntil(m.date);
          const lbl = d > 0 ? `H-${d}` : d === 0 ? "Hari Ini" : `H+${Math.abs(d)}`;
          return (
            <div className="milestone-cell" key={m.date}>
              <div>
                <div className="milestone-label">{m.label}</div>
                <div className="milestone-sub">{m.sub}</div>
              </div>
              <div className={`milestone-days ${d <= 10 && d >= 0 ? "urgent" : ""}`}>{lbl}</div>
            </div>
          );
        })}
      </div>

      {/* Unified Ledger KPI Band */}
      <div className="kpi-ledger" data-od-id="dashboard-kpi-ledger">
        <div className="kpi-cell kpi-cell-hero">
          <div className="kpi-label">SKOR SKD TERAKHIR</div>
          <div className="kpi-value" style={{ color: lastSkd && lastSkd.total >= 445 ? "var(--success)" : "var(--text-primary)" }}>
            {lastSkd ? lastSkd.total : "—"}
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}> / 550</span>
          </div>
          <div className="kpi-meta">
            {lastSkd ? (
              lastSkd.passPG ? (
                <span className={`pill ${lastSkd.total >= 445 ? "pill-success" : "pill-ink"}`}>
                  {lastSkd.total >= 445 ? "Target tercapai" : "Lulus PG"}
                </span>
              ) : (
                <span className="pill pill-danger">Belum PG</span>
              )
            ) : (
              <span className="pill pill-neutral">Belum ada TO</span>
            )}
            <span>{bestSkd ? <>Tertinggi: <b>{bestSkd}</b></> : "Target aman: 445+"}</span>
          </div>
        </div>

        <div className="kpi-cell">
          <div className="kpi-label">CHECKLIST BELAJAR</div>
          <div className="kpi-value">{clPct}%</div>
          <div className="progress-track" style={{ margin: "6px 0 7px" }}>
            <div className={`progress-fill ${clPct === 100 ? "success" : ""}`} style={{ width: `${clPct}%` }} />
          </div>
          <div className="kpi-meta">{doneCl} dari {totalCl} tugas</div>
        </div>

        <div className="kpi-cell">
          <div className="kpi-label">KISI-KISI SKD &amp; SKB</div>
          <div className="kpi-value">{sylPct}%</div>
          <div className="progress-track" style={{ margin: "6px 0 7px" }}>
            <div className={`progress-fill ${sylPct >= 80 ? "success" : ""}`} style={{ width: `${sylPct}%` }} />
          </div>
          <div className="kpi-meta">{state.syllabus.filter(s => s.level === 2).length}/{state.syllabus.length} topik dikuasai</div>
        </div>

        <div className="kpi-cell">
          <div className="kpi-label">KONSISTENSI HARIAN</div>
          <div className="kpi-value">{streak} hari</div>
          <div className="kpi-meta">
            <span><b>{(totalMin / 60).toFixed(1)} jam</b> ({state.studyLogs.length} sesi)</span> · <span>{openErr.length} error</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-main">
        <div className="grid">
          <div className="card" data-od-id="dashboard-score-chart">
            <div className="card-head">
              <div>
                <h2 className="card-title">Tren Skor Tryout SKD</h2>
                <div className="card-sub">Batas Passing Grade (311) dan target aman Top 240 (445)</div>
              </div>
            </div>
            <ScoreChart data={state.skdTryouts} />
            <div className="chart-legend">
              <span><span className="legend-dot legend-total" />Total SKD</span>
              <span><span className="legend-dot legend-tkp" />TKP (PG 166)</span>
              <span><span className="legend-dot legend-tiu" />TIU (PG 80)</span>
              <span><span className="legend-dot legend-twk" />TWK (PG 65)</span>
            </div>
          </div>

          <div className="card" data-od-id="dashboard-auto-review">
            <div className="card-head">
              <div>
                <h2 className="card-title">Auto-Review &amp; Fokus Berikutnya</h2>
                <div className="card-sub">Dirangkum otomatis dari skor tryout, error log, dan kisi-kisi</div>
              </div>
            </div>
            {reviewItems.map((it, idx) => (
              <div className="review-row" key={idx}>
                <span className={`status-dot ${it.dot}`} />
                <div>
                  <div className="review-title">{it.title}</div>
                  <div className="review-body">{it.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid">
          <div className="card" data-od-id="dashboard-focus-timer">
            <div className="card-head">
              <div>
                <h2 className="card-title">Timer Sesi Fokus</h2>
                <div className="card-sub">Dirancang untuk sela mengajar SPINS &amp; simulasi CAT</div>
              </div>
            </div>
            <div className="preset-row">
              {[15, 30, 45, 100, 90].map(m => (
                <button key={m} className="btn btn-xs" onClick={() => setPreset(m)}>
                  {m === 100 ? "100m SKD" : m === 90 ? "90m SKB" : `${m}m`}
                </button>
              ))}
            </div>
            <div className="timer-face">{mm}:{ss}</div>
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 14 }}>
              <button className="btn btn-ink btn-sm" onClick={() => setRunning(r => !r)}>
                {running ? "Jeda sesi" : "Mulai sesi fokus"}
              </button>
              <button className="btn btn-sm" onClick={resetTimer}>Reset</button>
              <button className="btn btn-sm" onClick={logTimerSession}>Catat sesi</button>
            </div>
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
                <div style={{ width: 78 }}>
                  <label>Menit</label>
                  <input type="number" value={manualMin} onChange={e => setManualMin(e.target.value)} placeholder="45" min="5" max="360" />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Topik</label>
                  <select value={manualTopic} onChange={e => setManualTopic(e.target.value)}>
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                    <option value="Tryout SKD">Tryout SKD</option>
                    <option value="SKB Prakom">SKB Prakom</option>
                  </select>
                </div>
                <button className="btn btn-sm btn-ink" onClick={handleManualLog}>Log</button>
              </div>
            </div>
          </div>

          <div className="card" data-od-id="dashboard-reflection">
            <div className="card-head">
              <div>
                <h2 className="card-title">Refleksi &amp; Log Terakhir</h2>
                <div className="card-sub">Catatan evaluasi pekanan di sela jadwal mengajar</div>
              </div>
            </div>
            <textarea
              rows="3"
              value={reflectionText}
              onChange={e => setReflectionText(e.target.value)}
              placeholder="Tulis evaluasi pekan ini: apa yang lancar dan sub-materi mana yang perlu diperbaiki..."
            />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8, marginBottom: 12 }}>
              <button className="btn btn-sm btn-ink" onClick={() => saveReflection(reflectionText)}>Simpan refleksi</button>
            </div>
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10 }}>
              <div className="kpi-label" style={{ marginBottom: 6 }}>5 SESI TERAKHIR</div>
              {!recentLogs.length ? (
                <div className="empty-state" style={{ padding: 14 }}>Belum ada sesi belajar tercatat.</div>
              ) : (
                recentLogs.map((l, idx) => {
                  const realIdx = state.studyLogs.length - 1 - idx;
                  return (
                    <div key={realIdx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid var(--border)", fontSize: 12.5 }}>
                      <div>
                        <span className="pill pill-neutral">{l.topic}</span>
                        <span style={{ marginLeft: 6, fontWeight: 600, fontFamily: "var(--font-mono)" }}>{l.minutes}m</span>
                        <span className="card-sub" style={{ marginLeft: 6, fontFamily: "var(--font-mono)" }}>{l.date}</span>
                      </div>
                      <button className="btn btn-xs btn-ghost" onClick={() => deleteStudyLog(realIdx)} title="Hapus">×</button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
