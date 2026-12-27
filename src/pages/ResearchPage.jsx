import React, { useEffect, useMemo, useState } from "react";
import { useTracker } from "../context/TrackerContext";
import { CHEAT_SHEETS } from "../data/cheatSheets";
import FiguralVisual from "../components/FiguralVisual";

const LETTERS = ["A", "B", "C", "D", "E"];

function getTacticalTip(q) {
  if (q.subtest === "TWK") {
    if (q.topic.includes("Integritas")) return "Trik Cepat TWK: Jika kasus menyangkut kejujuran, suap/gratifikasi, konflik kepentingan, atau laporan pelanggaran → selalu arahkan ke Integritas.";
    if (q.topic.includes("Bela Negara")) return "Trik Cepat TWK: Bela negara modern menekankan pengabdian sesuai profesi & ketahanan menghadapi ancaman non-militer (hoaks, siber, radikalisme).";
    if (q.topic.includes("EYD") || q.topic.includes("Bahasa")) return "Trik Cepat EYD V: Cek pemborosan kata ('para-para', 'agar supaya'), partikel '-pun', huruf kapital jabatan/sapaan, dan kata baku KBBI.";
    return "Trik Cepat TWK: Eliminasi opsi ekstrem/represif, cari opsi yang berlandaskan Pancasila, UUD 1945, dan persatuan NKRI.";
  }
  if (q.subtest === "TIU") {
    if (q.topic.includes("Kecukupan Data")) return "Trik Cepat Kecukupan Data: Uji (1) sendirian dulu, lalu LUPAKAN (1) dan uji (2) sendirian. Gabungkan keduanya hanya jika masing-masing gagal.";
    if (q.topic.includes("Induktif")) return "Trik Cepat Penalaran Induktif: Hindari pilihan bermakna mutlak ('pasti', 'satu-satunya', 'mustahil'). Pilih kesimpulan terukur yang paling didukung data teks.";
    if (q.topic.includes("Figural")) return "Trik Cepat Matriks 3×3: Periksa secara berurutan — konsistensi bentuk per baris/kolom, perubahan arsir/isi, rotasi 90°, atau penjumlahan elemen.";
    return "Trik Cepat TIU: Ubah persen ke pecahan istimewa (37,5% = 3/8), pakai selisih kuadrat a²−b²=(a−b)(a+b), dan jaga tempo ≤ 50 detik/soal.";
  }
  if (q.subtest === "TKP") {
    return "Trik Cepat TKP: Baca kalimat pertanyaan terakhir dulu. Bandingkan opsi 5 vs 4: skor 5 selalu menggabungkan solusi tuntas, sikap proaktif, dan kepatuhan SOP tanpa mengorbankan pelayanan publik.";
  }
  return "Trik Cepat SKB Prakom: Kaitkan soal teknis (SQL/CIDR/UML/Cloud) dengan praktik produksi, dan untuk regulasi hafalkan angka kunci (6 Domain SPBE, 4 Prinsip SDI, 3×24 jam UU PDP, 3 Unsur PermenPAN-RB 32/2020).";
}

function buildResearchLinks(q) {
  const queryBase = encodeURIComponent(`${q.topic} ${q.source || ""} CPNS 2026`);
  const ytTutor = q.subtest === "SKB" ? "Basz Channels" : q.subtest === "TIU" ? "Ping Lie Privat Al Faiz" : q.subtest === "TKP" ? "Viracun" : "Privat Al Faiz";
  const ytQuery = encodeURIComponent(`${ytTutor} ${q.topic} CPNS`);
  const regQuery = encodeURIComponent(q.source || q.topic);

  return [
    { label: "Cari Pembahasan Video YouTube", sub: `Query terkurasi (${ytTutor})`, url: `https://www.youtube.com/results?search_query=${ytQuery}` },
    { label: "Riset Pola FR CPNS 2026", sub: "Google Search pola soal & pembahasan serupa", url: `https://www.google.com/search?q=${queryBase}` },
    {
      label: q.topic.includes("Bahasa") || q.topic.includes("EYD") ? "Cek KBBI / EYD V Resmi" : "Cek Dasar Hukum JDIH / BPK",
      sub: q.source || "Referensi resmi pemerintah",
      url: q.topic.includes("Bahasa") || q.topic.includes("EYD")
        ? `https://ejaan.kemdikbud.go.id/`
        : `https://peraturan.bpk.go.id/Search?keywords=${regQuery}`
    },
    { label: "Referensi Teknis / Konsep Terkait", sub: "Penelusuran materi mendalam", url: `https://www.google.com/search?q=${encodeURIComponent(`materi lengkap ${q.topic} ${q.subtest}`)}` }
  ];
}

