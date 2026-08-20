export const userProfile = {
  nickname: "Eddie",
  gender: "男",
  university: "华东理工大学",
  major: "计算机科学与技术",
  cohort: 2026,
  grade: "大一",
  directions: ["继续深造", "直接就业"],
  gpa: "3.74 / 4.0",
  rank: "专业前 15%",
};

export const gradePlans = [
  {
    id: "freshman",
    grade: "大一",
    year: "2026.09 — 2027.08",
    title: "建立底座",
    subtitle: "适应大学节奏，夯实专业基础，尽早发现自己的兴趣边界。",
    status: "当前阶段",
    progress: 42,
    focus: ["夯实数学与编程基础", "完成英语四级", "探索实验室与学生组织"],
    tasks: [
      { id: "f-1", title: "完成数据结构基础学习", note: "第 3 章 · 进程与调度", deadline: "8月24日", done: false },
      { id: "f-2", title: "整理一份专业方向探索清单", note: "至少比较 3 个方向", deadline: "8月28日", done: false },
      { id: "f-3", title: "参加英语四级模拟测试", note: "目标 510+", deadline: "8月30日", done: true },
      { id: "f-4", title: "预约一次导师交流", note: "准备 5 个具体问题", deadline: "9月3日", done: false },
    ],
    outcomes: ["Python / C++ 基础", "核心课程均分 85+", "形成初步方向认知"],
  },
  {
    id: "sophomore",
    grade: "大二",
    year: "2027.09 — 2028.08",
    title: "拓宽探索",
    subtitle: "进入真实项目，在科研、竞赛和职业体验中验证方向。",
    status: "下一阶段",
    progress: 8,
    focus: ["加入一个长期项目", "参加高质量学科竞赛", "准备第一段实习"],
    tasks: [
      { id: "s-1", title: "筛选 3 个目标实验室", note: "关注方向与导师风格", deadline: "9月15日", done: false },
      { id: "s-2", title: "完成个人项目 1.0", note: "包含 README 与在线演示", deadline: "10月20日", done: false },
      { id: "s-3", title: "建立竞赛组队计划", note: "确认角色与周投入时间", deadline: "10月30日", done: false },
    ],
    outcomes: ["1 个可展示项目", "1 段科研或竞赛经历", "英语六级 500+"],
  },
  {
    id: "junior",
    grade: "大三",
    year: "2028.09 — 2029.08",
    title: "聚焦突破",
    subtitle: "锁定目标路径，集中资源形成可被证明的核心竞争力。",
    status: "未来阶段",
    progress: 0,
    focus: ["确定申请或就业主路径", "产出代表性成果", "完成目标机构实习"],
    tasks: [
      { id: "j-1", title: "完成目标清单分层", note: "冲刺 / 目标 / 保底", deadline: "9月", done: false },
      { id: "j-2", title: "整理个人材料资产", note: "简历、作品集、成绩单", deadline: "10月", done: false },
      { id: "j-3", title: "进行三轮模拟面试", note: "专业面 + 行为面", deadline: "12月", done: false },
    ],
    outcomes: ["明确唯一主路径", "代表性科研或实习成果", "完整申请材料"],
  },
  {
    id: "senior",
    grade: "大四",
    year: "2029.09 — 2030.06",
    title: "抵达新章",
    subtitle: "完成申请与求职决策，稳稳走向下一座山峰。",
    status: "目标阶段",
    progress: 0,
    focus: ["完成关键申请与投递", "比较机会与长期成长", "做好毕业衔接"],
    tasks: [
      { id: "se-1", title: "完成申请 / 秋招投递", note: "按周复盘反馈", deadline: "10月", done: false },
      { id: "se-2", title: "建立 Offer 决策矩阵", note: "成长、城市、回报、风险", deadline: "12月", done: false },
      { id: "se-3", title: "制定毕业过渡计划", note: "知识与生活双线准备", deadline: "次年5月", done: false },
    ],
    outcomes: ["研究生录取或理想 Offer", "清晰的三年成长目标", "完成本科毕业"],
  },
];

