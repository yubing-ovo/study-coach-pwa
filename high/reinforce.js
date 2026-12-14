const reinforcementItems = [
  {
    id: "high-map",
    title: "单射、满射、双射",
    priority: "高",
    source: "第六章 §1",
    question: "函数 \\(f(x)=x^2\\) 为什么既不是单射也不是满射？",
    knowledge: "不同输入有相同输出会破坏单射；目标集合中的负数无法取到会破坏满射。",
    check: "分别写出单射和满射的定义并各举一例。"
  },
  {
    id: "high-axioms",
    title: "线性空间八条运算律",
    priority: "高",
    source: "第六章 §2",
    question: "为什么一个集合有加法和数乘，还不一定是线性空间？",
    knowledge: "还必须满足交换、结合、零元素、负元素和四条分配/单位规则。",
    check: "不看书把八条规则分成三组。"
  },
  {
    id: "high-linear-space-definition-1214",
    date: "2026-12-14",
    title: "线性空间定义的四件套",
    priority: "高",
    source: "2026-12-14 · 第六章 §2 概念卡点",
    question: "为什么“一个集合里有向量”不等于“它是线性空间”？",
    knowledge: String.raw`线性空间必须同时具备四件套：集合 \(V\)、封闭的加法、封闭的数乘、八条运算律。八条律按 \(4+2+2\) 记忆：加法四条、数乘两条、分配两条；零元素和负元素必须按实际定义寻找，不一定分别是数字 \(0\) 和相反数。`,
    check: String.raw`分别判断：①平面第一象限是否是 \(\mathbb R^2\) 的子空间；②在 \(\mathbb R^+\) 上令 \(a\oplus b=ab,\ k\circ a=a^k\)，零元素和负元素各是什么。`
  },
  {
    id: "high-custom-scalar",
    title: "自定义数乘 \\(k\\circ\\alpha=\\alpha\\)",
    priority: "高",
    source: "第十一次作业 3(7)",
    question: "平面上通常加法、数乘定义为 \\(k\\circ\\alpha=\\alpha\\)，为什么不是线性空间？",
    knowledge: "取非零向量 \\(\\alpha\\)，有 \\(0\\circ\\alpha=\\alpha\\ne0\\)，违反数乘零元性质。",
    check: "用 \\(0\\circ\\alpha\\ne0\\) 写出一条反例。"
  },
  {
    id: "high-rplus",
    title: "\\(\\mathbb R_+\\) 的自定义运算",
    priority: "中",
    source: "第十一次作业 3(8)",
    question: "定义 \\(a\\oplus b=ab\\)、\\(k\\circ a=a^k\\)，为什么 \\(\\mathbb R_+\\) 反而可以构成线性空间？",
    knowledge: "此时零元素是 \\(1\\)，\\(\\alpha\\) 的负元素是 \\(\\alpha^{-1}\\)，必须按新运算验证，不能沿用普通加法直觉。",
    check: "写清零元素与负元素分别是什么。"
  },
  {
    id: "high-daily-2026-12-13",
    date: "2026-12-13",
    title: "12 月 13 日问答汇总：线性空间与基",
    priority: "高",
    source: "2026-12-13 · 当日学习问答",
    question: "怎样区分线性空间、线性相关、基和坐标这几层判断？",
    knowledge: "线性空间必须同时有合法加法、数乘和八条运算律；含零向量的向量组必线性相关；基必须线性无关且能张成整个空间；坐标依赖所选基。",
    check: "分别用一句话写出线性空间判定、线性相关判定、基的两个条件，并给同一向量换一组基后的坐标变化方法。"
  },
  {
    id: "system-daily-2026-12-14",
    date: "2026-12-14",
    title: "12 月 14 日问答汇总：自动维护规则",
    priority: "中",
    source: "2026-12-14 · 学习系统问答",
    question: "每天怎样自动维护？已有课程怎么办？问题汇总发布到哪里？",
    knowledge: "每日维护固定在 Asia/Shanghai 凌晨 03:00；下一天已有课程时直接覆盖而不重复追加；当天数分、高代问题、纠错和卡点要汇总到对应 App 的“需要巩固”。",
    check: "不看书复述：执行时间、已有内容如何处理、问题汇总的去向，以及下一天备用课程包应包含哪些部分。"
  }
];
