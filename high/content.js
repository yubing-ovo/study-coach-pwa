const dailyContent = {
  "2026-12-11": {
    title: "集合、映射与线性空间",
    focus: [
      "分清单射、满射和双射，并能用定义判断。",
      "掌握线性空间的加法、数乘与八条运算律。",
      "用具体空间 $P^2$ 解释抽象定义。"
    ],
    mustKnow: "线性空间不是一个集合，而是“集合 + 加法 + 数乘 + 八条运算律”。",
    warning: "只检查加法不检查数乘；看到一个规则不满足，就足以否定线性空间。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS1</p>
        <h2>为什么向量、矩阵、多项式都能被叫作“线性空间”？</h2>
        <p>今天不靠抽象口号。先把集合和映射弄清楚，再看线性空间到底抽象了哪些共同运算。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与概念清单</strong>
        <ul>
          <li>集合、子集、交集、并集。</li>
          <li>映射、单射、满射、双射、映射复合。</li>
          <li>数域 \(P\) 上线性空间的加法、数乘和八条运算律。</li>
          <li>线性空间中零向量、负向量和基本运算性质。</li>
        </ul>
      </div>

      <h3>1. 集合：只是把对象放在一起</h3>
      <p>集合就是把一些确定对象作为整体来看。对象 \(a\) 属于集合 \(M\)，记作：</p>
      <p class="formula-line">\[
        a\in M
      \]</p>
      <p>不属于则记作 \(a\notin M\)。</p>
      <p>例如：</p>
      <p class="formula-line">\[
        M=\{1,2,3\}
      \]</p>
      <p>这里 1、2、3 都是 \(M\) 的元素。</p>
      <p>如果集合 \(A\) 的每个元素都属于集合 \(B\)，称 \(A\) 是 \(B\) 的子集，写作：</p>
      <p class="formula-line">\[
        A\subseteq B
      \]</p>

      <h3>2. 映射：给每个输入指定唯一输出</h3>
      <p>从集合 \(M\) 到集合 \(N\) 的映射，记作：</p>
      <p class="formula-line">\[
        f:M\to N
      \]</p>
      <p>意思是：对每个 \(x\in M\)，按规则 \(f\) 都有唯一的 \(f(x)\in N\)。</p>
      <div class="lesson-table-wrap">
        <table class="lesson-table">
          <thead><tr><th>名称</th><th>白话解释</th><th>判断方法</th></tr></thead>
          <tbody>
            <tr><td>单射</td><td>不同输入不会撞到同一个输出</td><td>\(f(x_1)=f(x_2)\Rightarrow x_1=x_2\)</td></tr>
            <tr><td>满射</td><td>目标集合里每个元素都能被取到</td><td>对每个 \(y\in N\)，都能找到 \(x\)</td></tr>
            <tr><td>双射</td><td>既单又满，可以一一对应</td><td>单射 + 满射</td></tr>
          </tbody>
        </table>
      </div>

      <div class="lesson-callout">
        <strong>具体数字例子</strong>
        <p>令 \(f:\mathbb R\to\mathbb R,\ f(x)=2x\)。</p>
        <p>它是单射：\(2x_1=2x_2\Rightarrow x_1=x_2\)。</p>
        <p>它也是满射：任给 \(y\in\mathbb R\)，取 \(x=y/2\)，就有 \(f(x)=y\)。</p>
        <p>因此它是双射。</p>
      </div>

      <h3>3. 线性空间：抽象的共同运算规则</h3>
      <p>数域 \(P\) 上的集合 \(V\)，如果定义了向量加法 \(+\) 和数量乘法，并且满足八条运算律，就称为数域 \(P\) 上的线性空间。</p>
      <p>不要先死背八条。把它们分成三组：</p>
      <div class="lesson-table-wrap">
        <table class="lesson-table">
          <thead><tr><th>类别</th><th>规则</th></tr></thead>
          <tbody>
            <tr><td>加法</td><td>交换律、结合律、零向量、负向量</td></tr>
            <tr><td>数乘</td><td>\(1\alpha=\alpha\)，以及两种数乘结合</td></tr>
            <tr><td>混合</td><td>数乘对向量加法分配、对数的加法分配</td></tr>
          </tbody>
        </table>
      </div>

      <p>把数量写出来就是：</p>
      <p class="formula-line">\[
        \alpha+\beta=\beta+\alpha,\qquad
        (\alpha+\beta)+\gamma=\alpha+(\beta+\gamma)
      \]</p>
      <p class="formula-line">\[
        \alpha+0=\alpha,\qquad
        \alpha+(-\alpha)=0
      \]</p>
      <p class="formula-line">\[
        1\alpha=\alpha,\qquad
        (kl)\alpha=k(l\alpha)
      \]</p>
      <p class="formula-line">\[
        k(\alpha+\beta)=k\alpha+k\beta,\qquad
        (k+l)\alpha=k\alpha+l\alpha
      \]</p>

      <h3>4. 用 \(P^2\) 验证抽象定义</h3>
      <p>取 \(P=\mathbb R\)，集合：</p>
      <p class="formula-line">\[
        V=\mathbb R^2=\{(x_1,x_2)\mid x_1,x_2\in\mathbb R\}
      \]</p>
      <p>定义：</p>
      <p class="formula-line">\[
        (x_1,x_2)+(y_1,y_2)=(x_1+y_1,x_2+y_2)
      \]</p>
      <p class="formula-line">\[
        k(x_1,x_2)=(kx_1,kx_2)
      \]</p>
      <p>零向量是 \((0,0)\)，\((x_1,x_2)\) 的负向量是 \((-x_1,-x_2)\)。</p>
      <p>例如：</p>
      <p class="formula-line">\[
        (1,2)+(3,-1)=(4,1),\qquad
        2(1,2)=(2,4)
      \]</p>
      <p>所以平面向量集合 \(\mathbb R^2\) 是实数域上的线性空间。</p>

      <h3>5. 今天必须分清</h3>
      <ul>
        <li>集合只是对象整体，不自动带运算。</li>
        <li>映射要求“每个输入都有唯一输出”。</li>
        <li>线性空间不只是集合，还必须有加法和数乘，并满足八条运算律。</li>
        <li>“元素是矩阵”或“元素是多项式”，也可以构成线性空间。</li>
      </ul>

      <h3>6. 可能考法</h3>
      <ul>
        <li>判断题：某集合是否构成线性空间。</li>
        <li>选择题：映射是否单射、满射、双射。</li>
        <li>填空题：零向量、负向量、数乘运算。</li>
        <li>概念题：矩阵集合、多项式集合是否对加法和数乘封闭。</li>
      </ul>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>认为任意集合只要元素多就是线性空间。</li>
        <li>只检查加法，忘记检查数乘。</li>
        <li>把单射和满射混为一谈。</li>
        <li>构造映射时一个输入对应多个输出，因此根本不是映射。</li>
      </ul>

      <h3>8. 今日作业</h3>
      <p><strong>第十一次作业第 3(1,3,7,8) 题。</strong>这组题都按“集合 + 运算 + 八条律”检查。</p>
      <ol>
        <li>先写清集合元素是什么。</li>
        <li>检查加法是否封闭。</li>
        <li>检查数乘是否封闭。</li>
        <li>找出最容易违反的零元素或分配律反例。</li>
      </ol>
      <details class="answer-details">
        <summary>完成后展开教师反馈中的高频陷阱</summary>
        <p>若定义 \(k\circ\alpha=\alpha\)，取 \(k=0\) 会得到 \(0\circ\alpha=\alpha\neq0\)，可快速否定线性空间。</p>
        <p>若在 \(\mathbb R^+\) 上定义 \(a\oplus b=ab\)、\(k\circ a=a^k\)，则零元素是 \(1\)，不是数字 \(0\)；负元素是 \(a^{-1}\)。</p>
      </details>

      <div class="lesson-callout supplement">
        <strong>课件补充与二级结论</strong>
        <ul>
          <li>线性空间是保持加法与数量乘法的代数结构。</li>
          <li>矩阵空间、多项式空间和函数空间都可以是线性空间。</li>
          <li>判断线性空间时，先检查加法和数乘是否封闭，再核对运算律。</li>
          <li>有限维线性空间后面会与 \(P^n\) 建立同构。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>第十一次作业 3(1,3,7,8)。</strong></p>
      <p>每题先写：集合是什么、加法是什么、数乘是什么，再检查最容易违反的运算律。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS1</p>
        <h2>关灯前只检查这五项</h2>
      </div>
      <div class="review-points">
        <div><span>1</span><p>集合：对象的整体。</p></div>
        <div><span>2</span><p>映射：每个输入只有唯一输出。</p></div>
        <div><span>3</span><p>双射 = 单射 + 满射。</p></div>
        <div><span>4</span><p>线性空间 = 加法 + 数乘 + 八条运算律。</p></div>
        <div><span>5</span><p>线性空间判断先看封闭性。</p></div>
      </div>
      <h3>把线性空间定义重新说完整</h3>
      <p>线性空间首先是一个集合，其次集合上要定义向量加法和数量乘法。只有两种运算都封闭，并且八条运算律全部成立，才是线性空间。</p>
      <p>检查一个反例时，不必逐条否定八条律；只要加法、数乘或某一条运算律失败，就可以判断它不是线性空间。</p>
      <h3>举例自测</h3>
      <p>\(f:\mathbb R\to\mathbb R,\ f(x)=x^2\) 是双射吗？</p>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>不是满射：负数取不到。也不是单射：\(f(1)=f(-1)\)。</p>
      </details>
      <h3>闭卷复述</h3>
      <ol>
        <li>线性空间为什么不能只是一个集合？</li>
        <li>矩阵集合为什么可能构成线性空间？</li>
        <li>检查线性空间时为什么先检查封闭性？</li>
      </ol>
    `
  },
  "2026-12-12": {
    title: "第六章 D1 轻量复盘",
    focus: [
      "口述单射、满射、双射的区别。",
      "把线性空间八条运算律分成三组。",
      "今天为四级考试日，只做轻量回忆。"
    ],
    mustKnow: "双射 = 单射 + 满射；线性空间必须先有合法的加法与数乘。",
    warning: "不要增加新章节；今天考试优先，数学任务控制在 20 分钟。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">LIGHT REVIEW · 12 月 12 日</p>
        <h2>今天不加新内容，只把基础概念压实</h2>
      </div>
      <div class="lesson-priority">
        <h3>滚动复习</h3>
        <ol>
          <li>单射、满射、双射分别是什么意思？</li>
          <li>线性空间需要哪两类运算？</li>
          <li>为什么只检查“不封闭”就可以否定一个线性空间？</li>
        </ol>
      </div>
      <h3>八条运算律分组</h3>
      <ul>
        <li>加法：交换、结合、零向量、负向量。</li>
        <li>数乘：\(1\alpha=\alpha\)，以及数乘结合。</li>
        <li>分配：数乘对向量加法、数加对向量分别分配。</li>
      </ul>
      <h3>今日只做</h3>
      <p>把线性空间定义用自己的话写成三句，并列出一个“不是线性空间”的具体例子。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">LIGHT REVIEW</p>
        <h2>12 月 12 日只复习，不赶进度</h2>
      </div>
      <p>今天不做复杂题，只需要保证 D1 的基础没有被“背过去”。</p>
      <ol>
        <li>闭卷写出线性空间的两类运算。</li>
        <li>说出八条律的三组结构。</li>
        <li>明天开始维数、基与坐标。</li>
      </ol>
    `
  },
  "2026-12-13": {
    title: "维数、基与坐标",
    focus: [
      "判断一组向量线性相关还是线性无关。",
      "理解基是“线性无关且能表示全部向量”的向量组。",
      "会用矩阵初等行变换求秩、基和坐标。"
    ],
    mustKnow: "$n$ 维空间中，任意 $n$ 个线性无关向量都构成一组基；坐标是向量在该基下的表示系数。",
    warning: "向量组里含零向量必线性相关；会张成整个空间不等于线性无关，必须两个条件同时满足才叫基。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS2</p>
        <h2>维数、基与坐标：把抽象向量变成有序数组</h2>
        <p>今天把“线性空间”落到可计算的基、维数和坐标上。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与公式清单</strong>
        <ul>
          <li>线性组合与线性相关/无关的定义。</li>
          <li>基的定义：线性无关且能线性表出空间中任意向量。</li>
          <li>$n$ 维空间中任意 $n$ 个线性无关向量构成一组基。</li>
          <li>向量坐标就是它按基向量线性表示的系数。</li>
        </ul>
      </div>

      <h3>1. 线性组合与张成</h3>
      <p>如果</p>
      <p class="formula-line">\[
        \alpha=k_1\alpha_1+k_2\alpha_2+\cdots+k_r\alpha_r,
      \]</p>
      <p>就称 \(\alpha\) 是这组向量的线性组合。</p>
      <p>一组向量所有线性组合组成的集合，叫它们生成的子空间，记作：</p>
      <p class="formula-line">\[
        \operatorname{span}(\alpha_1,\dots,\alpha_r)
      \]</p>

      <h3>2. 线性相关与线性无关</h3>
      <p>若存在不全为零的数 \(k_1,\dots,k_r\)，使</p>
      <p class="formula-line">\[
        k_1\alpha_1+\cdots+k_r\alpha_r=0,
      \]</p>
      <p>则向量组线性相关；否则线性无关。</p>
      <div class="lesson-callout">
        <strong>白话判断</strong>
        <p>相关：至少有一个向量“多余”，能由其他向量拼出来。</p>
        <p>无关：每个向量都提供新方向，没有人能被其他向量完全替代。</p>
      </div>

      <h3>3. 基、维数与坐标</h3>
      <p>若 \(\varepsilon_1,\dots,\varepsilon_n\) 满足：</p>
      <ol>
        <li>它们线性无关；</li>
        <li>空间 \(V\) 中任何向量都能由它们线性表出；</li>
      </ol>
      <p>那么它们就是 \(V\) 的一组基，\(n\) 为空间维数。</p>
      <p>若</p>
      <p class="formula-line">\[
        \alpha=x_1\varepsilon_1+\cdots+x_n\varepsilon_n,
      \]</p>
      <p>则 \((x_1,\dots,x_n)^T\) 是 \(\alpha\) 在该基下的坐标。</p>

      <h3>4. 具体例子</h3>
      <p>在 \(\mathbb R^3\) 中取</p>
      <p class="formula-line">\[
        \alpha_1=(1,0,0),\quad
        \alpha_2=(0,1,0),\quad
        \alpha_3=(1,1,0).
      \]</p>
      <p>因为</p>
      <p class="formula-line">\[
        \alpha_3=\alpha_1+\alpha_2,
      \]</p>
      <p>所以三者线性相关，不能构成 \(\mathbb R^3\) 的基。</p>
      <p>加入 \(\alpha_4=(0,0,1)\) 后，\(\alpha_1,\alpha_2,\alpha_4\) 线性无关且能生成整个空间，所以它们是一组基。</p>

      <h3>5. 考场算法：求极大无关组与秩</h3>
      <ol>
        <li>把每个向量作为列向量排成矩阵 \(A\)。</li>
        <li>只做初等行变换，化成行阶梯形。</li>
        <li>非零行数就是秩。</li>
        <li>主元所在列对应的原向量，构成一个极大线性无关组。</li>
      </ol>

      <h3>6. 求坐标</h3>
      <p>已知基向量 \(\varepsilon_i\) 和向量 \(\alpha\)，解线性方程组：</p>
      <p class="formula-line">\[
        (\varepsilon_1,\dots,\varepsilon_n)X=\alpha.
      \]</p>
      <p>解出的 \(X\) 就是坐标。</p>

      <h3>7. 今日作业</h3>
      <p>关联作业：第十一次作业第 8(2)(3)、10 题，以及基与维数的补充练习。</p>
      <ol>
        <li>第 8(2)：对称、反对称、上三角形矩阵空间分别找“位置基”。</li>
        <li>第 8(3)：按定义找一组基并验证线性无关。</li>
        <li>第 10 题：先写向量组矩阵，再做行变换。</li>
      </ol>
      <details class="answer-details">
        <summary>完成后再展开关键结论</summary>
        <p>对称矩阵：对角位置 \(E_{ii}\) 加上对称位置 \(E_{ij}+E_{ji}\)。</p>
        <p>反对称矩阵：\(E_{ij}-E_{ji}\)，对角元素全为 0。</p>
        <p>上三角矩阵：\(E_{ij}\)，其中 \(i\le j\)。</p>
      </details>

      <h3>8. 易错点</h3>
      <ul class="error-list">
        <li>含零向量的向量组一定线性相关。</li>
        <li>“能表示全部向量”只说明张成；“线性无关”必须另外检查。</li>
        <li>对列向量组做行变换时，主元列要对应原来的列。</li>
        <li>坐标顺序必须与基向量顺序一致。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与二级结论</strong>
        <ul>
          <li>基不唯一，但维数唯一。</li>
          <li>任意极大线性无关组的向量个数都等于秩。</li>
          <li>取定基后，抽象向量与坐标向量一一对应，这是后续同构的基础。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>第十一次作业 8(2)(3)、10。</strong></p>
      <p>先确定每种矩阵空间的“自由位置”，再写基；第 10 题先排矩阵再做行变换。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS2</p>
        <h2>把“基”和“坐标”完整复述一次</h2>
      </div>
      <p>基不是“随便找几个向量”，而是必须同时满足两个条件：</p>
      <ol>
        <li>这组向量线性无关；</li>
        <li>空间中的每个向量都能由它们线性表示。</li>
      </ol>
      <p>满足这两个条件后，向量按基展开的系数就是坐标：</p>
      <p class="formula-line">\[
        \alpha=x_1\varepsilon_1+\cdots+x_n\varepsilon_n
        \quad\Longleftrightarrow\quad
        [\alpha]=(x_1,\dots,x_n)^T
      \]</p>
      <p>若向量组里存在一个向量能由其他向量表出，就线性相关；若每个向量都必须参与，才线性无关。</p>
      <h3>闭卷自测</h3>
      <ol>
        <li>$R^3$ 中 $(1,0,0),(0,1,0),(1,1,0)$ 为什么不是基？</li>
        <li>对称矩阵空间的一组“位置基”由哪些矩阵组成？</li>
        <li>求坐标时为什么要解线性方程组？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 第三向量是前两个之和，三者相关；② \(E_{ii}\) 和 \(E_{ij}+E_{ji}\)；③ 因为坐标正是按基向量线性表示的系数。</p>
      </details>
      <div class="lesson-callout">
        <strong>雪球复习</strong>
        <p>明天先复述线性空间定义，再学习基变换与坐标变换。</p>
      </div>
    `
  },
  "2026-12-14": {
    title: "基变换与坐标变换",
    focus: [
      "先回看三天合并日中的线性空间、线性相关、基与坐标。",
      "再分清旧基、新基、过渡矩阵和两组坐标的方向。",
      "最后用二维具体基完成坐标换算并回代验算。"
    ],
    mustKnow: "若 \\(Y,X\\) 分别是同一向量在新基、旧基下的坐标，则 \\(X=AY\\)，其中 \\(A\\) 是从旧基到新基的过渡矩阵；反向换算 \\(Y=A^{-1}X\\)。",
    warning: "过渡矩阵按新基向量在旧基下的坐标为列来排；不要把坐标列和基向量列写反，也不要漏掉反向换算时的 \\(A^{-1}\\)。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS3</p>
        <h2>换一组基，同一个向量会换一张“身份证”</h2>
        <p>昨天会求基和坐标；今天解决：换基以后，基向量和坐标分别怎样变化。</p>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 按三天合并后的薄弱点重排</strong>
        <ul>
          <li>先确认线性空间与子空间的封闭性；这一步不牢，后面的基和坐标会变成纯公式记忆。</li>
          <li>含零向量的向量组必线性相关；能张成整个空间也不等于线性无关。</li>
          <li>今天所有过渡矩阵题先写方向，再用具体向量代入检查 \(A\) 与 \(A^{-1}\) 是否写反。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与公式清单</strong>
        <ul>
          <li>基变换：\((\eta_1,\dots,\eta_n)=(\varepsilon_1,\dots,\varepsilon_n)A\)。</li>
          <li>过渡矩阵 \(A\) 的第 \(j\) 列，是新基向量 \(\eta_j\) 在旧基 \(\varepsilon_1,\dots,\varepsilon_n\) 下的坐标。</li>
          <li>坐标变换：\(X=AY\)，其中 \(X\) 为旧坐标，\(Y\) 为新坐标。</li>
          <li>反向换算：\(Y=A^{-1}X\)。</li>
          <li>任何两组基之间的过渡矩阵都可逆。</li>
        </ul>
      </div>

      <h3>1. 先做雪球复习</h3>
      <ol>
        <li>基必须同时满足哪两个条件？</li>
        <li>向量 \(\alpha=x_1\varepsilon_1+\cdots+x_n\varepsilon_n\) 的坐标是什么？</li>
        <li >为什么同一个向量的坐标会依赖所选基？</li>
      </ol>
      <p>第三问是今天的入口。向量本身不变，但用来描述它的参照系变了，所以坐标数组会变。</p>

      <h3>2. 基向量怎样变</h3>
      <p>设旧基为 \(\varepsilon_1,\dots,\varepsilon_n\)，新基为 \(\eta_1,\dots,\eta_n\)。把每个新基向量写成旧基的组合：</p>
      <p class="formula-line">\[
        \eta_j=a_{1j}\varepsilon_1+\cdots+a_{nj}\varepsilon_n.
      \]</p>
      <p>把这些系数按列排成矩阵 \(A=(a_{ij})\)，就得到</p>
      <p class="formula-line key">\[
        (\eta_1,\dots,\eta_n)
        =(\varepsilon_1,\dots,\varepsilon_n)A.
      \]</p>
      <p>矩阵 \(A\) 叫作从旧基到新基的过渡矩阵。</p>

      <div class="lesson-callout">
        <strong>最容易忘的一句话</strong>
        <p>过渡矩阵的“列”对应新基向量在旧基中的坐标，不是反过来的行。</p>
      </div>

      <h3>3. 坐标怎样变</h3>
      <p>同一个向量 \(\alpha\) 在旧基下的坐标为 \(X\)，在新基下的坐标为 \(Y\)：</p>
      <p class="formula-line">\[
        \alpha=(\varepsilon_1,\dots,\varepsilon_n)X
        =(\eta_1,\dots,\eta_n)Y.
      \]</p>
      <p>代入基变换公式：</p>
      <p class="formula-line">\[
        (\varepsilon_1,\dots,\varepsilon_n)X
        =(\varepsilon_1,\dots,\varepsilon_n)AY.
      \]</p>
      <p>由于旧基向量线性无关，两边对应坐标相等：</p>
      <p class="formula-line key">\[
        X=AY,\qquad Y=A^{-1}X.
      \]</p>

      <h3>4. 具体数字例子</h3>
      <p>在 \(\mathbb R^2\) 中取旧标准基</p>
      <p class="formula-line">\[
        \varepsilon_1=(1,0),\qquad \varepsilon_2=(0,1),
      \]</p>
      <p>新基</p>
      <p class="formula-line">\[
        \eta_1=(1,1),\qquad \eta_2=(1,-1).
      \]</p>
      <p>因为</p>
      <p class="formula-line">\[
        \eta_1=\varepsilon_1+\varepsilon_2,\qquad
        \eta_2=\varepsilon_1-\varepsilon_2,
      \]</p>
      <p>所以过渡矩阵</p>
      <p class="formula-line">\[
        A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
      \]</p>
      <p>它的逆矩阵为</p>
      <p class="formula-line">\[
        A^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
      \]</p>
      <p>取向量 \(\alpha=(3,1)\)。它在旧基下的坐标 \(X=(3,1)^T\)，在新基下的坐标</p>
      <p class="formula-line">\[
        Y=A^{-1}X
        =\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}
        \begin{pmatrix}3\\1\end{pmatrix}
        =\begin{pmatrix}2\\1\end{pmatrix}.
      \]</p>
      <p>验算：\(2\eta_1+1\eta_2=2(1,1)+(1,-1)=(3,1)=\alpha\)。</p>

      <h3>5. 考场计算流程</h3>
      <ol>
        <li>先写清新基每个向量怎样由旧基表示。</li>
        <li>把系数按列排成过渡矩阵 \(A\)。</li>
        <li>分清题目给的是新坐标还是旧坐标。</li>
        <li>若求新坐标，用 \(Y=A^{-1}X\)；若求旧坐标，用 \(X=AY\)。</li>
        <li>最后用基向量组合回代，检查结果是否还原原向量。</li>
      </ol>

      <h3>6. 常见考法</h3>
      <ul>
        <li>由两组基求过渡矩阵。</li>
        <li>已知一个坐标求另一个坐标。</li>
        <li>验证两个过渡矩阵互为逆矩阵。</li>
        <li>证明两组基之间的过渡矩阵一定可逆。</li>
      </ul>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>把新基向量按行放入矩阵，导致转置错误。</li>
        <li>把 \(X=AY\) 与 \(Y=AX\) 混淆。</li>
        <li>题目说“从基 \(\varepsilon\) 到基 \(\eta\)”时，误以为 \(A\) 的列是 \(\varepsilon_j\) 在 \(\eta\) 下的坐标。</li>
        <li>计算 \(A^{-1}\) 后没有回代检查。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>过渡矩阵可逆，因为两组基能互相线性表示。</li>
          <li>反向基变换使用 \(A^{-1}\)，所以坐标同时按相反方向换算。</li>
          <li>具体题先用两三个基向量的组合验算，比只盯抽象公式更稳。</li>
        </ul>
      </div>

      <div class="lesson-callout supplement">
        <strong>课件主线之外 / 延伸方法</strong>
        <p>二维题也可以先列线性方程组直接解新坐标；矩阵法在维数提高后更快。考试若推不出 \(A\) 的方向，先用一个具体向量代入，能快速排除 \(A\) 与 \(A^{-1}\) 写反。</p>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>第十一次作业第 9(1,2) 题。</strong></p>
      <p>每题先写清旧基、新基及过渡矩阵方向，再做矩阵乘法或求逆。提交检查时请保留：基变换公式、过渡矩阵、坐标换算公式和最后回代验算。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS3</p>
        <h2>睡前只抓住“基变，坐标反着变”</h2>
      </div>
      <p>向量本身不变。旧基换成新基后，基向量按过渡矩阵 \(A\) 变化，坐标则要通过 \(A\) 或 \(A^{-1}\) 跟着换算。</p>
      <p class="formula-line">\[
        (\eta_1,\dots,\eta_n)
        =(\varepsilon_1,\dots,\varepsilon_n)A,
        \qquad X=AY,\qquad Y=A^{-1}X.
      \]</p>

      <h3>白话复述</h3>
      <ol>
        <li>把新基向量写成旧基的线性组合。</li>
        <li>系数按列排成过渡矩阵。</li>
        <li>同一个向量分别按两组基展开，得到两组坐标。</li>
        <li>两组展开相等，因此旧坐标等于 \(A\) 乘新坐标。</li>
      </ol>

      <h3>闭卷自测</h3>
      <ol>
        <li>若 \((\eta_1,\eta_2)=(\varepsilon_1,\varepsilon_2)A\)，矩阵 \(A\) 的每一列表示什么？</li>
        <li>为什么求新坐标时用 \(A^{-1}X\)？</li>
        <li>用什么方法检查坐标换算没有写反？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 新基向量在旧基下的坐标；② 从 \(X=AY\) 解出 \(Y\)；③ 把新坐标按新基向量组合，检查能否还原同一个向量。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 不看书回答</strong>
        <ol>
          <li>题目说“从 \(\varepsilon\) 过渡到 \(\eta\)”时，\(A\) 的列是谁在谁下的坐标？</li>
          <li>已知旧坐标 \(X\) 求新坐标 \(Y\)，写出矩阵等式。</li>
          <li>两维向量算出新坐标后，怎样用基向量回代检查？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 新基 \(\eta_j\) 在旧基 \(\varepsilon\) 下的坐标；② \(X=AY\)，所以 \(Y=A^{-1}X\)；③ 按新基组合坐标，检查是否还原原向量。</p>
        </details>
        <p>继续回访：八条运算律的三组分类、含零向量必线性相关，以及“张成不等于线性无关”。</p>
      </div>
    `
  },
  "2026-12-15": {
    title: "线性子空间",
    focus: [
      "理解子空间是“本身也能构成线性空间”的非空子集。",
      "掌握非空、加法封闭、数乘封闭的两步判定。",
      "会用零向量和反例快速排除不是子空间的集合。"
    ],
    mustKnow: String.raw`子空间 \(W\subseteq V\) 必须非空，并且对加法、数乘都封闭：\(\alpha,\beta\in W\)、\(k\in P\) 时，\(\alpha+\beta\in W\)、\(k\alpha\in W\)。`,
    warning: String.raw`第一步必须检查非空；通常直接检查 \(0\in W\)。只证明加法封闭或只证明数乘封闭都不够。`,
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS4</p>
        <h2>不是随便拿一个子集，都能继续叫线性空间</h2>
        <p>今天把基与坐标收口，开始判断一个子集是否保留了线性空间所需的全部运算。</p>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 来自 12 月 14 日的学习卡点</strong>
        <ul>
          <li>基变换公式 \((\eta_1,\dots,\eta_n)=(\varepsilon_1,\dots,\varepsilon_n)A\) 中，\(A\) 的列是新基向量在旧基下的坐标。</li>
          <li>坐标变换统一记为 \(X=AY\)，其中 \(X\) 是旧坐标、\(Y\) 是新坐标；求新坐标用 \(Y=A^{-1}X\)。</li>
          <li>每次换基计算后都用新基组合回代，检查能否还原原向量。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与概念清单</strong>
        <ul>
          <li>子空间是线性空间 \(V\) 的一个非空子集 \(W\)，并且按 \(V\) 中原有的加法和数乘仍构成线性空间。</li>
          <li>实用判定：\(W\) 非空，且对加法、数乘封闭。</li>
          <li>子空间必含零向量；不含零向量的集合一定不是子空间。</li>
          <li>一组向量的生成空间是一个子空间。</li>
        </ul>
      </div>

      <h3>1. 雪球复习：基、维数与坐标</h3>
      <ol>
        <li>一组向量成为基，必须同时满足哪两个条件？</li>
        <li>为什么含零向量的向量组一定线性相关？</li>
        <li>换基时，过渡矩阵的列表示什么？</li>
      </ol>
      <p>今天的子空间判断会反复使用“线性组合”和“封闭”：从子空间中取向量，再做加法和数乘，结果不能跑出这个子集。</p>

      <h3>2. 子空间的定义</h3>
      <p>设 \(V\) 是数域 \(P\) 上的线性空间，\(W\subseteq V\)。若 \(W\) 按 \(V\) 中原有的加法和数乘也构成线性空间，就称 \(W\) 是 \(V\) 的子空间。</p>
      <p>实际做题不必重新逐条验证八条运算律。下面的条件是充要条件：</p>
      <p class="formula-line key">\[
        W\neq\varnothing,\qquad
        \alpha,\beta\in W\Rightarrow\alpha+\beta\in W,\qquad
        k\in P,\alpha\in W\Rightarrow k\alpha\in W.
      \]</p>

      <h3>3. 两步判定法</h3>
      <ol>
        <li><strong>非空：</strong>验证 \(0\in W\)，或举出 \(W\) 中一个具体向量。</li>
        <li><strong>封闭：</strong>说明 \(W\) 中任意两个向量相加仍在 \(W\)，任意数乘仍在 \(W\)。</li>
      </ol>
      <div class="lesson-callout">
        <strong>为什么零向量这么好用</strong>
        <p>所有子空间都含零向量。如果题目给出的集合只含 \(x+y=1\) 或某个非零常数项，代入零向量立即失败，就不必继续验证。</p>
      </div>

      <h3>4. 具体例子</h3>
      <p><strong>例 1：过原点的直线。</strong></p>
      <p class="formula-line">\[
        W=\{(x,y)\in\mathbb R^2\mid y=2x\}.
      \]</p>
      <p>它含 \((0,0)\)。任取 \((x_1,2x_1),(x_2,2x_2)\in W\)，相加得到 \((x_1+x_2,2x_1+2x_2)\in W\)；数乘后仍满足 \(y=2x\)。所以 \(W\) 是子空间。</p>

      <p><strong>例 2：不过原点的直线。</strong></p>
      <p class="formula-line">\[
        W=\{(x,y)\mid x+y=1\}.
      \]</p>
      <p>\((0,0)\notin W\)，所以 \(W\) 不是子空间。</p>

      <p><strong>例 3：生成空间。</strong></p>
      <p>若 \(W=\operatorname{span}(\alpha_1,\dots,\alpha_s)\)，则 \(W\) 对线性组合仍然封闭，所以它一定是子空间。</p>

      <h3>5. 考场判断流程</h3>
      <ol>
        <li>先看是否含零向量；若不含，直接否定。</li>
        <li>若含零向量，取任意两个元素 \(u,v\in W\)，检查 \(u+v\in W\)。</li>
        <li>再取任意数 \(k\)，检查 \(ku\in W\)。</li>
        <li>证明“是”要说明任意元素都成立；证明“不是”只需给出一个具体反例。</li>
      </ol>

      <h3>6. 今日作业</h3>
      <p><strong>第十一次作业第 7(1)、13、15 题。</strong></p>
      <ol>
        <li>先写清候选集合和它所在的线性空间。</li>
        <li>先检查零元素。</li>
        <li>再取 \(u,v\) 和 \(k\) 验证两条封闭性。</li>
        <li>若是否定，必须写出落在集合外的具体反例。</li>
      </ol>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>忘记检查非空，尤其是零向量条件。</li>
        <li>只检查两个具体向量，没有证明“任意”。</li>
        <li>只检查加法，漏掉数乘封闭。</li>
        <li>把“是 \(V\) 的子集”和“是 \(V\) 的子空间”混为一谈。</li>
        <li>否定时只写“显然不对”，没有给出具体向量。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>子空间的交仍是子空间；两个子空间的并不一定是子空间。</li>
          <li>任意一组向量的所有线性组合构成生成子空间。</li>
          <li>子空间一旦非空并对加法、数乘封闭，八条运算律会从原空间自动继承。</li>
        </ul>
      </div>

      <div class="lesson-callout supplement">
        <strong>课件主线之外 / 延伸方法</strong>
        <p>空间中的点时，先画图能快速排错：过原点的直线才可能是一维子空间；不过原点的平行线肯定不行。</p>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>第十一次作业 7(1)、13、15。</strong></p>
      <p>每题的提交格式固定为：①候选集合；②零元素检查；③加法封闭的任意证明或反例；④数乘封闭的任意证明或反例。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS4</p>
        <h2>子空间只看三件事：非空、加法封闭、数乘封闭</h2>
      </div>
      <p>子空间不是“随便挑一部分向量”，而是这部分向量做完原来的加法和数乘后仍留在里面。</p>
      <p class="formula-line">\[
        W\subseteq V,\qquad
        0\in W,\qquad
        u,v\in W\Rightarrow u+v\in W,\qquad
        k\in P,u\in W\Rightarrow ku\in W.
      \]</p>

      <h3>白话复述</h3>
      <p>如果 \(W\) 含零向量，并且任取 \(W\) 中两个向量相加、任取一个数与其中向量相乘，结果都仍在 \(W\)，那么八条运算律不必重证，直接从 \(V\) 继承。</p>

      <h3>闭卷自测</h3>
      <ol>
        <li>\(W=\{(x,y)\mid x+y=1\}\) 为什么不是子空间？</li>
        <li>\(W=\{(x,y)\mid x=2y\}\) 是否为零向量所在的直线？</li>
        <li>为什么生成空间一定是子空间？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 不含 \((0,0)\)；② 是，过原点的直线；③ 两个线性组合相加、数乘后仍是这些向量的线性组合。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 不看书回答</strong>
        <ol>
          <li>过渡矩阵 \(A\) 的每一列表示什么？</li>
          <li>已知旧坐标 \(X\) 求新坐标 \(Y\)，应使用哪个矩阵等式？</li>
          <li>判断子空间第一步最快检查哪个特殊元素？</li>
          <li>证明封闭时为什么不能只取两个具体向量？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 新基向量在旧基下的坐标；② \(X=AY\)，所以 \(Y=A^{-1}X\)；③ 零向量；④ 子空间要求对所有元素都成立，具体例子只能证伪。</p>
        </details>
      </div>
    `
  },
  "2026-12-16": {
    title: "子空间的交与和",
    focus: [
      "理解 \(W_1\cap W_2\) 与 \(W_1+W_2\) 各由哪些向量组成。",
      "掌握并会用维数公式计算交与和的维数。",
      "会用方程法和生成向量法处理具体子空间。"
    ],
    mustKnow: String.raw`维数公式：\(\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)\)。子空间的交与和仍然是子空间。`,
    warning: String.raw`\(W_1+W_2\) 不是并集，而是所有 \(w_1+w_2\) 的集合；交集维数要在公式中减去，不能相加。`,
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS5</p>
        <h2>两个子空间放在一起：取公共部分，还是把它们加起来？</h2>
        <p>今天从“交、和”的基本定义出发，把每个符号和每一步理由讲清楚。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节概念与定理清单</strong>
        <ul>
          <li>交集 \(W_1\cap W_2\)：同时属于 \(W_1\) 和 \(W_2\) 的向量。</li>
          <li>和 \(W_1+W_2=\{w_1+w_2\mid w_1\in W_1,w_2\in W_2\}\)。</li>
          <li>子空间的交与和仍然是子空间。</li>
          <li>有限维时：\(\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)\)。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 用新手可执行的顺序复习</strong>
        <ol>
          <li>先记住子空间的实用判定：非空、加法封闭、数乘封闭。</li>
          <li>把“子空间”看成集合，再加入新条件：同时满足两边的条件就是交，从一个空间取向量加上另一个空间取向量就是和。</li>
          <li>线性空间不是只有向量，还要带运算和八条律；别把普通的向量相加与子空间和混淆。</li>
        </ol>
      </div>

      <h3>1. 雪球复习：上一节子空间判定</h3>
      <ol>
        <li>候补集合是子空间，需要检查哪三件事？</li>
        <li>为什么不含零向量的子集不可能是子空间？</li>
        <li>证明一个集合不是子空间时，最少可以只举一个反例吗？</li>
      </ol>
      <p>今天要研究的是：如果 \(W_1,W_2\) 已经分别是 \(V\) 的子空间，它们的公共部分和相加形成的集合会怎样。</p>

      <h3>2. 交集 \(W_1\cap W_2\)</h3>
      <p>用集合符号写成</p>
      <p class="formula-line key">\[
        W_1\cap W_2
        =\{v\in V\mid v\in W_1\text{ 且 }v\in W_2\}.
      \]</p>
      <p>求交集就是把两边的条件同时写出来，再解方程组。例如在 \(\mathbb R^3\) 中：</p>
      <ul>
        <li>\(W_1=\{(x,y,z)\mid z=0\}\)；</li>
        <li>\(W_2=\{(x,y,z)\mid x=0\}\)。</li>
      </ul>
      <p>同时满足 \(z=0\) 和 \(x=0\)，得到 \(y\)-轴，所以交集是一维直线。</p>

      <h3>3. 和 \(W_1+W_2\)</h3>
      <p>和不是并集，而是“从一边取一个，从另一边取一个，再把它们加起来”：</p>
      <p class="formula-line key">\[
        W_1+W_2
        =\{w_1+w_2\mid w_1\in W_1,\;w_2\in W_2\}.
      \]</p>
      <p>集合里只取一次加法，但 \(w_1,w_2\) 可以分别遍历各自空间中的向量。</p>
      <p>例如在 \(\mathbb R^2\) 中，令</p>
      <p class="formula-line">\[
        W_1=\operatorname{span}\{(1,0)\},\qquad
        W_2=\operatorname{span}\{(0,1)\}.
      \]</p>
      <p>那么 \(W_1+W_2\) 包含所有 \((x,y)\)，所以 \(W_1+W_2=\mathbb R^2\)。</p>

      <h3>4. 维数公式</h3>
      <p>如果两个子空间在交集中共享了一部分维数，直接相加 \(\dim W_1+\dim W_2\) 时会把共享部分算两次，所以要减去交的维数：</p>
      <p class="formula-line key">\[
        \dim(W_1+W_2)
        =\dim W_1+\dim W_2-\dim(W_1\cap W_2).
      \]</p>
      <p>代入前面的例子：</p>
      <p class="formula-line">\[
        \dim(W_1)=1,\quad \dim(W_2)=1,\quad
        \dim(W_1\cap W_2)=0,
      \]</p>
      <p>所以 \(\dim(W_1+W_2)=1+1-0=2\)，和确实是 \(\mathbb R^2\)。</p>

      <h3>5. 另一个三维例子</h3>
      <p>在 \(\mathbb R^3\) 中，取坐标平面 \(z=0\) 与 \(x=0\)：</p>
      <ul>
        <li>两个平面都是过原点的二维子空间；</li>
        <li>交线是 \(y\)-轴，维数为 \(1\)；</li>
        <li>维数公式给出 \(\dim(W_1+W_2)=2+2-1=3\)。</li>
      </ul>
      <p>因此它们的和是整个 \(\mathbb R^3\)。</p>

      <h3>6. 计算交与和的操作步骤</h3>
      <ol>
        <li><strong>求交：</strong>把两组约束方程同时列出，解出共同向量，再找一组基和维数。</li>
        <li><strong>求和：</strong>把两边的生成向量放在一起，所有线性组合构成和，再用行变换求秩。</li>
        <li><strong>检查维数：</strong>把 \(\dim W_1,\dim W_2,\dim(W_1\cap W_2)\) 代入维数公式核对。</li>
      </ol>

      <h3>7. 今日作业</h3>
      <p><strong>第六章 §6 交集、和与维数计算题。</strong></p>
      <p>每题至少写：①子空间成员形式；②交集方程或和的生成向量组；③秩或维数；④维数公式检查。</p>

      <h3>8. 易错点</h3>
      <ul class="error-list">
        <li>把 \(W_1+W_2\) 当成集合的并集 \(W_1\cup W_2\)。</li>
        <li>维数公式把交集的维数加了两遍，忘记减。</li>
        <li>求交时漏掉其中一个子空间的约束条件。</li>
        <li>求和时只把两组基摆在一起，没有做线性相关检查就误把个数当维数。</li>
        <li>没有先确认两个对象本身都是子空间。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>子空间的交一定是子空间；和一定是子空间。</li>
          <li>\(W_1\cap W_2\subseteq W_1,W_2\subseteq W_1+W_2\)。</li>
          <li>\(W_1+W_2\) 的维数等于两组生成向量合并后的秩。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>完成第六章 §6 中交集、和与维数计算的代表题。</strong>每道题都保留“条件—生成组—秩—维数公式”的完整过程。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS5</p>
        <h2>交与和：公共部分取交，所有相加构成和</h2>
      </div>
      <p>交集</p>
      <p class="formula-line">\[
        W_1\cap W_2
        =\{v\in V\mid v\in W_1\text{ 且 }v\in W_2\}.
      \]</p>
      <p>和</p>
      <p class="formula-line">\[
        W_1+W_2
        =\{w_1+w_2\mid w_1\in W_1,w_2\in W_2\}.
      \]</p>
      <p>维数公式</p>
      <p class="formula-line">\[
        \dim(W_1+W_2)
        =\dim W_1+\dim W_2-\dim(W_1\cap W_2).
      \]</p>

      <h3>今天必须分清</h3>
      <ul>
        <li>交集看“同时属于两边”。</li>
        <li>和看“一边取一个，再相加”。</li>
        <li>和不是并集。</li>
        <li>维数相加后，要减掉共享的交集维数。</li>
      </ul>

      <h3>闭卷自测</h3>
      <ol>
        <li>\(\dim W_1=2,\dim W_2=3,\dim(W_1\cap W_2)=1\)，求 \(\dim(W_1+W_2)\)。</li>
        <li>求交时应该怎样处理两边的条件？</li>
        <li>为什么维数公式要减去交的维数？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① \(2+3-1=4\)；② 同时列出并同时满足两组约束方程；③ 交集中的向量在两个子空间的维数里被计算了两次，只能保留一次。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 新手逐行检查</strong>
        <ol>
          <li>子空间判定的三件事是什么？</li>
          <li>为什么 \(W_1+W_2\) 不等于 \(W_1\cup W_2\)？</li>
          <li>求和维数时，合并的两组生成向量还要做什么？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 非空、加法封闭、数乘封闭；② 并集只收原来的向量，和还收跨空间的 \(w_1+w_2\)；③ 合并后做线性相关或秩的判断，不能直接把生成向量个数相加。</p>
        </details>
      </div>
    `
  },
  "2026-12-17": {
    title: "子空间直和、同构与第六章复习",
    focus: [
      "理解直和表示“分解方式唯一”。",
      "掌握交集为零、维数相加等直和判定。",
      "理解线性空间同构，并串联第六章的核心判断链。"
    ],
    mustKnow: "\(V=W_1\oplus W_2\) 表示 \(V=W_1+W_2\) 且分解唯一；有限维时等价于 \(W_1\cap W_2=\{0\}\)，也等价于 \(\dim V=\dim W_1+\dim W_2\)。",
    warning: "直和首先要求和确实等于整个空间；只说 \(W_1\cap W_2=\{0\}\) 时，必须结合 \(W_1+W_2=V\) 或维数条件。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS6</p>
        <h2>第六章收口：交与和之后，再理解“唯一分解”和“结构相同”</h2>
        <p>今天把直和、同构一次讲清，并把第六章串成一条可以闭卷复述的主线。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节概念与定理清单</strong>
        <ul>
          <li>直和：\(V=W_1\oplus W_2\)，每个 \(v\in V\) 都能唯一写成 \(w_1+w_2\)。</li>
          <li>有限维中，\(V=W_1+W_2\) 时，\(V=W_1\oplus W_2\iff W_1\cap W_2=\{0\}\)。</li>
          <li>等价维数判定：\(\dim V=\dim W_1+\dim W_2\)。</li>
          <li>同构：保持加法与数乘的双射线性映射。</li>
          <li>同一数域上的有限维线性空间同构，当且仅当维数相同；\(n\) 维空间同构于 \(P^n\)。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 从上一节继续走</strong>
        <ul>
          <li>上一节学的是 \(W_1\cap W_2\) 与 \(W_1+W_2\)，今天只是在它们上面增加“分解唯一”。</li>
          <li>维数公式仍是主线：\(\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)\)。</li>
          <li>证明“是”要使用任意向量；证明“不是”只需给出一个反例。</li>
        </ul>
      </div>

      <h3>1. 雪球复习：交、和与维数公式</h3>
      <ol>
        <li>\(W_1\cap W_2\) 和 \(W_1+W_2\) 分别怎样定义？</li>
        <li>写出有限维子空间的维数公式。</li>
        <li>怎样通过生成向量组求和的维数？</li>
      </ol>

      <h3>2. 什么是直和</h3>
      <p>先要求和确实是整个空间：\(V=W_1+W_2\)。如果每个 \(v\in V\) 写成</p>
      <p class="formula-line">\[
        v=w_1+w_2,\qquad w_1\in W_1,\ w_2\in W_2
      \]</p>
      <p>的方式唯一，就写成</p>
      <p class="formula-line key">\[
        V=W_1\oplus W_2.
      \]</p>
      <p>例子：\(\mathbb R^2\) 中 \(x\)-轴与 \(y\)-轴的交只有零向量，任何 \((x,y)\) 只能写成 \((x,0)+(0,y)\)，所以 \(\mathbb R^2\) 是它们两个子空间的直和。</p>

      <h3>3. 直和的三条实用判定</h3>
      <p>在有限维且 \(V=W_1+W_2\) 的前提下：</p>
      <ol>
        <li>每个向量分解唯一；</li>
        <li>\(W_1\cap W_2=\{0\}\)；</li>
        <li>\(\dim(W_1+W_2)=\dim W_1+\dim W_2\)。</li>
      </ol>
      <p>其中第 3 条正是维数公式在交的维数为 0 时的结果。</p>

      <div class="lesson-callout">
        <strong>为什么“交为零”能保证唯一</strong>
        <p>如果同一个向量有两种写法 \(w_1+w_2=w'_1+w'_2\)，移项得到 \(w_1-w'_1=w'_2-w_2\)。左边在 \(W_1\)，右边在 \(W_2\)，交集只有零向量，所以两边都只能为零，最终 \(w_1=w'_1,w_2=w'_2\)。</p>
      </div>

      <h3>4. 什么是线性空间同构</h3>
      <p>设 \(T:V\to W\)。若 \(T\) 是双射，并且对所有 \(u,v\in V\)、所有数 \(k\) 满足</p>
      <p class="formula-line">\[
        T(u+v)=T(u)+T(v),\qquad T(ku)=kT(u),
      \]</p>
      <p>就称 \(T\) 为同构映射，并称 \(V\) 与 \(W\) 同构。</p>
      <p>白话理解：同构是两个空间之间的一一对应，而且对应前后“加法结果”和“数乘结果”完全匹配。</p>

      <h3>5. 判断同构的步骤</h3>
      <ol>
        <li>确认映射的定义域、值域和对应规则。</li>
        <li>检查加法是否保持、数乘是否保持。</li>
        <li>检查单射：\(T(u)=T(v)\) 能否推出 \(u=v\)。</li>
        <li>检查满射：目标空间中每个元素是否都能被取到。</li>
        <li>利用结论：同一数域上的有限维线性空间同构，当且仅当维数相同。</li>
      </ol>

      <h3>6. 第六章知识主线</h3>
      <ol>
        <li>线性空间 = 集合 + 加法 + 数乘 + 八条运算律。</li>
        <li>子空间 = 非空且对加法、数乘封闭的线性空间子集。</li>
        <li>向量组的线性相关/无关描述有没有多余方向。</li>
        <li>基 = 线性无关且能张成整个空间；基向量个数是维数。</li>
        <li>取定基后得到坐标；换基时写出过渡矩阵和坐标变换。</li>
        <li>两个子空间的交与和由定义及维数公式处理。</li>
        <li>交只有零向量时，和成为直和，分解唯一。</li>
        <li>同维数的有限维空间通过保持运算的双射同构。</li>
      </ol>

      <h3>7. 今日作业</h3>
      <p><strong>第六章 §7 直和判定、§8 同构判断与第六章章末复习。</strong></p>
      <p>直和题必须写清零向量分解、\(W_1\cap W_2\) 和维数检查；同构题逐条检查线性与双射。</p>

      <h3>8. 易错点</h3>
      <ul class="error-list">
        <li>没有先确认 \(W_1+W_2=V\)，只看到交集为零就直接写直和。</li>
        <li>把“唯一分解”理解成每个因子本身唯一，实际是向量的加法分解方式唯一。</li>
        <li>没有检查 \(0\) 的分解：若 \(0\) 还能非平凡分解，直和就不成立。</li>
        <li>同构只检查双射，忘记检查加法和数乘保持。</li>
        <li>同构只检查线性，忘记单射或满射。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>同构映射把零向量送到零向量，把线性组合送到对应线性组合。</li>
          <li>同构的逆映射仍是同构映射。</li>
          <li>有限维空间同构最简单判定：先看维数是否相同。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>直和、同构与第六章章末复习。</strong>每题至少写出“定义入口—关键性质—检查或反例”三部分。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS6</p>
        <h2>直和看唯一分解，同构看一一对应并保运算</h2>
      </div>
      <p>直和：在 \(V=W_1+W_2\) 的基础上，每个向量只有一种 \(w_1+w_2\) 的写法。</p>
      <p class="formula-line">\[
        V=W_1\oplus W_2
        \iff W_1\cap W_2=\{0\}
        \iff \dim V=\dim W_1+\dim W_2.
      \]</p>
      <p>同构是既双射、又保持加法与数乘的映射。</p>
      <p class="formula-line">\[
        T(u+v)=T(u)+T(v),\qquad T(ku)=kT(u).
      \]</p>

      <h3>第六章六句话</h3>
      <ol>
        <li>线性空间由集合、两种运算和八条律组成。</li>
        <li>子空间先查非空，再查加法、数乘封闭。</li>
        <li>基要线性无关并且能张成空间。</li>
        <li>坐标依赖基；换基要写对过渡矩阵方向。</li>
        <li>交与和使用维数公式。</li>
        <li>交为零且和为全空间时是直和；同维有限维空间同构。</li>
      </ol>

      <h3>闭卷自测</h3>
      <ol>
        <li>直和的三条判定是什么？</li>
        <li>同构映射必须同时满足哪些条件？</li>
        <li>两个有限维线性空间同构的维数条件是什么？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 分解唯一、交集为零、维数相加；② 双射且保持加法与数乘；③ 同一数域上维数相同。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 不看讲义</strong>
        <ol>
          <li>如何用零向量的两种分解证明直和？</li>
          <li>一个映射是双射但把 \(T(u+v)\) 写错，能否是同构？</li>
          <li>为什么 \(n\) 维空间都与 \(P^n\) 同构？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 若 \(0=w_1+w_2\) 唯一只能是 \(w_1=w_2=0\)，则每个向量分解唯一；② 不能，还必须保持加法与数乘；③ 取一组基，将向量映成它在该基下的坐标即可得到同构。</p>
        </details>
      </div>
    `
  },
  "2026-12-18": {
    title: "线性变换的定义与运算",
    focus: [
      "理解线性变换为什么必须同时保持加法和数乘。",
      "掌握恒等、数乘、零变换、旋转、投影像等常见例子。",
      "掌握线性变换的加法、数乘、乘法、逆映射和多项式。"
    ],
    mustKnow: "映射 \(T:V\to W\) 是线性变换，当且仅当对所有 \(u,v,k\) 满足 \(T(u+v)=T(u)+T(v)\) 与 \(T(ku)=kT(u)\)。",
    warning: "只保持加法不够，只保持数乘也不够；平移 \(T(x)=x+a\) 在 \(a\neq0\) 时不是线性变换。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · HS8</p>
        <h2>从第六章进入第七章：什么样的映射叫“线性变换”</h2>
        <p>今天从零开始解释“保持运算”的含义，再把常见的线性变换运算逐条写清。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节定义与结论清单</strong>
        <ul>
          <li>线性变换定义：同时满足 \(T(u+v)=T(u)+T(v)\) 与 \(T(ku)=kT(u)\)。</li>
          <li>线性变换保持零向量、负向量和任意线性组合。</li>
          <li>常见例子：零变换、恒等变换、数乘变换、旋转、投影、矩阵映射。</li>
          <li>两种运算：\((S+T)(u)=S(u)+T(u)\)，\((ST)(u)=S(T(u))\)。</li>
          <li>可逆线性变换的逆映射仍是线性变换。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 先复习第六章收口</strong>
        <ul>
          <li>直和的核心是分解唯一：交只有零向量，且和为整个空间。</li>
          <li>同构是“双射 + 保持加法 + 保持数乘”。</li>
          <li>今天的线性变换保留了“保持加法与数乘”，但不预先要求双射；若同时可逆，就成为线性同构。</li>
        </ul>
      </div>

      <h3>1. 什么是线性变换</h3>
      <p>设 \(T:V\to W\) 是线性空间之间的映射。若</p>
      <p class="formula-line key">\[
        T(u+v)=T(u)+T(v),\qquad T(ku)=kT(u),
      \]</p>
      <p>就称 \(T\) 为线性变换。</p>
      <p>白话理解：先在原空间里做加法，再送过去，与先分别送过去再在目标空间里相加，结果相同；数乘也一样。</p>

      <h3>2. 从定义立即推出的性质</h3>
      <ul>
        <li>\(T(0)=0\)。</li>
        <li>\(T(-u)=-T(u)\)。</li>
        <li>\(T(k_1u_1+\cdots+k_su_s)=k_1T(u_1)+\cdots+k_sT(u_s)\)。</li>
      </ul>
      <p>如果先算出 \(T(0)\neq0\)，就可以立刻否定线性性。</p>

      <h3>3. 常见例子与反例</h3>
      <div class="lesson-table-wrap">
        <table class="lesson-table">
          <thead><tr><th>映射</th><th>是否线性</th><th>原因</th></tr></thead>
          <tbody>
            <tr><td>零变换 \(T(u)=0\)</td><td>是</td><td>两边都为 0</td></tr>
            <tr><td>恒等变换 \(T(u)=u\)</td><td>是</td><td>保持原运算</td></tr>
            <tr><td>数乘 \(T(u)=ku\)</td><td>是</td><td>由交换律与结合律验证</td></tr>
            <tr><td>过原点旋转</td><td>是</td><td>先把向量相加再旋转等于分别旋转后相加</td></tr>
            <tr><td>平移 \(T(u)=u+a,\ a\neq0\)</td><td>不是</td><td>\(T(0)=a\neq0\)</td></tr>
          </tbody>
        </table>
      </div>

      <h3>4. 验证一个映射是否线性</h3>
      <ol>
        <li>写清定义域、值域和映射规则。</li>
        <li>任取 \(u,v\)，计算 \(T(u+v)\) 与 \(T(u)+T(v)\)。</li>
        <li>任取 \(k,u\)，计算 \(T(ku)\) 与 \(kT(u)\)。</li>
        <li>等式对所有向量都成立才是线性变换；找一个反例即可否定。</li>
      </ol>

      <h3>5. 线性变换的运算</h3>
      <p><strong>加法：</strong>\((S+T)(u)=S(u)+T(u)\)。</p>
      <p><strong>数乘：</strong>\((kS)(u)=kS(u)\)。</p>
      <p><strong>乘法/复合：</strong>\((ST)(u)=S(T(u))\)，先做右边的 \(T\)，再做 \(S\)。</p>
      <p>复合一般不交换：\(ST\) 与 \(TS\) 通常不相等。</p>

      <div class="lesson-callout">
        <strong>逆变换</strong>
        <p>若线性变换 \(T\) 是双射，则存在逆映射 \(T^{-1}\)，并且 \(T^{-1}\) 也是线性变换。此时 \(TT^{-1}=T^{-1}T=I\)。</p>
      </div>

      <h3>6. 线性变换的多项式</h3>
      <p>对多项式 \(f(x)=a_0+a_1x+\cdots+a_nx^n\)，可定义</p>
      <p class="formula-line">\[
        f(T)=a_0I+a_1T+\cdots+a_nT^n.
      \]</p>
      <p>这里 \(T^2=T\circ T\)，\(I\) 是恒等变换。</p>

      <h3>7. 今日作业</h3>
      <p><strong>第七章 §1—§2 相关练习。</strong></p>
      <p>先判断是否线性，再研究复合、逆与多项式；每道证明都从两条定义等式开始。</p>

      <h3>8. 易错点</h3>
      <ul class="error-list">
        <li>只验证 \(T(u+v)=T(u)+T(v)\)，忘记数乘。</li>
        <li>只取一个具体向量验证就宣布线性。</li>
        <li>把 \(ST\) 的执行顺序写反；\(ST\) 表示先 \(T\) 后 \(S\)。</li>
        <li>默认线性变换可逆；双射性必须另查。</li>
        <li>把平移误认为线性变换。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>线性变换由基向量的像完全决定。</li>
          <li>可逆线性变换把基送到另一组基。</li>
          <li>旋转、投影都必须固定原点；带平移的几何变换一般不是线性变换。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>第七章 §1—§2 相关练习。</strong>每题先写两条线性定义等式，再进入运算与计算。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · HS8</p>
        <h2>线性变换：保持加法、保持数乘</h2>
      </div>
      <p class="formula-line">\[
        T(u+v)=T(u)+T(v),\qquad T(ku)=kT(u).
      \]</p>
      <p>只要满足这两条，就能推出 \(T(0)=0\)、\(T(-u)=-T(u)\) 以及保持任意线性组合。</p>

      <h3>运算三种</h3>
      <ul>
        <li>加法：\((S+T)(u)=S(u)+T(u)\)。</li>
        <li>数乘：\((kS)(u)=kS(u)\)。</li>
        <li>复合：\((ST)(u)=S(T(u))\)，先 \(T\) 后 \(S\)。</li>
      </ul>

      <h3>闭卷自测</h3>
      <ol>
        <li>\(T(x)=x+a,\ a\neq0\) 为什么不是线性变换？</li>
        <li>\(ST\) 的运算顺序是什么？</li>
        <li>线性变换可逆与它是双射有什么关系？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① \(T(0)=a\neq0\)；② 先做 \(T\)，再做 \(S\)；③ 线性变换可逆当且仅当它是双射，且逆变换仍是线性变换。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 用第六章检验第七章</strong>
        <ol>
          <li>同构比线性变换多了哪两个要求？</li>
          <li>直和的“交为零”在排除什么情况？</li>
          <li>怎么证明平移不是线性变换？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 还要求单射、满射，也就是双射；② 排除两个子空间存在非零公共向量导致分解不唯一；③ 直接指出 \(T(0)\neq0\)。</p>
        </details>
      </div>
    `
  }
};

