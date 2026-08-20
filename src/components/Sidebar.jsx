import { IconBriefcase2, IconChartDots3, IconChecklist, IconHome2, IconMapRoute, IconSchool, IconSettings, IconWorld } from "@tabler/icons-react";
import { Brand } from "./Brand";

const items = [
  { id: "dashboard", label: "总览", icon: IconHome2 },
  { id: "route", label: "目标路径", icon: IconMapRoute },
  { id: "study", label: "国内升学", icon: IconSchool },
  { id: "overseas", label: "海外留学", icon: IconWorld },
  { id: "jobs", label: "就业机会", icon: IconBriefcase2 },
  { id: "tasks", label: "行动清单", icon: IconChecklist },
  { id: "data", label: "数据中心", icon: IconChartDots3 },
];

export function Sidebar({ profile, activeView, onNavigate, onOpenOnboarding, mobileOpen, onClose }) {
  return <aside className={`sidebar ${mobileOpen ? "is-open" : ""}`}>
    <div className="sidebar__head"><Brand /></div>
    <nav className="sidebar__nav" aria-label="主要导航">
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id || (activeView === "year" && item.id === "route");
        return <button key={item.id} type="button" className={`nav-item ${active ? "is-active" : ""}`} onClick={() => { onNavigate(item.id); onClose(); }}><Icon size={21} stroke={1.7} aria-hidden="true" /><span>{item.label}</span></button>;
      })}
    </nav>
    <div className="sidebar__footer">
      <button type="button" className="profile-button" onClick={onOpenOnboarding}>
        <img src="/assets/eddie-avatar.png" alt={`${profile.nickname} 的头像`} />
        <span><strong>{profile.nickname}</strong><small>{profile.cohort}级 · {profile.major}</small></span>
        <IconSettings size={18} aria-hidden="true" />
      </button>
      <p>Never be shame of trying<br />- Taylor Swift</p>
    </div>
  </aside>;
}
