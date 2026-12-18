const dailyContent = {
  "2026-12-10": {
    title: "函数的微分",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · D1</p>
        <h2>函数真实变化，能否用一条切线来近似？</h2>
        <p>今天只抓一条主线：真实增量 \(\Delta y\) 如何拆成“切线增量 \(dy\) + 更小的误差”。</p>
      </div>

      <div class="lesson-priority">
        <h3>今晚要建立的三句话</h3>
        <ol>
          <li>\(\Delta y\) 是函数真实变化，\(dy\) 是切线给出的近似变化。</li>
          <li>真实增量 = 线性主部 + 更高阶的小误差。</li>
          <li>\(A\) 就是该点导数，所以 \(dy=f'(x_0)dx\)，并且 \(dx=\Delta x\)。</li>
        </ol>
      </div>

      <h3>1. 从具体数字开始</h3>
      <p>取 \(y=x^2\)，在 \(x_0=1\) 处横着走 \(\Delta x\)：</p>
      <p class="formula-line">\[
        \Delta y=(1+\Delta x)^2-1=2\Delta x+(\Delta x)^2
      \]</p>
      <p>这里 \(2\Delta x\) 是主要变化，后面的 \((\Delta x)^2\) 是切线抓不到的误差。</p>
      <div class="lesson-table-wrap">
        <table class="lesson-table">
          <thead><tr><th>\(\Delta x\)</th><th>真实 \(\Delta y\)</th><th>切线 \(dy\)</th><th>误差</th></tr></thead>
          <tbody>
            <tr><td>0.1</td><td>0.21</td><td>0.20</td><td>0.01</td></tr>
            <tr><td>0.01</td><td>0.0201</td><td>0.02</td><td>0.0001</td></tr>
          </tbody>
        </table>
      </div>
      <p>步长越小，误差比步长更快接近 0，所以记作 \(o(\Delta x)\)。</p>

      <h3>2. 定义怎么读</h3>
      <p class="formula-line">\[
        \Delta y=A\Delta x+o(\Delta x),\qquad \Delta x\to 0
      \]</p>
      <ul>
        <li><strong>\(A\)：</strong>与该固定点有关的斜率，不随 \(\Delta x\) 变化。</li>
        <li><strong>\(A\Delta x\)：</strong>真实变化中的线性主部。</li>
        <li><strong>\(o(\Delta x)\)：</strong>剩余误差，比 \(\Delta x\) 更快趋近 0。</li>
      </ul>
      <p>把线性主部定义为微分，并规定 \(dx=\Delta x\)：</p>
      <p class="formula-line key">\[
        dy=A\Delta x=f'(x_0)dx
      \]</p>

      <div class="lesson-callout">
        <strong>为什么 \(A=f'(x_0)\)</strong>
        <p>把 \(\Delta y=A\Delta x+o(\Delta x)\) 两边除以 \(\Delta x\)，再令 \(\Delta x\to0\)，左边就是导数定义，因此 \(A=f'(x_0)\)。</p>
      </div>

      <h3>3. 几何意义</h3>
      <p>在一点附近，用切线代替曲线：</p>
      <p class="formula-line">\[
        f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x
      \]</p>
      <p>切线的纵向增量就是 \(dy\)；真实曲线的纵向增量是 \(\Delta y\)。</p>

      <h3>4. 完整例子</h3>
      <p>\(y=x^2\)，\(x_0=2\)，\(\Delta x=0.1\)。</p>
      <ol>
        <li>新输入：\(2+0.1=2.1\)。</li>
        <li>真实增量：\(2.1^2-2^2=4.41-4=0.41\)。</li>
        <li>导数：\(f'(2)=4\)。</li>
        <li>切线增量：\(dy=4(0.1)=0.4\)。</li>
        <li>误差：\(0.41-0.4=0.01\)。</li>
      </ol>

      <h3>5. 易错点</h3>
      <ul class="error-list">
        <li>把 \(dy\) 当成真实增量 \(\Delta y\)。</li>
        <li>写 \(dy=f'(x_0)\)，漏乘 \(dx\)。</li>
        <li>只写 \(f'(x)\)，忘记代入具体点 \(x_0\)。</li>
        <li>认为误差一定是 0；误差只比 \(\Delta x\) 更快趋近 0。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与二级结论</strong>
        <ul>
          <li>一元函数可微 \(\Leftrightarrow\) 可导。</li>
          <li>切线近似：\(f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x\)。</li>
          <li>微商记号：\(\dfrac{dy}{dx}=f'(x_0)\)。</li>
        </ul>
      </div>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · D1</p>
        <h2>关灯前只看这一页</h2>
        <p>今晚不用重新学会部内容，检查下面五项是否真正分清。</p>
      </div>
      <div class="review-points">
        <div><span>1</span><p>\(\Delta y\) 是真实变化量</p></div>
        <div><span>2</span><p>\(dy\) 是切线增量</p></div>
        <div><span>3</span><p>误差：\(\Delta y-dy=o(\Delta x)\)</p></div>
        <div><span>4</span><p>微分公式：\(dy=f'(x_0)dx\)</p></div>
        <div><span>5</span><p><strong>局部近似</strong>：步长越大，切线越不可靠</p></div>
      </div>
      <h3>作业结果</h3>
      <ul>
        <li>5.1 第 3(2)：\(dy=0.005\)。</li>
        <li>5.1 第 4(1)：\(g(1.96)\approx-4.12\)，\(g(2.05)\approx-3.85\)。</li>
        <li>5.1 第 4(2)：两个估计都偏小，因为 \(g''(x)\gt0\)，切线在曲线下方。</li>
      </ul>
      <h3>闭卷自测</h3>
      <ol>
        <li>\(y=x^2\)，\(x_0=1\) 时，\(dy\) 等于什么？</li>
        <li>\(\Delta x=0.01\) 时，上面的误差是多少？</li>
        <li>为什么大区间不能直接使用切线近似？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开答案</summary>
        <p>① \(dy=2dx\)；② \(0.0001\)；③ 曲线弯曲造成的高阶误差不能忽略。</p>
      </details>
      <div class="lesson-callout">
        <strong>明天雪球复习</strong>
        <p>先抽问今天的三句话，再进入“微分公式、高阶微分与线性近似”。</p>
      </div>
    `
  },
  "2026-12-11": {
    title: "微分运算与近似",
    focus: [
      "掌握 $dy=f'(x_0)dx$，会先求导再乘 $dx$。",
      "分清一阶形式不变与高阶微分的一般规律。",
      "完成作业 5.1，并讲清线性近似为何偏大或偏小。"
    ],
    mustKnow: "核心公式：$dy=f'(x_0)dx$；线性近似：$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。",
    warning: "最容易错的是漏乘 $dx$、把 $\Delta x$ 的正负写反，以及把一阶形式不变性错误套到高阶。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · D2</p>
        <h2>从“理解微分”走向“会算、会用”</h2>
        <p>今天学习基本微分公式、一阶形式不变性、高阶微分和线性近似。</p>
      </div>

      <div class="lesson-priority">
        <h3>先做雪球复习：D1 三问</h3>
        <ol>
          <li>\(\Delta y\) 和 \(dy\)，哪个是真实增量？</li>
          <li>写出 \(dy=f'(x_0)dx\) 的含义。</li>
          <li>误差为什么记作 \(o(\Delta x)\)？</li>
        </ol>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与公式清单</strong>
        <ul>
          <li>微分公式：\(dy=f'(x_0)dx\)。</li>
          <li>一阶形式不变性：\(dy=f'(u)du\)。</li>
          <li>普通变量高阶微分：\(d^2y=f''(x)dx^2\)。</li>
          <li>线性近似：\(f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x\)。</li>
          <li>定理 5.1.1 思路一句话：由导数定义移项，误差是 \(\Delta x\) 乘一个趋于 0 的量。</li>
        </ul>
      </div>

      <h3>1. 基本微分公式</h3>
      <p>核心方法只有一句：先求导，再在后面乘 \(dx\)。</p>
      <div class="formula-grid">
        <span>\(d(x^n)=nx^{n-1}dx\)</span>
        <span>\(d(e^x)=e^xdx\)</span>
        <span>\(d(a^x)=a^x\ln a\,dx\)</span>
        <span>\(d(\ln x)=\dfrac{dx}{x}\)</span>
        <span>\(d(\sin x)=\cos x\,dx\)</span>
        <span>\(d(\cos x)=-\sin x\,dx\)</span>
        <span>\(d(\arctan x)=\dfrac{dx}{1+x^2}\)</span>
        <span>\(d(\arcsin x)=\dfrac{dx}{\sqrt{1-x^2}}\)</span>
      </div>
      <p>微分四则运算与导数四则运算同结构：</p>
      <p class="formula-line">\[
        d(uv)=v\,du+u\,dv,\qquad
        d\!\left(\frac uv\right)=\frac{v\,du-u\,dv}{v^2}
      \]</p>

      <h3>2. 一阶形式不变性</h3>
      <p>无论 \(u\) 是自变量，还是 \(u=\varphi(x)\)，一阶微分都可以写成：</p>
      <p class="formula-line key">\[
        dy=f'(u)du
      \]</p>
      <p>因为 \(du\) 会自动吸收内层的导数。高阶微分一般不再保持形式不变。</p>

      <h3>3. 高阶微分</h3>
      <p>当 \(x\) 是自变量时，\(dx\) 视为常数：</p>
      <p class="formula-line">\[
        d^2y=f''(x)dx^2
      \]</p>
      <p>但复合变量时可能出现额外项，所以高阶微分不能机械套形式不变性。</p>
      <div class="lesson-callout">
        <strong>具体例：\(y=e^{x^2}\)</strong>
        <p>因为 \(f''(x)=(4x^2+2)e^{x^2}\)，所以 \(d^2y=(4x^2+2)e^{x^2}dx^2\)。</p>
        <p>若只把 \(u=x^2\) 代入 \(e^u(du)^2\)，会漏掉 \(d^2u\) 产生的额外项。</p>
      </div>

      <h3>4. 线性近似与误差方向</h3>
      <p class="formula-line">\[
        f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x
      \]</p>
      <p>要判断估计偏大还是偏小，看切线在曲线上方还是下方，也就是二阶导数符号。</p>
      <div class="lesson-table-wrap">
        <table class="lesson-table">
          <thead><tr><th>条件</th><th>曲线</th><th>切线位置</th><th>近似</th></tr></thead>
          <tbody>
            <tr><td>\(f''(x_0)\gt0\)</td><td>向上弯</td><td>切线在下方</td><td>估计偏小</td></tr>
            <tr><td>\(f''(x_0)\lt0\)</td><td>向下弯</td><td>切线在上方</td><td>估计偏大</td></tr>
          </tbody>
        </table>
      </div>

      <h3>5. 今天的作业</h3>
      <p><strong>习题 5.1 第 3(2)、4(1)、4(2) 题。</strong></p>
      <ol>
        <li>先判断题目要真实增量、微分还是近似。</li>
        <li>写出选定的 \(x_0\) 和 \(\Delta x\)。</li>
        <li>先求导数，再计算。</li>
        <li>第 4(2) 还要写出二阶导数并判断符号。</li>
      </ol>
      <details class="answer-details">
        <summary>完成后再展开完整步骤</summary>
        <p><strong>3(2)：</strong>
          \[
            y'=\frac{5}{2\sqrt{4+5x}},\quad
            y'(0)=\frac54,\quad
            dy=\frac54(0.004)=0.005.
          \]
        </p>
        <p><strong>4(1)：</strong>
          \[
            g'(2)=3,\quad
            g(x)\approx-4+3(x-2),
          \]
          因而 \(g(1.96)\approx-4.12\)，\(g(2.05)\approx-3.85\)。
        </p>
        <p><strong>4(2)：</strong>
          \[
            g''(x)=\frac{x}{\sqrt{x^2+5}}\gt0,
          \]
          切线在曲线下方，所以两个估计都偏小。
        </p>
      </details>

      <h3>6. 可能考法</h3>
      <ul>
        <li>求某点微分：先求该点导数，再乘 \(dx\)。</li>
        <li>复合函数微分：使用一阶形式不变性。</li>
        <li>高阶微分：普通变量与复合变量必须区分。</li>
        <li>数值近似：先找准 \(x_0\) 和 \(\Delta x\)。</li>
        <li>判断偏差方向：看 \(f''\) 的符号。</li>
      </ul>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>公式正确，但忘记把 \(x=0\) 或 \(x=2\) 代入导数。</li>
        <li>线性近似中的 \(\Delta x\) 正负写反。</li>
        <li>把二阶导数正负与估计偏大偏小对应反了。</li>
        <li>把高阶微分误当成形式不变。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与二级结论</strong>
        <ul>
          <li>一阶微分形式不变性可以简化复合函数微分。</li>
          <li>微分可用于近似计算和误差估计。</li>
          <li>导数可理解为微商 \(\dfrac{dy}{dx}\)。</li>
          <li>二阶导数符号决定切线近似的偏差方向。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>习题 5.1 第 3(2)、4(1)、4(2)。</strong>先独立写关键步骤，再展开上文答案检查。</p>
      <p>提交检查时只写三行：①我选的 $x_0$ 和 $\Delta x$；②我求得的导数；③我不确定的一步。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · D2</p>
        <h2>关灯前检查：会算，还是只是看过？</h2>
      </div>
      <div class="review-points">
        <div><span>1</span><p>公式：\(dy=f'(x_0)dx\)</p></div>
        <div><span>2</span><p>一阶形式不变性：\(dy=f'(u)du\)</p></div>
        <div><span>3</span><p><strong>高阶微分</strong>：复合时一般另有项</p></div>
        <div><span>4</span><p>线性近似：函数值加切线增量</p></div>
        <div><span>5</span><p>偏差方向：看 \(f''\) 的符号</p></div>
      </div>
      <h3>把今天的核心重新复述一遍</h3>
      <p>微分来自函数的局部线性化。真实变化 \(\Delta y\) 中，关于小步长的一次项 \(f'(x_0)\Delta x\) 就叫 \(dy\)。</p>
      <p>如果变量中途经过 \(u=\varphi(x)\)，一阶微分仍可写 \(dy=f'(u)du\)，因为 \(du\) 已经包含了内层变化。但二阶微分还会出现 \(d^2u\)，所以不能继续机械套用同一形式。</p>
      <h3>今天必须分清</h3>
      <ul>
        <li>普通变量：\(d^2y=f''(x)dx^2\)。</li>
        <li>一阶形式不变，不等于高阶也形式不变。</li>
        <li>线性近似公式中的 \(\Delta x=x-x_0\)，负号不能丢。</li>
      </ul>
      <h3>闭卷自测</h3>
      <ol>
        <li>\(y=\sin x\)，写出 \(dy\)。</li>
        <li>\(u=x^2\)，\(y=e^u\)，写出 \(dy\)。</li>
        <li>为什么 \(f''\gt0\) 时切线估计偏小？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开答案</summary>
        <p>① \(\cos x\,dx\)；② \(dy=e^u du=2xe^{x^2}dx\)；③ 曲线向上弯，切线位于曲线下方。</p>
      </details>
      <div class="lesson-callout">
        <strong>雪球复习</strong>
        <p>明天先抽问 D1 的 \(\Delta y\) 与 \(dy\) 区别，再抽问 D2 的一阶形式不变性与偏差方向。</p>
      </div>
    `
  },
  "2026-12-12": {
    title: "Taylor 公式轻量预习",
    focus: [
      "理解 Taylor 多项式为什么要匹配各阶导数。",
      "先认识 $e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$ 的展开形状。",
      "今天为四级考试日，不增加计算量。"
    ],
    mustKnow: "Taylor 多项式用 $a_k=f^{(k)}(x_0)/k!$ 保证函数值和前 $n$ 阶导数都与原函数一致。",
    warning: "今天只预习，不要求做完整 Taylor 证明；优先保证四级考试状态，总任务控制在 20 分钟。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">LIGHT PREVIEW · 12 月 12 日</p>
        <h2>用多项式模仿一条函数曲线</h2>
        <p>今天不刷题，只弄清 Taylor 公式为什么可能有效。</p>
      </div>

      <h3>1. 一次近似还不够</h3>
      <p>在 $x_0$ 附近，切线只保证函数值和斜率相同：</p>
      <p class="formula-line">\[
        f(x)\approx f(x_0)+f'(x_0)(x-x_0)
      \]</p>
      <p>如果曲线弯曲明显，离开切点后误差会变大。于是我们尝试匹配二阶、三阶甚至更高阶导数。</p>

      <h3>2. Taylor 多项式的构造思想</h3>
      <p>希望多项式 $T_n(x)$ 满足：</p>
      <p>在 $x_0$ 处函数值相同，并且一阶到 $n$ 阶导数都相同。</p>
      <p>因此第 $k$ 项前面的系数不可能是 $f^{(k)}(x_0)$ 本身，而要除以 $k!$：</p>
      <p class="formula-line key">\[
        T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
      \]</p>

      <div class="lesson-callout">
        <strong>为什么除以 $k!$</strong>
        <p>因为对 $(x-x_0)^k$ 连续求 $k$ 次导数，会产生 $k!$。提前除以 $k!$，恰好让第 $k$ 阶导数匹配。</p>
      </div>

      <h3>3. 今天只先认识四个展开</h3>
      <p class="formula-line">\[
        e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots
      \]</p>
      <p class="formula-line">\[
        \sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots
      \]</p>
      <p class="formula-line">\[
        \cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots
      \]</p>
      <p class="formula-line">\[
        \ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots
      \]</p>

      <p>观察规律：正弦只出现奇次项，余弦只出现偶次项，并且符号交替。</p>

      <h3>4. 今天不做什么</h3>
      <ul>
        <li>不背完整 Taylor 定理证明。</li>
        <li>不开始 5.2 的计算题。</li>
        <li>不做长时间计算，保证今天考试精力。</li>
      </ul>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · 12 月 12 日</p>
        <h2>只复述 Taylor 的核心思想</h2>
      </div>
      <p>Taylor 公式不是突然出现的。它是把“一次切线近似”升级成“多次导数同时匹配”的多项式近似。</p>
      <p>如果多项式在 $x_0$ 处与原函数有相同的函数值和前 $n$ 阶导数，那么它的系数由下式决定：</p>
      <p class="formula-line">\[
        a_k=\frac{f^{(k)}(x_0)}{k!}
      \]</p>
      <p>所以 Taylor 多项式是：</p>
      <p class="formula-line">\[
        T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
      \]</p>
      <h3>轻声回答</h3>
      <ol>
        <li>为什么系数要除以 $k!$？因为求 $k$ 次导会产生 $k!$。</li>
        <li>正弦展开为什么只有奇次项？因为正弦是奇函数。</li>
        <li>余弦展开为什么只有偶次项？因为余弦是偶函数。</li>
      </ol>
      <div class="lesson-callout">
        <strong>明天</strong>
        <p>正式学习 Peano 余项、常用 Maclaurin 展开、指定阶展开和 Taylor 求极限。</p>
      </div>
    `
  },
  "2026-12-13": {
    title: "Peano 余项与 Maclaurin 展开",
    focus: [
      "掌握 Taylor 多项式的系数来源和 Peano 余项。",
      "背熟八个常用 Maclaurin 展开。",
      "会根据第一个不消去的非零项选择展开阶数。"
    ],
    mustKnow: "Peano 公式：$f(x)=T_n(x)+o((x-x_0)^n)$；它适合求极限和判定误差阶。",
    warning: "做 Taylor 极限时，分子分母必须同时展开到第一个不消去的非零项，不能只看分子。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · M2</p>
        <h2>Taylor 公式：从切线升级为高次近似</h2>
        <p>今天掌握 Peano 余项、常用展开和指定阶数展开。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与公式清单</strong>
        <ul>
          <li>Taylor 多项式：$T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$。</li>
          <li>Peano 余项：$f(x)=T_n(x)+o((x-x_0)^n)$。</li>
          <li>$x_0=0$ 时得到 Maclaurin 公式。</li>
          <li>常用展开通过换元、四则运算、求导和积分间接得到。</li>
        </ul>
      </div>

      <h3>1. 系数为什么唯一</h3>
      <p>若两个 $n$ 次多项式在 $x_0$ 处有相同的函数值和前 $n$ 阶导数，它们的系数逐项相同。因此 Taylor 多项式由函数本身唯一决定。</p>

      <h3>2. 八个必会 Maclaurin 展开</h3>
      <p class="formula-line">\[
        e^x=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+o(x^n)
      \]</p>
      <p class="formula-line">\[
        \sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+o(x^n)
      \]</p>
      <p class="formula-line">\[
        \cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+o(x^n)
      \]</p>
      <p class="formula-line">\[
        \ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots+o(x^n)
      \]</p>
      <p class="formula-line">\[
        (1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots+o(x^n)
      \]</p>
      <p class="formula-line">\[
        \frac1{1-x}=1+x+x^2+\cdots+o(x^n)
      \]</p>
      <p class="formula-line">\[
        \frac1{1+x}=1-x+x^2-\cdots+o(x^n)
      \]</p>
      <p class="formula-line">\[
        \arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}-\cdots+o(x^n)
      \]</p>

      <h3>3. 间接展开</h3>
      <p>例如：</p>
      <p class="formula-line">\[
        \ln(1-2x)=(-2x)-\frac{(-2x)^2}{2}+\frac{(-2x)^3}{3}-\cdots
      \]</p>
      <p>做法是把 $-2x$ 整体代入 $\ln(1+t)$ 的标准展开，不能自己重新创造规律。</p>

      <h3>4. 指定阶数展开</h3>
      <p>题目要求“到 $o(x^4)$”，表示所有低于等于 4 次的项都要写，剩余部分写成 $o(x^4)$。</p>
      <p>如果分子分母同时出现，应先判断它们最低的非零项会抵消到几阶，再决定展开深度。</p>

      <h3>5. Taylor 求极限步骤</h3>
      <ol>
        <li>确定展开点，通常是 $x_0=0$。</li>
        <li>分别展开分子和分母。</li>
        <li>抵消相同的低阶项。</li>
        <li>找到第一个不消去的非零项。</li>
        <li>比较系数并写出极限。</li>
      </ol>

      <h3>6. 今日作业</h3>
      <p>完成 5.2 第 2、4、5、6 题指定小题。</p>
      <ul>
        <li>第 2、4 题：先写标准展开，再换元或运算。</li>
        <li>第 5 题：先把 $x-x_0$ 当作新变量。</li>
        <li>第 6 题：分子分母同时展开，不能只展一边。</li>
      </ul>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>展开阶数不够，低阶项没有消掉就停止。</li>
        <li>只展开分子或分母。</li>
        <li>换元后忘记余项阶数也要跟着变化。</li>
        <li>正弦、余弦的奇偶项和符号写错。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与二级结论</strong>
        <ul>
          <li>Taylor 多项式唯一，因此间接展开与直接求系数必须得到同一结果。</li>
          <li>Peano 余项只保证局部极限行为，适合求极限。</li>
          <li>展开时“阶数够用”比“背到很高阶”更重要。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>5.2 第 2、4、5、6 题指定小题。</strong></p>
      <p>每题先写“展开点、目标阶数、使用的标准展开”，再开始计算。做完后再展开上方答案。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · M2</p>
        <h2>睡前复述 Taylor 的判断流程</h2>
      </div>
      <p>Taylor 公式解决的问题是：用多项式在局部替代复杂函数。Peano 余项告诉我们，替代后剩下的误差比指定幂次更快趋近于 0。</p>
      <p class="formula-line">\[
        f(x)=T_n(x)+o((x-x_0)^n)
      \]</p>
      <p>这里的 $T_n$ 是真正计算用的多项式，$o((x-x_0)^n)$ 是局部误差。</p>
      <h3>最常用的三个动作</h3>
      <ul>
        <li>标准展开：$e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$。</li>
        <li>换元：把 $-2x$、$x^2$ 等整体代入标准式。</li>
        <li>求极限：分子分母同时展开到第一个非零项。</li>
      </ul>
      <h3>闭卷自测</h3>
      <ol>
        <li>写出 $e^x$ 到 $o(x^3)$ 的展开。</li>
        <li>把 $\\sin(x^2)$ 展开到 $o(x^6)$。</li>
        <li>$\\ln(1-2x)$ 的一次项和二次项是什么？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① $1+x+x^2/2+x^3/6+o(x^3)$；② $x^2-x^6/6+o(x^6)$；③ $-2x-2x^2$。</p>
      </details>
      <div class="lesson-callout">
        <strong>明天</strong>
        <p>雪球复习今天的八个展开，然后进入 Lagrange 余项和误差估计。</p>
      </div>
    `
  },
  "2026-12-14": {
    title: "Lagrange 余项与证明题",
    focus: [
      "先回看三天合并日中的微分、一阶形式不变与 Taylor 展开主线。",
      "再分清 Peano 余项与 Lagrange 余项，会用导数上界估计误差。",
      "最后掌握“选点—展开—相加减—取界”的证明题模板。"
    ],
    mustKnow: "拉格朗日余项：$R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，其中 $\\xi$ 位于 $x_0$ 与 $x$ 之间。",
    warning: "Peano 余项只能说明局部误差阶，不能直接给出数值上界；要求误差必须使用 Lagrange 余项并对导数在区间上取最大界。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · M3</p>
        <h2>不仅要“近似”，还要知道最多会错多少</h2>
        <p>昨天会用 Peano 余项求极限；今天补上能估计数值误差的工具：Lagrange 余项。</p>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 按三天合并后的薄弱点重排</strong>
        <ul>
          <li>先用一句话回看 \(\Delta y\) 与 \(dy\)：真实增量与线性主部不能混同。</li>
          <li>一阶微分形式不变可以简化复合函数，但高阶微分不能机械照搬。</li>
          <li>Peano 余项只说明极限中的误差阶；今天遇到“估计误差大小”时改用 Lagrange 余项。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与公式清单</strong>
        <ul>
          <li>Peano 形式：\(f(x)=T_n(x)+o((x-x_0)^n)\)，适合局部极限。</li>
          <li>Lagrange 形式：\(f(x)=T_n(x)+R_n(x)\)，其中 \(R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}\)。</li>
          <li>误差上界：若 \(|f^{(n+1)}(t)|\le M\)，则 \(|R_n(x)|\le \dfrac{M}{(n+1)!}|x-x_0|^{n+1}\)。</li>
          <li>证明题常用动作：选择两个展开点，展开后相加减，再用不等式取界。</li>
        </ul>
      </div>

      <h3>1. 先做雪球复习</h3>
      <ol>
        <li>写出 \(e^x\)、\(\sin x\)、\(\cos x\)、\(\ln(1+x)\) 在 0 点的常用展开。</li>
        <li>Peano 余项为什么适合求极限？</li>
        <li>“误差是 \(o(x^n)\)”为什么不等于“误差小于某个具体数字”？</li>
      </ol>
      <p>前两问是昨天的核心；第三问正是今天要补的缺口。要给出具体误差，需要知道更高一阶导数的大小。</p>

      <h3>2. Lagrange 余项</h3>
      <p>设函数在包含 \(x_0\) 与 \(x\) 的区间上有直到 \(n+1\) 阶导数，则</p>
      <p class="formula-line key">\[
        f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
        +\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}.
      \]</p>
      <p>最后一项就是 \(R_n(x)\)。点 \(\xi\) 通常未知，只保证它落在 \(x_0\) 与 \(x\) 之间。</p>
      <div class="lesson-callout">
        <strong>白话理解</strong>
        <p>Taylor 多项式固定了前 \(n\) 阶导数；剩余误差由“第 \(n+1\) 阶导数的某次取值”决定。只要能把这一阶导数压在一个范围内，就能控制误差。</p>
      </div>

      <h3>3. 如何做误差估计</h3>
      <ol>
        <li>写清展开点 \(x_0\)、展开阶数 \(n\) 和要估算的点 \(x\)。</li>
        <li>写出 Lagrange 余项，不要漏掉 \((n+1)!\)。</li>
        <li>在 \(x_0\) 与 \(x\) 构成的区间上估计 \(|f^{(n+1)}(\xi)|\)。</li>
        <li>把导数上界代回余项，得到 \(|R_n(x)|\) 的上界。</li>
      </ol>

      <h3>4. 完整例子</h3>
      <p>用三次 Taylor 多项式近似 \(e^{0.1}\)，在 \(x_0=0\) 处展开：</p>
      <p class="formula-line">\[
        e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}
        +\frac{e^\xi}{4!}x^4.
      \]</p>
      <p>取 \(x=0.1\)，多项式部分为</p>
      <p class="formula-line">\[
        1+0.1+\frac{0.1^2}{2}+\frac{0.1^3}{6}
        =1.105166\overline{6}.
      \]</p>
      <p>因为 \(0\lt\xi\lt0.1\lt1\)，有 \(e^\xi\lt e\)。</p>
      <p class="formula-line">\[
        |R_3(0.1)|\le \frac e{4!}(0.1)^4
        \approx 1.13\times10^{-5}.
      \]</p>
      <p>结论是：用这个三次多项式近似，误差绝对值不超过约 \(0.0000113\)。</p>

      <h3>5. 证明题的固定入口</h3>
      <p>遇到“证明存在某点”或“比较两个函数值”的题目，优先尝试下面四步：</p>
      <ol>
        <li><strong>选点：</strong>按题目出现的位置或提示，选择 \(x_0\)、\(x_1\) 等展开点。</li>
        <li><strong>展开：</strong>在同一个方便点，把有关函数都展开到能够抵消低阶项的一次数。</li>
        <li><strong>相加减：</strong>把等式相减，让目标式子出现，并消去不需要的低阶项。</li>
        <li><strong>取界：</strong>把未知导数整体放大为常数 \(M\)，再整理出题目要求的不等式。</li>
      </ol>
      <p>今天作业中的证明题只先按这个模板写第一步和第二步；不要在未看清题目条件时硬套完整证明。</p>

      <h3>6. 常见考法</h3>
      <ul>
        <li>估计某个 Taylor 截断多项式的最大误差。</li>
        <li>证明某个近似值落在给定区间。</li>
        <li>证明存在满足某种等式的 \(\xi\) 或 \(\eta\)。</li>
        <li>判断余项阶数，或比较两种余项的使用场景。</li>
      </ul>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>把 Peano 余项当作可计算的误差上界。</li>
        <li>漏写 \((n+1)!\)，尤其已经写了 \(x^{n+1}\) 后更容易忘。</li>
        <li>区间端点有绝对值时，直接用 \(x\) 而没有比较哪一个端点更远。</li>
        <li>\(\xi\) 依赖 \(x\)，不能把它当成固定常数或在同一个不等式里反复换值。</li>
        <li>多个展开点写出的 \(\xi\) 不一定相同，需要分别命名。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>Peano 余项适合“局部求极限”，Lagrange 余项适合“区间误差估计”。</li>
          <li>若高阶导数有统一上界 \(M\)，先放缩导数，再代入余项，这是最常用的考试路径。</li>
          <li>证明题中低阶项能否消去，决定 Taylor 应该展开到第几阶。</li>
        </ul>
      </div>

      <div class="lesson-callout supplement">
        <strong>课件主线之外 / 延伸方法</strong>
        <p>有些不等式题可以先做差构造函数，再用导数或单调性证明；如果题目要求“存在 \(\xi\)”，Taylor 展开通常更直接，而且能保留二阶以上的信息。</p>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>习题 5.2 第 8、9、12、13、14 题。</strong></p>
      <p>先写清“展开点、目标阶数、使用了哪种余项”。第 13、14 题先在草稿上完成“选点—展开—相加减”三步，再检查不等式方向。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · M3</p>
        <h2>关灯前检查：会用公式，也会估误差</h2>
      </div>
      <p>今天的主线是：Taylor 多项式负责近似，Lagrange 余项负责说明误差上限。</p>
      <p class="formula-line">\[
        R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}
      \]</p>
      <p>如果 \(x_0\) 与 \(x\) 之间的 \((n+1)\) 阶导数绝对值不超过 \(M\)，就能得到</p>
      <p class="formula-line">\[
        |R_n(x)|\le \frac{M}{(n+1)!}|x-x_0|^{n+1}.
      \]</p>

      <h3>今天必须分清</h3>
      <ul>
        <li>Peano 余项是“比某个幂更快趋于 0”，不直接给数值误差。</li>
        <li>Lagrange 余项含一个落在区间内的未知点 \(\xi\)。</li>
        <li>估计导数时可以在整个区间上取上界，因此 \(\xi\) 未知也能控制误差。</li>
      </ul>

      <h3>闭卷自测</h3>
      <ol>
        <li>写出 \(e^x\) 在 0 点展开的三阶 Taylor 多项式和余项。</li>
        <li>若 \(0\lt x\lt0.1\)，为什么估计 \(|R_3(x)|\) 时可以把 \(e^\xi\) 放大为 \(e\)？</li>
        <li>为什么证明题里两个不同的展开可能不能共用同一个 \(\xi\)？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① \(T_3(x)=1+x+x^2/2+x^3/6\)，且 \(R_3(x)=e^\xi x^4/24\)，其中 \(\xi\) 在 0 与 \(x\) 之间；② \(0\lt\xi\lt0.1\lt1\)，且指数函数递增；③ 不同余项中的中值点由不同的函数或不同区间产生，不能默认相同。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 不看书回答</strong>
        <ol>
          <li>如果题目要“证明误差小于某数”，应使用哪种余项？</li>
          <li>求极限时怎样判断展开阶数已经足够？</li>
          <li>证明题模板的第一步和最后一步分别是什么？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 用 Lagrange 余项，并在区间上放大高阶导数；② 看抵消后是否出现第一个不消去的非零项；③ 先写展开点与目标阶数，最后取导数上界并检查不等式方向。</p>
        </details>
        <p>继续回访：\(\Delta y\) 与 \(dy\) 的区别，以及一阶形式不变、高阶一般不变的典型例子。</p>
      </div>
    `
  },
  "2026-12-15": {
    title: "第 5 章收口与第一换元",
    focus: [
      "用新旧错题回炉完成微分与 Taylor 的章节收口。",
      "掌握原函数、基本积分表和线性性质。",
      "会识别“内层函数 × 内层导数”，完成第一换元并求导检查。"
    ],
    mustKnow: String.raw`第一换元法：若 \(F'(u)=f(u)\)，且 \(u=\varphi(x)\)，则 \(\int f(\varphi(x))\varphi'(x)\,dx=F(\varphi(x))+C\)。`,
    warning: String.raw`换元后必须保留 \(du\) 对应的系数；不定积分最后要写 \(+C\)，并用求导回查。`,
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · M4</p>
        <h2>从“会求导”转向“会反着找原函数”</h2>
        <p>今天先收口第 5 章，再进入不定积分的第一种核心方法：第一换元法。</p>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 来自 12 月 14 日的学习卡点</strong>
        <ul>
          <li>\(o(\Delta x)\) 表示“比 \(\Delta x\) 更高阶的无穷小”，不等价于 \(\Delta x\)。</li>
          <li>等价无穷小要求两个无穷小的比值极限为 \(1\)；高阶无穷小的比值极限为 \(0\)。</li>
          <li>例如 \((\Delta x)^2=o(\Delta x)\)，而 \(\sin\Delta x\sim\Delta x\)，两者不能混写。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>本节定理与公式清单</strong>
        <ul>
          <li>原函数：若 \(F'(x)=f(x)\)，则 \(F\) 是 \(f\) 的一个原函数。</li>
          <li>若两个原函数只有常数差，则不定积分写作 \(\int f(x)\,dx=F(x)+C\)。</li>
          <li>线性性质：积分的和差可以拆开，常数因子可以提出。</li>
          <li>第一换元：\(\int f(\varphi(x))\varphi'(x)\,dx=\int f(u)\,du\)，其中 \(u=\varphi(x)\)。</li>
        </ul>
      </div>

      <h3>1. 雪球复习：第 5 章收口</h3>
      <ol>
        <li>\(dy=f'(x_0)dx\) 与 \(\Delta y=f'(x_0)\Delta x+o(\Delta x)\) 各强调什么？</li>
        <li>Peano 余项和 Lagrange 余项分别适合什么题？</li>
        <li>Taylor 展开的阶数不够时，求极限会发生什么？</li>
      </ol>
      <p>这三问对应前面的三类高频错误：微增量混淆、余项用途混淆、展开阶数判断不足。第 5 章今天就以这三类错误为检查标准收口。</p>

      <h3>2. 原函数与不定积分</h3>
      <p>求不定积分就是寻找一个函数，使它求导后回到被积函数：</p>
      <p class="formula-line key">\[
        \int f(x)\,dx=F(x)+C
        \quad\Longleftrightarrow\quad
        F'(x)=f(x).
      \]</p>
      <p>\(C\) 不是装饰，而是任意常数。任何不定积分结果都应带 \(+C\)。</p>

      <h3>3. 必会基本积分表</h3>
      <div class="formula-grid">
        <span>\(\displaystyle\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C\quad(\alpha\neq-1)\)</span>
        <span>\(\displaystyle\int \frac{dx}{x}=\ln|x|+C\)</span>
        <span>\(\displaystyle\int e^xdx=e^x+C\)</span>
        <span>\(\displaystyle\int \sin x\,dx=-\cos x+C\)</span>
        <span>\(\displaystyle\int \cos x\,dx=\sin x+C\)</span>
        <span>\(\displaystyle\int \sec^2x\,dx=\tan x+C\)</span>
        <span>\(\displaystyle\int \frac{dx}{1+x^2}=\arctan x+C\)</span>
        <span>\(\displaystyle\int \frac{dx}{\sqrt{1-x^2}}=\arcsin x+C\)</span>
      </div>

      <h3>4. 线性性质</h3>
      <p class="formula-line">\[
        \int\bigl(af(x)+bg(x)\bigr)\,dx
        =a\int f(x)\,dx+b\int g(x)\,dx.
      \]</p>
      <p>常数可以提出来，和差可以拆开。但两个函数相乘不能随便拆成两个积分的乘积。</p>

      <h3>5. 第一换元法的识别信号</h3>
      <p>如果被积式里同时出现内层函数和它的导数，就考虑设 \(u=\varphi(x)\)：</p>
      <p class="formula-line key">\[
        du=\varphi'(x)\,dx,
        \qquad
        \int f(\varphi(x))\varphi'(x)\,dx
        =\int f(u)\,du.
      \]</p>
      <div class="lesson-callout">
        <strong>例子 1：\(2x\) 与 \(x^2\)</strong>
        <p class="formula-line">\[
          \int 2xe^{x^2}dx
          \overset{u=x^2}{=}\int e^u du=e^{x^2}+C.
        \]</p>
        <p>检查：对 \(e^{x^2}\) 求导，得到 \(2xe^{x^2}\)。</p>
      </div>
      <div class="lesson-callout">
        <strong>例子 2：系数需要补出来</strong>
        <p class="formula-line">\[
          \int x\cos(x^2)dx
          =\frac12\int 2x\cos(x^2)dx
          =\frac12\sin(x^2)+C.
        \]</p>
        <p>题目中只有 \(x\)，而内层导数 \(2x\) 的系数是 2，所以要补一个 \(2\)，外面再乘 \(1/2\)。</p>
      </div>

      <h3>6. 考场步骤</h3>
      <ol>
        <li>观察被积式中是否有某个内层函数及其导数。</li>
        <li>设 \(u\) 为内层函数，写出 \(du=\varphi'(x)dx\)。</li>
        <li>把题目中的系数调整成 \(du\) 的完整形式。</li>
        <li>换成 \(u\) 的积分并求出原函数。</li>
        <li>换回 \(x\)，最后对结果求导检查。</li>
      </ol>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>换元时只换函数，没有把 \(dx\) 换成 \(du\)。</li>
        <li>缺少内层导数系数时直接略过，导致结果整体少乘或多乘常数。</li>
        <li>结果忘记写 \(+C\)。</li>
        <li>把 \(\int fg\,dx\) 擅自写成 \(\int f\,dx\int g\,dx\)。</li>
        <li>求导检查时漏用链式法则。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>第一换元法的实质是逆用复合函数求导。</li>
          <li>积分结果可以通过求导立即验证，这是最稳的检查方式。</li>
          <li>看到 \(\varphi(x)\) 与 \(\varphi'(x)\) 同时出现，优先尝试第一换元。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>先回炉第 5 章错题，再完成 6.1 指定题，并开始 6.2 第 1 题中的 3 道代表题。</strong></p>
      <p>每题必须留下：①选择的 \(u\)；②\(du\) 如何得到；③化简后的 \(u\) 积分；④换回 \(x\) 后求导检查。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · M4</p>
        <h2>睡前检查：积分是不是“倒着求导”</h2>
      </div>
      <p>今天的主线只有一句：不定积分寻找的是原函数，第一换元法是在逆用链式法则。</p>
      <p class="formula-line">\[
        \int f(x)\,dx=F(x)+C
        \quad\Longleftrightarrow\quad
        F'(x)=f(x).
      \]</p>

      <h3>必须默写的三组</h3>
      <ul>
        <li>幂函数与 \(1/x\)：分别得到 \(\dfrac{x^{\alpha+1}}{\alpha+1}+C\) 和 \(\ln|x|+C\)。</li>
        <li>三角函数：\(\int\sin x=-\cos x+C\)，\(\int\cos x=\sin x+C\)。</li>
        <li>反三角相关：\(\int\frac{dx}{1+x^2}=\arctan x+C\)，\(\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C\)。</li>
      </ul>

      <h3>闭卷自测</h3>
      <ol>
        <li>计算 \(\int 2xe^{x^2}dx\)。</li>
        <li>计算 \(\int x\cos(x^2)dx\)。</li>
        <li>为什么积分结果最后必须求导检查？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① \(e^{x^2}+C\)；② \(\frac12\sin(x^2)+C\)；③ 求导能直接检验结果是否回到被积函数，也能暴露换元系数和链式法则错误。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 不看书回答</strong>
        <ol>
          <li>为什么 \((\Delta x)^2=o(\Delta x)\)，却不能写成 \((\Delta x)^2\sim\Delta x\)？</li>
          <li>第一换元法的两个识别信号是什么？</li>
          <li>题目只有 \(x\)，但 \(u=x^2\) 的导数是 \(2x\)，系数怎样处理？</li>
          <li>不定积分结果最容易漏写的部分是什么？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 前者与 \(\Delta x\) 的比值趋于 \(0\)，后者要求比值趋于 \(1\)；② 内层函数与内层导数同时出现；③ 先补成完整 \(du\)，再在外层乘对应倒数；④ 任意常数 \(C\)。</p>
        </details>
      </div>
    `
  },
  "2026-12-16": {
    title: "分部积分与第二换元",
    focus: [
      "先用第一换元复习把积分识别流程走一遍。",
      "掌握分部积分公式与 \(u,dv\) 的选择信号。",
      "掌握三角代换、根式代换和倒代换，并会用求导检查。"
    ],
    mustKnow: String.raw`分部积分：\(\int u\,dv=uv-\int v\,du\)。第二换元：令 \(x=\varphi(t)\)，则 \(\int f(x)\,dx=\int f(\varphi(t))\varphi'(t)\,dt\)。`,
    warning: String.raw`分部积分最容易在移项、负号和 \(v\) 的选取上出错；第二换元最后必须换回原变量，并用求导检查。`,
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · M5</p>
        <h2>两类积分：一类“拆成 \(u,dv\)”，一类“把 \(x\) 换出去”</h2>
        <p>今天继续从零讲清“为什么可以这样做”，每一行都说明依据。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节公式与结论清单</strong>
        <ul>
          <li>分部积分由乘积求导法则反推：\((uv)'=u'v+uv'\)。</li>
          <li>公式：\(\displaystyle\int u\,dv=uv-\int v\,du\)。</li>
          <li>第二换元：设 \(x=\varphi(t)\)，则 \(dx=\varphi'(t)dt\)，代回原积分再积。</li>
          <li>最终答案必须回到原变量 \(x\)，并写 \(+C\)。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 用新手可执行的顺序复习</strong>
        <ol>
          <li>第一换元是令 \(u\) 为内层函数，把 \(\varphi'(x)dx\) 一起改写成 \(du\)。</li>
          <li>今天的分部积分则是把被积式拆成 \(u\) 与 \(dv\)，目标是让新积分 \(\int vdu\) 更简单。</li>
          <li>第二换元方向相反：主动令 \(x=\varphi(t)\)，把根式和三角结构变成更容易积的形式。</li>
        </ol>
      </div>

      <h3>1. 分部积分：公式从哪里来</h3>
      <p>由乘积求导法则</p>
      <p class="formula-line">\[
        (uv)'=u'v+uv'
      \]</p>
      <p>两边积分并移项，就得到</p>
      <p class="formula-line key">\[
        \int u\,dv=uv-\int v\,du.
      \]</p>
      <p>做题时要选一个 \(u\) 去求导，选剩下的部分作 \(dv\) 去积分。</p>

      <h3>2. 怎样选 \(u\) 与 \(dv\)</h3>
      <ul>
        <li>多项式乘指数或三角函数：通常让多项式作 \(u\)，每次求导降低次数。</li>
        <li>只有 \(\ln x\)、\(\arctan x\) 等函数：可把 \(dv=dx\)，即把 \(u\) 原样保留。</li>
        <li>目标不是“第一步好算”，而是让新的 \(\int v\,du\) 比原来的积分更简单。</li>
      </ul>
      <div class="lesson-callout">
        <strong>例 1：\(\int xe^xdx\)</strong>
        <p>取 \(u=x,\ dv=e^xdx\)，则 \(du=dx,\ v=e^x\)。</p>
        <p class="formula-line">\[
          \int xe^xdx=xe^x-\int e^xdx=(x-1)e^x+C.
        \]</p>
        <p>对 \((x-1)e^x\) 求导得到 \(xe^x\)，检查通过。</p>
      </div>
      <div class="lesson-callout">
        <strong>例 2：\(\int\ln x\,dx\)</strong>
        <p>取 \(u=\ln x,\ dv=dx\)，则 \(du=dx/x,\ v=x\)。</p>
        <p class="formula-line">\[
          \int\ln x\,dx=x\ln x-\int x\cdot\frac1x dx=x\ln x-x+C.
        \]</p>
      </div>

      <h3>3. 第二换元：主动设 \(x=\varphi(t)\)</h3>
      <p>看到平方和、平方差或根式时，可以主动换变量：</p>
      <p class="formula-line key">\[
        x=\varphi(t),\qquad dx=\varphi'(t)dt,
        \qquad
        \int f(x)dx=\int f(\varphi(t))\varphi'(t)dt.
      \]</p>
      <ul>
        <li>\(a^2-x^2\)：常用 \(x=a\sin t\)，利用 \(1-\sin^2t=\cos^2t\)。</li>
        <li>\(a^2+x^2\)：常用 \(x=a\tan t\)，利用 \(1+\tan^2t=\sec^2t\)。</li>
        <li>\(x^2-a^2\)：常用 \(x=a\sec t\)，利用 \(\sec^2t-1=\tan^2t\)。</li>
        <li>复杂分式或根式：根据题目尝试倒代换 \(x=1/t\) 或简单根式代换。</li>
      </ul>

      <h3>4. 一个完整第二换元例子</h3>
      <p>计算 \(\int\sqrt{1-x^2}dx\)。令 \(x=\sin t,\ dx=\cos t\,dt\)：</p>
      <p class="formula-line">\[
        \int\sqrt{1-x^2}dx
        =\int\cos^2t\,dt
        =\frac12(t+\sin t\cos t)+C.
      \]</p>
      <p>因为 \(t=\arcsin x\)，且 \(\cos t=\sqrt{1-x^2}\)，所以</p>
      <p class="formula-line">\[
        \int\sqrt{1-x^2}dx
        =\frac12\left(\arcsin x+x\sqrt{1-x^2}\right)+C.
      \]</p>

      <h3>5. 选择方法的流程</h3>
      <ol>
        <li>先看能否用基本积分表或第一换元。</li>
        <li>若是两个不同类型函数的乘积，优先考虑分部积分。</li>
        <li>若出现平方差、平方和、根式，优先考虑三角或根式代换。</li>
        <li>算完后对结果求导，检查是否回到原被积函数。</li>
      </ol>

      <h3>6. 今日作业</h3>
      <p><strong>6.2 第 2、4、5 题的代表小题。</strong></p>
      <p>每题写明：①方法选择依据；②换元关系或 \(u,dv\) 的选取；③所有中间步骤；④求导检查。</p>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>分部积分中把 \(u\) 与 \(dv\) 的位置代反。</li>
        <li>忘记负号，或在循环积分后移项时算错系数。</li>
        <li>第二换元忘记把 \(dx\) 换成 \(\varphi'(t)dt\)。</li>
        <li>最终结果仍保留 \(t\)，没有换回 \(x\)。</li>
        <li>三角代换漏写常数或忽略变量的取值区间。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>分部积分的核心是“降复杂度”，不是机械套某一种顺序。</li>
          <li>第二换元得到的三角积分，最后要利用原换元关系换回 \(x\)。</li>
          <li>结果求导检查一遍，能发现绝大多数符号、系数和漏项错误。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>6.2 第 2、4、5 题代表小题。</strong>先独立写方法和中间步骤，再对照答案检查。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · M5</p>
        <h2>睡前用两条主线分辨积分方法</h2>
      </div>
      <p>分部积分来自乘积求导法则：</p>
      <p class="formula-line">\[
        \int u\,dv=uv-\int v\,du.
      \]</p>
      <p>第二换元来自链式法则的主动使用：</p>
      <p class="formula-line">\[
        x=\varphi(t),\qquad dx=\varphi'(t)dt.
      \]</p>

      <h3>今天必须分清</h3>
      <ul>
        <li>第一换元：看见内层函数和内层导数，把一部分改写成 \(du\)。</li>
        <li>分部积分：拆成 \(u\) 与 \(dv\)，让新积分更简单。</li>
        <li>第二换元：主动把 \(x\) 设为用于消去根式或平方结构的函数。</li>
      </ul>

      <h3>闭卷自测</h3>
      <ol>
        <li>计算 \(\int xe^xdx\)。</li>
        <li>计算 \(\int\ln x\,dx\)。</li>
        <li>遇到 \(\sqrt{a^2-x^2}\) 时，常用哪种代换？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① \((x-1)e^x+C\)；② \(x\ln x-x+C\)；③ 令 \(x=a\sin t\)；本题若 \(a=1\)，令 \(x=\sin t\)。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 新手逐行检查</strong>
        <ol>
          <li>分部积分公式对应的是哪条求导法则？</li>
          <li>三角代换后为什么最终必须换回 \(x\)？</li>
          <li>积分完成后用什么操作检查？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 乘积求导法则；② 原题变量是 \(x\)，答案也必须表示成 \(x\) 的函数；③ 对结果求导，检查是否还原被积函数。</p>
        </details>
      </div>
    `
  },
  "2026-12-17": {
    title: "6.2 收口与 6.3 入门",
    focus: [
      "用方法选择流程收口 6.2 的混合积分题。",
      "掌握假分式化简、真分式拆分和待定系数。",
      "能对最简单的有理分式完成积分并及时求导检查。"
    ],
    mustKnow: "有理函数积分先化为真分式，再把分母因式分解成一次因式与不可约二次因式，按结构拆成 \(\dfrac{A}{(x-a)^k}\) 或 \(\dfrac{Ax+B}{(x^2+px+q)^k}\)。",
    warning: "分子次数大于或等于分母次数时先做多项式除法；拆分后必须通分，检查分子是否还原。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · M6</p>
        <h2>把“会选方法”推进到“会拆分有理分式”</h2>
        <p>今天先收口 6.2，再从多项式除法开始，一步一步进入 6.3 的有理函数积分。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节公式与方法清单</strong>
        <ul>
          <li>假分式先做多项式除法：\(\dfrac{P(x)}{Q(x)}\) 化为多项式加真分式。</li>
          <li>真分式把分母因式分解，设出部分分式。</li>
          <li>系数由“通分后比较分子”或代入特殊值求出。</li>
          <li>最后分别积分，常用 \(\int\frac{dx}{x-a}=\ln|x-a|+C\) 和配方后的 \(\arctan\)。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 把昨天不会的符号补上</strong>
        <ul>
          <li>\(\int e^xdx\) 表示“求 \(e^x\) 关于 \(x\) 的原函数”，结果就是 \(e^x+C\)。</li>
          <li>\(dx\) 既标明积分变量，也与换元法中的微分写法相连。</li>
          <li>分部积分 \(\int u\,dv=uv-\int v\,du\) 由乘积求导法则移项得到，不是新造公式。</li>
        </ul>
      </div>

      <h3>1. 雪球复习：积分方法怎样选</h3>
      <ol>
        <li>能不能直接用基本积分表？</li>
        <li>能不能拆和差、提常数？</li>
        <li>是否同时出现内层函数和内层导数？若是，用第一换元。</li>
        <li>是否为不同类型函数的乘积？若是，考虑分部积分。</li>
        <li>是否出现平方差、平方和或根式？考虑三角代换、根式代换。</li>
        <li>算完后能否通过求导回到被积函数？</li>
      </ol>

      <h3>2. 什么是有理函数积分</h3>
      <p>两个多项式相除的形式</p>
      <p class="formula-line">\[
        R(x)=\frac{P(x)}{Q(x)}
      \]</p>
      <p>叫作有理函数。若分子次数小于分母次数，称为真分式；若分子次数大于或等于分母次数，称为假分式。</p>

      <h3>3. 第一步：假分式先化简</h3>
      <p>做多项式长除法：</p>
      <p class="formula-line">\[
        \frac{P(x)}{Q(x)}
        =\text{多项式}+\frac{R(x)}{Q(x)},
        \qquad \deg R<\deg Q.
      \]</p>
      <div class="lesson-callout">
        <strong>例子 1：\(\dfrac{x^2+1}{x-1}\)</strong>
        <p>长除法得 \(x+1\) 余 \(2\)，所以</p>
        <p class="formula-line">\[
          \int\frac{x^2+1}{x-1}dx
          =\int\left(x+1+\frac2{x-1}\right)dx
          =\frac{x^2}{2}+x+2\ln|x-1|+C.
        \]</p>
      </div>

      <h3>4. 第二步：把分母因式分解</h3>
      <p>在实数范围把 \(Q(x)\) 分解为一次因式和不能再分解的二次因式。常见拆分规则：</p>
      <ul>
        <li>不同的线性因式 \((x-a)(x-b)\)：设 \(\dfrac{A}{x-a}+\dfrac{B}{x-b}\)。</li>
        <li>重复线性因式 \((x-a)^k\)：设 \(\dfrac{A_1}{x-a}+\cdots+\dfrac{A_k}{(x-a)^k}\)。</li>
        <li>不可约二次因式 \(x^2+px+q\)：设 \(\dfrac{Ax+B}{x^2+px+q}\)。</li>
      </ul>

      <h3>5. 第三步：用待定系数求分子</h3>
      <div class="lesson-callout">
        <strong>例子 2：\(\dfrac{x+3}{(x+1)(x+2)}\)</strong>
        <p>先设</p>
        <p class="formula-line">\[
          \frac{x+3}{(x+1)(x+2)}
          =\frac A{x+1}+\frac B{x+2}.
        \]</p>
        <p>去分母：\(x+3=A(x+2)+B(x+1)\)。</p>
        <p>令 \(x=-1\)，得 \(A=2\)；令 \(x=-2\)，得 \(B=-1\)。</p>
        <p>所以</p>
        <p class="formula-line">\[
          \int\frac{x+3}{(x+1)(x+2)}dx
          =2\ln|x+1|-\ln|x+2|+C.
        \]</p>
      </div>

      <h3>6. 有理函数积分四步</h3>
      <ol>
        <li>比较分子、分母次数：假分式先做多项式除法。</li>
        <li>把分母因式分解成线性与不可约二次因式。</li>
        <li>设出正确部分分式，用待定系数求分子。</li>
        <li>逐项积分，结果求导检查，并写 \(+C\)。</li>
      </ol>

      <h3>7. 今日作业</h3>
      <p><strong>先重做 6.2 中方法选择错误的题，再完成 6.3 第 1 题中的基础小题。</strong></p>
      <p>有理函数题必须保留长除法、因式分解、部分分式设法和求系数四部分。</p>

      <h3>8. 易错点</h3>
      <ul class="error-list">
        <li>分子次数不小于分母次数却直接拆部分分式。</li>
        <li>不同线性因式用同一个分子常数，二次因式却仍只有一个常数。</li>
        <li>去分母后代入特殊值，却漏乘某一项。</li>
        <li>把 \(\int\frac{dx}{x-a}\) 写成 \(\ln(x-a)\) 而漏绝对值。</li>
        <li>拆完不通过通分检查。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>\(\ln|x-a|\) 的绝对值保证定义区间不被随意缩小。</li>
          <li>不可约二次因式分母配方后常用 \(\arctan\) 积分。</li>
          <li>待定系数只是工具，最终检查仍是通分和求导。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>6.2 剩余必做题；6.3 第 1 题基础小题。</strong>先独立写四步，再和答案核对。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · M6</p>
        <h2>有理函数积分：先除、再拆、再积分</h2>
      </div>
      <ol>
        <li>分子次数大于或等于分母时，先做多项式除法。</li>
        <li>把分母分解成线性因式和不可约二次因式。</li>
        <li>按一次、重复一次、二次结构设部分分式。</li>
        <li>求待定系数，逐项积分，通分或求导检查。</li>
      </ol>
      <p class="formula-line">\[
        \int\frac{dx}{x-a}=\ln|x-a|+C.
      \]</p>

      <h3>闭卷自测</h3>
      <ol>
        <li>为什么 \(\dfrac{x^2+1}{x-1}\) 要先做除法？</li>
        <li>分解 \(\dfrac{x+3}{(x+1)(x+2)}\) 的两个系数。</li>
        <li>有不可约二次因式时，分子为什么应设 \(Ax+B\)？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 分子次数不小于分母，必须先化成真分式；② \(A=2,B=-1\)；③ 二次因式本身不可再拆成两个实一次因式，需要一次多项式覆盖两个自由度。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 补回今天的符号</strong>
        <ol>
          <li>\(\int e^xdx\) 怎样读、结果是什么？</li>
          <li>分部积分公式由哪条求导法则移项得到？</li>
          <li>所有积分算完后用什么操作检查？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 求 \(e^x\) 关于 \(x\) 的原函数，结果是 \(e^x+C\)；② 乘积求导法则 \((uv)'=u'v+uv'\)；③ 对结果求导，检查是否还原被积函数。</p>
        </details>
      </div>
    `
  },
  "2026-12-18": {
    title: "特殊函数积分与第 6 章收口",
    focus: [
      "认识三角有理式、万能代换和简单无理式的处理入口。",
      "把第 6 章积分方法连成一张选择流程图。",
      "清点并回炉第 6 章作业与错题。"
    ],
    mustKnow: "三类高阶方法各有信号：有理函数先拆分，三角有理式可试万能代换，二次根式按结构用三角/根式代换。最终仍要回到基本积分表并用求导检查。",
    warning: "万能代换能解决一类题，但计算量可能更大；它只是保底方法，不是看到三角函数就必须使用。",
    lecture: String.raw`
      <div class="lesson-lead">
        <p class="eyebrow">TODAY'S LESSON · M7</p>
        <h2>把积分方法放回同一张流程图，完成第六章收口</h2>
        <p>今天不追求背更多公式，重点是看到结构后能快速选方法，并知道自己为什么选它。</p>
      </div>

      <div class="lesson-callout">
        <strong>本节方法与结论清单</strong>
        <ul>
          <li>三角有理式：先看能否用恒等式化简；复杂时可令 \(t=\tan(x/2)\)。</li>
          <li>万能代换：\(\sin x=\dfrac{2t}{1+t^2}\)，\(\cos x=\dfrac{1-t^2}{1+t^2}\)，\(dx=\dfrac{2dt}{1+t^2}\)。</li>
          <li>简单无理式：根据根号结构选代数换元、根式换元或三角代换。</li>
          <li>第 6 章总原则：先简单后复杂，算完求导检查。</li>
        </ul>
      </div>

      <div class="lesson-callout">
        <strong>个性化回看 · 用三句话分清方法</strong>
        <ul>
          <li>第一换元：“两样都有”——内层函数和内层导数同时出现。</li>
          <li>分部积分：“两族相撞”——乘积来自不同类型，如幂×指数、幂×三角。</li>
          <li>第二换元：“根号和、差碍事”——主动把 \(x\) 换成能消去平方结构的函数。</li>
        </ul>
      </div>

      <h3>1. 三个相似例子对照</h3>
      <ol>
        <li>\(\int 2xe^{x^2}dx\)：内层 \(x^2\) 的导数 \(2x\) 已出现，用第一换元。</li>
        <li>\(\int xe^xdx\)：幂函数与指数函数相乘，用分部积分。</li>
        <li>\(\int\sqrt{1-x^2}dx\)：平方差在根号内，用第二换元 \(x=\sin t\)。</li>
      </ol>

      <h3>2. 三角有理式与万能代换</h3>
      <p>形如 \(R(\sin x,\cos x)\) 的积分，先尽量用
        \(1-\cos^2x=\sin^2x\)、半角公式或凑微分化简。若没有简单结构，可用万能代换保底：</p>
      <p class="formula-line key">\[
        t=\tan\frac x2,\qquad
        \sin x=\frac{2t}{1+t^2},\qquad
        \cos x=\frac{1-t^2}{1+t^2},\qquad
        dx=\frac{2dt}{1+t^2}.
      \]</p>
      <div class="lesson-callout">
        <strong>简单例子：\(\int\dfrac{dx}{1+\cos x}\)</strong>
        <p>先不用万能代换。由 \(1+\cos x=2\cos^2(x/2)\)，</p>
        <p class="formula-line">\[
          \int\frac{dx}{1+\cos x}
          =\frac12\int\sec^2\frac x2\,dx
          =\tan\frac x2+C.
        \]</p>
        <p>这说明先用三角恒等式通常更省步骤。</p>
      </div>

      <h3>3. 简单无理式的处理入口</h3>
      <ul>
        <li>含 \(\sqrt{a^2-x^2}\)：常令 \(x=a\sin t\)。</li>
        <li>含 \(\sqrt{a^2+x^2}\)：常令 \(x=a\tan t\)。</li>
        <li>含 \(\sqrt{x^2-a^2}\)：常令 \(x=a\sec t\)。</li>
        <li>含同一个根式 \(\sqrt{ax+b}\)：常整体设为 \(t\)，反解 \(x\)。</li>
        <li>分母有根式且呈倒数结构：可尝试倒代换 \(x=1/t\)。</li>
      </ul>

      <h3>4. 常用积分表</h3>
      <div class="formula-grid">
        <span>\(\int\dfrac{dx}{x^2+a^2}=\dfrac1a\arctan\dfrac xa+C\)</span>
        <span>\(\int\dfrac{dx}{x^2-a^2}=\dfrac1{2a}\ln\left|\dfrac{x-a}{x+a}\right|+C\)</span>
        <span>\(\int\dfrac{dx}{\sqrt{a^2-x^2}}=\arcsin\dfrac xa+C\)</span>
        <span>\(\int\sqrt{a^2-x^2}\,dx=\dfrac12\left(x\sqrt{a^2-x^2}+a^2\arcsin\dfrac xa\right)+C\)</span>
        <span>\(\int\dfrac{dx}{a^2-x^2}=\dfrac1{2a}\ln\left|\dfrac{a+x}{a-x}\right|+C\)</span>
        <span>\(\int\sec x\,dx=\ln|\sec x+\tan x|+C\)</span>
      </div>
      <p>这些公式只要求在对应结构中会查、会用；真正要背熟的是基本积分表和换元公式。</p>

      <h3>5. 第 6 章积分方法树</h3>
      <ol>
        <li><strong>先看基本表：</strong>幂、指数、三角、反三角。</li>
        <li><strong>再拆：</strong>和差、常数因子。</li>
        <li><strong>复合结构：</strong>第一换元。</li>
        <li><strong>不同函数相乘：</strong>分部积分。</li>
        <li><strong>平方和、差、根式：</strong>第二换元。</li>
        <li><strong>多项式之比：</strong>假分式除法、部分分式。</li>
        <li><strong>三角有理式：</strong>恒等式优先，万能代换保底。</li>
      </ol>

      <h3>6. 今日作业</h3>
      <p><strong>完成 6.3 第 1、2 题指定小题，并回炉第 6 章错题。</strong></p>
      <p>每题先写“结构识别信号”和“为什么选这个方法”，再开始计算；完成后求导检查。</p>

      <h3>7. 易错点</h3>
      <ul class="error-list">
        <li>看到三角函数就立即万能代换，忽略更简单的恒等式。</li>
        <li>第一换元漏内层导数系数，第二换元漏写 \(dx\) 的变化。</li>
        <li>根式代换后没有按区间确定三角函数的符号。</li>
        <li>积分表公式只背形，不检查 \(a\)、系数和绝对值。</li>
        <li>算完不写 \(+C\)，也不求导检查。</li>
      </ul>

      <div class="lesson-callout supplement">
        <strong>课件补充与常用结论</strong>
        <ul>
          <li>万能代换是统一处理三角有理式的方法，但优先寻找降次数或凑微分。</li>
          <li>积分方法没有固定唯一顺序，目标始终是把未知积分化为基本表。</li>
          <li>复杂积分写完后，求导是最直接的正确性检查。</li>
        </ul>
      </div>

      <h3>现在开始：今日作业</h3>
      <p><strong>6.3 第 1、2 题指定小题与第 6 章错题。</strong>先独立判断方法，再看答案。</p>
    `,
    review: String.raw`
      <div class="lesson-lead compact">
        <p class="eyebrow">SLEEP REVIEW · M7</p>
        <h2>睡前只看：三类方法的识别信号</h2>
      </div>
      <ul>
        <li>第一换元：内层函数与内层导数同时出现。</li>
        <li>分部积分：不同类型函数相乘，拆成 \(u\) 与 \(dv\)。</li>
        <li>第二换元：平方和、平方差或根式，主动令 \(x=\varphi(t)\)。</li>
        <li>有理分式：假分式先除，真分式因式分解后拆开。</li>
        <li>三角有理式：恒等式优先，万能代换保底。</li>
      </ul>
      <p class="formula-line">\[
        t=\tan\frac x2,\quad
        dx=\frac{2dt}{1+t^2}.
      \]</p>

      <h3>闭卷自测</h3>
      <ol>
        <li>\(\int2xe^{x^2}dx\)、\(\int xe^xdx\)、\(\int\sqrt{1-x^2}dx\) 分别用什么？</li>
        <li>\(\int\dfrac{dx}{1+\cos x}\) 用什么更简单的恒等式？</li>
        <li>第 6 章所有积分最后共同检查是什么？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 第一换元、分部积分、第二换元；② \(1+\cos x=2\cos^2(x/2)\)；③ 求导是否还原被积函数，并检查 \(+C\) 与变量。</p>
      </details>

      <div class="lesson-callout">
        <strong>个性化抽测 · 把方法讲给别人听</strong>
        <ol>
          <li>第一换元、分部、第二换元分别用哪一句白话识别？</li>
          <li>Lagrange 余项中的 \(\xi\) 是谁保证存在的？</li>
          <li>常用积分表中的公式为什么可以立即用求导检验？</li>
        </ol>
        <details class="answer-details">
          <summary>做完再展开</summary>
          <p>① 两样都有、两族相撞、根式和差；② 是 Taylor 定理的 Lagrange 余项形式，\(n=0\) 时退化为中值定理；③ 每个积分公式都等价于“右端求导等于左端被积函数”。</p>
        </details>
      </div>
    `
  }
};

dailyContent["2026-12-17"] = {
  title: "6.2 收口与 6.3 入门",
  focus: [
    "用方法流程图收口 6.2 的换元与分部积分。",
    "掌握有理函数、真分式、假分式及部分分式拆分。",
    "完成假分式先除、真分式再拆、逐项积分的基本流程。"
  ],
  mustKnow: "有理函数是 P(x)/Q(x)。假分式先做多项式除法化成多项式加真分式；真分式按分母的线性因子、重因子和不可约二次因子拆成部分分式。",
  warning: "不能看到分式就盲目换元；先判断真分式还是假分式，再把分母因式分解完全，最后按对应模板设部分分式。",
  lecture: String.raw`
    <div class="lesson-lead">
      <p class="eyebrow">TODAY'S LESSON · M6</p>
      <h2>有理函数积分：先分类，再拆分，最后逐项积</h2>
      <p>今天先收口 6.2 的方法选择，再进入 6.3 有理函数的系统化拆分。</p>
    </div>

    <div class="lesson-callout">
      <strong>本周雪球复习</strong>
      <ul>
        <li>第一换元：找内层函数和内层导数，统一换掉 \(dx\)。</li>
        <li>分部积分：选 \(u,dv\)，使新的 \(\int v\,du\) 更简单。</li>
        <li>第二换元：遇到二次根式可考虑三角代换，最后换回 \(x\)。</li>
      </ul>
    </div>

    <div class="lesson-callout">
      <strong>本节定理与公式清单</strong>
      <ul>
        <li>有理函数：\(\displaystyle R(x)=\frac{P(x)}{Q(x)}\)。</li>
        <li>假分式先除：化成“多项式 + 真分式”。</li>
        <li>真分式按分母因式拆成部分分式。</li>
        <li>\(\displaystyle \int\frac{dx}{x-a}=\ln|x-a|+C\)。</li>
        <li>\(\displaystyle \int\frac{Ax+B}{x^2+px+q}\,dx\) 可拆成对数项与反正切项。</li>
      </ul>
    </div>

    <h3>1. 先判断：真分式还是假分式</h3>
    <p>比较分子、分母的次数：</p>
    <ul>
      <li>分子次数小于分母次数：真分式；</li>
      <li>分子次数大于或等于分母次数：假分式。</li>
    </ul>
    <p>假分式先用多项式除法化成多项式加真分式。例如</p>
    <p>\[
      \frac{x^3}{x+1}
      =x^2-x+1-\frac1{x+1}.
    \]</p>
    <p>多项式部分直接积分，后面的 \(\frac1{x+1}\) 才是真分式。</p>

    <h3>2. 把分母因式分解完全</h3>
    <p>在实数范围内，分母最终分解成三类因子的乘积：</p>
    <ol>
      <li>一次因子 \((x-a)\)；</li>
      <li>重复因子 \((x-a)^k\)；</li>
      <li>不可约二次因子 \((x^2+px+q)\)，即 \(p^2-4q\lt0\)。</li>
    </ol>
    <p>例如 \(x^3-1=(x-1)(x^2+x+1)\)，其中 \(x^2+x+1\) 在实数范围内不能再分解。</p>

    <h3>3. 部分分式的模板</h3>
    <ul>
      <li>一次因子 \(x-a\)：写成 \(\dfrac{A}{x-a}\)；</li>
      <li>重复因子 \((x-a)^k\)：写成
        \(\dfrac{A_1}{x-a}+\cdots+\dfrac{A_k}{(x-a)^k}\)；</li>
      <li>不可约二次因子 \(x^2+px+q\)：写成
        \(\dfrac{Ax+B}{x^2+px+q}\)。</li>
    </ul>
    <p>然后把各分式通分，比较分子恒等式中的系数，或代入特殊值求出常数。</p>

    <div class="lesson-callout">
      <strong>例：部分分式拆分</strong>
      <p>\[
        \frac1{(1+2x)(1+x^2)}
        =\frac{A}{1+2x}+\frac{Bx+C}{1+x^2}.
      \]</p>
      <p>通分比较分子：</p>
      <p>\[
        1=A(1+x^2)+(Bx+C)(1+2x).
      \]</p>
      <p>比较常数、一次、二次项得</p>
      <p>\[
        A=\frac45,\qquad B=-\frac25,\qquad C=\frac15.
      \]</p>
      <p>因此原积分可拆成三类基本项，分别得到对数、对数和反正切。</p>
    </div>

    <h3>4. 拆完以后怎样逐项积分</h3>
    <p>最简单的两块是：</p>
    <p>\[
      \int\frac{A}{x-a}\,dx=A\ln|x-a|+C;
    \]</p>
    <p>\[
      \int\frac{A}{(x-a)^k}\,dx
      =\frac{A}{1-k}\frac1{(x-a)^{k-1}}+C
      \qquad(k\ne1).
    \]</p>
    <p>对于二次因子：</p>
    <p>\[
      \int\frac{Ax+B}{x^2+px+q}\,dx,
    \]</p>
    <p>先看分子能否凑成分母导数 \(2x+p\)，剩下常数项后，配方成平方和，再用 \(\arctan\) 公式。</p>

    <h3>5. 有理函数积分的四步流程</h3>
    <ol>
      <li>假分式先做多项式除法；</li>
      <li>分母分解成一次因子、重因子、不可约二次因子；</li>
      <li>按模板写部分分式，通分比较系数；</li>
      <li>逐项积分，最后求导检查并写 \(+C\)。</li>
    </ol>

    <h3>6. 今天也要收口 6.2</h3>
    <p>遇到积分先看结构：</p>
    <ul>
      <li>有内层函数 × 内层导数：优先第一换元；</li>
      <li>幂函数乘指数、三角、对数、反三角：考虑分部积分；</li>
      <li>有二次根式或平方和、平方差：考虑第二换元；</li>
      <li>是有理分式：走今天的部分分式流程。</li>
    </ul>

    <div class="lesson-callout">
      <strong>易错点</strong>
      <ul>
        <li>假分式不先除，直接开始拆。</li>
        <li>分母没有分解完全。</li>
        <li>二次因子写成两个常数分子，模板不对。</li>
        <li>通分后漏乘某一项，导致系数求错。</li>
        <li>最后忘记 \(+C\) 或不求导检查。</li>
      </ul>
    </div>

    <div class="lesson-callout supplement">
      <strong>课件补充与常用结论</strong>
      <ul>
        <li>有理函数积分是“机械流程”：分类、分解、拆分、逐项积。</li>
        <li>分子次数不小于分母次数时，第一步一定是除法。</li>
        <li>同一个真分式的部分分式形式由分母因式类型唯一决定，但系数需要计算。</li>
      </ul>
    </div>

    <h3>现在开始：今日作业</h3>
    <p><strong>先完成 6.2 剩余必做题；再完成 6.3 第 1 题中的基础小题。</strong></p>
    <p>每题先写“假分式除法 / 分母因式分解 / 部分分式模板”，再求系数并逐项积分。</p>
  `,
  review: String.raw`
    <div class="lesson-lead compact">
      <p class="eyebrow">SLEEP REVIEW · M6</p>
      <h2>有理函数先拆开，再积分</h2>
    </div>
    <p>今天的主线：有理函数积分有固定流程，关键是先判断真、假分式，再完全分解分母。</p>
    <p class="formula-line">\[
      \frac{x^3}{x+1}
      =x^2-x+1-\frac1{x+1}.
    \]</p>

    <h3>白话复述</h3>
    <ol>
      <li>假分式先用多项式除法，化成多项式加真分式。</li>
      <li>分母按一次、重一次、不可约二次因子拆分。</li>
      <li>通过通分比较系数求每个部分分式的常数。</li>
      <li>最后逐项用基本积分或 \(\arctan\) 求积分。</li>
    </ol>

    <h3>闭卷自测</h3>
    <ol>
      <li>\(\displaystyle\frac{x^3}{x+1}\) 应先做什么？</li>
      <li>\(\displaystyle\frac{P(x)}{(x-1)^2(x^2+1)}\) 的部分分式应怎样设？</li>
      <li>\(\displaystyle\int\frac{dx}{x-a}\) 等于什么？</li>
      <li>最后怎样检查积分结果？</li>
    </ol>
    <details class="answer-details">
      <summary>做完再展开</summary>
      <p>① 先多项式除法；② 设为 \(\dfrac{A}{x-1}+\dfrac{B}{(x-1)^2}+\dfrac{Cx+D}{x^2+1}\)；③ \(\ln|x-a|+C\)；④ 对结果求导，检查是否还原被积函数。</p>
    </details>

    <div class="lesson-callout">
      <strong>个性化抽测</strong>
      <ol>
        <li>分子次数等于分母次数时一定是真分式吗？</li>
        <li>不可约二次因子的分子应设为常数还是一个一次式？</li>
        <li>6.2 的三种方法怎样快速区分？</li>
      </ol>
      <details class="answer-details">
        <summary>做完再展开</summary>
        <p>① 不是，次数相等叫假分式；② 设成 \(Ax+B\)；③ 看内层导数用第一换元，乘积用分部，二次根式用第二换元。</p>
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

  target.title = "三天合并日 · 微分与 Taylor";
  target.focus = [
    "先补齐微分运算、一阶形式不变、高阶微分和线性近似。",
    "再建立 Taylor 多项式与 Peano 余项的完整逻辑。",
    "最后完成 5.1、5.2 指定作业并做闭卷检查。"
  ];
  target.mustKnow = "主公式：$dy=f'(x_0)\\,dx$；Taylor 多项式系数 $a_k=\\dfrac{f^{(k)}(x_0)}{k!}$；Peano 余项为 $o\\bigl((x-x_0)^n\\bigr)$。";
  target.warning = "今天内容多，必须按四段执行：微分 → Taylor 构造 → 八个展开 → 作业。不能只看讲义跳过动手计算。";
  target.lecture = String.raw`
    <div class="lesson-lead">
      <p class="eyebrow">CATCH-UP DAY · 12 月 13 日</p>
      <h2>三天合并：从微分一路走到 Taylor 展开</h2>
      <p>今天把 12/11、12/12、12/13 的数分内容合并为一条完整主线。前两天的 App 任务已按补登处理标记完成，今天的知识仍需实际学习和做题。</p>
    </div>

    <div class="lesson-priority">
      <h3>今天只按四段推进</h3>
      <ol>
        <li><strong>第一段：</strong>微分概念、公式、一阶形式不变、高阶微分和线性近似。</li>
        <li><strong>第二段：</strong>从切线升级到 Taylor 多项式，理解系数为什么除以 \(k!\)。</li>
        <li><strong>第三段：</strong>Peano 余项、八个 Maclaurin 展开、间接展开和 Taylor 求极限。</li>
        <li><strong>第四段：</strong>完成 5.1、5.2 指定作业，最后做闭卷检查。</li>
      </ol>
    </div>

    <div class="lesson-callout">
      <strong>本节定理与结论清单</strong>
      <ul>
        <li>微分定义：\(\Delta y=A\Delta x+o(\Delta x)\)。</li>
        <li>微分公式：\(dy=f'(x_0)dx\)，其中 \(dx=\Delta x\)。</li>
        <li>一阶微分形式不变；高阶微分一般不具有形式不变性。</li>
        <li>Taylor 多项式：\(T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k\)。</li>
        <li>Peano 余项：\(f(x)=T_n(x)+o((x-x_0)^n)\)。</li>
      </ul>
    </div>

    <section>
      <h2>第一部分 · 12/11 微分运算与线性近似</h2>
      ${archiveFirstLecture}
    </section>

    <section>
      <h2>第二部分 · 12/12 Taylor 公式直觉</h2>
      ${archiveSecondLecture}
    </section>

    <section>
      <h2>第三部分 · Taylor 多项式、Peano 余项与常用展开</h2>
      ${originalToday.lecture}
    </section>

    <div class="lesson-callout supplement">
      <strong>课件补充与常用二级结论</strong>
      <ul>
        <li>一元函数可微与可导等价。</li>
        <li>一阶形式不变，但高阶微分遇到复合变量时会产生额外项。</li>
        <li>切线估计偏差方向由二阶导数符号决定。</li>
        <li>Taylor 多项式在给定展开点和阶数下唯一。</li>
        <li>求 Taylor 极限时，分子分母要展开到第一个不消去的非零项。</li>
      </ul>
    </div>

    <div class="lesson-callout">
      <strong>今日易错点汇总</strong>
      <ul>
        <li>\(dy=f'(x_0)dx\) 漏写 \(dx\)。</li>
        <li>把 \(\Delta y\) 当成 \(dy\)。</li>
        <li>把高阶微分继续套用一阶形式不变。</li>
        <li>线性近似中把负步长方向写反。</li>
        <li>Taylor 系数忘除 \(k!\)。</li>
        <li>Peano 余项的阶数写错。</li>
        <li>展开时只展开分子，没比较分母的最低阶。</li>
      </ul>
    </div>

    <h3>现在开始：今日作业</h3>
    <p><strong>先独立写，再看讲义中的答案细节。</strong></p>
    <ol>
      <li>5.1 第 3(2)、4(1)、4(2)。</li>
      <li>5.2 第 2(1,3—7)、4(2,5,6)、5(1)、6(5,6)。</li>
    </ol>
    <p>每题提交时只写：①方法入口；②关键中间式；③最不确定的一步。</p>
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
        <li>写出微分的定义、公式，并说明 \(\Delta y-dy\) 为什么是 \(o(\Delta x)\)。</li>
        <li>写出 Taylor 多项式并解释系数为什么除以 \(k!\)。</li>
        <li>默写 \(e^x,\sin x,\cos x,\ln(1+x)\) 的前三项展开。</li>
        <li>用一句话说明 Peano 余项适合什么题型。</li>
      </ol>
    </div>
  `;
})();
