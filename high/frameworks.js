const mindMapData = [
  {
    id: "high-ch6",
    label: "第 6 章",
    title: "第 6 章 · 线性空间",
    subtitle: "从集合与运算抽象出维数、坐标和子空间结构",
    system: ["集合映射", "线性空间", "基与坐标", "子空间", "直和", "同构"],
    core: "向量、矩阵、多项式共享的线性结构",
    stages: [
      {
        kicker: "抽象对象",
        title: "线性空间",
        question: "为什么向量、矩阵和多项式可以放进同一套加法与数乘语言？",
        formula: "\\(\\alpha,\\beta\\in V:\\quad \\alpha+\\beta\\in V,\\quad k\\alpha\\in V\\)",
        bridge: "先验证八条运算律，再从公理推出零向量、负向量和 \\(0\\alpha=0\\) 等基本结论。",
        sections: ["§1", "§2"]
      },
      {
        kicker: "有限表示",
        title: "基与坐标",
        question: "一个抽象空间怎样被有限个向量和一组坐标完全刻画？",
        formula: "\\(\\alpha=x_1\\alpha_1+\\cdots+x_n\\alpha_n\\)",
        bridge: "线性无关负责“表示不重复”，生成负责“每个向量都表示得到”，两者合起来才是基。",
        sections: ["§3", "§4"]
      },
      {
        kicker: "内部结构",
        title: "子空间",
        question: "怎样从大空间中切出一个仍然保持线性运算的小空间？",
        formula: "\\(W_1+W_2=\\{\\alpha_1+\\alpha_2\\mid\\alpha_i\\in W_i\\}\\)",
        bridge: "子空间先证非空与两种封闭；交、和与维数公式负责量化它们的重叠关系。",
        sections: ["§5", "§6"]
      },
      {
        kicker: "拆分比较",
        title: "直和与同构",
        question: "什么时候两个子空间互不干扰？什么时候两个空间本质上是同一个空间？",
        formula: "\\(V=W_1\\oplus W_2\\iff V=W_1+W_2,\\ W_1\\cap W_2=\\{0\\}\\)",
        bridge: "直和看“分解是否唯一”，同构看“是否存在保持运算的双射”；有限维下都由维数收口。",
        sections: ["§7", "§8"]
      }
    ],
    sections: [
      {
        code: "§1",
        title: "集合与映射",
        page: "P169—170",
        nodes: ["集合与子集", "映射", "单射、满射、双射", "映射复合"],
        exam: "判断映射性质，说明双射等于单射加满射。"
      },
      {
        code: "§2",
        title: "线性空间的定义与性质",
        page: "P171—174",
        nodes: ["加法与数量乘法", "八条运算律", "零向量", "负向量"],
        exam: "判断自定义运算是否构成线性空间。"
      },
      {
        code: "§3",
        title: "维数、基与坐标",
        page: "P175—180",
        nodes: ["线性组合", "线性相关与无关", "基与维数", "坐标"],
        exam: "判断相关性、求极大无关组、求基和坐标。"
      },
      {
        code: "§4",
        title: "基变换与坐标变换",
        page: "P181—183",
        nodes: ["旧基与新基", "过渡矩阵", "坐标变换"],
        exam: "先写清新基由旧基线性表示的系数列。"
      },
      {
        code: "§5",
        title: "线性子空间",
        page: "P184—187",
        nodes: ["非空子集", "对加法和数乘封闭", "生成子空间"],
        exam: "两步法判断子空间；用不封闭反例排除。"
      },
      {
        code: "§6",
        title: "子空间的交与和",
        page: "P188—190",
        nodes: ["交集", "和空间", "维数公式"],
        exam: "\\(\\dim(W_1+W_2)=\\dim W_1+\\dim W_2-\\dim(W_1\\cap W_2)\\)。"
      },
      {
        code: "§7",
        title: "子空间的直和",
        page: "P191—193",
        nodes: ["分解唯一", "交为零", "维数相加"],
        exam: "用三条等价判定快速判断直和。"
      },
      {
        code: "§8",
        title: "线性空间的同构",
        page: "P193—194",
        nodes: ["保持加法与数乘", "双射", "维数相同"],
        exam: "有限维线性空间同构当且仅当维数相同。"
      }
    ]
  },
  {
    id: "high-ch7",
    label: "第 7 章",
    title: "第 7 章 · 线性变换",
    subtitle: "从映射结构到矩阵、特征值、标准形",
    system: ["定义", "运算", "矩阵", "特征值", "对角化", "值域核", "不变子空间", "Jordan"],
    core: "线性变换保持加法与数乘；取基后化为矩阵问题",
    stages: [
      {
        kicker: "线性对象",
        title: "变换与运算",
        question: "一个映射要满足什么，才能像矩阵一样进行加法、数乘和复合？",
        formula: "\\(T(\\alpha+\\beta)=T\\alpha+T\\beta,\\quad T(k\\alpha)=kT\\alpha\\)",
        bridge: "先用两条等式确认线性；复合对应乘法，但变换乘法一般不交换。",
        sections: ["§1", "§2"]
      },
      {
        kicker: "矩阵化",
        title: "选定基后计算",
        question: "抽象线性变换怎样变成具体矩阵，而且换基后为什么只是相似？",
        formula: "\\([T\\alpha]_{\\text{new}}=B^{-1}AB[\\alpha]_{\\text{new}}\\)",
        bridge: "基像的坐标按列排成矩阵；同一变换在不同基下得到相似矩阵。",
        sections: ["§3"]
      },
      {
        kicker: "特征信息",
        title: "特征值与对角化",
        question: "什么方向在变换下只伸缩不转向？什么时候能选到全是特征向量的基？",
        formula: "\\(T\\alpha=\\lambda\\alpha,\\quad \\det(\\lambda E-A)=0\\)",
        bridge: "不同特征值的特征向量必无关；重根是否可对角化，要看几何重数是否补足。",
        sections: ["§4", "§5"]
      },
      {
        kicker: "结构分解",
        title: "值域、核与不变子空间",
        question: "变换丢掉了哪些方向、保留了什么，怎样把空间拆成稳定的部分？",
        formula: "\\(\\dim V=\\operatorname{rank}T+\\operatorname{nullity}T\\)",
        bridge: "核刻画“被压成零”的部分，值域刻画输出范围；不变子空间让矩阵出现分块。",
        sections: ["§6", "§7"]
      },
      {
        kicker: "标准形",
        title: "Jordan 与最小多项式",
        question: "不能对角化时，矩阵最接近对角形的标准结构是什么？",
        formula: "\\(m_T(T)=0,\\quad m_T\\mid f_T\\)",
        bridge: "最小多项式给出代数判据：复矩阵可对角化当且仅当最小多项式无重根。",
        sections: ["§8", "§9"]
      }
    ],
    sections: [
      {
        code: "§1",
        title: "线性变换的定义",
        page: "P195—196",
        nodes: ["\\(T(\\alpha+\\beta)=T\\alpha+T\\beta\\)", "\\(T(k\\alpha)=kT\\alpha\\)", "零变换、恒等变换", "数乘变换"],
        exam: "用两个等式验证变换是否线性。"
      },
      {
        code: "§2",
        title: "线性变换的运算",
        page: "P197—199",
        nodes: ["乘积", "加法", "数量乘法", "逆变换", "多项式"],
        exam: "注意乘法顺序，线性变换乘法一般不交换。"
      },
      {
        code: "§3",
        title: "线性变换的矩阵",
        page: "P199—203",
        nodes: ["基像决定线性变换", "矩阵的列是基像坐标", "矩阵表示", "相似"],
        exam: "先算每组基像，再把坐标按列排列。"
      },
      {
        code: "§4",
        title: "特征值与特征向量",
        page: "P204—208",
        nodes: ["\\(T\\alpha=\\lambda\\alpha\\)", "特征多项式 \\(\\det(\\lambda E-A)\\)", "特征子空间", "特征值性质"],
        exam: "先求特征多项式，再逐个解齐次方程组。"
      },
      {
        code: "§5",
        title: "对角矩阵",
        page: "P209—212",
        nodes: ["\\(n\\) 个线性无关特征向量", "不同特征值特征向量无关", "重根看几何重数"],
        exam: "不能只看“有重根”就判不可对角化。"
      },
      {
        code: "§6",
        title: "值域与核",
        page: "P213—216",
        nodes: ["\\(\\operatorname{Im}T\\)", "\\(\\ker T\\)", "秩", "零度", "秩—零度定理"],
        exam: "\\(\\dim V=\\operatorname{rank}T+\\operatorname{nullity}T\\)。"
      },
      {
        code: "§7",
        title: "不变子空间",
        page: "P217—220",
        nodes: ["\\(T(W)\\subseteq W\\)", "特征子空间", "不变子空间与分块矩阵"],
        exam: "检查 W 中向量变换后是否仍落在 W。"
      },
      {
        code: "§8",
        title: "Jordan 标准形介绍",
        page: "P221—228",
        nodes: ["Jordan 块", "Jordan 形矩阵", "复域标准形"],
        exam: "考试优先识别 Jordan 块和可对角化情形。"
      },
      {
        code: "§9",
        title: "最小多项式",
        page: "P229—235",
        nodes: ["零化多项式", "最小多项式唯一", "整除特征多项式", "对角化判定"],
        exam: "复矩阵可对角化 \\(\\iff\\) 最小多项式无重根。"
      }
    ]
  }
];
