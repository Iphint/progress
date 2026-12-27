import React, { useEffect, useRef, useState } from "react";
import { useTracker } from "../context/TrackerContext";

export default function ErrorLogPage({ autoFlashSignal, onConsumeFlash }) {
  const { state, addErrorLog, toggleErrorMastered, removeErrorLog, showToast } = useTracker();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [subFilter, setSubFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [form, setForm] = useState({ subtest: "TWK", topic: "", cause: "Kurang Konsep", question: "", lesson: "" });
  const [flashDeck, setFlashDeck] = useState([]);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashOpen, setFlashOpen] = useState(false);
  const [flashRevealed, setFlashRevealed] = useState(false);
  const lastFlashSignalRef = useRef(0);

  const handleAdd = () => {
    if (!form.topic.trim() || !form.lesson.trim()) {
      showToast("Isi Topik & Pelajaran Kunci");
      return;
    }
    addErrorLog({
      subtest: form.subtest,
      topic: form.topic.trim(),
      cause: form.cause,
      question: form.question.trim(),
      lesson: form.lesson.trim()
    });
    setForm({ subtest: "TWK", topic: "", cause: "Kurang Konsep", question: "", lesson: "" });
    setDrawerOpen(false);
    showToast("Error Log ditambahkan");
  };

  const startFlash = () => {
    const deck = state.errorLogs.filter(e => !e.mastered);
    if (!deck.length) {
      showToast("Semua Error Log sudah dipahami");
      return;
    }
    setFlashDeck(deck);
    setFlashIdx(0);
    setFlashRevealed(false);
    setFlashOpen(true);
  };

  useEffect(() => {
    if (!autoFlashSignal || autoFlashSignal === lastFlashSignalRef.current) return;
    lastFlashSignalRef.current = autoFlashSignal;
    startFlash();
    onConsumeFlash?.();
  }, [autoFlashSignal]);

  const nextFlash = markMastered => {
    if (markMastered && flashDeck[flashIdx]) {
      toggleErrorMastered(flashDeck[flashIdx].id);
    }
    if (flashIdx + 1 >= flashDeck.length) {
      setFlashOpen(false);
      showToast("Sesi flashcard selesai");
    } else {
      setFlashIdx(i => i + 1);
      setFlashRevealed(false);
    }
  };

  const filtered = state.errorLogs.filter(e =>
    (subFilter === "ALL" || e.subtest === subFilter) &&
    (statusFilter === "ALL" || (statusFilter === "OPEN" ? !e.mastered : e.mastered))
  );

  const byCause = {};
  const bySub = {};
  state.errorLogs.forEach(e => {
    byCause[e.cause] = (byCause[e.cause] || 0) + 1;
    bySub[e.subtest] = (bySub[e.subtest] || 0) + 1;
  });

  const activeCard = flashOpen ? flashDeck[flashIdx] : null;

  return (
    <section className="view active" data-od-id="view-errorlog">
      <div className="page-head" data-od-id="errorlog-header">
        <div>
          <h1>Error Log &amp; Review</h1>
          <p>Catat pola soal yang keliru dari tryout/drilling lalu latih ulang satu per satu dengan flashcard</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-ink" onClick={startFlash}>Uji ulang kesalahan</button>
          <button className="btn btn-accent" onClick={() => setDrawerOpen(o => !o)}>Catat kesalahan</button>
        </div>
      </div>

      <div className={`drawer-panel ${drawerOpen ? "open" : ""}`} data-od-id="errorlog-add-drawer">
        <div className="card-head" style={{ marginBottom: 12 }}>
          <h2 className="card-title">Catat Soal Salah / Jebakan</h2>
          <button className="btn btn-xs btn-ghost" onClick={() => setDrawerOpen(false)}>Tutup</button>
        </div>
        <div className="form-grid">
          <div>
            <label>Subtes</label>
            <select value={form.subtest} onChange={e => setForm({ ...form, subtest: e.target.value })}>
              <option value="TWK">TWK</option>
              <option value="TIU">TIU</option>
              <option value="TKP">TKP</option>
              <option value="SKB">SKB Prakom</option>
            </select>
          </div>
          <div>
            <label>Topik Spesifik</label>
            <input type="text" value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} placeholder="Integritas vs Bela Negara / Kecukupan Data" />
          </div>
          <div>
            <label>Penyebab Salah</label>
            <select value={form.cause} onChange={e => setForm({ ...form, cause: e.target.value })}>
              <option value="Kurang Konsep">Kurang Konsep</option>
              <option value="Salah Baca / Terjebak">Salah Baca / Terjebak</option>
              <option value="Kehabisan Waktu">Kehabisan Waktu</option>
              <option value="Hitung / Ceroboh">Hitung / Ceroboh</option>
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Ringkasan Soal / Jebakan (Sisi Depan Flashcard)</label>
          <input type="text" value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} placeholder="ASN ditawari hadiah vendor — sempat memilih Bela Negara" />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Aturan Cepat / Pelajaran Kunci (Sisi Belakang Flashcard)</label>
          <textarea rows="2" value={form.lesson} onChange={e => setForm({ ...form, lesson: e.target.value })} placeholder="Gratifikasi, suap, dan konflik kepentingan selalu masuk aspek Integritas." />
        </div>
        <button className="btn btn-ink" onClick={handleAdd}>Simpan ke Error Log</button>
      </div>

      {activeCard && (
        <div className="flashcard-stage" data-od-id="errorlog-flashcard">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <span className="pill pill-ink">{activeCard.subtest}</span>
              <span className="pill pill-neutral">{activeCard.cause}</span>
              <span className="card-sub" style={{ fontFamily: "var(--font-mono)" }}>Kartu {flashIdx + 1}/{flashDeck.length}</span>
            </div>
            <button className="btn btn-xs btn-ghost" onClick={() => setFlashOpen(false)}>Tutup</button>
          </div>
          <h2 style={{ fontSize: 20, marginBottom: 6 }}>{activeCard.topic}</h2>
          <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
            {activeCard.question || "Ingat aturan cepat untuk topik ini sebelum membuka jawaban."}
          </div>
          {flashRevealed ? (
            <>
              <div className="flashcard-answer">
                <div className="kpi-label" style={{ color: "var(--success)", marginBottom: 4 }}>ATURAN CEPAT / PELAJARAN KUNCI</div>
                <div style={{ fontSize: 13.5 }}>{activeCard.lesson}</div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button className="btn btn-success btn-sm" onClick={() => nextFlash(true)}>Sudah paham &amp; lanjut</button>
                <button className="btn btn-sm" onClick={() => nextFlash(false)}>Review lagi nanti</button>
              </div>
            </>
          ) : (
            <div style={{ marginTop: 14 }}>
              <button className="btn btn-ink btn-sm" onClick={() => setFlashRevealed(true)}>Tampilkan jawaban</button>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-main">
        <div className="card" data-od-id="errorlog-list">
          <div className="sub-bar">
            <h2 className="card-title">Daftar Catatan Error</h2>
            <div style={{ display: "flex", gap: 6 }}>
              <select value={subFilter} onChange={e => setSubFilter(e.target.value)} style={{ width: "auto", padding: "5px 9px", fontSize: 12 }}>
                <option value="ALL">Semua Subtes</option>
                <option value="TWK">TWK</option>
                <option value="TIU">TIU</option>
                <option value="TKP">TKP</option>
                <option value="SKB">SKB</option>
              </select>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: "auto", padding: "5px 9px", fontSize: 12 }}>
                <option value="ALL">Semua Status</option>
                <option value="OPEN">Perlu Review</option>
                <option value="MASTERED">Sudah Paham</option>
              </select>
            </div>
          </div>

          {!filtered.length ? (
            <div className="empty-state">Tidak ada catatan error sesuai filter.</div>
          ) : filtered.map(e => (
            <div className="error-entry" key={e.id} style={{ opacity: e.mastered ? 0.65 : 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                  <span className="pill pill-ink">{e.subtest}</span>
                  <span className="pill pill-neutral">{e.cause}</span>
                  <b style={{ fontSize: 13.5 }}>{e.topic}</b>
                  <span className="card-sub" style={{ fontFamily: "var(--font-mono)" }}>· {e.date}</span>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  <button className={`btn btn-xs ${e.mastered ? "btn-success" : ""}`} onClick={() => toggleErrorMastered(e.id)}>
                    {e.mastered ? "Paham" : "Tandai paham"}
                  </button>
                  <button className="btn btn-xs btn-ghost" onClick={() => removeErrorLog(e.id)} title="Hapus">×</button>
                </div>
              </div>
              {e.question && <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 6 }}>{e.question}</div>}
              <div className="lesson-callout">
                <span className="status-dot success" />
                <div><b>Aturan cepat:</b> {e.lesson}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card" data-od-id="errorlog-stats">
          <div className="card-head">
            <div>
              <h2 className="card-title">Pola Penyebab Salah</h2>
              <div className="card-sub">Distribusi dari seluruh catatan error</div>
            </div>
          </div>
          {!state.errorLogs.length ? (
            <div className="empty-state">Belum ada data error.</div>
          ) : (
            <>
              {Object.entries(byCause).sort((a, b) => b[1] - a[1]).map(([k, v]) => {
                const p = Math.round((v / state.errorLogs.length) * 100);
                return (
                  <div key={k} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
                      <span>{k}</span>
                      <b style={{ fontFamily: "var(--font-mono)" }}>{v} ({p}%)</b>
                    </div>
                    <div className="progress-track"><div className="progress-fill" style={{ width: `${p}%` }} /></div>
                  </div>
                );
              })}
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: 6 }}>
                {Object.entries(bySub).map(([k, v]) => <span key={k} className="pill pill-neutral">{k}: {v}</span>)}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
