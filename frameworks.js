const mindMapData = [
  {
    id: "math-ch5",
    label: "第 5 章",
    title: "第 5 章 · 函数的微分与 Taylor 公式",
    subtitle: "从一次线性近似，升级到高次多项式近似",
    system: ["导数", "微分", "高阶近似", "余项", "应用"],
    core: "局部近似：用简单对象代替复杂函数",
    stages: [
      {
        kicker: "起点",
        title: "局部变化量",
        question: "自变量动一点，函数值的变化怎样拆出可控制的线性主部？",
        formula: "\\(\\Delta y=A\\Delta x+o(\\Delta x)\\)",
        bridge: "一元函数中 \(A=f'(x_0)\)，所以“可微”与“可导”等价。",
        sections: ["5.1.1", "5.1.2"]
      },
      {
        kicker: "升级",
        title: "高阶修正",
        question: "一次近似不够时，二阶及更高阶变化怎样继续保留？",
        formula: "\\(d^2y=f''(x)dx^2\\)（x 为自变量）",
        bridge: "高阶微分通常不再具有形式不变性；复合变量会产生额外项。",
        sections: ["5.1.3"]
      },
      {
        kicker: "核心",
        title: "多项式逼近",
        question: "怎样用一个多项式复制函数在展开点附近的各阶变化？",
        formula: "\\(f(x)=P_n(x)+o((x-x_0)^n)\\)",
        bridge: "Peano 余项负责说明“误差是小量”，最常用于极限与展开。",
        sections: ["5.2.1"]
      },
      {
        kicker: "控误差",
        title: "定量余项",
        question: "只知道误差很小还不够，怎样给出可以计算的误差上界？",
        formula: "\\(R_n=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}\\)",
        bridge: "Lagrange 余项把误差变成界值问题，适合估值、不等式与极值。",
        sections: ["5.2.2"]
      },
      {
        kicker: "出口",
        title: "题型迁移",
        question: "考试拿到题时，展开点、阶数和余项形式应该怎样选？",
        formula: "\\(e^x,\\ \\sin x,\\ \\cos x,\\ \\ln(1+x)\\) 的 Maclaurin 展开",
        bridge: "先看题目要“极限、误差、不等号还是极值”，再决定保留到几阶。",
        sections: ["5.2.3"]
      }
    ],
    sections: [
      {
        code: "5.1.1",
        title: "微分的定义",
        page: "P150—151",
        nodes: ["\\(\\Delta y=A\\Delta x+o(\\Delta x)\\)", "\\(A\\) 是线性主部系数", "一元函数可微 \\(\\Leftrightarrow\\) 可导", "\\(dy=f'(x_0)\\,dx\\)"],
        exam: "求某点微分、判断可微、比较 \\(\\Delta y\\) 与 \\(dy\\)。"
      },
      {
        code: "5.1.2",
        title: "基本微分公式与运算",
        page: "P151—153",
        nodes: ["基本函数微分", "四则运算", "一阶形式不变性", "用切线做近似"],
        exam: "复合函数求微分、近似计算、判断一次项。"
      },
      {
        code: "5.1.3",
        title: "高阶微分",
        page: "P153—154",
        nodes: ["普通变量 \\(d^2y=f''(x)\\,dx^2\\)", "高阶形式一般不保持", "复合变量额外项"],
        exam: "区分普通变量与复合变量的高阶微分。"
      },
      {
        code: "5.2.1",
        title: "带 Peano 余项的 Taylor 公式",
        page: "P154—159",
        nodes: ["Taylor 多项式", "系数 \\(a_k=\\dfrac{f^{(k)}(x_0)}{k!}\\)", "常用 Maclaurin 展开", "指定阶展开"],
        exam: "求极限、展开函数、比较首项。"
      },
      {
        code: "5.2.2",
        title: "带 Lagrange 余项的 Taylor 公式",
        page: "P160—162",
        nodes: ["定量误差", "余项上界", "极值判别", "中值定理退化关系"],
        exam: "误差估计、不等式证明、判断极值。"
      },
      {
        code: "5.2.3",
        title: "Taylor 公式的应用",
        page: "P163—166",
        nodes: ["近似计算", "极限", "证明不等式", "端点与中点展开"],
        exam: "高阶综合题，先选展开点和阶数。"
      }
    ]
  },
  {
    id: "math-ch6",
    label: "第 6 章",
    title: "第 6 章 · 不定积分",
    subtitle: "由导数反求原函数，建立积分方法选择树",
    system: ["原函数", "基本积分表", "换元", "分部", "特殊函数"],
    core: "求所有原函数：积分方法很多，但选择顺序有规律",
    stages: [
      {
        kicker: "反问题",
        title: "从导数回到原函数",
        question: "已知导函数，怎样找回它的一整族原函数？",
        formula: "\\(\\int f(x)\\,dx=F(x)+C,\\quad F'(x)=f(x)\\)",
        bridge: "积分首先不是公式堆叠，而是求导的逆运算；常数 C 永远不能漏。",
        sections: ["6.1"]
      },
      {
        kicker: "识别结构",
        title: "第一换元：凑微分",
        question: "被积式里藏着某个函数的导数时，怎样把复合结构压成一个变量？",
        formula: "\\(\\int g(\\varphi(x))\\varphi'(x)\\,dx=\\int g(u)\\,du\\)",
        bridge: "先找“内层函数 + 它的导数”，这是最常先尝试的积分入口。",
        sections: ["6.2.1（二）"]
      },
      {
        kicker: "主动改形",
        title: "第二换元：换变量",
        question: "没有现成导数可凑时，怎样主动换变量把根式或分式化简？",
        formula: "\\(x=\\varphi(t),\\quad dx=\\varphi'(t)\\,dt\\)",
        bridge: "三角代换、倒代换、根式代换都服务于一件事：让积分结构变简单。",
        sections: ["6.2.1"]
      },
      {
        kicker: "降复杂度",
        title: "分部积分",
        question: "乘积型积分无法直接换元时，怎样把难算的因子转移出去？",
        formula: "\\(\\int u\\,dv=uv-\\int v\\,du\\)",
        bridge: "核心不是记公式，而是判断“求导后谁会更简单”，常与循环、递推结合。",
        sections: ["6.2.2"]
      },
      {
        kicker: "标准程序",
        title: "特殊函数收口",
        question: "有理式、三角有理式和根式积分，分别按什么固定程序处理？",
        formula: "\\(\\frac{P(x)}{Q(x)}\\longrightarrow\\) 因式分解 \\(\\longrightarrow\\) 部分分式",
        bridge: "先化简、再换元、最后才上通用程序；万能代换通常不是第一选择。",
        sections: ["6.3.1", "6.3.2—6.3.3"]
      }
    ],
    sections: [
      {
        code: "6.1",
        title: "不定积分的概念",
        page: "P167—171",
        nodes: ["原函数族", "\\(\\displaystyle\\int f(x)\\,dx=F(x)+C\\)", "12 个基本积分公式", "线性性质"],
        exam: "基础积分、代数变形、分段函数连续性。"
      },
      {
        code: "6.2.1（二）",
        title: "第一换元积分法",
        page: "P172—177",
        nodes: ["凑微分", "\\(\\displaystyle\\int g(\\varphi(x))\\varphi'(x)\\,dx\\)", "结构识别", "代回变量"],
        exam: "复合函数、线性内层、对数与指数结构。"
      },
      {
        code: "6.2.2",
        title: "分部积分法",
        page: "P177—180",
        nodes: ["\\(\\displaystyle\\int u\\,dv=uv-\\int v\\,du\\)", "选择 \\(u\\) 与 \\(dv\\)", "循环积分", "递推积分"],
        exam: "幂×指数/三角、反三角、对数、循环型。"
      },
      {
        code: "6.2.1",
        title: "第二换元积分法",
        page: "P172—177",
        nodes: ["三角代换", "倒代换", "根式代换", "变量范围与回代"],
        exam: "平方和、平方差、多种根式。"
      },
      {
        code: "6.3.1",
        title: "有理函数积分",
        page: "P181—185",
        nodes: ["真假分式", "因式分解", "部分分式", "待定系数"],
        exam: "高次分母、重因式、不可约二次因式。"
      },
      {
        code: "6.3.2—6.3.3",
        title: "三角有理式与简单无理式",
        page: "P185—188",
        nodes: ["万能代换", "优先凑微分", "根式整体代换", "配方"],
        exam: "万能代换通常不是首选，先找更简单的结构。"
      }
    ]
  },
  {
    id: "math-ch7",
    label: "第 7 章",
    title: "第 7 章 · 定积分",
    subtitle: "从无限细分求和，到微积分基本定理",
    system: ["分割", "Riemann 和", "可积条件", "变上限积分", "Newton–Leibniz"],
    core: "局部无限细分求和；再通过原函数计算总量",
    stages: [
      {
        kicker: "定义",
        title: "从分割到可积",
        question: "无限细分后的和为什么能稳定到一个数？什么函数才配拥有这个极限？",
        formula: "\\(\\int_a^b f(x)\\,dx=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i\\)",
        bridge: "先有分割、近似、求和、取极限；再用达布和与振幅判断极限是否存在。",
        sections: ["7.1", "7.2.1—7.2.2"]
      },
      {
        kicker: "规则",
        title: "性质与中值",
        question: "积分存在以后，怎样比较、估计并找到它的“平均值”？",
        formula: "\\(\\int_a^b f(x)\\,dx=f(\\xi)(b-a)\\)",
        bridge: "线性、保序、估值与中值定理，把积分从定义变成一个可推理的对象。",
        sections: ["7.2.3—7.2.4", "7.2.5"]
      },
      {
        kicker: "桥梁",
        title: "微积分基本定理",
        question: "一个看似复杂的面积总量，为什么能靠原函数两端相减得到？",
        formula: "\\(\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x),\quad \\int_a^b f(x)\\,dx=F(b)-F(a)\\)",
        bridge: "变上限积分把“积分”重新变成“函数”，Newton–Leibniz 才真正连接微分与积分。",
        sections: ["7.3①"]
      },
      {
        kicker: "计算",
        title: "换元、分部与对称性",
        question: "定积分已经会算，怎样利用上下限、奇偶性和周期性大幅缩短计算？",
        formula: "\\(\\int_a^b f(\\varphi(t))\\varphi'(t)\\,dt=\\int_{\\alpha}^{\\beta}f(u)\\,du\\)",
        bridge: "换元必须同步改上下限；奇偶、周期、Wallis 与积分余项是高频加速器。",
        sections: ["7.3②"]
      }
    ],
    sections: [
      {
        code: "7.1",
        title: "定积分的概念与性质",
        page: "P189—193",
        nodes: ["分割—近似—求和—取极限", "Riemann 和", "几何面积代数和", "线性与保序性"],
        exam: "和式转定积分、用定义计算简单积分。"
      },
      {
        code: "7.2.1—7.2.2",
        title: "可积条件",
        page: "P193—195",
        nodes: ["可积必有界", "振幅", "达布上下和", "可积准则"],
        exam: "判断有界函数是否可积、使用振幅控制。"
      },
      {
        code: "7.2.3—7.2.4",
        title: "积分性质与可积函数类",
        page: "P195—200",
        nodes: ["线性、保序、估值", "乘积可积", "连续函数可积", "有限个间断点可积"],
        exam: "积分不等式、比较大小、结构判定。"
      },
      {
        code: "7.2.5",
        title: "积分中值定理",
        page: "P200—202",
        nodes: ["第一中值定理", "第二中值定理", "第三中值定理"],
        exam: "函数平均值、积分极限、存在性证明。"
      },
      {
        code: "7.3①",
        title: "变上限积分与微积分基本定理",
        page: "P203—209",
        nodes: ["\\(F(x)=\\displaystyle\\int_a^x f(t)\\,dt\\)", "变上限求导", "原函数存在", "Newton–Leibniz"],
        exam: "变上限积分求导、洛必达、定积分计算。"
      },
      {
        code: "7.3②",
        title: "定积分换元与分部",
        page: "P209—211",
        nodes: ["换元同步改上下限", "定积分分部", "奇偶与周期对称", "Wallis 递推", "积分余项"],
        exam: "复杂定积分、对称性、递推公式。"
      }
    ]
  }
];
