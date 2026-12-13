const studyPlan = [
  {
    date: "2026-12-11",
    id: "M1",
    chapter: "ch5",
    chapterName: "第 5 章 · 微分与 Taylor",
    title: "微分运算与近似",
    load: "中",
    minutes: 75,
    goal: "完成微分定义、公式、高阶微分与线性近似，开始作业 5.1。",
    homework: "作业 5.1 第 3(2)、4(1)、4(2) 题。",
    tasks: [
      { id: "review", type: "复习", minutes: 10, label: "雪球复习 D1：分清 $\Delta y$ 与 $dy$，写出 $dy=f'(x_0)dx$。" },
      { id: "rules", type: "新学", minutes: 20, label: "基本微分公式与四则运算；先求导，再乘 $dx$。" },
      { id: "high", type: "新学", minutes: 15, label: "一阶形式不变性与高阶微分 $d^2y=f''(x)dx^2$。" },
      { id: "homework", type: "作业", minutes: 25, label: "完成 5.1 第 3(2)、4 题，重点检查正负号。" },
      { id: "check", type: "检查", minutes: 5, label: "复述一阶形式不变、二阶一般不变的原因。" }
    ]
  },
  {
    date: "2026-12-12",
    id: "轻复习",
    chapter: "ch5",
    chapterName: "第 5 章 · 微分与 Taylor",
    title: "Taylor 公式轻量预习",
    load: "轻",
    minutes: 20,
    goal: "只建立 Taylor 直觉和常用展开印象，不赶作业。",
    homework: "无新作业；整理 D1 微分错题。",
    tasks: [
      { id: "recall", type: "复习", minutes: 7, label: "闭卷回忆微分公式与一阶形式不变性。" },
      { id: "idea", type: "预习", minutes: 7, label: "理解用多项式逐步匹配函数值、导数和高阶导数。" },
      { id: "forms", type: "记忆", minutes: 6, label: "先看 $e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$ 的展开形状。" }
    ]
  },
  {
    date: "2026-12-13",
    id: "M-CATCHUP",
    chapter: "ch5",
    chapterName: "第 5 章 · 微分与 Taylor",
    title: "三天合并日 · 微分与 Taylor",
    load: "高",
    minutes: 185,
    goal: "合并补齐 12/11—12/13：微分运算、线性近似、Taylor 多项式、Peano 余项、常用展开与作业。",
    homework: "5.1 第 3(2)、4(1)(2)；5.2 第 2(1,3—7)、4(2,5,6)、5(1)、6(5,6)。",
    tasks: [
      { id: "review", type: "复习", minutes: 15, label: "滚动复习：$\Delta y$ 与 $dy$、微分公式、一阶形式不变和高阶微分。" },
      { id: "differential", type: "新学", minutes: 30, label: "微分四则运算、复合函数微分和线性近似的偏差方向。" },
      { id: "taylor", type: "新学", minutes: 30, label: "Taylor 多项式、系数匹配和 Peano 余项。" },
      { id: "forms", type: "新学", minutes: 30, label: "八个 Maclaurin 展开、间接展开与阶数选择。" },
      { id: "limits", type: "练习", minutes: 25, label: "指定阶展开与 Taylor 求极限。" },
      { id: "homework51", type: "作业", minutes: 15, label: "完成 5.1 第 3(2)、4(1)(2)。" },
      { id: "homework52", type: "作业", minutes: 30, label: "完成 5.2 第 2(1,3—7)、4(2,5,6)、5(1)、6(5,6)。" },
      { id: "check", type: "检查", minutes: 10, label: "闭卷复述 Taylor 系数、Peano 余项和常见展开。" }
    ]
  },
  {
    date: "2026-12-14",
    id: "M3",
    chapter: "ch5",
    chapterName: "第 5 章 · 微分与 Taylor",
    title: "Lagrange 余项与证明题",
    load: "中",
    minutes: 85,
    goal: "会用 Lagrange 余项估误差，掌握 Taylor 证明的基本展开模板。",
    homework: "5.2 第 8、9、12、13、14 题。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "雪球复习 M2：Peano 与常用展开。" },
      { id: "remainder", type: "新学", minutes: 22, label: "Lagrange 余项、误差上界与极值判别。" },
      { id: "limits", type: "作业", minutes: 20, label: "完成 5.2 第 8、9、12 题。" },
      { id: "proof", type: "作业", minutes: 25, label: "完成 13、14 题，使用选点—展开—相加减—取界模板。" },
      { id: "map", type: "整理", minutes: 10, label: "整理第 5 章定理和易错点。" }
    ]
  },
  {
    date: "2026-12-15",
    id: "M4",
    chapter: "ch6",
    chapterName: "第 6 章 · 不定积分",
    title: "第 5 章收口与第一换元",
    load: "中",
    minutes: 85,
    goal: "完成第 5 章查漏，掌握基本积分表和第一换元法。",
    homework: "第 5 章错题回炉；6.1 指定题；开始 6.2 第 1 题。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "雪球复习 M3：Lagrange 余项与偏差方向。" },
      { id: "basic", type: "新学", minutes: 22, label: "原函数、基本积分表与线性性质。" },
      { id: "homework", type: "作业", minutes: 22, label: "完成 6.1 指定题并逐题求导检查。" },
      { id: "substitution", type: "新学", minutes: 23, label: "第一换元法的凑微分结构。" },
      { id: "practice", type: "练习", minutes: 10, label: "完成 6.2 第 1 题中 3 道代表题。" }
    ]
  },
  {
    date: "2026-12-16",
    id: "M5",
    chapter: "ch6",
    chapterName: "第 6 章 · 不定积分",
    title: "分部积分与第二换元",
    load: "中",
    minutes: 85,
    goal: "掌握分部积分和三角、根式、倒代换的选择顺序。",
    homework: "6.2 第 2、4、5 题的主要部分。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "雪球复习 M4：基本积分表与第一换元。" },
      { id: "parts", type: "新学", minutes: 22, label: "分部积分公式与选择 $u,dv$ 的原则。" },
      { id: "second", type: "新学", minutes: 20, label: "三角代换、倒代换、根式代换。" },
      { id: "practice", type: "作业", minutes: 30, label: "完成 6.2 第 2、4、5 题代表小题。" },
      { id: "check", type: "检查", minutes: 5, label: "整理换元、分部、特殊函数的选择信号。" }
    ]
  },
  {
    date: "2026-12-17",
    id: "M6",
    chapter: "ch6",
    chapterName: "第 6 章 · 不定积分",
    title: "6.2 收口与 6.3 入门",
    load: "中",
    minutes: 85,
    goal: "完成 6.2 的混合题，掌握有理函数拆分的基本流程。",
    homework: "6.2 剩余必做题；6.3 第 1 题部分。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "雪球复习 M5：分部积分与第二换元。" },
      { id: "mixed", type: "练习", minutes: 25, label: "重做 6.2 中方法选择错误的题。" },
      { id: "rational", type: "新学", minutes: 25, label: "假分式化简、真分式拆分和待定系数。" },
      { id: "practice", type: "作业", minutes: 20, label: "完成 6.3 第 1 题中的基础小题。" },
      { id: "check", type: "检查", minutes: 7, label: "说出有理函数积分四步。" }
    ]
  },
  {
    date: "2026-12-18",
    id: "M7",
    chapter: "ch6",
    chapterName: "第 6 章 · 不定积分",
    title: "特殊函数积分与第 6 章收口",
    load: "中",
    minutes: 85,
    goal: "完成有理、三角有理和简单无理函数积分，清点第 6 章作业。",
    homework: "6.3 全部指定题与第 6 章错题回炉。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "雪球复习 M6：有理函数与换元。" },
      { id: "special", type: "新学", minutes: 22, label: "三角有理式、万能代换与简单无理式。" },
      { id: "practice", type: "作业", minutes: 35, label: "完成 6.3 第 1、2 题指定小题。" },
      { id: "map", type: "整理", minutes: 15, label: "完成第 6 章积分方法树。" },
      { id: "check", type: "检查", minutes: 5, label: "每类积分用自己的话给一个识别信号。" }
    ]
  },
  {
    date: "2026-12-19",
    id: "M8",
    chapter: "ch7",
    chapterName: "第 7 章 · 定积分",
    title: "定积分概念、性质与可积条件",
    load: "高",
    minutes: 150,
    goal: "掌握 Riemann 和、基本性质、可积条件和积分中值定理。",
    homework: "7.1 与 7.2 指定题。",
    tasks: [
      { id: "review", type: "复习", minutes: 12, label: "雪球复习 M7：第 6 章方法树。" },
      { id: "riemann", type: "新学", minutes: 30, label: "定积分定义、几何意义与基本性质。" },
      { id: "homework1", type: "作业", minutes: 20, label: "完成 7.1 第 1(3)、2 题。" },
      { id: "integrable", type: "新学", minutes: 35, label: "达布上下和、振幅判别、可积函数类和积分中值定理。" },
      { id: "homework2", type: "作业", minutes: 43, label: "完成 7.2 第 7、8、9 题。" },
      { id: "check", type: "检查", minutes: 10, label: "解释可积必有界，但有界未必可积。" }
    ]
  },
  {
    date: "2026-12-20",
    id: "M9",
    chapter: "ch7",
    chapterName: "第 7 章 · 定积分",
    title: "微积分基本定理与期末收口",
    load: "高",
    minutes: 180,
    goal: "完成 7.3、全部已录作业和数分三章综合收口；今天之后不再新增数分内容。",
    homework: "7.3 第 1、6 题；全部数分作业查漏。",
    tasks: [
      { id: "review", type: "复习", minutes: 15, label: "雪球复习 M8：可积条件与积分中值定理。" },
      { id: "upper", type: "新学", minutes: 30, label: "变上限积分、求导公式和 Newton–Leibniz 公式。" },
      { id: "calculate", type: "新学", minutes: 30, label: "定积分换元、分部、对称性与 Wallis 递推。" },
      { id: "homework", type: "作业", minutes: 45, label: "完成 7.3 第 1、6 题并检查全部作业。" },
      { id: "audit", type: "整理", minutes: 40, label: "整理第 5—7 章定理、方法、易错点三张框架。" },
      { id: "check", type: "检查", minutes: 20, label: "闭卷完成一次三章混合诊断。" }
    ]
  }
];

const chapterMeta = {
  ch5: { name: "第 5 章 微分与 Taylor", short: "第 5 章" },
  ch6: { name: "第 6 章 不定积分", short: "第 6 章" },
  ch7: { name: "第 7 章 定积分", short: "第 7 章" }
};
