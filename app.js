(() => {
  const CONFIG = window.QUIZ_CONFIG || {};
  const LESSONS = window.QUIZ_LESSONS || [];
  const ALL_QUESTIONS = window.QUIZ_DATA || [];

  const STORAGE_KEYS = {
    THEME: "tin12_theme",
    PLAYER: "tin12_player",
    DRAFT: "tin12_draft_v1",
    LOCAL_LB: "tin12_local_leaderboard_v1"
  };

  const savedPlayer = loadJSON(STORAGE_KEYS.PLAYER, { name: "", className: "" });

  const state = {
    view: "home", // "home" | "quiz" | "results"
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
    player: savedPlayer,
    editingProfile: !savedPlayer.name,
    mode: "full", // "full" | "lesson" | "retry"
    activeLessonId: null,
    questions: [],
    answers: {},
    startedAt: null,
    elapsedMs: 0,
    timerInterval: null,
    result: null,
    reviewFilter: "all", // "all" | "wrong" | "correct"
    leaderboard: [],
    leaderboardLoading: false,
    leaderboardSource: CONFIG.LEADERBOARD_API_URL ? "online" : "local",
    leaderboardError: "",
    showSubmitLbModal: false,
    showManualLbModal: false,
    submitLbTimer: null,
    mobileNavOpen: false,
    setupModalOpen: false,
    toast: null
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }

  function applyTheme() {
    if (state.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    render();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRichText(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(/(&lt;\/?[a-zA-Z][^&]*?&gt;)/g, '<code class="code-pill">$1</code>');
  }

  function formatTime(ms) {
    const safeMs = Math.max(0, Number(ms) || 0);
    const totalSeconds = Math.floor(safeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((safeMs % 1000) / 100);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;
  }

  function formatTimeCompact(ms) {
    const safeMs = Math.max(0, Number(ms) || 0);
    const totalSeconds = Math.floor(safeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((safeMs % 1000) / 100);
    if (minutes > 0) {
      return `${minutes}p ${String(seconds).padStart(2, "0")}.${tenths}s`;
    }
    return `${seconds}.${tenths}s`;
  }

  function showToast(message, type = "info") {
    state.toast = { message, type };
    render();
    setTimeout(() => {
      if (state.toast && state.toast.message === message) {
        state.toast = null;
        render();
      }
    }, 3200);
  }

  function syncInputsToPlayer() {
    const nameInput = document.getElementById("player-name");
    const classInput = document.getElementById("player-class");
    if (nameInput) state.player.name = nameInput.value.trim();
    if (classInput) state.player.className = classInput.value.trim();
    saveJSON(STORAGE_KEYS.PLAYER, state.player);
  }

  function saveLoginProfile() {
    syncInputsToPlayer();
    if (!state.player.name) {
      showToast("Vui lòng nhập Họ và tên để lưu đăng nhập!", "error");
      const nameInput = document.getElementById("player-name");
      if (nameInput) nameInput.focus();
      return;
    }
    state.editingProfile = false;
    render();
    showToast(`Đã lưu đăng nhập: ${state.player.name}`, "success");
  }

  function startEditProfile() {
    state.editingProfile = true;
    if (state.view !== "home") {
      if (state.view === "quiz") {
        if (!window.confirm("Bạn muốn thoát về trang chủ để đổi tên? Tiến độ đang làm vẫn được lưu.")) {
          return;
        }
        stopTimer();
        saveDraft();
      }
      state.view = "home";
    }
    render();
    setTimeout(() => {
      const nameInput = document.getElementById("player-name");
      if (nameInput) nameInput.focus();
    }, 50);
  }

  function getQuestionPoints(q) {
    return q.type === "tf" ? q.statements.length : 1;
  }

  function countTotalPoints(questions) {
    return questions.reduce((sum, q) => sum + getQuestionPoints(q), 0);
  }

  function isQuestionAnswered(q) {
    const ans = state.answers[q.id];
    if (q.type === "mcq") {
      return typeof ans === "string" && ans.length > 0;
    }
    if (q.type === "tf") {
      return ans && q.statements.every((s) => typeof ans[s.key] === "boolean");
    }
    return false;
  }

  function isQuestionPartiallyAnswered(q) {
    const ans = state.answers[q.id];
    if (q.type === "mcq") return typeof ans === "string" && ans.length > 0;
    if (q.type === "tf") {
      return ans && q.statements.some((s) => typeof ans[s.key] === "boolean");
    }
    return false;
  }

  function evaluateQuestion(q, userAns) {
    if (q.type === "mcq") {
      const correct = userAns === q.answer ? 1 : 0;
      return {
        correct,
        total: 1,
        isFullCorrect: correct === 1,
        isUnanswered: !userAns
      };
    }
    let correct = 0;
    let answeredCount = 0;
    q.statements.forEach((s) => {
      if (userAns && typeof userAns[s.key] === "boolean") {
        answeredCount++;
        if (userAns[s.key] === s.answer) correct++;
      }
    });
    return {
      correct,
      total: q.statements.length,
      isFullCorrect: correct === q.statements.length,
      isUnanswered: answeredCount === 0
    };
  }

  function startTimer() {
    stopTimer();
    const baseElapsed = state.elapsedMs || 0;
    const startWall = Date.now();
    state.startedAt = startWall;
    state.timerInterval = setInterval(() => {
      state.elapsedMs = baseElapsed + (Date.now() - startWall);
      const timerEl = document.getElementById("live-timer");
      if (timerEl) {
        timerEl.textContent = formatTime(state.elapsedMs);
      }
    }, 100);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function saveDraft() {
    if (state.view !== "quiz") return;
    saveJSON(STORAGE_KEYS.DRAFT, {
      mode: state.mode,
      activeLessonId: state.activeLessonId,
      questionIds: state.questions.map((q) => q.id),
      answers: state.answers,
      elapsedMs: state.elapsedMs,
      savedAt: Date.now()
    });
  }

  function clearDraft() {
    localStorage.removeItem(STORAGE_KEYS.DRAFT);
  }

  function restoreDraftIfAny() {
    const draft = loadJSON(STORAGE_KEYS.DRAFT, null);
    if (!draft || !Array.isArray(draft.questionIds) || draft.questionIds.length === 0) {
      return null;
    }
    const qs = draft.questionIds
      .map((id) => ALL_QUESTIONS.find((q) => q.id === id))
      .filter(Boolean);
    if (qs.length === 0) return null;
    return { ...draft, questions: qs };
  }

  function startQuiz(mode, lessonId = null, customQuestions = null) {
    if (state.editingProfile) {
      syncInputsToPlayer();
    }

    if (mode === "full") {
      if (!state.player.name) {
        showToast("Vui lòng nhập Họ và Tên trước khi bắt đầu Đua Top 1!", "error");
        const nameInput = document.getElementById("player-name");
        if (nameInput) nameInput.focus();
        return;
      }
      state.editingProfile = false;
      saveJSON(STORAGE_KEYS.PLAYER, state.player);
    }

    state.mode = mode;
    state.activeLessonId = lessonId;
    if (customQuestions) {
      state.questions = customQuestions;
    } else if (mode === "lesson" && lessonId) {
      state.questions = ALL_QUESTIONS.filter((q) => q.lessonId === lessonId);
    } else {
      state.questions = [...ALL_QUESTIONS];
    }

    state.answers = {};
    state.elapsedMs = 0;
    state.result = null;
    state.reviewFilter = "all";
    state.mobileNavOpen = false;
    state.showSubmitLbModal = false;
    state.showManualLbModal = false;
    state.view = "quiz";
    saveDraft();
    startTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resumeDraft() {
    const draft = restoreDraftIfAny();
    if (!draft) return;
    state.mode = draft.mode;
    state.activeLessonId = draft.activeLessonId;
    state.questions = draft.questions;
    state.answers = draft.answers || {};
    state.elapsedMs = draft.elapsedMs || 0;
    state.result = null;
    state.showSubmitLbModal = false;
    state.showManualLbModal = false;
    state.view = "quiz";
    startTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setMcqAnswer(questionId, optionKey) {
    state.answers[questionId] = optionKey;
    saveDraft();
    updateQuizProgressUI();
  }

  function setTfAnswer(questionId, stmtKey, value) {
    if (!state.answers[questionId] || typeof state.answers[questionId] !== "object") {
      state.answers[questionId] = {};
    }
    state.answers[questionId][stmtKey] = value;
    saveDraft();
    updateQuizProgressUI();
  }

  function updateQuizProgressUI() {
    const answeredCount = state.questions.filter(isQuestionAnswered).length;
    const progressEl = document.getElementById("quiz-progress-text");
    if (progressEl) {
      progressEl.textContent = `${answeredCount}/${state.questions.length} câu`;
    }
    const barEl = document.getElementById("quiz-progress-bar");
    if (barEl) {
      const pct = Math.round((answeredCount / Math.max(1, state.questions.length)) * 100);
      barEl.style.width = `${pct}%`;
    }
    state.questions.forEach((q, idx) => {
      const btn = document.getElementById(`nav-btn-${q.id}`);
      const mBtn = document.getElementById(`mnav-btn-${q.id}`);
      const done = isQuestionAnswered(q);
      const partial = !done && isQuestionPartiallyAnswered(q);
      [btn, mBtn].forEach((el) => {
        if (!el) return;
        el.className = `h-9 rounded-lg text-xs font-semibold transition-all border ${
          done
            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
            : partial
            ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700"
            : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800"
        }`;
        el.textContent = String(idx + 1);
      });
    });
  }

  function openAutoHideLeaderboardModal() {
    if (state.submitLbTimer) {
      clearTimeout(state.submitLbTimer);
      state.submitLbTimer = null;
    }
    state.showSubmitLbModal = true;
    render();
    state.submitLbTimer = setTimeout(() => {
      state.showSubmitLbModal = false;
      state.submitLbTimer = null;
      render();
    }, 2000);
  }

  function closeSubmitLbModal() {
    if (state.submitLbTimer) {
      clearTimeout(state.submitLbTimer);
      state.submitLbTimer = null;
    }
    state.showSubmitLbModal = false;
    render();
  }

  async function submitQuiz(force = false) {
    const unanswered = state.questions.filter((q) => !isQuestionAnswered(q)).length;
    if (!force && unanswered > 0) {
      const ok = window.confirm(
        `Bạn còn ${unanswered} câu chưa hoàn thành. Bạn có chắc chắn muốn nộp bài ngay không?`
      );
      if (!ok) return;
    }

    stopTimer();
    const finalTimeMs = Math.max(1000, state.elapsedMs);
    clearDraft();

    let totalCorrect = 0;
    let totalPoints = 0;
    const perQuestion = {};
    const byLesson = {};

    LESSONS.forEach((l) => {
      byLesson[l.id] = { id: l.id, name: l.name, title: l.title, correct: 0, total: 0 };
    });

    state.questions.forEach((q) => {
      const ev = evaluateQuestion(q, state.answers[q.id]);
      perQuestion[q.id] = ev;
      totalCorrect += ev.correct;
      totalPoints += ev.total;
      if (byLesson[q.lessonId]) {
        byLesson[q.lessonId].correct += ev.correct;
        byLesson[q.lessonId].total += ev.total;
      }
    });

    const score10 = Number(((totalCorrect / Math.max(1, totalPoints)) * 10).toFixed(2));
    const wrongQuestions = state.questions.filter((q) => !perQuestion[q.id].isFullCorrect);

    state.result = {
      correct: totalCorrect,
      total: totalPoints,
      score10,
      timeMs: finalTimeMs,
      perQuestion,
      byLesson: Object.values(byLesson).filter((x) => x.total > 0),
      wrongQuestions,
      submittedToLeaderboard: false,
      rank: null
    };

    if (state.mode === "full") {
      await submitToLeaderboard({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: state.player.name,
        className: state.player.className,
        score10,
        correct: totalCorrect,
        total: totalPoints,
        timeMs: finalTimeMs,
        createdAt: new Date().toISOString()
      });
      state.result.submittedToLeaderboard = true;
    }

    state.view = "results";
    state.reviewFilter = "all";
    window.scrollTo({ top: 0, behavior: "smooth" });
    openAutoHideLeaderboardModal();
  }

  function sortEntries(entries) {
    return [...entries].sort((a, b) => {
      if (Number(b.correct) !== Number(a.correct)) return Number(b.correct) - Number(a.correct);
      return Number(a.timeMs) - Number(b.timeMs);
    });
  }

  async function parseTextDbEntries(res) {
    const text = await res.text();
    if (!text || !text.trim()) return [];
    let parsed = JSON.parse(text);
    if (typeof parsed === "string") {
      parsed = JSON.parse(parsed);
    }
    if (parsed && Array.isArray(parsed.entries)) {
      return parsed.entries;
    }
    return [];
  }

  async function fetchLeaderboard() {
    state.leaderboardLoading = true;
    state.leaderboardError = "";
    render();

    const apiUrl = (CONFIG.LEADERBOARD_API_URL || "").trim();
    const provider = CONFIG.LEADERBOARD_PROVIDER || "apps-script";

    if (!apiUrl) {
      const local = sortEntries(loadJSON(STORAGE_KEYS.LOCAL_LB, []));
      state.leaderboard = local;
      state.leaderboardSource = "local";
      state.leaderboardLoading = false;
      render();
      return;
    }

    try {
      const res = await fetch(apiUrl, { method: "GET", cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      if (provider === "textdb") {
        const entries = await parseTextDbEntries(res);
        state.leaderboard = sortEntries(entries);
        state.leaderboardSource = "online";
      } else {
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.entries)) {
          state.leaderboard = sortEntries(data.entries);
          state.leaderboardSource = "online";
        } else {
          throw new Error(data?.error || "Không đọc được dữ liệu BXH");
        }
      }
    } catch {
      state.leaderboardError = "Không thể kết nối BXH Online, đang hiển thị BXH trên máy.";
      state.leaderboard = sortEntries(loadJSON(STORAGE_KEYS.LOCAL_LB, []));
      state.leaderboardSource = "local";
    } finally {
      state.leaderboardLoading = false;
      render();
    }
  }

  async function submitToLeaderboard(entry) {
    const local = loadJSON(STORAGE_KEYS.LOCAL_LB, []);
    local.push(entry);
    const sortedLocal = sortEntries(local).slice(0, 100);
    saveJSON(STORAGE_KEYS.LOCAL_LB, sortedLocal);

    const apiUrl = (CONFIG.LEADERBOARD_API_URL || "").trim();
    const provider = CONFIG.LEADERBOARD_PROVIDER || "apps-script";

    if (!apiUrl) {
      state.leaderboard = sortedLocal;
      state.leaderboardSource = "local";
      updatePlayerRank(entry);
      return;
    }

    try {
      if (provider === "textdb") {
        let currentEntries = [];
        try {
          const getRes = await fetch(apiUrl, { method: "GET", cache: "no-store" });
          if (getRes.ok) {
            currentEntries = await parseTextDbEntries(getRes);
          }
        } catch {
          currentEntries = [];
        }

        const mergedMap = new Map();
        currentEntries.forEach((item) => {
          const key = item.id || `${item.name}-${item.correct}-${item.timeMs}-${item.createdAt}`;
          mergedMap.set(key, item);
        });
        mergedMap.set(entry.id, entry);

        const nextEntries = sortEntries(Array.from(mergedMap.values())).slice(0, 100);
        const postRes = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ entries: nextEntries })
        });
        if (!postRes.ok) throw new Error(`HTTP ${postRes.status}`);

        state.leaderboard = nextEntries;
        state.leaderboardSource = "online";
        updatePlayerRank(entry);
      } else {
        await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(entry)
        });
        await fetchLeaderboard();
        updatePlayerRank(entry);
      }
    } catch {
      state.leaderboard = sortedLocal;
      state.leaderboardSource = "local";
      state.leaderboardError = "Lỗi gửi điểm lên Online, đã lưu vào BXH trên máy.";
      updatePlayerRank(entry);
    }
  }

  function updatePlayerRank(entry) {
    if (!state.result || !Array.isArray(state.leaderboard)) return;
    const idx = state.leaderboard.findIndex(
      (e) =>
        (e.id && entry.id && e.id === entry.id) ||
        (e.name === entry.name &&
          Number(e.correct) === Number(entry.correct) &&
          Number(e.timeMs) === Number(entry.timeMs))
    );
    if (idx >= 0) {
      state.result.rank = idx + 1;
    }
  }

  function copyAchievement() {
    if (!state.result) return;
    const r = state.result;
    const name = state.player.name || "Mình";
    const cls = state.player.className ? ` (${state.player.className})` : "";
    const rankStr = r.rank ? ` | Hạng #${r.rank}` : "";
    const text = `🏆 Ôn tập Tin học 12 (HK1 2026-2027)\n👤 ${name}${cls}\n✅ Đúng: ${r.correct}/${r.total} ý (${r.score10}/10 điểm)\n⏱️ Thời gian: ${formatTimeCompact(r.timeMs)}${rankStr}\n👉 Vào đua Top 1 cùng mình: ${window.location.href}`;
    navigator.clipboard
      ?.writeText(text)
      .then(() => showToast("Đã copy thẻ thành tích! Dán vào nhóm chat để khoe ngay.", "success"))
      .catch(() => showToast("Không copy tự động được, bạn hãy chụp màn hình nhé!", "error"));
  }

  function renderHeader() {
    const isDark = state.theme === "dark";
    const hasName = Boolean(state.player.name);
    return `
      <header class="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
        <div class="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <button onclick="window.__app.goHome()" class="flex items-center gap-2.5 text-left group">
            <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:bg-indigo-700 transition-colors">
              T12
            </div>
            <div class="leading-tight">
              <div class="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">Ôn tập Tin học 12</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">Cuối HK1 • NH 2026–2027</div>
            </div>
          </button>

          <div class="flex items-center gap-2">
            ${
              hasName && state.view !== "quiz"
                ? `
                <button onclick="window.__app.startEditProfile()" title="Bấm để đổi tên đăng nhập" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">
                  <span>👤 ${escapeHtml(state.player.name)}${state.player.className ? ` (${escapeHtml(state.player.className)})` : ""}</span>
                  <span class="text-indigo-600 dark:text-indigo-400 font-semibold">Đổi tên</span>
                </button>
              `
                : ""
            }
            ${
              state.view === "quiz"
                ? `
                <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
                  <span>⏱</span>
                  <span id="live-timer">${formatTime(state.elapsedMs)}</span>
                </div>
                <button onclick="window.__app.submitQuiz()" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors">
                  Nộp bài
                </button>
              `
                : state.leaderboardSource === "online"
                ? `
                <span class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  🟢 BXH Online
                </span>
              `
                : `
                <button onclick="window.__app.openSetupModal(true)" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                  <span>⚙️ Bật BXH Online</span>
                </button>
              `
            }
            <button onclick="window.__app.toggleTheme()" aria-label="Đổi giao diện sáng tối" class="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
              ${isDark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  function renderLeaderboardTable(limit = 15, compact = false) {
    const entries = state.leaderboard.slice(0, limit);
    const isOnline = state.leaderboardSource === "online";

    return `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        ${
          compact
            ? ""
            : `
            <div class="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">🏆 Bảng Xếp Hạng Đua Top 1</h2>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${
                    isOnline
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                  }">
                    ${isOnline ? "Online chung" : "Lưu trên máy"}
                  </span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Xếp theo điểm cao nhất → nếu bằng điểm, ai nhanh hơn xếp trên.
                </p>
              </div>
              <div class="flex items-center gap-2">
                ${
                  !isOnline
                    ? `<button onclick="window.__app.openSetupModal(true)" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300 transition-colors">
                        Bật Online
                      </button>`
                    : ""
                }
                <button onclick="window.__app.fetchLeaderboard()" class="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  ${state.leaderboardLoading ? "Đang tải..." : "↻ Làm mới"}
                </button>
              </div>
            </div>
          `
        }

        ${
          state.leaderboardError
            ? `<div class="px-4 py-2 text-xs bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-b border-amber-200 dark:border-amber-900">${escapeHtml(state.leaderboardError)}</div>`
            : ""
        }

        ${
          entries.length === 0
            ? `
            <div class="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Chưa có ai ghi danh. Hãy là người đầu tiên hoàn thành bài thi 70 câu để chiếm <strong>Top 1</strong>!
            </div>
          `
            : `
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead class="bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th class="px-4 py-2.5 font-semibold w-14">Hạng</th>
                    <th class="px-4 py-2.5 font-semibold">Học sinh</th>
                    <th class="px-4 py-2.5 font-semibold text-right">Điểm</th>
                    <th class="px-4 py-2.5 font-semibold text-right hidden sm:table-cell">Số ý đúng</th>
                    <th class="px-4 py-2.5 font-semibold text-right">Thời gian</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  ${entries
                    .map((e, i) => {
                      const rank = i + 1;
                      const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;
                      const rowHighlight =
                        rank === 1
                          ? "bg-amber-50/70 dark:bg-amber-950/20"
                          : rank <= 3
                          ? "bg-slate-50/40 dark:bg-slate-800/20"
                          : "";
                      return `
                        <tr class="${rowHighlight}">
                          <td class="px-4 py-3 font-bold ${rank === 1 ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300"}">${medal}</td>
                          <td class="px-4 py-3">
                            <div class="font-semibold text-slate-900 dark:text-slate-100">${escapeHtml(e.name)}</div>
                            ${e.className ? `<div class="text-xs text-slate-500 dark:text-slate-400">Lớp ${escapeHtml(e.className)}</div>` : ""}
                          </td>
                          <td class="px-4 py-3 text-right font-bold tabular-nums text-indigo-600 dark:text-indigo-400">${Number(e.score10).toFixed(2)}</td>
                          <td class="px-4 py-3 text-right tabular-nums text-slate-600 dark:text-slate-300 hidden sm:table-cell">${e.correct}/${e.total}</td>
                          <td class="px-4 py-3 text-right font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">${formatTimeCompact(e.timeMs)}</td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          `
        }
      </div>
    `;
  }

  function renderProfileBlock() {
    if (state.player.name && !state.editingProfile) {
      return `
        <div class="p-4 rounded-xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/60 dark:bg-indigo-950/30 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              ${escapeHtml(state.player.name.charAt(0).toUpperCase())}
            </div>
            <div>
              <div class="text-xs text-indigo-700 dark:text-indigo-300 font-medium">Đã lưu đăng nhập</div>
              <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
                ${escapeHtml(state.player.name)}
                ${state.player.className ? `<span class="text-xs font-normal text-slate-500 dark:text-slate-400">• Lớp ${escapeHtml(state.player.className)}</span>` : ""}
              </div>
            </div>
          </div>
          <button type="button" onclick="window.__app.startEditProfile()" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">
            Đổi tên
          </button>
        </div>
      `;
    }

    return `
      <div class="space-y-3 pt-1">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="player-name" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Họ và tên <span class="text-rose-500">*</span>
            </label>
            <input
              id="player-name"
              type="text"
              value="${escapeHtml(state.player.name)}"
              oninput="window.__app.syncInputsToPlayer()"
              placeholder="Ví dụ: Nguyễn Minh Anh"
              class="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label for="player-class" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Lớp (tùy chọn)
            </label>
            <input
              id="player-class"
              type="text"
              value="${escapeHtml(state.player.className)}"
              oninput="window.__app.syncInputsToPlayer()"
              placeholder="Ví dụ: 12A1"
              class="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div class="flex justify-end">
          <button type="button" onclick="window.__app.saveLoginProfile()" class="px-3.5 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-950/70 transition-colors">
            💾 Lưu tên đăng nhập
          </button>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const draft = restoreDraftIfAny();
    const totalMcq = ALL_QUESTIONS.filter((q) => q.type === "mcq").length;
    const totalTf = ALL_QUESTIONS.filter((q) => q.type === "tf").length;
    const totalPts = countTotalPoints(ALL_QUESTIONS);

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-10 space-y-8">
        ${
          draft
            ? `
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/80 dark:bg-indigo-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="text-sm">
                <span class="font-semibold text-indigo-900 dark:text-indigo-200">Bạn đang có bài làm dở</span>
                <span class="text-indigo-700 dark:text-indigo-300"> (${Object.keys(draft.answers || {}).length}/${draft.questions.length} câu • ${formatTimeCompact(draft.elapsedMs)})</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="window.__app.clearDraftAndRefresh()" class="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-800">Bỏ qua</button>
                <button onclick="window.__app.resumeDraft()" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm">Làm tiếp ngay</button>
              </div>
            </div>
          `
            : ""
        }

        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 space-y-6">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-sm space-y-5">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <span>📚</span>
                <span>${escapeHtml(CONFIG.APP_TITLE || "ÔN TẬP CUỐI HK1 – TIN HỌC 12")}</span>
              </div>

              <div>
                <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                  Ôn tập & Đua Top 1 Tin học 12
                </h1>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Tổng hợp đầy đủ <strong>${totalMcq} câu trắc nghiệm</strong> và <strong>${totalTf} câu Đúng/Sai (${totalPts} ý)</strong> từ Bài 9 đến Bài 14. Nộp bài hiện nhanh BXH 2 giây rồi tự ẩn để xem đáp án đúng/sai cực dễ học.
                </p>
              </div>

              ${renderProfileBlock()}

              <button
                onclick="window.__app.startQuiz('full')"
                class="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold text-sm sm:text-base shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
              >
                <span>🏆</span>
                <span>Bắt đầu Đua Top 1 (Toàn bộ 70 câu)</span>
              </button>
            </div>

            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">📖 Ôn tập theo từng bài</h2>
                <p class="text-xs text-slate-500 dark:text-slate-400">Học nhẹ từng phần, vẫn bấm giờ & xem đáp án chi tiết (không ghi đè BXH tổng).</p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${LESSONS.map((l) => {
                  const qs = ALL_QUESTIONS.filter((q) => q.lessonId === l.id);
                  const mcqCount = qs.filter((q) => q.type === "mcq").length;
                  const tfCount = qs.filter((q) => q.type === "tf").length;
                  return `
                    <button
                      onclick="window.__app.startQuiz('lesson', '${l.id}')"
                      class="group text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 transition-all"
                    >
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">${escapeHtml(l.name)}</span>
                        <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          ${mcqCount} TN${tfCount > 0 ? ` + ${tfCount} Đ/S` : ""}
                        </span>
                      </div>
                      <div class="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 line-clamp-1">
                        ${escapeHtml(l.title)}
                      </div>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5">
            ${renderLeaderboardTable(10)}
          </div>
        </div>
      </main>
    `;
  }

  function renderPasswordMockup() {
    return `
      <div class="my-3 inline-flex items-center px-3 py-2 rounded-md border-2 border-blue-600 bg-white text-slate-900 font-mono text-lg tracking-widest select-none shadow-xs">
        <span>••••••</span><span class="inline-block w-0.5 h-5 bg-slate-900 ml-0.5 animate-pulse"></span>
      </div>
    `;
  }

  function renderQuiz() {
    const answeredCount = state.questions.filter(isQuestionAnswered).length;
    const pct = Math.round((answeredCount / Math.max(1, state.questions.length)) * 100);
    const modeTitle =
      state.mode === "full"
        ? "Đua Top 1 • Toàn bộ 70 câu"
        : state.mode === "retry"
        ? "Luyện lại các câu sai"
        : `Ôn tập ${LESSONS.find((l) => l.id === state.activeLessonId)?.name || ""}`;

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <button onclick="window.__app.confirmExitQuiz()" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
              ← Thoát
            </button>
            <div>
              <div class="text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(modeTitle)}</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">
                Đã làm: <span id="quiz-progress-text" class="font-semibold text-indigo-600 dark:text-indigo-400">${answeredCount}/${state.questions.length} câu</span>
              </div>
            </div>
          </div>
          <div class="w-full sm:w-56 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div id="quiz-progress-bar" class="h-full bg-indigo-600 transition-all duration-200" style="width: ${pct}%"></div>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 space-y-5">
            ${state.questions
              .map((q, idx) => {
                const userAns = state.answers[q.id];
                return `
                  <section id="q-${q.id}" class="scroll-mt-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm">
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <div class="flex items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                          Câu ${idx + 1}
                        </span>
                        <span class="text-xs font-medium text-slate-500 dark:text-slate-400">
                          ${escapeHtml(q.lessonName)} • ${escapeHtml(q.numberLabel)}
                        </span>
                      </div>
                      <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        ${q.type === "tf" ? "Đúng / Sai (4 ý)" : "Trắc nghiệm"}
                      </span>
                    </div>

                    <div class="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed mb-4">
                      ${formatRichText(q.question)}
                    </div>

                    ${q.hasPasswordMockup ? renderPasswordMockup() : ""}

                    ${
                      q.type === "mcq"
                        ? `
                        <div class="space-y-2.5">
                          ${Object.entries(q.options)
                            .map(([optKey, optVal]) => {
                              const checked = userAns === optKey;
                              return `
                                <label class="flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                  checked
                                    ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 dark:border-indigo-500"
                                    : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                                }">
                                  <input
                                    type="radio"
                                    name="q-${q.id}"
                                    value="${optKey}"
                                    ${checked ? "checked" : ""}
                                    onchange="window.__app.setMcqAnswer('${q.id}', '${optKey}')"
                                    class="mt-0.5 accent-indigo-600"
                                  />
                                  <div class="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                                    <span class="font-bold mr-1">${optKey}.</span>
                                    <span>${formatRichText(optVal)}</span>
                                  </div>
                                </label>
                              `;
                            })
                            .join("")}
                        </div>
                      `
                        : `
                        <div class="space-y-3">
                          ${q.statements
                            .map((s) => {
                              const cur = userAns && typeof userAns === "object" ? userAns[s.key] : undefined;
                              return `
                                <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div class="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                                    <span class="font-bold mr-1">${s.key})</span>
                                    <span>${formatRichText(s.text)}</span>
                                  </div>
                                  <div class="flex items-center gap-2 shrink-0">
                                    <button
                                      type="button"
                                      onclick="window.__app.setTfAnswer('${q.id}', '${s.key}', true); window.__app.refreshQuestionCard('${q.id}');"
                                      class="px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                        cur === true
                                          ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                                          : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                                      }"
                                    >
                                      Đúng
                                    </button>
                                    <button
                                      type="button"
                                      onclick="window.__app.setTfAnswer('${q.id}', '${s.key}', false); window.__app.refreshQuestionCard('${q.id}');"
                                      class="px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                        cur === false
                                          ? "bg-rose-600 text-white border-rose-600 shadow-xs"
                                          : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-400"
                                      }"
                                    >
                                      Sai
                                    </button>
                                  </div>
                                </div>
                              `;
                            })
                            .join("")}
                        </div>
                      `
                    }
                  </section>
                `;
              })
              .join("")}

            <div class="pt-2 pb-16 sm:pb-6">
              <button
                onclick="window.__app.submitQuiz()"
                class="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md transition-all"
              >
                Nộp bài & Xem đáp án ngay
              </button>
            </div>
          </div>

          <aside class="hidden lg:block lg:col-span-4 sticky top-20">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-slate-900 dark:text-slate-100">Bảng câu hỏi</h3>
                <span class="text-xs text-slate-500 dark:text-slate-400">${state.questions.length} câu</span>
              </div>
              <div class="grid grid-cols-6 gap-2 max-h-[60vh] overflow-y-auto pr-1">
                ${state.questions
                  .map((q, idx) => {
                    const done = isQuestionAnswered(q);
                    const partial = !done && isQuestionPartiallyAnswered(q);
                    return `
                      <button
                        id="nav-btn-${q.id}"
                        type="button"
                        onclick="document.getElementById('q-${q.id}')?.scrollIntoView({ behavior: 'smooth', block: 'start' })"
                        class="h-9 rounded-lg text-xs font-semibold transition-all border ${
                          done
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                            : partial
                            ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800"
                        }"
                      >
                        ${idx + 1}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              <button
                onclick="window.__app.submitQuiz()"
                class="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors"
              >
                Nộp bài
              </button>
            </div>
          </aside>
        </div>

        <button
          onclick="window.__app.toggleMobileNav()"
          class="lg:hidden fixed bottom-4 right-4 z-30 px-4 py-2.5 rounded-full bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold shadow-lg flex items-center gap-2"
        >
          <span>📋 Bảng câu hỏi</span>
        </button>

        ${
          state.mobileNavOpen
            ? `
            <div class="lg:hidden fixed inset-0 z-40 bg-black/50 flex items-end" onclick="window.__app.toggleMobileNav()">
              <div class="w-full bg-white dark:bg-slate-900 rounded-t-2xl p-5 max-h-[75vh] overflow-y-auto" onclick="event.stopPropagation()">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="text-sm font-bold">Chuyển nhanh đến câu</h3>
                  <button onclick="window.__app.toggleMobileNav()" class="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">Đóng</button>
                </div>
                <div class="grid grid-cols-6 gap-2">
                  ${state.questions
                    .map((q, idx) => {
                      const done = isQuestionAnswered(q);
                      const partial = !done && isQuestionPartiallyAnswered(q);
                      return `
                        <button
                          id="mnav-btn-${q.id}"
                          type="button"
                          onclick="window.__app.toggleMobileNav(); setTimeout(() => document.getElementById('q-${q.id}')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);"
                          class="h-9 rounded-lg text-xs font-semibold transition-all border ${
                            done
                              ? "bg-indigo-600 text-white border-indigo-600"
                              : partial
                              ? "bg-amber-100 text-amber-800 border-amber-300"
                              : "bg-white text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800"
                          }"
                        >
                          ${idx + 1}
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </div>
          `
            : ""
        }
      </main>
    `;
  }

  function renderResults() {
    const r = state.result;
    if (!r) return "";

    const wrongCount = r.wrongQuestions.length;
    const correctCount = state.questions.length - wrongCount;

    const filteredQuestions = state.questions.filter((q) => {
      const ev = r.perQuestion[q.id];
      if (state.reviewFilter === "wrong") return !ev.isFullCorrect;
      if (state.reviewFilter === "correct") return ev.isFullCorrect;
      return true;
    });

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6">
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="space-y-2">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                <span>✅ Đã hoàn thành bài làm</span>
                ${r.rank ? `<span>• Hạng hiện tại: #${r.rank}</span>` : ""}
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
                ${r.score10} <span class="text-base font-semibold text-slate-500">/ 10 điểm</span>
              </h1>
              <p class="text-sm text-slate-600 dark:text-slate-400">
                Đúng <strong>${r.correct}/${r.total} ý</strong> • Thời gian: <strong class="font-mono">${formatTimeCompact(r.timeMs)}</strong>
              </p>
            </div>

            <div class="flex flex-wrap gap-2.5">
              <button onclick="window.__app.openManualLbModal(true)" class="px-4 py-2.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-sm font-semibold hover:bg-amber-100 dark:hover:bg-amber-950/70 transition-colors">
                🏆 Xem Bảng Xếp Hạng
              </button>
              <button onclick="window.__app.copyAchievement()" class="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                📋 Copy thành tích
              </button>
              ${
                wrongCount > 0
                  ? `<button onclick="window.__app.retryWrongQuestions()" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-sm transition-colors">
                      🔁 Làm lại ${wrongCount} câu sai
                    </button>`
                  : ""
              }
              <button onclick="window.__app.goHome()" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors">
                🏠 Về trang chủ
              </button>
            </div>
          </div>

          ${
            r.byLesson.length > 1
              ? `
              <div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Thống kê theo từng bài</h3>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  ${r.byLesson
                    .map((b) => {
                      const pct = Math.round((b.correct / Math.max(1, b.total)) * 100);
                      return `
                        <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
                          <div class="text-xs font-bold text-slate-700 dark:text-slate-300">${escapeHtml(b.name)}</div>
                          <div class="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5">${b.correct}/${b.total}</div>
                          <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 mt-1.5 overflow-hidden">
                            <div class="h-full ${pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500"}" style="width: ${pct}%"></div>
                          </div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            `
              : ""
          }
        </div>

        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-slate-100">📝 Chi tiết Đúng / Sai để học lại</h2>
            <div class="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
              <button
                onclick="window.__app.setReviewFilter('all')"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  state.reviewFilter === "all" ? "bg-white dark:bg-slate-900 shadow-xs text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"
                }"
              >
                Tất cả (${state.questions.length})
              </button>
              <button
                onclick="window.__app.setReviewFilter('wrong')"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  state.reviewFilter === "wrong" ? "bg-white dark:bg-slate-900 shadow-xs text-rose-600 dark:text-rose-400" : "text-slate-600 dark:text-slate-400"
                }"
              >
                Câu sai (${wrongCount})
              </button>
              <button
                onclick="window.__app.setReviewFilter('correct')"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  state.reviewFilter === "correct" ? "bg-white dark:bg-slate-900 shadow-xs text-emerald-600 dark:text-emerald-400" : "text-slate-600 dark:text-slate-400"
                }"
              >
                Câu đúng (${correctCount})
              </button>
            </div>
          </div>

          ${
            filteredQuestions.length === 0
              ? `<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">Không có câu nào trong mục lọc này 🎉</div>`
              : filteredQuestions
                  .map((q) => {
                    const origIdx = state.questions.findIndex((x) => x.id === q.id);
                    const ev = r.perQuestion[q.id];
                    const userAns = state.answers[q.id];
                    const statusBadge = ev.isFullCorrect
                      ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">✓ Đúng</span>`
                      : ev.isUnanswered
                      ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">Chưa làm</span>`
                      : `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">✗ Sai (${ev.correct}/${ev.total})</span>`;

                    return `
                      <div class="rounded-2xl border ${
                        ev.isFullCorrect
                          ? "border-emerald-200 dark:border-emerald-900/60"
                          : "border-rose-200 dark:border-rose-900/60"
                      } bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-bold">Câu ${origIdx + 1}</span>
                            <span class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(q.lessonName)} • ${escapeHtml(q.numberLabel)}</span>
                          </div>
                          ${statusBadge}
                        </div>

                        <div class="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                          ${formatRichText(q.question)}
                        </div>

                        ${q.hasPasswordMockup ? renderPasswordMockup() : ""}

                        ${
                          q.type === "mcq"
                            ? `
                            <div class="space-y-2">
                              ${Object.entries(q.options)
                                .map(([optKey, optVal]) => {
                                  const isCorrectOpt = optKey === q.answer;
                                  const isChosen = optKey === userAns;
                                  let cls = "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300";
                                  let tag = "";
                                  if (isCorrectOpt) {
                                    cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium";
                                    tag = `<span class="ml-auto text-xs font-bold text-emerald-700 dark:text-emerald-300">Đáp án đúng</span>`;
                                  } else if (isChosen && !isCorrectOpt) {
                                    cls = "border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                                    tag = `<span class="ml-auto text-xs font-bold text-rose-700 dark:text-rose-300">Bạn chọn</span>`;
                                  }
                                  return `
                                    <div class="flex items-center gap-2.5 p-3 rounded-xl border text-sm ${cls}">
                                      <span class="font-bold">${optKey}.</span>
                                      <span>${formatRichText(optVal)}</span>
                                      ${tag}
                                    </div>
                                  `;
                                })
                                .join("")}
                            </div>
                          `
                            : `
                            <div class="space-y-2">
                              ${q.statements
                                .map((s) => {
                                  const chosen = userAns && typeof userAns === "object" ? userAns[s.key] : undefined;
                                  const isOk = chosen === s.answer;
                                  return `
                                    <div class="p-3 rounded-xl border ${
                                      isOk
                                        ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30"
                                        : "border-rose-300 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30"
                                    } flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                                      <div>
                                        <span class="font-bold mr-1">${s.key})</span>
                                        <span>${formatRichText(s.text)}</span>
                                      </div>
                                      <div class="flex items-center gap-2 shrink-0 text-xs font-semibold">
                                        <span class="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                                          Chọn: ${chosen === true ? "Đúng" : chosen === false ? "Sai" : "Trống"}
                                        </span>
                                        <span class="px-2 py-0.5 rounded ${
                                          s.answer ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                                        }">
                                          Đáp án: ${s.answer ? "Đúng" : "Sai"}
                                        </span>
                                      </div>
                                    </div>
                                  `;
                                })
                                .join("")}
                            </div>
                          `
                        }

                        <div class="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                          <span class="font-bold">💡 Giải thích: </span>
                          <span>${formatRichText(q.explanation || "")}</span>
                        </div>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>
      </main>
    `;
  }

  function renderLeaderboardModal() {
    const isAuto = state.showSubmitLbModal;
    const isManual = state.showManualLbModal;
    if (!isAuto && !isManual) return "";

    const r = state.result;
    const closeFn = isAuto ? "window.__app.closeSubmitLbModal()" : "window.__app.openManualLbModal(false)";

    return `
      <div class="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4" onclick="${closeFn}">
        <div class="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                🏆 Bảng Xếp Hạng Top 1
              </h3>
              ${
                r
                  ? `<p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Kết quả của bạn: <strong class="text-indigo-600 dark:text-indigo-400">${r.score10}/10</strong> (${r.correct}/${r.total} ý) • <strong class="font-mono">${formatTimeCompact(r.timeMs)}</strong>${r.rank ? ` • <strong>Hạng #${r.rank}</strong>` : ""}
                    </p>`
                  : ""
              }
            </div>
            <button onclick="${closeFn}" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700">
              Đóng
            </button>
          </div>

          ${
            isAuto
              ? `<div class="text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-lg px-3 py-2 flex items-center justify-between">
                  <span>⏳ Tự động ẩn sau 2 giây để bạn xem đáp án đúng/sai...</span>
                </div>`
              : ""
          }

          <div class="overflow-y-auto flex-1">
            ${renderLeaderboardTable(15, true)}
          </div>
        </div>
      </div>
    `;
  }

  function renderSetupModal() {
    if (!state.setupModalOpen) return "";
    return `
      <div class="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4" onclick="window.__app.openSetupModal(false)">
        <div class="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl space-y-4" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">⚙️ Bật Bảng Xếp Hạng Online chung</h3>
            <button onclick="window.__app.openSetupModal(false)" class="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">Đóng</button>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Bạn có thể dùng file <code class="code-pill">google-apps-script.gs</code> để kết nối Google Sheets riêng nếu cần.
          </p>
          <div class="pt-2 flex justify-end">
            <button onclick="window.__app.openSetupModal(false)" class="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700">Đã hiểu</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderToast() {
    if (!state.toast) return "";
    const color =
      state.toast.type === "error"
        ? "bg-rose-600 text-white"
        : state.toast.type === "success"
        ? "bg-emerald-600 text-white"
        : "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900";
    return `
      <div class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-lg ${color}">
        ${escapeHtml(state.toast.message)}
      </div>
    `;
  }

  function render() {
    const appEl = document.getElementById("app");
    if (!appEl) return;
    let content = renderHeader();
    if (state.view === "home") content += renderHome();
    else if (state.view === "quiz") content += renderQuiz();
    else if (state.view === "results") content += renderResults();
    content += renderLeaderboardModal();
    content += renderSetupModal();
    content += renderToast();
    appEl.innerHTML = content;
  }

  window.__app = {
    toggleTheme,
    syncInputsToPlayer,
    saveLoginProfile,
    startEditProfile,
    startQuiz,
    resumeDraft,
    clearDraftAndRefresh: () => {
      clearDraft();
      render();
    },
    setMcqAnswer,
    setTfAnswer,
    refreshQuestionCard: () => render(),
    submitQuiz,
    fetchLeaderboard,
    closeSubmitLbModal,
    openManualLbModal: (open) => {
      state.showManualLbModal = open;
      render();
    },
    copyAchievement,
    retryWrongQuestions: () => {
      if (!state.result || state.result.wrongQuestions.length === 0) return;
      startQuiz("retry", null, [...state.result.wrongQuestions]);
    },
    setReviewFilter: (filter) => {
      state.reviewFilter = filter;
      render();
    },
    toggleMobileNav: () => {
      state.mobileNavOpen = !state.mobileNavOpen;
      render();
    },
    openSetupModal: (open) => {
      state.setupModalOpen = open;
      render();
    },
    confirmExitQuiz: () => {
      if (window.confirm("Bạn muốn thoát về trang chủ? Tiến độ đang làm vẫn được lưu tạm.")) {
        stopTimer();
        saveDraft();
        state.view = "home";
        render();
      }
    },
    goHome: () => {
      if (state.view === "quiz") {
        window.__app.confirmExitQuiz();
        return;
      }
      state.showSubmitLbModal = false;
      state.showManualLbModal = false;
      state.view = "home";
      render();
    }
  };

  applyTheme();
  render();
  fetchLeaderboard();
})();
