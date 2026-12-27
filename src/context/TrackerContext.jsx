import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { STORAGE_KEY, buildDefaultState } from "../data/defaults";
import { BANK_TWK } from "../data/bankTwk";
import { BANK_TIU } from "../data/bankTiu";
import { BANK_TKP } from "../data/bankTkp";
import { BANK_SKB } from "../data/bankSkb";

const CUSTOM_BANK_KEY = "cpns2026_custom_bank_v1";
const RESEARCH_META_KEY = "cpns2026_research_meta_v1";
const ROADMAP_KEY = "cpns2026_roadmap_v1";
const MODULES_KEY = "cpns2026_modules_v1";

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function daysUntil(dateStr) {
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = dateStr.split("-").map(Number);
  return Math.ceil((new Date(y, m - 1, d) - todayMid) / 86400000);
}

export function calcStreak(state) {
  const dates = new Set((state.studyLogs || []).map(l => l.date));
  (state.skdTryouts || []).forEach(t => dates.add(t.date));
  (state.skbTryouts || []).forEach(t => dates.add(t.date));
  if (!dates.size) return 0;
  let streak = 0;
  const cur = new Date();
  cur.setHours(0, 0, 0, 0);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  if (!dates.has(iso(cur))) cur.setDate(cur.getDate() - 1);
  while (dates.has(iso(cur))) {
    streak++;
    cur.setDate(cur.getDate() - 1);
  }
  return streak;
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...buildDefaultState(), ...JSON.parse(raw) } : buildDefaultState();
  } catch {
    return buildDefaultState();
  }
}

function loadCustomBank() {
  try {
    const raw = localStorage.getItem(CUSTOM_BANK_KEY);
    return raw ? JSON.parse(raw) : { TWK: [], TIU: [], TKP: [], SKB: [] };
  } catch {
    return { TWK: [], TIU: [], TKP: [], SKB: [] };
  }
}

function loadResearchMeta() {
  try {
    const raw = localStorage.getItem(RESEARCH_META_KEY);
    return raw ? JSON.parse(raw) : { bookmarks: {}, notes: {} };
  } catch {
    return { bookmarks: {}, notes: {} };
  }
}

function loadRoadmapProgress() {
  try {
    const raw = localStorage.getItem(ROADMAP_KEY);
    return raw ? JSON.parse(raw) : { steps: {}, completed: {}, reviews: {} };
  } catch {
    return { steps: {}, completed: {}, reviews: {} };
  }
}

function loadModuleProgress() {
  try {
    const raw = localStorage.getItem(MODULES_KEY);
    return raw ? JSON.parse(raw) : { completed: {}, quizScores: {}, notes: {} };
  } catch {
    return { completed: {}, quizScores: {}, notes: {} };
  }
}

const TrackerContext = createContext(null);

