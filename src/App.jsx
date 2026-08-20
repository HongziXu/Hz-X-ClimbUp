import { useState } from "react";
import { IconMenu2, IconSparkles } from "@tabler/icons-react";
import { Dashboard } from "./components/Dashboard";
import { Sidebar } from "./components/Sidebar";
import { YearDetail } from "./components/YearDetail";
import { DataView, JobsView, OverseasView, RouteView, StudyView, TasksView } from "./components/PlanningViews";
import { Onboarding } from "./components/Onboarding";
import { PlanModal } from "./components/PlanModal";
import { todayTasks, userProfile } from "./data";
import { profileDefaults } from "./catalogData";

const defaultProfile = { ...userProfile, ...profileDefaults };

function loadProfile() {
  try {
    return { ...defaultProfile, ...JSON.parse(window.localStorage.getItem("climbup-profile") || "{}") };
  } catch {
    return defaultProfile;
  }
}

export function App() {
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedGrade, setSelectedGrade] = useState("freshman");
  const [tasks, setTasks] = useState(todayTasks);
  const [profile, setProfile] = useState(loadProfile);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const navigate = (view) => setActiveView(view);
  const openGrade = (id) => { setSelectedGrade(id); setActiveView("year"); };
  const toggleTask = (id) => setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  const saveProfile = (nextProfile) => {
    setProfile(nextProfile);
    window.localStorage.setItem("climbup-profile", JSON.stringify(nextProfile));
    setShowOnboarding(false);
    setActiveView("dashboard");
    setShowReport(true);
  };

  return (
    <div className="app-shell">
      <Sidebar profile={profile} activeView={activeView} onNavigate={navigate} onOpenOnboarding={() => setShowOnboarding(true)} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      {mobileOpen ? <button type="button" className="sidebar-backdrop" onClick={() => setMobileOpen(false)} aria-label="关闭导航" /> : null}
      <div className="app-stage">
        <div className="mobile-bar">
          <button type="button" onClick={() => setMobileOpen(true)} aria-label="打开导航"><IconMenu2 /></button>
          <strong>ClimbUp</strong>
          <button type="button" onClick={() => setShowReport(true)} aria-label="生成规划"><IconSparkles /></button>
        </div>
        {activeView === "dashboard" ? <Dashboard profile={profile} tasks={tasks} onToggleTask={toggleTask} onSelectGrade={openGrade} onNavigate={navigate} onGenerate={() => setShowReport(true)} /> : null}
        {activeView === "year" ? <YearDetail selectedId={selectedGrade} onSelect={setSelectedGrade} onBack={() => navigate("dashboard")} onGenerate={() => setShowReport(true)} /> : null}
        {activeView === "route" ? <RouteView onSelectGrade={openGrade} /> : null}
        {activeView === "study" ? <StudyView profile={profile} /> : null}
        {activeView === "overseas" ? <OverseasView profile={profile} /> : null}
        {activeView === "jobs" ? <JobsView profile={profile} /> : null}
        {activeView === "tasks" ? <TasksView tasks={tasks} onToggleTask={toggleTask} /> : null}
        {activeView === "data" ? <DataView /> : null}
      </div>
      {showOnboarding ? <Onboarding initialProfile={profile} onClose={() => setShowOnboarding(false)} onComplete={saveProfile} /> : null}
      {showReport ? <PlanModal profile={profile} onClose={() => setShowReport(false)} onNavigate={(view) => { setShowReport(false); navigate(view); }} /> : null}
    </div>
  );
}
