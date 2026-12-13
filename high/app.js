const STORAGE_KEY = "my-higher-algebra-coach.v1";
const APP_NAME = "我的高代教练";
const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const VALID_VIEW_IDS = new Set(["todayView", "lessonView", "progressView", "reinforcementView", "planView", "reviewView"]);
const HASH_VIEW_MAP = {
  today: "todayView",
  lesson: "lessonView",
  progress: "progressView",
  reinforcement: "reinforcementView",
  plan: "planView",
  settings: "reviewView"
};
const VIEW_HASH_MAP = Object.fromEntries(Object.entries(HASH_VIEW_MAP).map(([hash, view]) => [view, hash]));
const VIEW_TITLES = {
  todayView: "今日",
  lessonView: "讲义",
  progressView: "进度",
  reinforcementView: "巩固",
  planView: "日程",
  reviewView: "设置与数据"
};
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const defaultState = {
  schemaVersion: 3,
  completed: {},
  reinforced: {},
  activeDate: null,
  reviews: {},
  ui: {
    activeView: "todayView",
    scrollByView: {},
    lessonMode: "lecture",
    reinforcementMode: "items",
    selectedMindMapId: null,
    selectedMindStage: 0,
    selectedTheoremChapterId: null
  },
  settings: {
    studyTime: "19:30",
    reviewTime: "22:15",
    notifications: false
  },
  migrations: {
    catchUp20261213: false
  },
  lastNotified: {}
};

let state = loadState();
let activeDate = getTodayDate() || state.activeDate || studyPlan[0].date;
let selectedRating = 0;
let lessonMode = state.ui?.lessonMode || "lecture";
let reinforcementMode = state.ui?.reinforcementMode || "items";
let selectedMindMapId = state.ui?.selectedMindMapId || mindMapData[0]?.id || "";
let selectedMindStage = Number(state.ui?.selectedMindStage) || 0;
let selectedTheoremChapterId = state.ui?.selectedTheoremChapterId || theoremLibrary[0]?.id || "";
let currentViewId = "todayView";
let installPrompt = null;
let toastTimer = null;
let uiSaveTimer = null;
let taskCelebrationTimer = null;
let recentlyCompletedTask = null;
let activeUiTransition = null;
let storageWarningShown = false;

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function cloneDefaultState() {
  return typeof structuredClone === "function"
    ? structuredClone(defaultState)
    : JSON.parse(JSON.stringify(defaultState));
}

function warnStorageOnce() {
  if (storageWarningShown) return;
  storageWarningShown = true;
  setTimeout(() => showToast("本机存储不可用，请尽快导出学习记录备份"), 0);
}

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    warnStorageOnce();
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    warnStorageOnce();
    return false;
  }
}

function validPlanDate(value) {
  return typeof value === "string"
    && DATE_PATTERN.test(value)
    && studyPlan.some((day) => day.date === value);
}

function normalizeTrueMap(value, allowedIds = null) {
  const result = {};
  if (!isPlainObject(value)) return result;
  Object.entries(value).forEach(([key, enabled]) => {
    const id = String(key);
    if (enabled === true && id.length <= 80 && (!allowedIds || allowedIds.has(id))) result[id] = true;
  });
  return result;
}

function normalizeCompleted(value) {
  const result = {};
  if (!isPlainObject(value)) return result;
  studyPlan.forEach((day) => {
    const taskIds = new Set(day.tasks.map((task) => String(task.id)));
    const tasks = normalizeTrueMap(value[day.date], taskIds);
    if (Object.keys(tasks).length) result[day.date] = tasks;
  });
  return result;
}

function normalizeReviews(value) {
  const result = {};
  if (!isPlainObject(value)) return result;
  studyPlan.forEach((day) => {
    const review = value[day.date];
    if (!isPlainObject(review)) return;
    const text = (field) => String(review[field] || "").slice(0, 4000);
    const rating = Number(review.rating);
    result[day.date] = {
      clear: text("clear"),
      fuzzy: text("fuzzy"),
      next: text("next"),
      rating: Number.isFinite(rating) ? Math.min(5, Math.max(0, Math.round(rating))) : 0,
      savedAt: typeof review.savedAt === "string" && !Number.isNaN(Date.parse(review.savedAt))
        ? review.savedAt
        : null
    };
  });
  return result;
}

function normalizeUi(value) {
  const source = isPlainObject(value) ? value : {};
  const scrollByView = {};
  if (isPlainObject(source.scrollByView)) {
    Object.entries(source.scrollByView).forEach(([viewId, top]) => {
      const number = Number(top);
      if (VALID_VIEW_IDS.has(viewId) && Number.isFinite(number)) {
        scrollByView[viewId] = Math.min(100000, Math.max(0, Math.round(number)));
      }
    });
  }
  return {
    activeView: VALID_VIEW_IDS.has(source.activeView) ? source.activeView : "todayView",
    scrollByView,
    lessonMode: source.lessonMode === "review" ? "review" : "lecture",
    reinforcementMode: ["maps", "theorems"].includes(source.reinforcementMode) ? source.reinforcementMode : "items",
    selectedMindMapId: mindMapData.some((map) => map.id === source.selectedMindMapId)
      ? source.selectedMindMapId
      : null,
    selectedMindStage: Math.min(20, Math.max(0, Math.round(Number(source.selectedMindStage) || 0))),
    selectedTheoremChapterId: theoremLibrary.some((chapter) => chapter.id === source.selectedTheoremChapterId)
      ? source.selectedTheoremChapterId
      : null
  };
}

function normalizeSettings(value) {
  const source = isPlainObject(value) ? value : {};
  return {
    studyTime: TIME_PATTERN.test(source.studyTime) ? source.studyTime : defaultState.settings.studyTime,
    reviewTime: TIME_PATTERN.test(source.reviewTime) ? source.reviewTime : defaultState.settings.reviewTime,
    notifications: source.notifications === true
  };
}