export const pathwayOptions = [
  {
    id: "study",
    title: "继续深造",
    subtitle: "本校保研 · 国内考研 · 国外申请",
    match: 82,
    color: "teal",
    evidence: ["GPA 3.74 / 4.0，专业排名前 15%", "有 2 段科研经历，1 篇论文在投"],
    next: "确定 3 个细分方向并建立导师清单",
  },
  {
    id: "career",
    title: "直接就业",
    subtitle: "校招 · 实习 · 求职",
    match: 76,
    color: "blue",
    evidence: ["完成 2 个企业项目，技术栈扎实", "算法竞赛省级奖项，实战能力强"],
    next: "完善简历并投递 10 家目标公司",
  },
];

export const todayTasks = [
  { id: 1, title: "学习操作系统", meta: "第 3 章 · 进程管理", duration: "预计 90 分钟", done: false },
  { id: 2, title: "更新目标院校清单", meta: "补充 2 个项目要求", duration: "预计 25 分钟", done: true },
  { id: 3, title: "英语听力训练", meta: "精听 1 篇真题", duration: "预计 35 分钟", done: false },
];

export const studyOptions = [
  { type: "本校保研", score: 78, badge: "机会良好", title: "华东理工大学 · 计算机技术", metrics: ["建议排名：前 12%", "英语：六级 500+", "科研：至少 1 项"] },
  { type: "国内考研", score: 84, badge: "推荐主线", title: "冲刺：浙江大学 · 目标：同济大学", metrics: ["数学一：125+", "英语一：70+", "专业课：120+"] },
  { type: "国外申请", score: 73, badge: "潜力路径", title: "NUS / NTU / HKUST · MSc CS", metrics: ["GPA：3.6+", "IELTS：7.0", "实习 / 科研：2 段"] },
];

export const jobs = [
  { company: "腾讯", role: "算法工程师", salary: "25–42K · 16薪", tags: ["Python", "C++", "机器学习"], match: 88, source: "2027 届实习" },
  { company: "字节跳动", role: "后端开发工程师", salary: "24–40K · 15薪", tags: ["Go", "MySQL", "系统设计"], match: 83, source: "校招宣讲" },
  { company: "华为", role: "AI 工程师", salary: "22–38K · 14薪", tags: ["PyTorch", "Linux", "算法基础"], match: 79, source: "历年招聘" },
  { company: "商汤科技", role: "计算机视觉实习生", salary: "350–500/天", tags: ["CV", "Python", "论文复现"], match: 76, source: "实习机会" },
];

export const dataCatalog = [
  { title: "高校数据库", count: "3,012", unit: "所院校", updated: "2026.08", description: "院校层次、推免资格、专业评级与招生信息" },
  { title: "专业数据库", count: "792", unit: "个专业", updated: "2026.07", description: "专业课程、学科评级与典型发展方向" },
  { title: "研究生数据库", count: "12,460", unit: "个项目", updated: "2026.08", description: "考研分数、报录比、研究方向与复试信息" },
  { title: "海外院校数据库", count: "4,280", unit: "个项目", updated: "2026.08", description: "六大地区项目、录取要求与申请时间线" },
  { title: "就业数据库", count: "28,691", unit: "个岗位", updated: "今日", description: "校招企业、岗位要求、薪资与技能趋势" },
  { title: "成长能力库", count: "186", unit: "项能力", updated: "2026.06", description: "从通用能力到专业技能的成长框架" },
];

export const universities = ["华东理工大学", "上海交通大学", "同济大学", "复旦大学", "浙江大学", "南京大学"];
export const majors = ["计算机科学与技术", "软件工程", "人工智能", "数据科学与大数据技术", "金融学", "机械工程"];
