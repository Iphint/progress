import React, { useRef } from "react";
import { useTracker, daysUntil } from "../context/TrackerContext";
import { ROADMAP_CHAPTERS } from "../data/roadmap";
import { STUDY_MODULES } from "../data/studyModules";
import {
  IconDashboard,
  IconRoadmap,
  IconModules,
  IconChecklist,
  IconSyllabus,
  IconTryout,
  IconSimulator,
  IconResearch,
  IconErrorLog,
  IconReferences
} from "./Icons";

export default function Sidebar({ activeView, onSelectView, mobileOpen, onCloseMobile }) {
  const { state, roadmapProgress, moduleProgress, totalBankCount, toggleTheme, exportJSON, importJSON, exportMarkdown } = useTracker();
  const fileRef = useRef(null);

  const doneCl = state.checklist.filter(c => c.done).length;
  const clPct = Math.round((doneCl / (state.checklist.length || 1)) * 100);
  const doneCh = ROADMAP_CHAPTERS.filter(ch => !!roadmapProgress?.completed?.[ch.id]).length;
  const doneMod = STUDY_MODULES.filter(m => !!moduleProgress?.completed?.[m.id]).length;
  const sylPts = state.syllabus.reduce((a, s) => a + s.level, 0);
  const sylPct = Math.round((sylPts / ((state.syllabus.length || 1) * 2)) * 100);
  const toCount = state.skdTryouts.length + state.skbTryouts.length;
  const openErr = state.errorLogs.filter(e => !e.mastered).length;

  const skdDays = daysUntil("2027-02-02");
  const skdFmt = skdDays > 0 ? `H-${skdDays}` : skdDays === 0 ? "Hari Ini" : `H+${Math.abs(skdDays)}`;

  const sections = [
    {
      label: "Utama",
      items: [
        { id: "dashboard", label: "Dashboard", icon: <IconDashboard />, kbd: "1" },
        { id: "roadmap", label: "Roadmap Belajar", icon: <IconRoadmap />, badge: `${doneCh}/${ROADMAP_CHAPTERS.length}`, kbd: "2" },
        { id: "modules", label: "Modul & PDF", icon: <IconModules />, badge: `${doneMod}/${STUDY_MODULES.length}`, kbd: "3" },
        { id: "checklist", label: "Jadwal & Checklist", icon: <IconChecklist />, badge: `${clPct}%`, kbd: "4" }
      ]
    },
    {
      label: "Persiapan Tes",
      items: [
        { id: "syllabus", label: "Kisi-Kisi SKD & SKB", icon: <IconSyllabus />, badge: `${sylPct}%`, kbd: "5" },
        { id: "tryout", label: "Tryout Tracker", icon: <IconTryout />, badge: String(toCount), kbd: "6" },
        { id: "simulator", label: "Simulasi CAT", icon: <IconSimulator />, badge: String(totalBankCount), kbd: "7" },
        { id: "research", label: "Riset Soal & Bedah", icon: <IconResearch />, kbd: "8" },
        { id: "errorlog", label: "Error Log & Review", icon: <IconErrorLog />, badge: String(openErr), kbd: "9" }
      ]
    },
    {
      label: "Sumber Daya",
      items: [
        { id: "references", label: "Referensi & Strategi", icon: <IconReferences />, kbd: "0" }
      ]
    }
  ];

  return (
    <>
      <div className={`sidebar-backdrop ${mobileOpen ? "open" : ""}`} onClick={onCloseMobile} />
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`} data-od-id="sidebar-nav">
        <div className="sidebar-brand">
          <div className="brand-mark">CP</div>
          <div>
            <div className="brand-title">CPNS 2026 Desk</div>
            <div className="brand-sub">Prakom · Kemenkum Kanwil</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Menu Utama">
          {sections.map(sec => (
            <React.Fragment key={sec.label}>
              <div className="nav-section-label">{sec.label}</div>
              {sec.items.map(it => (
                <button
                  key={it.id}
                  className={`nav-item ${activeView === it.id ? "active" : ""}`}
                  onClick={() => onSelectView(it.id)}
                >
                  {it.icon}
                  <span>{it.label}</span>
                  <span className="nav-meta">
                    {it.badge !== undefined && <span className="nav-badge">{it.badge}</span>}
                    <kbd className="nav-kbd">{it.kbd}</kbd>
                  </span>
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>

        <div className="sidebar-footer" data-od-id="sidebar-footer">
          <div className="sidebar-status">
            <span>Target SKD · 2 Feb</span>
            <strong>{skdFmt}</strong>
          </div>
          <div className="sidebar-footer-actions">
            <button className="btn btn-xs" onClick={toggleTheme} title="Pintasan: T">
              {state.theme === "dark" ? "Mode Terang" : "Mode Gelap"}
            </button>
            <button className="btn btn-xs" onClick={exportJSON} title="Unduh Backup JSON">Backup</button>
            <button className="btn btn-xs" onClick={() => fileRef.current?.click()} title="Pulihkan JSON">Restore</button>
            <button className="btn btn-xs" onClick={exportMarkdown} title="Export Laporan Review">Export MD</button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".json"
            style={{ display: "none" }}
            onChange={e => {
              importJSON(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </aside>
    </>
  );
}