function normalizeLastNotified(value) {
  const result = {};
  if (!isPlainObject(value)) return result;
  const validDates = new Set(studyPlan.map((day) => day.date));
  Object.entries(value).forEach(([key, time]) => {
    const [kind, date] = key.split(":");
    if (["study", "review"].includes(kind) && validDates.has(date) && TIME_PATTERN.test(time)) {
      result[key] = time;
    }
  });
  return result;
}

function normalizeState(value) {
  const source = isPlainObject(value) ? value : {};
  const reinforcedIds = new Set(reinforcementItems.map((item) => String(item.id)));
  return {
    schemaVersion: 3,
    completed: normalizeCompleted(source.completed),
    reinforced: normalizeTrueMap(source.reinforced, reinforcedIds),
    activeDate: validPlanDate(source.activeDate) ? source.activeDate : null,
    reviews: normalizeReviews(source.reviews),
    ui: normalizeUi(source.ui),
    settings: normalizeSettings(source.settings),
    migrations: {
      catchUp20261213: source.migrations?.catchUp20261213 === true
    },
    lastNotified: normalizeLastNotified(source.lastNotified)
  };
}

function loadState() {
  try {
    const saved = JSON.parse(safeStorageGet(STORAGE_KEY) || "null");
    return normalizeState(saved);
  } catch {
    return cloneDefaultState();
  }
}

function saveState() {
  state.activeDate = activeDate;
  return safeStorageSet(STORAGE_KEY, JSON.stringify(state));
}

function applyCatchUpCompletionMigration() {
  if (state.migrations?.catchUp20261213) return;
  ["2026-12-11", "2026-12-12"].forEach((date) => {
    const day = studyPlan.find((item) => item.date === date);
    if (!day) return;
    state.completed[date] = Object.fromEntries(day.tasks.map((task) => [String(task.id), true]));
  });
  state.migrations = { ...(state.migrations || {}), catchUp20261213: true };
  saveState();
}

function saveUiState(patch = {}, force = false) {
  state.ui = { ...defaultState.ui, ...(state.ui || {}), ...patch };
  state.ui.scrollByView = { ...(state.ui.scrollByView || {}) };
  const top = Math.round(window.scrollY);
  const previousTop = Number(state.ui.scrollByView[currentViewId]);
  if (!force && !Object.keys(patch).length && Number.isFinite(previousTop) && Math.abs(previousTop - top) < 4) return;
  state.ui.scrollByView[currentViewId] = top;
  saveState();
}

function scheduleUiStateSave() {
  clearTimeout(uiSaveTimer);
  uiSaveTimer = setTimeout(() => saveUiState(), 420);
}

function runSoftTransition(update) {
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion) {
    update();
    return;
  }
  try {
    activeUiTransition?.skipTransition?.();
  } catch {}
  const transition = document.startViewTransition(() => update());
  activeUiTransition = transition;
  transition.finished.catch(() => {}).finally(() => {
    if (activeUiTransition === transition) activeUiTransition = null;
  });
}

function restoreViewScroll(viewId, immediate = false) {
  const top = Number(state.ui?.scrollByView?.[viewId]) || 0;
  if (immediate) {
    window.scrollTo({ top, behavior: "auto" });
    return;
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => window.scrollTo({ top, behavior: "auto" }));
  });
}

function enableKeyboardTabs(tabList) {
  if (!tabList) return;
  tabList.addEventListener("keydown", (event) => {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const current = event.target.closest('[role="tab"]');
    if (!current || !tabs.length) return;
    const index = tabs.indexOf(current);
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  });
}

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const value = `${year}-${month}-${day}`;
  return studyPlan.some((item) => item.date === value) ? value : null;
}

function getDay(date = activeDate) {
  return studyPlan.find((item) => item.date === date) || studyPlan[0];
}

function formatDate(dateString, includeYear = false) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    year: includeYear ? "numeric" : undefined,
    month: "long",
    day: "numeric"
  }).format(date);
}

function getWeekday(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(date);
}

function completedForDay(day) {
  const values = state.completed[day.date] || {};
  return day.tasks.filter((task) => Boolean(values[task.id])).length;
}

function dayPercent(day) {
  if (!day.tasks.length) return 0;
  return Math.round((completedForDay(day) / day.tasks.length) * 100);
}

function allDayTasks() {
  return studyPlan.flatMap((day) => day.tasks);
}

