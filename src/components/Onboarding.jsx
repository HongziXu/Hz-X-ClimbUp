import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconArrowLeft, IconArrowRight, IconCheck, IconSearch, IconX } from "@tabler/icons-react";
import { majorsExtended } from "../catalogData";

const steps = ["关于你", "本科院校", "所学专业", "成绩与经历", "未来方向"];

export function Onboarding({ initialProfile, onClose, onComplete }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ ...initialProfile });
  const [query, setQuery] = useState("");
  const [schools, setSchools] = useState([]);
  const [loadingSchools, setLoadingSchools] = useState(true);

  useEffect(() => {
    fetch("/data/china-universities-2026.json").then((response) => response.json()).then((data) => setSchools(data.items || [])).finally(() => setLoadingSchools(false));
  }, []);

  const schoolResults = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const matches = schools.filter((item) => !keyword || `${item.name}${item.province}${item.city}`.toLowerCase().includes(keyword));
    const selected = schools.find((item) => item.name === form.university);
    return [selected, ...matches].filter((item, index, list) => item && list.findIndex((candidate) => candidate.id === item.id) === index).slice(0, 60);
  }, [schools, query, form.university]);
  const majorResults = useMemo(() => majorsExtended.filter((item) => item.toLowerCase().includes(query.toLowerCase())), [query]);
  const directionOptions = ["继续深造", "直接就业", "暂未决定"];
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const toggleDirection = (direction) => setForm((current) => ({ ...current, directions: current.directions.includes(direction) ? current.directions.filter((item) => item !== direction) : [...current.directions.filter((item) => item !== "暂未决定"), direction] }));
  const canContinue = step !== 1 || Boolean(form.university);

  return <div className="modal-layer" role="dialog" aria-modal="true" aria-label="创建个人规划"><motion.div className="onboarding onboarding--wide" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }}>
    <button type="button" className="modal-close" onClick={onClose} aria-label="关闭"><IconX /></button>
    <div className="onboarding__aside"><span>CLIMBUP ONBOARDING</span><h2>每一次尝试，都是向山顶靠近的一步</h2><p>信息越完整，规划越贴近你。成绩仅保存在当前浏览器，可随时修改。</p><div className="step-dots">{steps.map((item, index) => <i key={item} className={index <= step ? "is-active" : ""} />)}</div></div>
    <div className="onboarding__main"><AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}>
      <p className="eyebrow">STEP 0{step + 1} · {steps[step]}</p>
      {step === 0 ? <><h1>先认识一下</h1><div className="form-grid"><Field label="昵称"><input value={form.nickname} onChange={(event) => update("nickname", event.target.value)} /></Field><Field label="性别"><select value={form.gender} onChange={(event) => update("gender", event.target.value)}><option>男</option><option>女</option><option>不公开</option></select></Field><Field label="入学年份"><select value={form.cohort} onChange={(event) => update("cohort", Number(event.target.value))}>{[2026,2025,2024,2023].map((year) => <option key={year}>{year}</option>)}</select></Field><Field label="当前年级"><select value={form.grade} onChange={(event) => update("grade", event.target.value)}>{["大一","大二","大三","大四"].map((grade) => <option key={grade}>{grade}</option>)}</select></Field></div></> : null}
      {step === 1 ? <><h1>你在哪里出发？</h1><label className="search-field"><IconSearch /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索全国高校、城市或省份" /></label><p className="dataset-note">教育部 2026 名录 · 3196 所 · 含公办、民办本科、高职专科及成人高校</p><div className="choice-list choice-list--rich">{loadingSchools ? <p className="empty-state">正在载入教育部高校名录...</p> : schoolResults.map((item) => <button type="button" key={item.id} className={form.university === item.name ? "is-active" : ""} onClick={() => setForm((current) => ({ ...current, university: item.name, universityMeta: item }))}><span><strong>{item.name}</strong><small>{item.province} · {item.level} · {item.ownership} · {item.kind}</small></span>{form.university === item.name ? <IconCheck size={17} /> : null}</button>)}</div></> : null}
      {step === 2 ? <><h1>你正在学习什么？</h1><label className="search-field"><IconSearch /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索专业" /></label><div className="choice-list">{majorResults.map((item) => <button type="button" key={item} className={form.major === item ? "is-active" : ""} onClick={() => update("major", item)}>{item}{form.major === item ? <IconCheck size={17} /> : null}</button>)}</div></> : null}
      {step === 3 ? <><h1>用成绩和经历校准路线</h1><p className="form-note form-note--normal">不知道的项目可以填写 0，之后随时补充。</p><div className="form-grid metrics-form"><NumberField label="当前 GPA" value={form.gpa} step="0.01" onChange={(value) => update("gpa", value)} /><NumberField label="GPA 满分" value={form.gpaScale} step="0.1" onChange={(value) => update("gpaScale", value)} /><NumberField label="专业排名（前%）" value={form.rankPercentile} onChange={(value) => update("rankPercentile", value)} /><NumberField label="英语六级" value={form.cet6} onChange={(value) => update("cet6", value)} /><NumberField label="IELTS" value={form.ielts} step="0.5" onChange={(value) => update("ielts", value)} /><NumberField label="TOEFL" value={form.toefl} onChange={(value) => update("toefl", value)} /><NumberField label="科研经历（段）" value={form.researchCount} onChange={(value) => update("researchCount", value)} /><NumberField label="项目经历（个）" value={form.projectCount} onChange={(value) => update("projectCount", value)} /><NumberField label="实习经历（段）" value={form.internshipCount} onChange={(value) => update("internshipCount", value)} /><NumberField label="竞赛成果（项）" value={form.competitionCount} onChange={(value) => update("competitionCount", value)} /></div></> : null}
      {step === 4 ? <><h1>你现在更想走向哪里？</h1><p className="form-note form-note--normal">可以多选，也可以暂时不决定。系统会保留多条可行路径。</p><div className="direction-grid">{directionOptions.map((item) => <button type="button" key={item} className={form.directions.includes(item) ? "is-active" : ""} onClick={() => toggleDirection(item)}><span>{form.directions.includes(item) ? <IconCheck /> : null}</span><strong>{item}</strong><small>{item === "继续深造" ? "保研 · 考研 · 留学" : item === "直接就业" ? "校招 · 实习 · 职业发展" : "先探索，再做选择"}</small></button>)}</div></> : null}
    </motion.div></AnimatePresence><div className="onboarding__actions"><button type="button" disabled={step === 0} onClick={() => { setQuery(""); setStep((value) => value - 1); }}><IconArrowLeft /> 上一步</button><button type="button" className="primary-button" disabled={!canContinue} onClick={() => { if (step < steps.length - 1) { setQuery(""); setStep((value) => value + 1); } else onComplete(form); }}>{step < steps.length - 1 ? <>下一步 <IconArrowRight /></> : <>生成我的路线 <IconCheck /></>}</button></div></div>
  </motion.div></div>;
}

function Field({ label, children }) { return <label>{label}{children}</label>; }
function NumberField({ label, value, step = "1", onChange }) { return <Field label={label}><input type="number" min="0" step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /></Field>; }
