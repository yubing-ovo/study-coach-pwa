const reinforcementItems = [
  {
    id: "math-delta-dy",
    title: String.raw`\(\Delta y\) 与 \(dy\) 的区别`,
    priority: "高",
    source: "D1 微分定义",
    question: String.raw`为什么不能把 \(dy\) 当作真实增量？`,
    knowledge: String.raw`\(\Delta y\) 是真实变化，\(dy\) 是切线给出的线性主部；二者相差 \(o(\Delta x)\)。`,
    check: String.raw`用 \(y=x^2,\ x_0=1,\ \Delta x=0.01\) 口述一遍。`
  },
  {
    id: "math-o-delta",
    title: String.raw`\(o(\Delta x)\) 的含义与 \(A\)`,
    priority: "高",
    source: "定义 5.1.1",
    question: String.raw`定义中的 \(A\) 为什么与 \(\Delta x\) 无关？\(o(\Delta x)\) 为什么是误差？`,
    knowledge: String.raw`固定 \(x_0\) 后 \(A\) 是常数；误差除以 \(\Delta x\) 后仍趋于 \(0\)。`,
    check: String.raw`写出 \(\Delta y=A\Delta x+o(\Delta x)\) 并解释每个符号。`
  },
  {
    id: "math-form-invariance",
    title: "一阶形式不变与高阶形式不变",
    priority: "高",
    source: "5.1.2、5.1.3",
    question: String.raw`为什么一阶微分可写 \(dy=f'(u)\,du\)，高阶微分却一般不能？`,
    knowledge: String.raw`一阶时 \(du\) 自动吸收内层导数；高阶还会出现 \(d^2u\) 等额外项。`,
    check: String.raw`用 \(y=e^{x^2}\) 比较 \(d^2y\) 的两种写法。`
  },
  {
    id: "math-daily-2026-12-13",
    date: "2026-12-13",
    title: "12 月 13 日问答汇总：微分与 Taylor",
    priority: "高",
    source: "2026-12-13 · 当日学习问答",
    question: "三天合并学习后，哪些数分结论必须闭卷分清？",
    knowledge: String.raw`\(\Delta y\) 是真实增量，\(dy\) 是线性主部；一阶微分形式不变，高阶一般不变；Peano 余项只描述误差阶，不能直接当作误差上界。`,
    check: String.raw`闭卷完成三问：\(dy\) 与 \(\Delta y\) 的区别、高阶微分为什么不能机械套形式不变、求极限时怎样判断展开阶数足够。`
  },
  {
    id: "system-daily-2026-12-14",
    date: "2026-12-14",
    title: "12 月 14 日问答汇总：自动维护规则",
    priority: "中",
    source: "2026-12-14 · 学习系统问答",
    question: "每天怎样启动维护？已有课程怎么办？问题汇总发布到哪里？",
    knowledge: String.raw`不再按时间自动触发；用户在本维护对话发送“今天的学习结束”后立即开始。下一天已有课程时直接覆盖而不重复追加；当天问题、纠错和卡点要汇总到对应 App 的“需要巩固”。`,
    check: "不看书复述：启动信号、已有内容如何处理、问题汇总的去向，以及下一天备用课程包应包含哪些部分。"
  },
  {
    id: "math-daily-2026-12-14",
    date: "2026-12-14",
    title: "12 月 14 日问答汇总：高阶无穷小与等价无穷小",
    priority: "高",
    source: "2026-12-14 · 当日学习问题",
    question: String.raw`为什么 \(o(\Delta x)\) 不能当成等价无穷小？`,
    knowledge: String.raw`\(o(\Delta x)\) 是比 \(\Delta x\) 更高阶的无穷小，满足 \(\dfrac{o(\Delta x)}{\Delta x}\to0\)；等价无穷小要求两个量的比值趋于 \(1\)。`,
    check: String.raw`分别求 \(\dfrac{(\Delta x)^2}{\Delta x}\) 与 \(\dfrac{\sin\Delta x}{\Delta x}\) 的极限，并说出哪一个表示 \(o(\Delta x)\)、哪一个表示等价无穷小。`
  }
];
