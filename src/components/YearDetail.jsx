import { AnimatePresence, motion } from "framer-motion";
import { IconArrowLeft, IconArrowRight, IconCheck, IconFlag3, IconTargetArrow } from "@tabler/icons-react";
import { gradePlans } from "../data";

export function YearDetail({ selectedId, onSelect, onBack, onGenerate }) {
  const plan = gradePlans.find((item) => item.id === selectedId) ?? gradePlans[0];
  const currentIndex = gradePlans.findIndex((item) => item.id === plan.id);
  return (
    <div className="year-page">
      <button type="button" className="back-button" onClick={onBack}><IconArrowLeft size={17} /> 返回总览</button>
      <div className="year-tabs" role="tablist" aria-label="选择大学年级">
        {gradePlans.map((item) => (
          <button key={item.id} role="tab" aria-selected={item.id === plan.id} type="button" onClick={() => onSelect(item.id)}>{item.grade}<span>{item.title}</span></button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={plan.id} className="year-content" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
          <section className="year-story">
            <p className="eyebrow">CHAPTER {currentIndex + 1} · {plan.year}</p>
            <h1>今天，请再往山顶走一步</h1>
            <p className="year-lead">{plan.grade} · {plan.title}</p>
            <p className="year-subtitle">{plan.subtitle}</p>
            <blockquote>“每一次尝试，都是向山顶靠近的一步。”</blockquote>
            <div className="chapter-list">
              {gradePlans.map((chapter, index) => (
                <button type="button" key={chapter.id} className={chapter.id === plan.id ? "is-active" : ""} onClick={() => onSelect(chapter.id)}>
                  <span>{chapter.id === plan.id ? <IconFlag3 size={15} /> : index + 1}</span><div><strong>{chapter.grade} · {chapter.title}</strong><small>{chapter.status}</small></div>
                </button>
              ))}
            </div>
          </section>
          <section className="year-actions">
            <div className="section-heading"><div><span className="section-kicker">THIS YEAR</span><h2>{plan.grade}具体规划</h2></div><strong className="year-progress">{plan.progress}%</strong></div>
            <div className="progress-track large"><i style={{ width: `${plan.progress}%` }} /></div>
            <div className="focus-grid">
              {plan.focus.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}
            </div>
            <div className="detail-task-list">
              <h3><IconTargetArrow size={20} /> 阶段任务</h3>
              {plan.tasks.map((task) => <div key={task.id} className={task.done ? "is-done" : ""}><span>{task.done ? <IconCheck size={15} /> : null}</span><div><strong>{task.title}</strong><small>{task.note}</small></div><time>{task.deadline}</time></div>)}
            </div>
            <div className="outcomes">
              <span>完成这一章，你将拥有</span>
              {plan.outcomes.map((item) => <strong key={item}><IconCheck size={14} /> {item}</strong>)}
            </div>
            <button type="button" className="primary-button full-width" onClick={onGenerate}>生成这一阶段的详细方案 <IconArrowRight size={18} /></button>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
