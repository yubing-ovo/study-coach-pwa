const theoremLibrary = [
  {
    id: "high-ch6",
    label: "第 6 章",
    title: "第 6 章 · 线性空间",
    summary: String.raw`主线：线性空间 \(\to\) 基与坐标 \(\to\) 子空间 \(\to\) 直和与同构。`,
    extras: {
      "线性空间基本性质": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`零向量唯一、每个向量的负向量唯一；\(0\alpha=0\)、\(k0=0\)、\((-1)\alpha=-\alpha\)。`
        }
      ],
      "线性无关的基本判别": [
        {
          tone: "memory",
          source: "速记",
          text: String.raw`\(\alpha_1,\dots,\alpha_r\) 线性无关 \(\iff\) \(k_1\alpha_1+\cdots+k_r\alpha_r=0\) 只有零解；且无关组的表示法唯一。`
        }
      ],
      "基的交换与维数": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`在 \(n\) 维空间中，任意 \(n\) 个线性无关向量都构成基；任意 \(n+1\) 个向量必线性相关。`
        }
      ],
      "基变换与坐标变换": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`若旧坐标为 \(X\)，新坐标为 \(Y\)，则 \(X=AY\)、\(Y=A^{-1}X\)。这里 \(A\) 的列是新基向量在旧基下的坐标。`
        }
      ],
      "子空间判定": [
        {
          tone: "memory",
          source: "两步法",
          text: String.raw`先说明 \(W\ne\varnothing\)，再验证 \(\alpha,\beta\in W\Rightarrow\alpha+\beta\in W\)，以及 \(k\alpha\in W\)。`
        }
      ],
      "交与和的维数公式": [
        {
          tone: "memory",
          source: "必背",
          text: String.raw`\(\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)\)。`
        }
      ],
      "直和判定": [
        {
          tone: "slide",
          source: "等价结论",
          text: String.raw`\(W_1\oplus W_2\) \(\iff\) \(W_1\cap W_2=\{0\}\) \(\iff\) 零向量分解唯一 \(\iff\) \(\dim(W_1+W_2)=\dim W_1+\dim W_2\)。`
        }
      ],
      "同构判定": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`两个有限维线性空间同构 \(\iff\) 它们维数相同；任意 \(n\) 维空间都同构于 \(P^n\)。`
        }
      ]
    },
    items: [
      {
        kind: "定义",
        name: "集合与映射",
        statement: String.raw`映射 \(f:M\to N\) 给每个 \(x\in M\) 指定唯一的 \(f(x)\in N\)；单射、满射、双射分别刻画一一对应性质。`,
        use: "为线性空间和同构做语言准备。"
      },
      {
        kind: "定义",
        name: "线性空间",
        statement: String.raw`数域 \(P\) 上的集合 \(V\) 配有加法与数乘，且对任意 \(\alpha,\beta\in V\)、\(k\in P\)，都有 \(\alpha+\beta\in V\)、\(k\alpha\in V\)，并满足八条运算律。`,
        use: "所有线性空间判断的基础。"
      },
      {
        kind: "性质",
        name: "线性空间基本性质",
        statement: String.raw`零向量唯一；每个向量的负向量唯一；\(0\alpha=0\)、\(k0=0\)、\((-1)\alpha=-\alpha\)。`,
        use: "快速判断自定义运算的陷阱。"
      },
      {
        kind: "定义",
        name: "线性组合与线性表出",
        statement: String.raw`若 \(\alpha=k_1\alpha_1+k_2\alpha_2+\cdots+k_r\alpha_r\)，则称 \(\alpha\) 可由 \(\alpha_1,\dots,\alpha_r\) 线性表出。`,
        use: "方程组的向量解释。"
      },
      {
        kind: "定义",
        name: "线性相关与线性无关",
        statement: String.raw`若存在不全为零的 \(k_1,\dots,k_r\)，使 \(k_1\alpha_1+\cdots+k_r\alpha_r=0\)，则向量组线性相关；否则线性无关。`,
        use: "判断冗余向量和独立性。"
      },
      {
        kind: "定理",
        name: "线性无关的基本判别",
        statement: String.raw`\(\alpha_1,\dots,\alpha_r\) 线性无关 \(\iff\) 方程 \(k_1\alpha_1+\cdots+k_r\alpha_r=0\) 只有零解。`,
        use: "判断唯一表示和坐标。"
      },
      {
        kind: "定义",
        name: "基、维数与坐标",
        statement: String.raw`线性无关且能表出整个 \(V\) 的向量组称为基；基中向量的个数称为 \(\dim V\)。若 \(\alpha=x_1\varepsilon_1+\cdots+x_n\varepsilon_n\)，则 \((x_1,\dots,x_n)^T\) 是 \(\alpha\) 的坐标。`,
        use: "把抽象空间转成坐标计算。"
      },
      {
        kind: "定理",
        name: "基的交换与维数",
        statement: String.raw`在 \(n\) 维空间中，任意 \(n\) 个线性无关向量都是基；任意 \(n+1\) 个向量必线性相关。`,
        use: "判断一组向量是否构成基。"
      },
      {
        kind: "定理",
        name: "基变换与坐标变换",
        statement: String.raw`若新基满足 \((\eta_1,\dots,\eta_n)=(\varepsilon_1,\dots,\varepsilon_n)A\)，旧、新坐标分别为 \(X,Y\)，则 \(X=AY\)、\(Y=A^{-1}X\)。`,
        use: "不同基下坐标互化。"
      },
      {
        kind: "定理",
        name: "子空间判定",
        statement: String.raw`若 \(W\subseteq V\)、\(W\ne\varnothing\)，且对加法和数乘封闭，则 \(W\) 是 \(V\) 的子空间。`,
        use: "所有子空间判断题。"
      },
      {
        kind: "定理",
        name: "交与和的维数公式",
        statement: String.raw`\(\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)\)。`,
        use: "求子空间和、交的维数。"
      },
      {
        kind: "定理",
        name: "直和判定",
        statement: String.raw`\(V=W_1\oplus W_2\) \(\iff\) \(V=W_1+W_2\) 且 \(W_1\cap W_2=\{0\}\)。`,
        use: "判断分解是否唯一。"
      },
      {
        kind: "定理",
        name: "同构判定",
        statement: String.raw`线性空间之间的同构是保持加法与数乘的双射；有限维空间同构 \(\iff\) 维数相等。`,
        use: String.raw`把抽象空间化为 \(P^n\)。`
      }
    ]
  },
  {
    id: "high-ch7",
    label: "第 7 章",
    title: "第 7 章 · 线性变换",
    summary: String.raw`主线：线性变换 \(\to\) 矩阵表示 \(\to\) 特征值 \(\to\) 对角化与标准形。`,
    extras: {
      "线性变换基本性质": [
        {
          tone: "memory",
          source: "速记",
          text: String.raw`线性变换把零向量送到零向量：\(T(0)=0\)；并把线性组合送到对应的线性组合。`
        }
      ],
      "线性变换的矩阵": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`矩阵的第 \(j\) 列是 \(T(\varepsilon_j)\) 在该基下的坐标；先算基像，再按列排列。`
        }
      ],
      "不同基下矩阵相似": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`同一线性变换在不同基下的矩阵满足 \(A'=P^{-1}AP\)；相似矩阵具有相同的秩、迹、行列式和特征多项式。`
        }
      ],
      "特征多项式与特征值": [
        {
          tone: "memory",
          source: "速记",
          text: String.raw`特征值之和等于矩阵的迹，特征值之积等于矩阵的行列式。`
        },
        {
          tone: "slide",
          source: "反向提醒",
          text: String.raw`相似矩阵必有相同特征多项式；但特征多项式相同不一定相似。`
        }
      ],
      "不同特征值的特征向量无关": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`属于不同特征值的特征向量线性无关，可把不同特征子空间的基直接合并。`
        }
      ],
      "对角化判定": [
        {
          tone: "memory",
          source: "判定链",
          text: String.raw`\(A\) 可对角化 \(\iff\) 有 \(n\) 个线性无关特征向量 \(\iff\) 每个特征值的几何重数等于代数重数。`
        }
      ],
      "值域与核": [
        {
          tone: "memory",
          source: "秩—零度",
          text: String.raw`\(\dim V=\operatorname{rank}T+\operatorname{nullity}T\)；核越大，值域维数越小。`
        }
      ],
      "不变子空间与分块矩阵": [
        {
          tone: "slide",
          source: "课件补充",
          text: String.raw`若 \(V\) 能分解为不变子空间的直和，选择这些子空间的基合并，矩阵就化为分块对角形。`
        }
      ],
      "最小多项式与对角化": [
        {
          tone: "book",
          source: "教材推论",
          text: String.raw`最小多项式整除特征多项式，并与特征多项式有相同根；复矩阵可对角化 \(\iff\) 最小多项式无重根。`
        }
      ]
    },
    items: [
      {
        kind: "定义",
        name: "线性变换",
        statement: String.raw`若对任意 \(\alpha,\beta\in V\)、\(k\in P\)，都有 \(T(\alpha+\beta)=T\alpha+T\beta\)、\(T(k\alpha)=kT\alpha\)，则 \(T\) 是线性变换。`,
        use: "验证变换是否线性。"
      },
      {
        kind: "性质",
        name: "线性变换基本性质",
        statement: String.raw`\(T(0)=0\)、\(T(-\alpha)=-T\alpha\)，且 \(T\) 保持线性组合和线性关系。`,
        use: "快速判断和化简像。"
      },
      {
        kind: "定义",
        name: "线性变换的运算",
        statement: String.raw`线性变换可定义乘积、加法、数量乘法、逆变换和多项式运算。`,
        use: "处理变换方程和复合。"
      },
      {
        kind: "定理",
        name: "基像决定线性变换",
        statement: String.raw`只要给定一组基 \(\varepsilon_1,\dots,\varepsilon_n\) 的像 \(T\varepsilon_1,\dots,T\varepsilon_n\)，整个线性变换就被唯一确定。`,
        use: "构造线性变换、求矩阵。"
      },
      {
        kind: "定义",
        name: "线性变换的矩阵",
        statement: String.raw`把 \(T\varepsilon_1,\dots,T\varepsilon_n\) 在基 \(\varepsilon_1,\dots,\varepsilon_n\) 下的坐标按列排列，得到 \(T\) 的矩阵 \(A\)；向量像满足 \(Y=AX\)。`,
        use: String.raw`向量像由 \(Y=AX\) 计算。`
      },
      {
        kind: "定理",
        name: "不同基下矩阵相似",
        statement: String.raw`同一线性变换在两组基下的矩阵满足 \(A'=P^{-1}AP\)。`,
        use: "判断相似和选择合适基。"
      },
      {
        kind: "定义",
        name: "特征值与特征向量",
        statement: String.raw`若存在非零向量 \(\alpha\)，使 \(T\alpha=\lambda\alpha\)，则 \(\lambda\) 是特征值，\(\alpha\) 是对应特征向量。`,
        use: "求特征值、特征向量。"
      },
      {
        kind: "定理",
        name: "特征多项式与特征值",
        statement: String.raw`特征值是特征多项式 \(\det(\lambda E-A)\) 的根；相似矩阵有相同特征多项式。`,
        use: "求特征值、判断相似必要条件。"
      },
      {
        kind: "定理",
        name: "不同特征值的特征向量无关",
        statement: String.raw`属于不同特征值的特征向量线性无关。`,
        use: "判断可对角化的常用入口。"
      },
      {
        kind: "定理",
        name: "对角化判定",
        statement: String.raw`\(n\) 维线性变换可对角化 \(\iff\) 有 \(n\) 个线性无关特征向量 \(\iff\) \(V=\bigoplus_{\lambda}V_\lambda\)。`,
        use: "判断矩阵能否相似对角化。"
      },
      {
        kind: "定理",
        name: "值域与核",
        statement: String.raw`\(\operatorname{Im}T\) 与 \(\ker T\) 都是子空间，且 \(\dim V=\operatorname{rank}T+\operatorname{nullity}T\)。`,
        use: "求秩、零度、核和值域。"
      },
      {
        kind: "定理",
        name: "不变子空间与分块矩阵",
        statement: String.raw`若 \(T(W)\subseteq W\)，则 \(W\) 是不变子空间；若 \(V\) 分解为不变子空间的直和，则矩阵化为分块对角形。`,
        use: "化简矩阵、分析结构。"
      },
      {
        kind: "定理",
        name: "Jordan 标准形",
        statement: String.raw`复域有限维空间中，任意线性变换在适当基下都可化为 Jordan 形矩阵 \(J\)。`,
        use: "识别不能对角化的标准形式。"
      },
      {
        kind: "定义",
        name: "最小多项式",
        statement: String.raw`使 \(m_A(A)=0\) 的次数最低的首一多项式 \(m_A\)，称为矩阵 \(A\) 的最小多项式。`,
        use: "判断对角化和简化多项式运算。"
      },
      {
        kind: "定理",
        name: "Hamilton–Cayley 定理",
        statement: String.raw`矩阵代入自己的特征多项式等于零矩阵：\(f_A(A)=0\)。`,
        use: "矩阵恒等式和降幂。"
      },
      {
        kind: "定理",
        name: "最小多项式与对角化",
        statement: String.raw`最小多项式整除特征多项式，并与特征多项式有相同根；复矩阵可对角化 \(\iff\) 最小多项式无重根。`,
        use: "判断可对角化、处理 Jordan 结构。"
      }
    ]
  }
];
