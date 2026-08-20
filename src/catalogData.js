export const profileDefaults = {
  gpa: 3.74,
  gpaScale: 4,
  rankPercentile: 15,
  cet4: 540,
  cet6: 485,
  ielts: 0,
  toefl: 0,
  researchCount: 1,
  projectCount: 2,
  internshipCount: 0,
  competitionCount: 1,
};

export const majorsExtended = ["计算机科学与技术", "软件工程", "人工智能", "数据科学与大数据技术", "电子信息工程", "自动化", "网络空间安全", "金融学", "经济学", "会计学", "工商管理", "机械工程", "机器人工程", "电气工程及其自动化", "土木工程", "临床医学", "药学", "法学", "新闻传播学", "英语", "数学与应用数学", "统计学", "物理学", "化学", "生物科学", "环境工程", "建筑学", "工业设计"];

export const verifiedJobs = [
  { company: "腾讯", role: "技术研发 / 产品 / 设计", location: "全国", type: "校招", tags: ["计算机基础", "项目经历", "协作沟通"], match: 88, source: "腾讯招聘官网", officialUrl: "https://join.qq.com/", note: "岗位、城市和届次以官网实时发布为准" },
  { company: "字节跳动", role: "研发 / 算法 / 数据", location: "全国及海外", type: "校招", tags: ["编程能力", "算法基础", "业务理解"], match: 84, source: "字节跳动校园招聘", officialUrl: "https://jobs.bytedance.com/campus/", note: "可按职位类别与城市筛选" },
  { company: "华为", role: "研发类 / 销售服务类", location: "全国及海外", type: "校招", tags: ["专业基础", "实践能力", "全球视野"], match: 82, source: "华为校园招聘", officialUrl: "https://career.huawei.com/cn/campus-recruitment", note: "包含应届生与实习生入口" },
  { company: "阿里巴巴", role: "技术 / 产品 / 运营", location: "全国", type: "校招", tags: ["技术深度", "用户洞察", "团队协作"], match: 80, source: "阿里巴巴校园招聘", officialUrl: "https://campus-talent.alibaba.com/campus/gov", note: "职位开放情况以官网为准" },
  { company: "百度", role: "研发 / AI / 产品", location: "全国", type: "校招", tags: ["AI基础", "工程能力", "项目成果"], match: 79, source: "百度校园招聘", officialUrl: "https://talent.baidu.com/jobs/campus", note: "可进入职位列表查看最新要求" },
  { company: "小米", role: "软件 / 硬件 / 算法", location: "全国", type: "校招", tags: ["工程实践", "专业基础", "产品意识"], match: 77, source: "小米校园招聘", officialUrl: "https://hr.xiaomi.com/website/campus.html", note: "校招与实习批次动态更新" },
  { company: "美团", role: "技术 / 产品 / 商业分析", location: "全国", type: "校招", tags: ["数据分析", "业务理解", "执行力"], match: 76, source: "美团招聘官网", officialUrl: "https://careers.meituan.com/", note: "支持校园招聘和社会招聘检索" },
  { company: "中央企业", role: "工程技术 / 管理 / 数字化", location: "全国", type: "国企", tags: ["专业对口", "综合素质", "资格审查"], match: 74, source: "国务院国资委招聘", officialUrl: "https://www.sasac.gov.cn/n2588035/n2588325/n2588350/index.html", note: "汇总中央企业公开招聘公告" },
];

export const recruitmentSources = [
  { name: "国务院国资委招聘", type: "官方汇总", url: "https://www.sasac.gov.cn/n2588035/n2588325/n2588350/index.html", description: "中央企业招聘公告与专项招聘" },
  { name: "BOSS直聘", type: "聚合平台", url: "https://www.zhipin.com/", description: "社会招聘与实习岗位检索" },
  { name: "实习僧", type: "聚合平台", url: "https://www.shixiseng.com/", description: "大学生实习与校招机会" },
  { name: "猎聘", type: "聚合平台", url: "https://www.liepin.com/", description: "社会招聘与行业职位趋势" },
];

