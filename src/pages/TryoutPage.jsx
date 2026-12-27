import React, { useEffect, useState } from "react";
import { useTracker, todayISO } from "../context/TrackerContext";

export default function TryoutPage({ openDrawerSignal }) {
  const { state, addSkdTryout, removeSkdTryout, addSkbTryout, removeSkbTryout, showToast } = useTracker();
  const [tab, setTab] = useState("SKD");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [skdForm, setSkdForm] = useState({ date: todayISO(), platform: "", twk: "", tiu: "", tkp: "", left: "", note: "" });
  const [skbForm, setSkbForm] = useState({ date: todayISO(), platform: "", correct: "", left: "", note: "" });

  useEffect(() => {
    if (openDrawerSignal > 0) setDrawerOpen(true);
  }, [openDrawerSignal]);

  const handleSaveSkd = () => {
    const twk = parseInt(skdForm.twk, 10);
    const tiu = parseInt(skdForm.tiu, 10);
    const tkp = parseInt(skdForm.tkp, 10);
    if (isNaN(twk) || isNaN(tiu) || isNaN(tkp)) {
      showToast("Isi skor TWK, TIU, dan TKP");
      return;
    }
    const total = twk + tiu + tkp;
    const passPG = twk >= 65 && tiu >= 80 && tkp >= 166;
    addSkdTryout({
      date: skdForm.date || todayISO(),
      platform: skdForm.platform.trim() || "Tryout SKD",
      twk, tiu, tkp, total,
      left: parseInt(skdForm.left, 10) || 0,
      passPG,
      note: skdForm.note.trim()
    });
    setSkdForm({ date: todayISO(), platform: "", twk: "", tiu: "", tkp: "", left: "", note: "" });
    setDrawerOpen(false);
    showToast(`Tryout SKD tersimpan · Total ${total}`);
  };

  const handleSaveSkb = () => {
    const correct = parseInt(skbForm.correct, 10);
    if (isNaN(correct) || correct < 0 || correct > 100) {
      showToast("Isi jumlah benar 0 – 100");
      return;
    }
    addSkbTryout({
      date: skbForm.date || todayISO(),
      platform: skbForm.platform.trim() || "Tryout SKB Prakom",
      correct,
      score: correct * 5,
      left: parseInt(skbForm.left, 10) || 0,
      note: skbForm.note.trim()
    });
    setSkbForm({ date: todayISO(), platform: "", correct: "", left: "", note: "" });
    setDrawerOpen(false);
    showToast(`Tryout SKB tersimpan · Skor ${correct * 5}/500`);
  };

  const skdScore = state.skdTryouts.length ? state.skdTryouts[state.skdTryouts.length - 1].total : 450;
  const skbScore = state.skbTryouts.length ? state.skbTryouts[state.skbTryouts.length - 1].score : 400;
  const s40 = ((skdScore / 550) * 40).toFixed(2);
  const s60 = ((skbScore / 500) * 60).toFixed(2);
  const totalFin = (Number(s40) + Number(s60)).toFixed(2);
  const isLive = state.skdTryouts.length > 0 && state.skbTryouts.length > 0;

  return (
    <section className="view active" data-od-id="view-tryout">
      <div className="page-head" data-od-id="tryout-header">
        <div>
          <h1>Tryout Tracker</h1>
          <p>Catat hasil simulasi CAT SKD &amp; SKB, cek status Passing Grade, dan hitung estimasi nilai integrasi</p>
        </div>
        <div className="page-actions">
          <div className="segmented">
            <button className={`seg-btn ${tab === "SKD" ? "active" : ""}`} onClick={() => setTab("SKD")}>Tryout SKD</button>
            <button className={`seg-btn ${tab === "SKB" ? "active" : ""}`} onClick={() => setTab("SKB")}>Tryout SKB</button>
          </div>
          <button className="btn btn-accent" onClick={() => setDrawerOpen(o => !o)}>Catat hasil tryout</button>
        </div>
      </div>

      <div className={`drawer-panel ${drawerOpen ? "open" : ""}`} data-od-id="tryout-add-drawer">
        <div className="card-head" style={{ marginBottom: 12 }}>
          <h2 className="card-title">{tab === "SKD" ? "Catat Hasil Tryout SKD" : "Catat Hasil Tryout SKB Prakom"}</h2>
          <button className="btn btn-xs btn-ghost" onClick={() => setDrawerOpen(false)}>Tutup</button>
        </div>

        {tab === "SKD" ? (
          <>
            <div className="form-grid">
              <div><label>Tanggal</label><input type="date" value={skdForm.date} onChange={e => setSkdForm({ ...skdForm, date: e.target.value })} /></div>
              <div><label>Platform / Paket</label><input type="text" value={skdForm.platform} onChange={e => setSkdForm({ ...skdForm, platform: e.target.value })} placeholder="tryoutCASN TO #1 / CAT BKN" /></div>
              <div><label>TWK (PG 65 / Maks 150)</label><input type="number" min="0" max="150" value={skdForm.twk} onChange={e => setSkdForm({ ...skdForm, twk: e.target.value })} placeholder="0–150" /></div>
              <div><label>TIU (PG 80 / Maks 175)</label><input type="number" min="0" max="175" value={skdForm.tiu} onChange={e => setSkdForm({ ...skdForm, tiu: e.target.value })} placeholder="0–175" /></div>
              <div><label>TKP (PG 166 / Maks 225)</label><input type="number" min="0" max="225" value={skdForm.tkp} onChange={e => setSkdForm({ ...skdForm, tkp: e.target.value })} placeholder="0–225" /></div>
              <div><label>Sisa Waktu (Menit)</label><input type="number" min="0" max="100" value={skdForm.left} onChange={e => setSkdForm({ ...skdForm, left: e.target.value })} placeholder="5" /></div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 220 }}>
                <label>Catatan Evaluasi</label>
                <input type="text" value={skdForm.note} onChange={e => setSkdForm({ ...skdForm, note: e.target.value })} placeholder="Sub-materi terlemah atau kendala waktu..." />
              </div>
              <button className="btn btn-ink" onClick={handleSaveSkd}>Simpan tryout SKD</button>
            </div>
          </>
        ) : (
          <>
            <div className="form-grid">
              <div><label>Tanggal</label><input type="date" value={skbForm.date} onChange={e => setSkbForm({ ...skbForm, date: e.target.value })} /></div>
              <div><label>Platform / Paket</label><input type="text" value={skbForm.platform} onChange={e => setSkbForm({ ...skbForm, platform: e.target.value })} placeholder="Vello School / Get ASN TO #1" /></div>
              <div><label>Jumlah Benar (dari 100)</label><input type="number" min="0" max="100" value={skbForm.correct} onChange={e => setSkbForm({ ...skbForm, correct: e.target.value })} placeholder="0–100" /></div>
              <div><label>Sisa Waktu (Menit)</label><input type="number" min="0" max="90" value={skbForm.left} onChange={e => setSkbForm({ ...skbForm, left: e.target.value })} placeholder="12" /></div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 220 }}>
                <label>Catatan Materi Lemah SKB</label>
                <input type="text" value={skbForm.note} onChange={e => setSkbForm({ ...skbForm, note: e.target.value })} placeholder="COBIT, PermenPAN-RB 32/2020..." />
              </div>
              <button className="btn btn-ink" onClick={handleSaveSkb}>Simpan tryout SKB</button>
            </div>
          </>
        )}
      </div>

      {/* Integration Bar */}
      <div className="card" style={{ marginBottom: 16, padding: "14px 18px" }} data-od-id="tryout-integration">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div>
            <div className="kpi-label">{isLive ? "ESTIMASI NILAI INTEGRASI (TO TERAKHIR)" : "SIMULASI NILAI INTEGRASI (CONTOH SKD 450 + SKB 400)"}</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 3 }}>
              SKD 40%: <b>{s40}</b> ({skdScore}/550) &nbsp;+&nbsp; SKB 60%: <b>{s60}</b> ({skbScore}/500)
            </div>
          </div>
          <span className="pill pill-success" style={{ fontFamily: "var(--font-mono)", fontSize: 13.5, padding: "4px 12px" }}>{totalFin} / 100</span>
        </div>
      </div>

      <div className="card" data-od-id="tryout-history">
        <div className="card-head">
          <div>
            <h2 className="card-title">{tab === "SKD" ? "Riwayat Tryout SKD (110 Soal · 100 Menit)" : "Riwayat Tryout SKB Prakom (100 Soal · 90 Menit)"}</h2>
            <div className="card-sub">
              {tab === "SKD"
                ? state.skdTryouts.length
                  ? `${state.skdTryouts.length} tryout · Rata-rata: ${Math.round(state.skdTryouts.reduce((a, b) => a + b.total, 0) / state.skdTryouts.length)} · Tertinggi: ${Math.max(...state.skdTryouts.map(t => t.total))}`
                  : "Belum ada data"
                : state.skbTryouts.length
                  ? `${state.skbTryouts.length} tryout · Rata-rata: ${Math.round(state.skbTryouts.reduce((a, b) => a + b.score, 0) / state.skbTryouts.length)}/500`
                  : "Belum ada data"}
            </div>
          </div>
        </div>

        <div className="table-wrap">
          {tab === "SKD" ? (
            !state.skdTryouts.length ? (
              <div className="empty-state">Belum ada riwayat Tryout SKD. Jalankan <b>Simulasi CAT</b> atau klik <b>Catat hasil tryout</b>.</div>
            ) : (
              <table>
                <thead>
                  <tr><th>#</th><th>Tanggal</th><th>Platform</th><th>TWK</th><th>TIU</th><th>TKP</th><th>Total</th><th>Sisa</th><th>Status</th><th>Catatan</th><th /></tr>
                </thead>
                <tbody>
                  {state.skdTryouts.map((t, i) => (
                    <tr key={t.id}>
                      <td><b>#{i + 1}</b></td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{t.date}</td>
                      <td>{t.platform}</td>
                      <td style={{ color: t.twk < 65 ? "var(--danger)" : "inherit" }}>{t.twk}</td>
                      <td style={{ color: t.tiu < 80 ? "var(--danger)" : "inherit" }}>{t.tiu}</td>
                      <td style={{ color: t.tkp < 166 ? "var(--danger)" : "inherit" }}>{t.tkp}</td>
                      <td><b style={{ color: t.total >= 445 ? "var(--success)" : "var(--text-primary)" }}>{t.total}</b></td>
                      <td>{t.left}m</td>
                      <td>
                        {t.passPG ? (
                          <span className={`pill ${t.total >= 445 ? "pill-success" : "pill-ink"}`}>{t.total >= 445 ? "Target" : "Lulus PG"}</span>
                        ) : (
                          <span className="pill pill-danger">Gugur PG</span>
                        )}
                      </td>
                      <td style={{ maxWidth: 220, fontSize: 12, color: "var(--text-secondary)" }}>{t.note || "—"}</td>
                      <td><button className="btn btn-xs btn-ghost" onClick={() => removeSkdTryout(t.id)} title="Hapus">×</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : !state.skbTryouts.length ? (
            <div className="empty-state">Belum ada riwayat Tryout SKB. Coba paket <b>Simulasi SKB Prakom (50 soal)</b> di menu Simulasi CAT.</div>
          ) : (
            <table>
              <thead><tr><th>#</th><th>Tanggal</th><th>Platform</th><th>Benar</th><th>Skor (/500)</th><th>Sisa</th><th>Catatan</th><th /></tr></thead>
              <tbody>
                {state.skbTryouts.map((t, i) => (
                  <tr key={t.id}>
                    <td><b>#{i + 1}</b></td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{t.date}</td>
                    <td>{t.platform}</td>
                    <td>{t.correct}/100</td>
                    <td><b style={{ color: "var(--success)" }}>{t.score}</b></td>
                    <td>{t.left}m</td>
                    <td style={{ fontSize: 12, color: "var(--text-secondary)" }}>{t.note || "—"}</td>
                    <td><button className="btn btn-xs btn-ghost" onClick={() => removeSkbTryout(t.id)} title="Hapus">×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