function completedTotal() {
  return studyPlan.reduce((sum, day) => sum + completedForDay(day), 0);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function syncNetworkStatus(showRestoredToast = false) {
  const banner = $("#networkStatus");
  if (!banner) return;
  const offline = location.protocol !== "file:" && navigator.onLine === false;
  banner.hidden = !offline;
  if (!offline && showRestoredToast) showToast("网络已恢复，内容会自动更新");
}

function isStandaloneMode() {
  return window.matchMedia?.("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
}

function syncInstallEntry() {
  const button = $("#installButton");
  if (!button) return;
  button.classList.toggle("hidden", isStandaloneMode());
}

function closeInstallGuide(guide = $("#installGuide")) {
  if (!guide) return;
  guide.classList.remove("open");
  const returnFocus = guide._returnFocus;
  setTimeout(() => guide.remove(), 180);
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
}

function showInstallGuide() {
  let guide = $("#installGuide");
  if (!guide) {
    guide = document.createElement("div");
    guide.id = "installGuide";
    guide.className = "install-guide";
    guide.setAttribute("role", "dialog");
    guide.setAttribute("aria-modal", "true");
    guide.setAttribute("aria-labelledby", "installGuideTitle");
    guide._returnFocus = document.activeElement;
    guide.innerHTML = `
      <div class="install-guide-backdrop" data-install-close></div>
      <section class="install-guide-card" role="document">
        <p class="eyebrow">APP MODE</p>
        <h2 id="installGuideTitle">安装到桌面，像 App 一样使用</h2>
        <ol>
          <li>在浏览器右上角打开菜单：Chrome 点 <strong>⋮</strong>，其他浏览器可能点“分享”。</li>
          <li>选择“安装应用”或“添加到主屏幕”。</li>
          <li>以后从桌面图标进入，就不会再显示网址栏，也减少浏览器的文字搜索功能。</li>
        </ol>
        <button class="primary-button wide-button" data-install-close type="button">知道了</button>
      </section>
    `;
    document.body.appendChild(guide);
    guide.addEventListener("click", (event) => {
      if (event.target.closest("[data-install-close]")) closeInstallGuide(guide);
    });
    guide.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeInstallGuide(guide);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(guide.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"))
        .filter((element) => !element.disabled);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }
  requestAnimationFrame(() => {
    guide.classList.add("open");
    guide.querySelector("[data-install-close]")?.focus();
  });
}

function renderMath(container = document.body) {
  if (typeof window.renderMathInElement !== "function" || !container) return;
  window.renderMathInElement(container, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false,
    strict: "ignore",
    ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
  });
}

function setActiveDate(date) {
  if (!validPlanDate(date)) return false;
  activeDate = date;
  state.activeDate = date;
  saveState();
  renderToday();
  renderLesson();
  renderProgress();
  renderPlanList();
  renderReview();
  return true;
}

function shiftDay(delta) {
  const currentIndex = studyPlan.findIndex((day) => day.date === activeDate);
  const nextIndex = Math.min(studyPlan.length - 1, Math.max(0, currentIndex + delta));
  runSoftTransition(() => setActiveDate(studyPlan[nextIndex].date));
}

function renderToday() {
  const day = getDay();
  const content = dailyContent[activeDate] || {};
  const percent = dayPercent(day);
  const done = completedForDay(day);
  $("#dateLabel").textContent = formatDate(day.date, true);
  $("#weekdayLabel").textContent = getWeekday(day.date);
  $("#dayIdChip").textContent = day.id;
  $("#loadChip").textContent = `${day.load}负荷`;
  $("#minutesChip").textContent = `${day.minutes} 分钟`;
  $("#chapterName").textContent = day.chapterName;
  $("#dayTitle").textContent = day.title;
  $("#dayGoal").textContent = day.goal;
  $("#dayPercent").textContent = `${percent}%`;
  $("#dayRing").style.setProperty("--progress", `${percent}%`);
  $("#dayRing").setAttribute("aria-valuenow", String(percent));
  $("#dayRing").classList.toggle("complete", percent === 100);
  document.querySelector(".hero-card")?.classList.toggle("complete", percent === 100);
  $("#heroStatus").textContent = percent === 100
    ? "今日路径全部完成，这一关已经拿下"
    : done
      ? `已完成 ${done}/${day.tasks.length} 步，继续保持`
      : "从今天的第一个小步骤开始";
  $("#taskCount").textContent = `${done}/${day.tasks.length}`;
  $("#homeworkText").textContent = day.homework;
  const focusPoints = content.focus || day.tasks
    .filter((task) => task.type !== "复习")
    .slice(0, 3)
    .map((task) => task.label);
  $("#todayFocus").innerHTML = focusPoints.map((text, index) => `
    <div class="focus-item">
      <span>${index + 1}</span>
      <p>${text}</p>
    </div>
  `).join("");
  $("#todayMustKnow").innerHTML = content.mustKnow || day.goal;
  $("#todayWarning").innerHTML = content.warning || "先分清定义、条件和公式，再开始计算。";

  const taskList = $("#taskList");
  taskList.innerHTML = "";
  day.tasks.forEach((task) => {
    const complete = Boolean((state.completed[day.date] || {})[task.id]);
    const justCompleted = recentlyCompletedTask === `${day.date}:${task.id}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `task-item${complete ? " completed" : ""}${justCompleted ? " just-completed" : ""}`;
    button.dataset.taskId = task.id;
    button.setAttribute("aria-pressed", String(complete));
    button.innerHTML = `
      <span class="task-check" aria-hidden="true"><span>${complete ? "✓" : ""}</span></span>
      <span class="task-copy">
        <strong>${task.type} · ${escapeHtml(task.label)}</strong>
        <small>${complete ? "这一步已拿下，继续下一项" : "完成这一小步再继续"}</small>
      </span>
      <span class="task-minutes">${task.minutes} 分钟</span>
    `;
    button.addEventListener("click", () => toggleTask(day.date, task.id));
    taskList.appendChild(button);
  });

  $("#prevDay").disabled = studyPlan[0].date === activeDate;
  $("#nextDay").disabled = studyPlan[studyPlan.length - 1].date === activeDate;
  renderMath($("#todayView"));
  renderNextTask();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toggleTask(date, taskId) {
  state.completed[date] ||= {};
  const completed = !state.completed[date][taskId];
  state.completed[date][taskId] = completed;
  recentlyCompletedTask = completed ? `${date}:${taskId}` : null;
  saveState();
  renderToday();
  renderProgress();
  renderPlanList();

  const day = getDay(date);
  const done = completedForDay(day);
  const ring = $("#dayRing");
  ring.classList.remove("celebrate");
  if (completed) {
    void ring.offsetWidth;
    ring.classList.add("celebrate");
    showToast(done === day.tasks.length ? "今日学习路径全部完成，这一关拿下了" : `完成一步 · 今日 ${done}/${day.tasks.length}`);
  }

  clearTimeout(taskCelebrationTimer);
  taskCelebrationTimer = setTimeout(() => {
    recentlyCompletedTask = null;
    document.querySelector(".task-item.just-completed")?.classList.remove("just-completed");
  }, 900);
}

function renderProgress() {
  const totalTasks = allDayTasks().length;
  const done = completedTotal();
  const percent = totalTasks ? Math.round((done / totalTasks) * 100) : 0;
  $("#completedTasks").textContent = done;
  $("#totalTaskCount").textContent = totalTasks;
  $("#checkedDays").textContent = studyPlan.filter((day) => dayPercent(day) === 100).length;
  $("#overallPercent").textContent = `${percent}%`;
  $("#overallBar").style.width = `${percent}%`;
  $("#streakText").textContent = `${calculateStreak()} 天连续`;

  const chapterTotals = { hs6: [0,0], hs7: [0,0], review: [0,0] };
  studyPlan.forEach((day) => {
    chapterTotals[day.chapter][0] += completedForDay(day);
    chapterTotals[day.chapter][1] += day.tasks.length;
  });
  $("#chapterProgress").innerHTML = Object.entries(chapterMeta).map(([key, meta]) => {
    const [chapterDone, chapterAll] = chapterTotals[key];
    const chapterPercent = chapterAll ? Math.round((chapterDone / chapterAll) * 100) : 0;
    return `
      <div class="chapter-row">
        <div class="chapter-row-head">
          <strong>${meta.name}</strong>
          <span>${chapterPercent}% · ${chapterDone}/${chapterAll}</span>
        </div>
        <div class="mini-track"><span style="width:${chapterPercent}%"></span></div>
      </div>
    `;
  }).join("");

  const activeIndex = studyPlan.findIndex((day) => day.date === activeDate);
  const week = studyPlan.slice(Math.max(0, activeIndex - 6), activeIndex + 1);
  $("#weekBars").innerHTML = week.map((day) => {
    const itemPercent = dayPercent(day);
    return `
      <div class="week-day">
        <div class="week-column" style="height:${Math.max(7, itemPercent * 0.82)}px"></div>
        <small>${formatDate(day.date).replace("月","/").replace("日","")}</small>
      </div>
    `;
  }).join("");
  renderNextTask();
}

function renderLesson() {
  const day = getDay();
  const content = dailyContent[activeDate];
  $("#lessonDateLabel").textContent = formatDate(activeDate, true);
  $("#lessonTitleLabel").textContent = day.title;
  $("#lessonPrevDay").disabled = studyPlan[0].date === activeDate;
  $("#lessonNextDay").disabled = studyPlan[studyPlan.length - 1].date === activeDate;
  $$(".lesson-tab").forEach((tab) => {
    const active = tab.dataset.lessonMode === lessonMode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  $("#lessonContent").setAttribute(
    "aria-labelledby",
    lessonMode === "review" ? "lessonTabReview" : "lessonTabLecture"
  );
  if (!content) {
    $("#lessonContent").innerHTML = `
      <div class="lesson-empty">
        <strong>这一天的课程包还没有发布</strong>
        <p>计划、打卡和复盘仍然可以使用；完整讲义发布后会出现在这里。</p>
      </div>
    `;
    renderMath($("#lessonContent"));
    return;
  }
  $("#lessonContent").innerHTML = content[lessonMode] || content.lecture || "";
  renderMath($("#lessonContent"));
}

function calculateStreak() {
  const activeIndex = studyPlan.findIndex((day) => day.date === activeDate);
  let streak = 0;
  for (let index = activeIndex; index >= 0; index--) {
    if (dayPercent(studyPlan[index]) === 100) streak++;
    else if (index !== activeIndex) break;
  }
  return streak;
}

function renderNextTask() {
  const day = getDay();
  const progress = state.completed[day.date] || {};
  const nextTask = day.tasks.find((task) => !progress[task.id]);
  $("#nextTaskText").textContent = nextTask
    ? `${nextTask.type}：${nextTask.label}（${nextTask.minutes} 分钟）`
    : "所有今日任务已完成，去做睡前复盘。";
}

function renderReinforcementItems() {
  const container = $("#reinforcementList");
  if (!container) return;
  container.innerHTML = reinforcementItems.map((item) => {
    const mastered = Boolean((state.reinforced || {})[item.id]);
    return `
      <article class="reinforce-card${mastered ? " mastered" : ""}">
        <div class="reinforce-top">
          <strong>${escapeHtml(item.title)}</strong>
          <span class="priority">${mastered ? "已掌握" : item.priority + "优先"}</span>
        </div>
        <p><strong>卡点：</strong>${item.question}</p>
        <p><strong>要记住：</strong>${item.knowledge}</p>
        <p class="reinforce-meta">${escapeHtml(item.source)} · ${escapeHtml(item.check)}</p>
        <button class="secondary-button" type="button" data-reinforce-id="${item.id}">
          ${mastered ? "重新标记为待巩固" : "标记为已掌握"}
        </button>
      </article>
    `;
  }).join("");
  renderMath(container);
}

function renderMindMap() {
  const tabs = $("#mindMapTabs");
  const content = $("#mindMapContent");
  if (!tabs || !content) return;
  if (!mindMapData.some((map) => map.id === selectedMindMapId)) {
    selectedMindMapId = mindMapData[0]?.id || "";
  }
  tabs.innerHTML = mindMapData.map((map) => `
    <button id="mapTab-${map.id}" class="mindmap-tab${map.id === selectedMindMapId ? " active" : ""}"
      data-map-id="${map.id}" type="button" role="tab"
      aria-selected="${map.id === selectedMindMapId}"
      aria-controls="mindMapContent"
      tabindex="${map.id === selectedMindMapId ? 0 : -1}">
      ${escapeHtml(map.label)}
    </button>
  `).join("");
  const map = mindMapData.find((item) => item.id === selectedMindMapId);
  if (!map) {
    content.innerHTML = `<div class="lesson-empty">思维框架还没有发布。</div>`;
    return;
  }
  content.setAttribute("aria-labelledby", `mapTab-${selectedMindMapId}`);
  const stages = map.stages || [];
  if (!stages.some((_, index) => index === selectedMindStage)) selectedMindStage = 0;
  const selectedStage = stages[selectedMindStage];
  const renderLeaf = (section, position) => `
    <details class="knowledge-leaf" ${position === 0 ? "open" : ""}>
      <summary>
        <span class="leaf-code">${escapeHtml(section.code)}</span>
        <span class="leaf-heading">
          <strong>${escapeHtml(section.title)}</strong>
          <small>${escapeHtml(section.page)}</small>
        </span>
        <span class="leaf-toggle">＋</span>
      </summary>
      <div class="leaf-body">
        <ul>${section.nodes.map((node) => `<li>${escapeHtml(node)}</li>`).join("")}</ul>
        <div class="exam-anchor"><strong>考试落点：</strong>${escapeHtml(section.exam)}</div>
      </div>
    </details>
  `;
  const branchSections = selectedStage
    ? selectedStage.sections
        .map((code) => map.sections.find((section) => section.code === code))
        .filter(Boolean)
    : [];
  const rowCount = Math.max(1, Math.ceil(stages.length / 2));
  const connectors = stages.map((_, index) => {
    const row = Math.floor(index / 2);
    const x = index % 2 === 0 ? 23 : 77;
    const y = ((row + 0.45) / rowCount) * 100;
    return `<path d="M50 0 C50 ${y * 0.3}, ${x} ${y * 0.62}, ${x} ${y}" />
      <circle cx="${x}" cy="${y}" r="1.15" />`;
  }).join("");
  content.innerHTML = `
    <header class="mindmap-head">
      <p class="eyebrow">CHAPTER MIND MAP</p>
      <h2>${escapeHtml(map.title)}</h2>
      <p>${escapeHtml(map.subtitle)}</p>
      <div class="mindmap-flow">
        ${map.system.map((step, index) => `${index ? "<i>→</i>" : ""}<span>${escapeHtml(step)}</span>`).join("")}
      </div>
    </header>
    <div class="radial-orbit">
      <div class="orbit-aura" aria-hidden="true"></div>
      <div class="mindmap-core">
        <span class="core-kicker">本章只抓这一条主线</span>
        <strong>${escapeHtml(map.core)}</strong>
        <small>点开任一分支，再看这一站的概念、公式与题型</small>
      </div>
      <div class="orbit-petals" style="--orbit-rows:${rowCount}">
        <svg class="petal-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${connectors}
        </svg>
        ${stages.map((stage, index) => `
          <button class="orbit-petal${index === selectedMindStage ? " active" : ""}"
            data-stage-index="${index}" type="button" aria-pressed="${index === selectedMindStage}">
            <span class="petal-meta">
              <span class="petal-index">0${index + 1}</span>
              <span class="petal-kicker">${escapeHtml(stage.kicker)}</span>
            </span>
            <strong>${escapeHtml(stage.title)}</strong>
            <span class="petal-question">${escapeHtml(stage.question)}</span>
          </button>
        `).join("")}
      </div>
    </div>
    ${selectedStage ? `
      <section class="stage-detail">
        <div class="stage-detail-head">
          <span class="stage-detail-kicker">${escapeHtml(selectedStage.kicker)} · 当前支线</span>
          <h3>${escapeHtml(selectedStage.title)}</h3>
          <p>${escapeHtml(selectedStage.question)}</p>
        </div>
        <div class="stage-formula">${selectedStage.formula}</div>
        <div class="stage-bridge"><span>关系</span>${escapeHtml(selectedStage.bridge)}</div>
        <div class="knowledge-branches">
          ${branchSections.map(renderLeaf).join("")}
        </div>
      </section>
    ` : ""}
  `;
  renderMath(content);
}

function renderReinforcement() {
  const itemsPanel = $("#reinforceItemsPanel");
  const mapsPanel = $("#reinforceMapsPanel");
  const theoremsPanel = $("#reinforceTheoremsPanel");
  if (!itemsPanel || !mapsPanel || !theoremsPanel) return;
  itemsPanel.hidden = reinforcementMode !== "items";
  mapsPanel.hidden = reinforcementMode !== "maps";
  theoremsPanel.hidden = reinforcementMode !== "theorems";
  $$(".reinforce-mode").forEach((button) => {
    const active = button.dataset.reinforceMode === reinforcementMode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  if (reinforcementMode === "maps") renderMindMap();
  else if (reinforcementMode === "theorems") renderTheoremLibrary();
  else renderReinforcementItems();
}

function renderTheoremLibrary() {
  const tabs = $("#theoremChapterTabs");
  const content = $("#theoremContent");
  if (!tabs || !content) return;
  if (!theoremLibrary.some((chapter) => chapter.id === selectedTheoremChapterId)) {
    selectedTheoremChapterId = theoremLibrary[0]?.id || "";
  }
  tabs.innerHTML = theoremLibrary.map((chapter) => `
    <button id="theoremTab-${chapter.id}" class="mindmap-tab${chapter.id === selectedTheoremChapterId ? " active" : ""}"
      data-theorem-id="${chapter.id}" type="button" role="tab"
      aria-selected="${chapter.id === selectedTheoremChapterId}"
      aria-controls="theoremContent"
      tabindex="${chapter.id === selectedTheoremChapterId ? 0 : -1}">
      ${escapeHtml(chapter.label)}
    </button>
  `).join("");

  const chapter = theoremLibrary.find((item) => item.id === selectedTheoremChapterId);
  if (!chapter) {
    content.innerHTML = `<div class="lesson-empty">定理梳理还没有发布。</div>`;
    return;
  }
  content.setAttribute("aria-labelledby", `theoremTab-${selectedTheoremChapterId}`);
  const counters = {};
  content.innerHTML = `
    <p class="eyebrow">TEXTBOOK THEOREMS</p>
    <h2>${escapeHtml(chapter.title)}</h2>
    <p class="theorem-summary">${escapeHtml(chapter.summary)}</p>
    <p class="hint">教材推论、老师课件补充和常用速记分色标出；先分清来源，再把它们和主定理一起记忆。</p>
    <div class="theorem-list">
      ${chapter.items.map((item) => {
        counters[item.kind] = (counters[item.kind] || 0) + 1;
        const extras = chapter.extras?.[item.name] || [];
        return `
          <article class="theorem-item">
            <span class="theorem-kind">${escapeHtml(item.kind)} ${counters[item.kind]}</span>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.statement)}</p>
            <div class="theorem-use"><strong>用途：</strong>${escapeHtml(item.use)}</div>
            ${extras.length ? `
              <div class="theorem-extras">
                ${extras.map((extra) => `
                  <div class="extra-item extra-${escapeHtml(extra.tone || "book")}">
                    <span class="extra-source">${escapeHtml(extra.source)}</span>
                    <span>${escapeHtml(extra.text)}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
  `;
  renderMath(content);
}

function renderPlanList() {
  const container = $("#planList");
  container.innerHTML = "";
  studyPlan.forEach((day) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "plan-card";
    button.innerHTML = `
      <div class="plan-date-block">
        <strong>${new Date(`${day.date}T12:00:00`).getDate()}</strong>
        <small>${day.load}负荷</small>
      </div>
      <div class="plan-copy">
        <strong>${escapeHtml(day.title)}</strong>
        <small>${day.id} · ${day.chapterName}</small>
      </div>
      <span class="plan-percentage">${dayPercent(day)}%</span>
    `;
    button.addEventListener("click", () => {
      setActiveDate(day.date);
      switchView("todayView", { updateHistory: true, focusMain: true });
    });
    container.appendChild(button);
  });
}

function renderReview() {
  const review = state.reviews[activeDate] || { clear: "", fuzzy: "", next: "", rating: 0 };
  $("#reviewDate").textContent = formatDate(activeDate);
  $("#reviewClear").value = review.clear || "";
  $("#reviewFuzzy").value = review.fuzzy || "";
  $("#reviewNext").value = review.next || "";
  selectedRating = review.rating || 0;
  $$("#ratingOptions button").forEach((button) => {
    const selected = Number(button.dataset.rating) === selectedRating;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  $("#reviewSavedHint").textContent = review.savedAt
    ? `已保存 · ${new Date(review.savedAt).toLocaleString("zh-CN", { hour12: false })}`
    : "";
  $("#studyTimeInput").value = state.settings.studyTime;
  $("#reviewTimeInput").value = state.settings.reviewTime;
  const notificationsSupported = "Notification" in window;
  $("#notificationToggle").disabled = !notificationsSupported;
  $("#notificationToggle").checked = notificationsSupported && state.settings.notifications && Notification.permission === "granted";
}

function saveReview(event) {
  event.preventDefault();
  if (!selectedRating) {
    showToast("先给今天的掌握程度打一个 1—5 分");
    return;
  }
  state.reviews[activeDate] = {
    clear: $("#reviewClear").value.trim(),
    fuzzy: $("#reviewFuzzy").value.trim(),
    next: $("#reviewNext").value.trim(),
    rating: selectedRating,
    savedAt: new Date().toISOString()
  };
  saveState();
  renderReview();
  showToast("今天的复盘已保存");
}

function switchView(viewId, options = {}) {
  if (!document.getElementById(viewId)) return;
  const previousViewId = currentViewId;
  const update = () => {
    state.ui = { ...defaultState.ui, ...(state.ui || {}) };
    state.ui.scrollByView = { ...(state.ui.scrollByView || {}) };
    if (currentViewId && currentViewId !== viewId) {
      state.ui.scrollByView[currentViewId] = Math.round(window.scrollY);
    }
    currentViewId = viewId;
    state.ui.activeView = viewId;
    document.title = `${VIEW_TITLES[viewId] || APP_NAME} · ${APP_NAME}`;
    $$(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
    $$(".nav-item").forEach((item) => {
      const active = item.dataset.view === viewId;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    if (viewId === "progressView") renderProgress();
    if (viewId === "lessonView") renderLesson();
    if (viewId === "reinforcementView") renderReinforcement();
    if (viewId === "planView") renderPlanList();
    if (viewId === "reviewView") renderReview();
    saveState();
    if (options.updateHistory && previousViewId !== viewId) {
      const hash = VIEW_HASH_MAP[viewId];
      if (hash && location.hash !== `#${hash}`) {
        try {
          history.pushState({ viewId }, "", `#${hash}`);
        } catch {}
      }
    }
    if (options.restoreScroll) restoreViewScroll(viewId, true);
    else if (options.scrollTop !== false) window.scrollTo({ top: 0, behavior: "auto" });
    if (options.focusMain) {
      requestAnimationFrame(() => $("#mainContent")?.focus({ preventScroll: true }));
    }
  };
  if (options.animate === false) update();
  else runSoftTransition(update);
}

async function enableNotifications() {
  if (!("Notification" in window)) {
    showToast("这个浏览器不支持网页通知，请使用日历提醒");
    return;
  }
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      state.settings.notifications = true;
      $("#notificationToggle").checked = true;
      saveState();
      showToast("通知权限已开启");
      return;
    }
    state.settings.notifications = false;
    $("#notificationToggle").checked = false;
    saveState();
    showToast("没有获得通知权限，可使用日历提醒");
  } catch {
    state.settings.notifications = false;
    $("#notificationToggle").checked = false;
    saveState();
    showToast("通知权限请求失败，可使用日历提醒");
  }
}

function notify(title, body) {
  if (!state.settings.notifications) return;
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(title, { body, icon: "icons/icon-192.png", badge: "icons/icon-192.png" });
    } catch {
      showToast(`${title}：${body}`);
    }
  }
}

function timeToMinutes(value) {
  if (!TIME_PATTERN.test(value)) return null;
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function reminderIsDue(now, targetTime, key) {
  const target = timeToMinutes(targetTime);
  if (target === null) return false;
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= target
    && current <= target + 30
    && state.lastNotified[key] !== targetTime;
}

function checkReminders() {
  if (!state.settings.notifications) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const dayKey = getTodayDate();
  if (!dayKey) return;
  const reminderDay = getDay(dayKey);
  const studyKey = `study:${dayKey}`;
  const reviewKey = `review:${dayKey}`;
  if (reminderIsDue(now, state.settings.studyTime, studyKey)) {
    notify("准备学习了", `${reminderDay.title} · ${reminderDay.minutes} 分钟`);
    state.lastNotified[studyKey] = state.settings.studyTime;
    saveState();
  }
  if (reminderIsDue(now, state.settings.reviewTime, reviewKey)) {
    notify("准备睡前复盘", "用 5 分钟记录今天学会什么、哪里还含糊。");
    state.lastNotified[reviewKey] = state.settings.reviewTime;
    saveState();
  }
}

function downloadCalendar() {
  const escapeIcs = (text) => String(text)
    .replaceAll("\r\n", "\n")
    .replaceAll("\r", "\n")
    .replaceAll("\\", "\\\\")
    .replaceAll("\n", "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
  const localStamp = (date, time) => {
    const [year, month, day] = date.split("-");
    const [hour, minute] = time.split(":");
    return `${year}${month}${day}T${hour}${minute}00`;
  };
  const addMinutes = (date, time, minutes) => {
    const value = new Date(`${date}T${time}:00`);
    value.setMinutes(value.getMinutes() + minutes);
    const datePart = `${value.getFullYear()}${String(value.getMonth()+1).padStart(2,"0")}${String(value.getDate()).padStart(2,"0")}`;
    return `${datePart}T${String(value.getHours()).padStart(2,"0")}${String(value.getMinutes()).padStart(2,"0")}00`;
  };

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//My Higher Algebra Coach//CN",
    `X-WR-CALNAME:${escapeIcs(APP_NAME)}冲刺提醒`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH"
  ];
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  studyPlan.forEach((day) => {
    const duration = Math.min(day.minutes, day.load === "轻" ? 40 : 90);
    lines.push(
      "BEGIN:VEVENT",
      `UID:study-${day.date}@my-higher-algebra-coach`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${localStamp(day.date, state.settings.studyTime)}`,
      `DTEND:${addMinutes(day.date, state.settings.studyTime, duration)}`,
      `SUMMARY:${escapeIcs(`高代 · ${day.id} · ${day.title}`)}`,
      `DESCRIPTION:${escapeIcs(`${day.goal}\n作业：${day.homework}`)}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT10M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcs("10 分钟后开始高等代数学习")}`,
      "END:VALARM",
      "END:VEVENT",
      "BEGIN:VEVENT",
      `UID:review-${day.date}@my-higher-algebra-coach`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${localStamp(day.date, state.settings.reviewTime)}`,
      `DTEND:${addMinutes(day.date, state.settings.reviewTime, 10)}`,
      `SUMMARY:${escapeIcs(`高代睡前复盘 · ${day.title}`)}`,
      `DESCRIPTION:${escapeIcs("记录：最清楚的一点、仍含糊的一点、明天先补什么。")}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT5M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcs("5 分钟后开始睡前复盘")}`,
      "END:VALARM",
      "END:VEVENT"
    );
  });
  lines.push("END:VCALENDAR");

  downloadFile("高代冲刺提醒.ics", lines.join("\r\n"), "text/calendar;charset=utf-8");
  showToast("日历提醒已导出，可导入手机日历");
}

function exportData() {
  const payload = {
    app: APP_NAME,
    exportedAt: new Date().toISOString(),
    data: state
  };
  downloadFile("高代学习记录备份.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  showToast("学习记录已导出");
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > MAX_IMPORT_BYTES) {
    showToast("导入失败：备份文件超过 2 MB");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!isPlainObject(parsed) || !isPlainObject(parsed.data)) throw new Error("文件结构不正确");
      if (parsed.app && parsed.app !== APP_NAME) throw new Error("应用不匹配");
      state = normalizeState(parsed.data);
      activeDate = state.activeDate || studyPlan[0].date;
      lessonMode = state.ui.lessonMode;
      reinforcementMode = state.ui.reinforcementMode;
      selectedMindMapId = state.ui.selectedMindMapId || mindMapData[0]?.id || "";
      selectedMindStage = state.ui.selectedMindStage;
      selectedTheoremChapterId = state.ui.selectedTheoremChapterId || theoremLibrary[0]?.id || "";
      recentlyCompletedTask = null;
      currentViewId = "";
      saveState();
      renderAll();
      switchView(state.ui.activeView, { scrollTop: false, animate: false });
      showToast("学习记录已导入");
    } catch {
      showToast("导入失败：请选择本应用导出的 JSON 文件");
    }
  };
  reader.onerror = () => showToast("导入失败：无法读取这个文件");
  reader.readAsText(file);
  event.target.value = "";
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function bindEvents() {
  $("#prevDay").addEventListener("click", () => shiftDay(-1));
  $("#nextDay").addEventListener("click", () => shiftDay(1));
  $("#lessonPrevDay").addEventListener("click", () => shiftDay(-1));
  $("#lessonNextDay").addEventListener("click", () => shiftDay(1));
  $("#openTodayLessonButton").addEventListener("click", () => {
    lessonMode = "lecture";
    saveUiState({ lessonMode });
    switchView("lessonView", { updateHistory: true, focusMain: true });
  });
  $("#openTodayReviewButton").addEventListener("click", () => {
    lessonMode = "review";
    saveUiState({ lessonMode });
    switchView("lessonView", { updateHistory: true, focusMain: true });
  });
  $("#openSettingsButton").addEventListener("click", () => switchView("reviewView", { updateHistory: true, focusMain: true }));
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view, { focusMain: true, updateHistory: true }));
  });
  $$(".lesson-tab").forEach((button) => {
    button.addEventListener("click", () => {
      runSoftTransition(() => {
        lessonMode = button.dataset.lessonMode;
        saveUiState({ lessonMode });
        renderLesson();
      });
    });
  });
  enableKeyboardTabs($(".lesson-tabs"));
  $$("#ratingOptions button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedRating = Number(button.dataset.rating);
      $$("#ratingOptions button").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
    });
  });
  $("#reviewForm").addEventListener("submit", saveReview);
  $("#studyTimeInput").addEventListener("change", (event) => {
    state.settings.studyTime = TIME_PATTERN.test(event.target.value)
      ? event.target.value
      : defaultState.settings.studyTime;
    event.target.value = state.settings.studyTime;
    saveState();
  });
  $("#reviewTimeInput").addEventListener("change", (event) => {
    state.settings.reviewTime = TIME_PATTERN.test(event.target.value)
      ? event.target.value
      : defaultState.settings.reviewTime;
    event.target.value = state.settings.reviewTime;
    saveState();
  });
  $("#notificationToggle").addEventListener("change", async (event) => {
    if (event.target.checked) {
      await enableNotifications();
    } else {
      state.settings.notifications = false;
      saveState();
    }
  });
  $("#enableNotificationsButton").addEventListener("click", enableNotifications);
  $("#calendarButton").addEventListener("click", downloadCalendar);
  $("#exportDataButton").addEventListener("click", exportData);
  $("#importDataInput").addEventListener("change", importData);

  $("#reinforcementList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-reinforce-id]");
    if (!button) return;
    const id = button.dataset.reinforceId;
    state.reinforced ||= {};
    state.reinforced[id] = !state.reinforced[id];
    saveState();
    renderReinforcement();
    showToast(state.reinforced[id] ? "已标记为掌握" : "已加入待巩固");
  });

  $$(".reinforce-mode").forEach((button) => {
    button.addEventListener("click", () => {
      runSoftTransition(() => {
        reinforcementMode = button.dataset.reinforceMode;
        saveUiState({ reinforcementMode });
        renderReinforcement();
      });
    });
  });
  enableKeyboardTabs($(".reinforce-switch"));

  $("#mindMapTabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-map-id]");
    if (!button) return;
    runSoftTransition(() => {
      selectedMindMapId = button.dataset.mapId;
      selectedMindStage = 0;
      saveUiState({ selectedMindMapId, selectedMindStage });
      renderMindMap();
    });
  });
  enableKeyboardTabs($("#mindMapTabs"));

  $("#mindMapContent").addEventListener("click", (event) => {
    const button = event.target.closest("[data-stage-index]");
    if (!button) return;
    selectedMindStage = Number(button.dataset.stageIndex) || 0;
    saveUiState({ selectedMindStage });
    renderMindMap();
  });

  $("#theoremChapterTabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-theorem-id]");
    if (!button) return;
    runSoftTransition(() => {
      selectedTheoremChapterId = button.dataset.theoremId;
      saveUiState({ selectedTheoremChapterId });
      renderTheoremLibrary();
    });
  });
  enableKeyboardTabs($("#theoremChapterTabs"));

  window.addEventListener("scroll", scheduleUiStateSave, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveUiState({}, true);
      return;
    }
    checkReminders();
    syncNetworkStatus();
  });
  window.addEventListener("pageshow", () => {
    const savedView = state.ui?.activeView;
    if (savedView && document.getElementById(savedView)) {
      if (savedView !== currentViewId) switchView(savedView, { restoreScroll: true, animate: false });
      else restoreViewScroll(savedView);
    }
  });
  window.addEventListener("popstate", () => {
    const hash = location.hash.replace(/^#/, "");
    switchView(HASH_VIEW_MAP[hash] || "todayView", { focusMain: true, updateHistory: false });
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    syncInstallEntry();
  });
  $("#installButton").addEventListener("click", async () => {
    if (!installPrompt) {
      showInstallGuide();
      return;
    }
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice.outcome === "accepted") $("#installButton").classList.add("hidden");
    else showInstallGuide();
  });
  window.addEventListener("appinstalled", syncInstallEntry);
  syncInstallEntry();

  const editableSelector = "input, textarea, select, [contenteditable='true']";
  document.addEventListener("selectstart", (event) => {
    if (!event.target.closest(editableSelector)) event.preventDefault();
  });
  document.addEventListener("contextmenu", (event) => {
    if (!event.target.closest(editableSelector)) event.preventDefault();
  });
  window.addEventListener("offline", () => syncNetworkStatus());
  window.addEventListener("online", () => syncNetworkStatus(true));
  window.addEventListener("pagehide", () => saveUiState({}, true));
  syncNetworkStatus();
}