export default function ResearchPage({ initialContext }) {
  const { allQuestions, researchMeta, toggleBookmark, saveQuestionNote, addErrorLog, showToast } = useTracker();
  const [mode, setMode] = useState(initialContext?.mode || "EXPLORER"); // EXPLORER | CHEATSHEET
  const [subFilter, setSubFilter] = useState(initialContext?.subtest || "ALL");
  const [topicFilter, setTopicFilter] = useState("ALL");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(initialContext?.questionId || "twk_01");
  const [csSub, setCsSub] = useState(initialContext?.subtest || "ALL");
  const [noteDraft, setNoteDraft] = useState("");

  const flatBank = useMemo(
    () => [...allQuestions.TWK, ...allQuestions.TIU, ...allQuestions.TKP, ...allQuestions.SKB],
    [allQuestions]
  );

  useEffect(() => {
    if (!initialContext) return;
    if (initialContext.questionId) {
      setMode("EXPLORER");
      setSubFilter("ALL");
      setTopicFilter("ALL");
      setOnlyBookmarked(false);
      setSearch("");
      setSelectedId(initialContext.questionId);
    } else if (initialContext.mode === "CHEATSHEET") {
      setMode("CHEATSHEET");
      setCsSub(initialContext.subtest || "ALL");
    } else {
      setMode("EXPLORER");
      setSubFilter(initialContext.subtest || "ALL");
      setTopicFilter("ALL");
      setOnlyBookmarked(false);
      setSearch("");
    }
  }, [initialContext]);

  const availableTopics = useMemo(() => {
    const base = subFilter === "ALL" ? flatBank : flatBank.filter(q => q.subtest === subFilter);
    return [...new Set(base.map(q => q.topic))];
  }, [flatBank, subFilter]);

  const filteredQuestions = useMemo(() => {
    const kw = search.trim().toLowerCase();
    return flatBank.filter(q => {
      if (subFilter !== "ALL" && q.subtest !== subFilter) return false;
      if (topicFilter !== "ALL" && q.topic !== topicFilter) return false;
      if (onlyBookmarked && !researchMeta.bookmarks[q.id]) return false;
      if (kw) {
        const hay = `${q.q} ${q.topic} ${q.source || ""} ${q.exp} ${q.opts.join(" ")}`.toLowerCase();
        return hay.includes(kw);
      }
      return true;
    });
  }, [flatBank, subFilter, topicFilter, onlyBookmarked, search, researchMeta.bookmarks]);

  const activeQ = useMemo(
    () => filteredQuestions.find(q => q.id === selectedId) || filteredQuestions[0] || null,
    [filteredQuestions, selectedId]
  );

  useEffect(() => {
    setNoteDraft(activeQ ? researchMeta.notes?.[activeQ.id] || "" : "");
  }, [activeQ?.id, researchMeta.notes]);

  const commitNote = (qId, val, notify = false) => {
    const prev = researchMeta.notes?.[qId] || "";
    if (val !== prev) {
      saveQuestionNote(qId, val);
      if (notify) showToast("Catatan soal tersimpan");
    }
  };

  const copyAiPrompt = q => {
    const isTkp = q.subtest === "TKP";
    const optsText = q.opts.map((o, i) => `${LETTERS[i]}. ${o}${isTkp ? ` (bobot ${q.weights[i]})` : ""}`).join("\n");
    const prompt = [
      `Tolong bedah secara mendalam soal CPNS 2026 (${q.subtest} — ${q.topic}) berikut:`,
      `Soal: ${q.q}`,
      optsText,
      `Kunci/Terbaik: ${LETTERS[isTkp ? q.weights.indexOf(5) : q.ans]}`,
      `Tolong jelaskan:`,
      `1. Analisis mengapa setiap opsi lain (pengecoh) kurang tepat.`,
      `2. Dasar hukum / rumus / konsep inti yang mendasarinya.`,
      `3. Buatkan 2 soal variasi HOTS CPNS 2026 serupa beserta pembahasannya.`
    ].join("\n\n");
    navigator.clipboard?.writeText(prompt);
    showToast("Prompt riset mendalam disalin — siap ditempel ke AI / chat!");
  };

  const pushToErrorLog = q => {
    const shortQ = q.q.replace(/\s+/g, " ").slice(0, 140) + (q.q.length > 140 ? "…" : "");
    addErrorLog({
      subtest: q.subtest,
      topic: q.topic,
      cause: "Kurang Konsep",
      question: shortQ,
      lesson: q.exp
    });
    showToast("Soal ditambahkan ke Error Log & Flashcard");
  };

  const bookmarkCount = Object.keys(researchMeta.bookmarks || {}).length;

  return (
    <section className="view active" data-od-id="view-research">
      <div className="page-head" data-od-id="research-header">
        <div>
          <h1>Riset Soal &amp; Pembahasan Detail</h1>
          <p>Eksplorasi {flatBank.length} soal CPNS 2026, bedah opsi per opsi, catatan pribadi, riset regulasi, dan cheat sheet cepat</p>
        </div>
        <div className="page-actions">
          <div className="segmented">
            <button className={`seg-btn ${mode === "EXPLORER" ? "active" : ""}`} onClick={() => setMode("EXPLORER")}>Bedah Soal ({flatBank.length})</button>
            <button className={`seg-btn ${mode === "CHEATSHEET" ? "active" : ""}`} onClick={() => setMode("CHEATSHEET")}>Cheat Sheet &amp; Pola</button>
          </div>
        </div>
      </div>

      {mode === "CHEATSHEET" ? (
        <div data-od-id="research-cheatsheets">
          <div className="phase-pills" style={{ marginBottom: 16 }}>
            {["ALL", "TWK", "TIU", "TKP", "SKB"].map(s => (
              <button key={s} className={`phase-pill ${csSub === s ? "active" : ""}`} onClick={() => setCsSub(s)}>
                {s === "ALL" ? "Semua Materi" : s}
              </button>
            ))}
          </div>
          {CHEAT_SHEETS.filter(c => csSub === "ALL" || c.subtest === csSub).map(cs => (
            <div className="card" style={{ marginBottom: 16 }} key={cs.id}>
              <div className="card-head">
                <div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                    <span className="pill pill-ink">{cs.subtest}</span>
                    <span className="card-sub">{cs.source}</span>
                  </div>
                  <h2 className="card-title">{cs.title}</h2>
                  <div className="card-sub">{cs.summary}</div>
                </div>
              </div>
              {cs.rows.map((r, i) => (
                <div className="cheatsheet-row" key={i}>
                  <div className="cheatsheet-key">{r.k}</div>
                  <div style={{ color: "var(--text-secondary)" }}>{r.v}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Filter & Search Bar */}
          <div className="card" style={{ marginBottom: 16, padding: "14px 16px" }} data-od-id="research-filter-bar">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <div style={{ flex: "1.6 1 220px" }}>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Cari kata kunci: SPBE, subnetting, gratifikasi, EYD, kecukupan data, COBIT..."
                />
              </div>
              <div className="segmented">
                {["ALL", "TWK", "TIU", "TKP", "SKB"].map(s => (
                  <button
                    key={s}
                    className={`seg-btn ${subFilter === s ? "active" : ""}`}
                    onClick={() => { setSubFilter(s); setTopicFilter("ALL"); }}
                  >
                    {s === "ALL" ? "Semua" : s}
                  </button>
                ))}
              </div>
              <select
                value={topicFilter}
                onChange={e => setTopicFilter(e.target.value)}
                style={{ width: "auto", minWidth: 170, fontSize: 12.5 }}
              >
                <option value="ALL">Semua Topik ({availableTopics.length})</option>
                {availableTopics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <button
                className={`btn btn-sm ${onlyBookmarked ? "btn-ink" : ""}`}
                onClick={() => setOnlyBookmarked(b => !b)}
              >
                Tersimpan ({bookmarkCount})
              </button>
            </div>
          </div>

          {/* Master-Detail Explorer */}
          <div className="research-grid" data-od-id="research-explorer">
            {/* Left: Filtered Question List */}
            <div>
              <div className="kpi-label" style={{ marginBottom: 8 }}>
                MENAMPILKAN {filteredQuestions.length} DARI {flatBank.length} SOAL
              </div>
              <div className="research-list">
                {!filteredQuestions.length ? (
                  <div className="empty-state" style={{ margin: 14 }}>Tidak ada soal yang cocok dengan pencarianmu.</div>
                ) : filteredQuestions.map(q => {
                  const isSel = activeQ && activeQ.id === q.id;
                  const isBm = !!researchMeta.bookmarks[q.id];
                  return (
                    <button
                      key={q.id}
                      className={`research-list-item ${isSel ? "active" : ""}`}
                      onClick={() => setSelectedId(q.id)}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, marginBottom: 4 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span className="pill pill-neutral">{q.subtest}</span>
                          <span style={{ fontSize: 11.5, fontWeight: 600, color: "var(--text-secondary)" }}>{q.topic}</span>
                        </div>
                        {isBm && <span className="pill pill-warning">Ditandai</span>}
                      </div>
                      <div style={{ fontSize: 12.5, color: "var(--text-primary)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {q.q}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Deep Breakdown Card */}
            {activeQ ? (() => {
              const isTkp = activeQ.subtest === "TKP";
              const bestIdx = isTkp ? activeQ.weights.indexOf(5) : activeQ.ans;
              const isBm = !!researchMeta.bookmarks[activeQ.id];
              const personalNote = researchMeta.notes?.[activeQ.id] || "";
              const links = buildResearchLinks(activeQ);

              return (
                <div className="card research-detail-card" data-od-id="research-detail">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <span className="pill pill-ink">{activeQ.subtest}</span>
                      <span className="pill pill-neutral">{activeQ.topic}</span>
                      <span className="card-sub">· {activeQ.source || "Kisi-Kisi CPNS 2026"}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <button className={`btn btn-xs ${isBm ? "btn-ink" : ""}`} onClick={() => toggleBookmark(activeQ.id)}>
                        {isBm ? "Ditandai" : "Tandai soal"}
                      </button>
                      <button className="btn btn-xs" onClick={() => pushToErrorLog(activeQ)}>+ Error Log</button>
                      <button className="btn btn-xs btn-accent" onClick={() => copyAiPrompt(activeQ)}>Salin prompt bedah AI</button>
                    </div>
                  </div>

                  <FiguralVisual visualKey={activeQ.visual} />
                  <div className="cat-q-text" style={{ whiteSpace: "pre-line", marginBottom: 14 }}>{activeQ.q}</div>

                  {/* Option-by-option breakdown */}
                  <div className="kpi-label" style={{ marginBottom: 8 }}>
                    {isTkp ? "BEDAH BOBOT OPSI TKP (SKALA 5 → 1)" : "BEDAH OPSI & KUNCI JAWABAN"}
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    {activeQ.opts.map((opt, oi) => {
                      const isBest = oi === bestIdx;
                      const isNear = isTkp && activeQ.weights[oi] === 4;
                      return (
                        <div key={oi} className={`deep-opt-row ${isBest ? "is-best" : isNear ? "is-near" : ""}`}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                            <div><b>{LETTERS[oi]}.</b> {opt}</div>
                            {isTkp ? (
                              <span className={`pill ${isBest ? "pill-success" : isNear ? "pill-warning" : "pill-neutral"}`}>
                                Skor {activeQ.weights[oi]}
                              </span>
                            ) : isBest ? (
                              <span className="pill pill-success">Kunci Benar</span>
                            ) : (
                              <span className="pill pill-neutral">Pengecoh</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Detailed Explanation + Tactical Shortcut */}
                  <div className="lesson-callout" style={{ marginBottom: 10 }}>
                    <span className="status-dot success" />
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: 2 }}>Pembahasan Detail ({LETTERS[bestIdx]})</div>
                      <div>{activeQ.exp}</div>
                    </div>
                  </div>

                  <div className="lesson-callout" style={{ marginBottom: 16 }}>
                    <span className="status-dot warning" />
                    <div>{getTacticalTip(activeQ)}</div>
                  </div>

                  {/* Personal Note */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                      <label style={{ marginBottom: 0 }}>Catatan Pribadi / Rumus Hafalan untuk Soal Ini</label>
                      <button
                        className="btn btn-xs"
                        disabled={noteDraft === personalNote}
                        onClick={() => commitNote(activeQ.id, noteDraft, true)}
                      >
                        {noteDraft === personalNote ? "Tersimpan" : "Simpan catatan"}
                      </button>
                    </div>
                    <textarea
                      rows="2"
                      value={noteDraft}
                      onChange={e => setNoteDraft(e.target.value)}
                      onBlur={() => commitNote(activeQ.id, noteDraft, false)}
                      placeholder="Tulis pengingat singkatmu sendiri untuk soal ini (otomatis tersimpan saat keluar kolom atau klik Simpan)..."
                    />
                  </div>

                  {/* Curated External Research Links */}
                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                    <div className="kpi-label">RISET LANJUTAN ONLINE (SUMBER TERKURASI)</div>
                    <div className="research-launcher-grid">
                      {links.map((lk, i) => (
                        <a key={i} className="ref-link" style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", marginBottom: 0 }} href={lk.url} target="_blank" rel="noopener noreferrer">
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 12.5 }}>{lk.label}</div>
                            <div className="card-sub">{lk.sub}</div>
                          </div>
                          <span style={{ color: "var(--text-muted)" }}>↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })() : (
              <div className="card"><div className="empty-state">Pilih satu soal di sebelah kiri untuk melihat pembahasan detail.</div></div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
