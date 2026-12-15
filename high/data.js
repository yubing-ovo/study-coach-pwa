const studyPlan = [
  {
    date: "2026-12-11",
    id: "HS1",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "集合、映射与线性空间",
    load: "中",
    minutes: 60,
    goal: "先弄懂集合、映射和线性空间的公理化定义，知道为什么它们抽象。",
    homework: "第十一次作业 3(1,3,7,8)：按定义判断线性空间。",
    tasks: [
      { id: "review", type: "复习", minutes: 5, label: "回顾向量、矩阵和多项式：它们为什么都能做加法与数乘。" },
      { id: "learn", type: "新学", minutes: 20, label: "集合、映射、单射、满射、双射与映射复合。" },
      { id: "space", type: "新学", minutes: 15, label: "线性空间的定义、加法与数乘、零向量和负向量。" },
      { id: "example", type: "例题", minutes: 12, label: "用具体数字验证 $P^2$ 为什么是线性空间。" },
      { id: "check", type: "检查", minutes: 8, label: "不看笔记说出线性空间最关键的封闭性。" }
    ]
  },
  {
    date: "2026-12-12",
    id: "轻复习",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "轻量复盘",
    load: "轻",
    minutes: 20,
    goal: "不学新内容，只把映射概念和线性空间八条运算律理顺。",
    homework: "无新任务；整理 D1 易错点。",
    tasks: [
      { id: "recall", type: "复习", minutes: 6, label: "区分单射、满射、双射。" },
      { id: "axioms", type: "整理", minutes: 8, label: "把线性空间的八条运算律按“加法、数乘、混合”分类。" },
      { id: "check", type: "检查", minutes: 6, label: "用一个具体例子说明抽象定义并不空洞。" }
    ]
  },
  {
    date: "2026-12-13",
    id: "HS-CATCHUP",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "三天合并日 · 从线性空间到基",
    load: "高",
    minutes: 150,
    goal: "合并补齐 12/11—12/13：映射、线性空间、线性相关、基、维数、坐标及第十一次作业。",
    homework: "第十一次作业 3(1,3,7,8)、8(2,3)、10。",
    tasks: [
      { id: "review", type: "复习", minutes: 15, label: "滚动复习：单射、满射、双射和线性空间八条运算律。" },
      { id: "linear-space", type: "新学", minutes: 25, label: "线性空间定义、零元素、负元素与自定义运算陷阱。" },
      { id: "homework3", type: "作业", minutes: 30, label: "完成第十一次作业 3(1,3,7,8)。" },
      { id: "dependence", type: "新学", minutes: 20, label: "线性组合、线性相关与线性无关。" },
      { id: "basis", type: "新学", minutes: 25, label: "基、维数、坐标及矩阵空间的基。" },
      { id: "homework8", type: "作业", minutes: 25, label: "完成第十一次作业 8(2,3)、10。" },
      { id: "check", type: "检查", minutes: 10, label: "闭卷复述线性空间判定、线性无关和基的判定。" }
    ]
  },
  {
    date: "2026-12-14",
    id: "HS3",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "基变换与坐标变换",
    load: "中",
    minutes: 55,
    goal: "会写过渡矩阵，理解同一个向量在不同基下坐标的变化。",
    homework: "第十一次作业 9(1,2)：过渡矩阵与坐标变换。",
    tasks: [
      { id: "review", type: "复习", minutes: 6, label: "抽查基和坐标。" },
      { id: "transition", type: "新学", minutes: 18, label: "基变换公式与过渡矩阵。" },
      { id: "coordinates", type: "新学", minutes: 15, label: "坐标变换公式和矩阵乘法的对应。" },
      { id: "practice", type: "练习", minutes: 11, label: "用二维具体基计算一次过渡矩阵。" },
      { id: "check", type: "检查", minutes: 5, label: "说明基变了，向量本身没有变。" }
    ]
  },
  {
    date: "2026-12-15",
    id: "HS4",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "线性子空间",
    load: "中",
    minutes: 55,
    goal: "掌握判断非空子集是否为子空间的两条标准。",
    homework: "第十一次作业 7(1)、13、15：子空间与生成空间。",
    tasks: [
      { id: "review", type: "复习", minutes: 6, label: "回顾线性空间八条运算律。" },
      { id: "definition", type: "新学", minutes: 16, label: "子空间定义与非空子集判定条件。" },
      { id: "examples", type: "例题", minutes: 15, label: "判断平面直线、矩阵集合是否构成子空间。" },
      { id: "practice", type: "练习", minutes: 13, label: "用封闭性排除错误选项。" },
      { id: "check", type: "检查", minutes: 5, label: "写出子空间两步判定法。" }
    ]
  },
  {
    date: "2026-12-16",
    id: "HS5",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "子空间的交与和",
    load: "中",
    minutes: 55,
    goal: "弄清子空间交与和的结构，掌握维数公式。",
    homework: "第六章 §6 交集、和与维数计算。",
    tasks: [
      { id: "review", type: "复习", minutes: 6, label: "抽查子空间两步判定。" },
      { id: "intersection", type: "新学", minutes: 15, label: "子空间交与和的定义。" },
      { id: "dimension", type: "新学", minutes: 16, label: "维数公式及其直观意义。" },
      { id: "practice", type: "练习", minutes: 13, label: "用两个平面或两个向量组算交与和。" },
      { id: "check", type: "检查", minutes: 5, label: "写出维数公式并说明交的维数为什么被减掉。" }
    ]
  },
  {
    date: "2026-12-17",
    id: "HS6",
    chapter: "hs6",
    chapterName: "第 6 章 · 线性空间",
    title: "子空间直和、同构与第六章复习",
    load: "高",
    minutes: 105,
    goal: "合并完成原 12 月 17、18 日任务：掌握直和、线性空间同构，并完成第六章知识串联。",
    homework: "第六章 §7 直和判定、§8 同构判断与第六章章末复习。",
    tasks: [
      { id: "review-direct", type: "复习", minutes: 6, label: "抽查维数公式。" },
      { id: "definition-direct", type: "新学", minutes: 14, label: "直和定义：每个向量分解唯一。" },
      { id: "criteria-direct", type: "新学", minutes: 14, label: "零向量判定、交为零与维数相加三条等价条件。" },
      { id: "practice-direct", type: "练习", minutes: 11, label: "判断具体两个子空间是否直和。" },
      { id: "check-direct", type: "检查", minutes: 5, label: "口述直和三条判定。" },
      { id: "review-iso", type: "复习", minutes: 8, label: "抽查直和三条判定。" },
      { id: "isomorphism", type: "新学", minutes: 16, label: "同构映射的定义与三条性质。" },
      { id: "practice-iso", type: "练习", minutes: 12, label: "判断映射是否为同构映射。" },
      { id: "summary", type: "整理", minutes: 14, label: "构建第六章知识框架并整理最高频结论。" },
      { id: "check-iso", type: "检查", minutes: 5, label: "说明有限维空间为什么同构于 $P^n$。" }
    ]
  },
  {
    date: "2026-12-18",
    id: "HS8",
    chapter: "hs7",
    chapterName: "第 7 章 · 线性变换",
    title: "线性变换的定义与运算",
    load: "高",
    minutes: 100,
    goal: "掌握线性变换保加法、保数乘，以及乘法、加法、逆变换和多项式。",
    homework: "第七章 §1—§2 相关练习。",
    tasks: [
      { id: "review", type: "复习", minutes: 10, label: "抽查第六章基、维数、直和与同构。" },
      { id: "definition", type: "新学", minutes: 25, label: "线性变换定义与常见几何例子。" },
      { id: "operations", type: "新学", minutes: 20, label: "线性变换的乘积、加法、数乘和逆变换。" },
      { id: "practice", type: "练习", minutes: 30, label: "验证旋转、投影和矩阵映射是否线性。" },
      { id: "check", type: "检查", minutes: 15, label: "写出线性变换的两个定义等式。" }
    ]
  },
  {
    date: "2026-12-19",
    id: "HS9",
    chapter: "hs7",
    chapterName: "第 7 章 · 线性变换",
    title: "矩阵表示与特征值",
    load: "高",
    minutes: 60,
    goal: "理解线性变换如何由基像决定，并掌握特征值与特征向量的计算。",
    homework: "第七章 §3—§4 矩阵表示与特征值计算。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "抽查线性变换运算律。" },
      { id: "matrix", type: "新学", minutes: 15, label: "线性变换在基下的矩阵和向量像的计算。" },
      { id: "similarity", type: "新学", minutes: 12, label: "不同基下矩阵相似与过渡矩阵。" },
      { id: "eigen", type: "新学", minutes: 20, label: "特征多项式、特征值和特征向量。" },
      { id: "check", type: "检查", minutes: 5, label: "完成一整道小型特征值计算，并检查三个步骤。" }
    ]
  },
  {
    date: "2026-12-20",
    id: "HS10",
    chapter: "hs7",
    chapterName: "第 7 章 · 线性变换",
    title: "对角化、值域与核",
    load: "高",
    minutes: 150,
    goal: "掌握对角化条件，理解值域、核、秩和零度的关系。",
    homework: "第七章 §5—§6 代表题。",
    tasks: [
      { id: "review", type: "复习", minutes: 10, label: "抽查特征值与特征向量求法。" },
      { id: "diagonal", type: "新学", minutes: 30, label: "线性变换可对角化的充分必要条件。" },
      { id: "kernel", type: "新学", minutes: 35, label: "值域、核、秩、零度及其维数关系。" },
      { id: "practice", type: "练习", minutes: 50, label: "判断矩阵能否对角化，并求核的一组基。" },
      { id: "check", type: "检查", minutes: 25, label: "口述 $n=\dim\ker A+\dim\operatorname{Im}A$。" }
    ]
  },
  {
    date: "2026-12-21",
    id: "HS11",
    chapter: "hs7",
    chapterName: "第 7 章 · 线性变换",
    title: "不变子空间与 Jordan 标准形基础",
    load: "中",
    minutes: 90,
    goal: "先掌握不变子空间与矩阵分块的联系，再认识 Jordan 块和 Jordan 标准形的基本结构。",
    homework: "第七章 §7—§8 基础判断与结论整理。",
    tasks: [
      { id: "review", type: "复习", minutes: 8, label: "抽查对角化、值域和核。" },
      { id: "invariant", type: "新学", minutes: 25, label: "不变子空间定义及其与矩阵分块的关系。" },
      { id: "canonical", type: "新学", minutes: 25, label: "Jordan 块、Jordan 标准形的基础结构与识别。" },
      { id: "practice", type: "练习", minutes: 25, label: "完成不变子空间与 Jordan 块结构的基础判断。" },
      { id: "check", type: "检查", minutes: 7, label: "口述不变子空间和 Jordan 块各自的核心结论。" }
    ]
  },
  {
    date: "2026-12-22",
    id: "HS12",
    chapter: "hs7",
    chapterName: "第 7 章 · 线性变换",
    title: "最小多项式与第七章综合复习",
    load: "中",
    minutes: 90,
    goal: "掌握最小多项式的基础结论，并用较小的一天负荷完成第七章综合复习。",
    homework: "第七章 §9 基础题与第七章综合复习。",
    tasks: [
      { id: "review", type: "复习", minutes: 10, label: "回看不变子空间与 Jordan 标准形。" },
      { id: "minimal", type: "新学", minutes: 25, label: "零化多项式、最小多项式的定义与基础结论。" },
      { id: "practice", type: "练习", minutes: 25, label: "完成一个小型矩阵的最小多项式与对角化综合判断。" },
      { id: "summary", type: "整理", minutes: 20, label: "整理第七章题型模板与高频易错点。" },
      { id: "check", type: "检查", minutes: 10, label: "闭卷复述第七章主线并完成混合自测。" }
    ]
  }
];

const chapterMeta = {
  hs6: { name: "第 6 章 线性空间", short: "第 6 章" },
  hs7: { name: "第 7 章 线性变换", short: "第 7 章" },
  review: { name: "综合复习", short: "复习" }
};
