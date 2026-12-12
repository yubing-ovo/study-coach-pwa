const theoremLibrary = [
  {
    id: "math-ch5",
    label: "第 5 章",
    title: "第 5 章 · 微分与 Taylor 公式",
    summary: "主线：局部线性化，以及用高次多项式提高近似精度。",
    extras: {
      "可微与可导等价": [
        { tone: "book", source: "教材推论", text: "一元函数可微必连续；连续不一定可导，例如 y=|x| 在 0 点。" },
        { tone: "memory", source: "速记", text: "先求导，再乘 dx：dy=f′(x₀)dx。" }
      ],
      "一阶形式不变性": [
        { tone: "slide", source: "课件补充", text: "一阶微分形式不变；高阶微分在复合变量下通常会产生额外项。" }
      ],
      "Taylor 多项式": [
        { tone: "book", source: "教材推论", text: "同一展开点、同一阶数下，满足相应 Peano 条件的 Taylor 多项式唯一。" },
        { tone: "memory", source: "常用展开", text: "必须熟记 eˣ、sin x、cos x、ln(1+x)、(1+x)ᵅ 的低阶 Maclaurin 展开。" }
      ],
      "Peano 余项 Taylor 公式": [
        { tone: "slide", source: "课件补充", text: "Peano 余项只说明局部误差阶，适合极限与首项比较，通常不直接给出定量误差上界。" }
      ],
      "Lagrange 余项 Taylor 公式": [
        { tone: "memory", source: "误差速记", text: "若 |f⁽ⁿ⁺¹⁾(x)|≤M，则 |Rₙ|≤M|x−x₀|ⁿ⁺¹/(n+1)!。" }
      ]
    },
    items: [
      { kind: "定义", name: "可微与微分", statement: "若 Δy=AΔx+o(Δx)，则称函数在 x₀ 可微，线性主部 AΔx 称为微分 dy。", use: "判断可微、求 dy。" },
      { kind: "定理", name: "可微与可导等价", statement: "一元函数在一点可微当且仅当该点可导，并且 dy=f′(x₀)dx。", use: "把微分计算转化为导数计算。" },
      { kind: "公式", name: "一阶形式不变性", statement: "无论 u 是自变量还是 φ(x)，一阶微分都有 dy=f′(u)du。", use: "处理复合函数微分。" },
      { kind: "公式", name: "高阶微分", statement: "自变量为 x 时，d²y=f″(x)dx²；复合变量时会出现额外项。", use: "区分普通变量和复合变量。" },
      { kind: "定义", name: "Taylor 多项式", statement: "Tₙ(x)=Σ f⁽ᵏ⁾(x₀)/k!·(x−x₀)ᵏ。", use: "局部高次近似。" },
      { kind: "定理", name: "Peano 余项 Taylor 公式", statement: "f(x)=Tₙ(x)+o((x−x₀)ⁿ)，只需 x₀ 处有 n 阶导数。", use: "求极限、判断误差阶。" },
      { kind: "定理", name: "k 阶导数极值判别", statement: "前 k−1 阶导数为 0、第 k 阶导数非 0 时，k 为奇数则非极值，k 为偶数时按第 k 阶导数符号判断极大或极小。", use: "高阶极值判断。" },
      { kind: "定理", name: "Lagrange 余项 Taylor 公式", statement: "Rₙ=f⁽ⁿ⁺¹⁾(ξ)/(n+1)!·(x−x₀)ⁿ⁺¹，ξ 位于 x₀ 与 x 之间。", use: "定量误差估计和不等式证明。" }
    ]
  },
  {
    id: "math-ch6",
    label: "第 6 章",
    title: "第 6 章 · 不定积分",
    summary: "主线：基本积分表 + 换元 + 分部 + 特殊函数拆分。",
    extras: {
      "原函数": [
        { tone: "book", source: "后续结论", text: "区间上的连续函数一定存在原函数；有第一类间断点的函数不可能有原函数。" }
      ],
      "换元积分法": [
        { tone: "slide", source: "课件补充", text: "第一换元先找“内层函数 + 其导数”；第二换元主动把复杂变量换成简单变量。" },
        { tone: "memory", source: "检查方法", text: "积分结果求导应回到原被积函数，且不定积分不要漏写常数 C。" }
      ],
      "分部积分法": [
        { tone: "slide", source: "选法补充", text: "常按“反三角、对数、幂、三角、指数”的顺序优先把谁设为 u，但结构简单永远优先。" }
      ],
      "有理函数部分分式分解": [
        { tone: "book", source: "教材推论", text: "先化真分式；重因式要写全 1 次到重数各级，不可约二次因式分子保留一次式。" }
      ],
      "基本积分表": [
        { tone: "memory", source: "复习标准", text: "基本表不是背完就结束，目标是看到被积式能迅速判断应拆、凑微分、换元还是分部。" }
      ]
    },
    items: [
      { kind: "定义", name: "原函数", statement: "若 F′(x)=f(x)，则 F(x) 是 f(x) 的一个原函数。", use: "理解积分是求导的逆运算。" },
      { kind: "定义", name: "不定积分", statement: "f(x) 的全部原函数记作 ∫f(x)dx=F(x)+C。", use: "所有不定积分计算。" },
      { kind: "定理", name: "不定积分的线性性质", statement: "∫[af(x)+bg(x)]dx=a∫f(x)dx+b∫g(x)dx。", use: "拆项、合并积分。" },
      { kind: "定理", name: "换元积分法", statement: "第一换元：∫g(φ(x))φ′(x)dx=G(φ(x))+C；第二换元：∫f(x)dx=∫f(φ(t))φ′(t)dt。", use: "复合结构、三角代换、倒代换和根式代换。" },
      { kind: "定理", name: "分部积分法", statement: "∫u dv=uv−∫v du。", use: "幂×指数/三角、反三角、对数和循环积分。" },
      { kind: "定理", name: "有理函数部分分式分解", statement: "有理真分式可按分母的一次、重一次和不可约二次因式分解为部分分式之和。", use: "有理函数积分、待定系数。" },
      { kind: "公式", name: "基本积分表", statement: "幂函数、指数函数、对数函数、基本三角和反三角函数的积分公式。", use: "所有积分计算的最终落点。" }
    ]
  },
  {
    id: "math-ch7",
    label: "第 7 章",
    title: "第 7 章 · 定积分",
    summary: "主线：Riemann 和 → 可积条件 → 微积分基本定理 → 定积分计算。",
    extras: {
      "可积必有界": [
        { tone: "book", source: "教材推论", text: "有界是可积的必要条件，但不是充分条件；有界函数仍可能不可积。" }
      ],
      "可积函数类": [
        { tone: "memory", source: "快速判定", text: "连续函数可积、单调函数可积、有界且只有有限个间断点的函数可积。" }
      ],
      "积分第一中值定理": [
        { tone: "memory", source: "几何意义", text: "连续函数在区间上的积分等于某个函数值乘以区间长度，即存在“积分平均值”。" }
      ],
      "变上限积分求导": [
        { tone: "slide", source: "课件补充", text: "遇到上下限是函数时先用区间可加性拆开，再套链式法则，不能直接只把上限替换进被积函数。" }
      ],
      "Newton–Leibniz 公式": [
        { tone: "book", source: "教材推论", text: "连续函数一定存在原函数，因此连续函数的定积分都能用 Newton–Leibniz 公式计算。" }
      ],
      "定积分换元与分部": [
        { tone: "slide", source: "课件补充", text: "定积分换元必须同步改上下限；算出原函数后若仍用旧变量，才需要代回。" },
        { tone: "memory", source: "对称加速", text: "关于原点对称：奇函数积分为 0，偶函数翻倍；周期函数平移一个周期后积分不变。" }
      ]
    },
    items: [
      { kind: "定义", name: "Riemann 定积分", statement: "任意分割与取点下，积分和随最大区间长度趋于 0 都趋于同一个极限 I，则 f 在区间上可积。", use: "定积分的根本定义。" },
      { kind: "定理", name: "可积必有界", statement: "若 f 在 [a,b] 上可积，则 f 在 [a,b] 上有界。", use: "判断不可积、证明必要条件。" },
      { kind: "定义", name: "达布上下和", statement: "S(T)=ΣMᵢΔxᵢ，s(T)=ΣmᵢΔxᵢ；它们的极限分别称为上、下积分。", use: "研究有界函数的可积性。" },
      { kind: "定理", name: "可积准则", statement: "有界函数可积当且仅当上积分等于下积分，等价于振幅和 ΣωᵢΔxᵢ 可任意小。", use: "证明函数可积。" },
      { kind: "性质", name: "定积分基本性质", statement: "线性、保号与保序、估值、乘积可积、绝对可积、区间可加。", use: "比较积分大小和证明不等式。" },
      { kind: "定理", name: "可积函数类", statement: "连续函数、单调函数、有界且只有有限个间断点的函数都可积。", use: "快速判断常见函数可积。" },
      { kind: "定理", name: "积分第一中值定理", statement: "连续函数 f 在 [a,b] 上存在 ξ，使 ∫ₐᵇf=f(ξ)(b−a)。", use: "平均值、极限和存在性。" },
      { kind: "定理", name: "积分第二、第三中值定理", statement: "含单调因子的积分可把一部分因子移到积分外，并使用某个中间点。", use: "振荡积分、乘积型积分估计。" },
      { kind: "定理", name: "变上限积分求导", statement: "若 f 连续，F(x)=∫ₐˣf(t)dt 可导，且 F′(x)=f(x)。", use: "与洛必达结合求极限。" },
      { kind: "定理", name: "原函数存在定理", statement: "连续函数的变上限积分就是它的一个原函数。", use: "连接微分与积分。" },
      { kind: "定理", name: "Newton–Leibniz 公式", statement: "若 F 是 f 在 [a,b] 上的原函数，则 ∫ₐᵇf(x)dx=F(b)−F(a)。", use: "定积分计算的核心公式。" },
      { kind: "定理", name: "定积分换元与分部", statement: "定积分换元要同步改变上下限；分部公式为 ∫u dv=[uv]−∫v du。", use: "复杂定积分计算。" },
      { kind: "公式", name: "Wallis 递推公式", statement: "∫₀^{π/2}sinⁿx dx 与 ∫₀^{π/2}cosⁿx dx 可按 n 的奇偶递推。", use: "三角函数高次幂积分。" },
      { kind: "定理", name: "Taylor 公式积分余项", statement: "Taylor 展开的余项可写成积分形式 Rₙ=1/n!∫(x−t)ⁿf⁽ⁿ⁺¹⁾(t)dt。", use: "第 5、7 章综合题。" }
    ]
  }
];
