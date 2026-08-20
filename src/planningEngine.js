const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));

export function buildPersonalPlan(profile) {
  const gpa = Number(profile.gpa) || 0;
  const scale = Number(profile.gpaScale) || 4;
  const gpaRate = clamp((gpa / scale) * 100);
  const rankRate = clamp(100 - (Number(profile.rankPercentile) || 100));
  const languageRate = clamp(Math.max((Number(profile.cet4) || 0) / 6, (Number(profile.cet6) || 0) / 6, (Number(profile.ielts) || 0) * 12.5, (Number(profile.toefl) || 0) * .9));
  const researchRate = clamp((Number(profile.researchCount) || 0) * 28 + (Number(profile.competitionCount) || 0) * 12);
  const practiceRate = clamp((Number(profile.projectCount) || 0) * 22 + (Number(profile.internshipCount) || 0) * 30);
  const studyScore = Math.round(clamp(gpaRate * .42 + rankRate * .23 + languageRate * .18 + researchRate * .17));
  const overseasScore = Math.round(clamp(gpaRate * .37 + languageRate * .28 + researchRate * .2 + practiceRate * .15));
  const careerScore = Math.round(clamp(gpaRate * .18 + practiceRate * .43 + languageRate * .12 + researchRate * .12 + rankRate * .15));
  const strengths = [];
  if (gpaRate >= 85) strengths.push(`GPA ${gpa.toFixed(2)}/${scale}，学业基础较稳`);
  if (Number(profile.rankPercentile) <= 20) strengths.push(`专业排名前 ${profile.rankPercentile}%，具备升学竞争力`);
  if (researchRate >= 40) strengths.push("已有科研或竞赛证据，可继续形成代表性成果");
  if (practiceRate >= 45) strengths.push("项目实践较充分，适合尽早验证就业方向");
  if (!strengths.length) strengths.push("仍处于可塑性较高的阶段，调整空间充足");
  const risks = [];
  if (gpaRate < 80) risks.push("核心课程成绩需要优先提升");
  if (languageRate < 72) risks.push("语言成绩尚未形成留学或保研优势");
  if (Number(profile.researchCount) < 1) risks.push("缺少科研体验，深造方向判断证据不足");
  if (Number(profile.internshipCount) < 1) risks.push("缺少真实职业体验，就业方向仍需验证");
  if (Number(profile.projectCount) < 2) risks.push("可展示项目不足，建议形成作品集");
  if (!risks.length) risks.push("当前结构较均衡，下一阶段重点是做出可验证成果");
  const priority = [{ id: "study", label: "国内升学", score: studyScore }, { id: "overseas", label: "海外申请", score: overseasScore }, { id: "career", label: "直接就业", score: careerScore }].sort((a, b) => b.score - a.score);
  const timeline = [
    { period: "第1–3个月", title: "补齐短板", detail: risks.slice(0, 2).join("；") },
    { period: "第4–6个月", title: "方向验证", detail: Number(profile.researchCount) ? "深化科研成果，同时完成一次职业访谈" : "加入实验室或竞赛，完成一个可展示项目" },
    { period: "第7–9个月", title: "形成证据", detail: Number(profile.internshipCount) ? "复盘实习并沉淀作品集" : "投递实习或参与真实协作项目" },
    { period: "第10–12个月", title: "路线收敛", detail: `依据成绩与成果复评，优先推进“${priority[0].label}”` },
  ];
  return { scores: { study: studyScore, overseas: overseasScore, career: careerScore }, strengths, risks, priority, timeline, summary: `${profile.nickname}目前最匹配“${priority[0].label}”（${priority[0].score}%），建议保留“${priority[1].label}”作为并行路径。`, warning: gpaRate < 80 ? `当前 GPA 折算约 ${Math.round(gpaRate)}%，若目标是保研或高竞争项目，应先把核心课稳定在 80% 以上。` : "当前成绩底座较好，下一步应把精力从“继续准备”转向科研、项目或实习等可验证成果。" };
}
