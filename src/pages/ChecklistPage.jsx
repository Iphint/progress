import React, { useState } from "react";
import { useTracker } from "../context/TrackerContext";
import { GROUP_META } from "../data/defaults";

export default function ChecklistPage() {
  const { state, toggleChecklist, addChecklistTask, removeChecklistTask, showToast } = useTracker();
  const [activePhase, setActivePhase] = useState("fase0");
  const [statusFilter, setStatusFilter] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newGroup, setNewGroup] = useState("fase0");
  const [newTitle, setNewTitle] = useState("");

  const handleAdd = () => {
    if (!newTitle.trim()) {
      showToast("Isi judul tugas dulu");
      return;
    }
    addChecklistTask(newGroup, newTitle.trim());
    setNewTitle("");
    setActivePhase(newGroup);
    setDrawerOpen(false);
  };

  const keys = ["all", ...Object.keys(GROUP_META)];
  const groupsToShow = activePhase === "all" ? Object.keys(GROUP_META) : [activePhase];

  return (
    <section className="view active" data-od-id="view-checklist">
      <div className="page-head" data-od-id="checklist-header">
        <div>
          <h1>Jadwal &amp; Checklist</h1>
          <p>Ritme harian ramah guru SPINS &amp; Algonova: 75–90 menit hari kerja · Full Tryout akhir pekan</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-accent" onClick={() => setDrawerOpen(o => !o)}>Tambah target</button>
        </div>
      </div>

      <div className={`drawer-panel ${drawerOpen ? "open" : ""}`} data-od-id="checklist-add-drawer">
        <div className="card-head" style={{ marginBottom: 10 }}>
          <h2 className="card-title">Tambah Target Checklist</h2>
          <button className="btn btn-xs btn-ghost" onClick={() => setDrawerOpen(false)}>Tutup</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end" }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <label>Fase / Minggu</label>
            <select value={newGroup} onChange={e => setNewGroup(e.target.value)}>
              {Object.entries(GROUP_META).map(([k, v]) => (
                <option key={k} value={k}>{v.short}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 2, minWidth: 240 }}>
            <label>Judul Tugas</label>
            <input
              type="text"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleAdd()}
              placeholder="Contoh: Drilling 25 soal Kecukupan Data TIU"
            />
          </div>
          <button className="btn btn-ink" onClick={handleAdd}>Simpan target</button>
        </div>
      </div>

      <div className="routine-strip" data-od-id="checklist-routine">
        <div className="routine-cell">
          <div className="kpi-label">PAGI SEBELUM SPINS · 30 MNT</div>
          <div style={{ fontSize: 12.5, marginTop: 4, color: "var(--text-secondary)" }}>1 video konsep TWK atau pola TKP saat fokus masih bersih.</div>
        </div>
        <div className="routine-cell">
          <div className="kpi-label">SELA JAM KOSONG · 15 MNT</div>
          <div style={{ fontSize: 12.5, marginTop: 4, color: "var(--text-secondary)" }}>Drill 15 soal kilat di Simulasi CAT untuk menjaga ritme.</div>
        </div>
        <div className="routine-cell">
          <div className="kpi-label">MALAM SETELAH ALGONOVA · 45–60 MNT</div>
          <div style={{ fontSize: 12.5, marginTop: 4, color: "var(--text-secondary)" }}>Drilling berwaktu + bedah di Riset Soal &amp; Error Log.</div>
        </div>
      </div>

      <div className="sub-bar" data-od-id="checklist-filters">
        <div className="phase-pills">
          {keys.map(k => (
            <button
              key={k}
              className={`phase-pill ${activePhase === k ? "active" : ""}`}
              onClick={() => setActivePhase(k)}
            >
              {k === "all" ? "Semua Fase" : GROUP_META[k].short}
            </button>
          ))}
        </div>
        <div className="segmented">
          {[["all", "Semua"], ["todo", "Belum"], ["done", "Selesai"]].map(([val, lbl]) => (
            <button key={val} className={`seg-btn ${statusFilter === val ? "active" : ""}`} onClick={() => setStatusFilter(val)}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div data-od-id="checklist-items">
        {groupsToShow.map(g => {
          const allItems = state.checklist.filter(c => c.group === g);
          const doneCount = allItems.filter(c => c.done).length;
          const pct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;
          const visible = allItems.filter(c => statusFilter === "all" || (statusFilter === "done" ? c.done : !c.done));
          if (!visible.length && activePhase === "all") return null;

          return (
            <div className="card" style={{ marginBottom: 14 }} key={g}>
              <div className="card-head" style={{ marginBottom: 10 }}>
                <h2 className="card-title">{GROUP_META[g].label}</h2>
                <span className={`pill ${pct === 100 ? "pill-success" : "pill-neutral"}`}>{doneCount}/{allItems.length} · {pct}%</span>
              </div>
              <div className="progress-track" style={{ marginBottom: 10 }}>
                <div className={`progress-fill ${pct === 100 ? "success" : ""}`} style={{ width: `${pct}%` }} />
              </div>
              {visible.length ? visible.map(item => (
                <div className={`check-row ${item.done ? "done" : ""}`} key={item.id}>
                  <input type="checkbox" checked={item.done} onChange={() => toggleChecklist(item.id)} />
                  <div className="check-title">{item.title}</div>
                  {item.custom && (
                    <button className="btn btn-xs btn-ghost" onClick={() => removeChecklistTask(item.id)} title="Hapus">×</button>
                  )}
                </div>
              )) : (
                <div className="empty-state" style={{ padding: 16 }}>Tidak ada tugas pada filter status ini.</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
