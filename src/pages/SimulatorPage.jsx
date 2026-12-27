import React, { useEffect, useRef, useState } from "react";
import { useTracker, todayISO } from "../context/TrackerContext";
import FiguralVisual from "../components/FiguralVisual";

const SESSION_KEY = "cpns2026_active_cat_session_v1";
const LETTERS = ["A", "B", "C", "D", "E"];

const PRESETS = [
  {
    id: "full_skd",
    name: "Full CAT SKD 2026",
    badge: "Standar BKN",
    desc: "Simulasi penuh 30 TWK + 35 TIU (termasuk Penalaran Induktif, Kecukupan Data & Matriks SVG) + 45 TKP skala 1–5.",
    counts: { TWK: 30, TIU: 35, TKP: 45 },
    minutes: 100,
    pg: { TWK: 65, TIU: 80, TKP: 166 },
    kind: "SKD",
    trackerEligible: true
  },
  {
    id: "mini_skd",
    name: "Mini CAT SKD · Sela SPINS",
    badge: "32 Menit",
    desc: "Proporsi identik SKD asli (10 TWK + 11 TIU + 14 TKP) dalam 32 menit. Ideal untuk latihan harian di sela jadwal mengajar.",
    counts: { TWK: 10, TIU: 11, TKP: 14 },
    minutes: 32,
    pg: { TWK: 20, TIU: 25, TKP: 52 },
    kind: "SKD",
    trackerEligible: false
  },
  {
    id: "full_skb",
    name: "Simulasi SKB Prakom Kemenkum",
    badge: "100% CAT · 60%",
    desc: "50 soal CAT Pranata Komputer Ahli Pertama (PermenPAN-RB 32/2020, SPBE, SDI, UU PDP, COBIT, ITIL, TOGAF, SQL, Subnetting).",
    counts: { SKB: 50 },
    minutes: 45,
    pg: null,
    kind: "SKB",
    trackerEligible: true
  },
  {
    id: "drill_twk",
    name: "Drill Cepat TWK HOTS",
    badge: "15 Menit",
    desc: "15 soal acak penalaran Nasionalisme, Integritas, Bela Negara, Pilar Negara, dan EYD Edisi V.",
    counts: { TWK: 15 },
    minutes: 15,
    pg: { TWK: 35 },
    kind: "DRILL",
    trackerEligible: false
  },
  {
    id: "drill_tiu",
    name: "Drill Cepat TIU 2026",
    badge: "15 Menit",
    desc: "15 soal acak Silogisme, Penalaran Induktif, Kecukupan Data, Kuantitatif, Deret, dan Figural Matriks.",
    counts: { TIU: 15 },
    minutes: 15,
    pg: { TIU: 40 },
    kind: "DRILL",
    trackerEligible: false
  },
  {
    id: "drill_tkp",
    name: "Drill Cepat TKP Skala 1–5",
    badge: "15 Menit",
    desc: "15 soal acak 6 aspek TKP (Pelayanan Publik, Jejaring, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme).",
    counts: { TKP: 15 },
    minutes: 15,
    pg: { TKP: 55 },
    kind: "DRILL",
    trackerEligible: false
  }
];

function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fmtClock(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}

function loadSavedSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function SimulatorPage({ onExamActiveChange, onOpenResearch, launchRequest, onConsumeLaunch }) {
  const { allQuestions, addStudyLog, addSkdTryout, addSkbTryout, addErrorLog, importCustomBank, showToast } = useTracker();
  const [session, setSession] = useState(null);
  const [savedNotice, setSavedNotice] = useState(loadSavedSession);
  const [result, setResult] = useState(null);
  const [shuffleMode, setShuffleMode] = useState(true);
  const [reviewFilter, setReviewFilter] = useState("WRONG");
  const bankFileRef = useRef(null);
  const lastLaunchTsRef = useRef(0);

  useEffect(() => {
    onExamActiveChange?.(!!session);
    return () => onExamActiveChange?.(false);
  }, [session, onExamActiveChange]);

  useEffect(() => {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }, [session]);

  // Countdown tick (pure state update for StrictMode safety)
  useEffect(() => {
    if (!session) return;
    const id = setInterval(() => {
      setSession(prev => (prev && prev.remainSec > 0 ? { ...prev, remainSec: prev.remainSec - 1 } : prev));
    }, 1000);
    return () => clearInterval(id);
  }, [Boolean(session)]);

  // Auto-grade once when countdown reaches 0
  const autoGradedRef = useRef(false);
  useEffect(() => {
    if (!session) {
      autoGradedRef.current = false;
      return;
    }
    if (session.remainSec <= 0 && !autoGradedRef.current) {
      autoGradedRef.current = true;
      gradeSession(session, true);
    }
  }, [session?.remainSec]);

  // Keyboard shortcuts during exam (A-E, Left/Right, R)
  useEffect(() => {
    if (!session) return;
    const onKey = e => {
      const tag = e.target?.tagName?.toLowerCase() || "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      const k = e.key.toLowerCase();
      const map = { a: 0, b: 1, c: 2, d: 3, e: 4 };
      if (k in map) {
        e.preventDefault();
        setSession(s => (s ? { ...s, answers: { ...s.answers, [s.currentIdx]: map[k] } } : s));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSession(s => (s && s.currentIdx < s.questions.length - 1 ? { ...s, currentIdx: s.currentIdx + 1 } : s));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSession(s => (s && s.currentIdx > 0 ? { ...s, currentIdx: s.currentIdx - 1 } : s));
      } else if (k === "r") {
        e.preventDefault();
        setSession(s => {
          if (!s) return s;
          const nextFlags = { ...s.flags };
          if (nextFlags[s.currentIdx]) delete nextFlags[s.currentIdx];
          else nextFlags[s.currentIdx] = true;
          return { ...s, flags: nextFlags };
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [Boolean(session)]);

  const startPreset = preset => {
    const questions = [];
    Object.entries(preset.counts).forEach(([sub, count]) => {
      const pool = allQuestions[sub] || [];
      const picked = (shuffleMode ? shuffleArr(pool) : pool.slice()).slice(0, count);
      picked.forEach(q => questions.push(q));
    });
    if (!questions.length) {
      showToast("Bank soal belum tersedia");
      return;
    }
    const next = {
      presetId: preset.id,
      name: preset.name,
      kind: preset.kind,
      trackerEligible: preset.trackerEligible,
      pg: preset.pg,
      totalSec: preset.minutes * 60,
      remainSec: preset.minutes * 60,
      currentIdx: 0,
      questions,
      answers: {},
      flags: {}
    };
    setResult(null);
    setSavedNotice(null);
    setSession(next);
  };

  // Direct execution trigger from Roadmap
  useEffect(() => {
    if (!launchRequest?.presetId || launchRequest.ts === lastLaunchTsRef.current) return;
    lastLaunchTsRef.current = launchRequest.ts;
    const preset = PRESETS.find(p => p.id === launchRequest.presetId);
    if (preset && !session) {
      startPreset(preset);
    }
    onConsumeLaunch?.();
  }, [launchRequest]);

  const discardSession = () => {
    if (!confirm("Batalkan sesi simulasi yang sedang berjalan?")) return;
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setSavedNotice(null);
  };

  const gradeSession = (snap, force) => {
    const answered = Object.keys(snap.answers).length;
    const total = snap.questions.length;
    if (!force && answered < total) {
      if (!confirm(`Masih ada ${total - answered} soal belum dijawab. Yakin selesai & hitung skor sekarang?`)) return;
    }

    const scores = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    const maxScores = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    const counts = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    const correctCounts = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    const topicStats = {};

    const items = snap.questions.map((q, idx) => {
      const chosen = snap.answers[idx];
      const sub = q.subtest;
      counts[sub]++;
      maxScores[sub] += 5;
      const pts = sub === "TKP" ? (chosen !== undefined ? q.weights[chosen] || 0 : 0) : chosen === q.ans ? 5 : 0;
      const isBest = sub === "TKP" ? pts === 5 : chosen === q.ans;

      scores[sub] += pts;
      if (isBest) correctCounts[sub]++;

      if (!topicStats[q.topic]) topicStats[q.topic] = { subtest: sub, right: 0, total: 0, pts: 0, maxPts: 0 };
      topicStats[q.topic].total++;
      topicStats[q.topic].pts += pts;
      topicStats[q.topic].maxPts += 5;
      if (isBest) topicStats[q.topic].right++;

      return { q, idx, chosen, pts, isBest };
    });

    const elapsedSec = Math.max(1, snap.totalSec - snap.remainSec);
    const remainMin = Math.round(snap.remainSec / 60);
    const totalScore = scores.TWK + scores.TIU + scores.TKP + scores.SKB;
    const totalMax = maxScores.TWK + maxScores.TIU + maxScores.TKP + maxScores.SKB;

    let passPG = true;
    const pgDetail = [];
    if (snap.pg) {
      Object.entries(snap.pg).forEach(([sub, minVal]) => {
        const ok = scores[sub] >= minVal;
        if (!ok) passPG = false;
        pgDetail.push({ sub, score: scores[sub], min: minVal, max: maxScores[sub], ok });
      });
    }

    const studyMins = Math.max(1, Math.round(elapsedSec / 60));
    const logTopic = snap.kind === "SKB" ? "SKB Prakom" : snap.kind === "SKD" ? "Tryout SKD" : Object.keys(counts).find(k => counts[k] > 0) || "Tryout SKD";
    addStudyLog(studyMins, logTopic);

    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setSavedNotice(null);
    setReviewFilter("WRONG");
    setResult({
      name: snap.name,
      kind: snap.kind,
      trackerEligible: snap.trackerEligible,
      date: todayISO(),
      elapsedSec,
      remainMin,
      scores,
      counts,
      correctCounts,
      totalScore,
      totalMax,
      passPG,
      pgDetail,
      topicStats,
      items,
      savedToTracker: false,
      loggedErrors: {}
    });
    showToast(`Simulasi selesai · Durasi ${studyMins} menit otomatis dicatat ke Log Belajar`);
  };

  const handleSaveToTracker = () => {
    if (!result || result.savedToTracker) return;
    const weakest = Object.entries(result.topicStats)
      .sort((a, b) => a[1].pts / a[1].maxPts - b[1].pts / b[1].maxPts)
      .slice(0, 2)
      .map(([t]) => t)
      .join(", ");

    if (result.kind === "SKD") {
      const { TWK, TIU, TKP } = result.scores;
      const total = TWK + TIU + TKP;
      addSkdTryout({
        date: result.date,
        platform: `Simulasi Internal (${result.name})`,
        twk: TWK, tiu: TIU, tkp: TKP, total,
        left: result.remainMin,
        passPG: TWK >= 65 && TIU >= 80 && TKP >= 166,
        note: weakest ? `Fokus ulang: ${weakest}` : ""
      });
    } else if (result.kind === "SKB") {
      const scaledCorrect = Math.round((result.correctCounts.SKB / result.counts.SKB) * 100);
      addSkbTryout({
        date: result.date,
        platform: `Simulasi Internal (${result.counts.SKB} soal → skala 100)`,
        correct: scaledCorrect,
        score: scaledCorrect * 5,
        left: result.remainMin,
        note: weakest ? `Fokus ulang: ${weakest}` : ""
      });
    }
    setResult(prev => ({ ...prev, savedToTracker: true }));
    showToast("Skor disimpan ke Tryout Tracker & grafik Dashboard!");
  };

  const handlePushError = item => {
    if (!result || result.loggedErrors[item.idx]) return;
    const shortQ = item.q.q.replace(/\s+/g, " ").slice(0, 140) + (item.q.q.length > 140 ? "…" : "");
    addErrorLog({
      subtest: item.q.subtest,
      topic: item.q.topic,
      cause: "Kurang Konsep",
      question: shortQ,
      lesson: item.q.exp
    });
    setResult(prev => ({ ...prev, loggedErrors: { ...prev.loggedErrors, [item.idx]: true } }));
    showToast("Masuk ke Error Log — siap dilatih di Flashcard!");
  };

  const downloadTemplate = () => {
    const sample = {
      TWK: [{ id: "custom_twk_1", subtest: "TWK", topic: "Integritas", source: "Catatan Pribadi", q: "Contoh soal TWK...", opts: ["A", "B", "C", "D", "E"], ans: 1, exp: "Pembahasan singkat..." }],
      TIU: [],
      TKP: [{ id: "custom_tkp_1", subtest: "TKP", topic: "Pelayanan Publik", source: "Catatan Pribadi", q: "Contoh soal TKP...", opts: ["A", "B", "C", "D", "E"], weights: [5, 4, 3, 2, 1], exp: "Pembahasan singkat..." }],
      SKB: []
    };
    const blob = new Blob([JSON.stringify(sample, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "template_bank_soal_cpns.json";
    a.click();
    showToast("Template JSON bank soal diunduh");
  };

  // ---- ACTIVE EXAM VIEW ----
  if (session) {
    const q = session.questions[session.currentIdx];
    const idx = session.currentIdx;
    const total = session.questions.length;
    const answered = Object.keys(session.answers).length;
    const chosen = session.answers[idx];
    const isFlagged = !!session.flags[idx];

    return (
      <section className="view active" data-od-id="view-simulator-exam">
        <div className="cat-topbar" data-od-id="cat-exam-bar">
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{session.name}</div>
            <div className="card-sub">Terjawab <b>{answered}/{total}</b> · Pintasan: A–E pilih, ←/→ pindah, R ragu</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div className={`cat-clock ${session.remainSec <= 300 ? "warn" : ""}`}>{fmtClock(session.remainSec)}</div>
            <button className="btn btn-sm btn-accent" onClick={() => gradeSession(session, false)}>Selesai &amp; nilai</button>
            <button className="btn btn-xs btn-ghost" onClick={discardSession}>Batal</button>
          </div>
        </div>

        <div className="cat-grid">
          <div className="card" data-od-id="cat-question-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <span className="pill pill-ink">Soal {idx + 1} / {total}</span>
                <span className="pill pill-neutral">{q.subtest}</span>
                <span className="card-sub">{q.topic}</span>
              </div>
              {isFlagged && <span className="pill pill-warning">Ditandai ragu-ragu</span>}
            </div>

            <FiguralVisual visualKey={q.visual} />

            <div className="cat-q-text" style={{ whiteSpace: "pre-line" }}>{q.q}</div>

            <div className="cat-opts">
              {q.opts.map((opt, oi) => (
                <button
                  key={oi}
                  className={`cat-opt ${chosen === oi ? "selected" : ""}`}
                  onClick={() => setSession(s => ({ ...s, answers: { ...s.answers, [idx]: oi } }))}
                >
                  <span className="cat-opt-key">{LETTERS[oi]}</span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>

            <div className="cat-foot">
              <button className="btn btn-sm" disabled={idx === 0} onClick={() => setSession(s => ({ ...s, currentIdx: s.currentIdx - 1 }))}>
                ← Sebelumnya
              </button>
              <button
                className={`btn btn-sm ${isFlagged ? "pill-warning" : ""}`}
                onClick={() => setSession(s => {
                  const nf = { ...s.flags };
                  if (nf[idx]) delete nf[idx];
                  else nf[idx] = true;
                  return { ...s, flags: nf };
                })}
              >
                {isFlagged ? "Hapus ragu (R)" : "Ragu-ragu (R)"}
              </button>
              {idx < total - 1 ? (
                <button className="btn btn-sm btn-ink" onClick={() => setSession(s => ({ ...s, currentIdx: s.currentIdx + 1 }))}>
                  Simpan &amp; lanjut →
                </button>
              ) : (
                <button className="btn btn-sm btn-ink" onClick={() => gradeSession(session, false)}>
                  Selesai &amp; lihat skor
                </button>
              )}
            </div>
          </div>

          <div className="card" data-od-id="cat-nav-map">
            <div className="card-head" style={{ marginBottom: 10 }}>
              <div>
                <h2 className="card-title">Navigasi Soal</h2>
                <div className="card-sub">Klik nomor untuk lompat cepat</div>
              </div>
            </div>
            <div className="cat-num-grid">
              {session.questions.map((_, i) => {
                let cls = "cat-num";
                if (i === idx) cls += " current";
                else if (session.flags[i]) cls += " flagged";
                else if (session.answers[i] !== undefined) cls += " answered";
                return (
                  <button key={i} className={cls} onClick={() => setSession(s => ({ ...s, currentIdx: i }))}>
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div className="cat-map-legend">
              <span><i className="cat-dot answered" />Dijawab</span>
              <span><i className="cat-dot flagged" />Ragu</span>
              <span><i className="cat-dot empty" />Kosong</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ---- RESULT & PEMBAHASAN VIEW ----
  if (result) {
    const wrongCount = result.items.filter(it => !it.isBest).length;
    const filtered = result.items.filter(it =>
      reviewFilter === "ALL" ? true : reviewFilter === "WRONG" ? !it.isBest : it.isBest
    );

    return (
      <section className="view active" data-od-id="view-simulator-result">
        <div className="page-head">
          <div>
            <h1>Hasil: {result.name}</h1>
            <p>Selesai {result.date} · Durasi {Math.round(result.elapsedSec / 60)} menit (sisa {result.remainMin} menit)</p>
          </div>
          <div className="page-actions">
            {result.trackerEligible && (
              <button
                className={`btn btn-sm ${result.savedToTracker ? "btn-success" : "btn-accent"}`}
                disabled={result.savedToTracker}
                onClick={handleSaveToTracker}
              >
                {result.savedToTracker ? "Tersimpan di Tryout Tracker" : "Simpan ke Tryout Tracker"}
              </button>
            )}
            <button className="btn btn-sm btn-ink" onClick={() => setResult(null)}>Kembali ke daftar paket</button>
          </div>
        </div>

        <div className="kpi-ledger" style={{ gridTemplateColumns: `minmax(0, 1.3fr) repeat(${result.pgDetail.length || 3}, minmax(0, 1fr))` }}>
          <div className="kpi-cell kpi-cell-hero">
            <div className="kpi-label">SKOR TOTAL</div>
            <div className="kpi-value" style={{ color: result.passPG ? "var(--success)" : "var(--danger)" }}>
              {result.totalScore}<span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-muted)" }}> / {result.totalMax}</span>
            </div>
            <div className="kpi-meta">
              {result.pgDetail.length ? (
                <span className={`pill ${result.passPG ? "pill-success" : "pill-danger"}`}>
                  {result.passPG ? "Lulus Passing Grade" : "Belum Passing Grade"}
                </span>
              ) : (
                <span className="pill pill-ink">Simulasi SKB CAT</span>
              )}
            </div>
          </div>

          {result.pgDetail.length ? result.pgDetail.map(d => (
            <div className="kpi-cell" key={d.sub}>
              <div className="kpi-label">{d.sub} · PG {d.min}</div>
              <div className="kpi-value" style={{ color: d.ok ? "var(--success)" : "var(--danger)" }}>
                {d.score}<span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--text-muted)" }}> / {d.max}</span>
              </div>
              <div className="kpi-meta"><span className={`pill ${d.ok ? "pill-success" : "pill-danger"}`}>{d.ok ? "Lulus PG" : "Belum PG"}</span></div>
            </div>
          )) : (
            <>
              <div className="kpi-cell">
                <div className="kpi-label">BENAR / TOTAL</div>
                <div className="kpi-value">{result.correctCounts.SKB}/{result.counts.SKB}</div>
                <div className="kpi-meta">Akurasi {Math.round((result.correctCounts.SKB / result.counts.SKB) * 100)}%</div>
              </div>
              <div className="kpi-cell">
                <div className="kpi-label">KONVERSI SKALA 500</div>
                <div className="kpi-value" style={{ color: "var(--success)" }}>{Math.round((result.correctCounts.SKB / result.counts.SKB) * 500)}</div>
                <div className="kpi-meta">Setara CAT 100 soal</div>
              </div>
              <div className="kpi-cell">
                <div className="kpi-label">DURASI</div>
                <div className="kpi-value">{Math.round(result.elapsedSec / 60)}m</div>
                <div className="kpi-meta">Sisa {result.remainMin} menit</div>
              </div>
            </>
          )}
        </div>

        <div className="grid grid-main">
          <div className="card">
            <div className="sub-bar">
              <div>
                <h2 className="card-title">Pembahasan &amp; Evaluasi Soal</h2>
                <div className="card-sub">{wrongCount} soal perlu diperbaiki · klik Bedah Detail untuk riset mendalam</div>
              </div>
              <div className="segmented">
                <button className={`seg-btn ${reviewFilter === "WRONG" ? "active" : ""}`} onClick={() => setReviewFilter("WRONG")}>Perlu Perbaikan ({wrongCount})</button>
                <button className={`seg-btn ${reviewFilter === "ALL" ? "active" : ""}`} onClick={() => setReviewFilter("ALL")}>Semua ({result.items.length})</button>
                <button className={`seg-btn ${reviewFilter === "CORRECT" ? "active" : ""}`} onClick={() => setReviewFilter("CORRECT")}>Tepat ({result.items.length - wrongCount})</button>
              </div>
            </div>

            {!filtered.length ? (
              <div className="empty-state">Tidak ada soal pada filter ini — semua jawabanmu sudah tepat.</div>
            ) : filtered.map(it => {
              const q = it.q;
              const isTkp = q.subtest === "TKP";
              const bestIdx = isTkp ? q.weights.indexOf(5) : q.ans;
              const logged = !!result.loggedErrors[it.idx];
              return (
                <div className="error-entry" key={it.idx}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <span className="pill pill-ink">#{it.idx + 1} · {q.subtest}</span>
                      <span className={`pill ${it.isBest ? "pill-success" : it.pts >= 4 ? "pill-warning" : "pill-danger"}`}>
                        {isTkp ? `Skor ${it.pts}/5` : it.isBest ? "Benar (+5)" : "Salah (0)"}
                      </span>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{q.topic}</span>
                    </div>
                    <div style={{ display: "flex", gap: 5 }}>
                      <button className="btn btn-xs" onClick={() => onOpenResearch?.(q.id)}>Bedah di Riset</button>
                      {!it.isBest && (
                        <button className={`btn btn-xs ${logged ? "btn-success" : ""}`} disabled={logged} onClick={() => handlePushError(it)}>
                          {logged ? "Tercatat" : "+ Error Log"}
                        </button>
                      )}
                    </div>
                  </div>
                  <FiguralVisual visualKey={q.visual} />
                  <div style={{ fontSize: 13.5, marginBottom: 8, whiteSpace: "pre-line" }}>{q.q}</div>
                  <div style={{ display: "grid", gap: 4, marginBottom: 8, fontSize: 12.5 }}>
                    {q.opts.map((opt, oi) => {
                      const isUser = it.chosen === oi;
                      const isKey = oi === bestIdx;
                      return (
                        <div key={oi} style={{ padding: "5px 8px", borderRadius: 5, background: isKey ? "var(--success-soft)" : isUser ? "var(--danger-soft)" : "transparent" }}>
                          <b>{LETTERS[oi]}.</b> {opt}
                          {isTkp && <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginLeft: 5 }}>[nilai {q.weights[oi]}]</span>}
                          {isKey && <span className="pill pill-success" style={{ marginLeft: 6 }}>{isTkp ? "Skor 5" : "Kunci"}</span>}
                          {isUser && !isKey && <span className="pill pill-danger" style={{ marginLeft: 6 }}>Jawabanmu</span>}
                        </div>
                      );
                    })}
                  </div>
                  <div className="lesson-callout">
                    <span className={`status-dot ${it.isBest ? "success" : "warning"}`} />
                    <div><b>Pembahasan:</b> {q.exp}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card">
            <div className="card-head">
              <div>
                <h2 className="card-title">Akurasi per Topik</h2>
                <div className="card-sub">Diurutkan dari topik terlemah di atas</div>
              </div>
            </div>
            {Object.entries(result.topicStats)
              .sort((a, b) => a[1].pts / a[1].maxPts - b[1].pts / b[1].maxPts)
              .map(([topic, st]) => {
                const pct = Math.round((st.pts / st.maxPts) * 100);
                return (
                  <div key={topic} style={{ marginBottom: 9 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 3 }}>
                      <span><span className="pill pill-neutral" style={{ marginRight: 5 }}>{st.subtest}</span>{topic}</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{st.pts}/{st.maxPts} ({pct}%)</span>
                    </div>
                    <div className="progress-track"><div className={`progress-fill ${pct >= 80 ? "success" : ""}`} style={{ width: `${pct}%` }} /></div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
    );
  }

  // ---- LOBBY VIEW ----
  const twkN = allQuestions.TWK.length;
  const tiuN = allQuestions.TIU.length;
  const tkpN = allQuestions.TKP.length;
  const skbN = allQuestions.SKB.length;

  return (
    <section className="view active" data-od-id="view-simulator">
      <div className="page-head" data-od-id="simulator-header">
        <div>
          <h1>Simulasi Tryout CAT 2026</h1>
          <p>Bank {twkN + tiuN + tkpN + skbN} soal terverifikasi (110 SKD update 2026 + 50 SKB Prakom Kemenkum) dengan timer BKN &amp; pembahasan</p>
        </div>
      </div>

      {savedNotice && (
        <div className="card" style={{ marginBottom: 16, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div className="kpi-label">SESI BELUM SELESAI TERSIMPAN</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginTop: 2 }}>
              {savedNotice.name} · {Object.keys(savedNotice.answers).length}/{savedNotice.questions.length} terjawab · Sisa {fmtClock(savedNotice.remainSec)}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ink btn-sm" onClick={() => setSession(savedNotice)}>Lanjutkan ujian</button>
            <button className="btn btn-sm btn-danger-soft" onClick={discardSession}>Batalkan</button>
          </div>
        </div>
      )}

      <div className="milestone-ribbon" data-od-id="sim-bank-summary">
        <div className="milestone-cell">
          <div><div className="milestone-label">Bank Soal SKD 2026</div><div className="milestone-sub">TWK {twkN} · TIU {tiuN} · TKP {tkpN}</div></div>
          <div className="milestone-days">{twkN + tiuN + tkpN} soal</div>
        </div>
        <div className="milestone-cell">
          <div><div className="milestone-label">Bank Soal SKB Prakom</div><div className="milestone-sub">Regulasi SPBE/PDP, COBIT, SQL, CIDR</div></div>
          <div className="milestone-days">{skbN} soal</div>
        </div>
        <div className="milestone-cell">
          <div><div className="milestone-label">Pintasan Keyboard CAT</div><div className="milestone-sub">Aktif saat ujian berlangsung</div></div>
          <div className="milestone-days" style={{ fontSize: 11.5, fontWeight: 600 }}>A–E · ← → · R</div>
        </div>
      </div>

      <div className="sub-bar" data-od-id="sim-controls">
        <label style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: 0, cursor: "pointer", fontSize: 12.5 }}>
          <input type="checkbox" checked={shuffleMode} onChange={e => setShuffleMode(e.target.checked)} style={{ width: 15, height: 15 }} />
          Acak urutan soal tiap sesi
        </label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button className="btn btn-xs" onClick={downloadTemplate}>Unduh Template JSON</button>
          <button className="btn btn-xs" onClick={() => bankFileRef.current?.click()}>Import Bank Soal (.json)</button>
          <input
            ref={bankFileRef}
            type="file"
            accept=".json"
            style={{ display: "none" }}
            onChange={e => { importCustomBank(e.target.files?.[0]); e.target.value = ""; }}
          />
        </div>
      </div>

      <div className="grid grid-3" data-od-id="sim-presets">
        {PRESETS.map(p => {
          const qTotal = Object.values(p.counts).reduce((a, b) => a + b, 0);
          const isPrimary = p.id === "full_skd";
          return (
            <div className="card cat-preset-card" key={p.id}>
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                  <span className={`pill ${isPrimary ? "pill-ink" : "pill-neutral"}`}>{p.badge}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-muted)" }}>{qTotal} soal · {p.minutes} mnt</span>
                </div>
                <h2 className="card-title" style={{ marginBottom: 5 }}>{p.name}</h2>
                <p style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{p.desc}</p>
              </div>
              <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="card-sub">{p.trackerEligible ? "Bisa simpan ke Tracker" : "Masuk Log Belajar"}</span>
                <button className={`btn btn-sm ${isPrimary ? "btn-accent" : "btn-ink"}`} onClick={() => startPreset(p)}>Mulai CAT</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