function renderAll() {
  renderToday();
  renderLesson();
  renderProgress();
  renderPlanList();
  renderReview();
  renderReinforcement();
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let updateNoticeShown = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || updateNoticeShown) return;
      updateNoticeShown = true;
      showToast("新版本已准备好，当前阅读位置不会被重置");
    });
    navigator.serviceWorker.register("sw.js").then((registration) => {
      registration.update().catch(() => {});
    }).catch(() => {});
  }
}

function init() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const params = new URLSearchParams(location.search);
  const hashView = HASH_VIEW_MAP[location.hash.replace(/^#/, "")];
  const requestedDate = params.get("date");
  if (requestedDate && studyPlan.some((day) => day.date === requestedDate)) {
    activeDate = requestedDate;
  }
  bindEvents();
  applyCatchUpCompletionMigration();
  if (["maps", "theorems"].includes(params.get("reinforce"))) {
    reinforcementMode = params.get("reinforce");
    state.ui.reinforcementMode = reinforcementMode;
  }
  renderAll();
  const requestedView = params.get("view");
  const requestedMode = params.get("mode");
  if (requestedMode === "review" || requestedMode === "lecture") {
    lessonMode = requestedMode;
    state.ui.lessonMode = lessonMode;
    renderLesson();
  }
  const savedView = state.ui?.activeView || "todayView";
  const requestedTarget = requestedView && document.getElementById(requestedView) ? requestedView : null;
  const targetView = hashView || requestedTarget || savedView;
  switchView(targetView, {
    restoreScroll: !hashView && !requestedTarget,
    scrollTop: Boolean(hashView || requestedTarget),
    animate: false
  });
  checkReminders();
  setInterval(checkReminders, 20000);
  registerServiceWorker();
}

init();
