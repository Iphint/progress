import React, { useEffect, useState, useRef } from "react";
import { useTracker, daysUntil } from "./context/TrackerContext";
import Sidebar from "./components/Sidebar";
import Toast from "./components/Toast";
import { IconMenu } from "./components/Icons";
import DashboardPage from "./pages/DashboardPage";
import RoadmapPage from "./pages/RoadmapPage";
import ModulesPage from "./pages/ModulesPage";
import ChecklistPage from "./pages/ChecklistPage";
import SyllabusPage from "./pages/SyllabusPage";
import TryoutPage from "./pages/TryoutPage";
import SimulatorPage from "./pages/SimulatorPage";
import ResearchPage from "./pages/ResearchPage";
import ErrorLogPage from "./pages/ErrorLogPage";
import ReferencesPage from "./pages/ReferencesPage";

const KEY_TO_VIEW = {
  "1": "dashboard",
  "2": "roadmap",
  "3": "modules",
  "4": "checklist",
  "5": "syllabus",
  "6": "tryout",
  "7": "simulator",
  "8": "research",
  "9": "errorlog",
  "0": "references"
};

export default function App() {
  const { toggleTheme } = useTracker();
  const [activeView, setActiveView] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openTryoutDrawerSignal, setOpenTryoutDrawerSignal] = useState(0);
  const [simLaunchRequest, setSimLaunchRequest] = useState(null);
  const [researchContext, setResearchContext] = useState(null);
  const [targetModuleId, setTargetModuleId] = useState(null);
  const [autoFlashSignal, setAutoFlashSignal] = useState(0);
  const examActiveRef = useRef(false);

  const selectView = viewId => {
    setActiveView(viewId);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const goTryoutAndOpen = () => {
    setOpenTryoutDrawerSignal(n => n + 1);
    selectView("tryout");
  };

  const executeSimulatorPreset = presetId => {
    setSimLaunchRequest({ presetId, ts: Date.now() });
    selectView("simulator");
  };

  const openQuestionInResearch = qId => {
    setResearchContext({ questionId: qId, ts: Date.now() });
    selectView("research");
  };

  const openResearchWithContext = ctx => {
    setResearchContext({ ...ctx, ts: Date.now() });
    selectView("research");
  };

  const openStudyModule = modId => {
    setTargetModuleId(modId);
    selectView("modules");
  };

  const openErrorLogFlashcard = () => {
    setAutoFlashSignal(n => n + 1);
    selectView("errorlog");
  };

  useEffect(() => {
    const onKeyDown = e => {
      const tag = e.target?.tagName?.toLowerCase() || "";
      if (tag === "input" || tag === "textarea" || tag === "select" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (examActiveRef.current && activeView === "simulator") return;
      if (e.key in KEY_TO_VIEW) {
        selectView(KEY_TO_VIEW[e.key]);
      } else if (e.key.toLowerCase() === "t") {
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeView, toggleTheme]);

  const skdDays = daysUntil("2027-02-02");
  const skdLabel = skdDays > 0 ? `H-${skdDays}` : skdDays === 0 ? "Hari Ini" : `H+${Math.abs(skdDays)}`;

  return (
    <div className="layout">
      <Sidebar
        activeView={activeView}
        onSelectView={selectView}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="main-wrap">
        <div className="mobile-bar" data-od-id="mobile-topbar">
          <button className="btn btn-sm" onClick={() => setMobileOpen(true)}>
            <IconMenu />
            Menu
          </button>
          <div className="brand-title">CPNS 2026 Desk</div>
          <span className="pill pill-ink">SKD {skdLabel}</span>
        </div>

        <main className="main-content">
          {activeView === "dashboard" && <DashboardPage onGoTryout={goTryoutAndOpen} onGoView={selectView} />}
          {activeView === "roadmap" && (
            <RoadmapPage
              onExecuteSimulator={executeSimulatorPreset}
              onOpenResearch={openResearchWithContext}
              onOpenModule={openStudyModule}
              onOpenFlashcard={openErrorLogFlashcard}
              onGoView={selectView}
            />
          )}
          {activeView === "modules" && (
            <ModulesPage
              initialModuleId={targetModuleId}
              onExecuteSimulator={executeSimulatorPreset}
              onOpenResearch={openResearchWithContext}
            />
          )}
          {activeView === "checklist" && <ChecklistPage />}
          {activeView === "syllabus" && <SyllabusPage />}
          {activeView === "tryout" && <TryoutPage openDrawerSignal={openTryoutDrawerSignal} />}
          {activeView === "simulator" && (
            <SimulatorPage
              onExamActiveChange={active => { examActiveRef.current = active; }}
              onOpenResearch={openQuestionInResearch}
              launchRequest={simLaunchRequest}
              onConsumeLaunch={() => setSimLaunchRequest(null)}
            />
          )}
          {activeView === "research" && <ResearchPage initialContext={researchContext} />}
          {activeView === "errorlog" && (
            <ErrorLogPage
              autoFlashSignal={autoFlashSignal}
              onConsumeFlash={() => setAutoFlashSignal(0)}
            />
          )}
          {activeView === "references" && <ReferencesPage />}
        </main>
      </div>

      <Toast />
    </div>
  );
}
