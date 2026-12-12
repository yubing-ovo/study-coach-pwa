const reinforcementItems = [
  {
    id: "math-delta-dy",
    title: "Δy 与 dy 的区别",
    priority: "高",
    source: "D1 微分定义",
    question: "为什么不能把 dy 当作真实增量？",
    knowledge: "Δy 是真实变化，dy 是切线给出的线性主部；二者相差 o(Δx)。",
    check: "用 y=x²、x₀=1、Δx=0.01 口述一遍。"
  },
  {
    id: "math-o-delta",
    title: "o(Δx) 的含义与 A",
    priority: "高",
    source: "定义 5.1.1",
    question: "定义中的 A 为什么与 Δx 无关？o(Δx) 为什么是误差？",
    knowledge: "固定 x₀ 后 A 是常数；误差除以 Δx 后仍趋于 0。",
    check: "写出 Δy=AΔx+o(Δx) 并解释每个符号。"
  },
  {
    id: "math-form-invariance",
    title: "一阶形式不变与高阶形式不变",
    priority: "中",
    source: "5.1.2—5.1.3",
    question: "为什么一阶微分可写 f′(u)du，高阶微分却一般不能？",
    knowledge: "一阶时 du 自动吸收内层导数；高阶还会出现 d²u 等额外项。",
    check: "用 y=e^(x²) 比较 d²y 的两种写法。"
  }
];