export function TrackerProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [customBank, setCustomBank] = useState(loadCustomBank);
  const [researchMeta, setResearchMeta] = useState(loadResearchMeta);
  const [roadmapProgress, setRoadmapProgress] = useState(loadRoadmapProgress);
  const [moduleProgress, setModuleProgress] = useState(loadModuleProgress);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback(msg => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(window._cpnsReactToast);
    window._cpnsReactToast = setTimeout(() => setToastVisible(false), 2400);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem(CUSTOM_BANK_KEY, JSON.stringify(customBank));
  }, [customBank]);

  useEffect(() => {
    localStorage.setItem(RESEARCH_META_KEY, JSON.stringify(researchMeta));
  }, [researchMeta]);

  useEffect(() => {
    localStorage.setItem(ROADMAP_KEY, JSON.stringify(roadmapProgress));
  }, [roadmapProgress]);

  useEffect(() => {
    localStorage.setItem(MODULES_KEY, JSON.stringify(moduleProgress));
  }, [moduleProgress]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
  }, [state.theme]);

  const allQuestions = useMemo(() => ({
    TWK: [...BANK_TWK, ...(customBank.TWK || [])],
    TIU: [...BANK_TIU, ...(customBank.TIU || [])],
    TKP: [...BANK_TKP, ...(customBank.TKP || [])],
    SKB: [...BANK_SKB, ...(customBank.SKB || [])]
  }), [customBank]);

  const totalBankCount = useMemo(
    () => allQuestions.TWK.length + allQuestions.TIU.length + allQuestions.TKP.length + allQuestions.SKB.length,
    [allQuestions]
  );

  const toggleTheme = useCallback(() => {
    setState(prev => ({ ...prev, theme: prev.theme === "dark" ? "light" : "dark" }));
  }, []);

  const addStudyLog = useCallback((minutes, topic) => {
    setState(prev => ({
      ...prev,
      studyLogs: [...prev.studyLogs, { date: todayISO(), minutes, topic }]
    }));
  }, []);

  const deleteStudyLog = useCallback(idx => {
    setState(prev => ({
      ...prev,
      studyLogs: prev.studyLogs.filter((_, i) => i !== idx)
    }));
  }, []);

  const saveReflection = useCallback(text => {
    setState(prev => ({ ...prev, reflection: text.trim() }));
    showToast("Refleksi mingguan tersimpan");
  }, [showToast]);

  const toggleChecklist = useCallback(id => {
    setState(prev => ({
      ...prev,
      checklist: prev.checklist.map(c => (c.id === id ? { ...c, done: !c.done } : c))
    }));
  }, []);

  const addChecklistTask = useCallback((group, title) => {
    setState(prev => ({
      ...prev,
      checklist: [...prev.checklist, { id: "u_" + Date.now(), group, title, done: false, custom: true }]
    }));
    showToast("Target ditambahkan ke checklist");
  }, [showToast]);

  const removeChecklistTask = useCallback(id => {
    setState(prev => ({ ...prev, checklist: prev.checklist.filter(c => c.id !== id) }));
  }, []);

  const setSyllabusLevel = useCallback((id, level) => {
    setState(prev => ({
      ...prev,
      syllabus: prev.syllabus.map(s => (s.id === id ? { ...s, level } : s))
    }));
  }, []);

  const updateSyllabusNote = useCallback((id, note) => {
    setState(prev => ({
      ...prev,
      syllabus: prev.syllabus.map(s => (s.id === id ? { ...s, note } : s))
    }));
  }, []);

  const addSkdTryout = useCallback(entry => {
    setState(prev => ({
      ...prev,
      skdTryouts: [...prev.skdTryouts, { id: "skd_" + Date.now(), ...entry }]
    }));
  }, []);

  const removeSkdTryout = useCallback(id => {
    setState(prev => ({ ...prev, skdTryouts: prev.skdTryouts.filter(t => t.id !== id) }));
  }, []);

  const addSkbTryout = useCallback(entry => {
    setState(prev => ({
      ...prev,
      skbTryouts: [...prev.skbTryouts, { id: "skb_" + Date.now(), ...entry }]
    }));
  }, []);

  const removeSkbTryout = useCallback(id => {
    setState(prev => ({ ...prev, skbTryouts: prev.skbTryouts.filter(t => t.id !== id) }));
  }, []);

  const addErrorLog = useCallback(entry => {
    setState(prev => ({
      ...prev,
      errorLogs: [
        { id: "err_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), date: todayISO(), mastered: false, ...entry },
        ...prev.errorLogs
      ]
    }));
  }, []);

  const toggleErrorMastered = useCallback(id => {
    setState(prev => ({
      ...prev,
      errorLogs: prev.errorLogs.map(e => (e.id === id ? { ...e, mastered: !e.mastered } : e))
    }));
  }, []);

  const removeErrorLog = useCallback(id => {
    setState(prev => ({ ...prev, errorLogs: prev.errorLogs.filter(e => e.id !== id) }));
  }, []);

  const toggleBookmark = useCallback(qId => {
    setResearchMeta(prev => {
      const next = { ...prev.bookmarks };
      if (next[qId]) delete next[qId];
      else next[qId] = true;
      return { ...prev, bookmarks: next };
    });
  }, []);

  const saveQuestionNote = useCallback((qId, note) => {
    setResearchMeta(prev => ({
      ...prev,
      notes: { ...prev.notes, [qId]: note }
    }));
  }, []);

  const toggleRoadmapStep = useCallback(stepId => {
    setRoadmapProgress(prev => {
      const nextSteps = { ...(prev.steps || {}) };
      if (nextSteps[stepId]) delete nextSteps[stepId];
      else nextSteps[stepId] = true;
      return { ...prev, steps: nextSteps };
    });
  }, []);

  const setRoadmapChapterDone = useCallback((chapterId, done, stepIds = []) => {
    setRoadmapProgress(prev => {
      const nextCompleted = { ...(prev.completed || {}) };
      const nextSteps = { ...(prev.steps || {}) };
      if (done) {
        nextCompleted[chapterId] = todayISO();
        stepIds.forEach(sid => { nextSteps[sid] = true; });
      } else {
        delete nextCompleted[chapterId];
      }
      return { ...prev, completed: nextCompleted, steps: nextSteps };
    });
  }, []);

  const saveRoadmapReview = useCallback((chapterId, patch) => {
    setRoadmapProgress(prev => ({
      ...prev,
      reviews: {
        ...(prev.reviews || {}),
        [chapterId]: {
          ...(prev.reviews?.[chapterId] || {}),
          ...patch,
          updatedAt: todayISO()
        }
      }
    }));
  }, []);

  const setModuleDone = useCallback((modId, done) => {
    setModuleProgress(prev => {
      const next = { ...(prev.completed || {}) };
      if (done) next[modId] = todayISO();
      else delete next[modId];
      return { ...prev, completed: next };
    });
  }, []);

  const saveModuleQuiz = useCallback((modId, right, total) => {
    setModuleProgress(prev => ({
      ...prev,
      quizScores: {
        ...(prev.quizScores || {}),
        [modId]: { right, total, date: todayISO() }
      }
    }));
  }, []);

  const saveModuleNote = useCallback((modId, note) => {
    setModuleProgress(prev => ({
      ...prev,
      notes: { ...(prev.notes || {}), [modId]: note }
    }));
  }, []);

  const importCustomBank = useCallback(file => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        let added = 0;
        setCustomBank(prev => {
          const next = {
            TWK: [...(prev.TWK || [])],
            TIU: [...(prev.TIU || [])],
            TKP: [...(prev.TKP || [])],
            SKB: [...(prev.SKB || [])]
          };
          ["TWK", "TIU", "TKP", "SKB"].forEach(sub => {
            if (Array.isArray(parsed[sub])) {
              parsed[sub].forEach(item => {
                if (item.q && Array.isArray(item.opts) && item.opts.length === 5) {
                  next[sub].push({
                    id: `cust_${sub}_${Date.now()}_${added}`,
                    subtest: sub,
                    topic: item.topic || sub,
                    source: item.source || "Import JSON",
                    ...item
                  });
                  added++;
                }
              });
            }
          });
          if (!added) throw new Error("empty");
          return next;
        });
        showToast(`Berhasil menambahkan soal baru ke bank simulasi!`);
      } catch {
        showToast("Format JSON bank soal tidak valid");
      }
    };
    reader.readAsText(file);
  }, [showToast]);

  const exportJSON = useCallback(() => {
    const payload = { ...state, researchMeta, customBank, roadmapProgress, moduleProgress };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `CPNS_Tracker_Backup_${todayISO()}.json`;
    a.click();
    showToast("Backup JSON diunduh");
  }, [state, researchMeta, customBank, roadmapProgress, moduleProgress, showToast]);

  const importJSON = useCallback(file => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.checklist || !parsed.syllabus) throw new Error();
        const { researchMeta: rm, customBank: cb, roadmapProgress: rp, moduleProgress: mp, ...core } = parsed;
        setState({ ...buildDefaultState(), ...core });
        if (rm) setResearchMeta(rm);
        if (cb) setCustomBank(cb);
        if (rp) setRoadmapProgress(rp);
        if (mp) setModuleProgress(mp);
        showToast("Data backup berhasil dipulihkan");
      } catch {
        showToast("File backup JSON tidak valid");
      }
    };
    reader.readAsText(file);
  }, [showToast]);

  const exportMarkdown = useCallback(() => {
    const doneCl = state.checklist.filter(c => c.done).length;
    const totalMin = state.studyLogs.reduce((a, l) => a + (Number(l.minutes) || 0), 0);
    let md = `# Laporan Review Progres CPNS 2026 (${todayISO()})\n`;
    md += `**Pelamar:** Muhammad Arifin · **Formasi:** Pranata Komputer Ahli Pertama — Kemenkum (Kanwil)\n\n`;
    md += `- **Checklist:** ${doneCl}/${state.checklist.length}\n`;
    md += `- **Total Belajar:** ${(totalMin / 60).toFixed(1)} jam (${state.studyLogs.length} sesi)\n`;
    md += `- **Streak:** ${calcStreak(state)} hari\n\n`;
    md += `## Riwayat Tryout SKD\n`;
    if (!state.skdTryouts.length) md += `_Belum ada tryout SKD._\n\n`;
    else {
      md += `| # | Tanggal | Platform | TWK | TIU | TKP | Total | Status | Catatan |\n|---:|---|---|---:|---:|---:|---:|---|---|\n`;
      state.skdTryouts.forEach((t, i) => {
        md += `| ${i + 1} | ${t.date} | ${t.platform} | ${t.twk} | ${t.tiu} | ${t.tkp} | **${t.total}** | ${t.passPG ? "Lulus PG" : "Gugur PG"} | ${t.note || "-"} |\n`;
      });
      md += `\n`;
    }
    const open = state.errorLogs.filter(e => !e.mastered);
    md += `## Error Log Terbuka (${open.length})\n`;
    if (!open.length) md += `_Semua error log sudah dikuasai._\n\n`;
    else open.forEach(e => { md += `- **[${e.subtest} · ${e.cause}] ${e.topic}:** ${e.lesson}\n`; });
    if (state.reflection) md += `\n## Refleksi Mingguan\n${state.reflection}\n`;

    const blob = new Blob([md], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Review_CPNS_${todayISO()}.md`;
    a.click();
    showToast("Laporan Review (.md) diunduh");
  }, [state, showToast]);

  const resetAll = useCallback(() => {
    if (!confirm("Yakin reset seluruh data progres, tryout, dan error log?")) return;
    setState(buildDefaultState());
    setResearchMeta({ bookmarks: {}, notes: {} });
    setRoadmapProgress({ steps: {}, completed: {}, reviews: {} });
    setModuleProgress({ completed: {}, quizScores: {}, notes: {} });
    showToast("Semua data telah direset");
  }, [showToast]);

  const value = {
    state,
    allQuestions,
    totalBankCount,
    researchMeta,
    roadmapProgress,
    moduleProgress,
    toastMsg,
    toastVisible,
    showToast,
    toggleTheme,
    addStudyLog,
    deleteStudyLog,
    saveReflection,
    toggleChecklist,
    addChecklistTask,
    removeChecklistTask,
    setSyllabusLevel,
    updateSyllabusNote,
    addSkdTryout,
    removeSkdTryout,
    addSkbTryout,
    removeSkbTryout,
    addErrorLog,
    toggleErrorMastered,
    removeErrorLog,
    toggleBookmark,
    saveQuestionNote,
    toggleRoadmapStep,
    setRoadmapChapterDone,
    saveRoadmapReview,
    setModuleDone,
    saveModuleQuiz,
    saveModuleNote,
    importCustomBank,
    exportJSON,
    importJSON,
    exportMarkdown,
    resetAll
  };

  return <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>;
}

export function useTracker() {
  return useContext(TrackerContext);
}
