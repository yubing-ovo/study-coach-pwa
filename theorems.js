const theoremLibrary = [
  {
    id: "math-ch5",
    label: "第 5 章",
    title: "第 5 章 · 微分与 Taylor 公式",
    summary: String.raw`主线：先用线性函数做局部近似，再用高次多项式提高近似精度。`,
    extras: {
      "可微与连续": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`一元函数可微必连续，但连续不一定可导。例如 \(y=|x|\) 在 \(x=0\) 处连续但不可导。`
        },
        {
          tone: "memory",
          source: "速记",
          text: String.raw`先求导，再乘 \(dx\)：\(dy=f'(x_0)\,dx\)。`
        }
      ],
      "一阶形式不变性": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`一阶微分保持形式不变；二阶及以上的微分在一般复合变量下会产生额外项。`
        }
      ],
      "Taylor 多项式": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`在同一展开点、同一阶数并满足相应余项条件时，Taylor 多项式由函数唯一确定。`
        },
        {
          tone: "memory",
          source: "常用展开",
          text: String.raw`熟记 \(e^x\)、\(\sin x\)、\(\cos x\)、\(\ln(1+x)\) 和 \((1+x)^\alpha\) 的低阶 Maclaurin 展开。`
        }
      ],
      "Peano 余项 Taylor 公式": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`Peano 余项只说明局部误差的阶，适合求极限和比较无穷小，通常不直接给出定量误差上界。`
        }
      ],
      "Lagrange 余项 Taylor 公式": [
        {
          tone: "memory",
          source: "误差速记",
          text: String.raw`若 \(|f^{(n+1)}(t)|\le M\)，则 \(|R_n(x)|\le \dfrac{M}{(n+1)!}|x-x_0|^{n+1}\)。`
        }
      ]
    },
    items: [
      {
        kind: "定义",
        name: "可微与微分",
        statement: String.raw`若 \(\Delta y=A\Delta x+o(\Delta x)\)，则称 \(y=f(x)\) 在 \(x_0\) 可微，线性主部 \(A\Delta x\) 称为微分 \(dy\)。`,
        use: String.raw`判断可微性、计算微分 \(dy\)。`
      },
      {
        kind: "定理",
        name: "可微与可导等价",
        statement: String.raw`一元函数在一点可微，当且仅当该点可导，并且 \(dy=f'(x_0)\,dx\)。`,
        use: String.raw`把微分计算转化为导数计算。`
      },
      {
        kind: "公式",
        name: "一阶形式不变性",
        statement: String.raw`无论 \(u\) 是自变量还是 \(u=\varphi(x)\)，一阶微分都满足 \(dy=f'(u)\,du\)。`,
        use: String.raw`处理复合函数的一阶微分。`
      },
      {
        kind: "公式",
        name: "高阶微分",
        statement: String.raw`当 \(x\) 是自变量时，\(d^2y=f''(x)\,dx^2\)。若 \(x=x(t)\)，则 \(d^2y=f''(x)\,dx^2+f'(x)\,d^2x\)。`,
        use: String.raw`区分自变量与复合变量，判断高阶微分形式不变性。`
      },
      {
        kind: "定义",
        name: "Taylor 多项式",
        statement: String.raw`\(T_n(x)=\displaystyle\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k\)。`,
        use: String.raw`在 \(x_0\) 附近用 \(n\) 次多项式近似函数。`
      },
      {
        kind: "定理",
        name: "Peano 余项 Taylor 公式",
        statement: String.raw`若 \(f\) 在 \(x_0\) 的邻域内有直到 \(n\) 阶的导数，则 \(f(x)=T_n(x)+o\bigl((x-x_0)^n\bigr)\)。`,
        use: String.raw`求极限、判断局部误差阶、比较无穷小。`
      },
      {
        kind: "定理",
        name: "高阶导数极值判别",
        statement: String.raw`若 \(f'(x_0)=f''(x_0)=\cdots=f^{(k-1)}(x_0)=0\)，且 \(f^{(k)}(x_0)\ne0\)，则 \(k\) 为奇数时 \(x_0\) 不是极值点；\(k\) 为偶数时，可按 \(f^{(k)}(x_0)\) 的符号判断极大或极小。`,
        use: String.raw`判断高阶导数意义下的局部极值。`
      },
      {
        kind: "定理",
        name: "Lagrange 余项 Taylor 公式",
        statement: String.raw`\(R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}\)，其中 \(\xi\) 位于 \(x_0\) 与 \(x\) 之间。`,
        use: String.raw`定量误差估计和不等式证明。`
      }
    ]
  },
  {
    id: "math-ch6",
    label: "第 6 章",
    title: "第 6 章 · 不定积分",
    summary: String.raw`主线：基本积分表、换元、分部积分和特殊函数拆分。`,
    extras: {
      "原函数": [
        {
          tone: "book",
          source: "后续结论",
          text: String.raw`区间上的连续函数一定存在原函数；有第一类间断点的函数不可能有原函数。`
        }
      ],
      "换元积分法": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`第一换元法先找内层函数及其导数；第二换元法主动把复杂变量换成简单变量。`
        },
        {
          tone: "memory",
          source: "检查方法",
          text: String.raw`积分结果求导应回到原被积函数，且不定积分不要漏写常数 \(C\)。`
        }
      ],
      "分部积分法": [
        {
          tone: "slide",
          source: "选法补充",
          text: String.raw`通常按“反三角、对数、幂、三角、指数”的优先顺序选择 \(u\)，但结构简单的因子应优先。`
        }
      ],
      "有理函数部分分式分解": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`先化为真分式；重因式要写全从 \(1\) 次到重数各次的分式，不可约二次因式的分子保留一次式。`
        }
      ],
      "基本积分表": [
        {
          tone: "memory",
          source: "复习标准",
          text: String.raw`基本积分表不只是背诵目标，关键是看到被积式后能迅速判断应拆项、凑微分、换元还是分部。`
        }
      ]
    },
    items: [
      {
        kind: "定义",
        name: "原函数",
        statement: String.raw`若 \(F'(x)=f(x)\)，则称 \(F(x)\) 是 \(f(x)\) 的一个原函数。`,
        use: String.raw`理解积分是求导的逆运算。`
      },
      {
        kind: "定义",
        name: "不定积分",
        statement: String.raw`\(f(x)\) 的全部原函数记作 \(\displaystyle\int f(x)\,dx=F(x)+C\)。`,
        use: String.raw`所有不定积分计算。`
      },
      {
        kind: "定理",
        name: "不定积分的线性性质",
        statement: String.raw`\(\displaystyle\int[af(x)+bg(x)]\,dx=a\int f(x)\,dx+b\int g(x)\,dx\)。`,
        use: String.raw`拆项、合并积分。`
      },
      {
        kind: "定理",
        name: "换元积分法",
        statement: String.raw`第一换元法：\(\displaystyle\int g(\varphi(x))\varphi'(x)\,dx=G(\varphi(x))+C\)；第二换元法：\(\displaystyle\int f(x)\,dx=\int f(\varphi(t))\varphi'(t)\,dt\)。`,
        use: String.raw`处理复合结构、三角代换、倒代换和根式代换。`
      },
      {
        kind: "定理",
        name: "分部积分法",
        statement: String.raw`\(\displaystyle\int u\,dv=uv-\int v\,du\)。`,
        use: String.raw`处理幂与指数、幂与三角、反三角、对数及循环积分。`
      },
      {
        kind: "定理",
        name: "有理函数部分分式分解",
        statement: String.raw`有理真分式可按照分母的一次因式、重一次因式和不可约二次因式，分解为若干简单分式之和。`,
        use: String.raw`计算有理函数积分、使用待定系数法。`
      },
      {
        kind: "公式",
        name: "基本积分表",
        statement: String.raw`包括幂函数、指数函数、对数函数、基本三角函数和反三角函数的标准积分公式。`,
        use: String.raw`作为所有积分计算的最终落点。`
      }
    ]
  },
  {
    id: "math-ch7",
    label: "第 7 章",
    title: "第 7 章 · 定积分",
    summary: String.raw`主线：Riemann 和、可积条件、微积分基本定理与定积分计算。`,
    extras: {
      "可积必有界": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`有界是可积的必要条件，但不是充分条件；有界函数仍可能不可积。`
        }
      ],
      "可积函数类": [
        {
          tone: "memory",
          source: "快速判断",
          text: String.raw`连续函数、单调函数、有界且只有有限个间断点的函数都可积。`
        }
      ],
      "积分第一中值定理": [
        {
          tone: "memory",
          source: "几何意义",
          text: String.raw`连续函数的定积分等于某个函数值乘以区间长度，即存在“积分平均值”。`
        }
      ],
      "变上限积分求导": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`上下限是函数时，先用区间可加性拆开，再使用链式法则，不能只把上限直接代入被积函数。`
        }
      ],
      "Newton–Leibniz 公式": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`连续函数一定存在原函数，因此连续函数的定积分都可用 Newton–Leibniz 公式计算。`
        }
      ],
      "定积分换元与分部": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`定积分换元必须同步改变积分上下限。`
        },
        {
          tone: "memory",
          source: "对称加速",
          text: String.raw`关于原点对称时，奇函数积分为 \(0\)，偶函数积分为两倍；周期函数平移一个周期后积分不变。`
        }
      ]
    },
    items: [
      {
        kind: "定义",
        name: "Riemann 定积分",
        statement: String.raw`若任意分割与取点下，积分和随最大区间长度趋于 \(0\) 都趋于同一个极限 \(I\)，则称 \(f\) 在区间上可积，并记 \(\displaystyle I=\int_a^b f(x)\,dx\)。`,
        use: String.raw`定积分的根本定义。`
      },
      {
        kind: "定理",
        name: "可积必有界",
        statement: String.raw`若 \(f\) 在 \([a,b]\) 上可积，则 \(f\) 在 \([a,b]\) 上有界。`,
        use: String.raw`判断不可积、证明必要条件。`
      },
      {
        kind: "定义",
        name: "达布上下和",
        statement: String.raw`上达布和 \(S(T)=\displaystyle\sum_{i=1}^{n}M_i\Delta x_i\)，下达布和 \(s(T)=\displaystyle\sum_{i=1}^{n}m_i\Delta x_i\)。`,
        use: String.raw`研究有界函数的可积性。`
      },
      {
        kind: "定理",
        name: "可积准则",
        statement: String.raw`有界函数可积，当且仅当上积分等于下积分，也等价于振幅和 \(\displaystyle\sum_{i=1}^{n}\omega_i\Delta x_i\) 可任意小。`,
        use: String.raw`证明函数可积。`
      },
      {
        kind: "性质",
        name: "定积分基本性质",
        statement: String.raw`包括线性性、保号性、保序性、估值性质、乘积可积、绝对可积和区间可加性。`,
        use: String.raw`比较积分大小和证明不等式。`
      },
      {
        kind: "定理",
        name: "可积函数类",
        statement: String.raw`连续函数、单调函数、有界且只有有限个间断点的函数都可积。`,
        use: String.raw`快速判断常见函数是否可积。`
      },
      {
        kind: "定理",
        name: "积分第一中值定理",
        statement: String.raw`若 \(f\) 在 \([a,b]\) 上连续，则存在 \(\xi\in[a,b]\)，使 \(\displaystyle\int_a^b f(x)\,dx=f(\xi)(b-a)\)。`,
        use: String.raw`处理平均值、极限和存在性问题。`
      },
      {
        kind: "定理",
        name: "积分第二、第三中值定理",
        statement: String.raw`含单调因子的积分可把部分因子移到积分外，并取某个中间点的函数值。`,
        use: String.raw`估计振荡积分和乘积型积分。`
      },
      {
        kind: "定理",
        name: "变上限积分求导",
        statement: String.raw`若 \(f\) 连续，\(\displaystyle F(x)=\int_a^x f(t)\,dt\)，则 \(F'(x)=f(x)\)。`,
        use: String.raw`与洛必达法则结合求极限。`
      },
      {
        kind: "定理",
        name: "原函数存在定理",
        statement: String.raw`连续函数的变上限积分就是它的一个原函数。`,
        use: String.raw`连接微分与积分。`
      },
      {
        kind: "定理",
        name: "Newton–Leibniz 公式",
        statement: String.raw`若 \(F\) 是 \(f\) 在 \([a,b]\) 上的原函数，则 \(\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)\)。`,
        use: String.raw`定积分计算的核心公式。`
      },
      {
        kind: "定理",
        name: "定积分换元与分部",
        statement: String.raw`定积分换元时积分上下限同步改变；分部公式为 \(\displaystyle\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du\)。`,
        use: String.raw`计算复杂定积分。`
      },
      {
        kind: "公式",
        name: "Wallis 递推公式",
        statement: String.raw`\(\displaystyle\int_0^{\pi/2}\sin^n x\,dx\) 与 \(\displaystyle\int_0^{\pi/2}\cos^n x\,dx\) 可按 \(n\) 的奇偶性递推。`,
        use: String.raw`计算高次三角函数积分。`
      },
      {
        kind: "定理",
        name: "Taylor 公式积分余项",
        statement: String.raw`\(\displaystyle R_n(x)=\frac1{n!}\int_{x_0}^{x}(x-t)^n f^{(n+1)}(t)\,dt\)。`,
        use: String.raw`处理第 5、7 章综合题。`
      }
    ]
  }
];