export const overseasPrograms = [
  { rank: 2, university: "Imperial College London", region: "英国", program: "MSc Computing", degree: "授课型硕士", academic: "非计算机背景的一等荣誉学位或同等水平", language: "达到 Imperial Higher English 要求", notes: "面向希望转入计算机领域的申请者", officialUrl: "https://www.imperial.ac.uk/study/courses/postgraduate-taught/computing/" },
  { rank: 3, university: "Stanford University", region: "美国", program: "MS Computer Science", degree: "硕士", academic: "认可高校本科学位；重视量化与分析能力", language: "按 Stanford Graduate Admissions 当年要求", notes: "不强制计算机本科，但需评估基础课程准备", officialUrl: "https://www.cs.stanford.edu/admissions/masters-admissions" },
  { rank: 4, university: "University of Oxford", region: "英国", program: "MSc Advanced Computer Science", degree: "授课型硕士", academic: "计算机或数学一等荣誉学位；美国学位通常 GPA 3.7/4.0", language: "IELTS 7.5（单项7.0）或 TOEFL 110", notes: "不要求 GRE；重视数学与编程项目", officialUrl: "https://www.ox.ac.uk/admissions/graduate/courses/msc-advanced-computer-science" },
  { rank: 6, university: "University of Cambridge", region: "英国", program: "MPhil Advanced Computer Science", degree: "研究型硕士", academic: "计算机一等荣誉学位或相关数理背景", language: "IELTS 7.5（单项7.0）或 TOEFL 107", notes: "默认具备数学与编程基础", officialUrl: "https://www.postgraduate.study.cam.ac.uk/courses/directory/cscsmpacs/requirements" },
  { rank: 7, university: "ETH Zurich", region: "欧洲", program: "MSc Computer Science", degree: "硕士", academic: "相关本科背景并满足课程先修要求", language: "按项目授课语言要求", notes: "方向含机器智能、系统与理论计算机", officialUrl: "https://ethz.ch/en/studies/master/degree-programmes/engineering-sciences/computer-science.html" },
  { rank: 8, university: "National University of Singapore", region: "新加坡", program: "Master of Computing (General Track)", degree: "授课型硕士", academic: "任意专业良好荣誉学位；IT经历有优势", language: "TOEFL 90 或 IELTS 6.0", notes: "GRE 320 / GMAT 650 可增强竞争力", officialUrl: "https://www.comp.nus.edu.sg/programmes/pg/mcomp-gen/admissions/" },
  { rank: 9, university: "University College London", region: "英国", program: "Computer Science MSc", degree: "授课型硕士", academic: "非计算机背景且具备足够数理能力", language: "按 UCL 项目当年英语要求", notes: "项目要求每年更新", officialUrl: "https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees/computer-science-msc" },
  { rank: 11, university: "The University of Hong Kong", region: "中国香港", program: "MSc Computer Science", degree: "授课型硕士", academic: "认可大学的相关本科学位", language: "按 HKU 当年研究生入学要求", notes: "设网络安全、多媒体计算等方向", officialUrl: "https://www.msc-cs.hku.hk/" },
  { rank: 12, university: "Nanyang Technological University", region: "新加坡", program: "MSc Artificial Intelligence", degree: "授课型硕士", academic: "计算机/工程相关良好荣誉学位；或学位加2年经验", language: "TOEFL 100 或 IELTS 6.5", notes: "包含机器学习、深度学习与AI项目", officialUrl: "https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-artificial-intelligence" },
  { rank: 22, university: "EPFL", region: "欧洲", program: "Master in Computer Science", degree: "硕士", academic: "计算机或紧密相关背景并满足先修课", language: "按 EPFL 当年要求", notes: "录取会评估课程匹配和学术表现", officialUrl: "https://www.epfl.ch/education/master/programs/computer-science/" },
  { rank: 44, university: "The Hong Kong University of Science and Technology", region: "中国香港", program: "MSc Information Technology", degree: "授课型硕士", academic: "计算机、计算机工程或相关本科学位", language: "IELTS 6.5（单项5.5）或 TOEFL 80（旧制）", notes: "2026/27官网项目，含网络安全方向", officialUrl: "https://prog-crs.hkust.edu.hk/pgprog/2026-27/msc-it" },
  { rank: 52, university: "Carnegie Mellon University", region: "美国", program: "MS in Computer Science", degree: "硕士", academic: "扎实的计算机科学与数学基础", language: "按 SCS 当年国际申请要求", notes: "研究与课程强度高，重视技术准备", officialUrl: "https://www.cs.cmu.edu/academics/masters/programs/ms-in-computer-science" },
  { rank: 1, university: "Massachusetts Institute of Technology", region: "美国", program: "EECS Graduate Program", degree: "博士方向", academic: "外部申请者直接申请博士；无独立终结型硕士招生", language: "IELTS 7.0 或 TOEFL 100", notes: "避免误列为可直接申请的 MIT MSCS", officialUrl: "https://www.eecs.mit.edu/academics/graduate-programs/admission-process/graduate-admissions-faqs/" },
];
