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
  }
];
