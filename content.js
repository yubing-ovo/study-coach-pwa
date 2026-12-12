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
          <li>一元函数可微 ⇔ 可导。</li>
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
    mustKnow: "核心公式：$dy=f'(x_0)dx$；线性近似：$f(x_0+Δx)≈f(x_0)+f'(x_0)Δx$。",
    warning: "最容易错的是漏乘 $dx$、把 $Δx$ 的正负写反，以及把一阶形式不变性错误套到高阶。",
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
      <p>提交检查时只写三行：①我选的 $x_0$ 和 $Δx$；②我求得的导数；③我不确定的一步。</p>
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
  }
};
