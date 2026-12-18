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
  },
  {
    id: "math-taylor-ln-at-2-1215",
    date: "2026-12-15",
    title: String.raw`\(\ln x\) 在 \(x_0=2\) 处的 Taylor 展开`,
    priority: "高",
    source: "习题 5.2 第 5(1) 题",
    question: String.raw`为什么不能直接把 \(\ln x\) 当成 \(\ln(1+x)\) 展开？`,
    knowledge: String.raw`令 \(t=x-2\)，则 \(\ln x=\ln(2+t)=\ln2+\ln(1+t/2)\)；再令 \(u=(x-2)/2\) 代入 \(\ln(1+u)\)，所有高阶项必须写 \((x-2)^k\)。`,
    check: String.raw`闭卷写出 \(\ln x=\ln2+\dfrac{x-2}{2}-\dfrac{(x-2)^2}{8}+\dfrac{(x-2)^3}{24}+\cdots+o((x-2)^n)\)，并说明余项中心为什么是 \(x-2\)。`
  },
  {
    id: "math-cos3-sin3-expansion-1215",
    date: "2026-12-15",
    title: String.raw`\(\cos^3x+\sin^3x\) 的展开路线`,
    priority: "高",
    source: "习题 5.2 第 2(6) 题 · 当日追问",
    question: String.raw`没学过三倍角公式时，怎样得到 \(\cos^3x+\sin^3x\) 的 Maclaurin 展开？`,
    knowledge: String.raw`用立方和 \((c+s)(c^2-cs+s^2)=(c+s)(1-cs)\)，其中 \(c=\cos x,\ s=\sin x\)；再代入标准展开并逐项相乘。到五阶的结果是 \(1-\tfrac32x^2+x^3+\tfrac78x^4-\tfrac12x^5+o(x^5)\)。`,
    check: String.raw`闭卷写出 \((c+s)(1-cs)\) 路线，并分 \(x^0,x^1,\ldots,x^5\) 合并系数；若题目要求任意 \(n\) 阶，必须另写通式，只写 \(o(x^5)\) 只是到五阶。`
  },
  {
    id: "math-first-substitution-1215",
    date: "2026-12-15",
    title: "第一换元法的识别与系数",
    priority: "高",
    source: "第六章 6.2 · 12 月 15 日主线",
    question: String.raw`什么时候考虑第一换元？缺少内层导数系数时怎么办？`,
    knowledge: String.raw`看到内层函数 \(\varphi(x)\) 与 \(\varphi'(x)\) 同时出现就令 \(u=\varphi(x)\)，并写 \(du=\varphi'(x)\,dx\)。若题目少一个常数倍，就在里面补常数、外面乘倒数；最后由 \(u\) 换回 \(x\)，写 \(+C\) 并求导检查。`,
    check: String.raw`闭卷完成 \(\int2xe^{x^2}dx=e^{x^2}+C\) 与 \(\int x\cos(x^2)dx=\tfrac12\sin(x^2)+C\)，写出补系数和求导检查两步。`
  },
  {
    id: "math-daily-2026-12-15",
    date: "2026-12-15",
    title: "12 月 15 日问答汇总：Taylor 展开与第一换元",
    priority: "高",
    source: "2026-12-15 · 当日学习问答",
    question: "今天哪些过程不能跳步？",
    knowledge: String.raw`非零点 Taylor 必须先换元成 \((x-x_0)\) 的幂；\(\cos^3x+\sin^3x\) 可走立方和乘法路线，并明确展开阶数；不定积分必须写 \(+C\)；第一换元要同时换 \(dx\) 并处理系数。`,
    check: String.raw`不看讲义完成三件事：推导 \(\ln x\) 在 \(2\) 处的展开；按次数逐项合并 \(\cos^3x+\sin^3x\) 到 \(o(x^5)\)；做一道第一换元并求导检查。`
  },
  {
    id: "math-homework-scope-1215",
    date: "2026-12-15",
    title: "11 月 19 日、23 日数分作业范围",
    priority: "高",
    source: "2026-12-15 · 作业范围追问",
    question: "为什么之前只列了 5.2 的部分题目？其余未完成作业怎样找齐？",
    knowledge: "11 月 19 日、23 日的数分作业除了 5.1 还有多项内容，不能只凭 5.2 第 8、9、12、13、14 题推断全部范围；检查作业应按日期对照原通知和教材题号，并保留完整清单与答案。",
    check: "打开已生成的完整作业汇总，按“11 月 19 日、11 月 23 日、5.1、5.2”四项逐一核对；每完成一项才在自己的作业清单中打勾。"
  },
  {
    id: "study-style-daily-2026-12-15",
    date: "2026-12-15",
    title: "12 月 15 日学习偏好：零基础全解式",
    priority: "高",
    source: "2026-12-15 · 用户个性化要求",
    question: "讲义与 PDF 解读应该写到什么详细程度？",
    knowledge: "用户是纯新手，不能只给高度概括或最终结论；必须先解释符号和概念，再把每一步为什么这样做、怎样计算、怎样检查完整写出，并配有从易到难的例子。",
    check: "任选一题，不看答案逐步说出“已知什么—用什么公式—每一项如何来—最后如何检查”；若中间某步说不出来，就回看全解版。"
  },
  {
    id: "system-daily-2026-12-15",
    date: "2026-12-15",
    title: "12 月 15 日问答汇总：学习结束触发维护",
    priority: "中",
    source: "2026-12-15 · 学习系统问答",
    question: "以后怎样启动数分、高代 App 的日常维护？",
    knowledge: "不再定时自动启动；用户在本维护对话说“今天的学习结束”后，立即整理当天问题、更新两个 App 的巩固区、覆盖生成下一天课程并发布验证，不再要求另发“开始工作”。",
    check: "确认流程：收到“今天的学习结束”→读取当天队列→更新巩固→生成备课后天课程→发布验证→归档队列。"
  },
  {
    id: "math-lagrange-remainder-review-1216",
    date: "2026-12-16",
    title: "12 月 16 日复习卡点：Lagrange 余项",
    priority: "高",
    source: "2026-12-16 · 学习结束复习卡点",
    question: "Lagrange 余项公式和适用场景为什么容易与 Peano 余项混淆？",
    knowledge: String.raw`若 \(f\) 在区间上有 \(n+1\) 阶导数，则 \(R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}\)，\(\xi\) 在 \(x_0\) 与 \(x\) 之间；它用于误差估计，Peano 余项 \(o((x-x_0)^n)\) 用于局部极限。`,
    check: String.raw`闭卷写出两种余项，并回答：要证明误差小于某个数用哪一种；只知道误差是一个高阶无穷小来表达用哪一种。`
  },
  {
    id: "math-integral-notation-1216",
    date: "2026-12-16",
    title: "积分号、dx 与 ∫eˣdx 的含义",
    priority: "高",
    source: "2026-12-16 · 积分符号追问",
    question: "∫eˣdx 为什么不是把 eˣ 与 dx 当成两个数相乘？",
    knowledge: "∫eˣdx 表示“求 eˣ 关于 x 的原函数”，dx 标明积分变量并承接微分写法；因此 ∫eˣdx=eˣ+C。",
    check: "不看讲义读出积分号、被积函数、积分变量和常数 C 的作用，再对 eˣ+C 求导检查。"
  },
  {
    id: "math-integration-method-order-1216",
    date: "2026-12-16",
    title: "遇到积分先怎样选方法",
    priority: "高",
    source: "2026-12-16 · 积分方法总流程",
    question: "看到一道积分题时，按什么顺序判断方法？",
    knowledge: "依次检查基本积分表、拆和差提常数、第一换元、分部积分、第二换元；算完必须求导检查。识别第一换元看内层函数与内层导数，识别第二换元看平方和、平方差或根式。",
    check: "任取 6.2 的题，先只写“方法判断理由”，不计算；再按选定方法完成并求导检查。"
  },
  {
    id: "math-differential-review-1216",
    date: "2026-12-16",
    title: "微分怎么算",
    priority: "中",
    source: "2026-12-16 · 前置知识回看",
    question: "微分的基本计算步骤是什么？",
    knowledge: "先求导得到 f′(x)，再乘 dx：dy=f′(x)dx；求某点的微分时先把该点代入导数。复合函数可用一阶微分形式不变性 dy=f′(u)du。",
    check: "计算 y=x³ 的 dy、y=e^(x²) 的 dy，并说明 dx 与增量 Δx 的记号区别。"
  },
  {
    id: "math-homework-file-1216",
    date: "2026-12-16",
    title: "题目版与答案版作业文件要求",
    priority: "中",
    source: "2026-12-16 · 作业文件个性化要求",
    question: "后续作业文件怎样整理才方便平板手写？",
    knowledge: "题目版和答案版分开：题目版每题留足手写空间，答案版给出完整步骤；已完成的题可从指定题号之后继续，高代从尚未开始的部分完整整理；两份文件都应覆盖截至当前当天已经学习的内容。",
    check: "打开题目版确认每题有空白书写区、题号连续；完成一题后再打开答案版逐行核对，不直接抄结论。"
  },
  {
    id: "math-daily-2026-12-16",
    date: "2026-12-16",
    title: "12 月 16 日问答汇总：积分方法与复习卡点",
    priority: "高",
    source: "2026-12-16 · 当日学习问答",
    question: "12 月 16 日哪些问题需要继续巩固？",
    knowledge: "∫eˣdx 是求原函数；分部积分来自乘积求导法则；积分方法按基本表→拆项→第一换元→分部→第二换元判断；微分是求导后乘 dx；Lagrange 余项用于误差估计，需要和 Peano 余项对比。",
    check: "闭卷完成五问：积分符号含义、任选一种积分的方法依据、分部积分公式、一个微分计算、Lagrange 与 Peano 余项用途。"
  },
  {
    id: "math-lagrange-remainder-intuition-1217",
    date: "2026-12-17",
    title: "12 月 17 日问答：Lagrange 余项的大白话理解",
    priority: "高",
    source: "2026-12-17 · Lagrange 余项追问",
    question: "余项中的 ξ 是怎样产生的？为什么高阶误差能写成某点的 n+1 阶导数？",
    knowledge: "当 n=0 时，Lagrange 余项形式 f(x)=f(x0)+f′(ξ)(x−x0) 就是拉格朗日中值定理；Taylor 的 Lagrange 余项是它的高阶推广。ξ 不是人为挑选，而是定理保证在 x0 与 x 之间存在某个中间点；误差就是这一点的下一阶导数乘 (x−x0)^(n+1)/(n+1)!。",
    check: "先用 n=0 解释 ξ 和中值定理，再口述 Taylor 余项的 ξ 位于哪里；最后用 eˣ 在 0 点展开说明误差由 e^ξ x⁴/24 决定。"
  },
  {
    id: "math-integration-method-choice-1217",
    date: "2026-12-17",
    title: "12 月 17 日问答：三种积分方法怎样区分",
    priority: "高",
    source: "2026-12-17 · 方法选择卡点",
    question: "过一段时间就分不清第一换元、分部积分和第二换元。",
    knowledge: "三句识别信号：第一换元是“两样都有”——内层函数与内层导数同时出现；分部积分是“两族相撞”——不同类型函数相乘；第二换元是“根式和差碍事”——主动令 x=φ(t) 消去平方结构。",
    check: "不看公式分别判断 ∫2xe^(x²)dx、∫xeˣdx、∫√(1−x²)dx，再各写第一步；答案依次是第一换元、分部积分、第二换元。"
  },
  {
    id: "math-integral-table-1217",
    date: "2026-12-17",
    title: "12 月 17 日问答：常用积分表",
    priority: "中",
    source: "2026-12-17 · 常用公式图片请求",
    question: "哪些常用积分公式需要能快速查到并使用？",
    knowledge: "重点包括 ∫dx/(x²+a²)=1/a arctan(x/a)+C、∫dx/(x²−a²)、∫dx/√(a²−x²)、∫√(a²−x²)dx、∫dx/(a²−x²)、∫sec x dx；每条都由右端求导可以检验。",
    check: "任选三条公式，给右端求导，确认能回到左端被积函数；再说出每条公式对应的结构信号。"
  },
  {
    id: "math-daily-2026-12-17",
    date: "2026-12-17",
    title: "12 月 17 日问答汇总：Lagrange 余项与积分方法",
    priority: "高",
    source: "2026-12-17 · 当日学习问答",
    question: "12 月 17 日哪些问题需要继续巩固？",
    knowledge: "Lagrange 余项由中值定理向高阶推广，ξ 是定理保证的中间点；第一换元、分部积分、第二换元分别用“两样都有、两族相撞、根式和差碍事”识别；常用积分表要结合结构和求导检查。",
    check: "闭卷讲清 Lagrange 余项为何像中值定理；对三个相似积分选择方法；任查两条积分表并求导验证。"
  }
];