dailyContent["2026-12-17"] = {
  title: "子空间直和、同构与第六章复习",
  focus: [
    "理解直和与唯一分解、交集为零和维数相加的关系。",
    "掌握线性空间同构映射的双射、保加法、保数乘三条要求。",
    "把第六章从线性空间到同构的主线串成一张图。"
  ],
  mustKnow: String.raw`两个子空间的和为直和 \(\iff V_1\cap V_2=\{0\}\iff \dim(V_1+V_2)=\dim V_1+\dim V_2\)。同构映射是双射，并满足 \(\varphi(x+y)=\varphi(x)+\varphi(y)\)、\(\varphi(kx)=k\varphi(x)\)。`,
  warning: "直和是“和的分解唯一”的特殊情况，不是普通加法；“同构”不能只检查双射，也不能只检查保持运算，必须同时具备。",
  lecture: String.raw`
    <div class="lesson-lead">
      <p class="eyebrow">TODAY'S LESSON · HS6</p>
      <h2>从“分解唯一”到“结构完全相同”：收口第六章</h2>
      <p>今天合并完成原 12 月 17、18 日任务：子空间直和、线性空间同构和整章复习。</p>
    </div>

    <div class="lesson-callout">
      <strong>雪球复习 · 12 月 16 日</strong>
      <ul>
        <li>子空间的交与和仍然是子空间。</li>
        <li>子空间的和不是并集。</li>
        <li>维数公式：\(\dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2)\)。</li>
      </ul>
    </div>

    <div class="lesson-callout">
      <strong>本节定理与概念清单</strong>
      <ul>
        <li>直和：和中的每个向量分解唯一。</li>
        <li>\(V_1+V_2\) 为直和 \(\iff V_1\cap V_2=\{0\}\)。</li>
        <li>\(V_1+V_2\) 为直和 \(\iff\dim(V_1+V_2)=\dim V_1+\dim V_2\)。</li>
        <li>有限维空间中，\(U\oplus W=V\) 时，\(U,W\) 的基合起来是 \(V\) 的基。</li>
        <li>同构映射：双射且保持加法、保持数乘。</li>
        <li>两个有限维线性空间同构 \(\iff\) 维数相等。</li>
      </ul>
    </div>

    <h3>1. 子空间的直和</h3>
    <p>设 \(V_1,V_2\) 是 \(V\) 的子空间。若和 \(V_1+V_2\) 中的每个向量都只能写成</p>
    <p>\[
      \alpha=\alpha_1+\alpha_2,
      \qquad \alpha_1\in V_1,\ \alpha_2\in V_2,
    \]</p>
    <p>且这种分解唯一，就称 \(V_1+V_2\) 为直和，记作</p>
    <p>\[
      V_1\oplus V_2.
    \]</p>

    <h3>2. 直和的等价判定</h3>
    <p>\[
      V_1+V_2\text{ 是直和}
      \iff V_1\cap V_2=\{0\}
      \iff \dim(V_1+V_2)=\dim V_1+\dim V_2.
    \]</p>
    <p>直观上：两个子空间除了零向量以外没有任何公共方向。</p>
    <p>如果 \(U\cap W=\{0\}\)，把 \(U\) 的一组基和 \(W\) 的一组基合在一起，就得到 \(U+W\) 的基。</p>

    <div class="lesson-callout">
      <strong>例子</strong>
      <p>在 \(\mathbb R^2\) 中，\(x\) 轴与 \(y\) 轴的交只有 \(0\)，所以</p>
      <p>\[
        \mathbb R^2
        =\{(x,0)\}\oplus\{(0,y)\}.
      \]</p>
      <p>任意一个非零向量都有唯一的“\(x\) 方向部分 + \(y\) 方向部分”。</p>
      <p>而 \(x\) 轴与对角线 \(y=x\) 的交含有非零向量，所以它们的和不是直和。</p>
    </div>

    <h3>3. 补空间</h3>
    <p>若 \(U\) 是有限维线性空间 \(V\) 的子空间，总能找到子空间 \(W\)，使</p>
    <p>\[
      V=U\oplus W.
    \]</p>
    <p>此时称 \(W\) 是 \(U\) 的一个补空间。补空间不一定唯一。</p>

    <h3>4. 线性空间的同构</h3>
    <p>设 \(V,W\) 是数域 \(P\) 上的线性空间。一个映射</p>
    <p>\[
      \varphi:V\to W
    \]</p>
    <p>称为同构映射，如果它同时满足：</p>
    <ol>
      <li>\(\varphi\) 是双射；</li>
      <li>对所有 \(x,y\in V\)：
        \[
          \varphi(x+y)=\varphi(x)+\varphi(y);
        \]
      </li>
      <li>对所有 \(k\in P,x\in V\)：
        \[
          \varphi(kx)=k\varphi(x).
        \]
      </li>
    </ol>
    <p>白话：两个空间不仅是元素一一对应，而且加法和数乘的结果也完全对应。这样的两个空间具有相同的线性结构。</p>

    <h3>5. 同构映射的性质</h3>
    <ul>
      <li>\(\varphi(0)=0\)；</li>
      <li>\(\varphi(-x)=-\varphi(x)\)；</li>
      <li>\(\varphi(k_1x_1+\cdots+k_rx_r)=k_1\varphi(x_1)+\cdots+k_r\varphi(x_r)\)；</li>
      <li>线性相关、线性无关关系在双射下保持不变；</li>
      <li>同构的有限维空间维数相等。</li>
    </ul>

    <h3>6. 坐标映射就是同构</h3>
    <p>在 \(n\) 维空间 \(V\) 中取定一组基后，每个向量都有唯一坐标：</p>
    <p>\[
      \alpha\longmapsto (x_1,\ldots,x_n)\in P^n.
    \]</p>
    <p>这个对应保持加法和数乘，而且是双射，所以任意 \(n\) 维空间都与 \(P^n\) 同构。</p>

    <h3>7. 第六章总复盘</h3>
    <p>整章主线可以按顺序串起来：</p>
    <ol>
      <li>集合与映射：先弄清对象和对应关系；</li>
      <li>线性空间：集合、加法、数乘、八条运算律；</li>
      <li>线性相关、基、维数、坐标；</li>
      <li>基变换，过渡矩阵与坐标变换；</li>
      <li>线性子空间及其判定；</li>
      <li>子空间的交与和、维数公式；</li>
      <li>子空间的直和；</li>
      <li>线性空间的同构。</li>
    </ol>
    <p>一句话：第六章研究“线性空间是什么、怎样描述、怎样比较”。</p>

    <div class="lesson-callout">
      <strong>易错点</strong>
      <ul>
        <li>把直和当普通加法；直和强调的是分解唯一。</li>
        <li>只用“两个集合不相等”判断不是直和，应检查交是否只有零向量。</li>
        <li>同构只检查双射，忘记保持加法和数乘。</li>
        <li>同构只看维数相等，忘记两边必须在同一数域上且有限维。</li>
        <li>把“存在同构”与“存在任意一个双射”混为一谈。</li>
      </ul>
    </div>

    <div class="lesson-callout supplement">
      <strong>课件补充与常用结论</strong>
      <ul>
        <li>\(V=U\oplus W\) 时，\(U\) 的基与 \(W\) 的基合并成 \(V\) 的基。</li>
        <li>有限维实线性空间按维数分类：两个空间同构当且仅当维数相等。</li>
        <li>坐标映射把抽象线性空间中的运算转化为 \(P^n\) 中的坐标运算。</li>
      </ul>
    </div>

    <h3>现在开始：今日作业</h3>
    <p><strong>完成第六章 §7 直和判定、§8 同构判断与第六章章末复习。</strong></p>
    <p>做题时先写定义或等价判定，再用维数公式检查；同构题必须分别检查双射和两条运算保持性质。</p>
  `,
  review: String.raw`
    <div class="lesson-lead compact">
      <p class="eyebrow">SLEEP REVIEW · HS6</p>
      <h2>直和看唯一分解，同构看运算结构不变</h2>
    </div>
    <p>今天的主线有两条：</p>
    <ul>
      <li>直和：和中的向量分解唯一；</li>
      <li>同构：两个空间之间存在保持加法、数乘的双射。</li>
    </ul>
    <p class="formula-line">\[
      V_1+V_2=V_1\oplus V_2
      \iff V_1\cap V_2=\{0\}
      \iff \dim(V_1+V_2)=\dim V_1+\dim V_2.
    \]</p>

    <h3>白话复述</h3>
    <ol>
      <li>直和不是普通加法，而是“相加后，写法唯一”。</li>
      <li>判断直和最快的方法是看交集是否只有零向量。</li>
      <li>有限维空间中，两个子空间的维数相加等于和的维数，则和为直和。</li>
      <li>同构必须同时是双射、保加法、保数乘。</li>
      <li>有限维线性空间按维数分类，维数相等就可以建立同构。</li>
    </ol>

    <h3>闭卷自测</h3>
    <ol>
      <li>\(U\cap W=\{0\}\)，能否直接说 \(U+W\) 是直和？</li>
      <li>若 \(\dim U=2,\dim W=3\)，且 \(U\cap W=\{0\}\)，则 \(\dim(U+W)=?\)</li>
      <li>一个同构映射必须同时具备哪三个条件？</li>
      <li>任意 \(n\) 维空间与哪个标准空间同构？</li>
    </ol>
    <details class="answer-details">
      <summary>做完再展开</summary>
      <p>① 可以，这是直和的等价判定；② \(2+3=5\)；③ 双射、保持加法、保持数乘；④ 与 \(P^n\) 同构。</p>
    </details>

    <div class="lesson-callout">
      <strong>个性化抽测</strong>
      <ol>
        <li>为什么两个一维子空间如果交为零，则它们的和是二维直和？</li>
        <li>同构映射为什么必须把零向量送到零向量？</li>
        <li>第六章中“坐标”为什么会把线性空间与 \(P^n\) 连起来？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 交集为零，维数公式给出和为 2 维且分解唯一；② 因为 \(0=0\cdot x\)，保持数乘可得 \(\varphi(0)=0\cdot\varphi(x)=0\)；③ 坐标映射是双射，且坐标为运算后的坐标分别等于原坐标的相加或数乘。</p>
      </details>
    </div>
  `
};

