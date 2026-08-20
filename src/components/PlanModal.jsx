import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { IconAlertTriangle, IconArrowRight, IconCheck, IconDownload, IconSparkles, IconX } from "@tabler/icons-react";
import { buildPersonalPlan } from "../planningEngine";

export function PlanModal({ profile, onClose, onNavigate }) {
  const [status, setStatus] = useState("loading");
  const plan = useMemo(() => buildPersonalPlan(profile), [profile]);
  useEffect(() => { const timer = window.setTimeout(() => setStatus("ready"), 850); return () => window.clearTimeout(timer); }, [profile]);
  const download = () => {
    const content = [`# ${profile.nickname} 的 ClimbUp 方案`, "", `${profile.university} · ${profile.major} · ${profile.grade}`, "", `## 综合判断\n${plan.summary}`, "", `## 优势\n${plan.strengths.map((item) => `- ${item}`).join("\n")}`, "", `## 风险\n${plan.risks.map((item) => `- ${item}`).join("\n")}`, "", `## 未来12个月\n${plan.timeline.map((item) => `- ${item.period}｜${item.title}：${item.detail}`).join("\n")}`, "", `## 风险提醒\n${plan.warning}`].join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `ClimbUp-${profile.nickname}-plan.md`; anchor.click(); URL.revokeObjectURL(url);
  };
  return <div className="modal-layer" role="dialog" aria-modal="true" aria-label="ClimbUp 个人规划报告"><motion.div className="report-modal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
    <button type="button" className="modal-close" onClick={onClose} aria-label="关闭"><IconX /></button>
    {status === "loading" ? <div className="report-loading"><span><IconSparkles /></span><h2>正在生成你的 ClimbUp 方案</h2><p>分析 GPA、排名、语言、科研、项目、实习与目标方向...</p><div className="loading-track"><i /></div></div> : <><header><p className="eyebrow">PERSONAL GROWTH PLAN · {new Date().getFullYear()}</p><h1>{profile.nickname} 的 ClimbUp 方案</h1><p>{profile.university} · {profile.major} · {profile.grade}</p></header><div className="report-score-grid">{plan.priority.map((item) => <article key={item.id}><span>{item.label}</span><strong>{item.score}%</strong><div className="progress-track"><i style={{ width: `${item.score}%` }} /></div></article>)}</div><p className="report-lead">{plan.summary}</p><div className="report-summary"><article><span>你的优势</span><strong>{plan.strengths[0]}</strong><p>{plan.strengths.slice(1).join("；") || "继续保持稳定投入。"}</p></article><article><span>当前风险</span><strong>{plan.risks[0]}</strong><p>{plan.risks.slice(1).join("；") || "下一阶段重点是形成成果。"}</p></article></div><section><h3>未来 12 个月关键路线</h3><div className="report-timeline report-timeline--four">{plan.timeline.map((item) => <div key={item.period}><span>{item.period}</span><strong>{item.title}</strong><p>{item.detail}</p></div>)}</div></section><div className="risk-note"><IconAlertTriangle /><div><strong>动态风险提醒</strong><p>{plan.warning}</p></div></div><footer><span><IconCheck /> 报告由可解释的画像匹配规则生成</span><div className="report-actions"><button type="button" onClick={() => onNavigate(plan.priority[0].id === "career" ? "jobs" : plan.priority[0].id)}>{plan.priority[0].label}详情 <IconArrowRight /></button><button type="button" onClick={download}><IconDownload /> 导出报告</button></div></footer></>}
  </motion.div></div>;
}