(() => {
  const target = dailyContent["2026-12-13"];
  const missedFirst = dailyContent["2026-12-11"];
  const missedSecond = dailyContent["2026-12-12"];
  const originalToday = { lecture: target.lecture, review: target.review };
  const archiveFirstLecture = missedFirst.lecture
    .replaceAll("今天", "12月11日")
    .replaceAll("明天", "12月12日");
  const archiveFirstReview = missedFirst.review
    .replaceAll("今天", "12月11日")
    .replaceAll("明天", "12月12日");
  const archiveSecondLecture = missedSecond.lecture
    .replaceAll("今天", "12月12日")
    .replaceAll("明天", "12月13日");
  const archiveSecondReview = missedSecond.review
    .replaceAll("今天", "12月12日")
    .replaceAll("明天", "12月13日");

  target.title = "三天合并日 · 从线性空间到基";
  target.focus = [
    "补齐映射、线性空间定义、八条运算律和自定义运算陷阱。",
    "掌握线性相关、基、维数、坐标与矩阵空间的基。",
    "完成第十一次作业 3(1,3,7,8)、8(2,3)、10。"
  ];
    target.mustKnow = "线性空间由集合、加法、数乘和八条运算律共同定义；\\(n\\) 维空间中任意 \\(n\\) 个线性无关向量都构成基。";
  target.warning = "今天先按定义判断，再算基和维数。不能只凭“看起来像向量”就认为构成线性空间。";
  target.lecture = String.raw`
    <div class="lesson-lead">
      <p class="eyebrow">CATCH-UP DAY · 12 月 13 日</p>
      <h2>三天合并：从映射、线性空间到基与坐标</h2>
      <p>今天把 12/11、12/12、12/13 的高代内容合并为一条主线。前两天的 App 任务已按补登处理标记完成，今天的知识仍要实际学习和完成作业。</p>
    </div>

    <div class="lesson-priority">
      <h3>今天只按四段推进</h3>
      <ol>
        <li><strong>第一段：</strong>集合、映射、单射、满射、双射。</li>
        <li><strong>第二段：</strong>线性空间定义、八条运算律和作业 3(1,3,7,8)。</li>
        <li><strong>第三段：</strong>线性相关、线性无关、基、维数和坐标。</li>
        <li><strong>第四段：</strong>矩阵空间基与维数，完成作业 8(2,3)、10。</li>
      </ol>
    </div>

    <div class="lesson-callout">
      <strong>本节定理与概念清单</strong>
      <ul>
        <li>双射 = 单射 + 满射。</li>
        <li>线性空间必须对向量加法和数量乘法都封闭，并满足八条运算律。</li>
        <li>向量组线性无关 \(\iff\) 零向量的线性表示唯一。</li>
        <li>基 = 线性无关 + 能表示整个空间。</li>
        <li>\(n\) 维空间中任意 \(n\) 个线性无关向量都构成一组基。</li>
      </ul>
    </div>

    <section>
      <h2>第一部分 · 12/11 映射与线性空间</h2>
      ${archiveFirstLecture}
    </section>

    <section>
      <h2>第二部分 · 12/12 线性空间轻量复盘</h2>
      ${archiveSecondLecture}
    </section>

    <section>
      <h2>第三部分 · 维数、基与坐标</h2>
      ${originalToday.lecture}
    </section>

    <div class="lesson-callout supplement">
      <strong>课件补充与常用二级结论</strong>
      <ul>
        <li>零向量唯一，每个向量的负向量唯一。</li>
        <li>\(0\alpha=0\)、\(k0=0\)、\((-1)\alpha=-\alpha\)。</li>
        <li>含零向量的向量组必线性相关。</li>
        <li>向量组能张成整个空间，不等于它线性无关；两条件同时成立才是基。</li>
        <li>对称矩阵、反对称矩阵、上三角矩阵的维数由自由位置数决定。</li>
      </ul>
    </div>

    <div class="lesson-callout">
      <strong>今日易错点汇总</strong>
      <ul>
        <li>只检查加法，不检查数乘。</li>
        <li>把自定义运算中的零元素默认写成数字 0。</li>
        <li>把单射和满射混淆。</li>
        <li>把“能张成空间”误认为“线性无关”。</li>
        <li>矩阵空间的基漏写某些自由位置。</li>
        <li>判断子空间时只说“显然”，不写封闭性。</li>
      </ul>
    </div>

    <h3>现在开始：今日作业</h3>
    <p><strong>每题先写定义入口，再看答案或教师提示。</strong></p>
    <ol>
      <li>第十一次作业 3(1,3,7,8)：按定义判断是否构成线性空间。</li>
      <li>第十一次作业 8(2,3)：写出矩阵空间的基与维数。</li>
      <li>第十一次作业 10：求向量组的秩或相关结论。</li>
    </ol>
    <p>提交时写：①集合与两种运算；②最可能违反的运算律或最关键的基；③完整检查入口。</p>
  `;

  target.review = String.raw`
    <div class="lesson-lead compact">
      <p class="eyebrow">CATCH-UP REVIEW</p>
      <h2>三天内容的睡前压缩回顾</h2>
    </div>
    ${archiveFirstReview}
    ${archiveSecondReview}
    ${originalToday.review}
    <div class="lesson-callout">
      <strong>今晚最终闭卷自测</strong>
      <ol>
        <li>用三句话写完整线性空间定义。</li>
        <li>说明双射为什么等于单射加满射。</li>
        <li>说明线性无关与能张成空间分别解决什么问题。</li>
        <li>写出对称矩阵、反对称矩阵、上三角矩阵的维数。</li>
      </ol>
    </div>
  `;
})();
