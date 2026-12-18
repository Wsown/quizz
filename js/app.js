/**
 * ============================================================================
 * MATH QUIZ LỚP 1–12 — LOGIC CHÍNH (app.js)
 * ============================================================================
 * Hỗ trợ 2 vai trò:
 * 1. HỌC SINH: Chỉ cần điền Họ và tên -> Chọn Lớp (1..12) -> Chọn bài Quiz theo
 *    Chương (Quiz Bài 1, 2..., Tổng kết chương) hoặc Quiz tổng hợp nhiều chương
 *    -> Làm bài (có Meme & Giải thích KaTeX sau mỗi câu) -> Xem kết quả.
 * 2. GIA SƯ: Đăng nhập bằng tài khoản -> Quản lý Lớp 1..12, thêm/sửa Chương & Bài,
 *    tích chọn câu hỏi phù hợp từ ngân hàng hoặc tự thêm câu hỏi mới, đặt số lượng
 *    câu hỏi cho mỗi bài, xem kết quả học sinh và xuất file questions.js.
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "mathquiz_theme_v2",
    SOUND: "mathquiz_sound_v2",
    LEGACY_DB: "mathquiz_db_v2",
    DB_DELTA: "mathquiz_db_delta_v4",
    TUTOR_AUTH: "mathquiz_tutor_auth_v2",
    RESULTS: "mathquiz_results_v2",
    LAST_STUDENT: "mathquiz_last_student_v2",
    SESSION: "mathquiz_active_session_v2"
  };

  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const PICKER_PAGE_SIZE = 20;

  // ==================== TRẠNG THÁI ỨNG DỤNG ====================
  const state = {
    db: null, // { version, grades: [...], questionBank: [...] }
    questionMap: new Map(),
    defaultBankJsonMap: new Map(),
    memes: window.MEMES_DATA || { correct: [], wrong: [] },

    // Phiên đăng nhập hiện tại: null | { role: "student" | "tutor", name: string }
    currentUser: null,

    // Cài đặt giao diện & âm thanh
    theme: "light",
    soundEnabled: true,

    // Học sinh chọn lớp (mặc định Lớp 7 vì đã có sẵn ngân hàng phong phú)
    studentGrade: 7,

    // Gia sư quản lý
    tutorGrade: 7,
    tutorTab: "quizzes", // "quizzes" | "bank" | "results"
    editingTarget: null, // { type: "lesson" | "summary" | "multi", chapterId?, quizId }
    pickerPage: 1,
    lastFocusedMathInput: null,
    returnToQuizAfterAddQuestion: false,

    // Phiên làm bài Quiz hiện tại
    activeQuizMeta: null, // { quizId, title, grade, subtitle, isPreview }
    sessionQuestions: [],
    lastBaseQuestions: [],
    lastQuizOptions: { shuffleQuestions: true, shuffleOptions: true },
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    answered: false,
    isReviewWrongMode: false,
    wrongAnswers: [],

    // Tránh lặp lại ngay meme vừa hiện
    lastMemeIndex: {
      correct: -1,
      wrong: -1
    }
  };

  // ==================== THAM CHIẾU DOM ====================
  const $ = (id) => document.getElementById(id);

  const els = {
    // Topbar
    brandHomeBtn: $("brand-home-btn"),
    userBadge: $("user-badge"),
    userBadgeIcon: $("user-badge-icon"),
    userBadgeName: $("user-badge-name"),
    btnLogout: $("btn-logout"),
    soundToggle: $("sound-toggle"),
    soundIcon: $("sound-icon"),
    soundLabel: $("sound-label"),
    themeToggle: $("theme-toggle"),
    themeIcon: $("theme-icon"),
    themeLabel: $("theme-label"),

    // Screens
    screenAuth: $("screen-auth"),
    screenStudent: $("screen-student"),
    screenTutor: $("screen-tutor"),
    screenQuiz: $("screen-quiz"),
    screenResult: $("screen-result"),

    // Auth
    formStudentEnter: $("form-student-enter"),
    inputStudentName: $("input-student-name"),
    studentAuthError: $("student-auth-error"),
    formTutorLogin: $("form-tutor-login"),
    inputTutorUser: $("input-tutor-user"),
    inputTutorPass: $("input-tutor-pass"),
    tutorAuthError: $("tutor-auth-error"),

    // Student View
    studentWelcomeTitle: $("student-welcome-title"),
    stuStatSessions: $("stu-stat-sessions"),
    stuStatBest: $("stu-stat-best"),
    stuStatStreak: $("stu-stat-streak"),
    studentGradeGrid: $("student-grade-grid"),
    studentGradeHeading: $("student-grade-heading"),
    studentGradeSummary: $("student-grade-summary"),
    studentCurriculumBody: $("student-curriculum-body"),
    studentHistoryCard: $("student-history-card"),
    studentHistoryList: $("student-history-list"),

    // Tutor View
    btnExportQuestionsJs: $("btn-export-questions-js"),
    tutorGradeGrid: $("tutor-grade-grid"),
    tutorPanelQuizzes: $("tutor-panel-quizzes"),
    tutorPanelBank: $("tutor-panel-bank"),
    tutorPanelResults: $("tutor-panel-results"),
    tutorTreeGradeTitle: $("tutor-tree-grade-title"),
    btnAddChapter: $("btn-add-chapter"),
    btnAddMultiQuiz: $("btn-add-multi-quiz"),
    tutorTreeList: $("tutor-tree-list"),

    // Tutor Quiz Editor
    tutorEditorEmpty: $("tutor-editor-empty"),
    tutorEditorContent: $("tutor-editor-content"),
    editorQuizTypeBadge: $("editor-quiz-type-badge"),
    editorQuizHeading: $("editor-quiz-heading"),
    btnPreviewQuiz: $("btn-preview-quiz"),
    btnDeleteQuiz: $("btn-delete-quiz"),
    editorQuizTitle: $("editor-quiz-title"),
    editorQuizLimit: $("editor-quiz-limit"),
    editorQuizEnabled: $("editor-quiz-enabled"),
    editorQuizShuffleQ: $("editor-quiz-shuffle-q"),
    editorQuizShuffleOpt: $("editor-quiz-shuffle-opt"),
    editorMultiChaptersBox: $("editor-multi-chapters-box"),
    editorMultiChaptersList: $("editor-multi-chapters-list"),
    editorSelectionSummary: $("editor-selection-summary"),
    btnQuickAddQuestion: $("btn-quick-add-question"),
    btnSaveQuizConfig: $("btn-save-quiz-config"),
    pickerFilterScope: $("picker-filter-scope"),
    pickerSearchInput: $("picker-search-input"),
    btnPickRandom: $("btn-pick-random"),
    btnSelectAllFiltered: $("btn-select-all-filtered"),
    btnUnselectAllFiltered: $("btn-unselect-all-filtered"),
    pickerQuestionList: $("picker-question-list"),
    pickerPagination: $("picker-pagination"),
    btnPickerPrev: $("btn-picker-prev"),
    pickerPageInfo: $("picker-page-info"),
    btnPickerNext: $("btn-picker-next"),

    // Tutor Question Form (Tab 2)
    qformHeading: $("qform-heading"),
    btnQformReset: $("btn-qform-reset"),
    formQuestionEditor: $("form-question-editor"),
    qformEditId: $("qform-edit-id"),
    qformGrade: $("qform-grade"),
    qformChapter: $("qform-chapter"),
    qformLesson: $("qform-lesson"),
    qformQuestion: $("qform-question"),
    qformOpt0: $("qform-opt-0"),
    qformOpt1: $("qform-opt-1"),
    qformOpt2: $("qform-opt-2"),
    qformOpt3: $("qform-opt-3"),
    qformExplanation: $("qform-explanation"),
    qformLivePreview: $("qform-live-preview"),
    btnQformSubmit: $("btn-qform-submit"),

    // Tutor Results & Settings (Tab 3)
    btnClearAllResults: $("btn-clear-all-results"),
    tutorAllResultsList: $("tutor-all-results-list"),
    btnExportJs2: $("btn-export-js-2"),
    btnExportJson: $("btn-export-json"),
    inputImportJson: $("input-import-json"),
    btnResetDefaultDb: $("btn-reset-default-db"),
    formChangeTutorPwd: $("form-change-tutor-pwd"),
    inputNewTutorUser: $("input-new-tutor-user"),
    inputNewTutorPass: $("input-new-tutor-pass"),

    // Quiz View
    btnQuitQuiz: $("btn-quit-quiz"),
    quizProgressText: $("quiz-progress-text"),
    quizActiveTitle: $("quiz-active-title"),
    quizReviewBadge: $("quiz-review-badge"),
    quizScore: $("quiz-score"),
    quizStreak: $("quiz-streak"),
    streakPill: $("streak-pill"),
    progressTrack: $("progress-track"),
    progressFill: $("progress-fill"),
    questionTopic: $("question-topic"),
    questionText: $("question-text"),
    optionsGrid: $("options-grid"),

    // Feedback (Meme & Giải thích)
    feedbackCard: $("feedback-card"),
    feedbackStatusBadge: $("feedback-status-badge"),
    feedbackPoints: $("feedback-points"),
    memeImage: $("meme-image"),
    memeSvgFallback: $("meme-svg-fallback"),
    memeCaption: $("meme-caption"),
    explanationContent: $("explanation-content"),
    btnNextQuestion: $("btn-next-question"),
    btnNextLabel: $("btn-next-label"),

    // Result View
    resultRankPill: $("result-rank-pill"),
    resultNewRecord: $("result-new-record"),
    resultRankTitle: $("result-rank-title"),
    resultSubtitle: $("result-subtitle"),
    resScore: $("res-score"),
    resPercent: $("res-percent"),
    resCorrect: $("res-correct"),
    resStreak: $("res-streak"),
    resultMemeImage: $("result-meme-image"),
    resultMemeSvgFallback: $("result-meme-svg-fallback"),
    resultMemeCaption: $("result-meme-caption"),
    btnRetryWrong: $("btn-retry-wrong"),
    wrongCountBtn: $("wrong-count-btn"),
    btnReplaySame: $("btn-replay-same"),
    btnBackDashboard: $("btn-back-dashboard"),
    btnBackDashboardLabel: $("btn-back-dashboard-label"),
    reviewSectionTitle: $("review-section-title"),
    reviewSectionHint: $("review-section-hint"),
    wrongList: $("wrong-list"),

    confettiCanvas: $("confetti-canvas")
  };

  // ==================== ÂM THANH (WEB AUDIO API) ====================
  const SoundFX = {
    ctx: null,

    ensureContext() {
      if (!state.soundEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    playTone(freq, startOffset, duration, type = "sine", peakGain = 0.12) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },

    correct(streak = 1) {
      const boost = Math.min(streak - 1, 6) * 28;
      this.playTone(587.33 + boost, 0, 0.14, "triangle", 0.13);
      this.playTone(880 + boost, 0.09, 0.22, "sine", 0.13);
    },

    wrong() {
      this.playTone(230, 0, 0.15, "sawtooth", 0.065);
      this.playTone(175, 0.11, 0.22, "sawtooth", 0.06);
    },

    celebrate() {
      [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) => {
        this.playTone(n, idx * 0.085, 0.28, "triangle", 0.12);
      });
    },

    click() {
      this.playTone(460, 0, 0.045, "sine", 0.045);
    }
  };

  // ==================== PHÁO GIẤY NHẸ (CONFETTI CANVAS) ====================
  const Confetti = {
    particles: [],
    rafId: null,
    colors: ["#2A9D8F", "#10B981", "#34D399", "#F59E0B", "#FB7185", "#38BDF8"],

    resize() {
      const c = els.confettiCanvas;
      if (!c) return;
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    },

    burst(count = 55) {
      const c = els.confettiCanvas;
      if (!c) return;
      this.resize();
      const cx = c.width / 2;
      const cy = Math.min(c.height * 0.35, 260);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 7.5;
        this.particles.push({
          x: cx + (Math.random() - 0.5) * 140,
          y: cy + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          size: 5 + Math.random() * 5,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 12,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.01
        });
      }
      if (!this.rafId) this.loop();
    },

    loop() {
      const c = els.confettiCanvas;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, c.width, c.height);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > c.height + 20) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(() => this.loop());
      } else {
        ctx.clearRect(0, 0, c.width, c.height);
        this.rafId = null;
      }
    }
  };

  // ==================== TIỆN ÍCH CHUỖI & KATEX ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath(targetEl, attempt = 0) {
    if (!targetEl) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(targetEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (err) {
        console.warn("Lỗi render KaTeX:", err);
      }
    } else if (attempt < 25) {
      setTimeout(() => renderMath(targetEl, attempt + 1), 100);
    }
  }

  /**
   * Gán văn bản có hỗ trợ in đậm **...** và công thức Toán KaTeX an toàn
   */
  function setFormattedMathText(el, rawText) {
    if (!el) return;
    const escaped = escapeHtml(rawText || "");
    const withBold = escaped.replace(/\*\*([^*\n$]+)\*\*/g, "<strong>$1</strong>");
    el.innerHTML = withBold;
    renderMath(el);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function uid(prefix = "id") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  // ==================== DỮ LIỆU CƠ SỞ & LƯU TRỮ ====================
  function cloneDefaultDB() {
    const base = window.DEFAULT_QUIZ_DB || { version: 2, grades: [], questionBank: [] };
    return JSON.parse(JSON.stringify(base));
  }

  function normalizeDB(db) {
    if (!db || typeof db !== "object") db = cloneDefaultDB();
    if (!Array.isArray(db.questionBank)) db.questionBank = [];
    if (!Array.isArray(db.grades)) db.grades = [];

    // Đảm bảo đủ Lớp 1 -> Lớp 12
    const byGrade = new Map(db.grades.map((g) => [Number(g.grade), g]));
    const normalizedGrades = [];
    for (let g = 1; g <= 12; g++) {
      const existing = byGrade.get(g) || {
        grade: g,
        name: `Lớp ${g}`,
        subtitle: "",
        chapters: [],
        multiChapterQuizzes: []
      };
      existing.grade = g;
      existing.name = existing.name || `Lớp ${g}`;
      if (!Array.isArray(existing.chapters)) existing.chapters = [];
      if (!Array.isArray(existing.multiChapterQuizzes)) existing.multiChapterQuizzes = [];

      existing.chapters.forEach((ch) => {
        if (!Array.isArray(ch.lessons)) ch.lessons = [];
        ch.lessons.forEach((ls) => {
          if (!Array.isArray(ls.questionIds)) ls.questionIds = [];
          ls.questionLimit = Number(ls.questionLimit) || 0;
          if (ls.shuffleQuestions === undefined) ls.shuffleQuestions = true;
          if (ls.shuffleOptions === undefined) ls.shuffleOptions = true;
          if (ls.enabled === undefined) ls.enabled = true;
        });
        if (!ch.summaryQuiz) {
          ch.summaryQuiz = {
            id: `${ch.id}_sum`,
            title: `Tổng kết ${ch.title}`,
            questionIds: [],
            questionLimit: 10,
            shuffleQuestions: true,
            shuffleOptions: true,
            enabled: true
          };
        } else {
          if (!Array.isArray(ch.summaryQuiz.questionIds)) ch.summaryQuiz.questionIds = [];
          ch.summaryQuiz.questionLimit = Number(ch.summaryQuiz.questionLimit) || 0;
          if (ch.summaryQuiz.shuffleQuestions === undefined) ch.summaryQuiz.shuffleQuestions = true;
          if (ch.summaryQuiz.shuffleOptions === undefined) ch.summaryQuiz.shuffleOptions = true;
          if (ch.summaryQuiz.enabled === undefined) ch.summaryQuiz.enabled = true;
        }
      });

      existing.multiChapterQuizzes.forEach((mq) => {
        if (!Array.isArray(mq.chapterIds)) mq.chapterIds = [];
        if (!Array.isArray(mq.questionIds)) mq.questionIds = [];
        mq.questionLimit = Number(mq.questionLimit) || 0;
        if (mq.shuffleQuestions === undefined) mq.shuffleQuestions = true;
        if (mq.shuffleOptions === undefined) mq.shuffleOptions = true;
        if (mq.enabled === undefined) mq.enabled = true;
      });

      normalizedGrades.push(existing);
    }
    db.grades = normalizedGrades;
    return db;
  }

  function rebuildQuestionMap() {
    state.questionMap = new Map(state.db.questionBank.map((q) => [q.id, q]));
  }

  function ensureDefaultBankCache() {
    if (state.defaultBankJsonMap.size > 0) return;
    const base = window.DEFAULT_QUIZ_DB;
    if (base && Array.isArray(base.questionBank)) {
      base.questionBank.forEach((q) => {
        state.defaultBankJsonMap.set(q.id, JSON.stringify(q));
      });
    }
  }

  function loadDB() {
    ensureDefaultBankCache();
    // Dọn khóa localStorage cũ dung lượng lớn nếu có
    try {
      localStorage.removeItem(STORAGE_KEYS.LEGACY_DB);
    } catch {}

    const defDB = cloneDefaultDB();
    const defVersion = Number(defDB.version) || 4;

    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DB_DELTA);
      if (raw) {
        const delta = JSON.parse(raw);
        if (delta && Number(delta.version) === defVersion) {
          const deletedSet = new Set(Array.isArray(delta.deletedIds) ? delta.deletedIds : []);
          let bank = defDB.questionBank.filter((q) => !deletedSet.has(q.id));

          if (Array.isArray(delta.upsertedQuestions) && delta.upsertedQuestions.length > 0) {
            const upsertMap = new Map(delta.upsertedQuestions.map((q) => [q.id, q]));
            bank = bank.map((q) => (upsertMap.has(q.id) ? upsertMap.get(q.id) : q));
            const existingIds = new Set(bank.map((q) => q.id));
            delta.upsertedQuestions.forEach((q) => {
              if (!existingIds.has(q.id)) bank.push(q);
            });
          }

          return normalizeDB({
            version: defVersion,
            grades: Array.isArray(delta.grades) ? delta.grades : defDB.grades,
            questionBank: bank
          });
        }
      }
    } catch (e) {
      console.warn("Không thể đọc bản lưu delta:", e);
    }

    return normalizeDB(defDB);
  }

  function saveDB() {
    ensureDefaultBankCache();
    rebuildQuestionMap();
    try {
      const upsertedQuestions = [];
      const currentIds = new Set();

      state.db.questionBank.forEach((q) => {
        currentIds.add(q.id);
        const defJson = state.defaultBankJsonMap.get(q.id);
        if (!defJson || defJson !== JSON.stringify(q)) {
          upsertedQuestions.push(q);
        }
      });

      const deletedIds = [];
      state.defaultBankJsonMap.forEach((_val, id) => {
        if (!currentIds.has(id)) deletedIds.push(id);
      });

      const delta = {
        version: state.db.version || 4,
        grades: state.db.grades,
        upsertedQuestions,
        deletedIds
      };
      localStorage.setItem(STORAGE_KEYS.DB_DELTA, JSON.stringify(delta));
    } catch (e) {
      console.warn("Không thể lưu DB vào localStorage:", e);
    }
  }

  function getTutorCredentials() {
    const def = window.TUTOR_DEFAULT_AUTH || { username: "giasu", password: "123456" };
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TUTOR_AUTH);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.username && parsed.password) return parsed;
      }
    } catch {}
    return { username: def.username, password: def.password };
  }

  function saveTutorCredentials(username, password) {
    try {
      localStorage.setItem(STORAGE_KEYS.TUTOR_AUTH, JSON.stringify({ username, password }));
    } catch {}
  }

  function loadResults() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.RESULTS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveResultEntry(entry) {
    const list = loadResults();
    list.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(list.slice(0, 120)));
    } catch {}
  }

  function getGradeObj(gradeNum) {
    return state.db.grades.find((g) => Number(g.grade) === Number(gradeNum));
  }

  function getQuestionMap() {
    if (state.questionMap.size !== state.db.questionBank.length) {
      rebuildQuestionMap();
    }
    return state.questionMap;
  }

  /**
   * Trả về danh sách câu hỏi hợp lệ thực sự của một bài Quiz
   */
  function resolveQuizPool(quizObj) {
    if (!quizObj || !Array.isArray(quizObj.questionIds)) return [];
    const qMap = getQuestionMap();
    return quizObj.questionIds.map((id) => qMap.get(id)).filter(Boolean);
  }

  function getEffectiveQuestionCount(quizObj) {
    const poolLen = resolveQuizPool(quizObj).length;
    if (poolLen === 0) return 0;
    const limit = Number(quizObj.questionLimit) || 0;
    return limit > 0 ? Math.min(limit, poolLen) : poolLen;
  }

  function countPlayableQuizzesInGrade(gradeObj) {
    let quizCount = 0;
    let questionCount = state.db.questionBank.filter((q) => Number(q.grade) === Number(gradeObj.grade)).length;

    gradeObj.chapters.forEach((ch) => {
      ch.lessons.forEach((ls) => {
        if (ls.enabled && resolveQuizPool(ls).length > 0) quizCount++;
      });
      if (ch.summaryQuiz && ch.summaryQuiz.enabled && resolveQuizPool(ch.summaryQuiz).length > 0) {
        quizCount++;
      }
    });
    gradeObj.multiChapterQuizzes.forEach((mq) => {
      if (mq.enabled && resolveQuizPool(mq).length > 0) quizCount++;
    });

    return { quizCount, questionCount, chapterCount: gradeObj.chapters.length };
  }

  // ==================== MEME & SVG FALLBACK ====================
  function buildFallbackMemeSvg(meme, isCorrect) {
    const bg = Array.isArray(meme.fallbackBg) && meme.fallbackBg.length === 2
      ? meme.fallbackBg
      : isCorrect
        ? ["#D1FAE5", "#A7F3D0"]
        : ["#FFE4E6", "#FECDD3"];
    const accent = meme.fallbackAccent || (isCorrect ? "#059669" : "#E11D48");
    const emoji = escapeHtml(meme.fallbackEmoji || (isCorrect ? "🎉🧠" : "🤨📖"));
    const title = escapeHtml(meme.fallbackTitle || (isCorrect ? "CHÍNH XÁC!" : "XEM LẠI NHA!"));
    const badge = isCorrect ? "MATH MEME • CORRECT" : "MATH MEME • RETRY";
    const gradId = `bgGrad_${isCorrect ? "ok" : "no"}_${Math.random().toString(36).slice(2, 8)}`;

    return `
      <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${bg[0]}" />
            <stop offset="100%" stop-color="${bg[1]}" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#${gradId})" />
        <circle cx="48" cy="48" r="56" fill="${accent}" opacity="0.10" />
        <circle cx="355" cy="255" r="70" fill="${accent}" opacity="0.10" />
        <rect x="112" y="24" width="176" height="28" rx="14" fill="#FFFFFF" opacity="0.88" />
        <text x="200" y="42" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="${accent}" letter-spacing="0.8">${badge}</text>
        <text x="200" y="158" text-anchor="middle" font-size="78">${emoji}</text>
        <rect x="28" y="216" width="344" height="52" rx="14" fill="#FFFFFF" opacity="0.92" />
        <text x="200" y="248" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="${accent}">${title}</text>
      </svg>
    `;
  }

  function pickRandomMeme(type) {
    const pool = Array.isArray(state.memes[type]) ? state.memes[type] : [];
    if (pool.length === 0) {
      return {
        image: "",
        caption: type === "correct" ? "Tuyệt vời! Em nhớ công thức rất chắc!" : "Không sao, đọc kỹ khung Ghi nhớ bên cạnh nhé!",
        fallbackEmoji: type === "correct" ? "🎉" : "📝",
        fallbackTitle: type === "correct" ? "CHUẨN RỒI!" : "ÔN LẠI NHÉ!"
      };
    }
    let idx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && idx === state.lastMemeIndex[type]) {
      idx = (idx + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length;
    }
    state.lastMemeIndex[type] = idx;
    return pool[idx];
  }

  function renderMemeVisual(imgEl, fallbackEl, captionEl, meme, isCorrect) {
    captionEl.textContent = meme.caption || "";
    const showFallback = () => {
      imgEl.classList.add("hidden");
      fallbackEl.innerHTML = buildFallbackMemeSvg(meme, isCorrect);
      fallbackEl.classList.remove("hidden");
    };
    if (!meme.image) {
      showFallback();
      return;
    }
    fallbackEl.classList.add("hidden");
    imgEl.classList.remove("hidden");
    imgEl.onerror = showFallback;
    imgEl.onload = () => {
      fallbackEl.classList.add("hidden");
      imgEl.classList.remove("hidden");
    };
    imgEl.src = meme.image;
  }

  // ==================== ĐIỀU HƯỚNG MÀN HÌNH & TOPBAR ====================
  function showScreen(name) {
    els.screenAuth.classList.toggle("active", name === "auth");
    els.screenStudent.classList.toggle("active", name === "student");
    els.screenTutor.classList.toggle("active", name === "tutor");
    els.screenQuiz.classList.toggle("active", name === "quiz");
    els.screenResult.classList.toggle("active", name === "result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateUserTopbar() {
    if (!state.currentUser) {
      els.userBadge.classList.add("hidden");
      return;
    }
    els.userBadge.classList.remove("hidden");
    if (state.currentUser.role === "tutor") {
      els.userBadgeIcon.textContent = "👨‍🏫";
      els.userBadgeName.textContent = `Gia sư (${state.currentUser.name})`;
    } else {
      els.userBadgeIcon.textContent = "🎒";
      els.userBadgeName.textContent = state.currentUser.name;
    }
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    els.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    els.themeLabel.textContent = state.theme === "dark" ? "Sáng" : "Tối";
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    } catch {}
  }

  function applySound(enabled) {
    state.soundEnabled = Boolean(enabled);
    els.soundIcon.textContent = state.soundEnabled ? "🔊" : "🔇";
    els.soundLabel.textContent = state.soundEnabled ? "Âm thanh" : "Đã tắt";
    els.soundToggle.classList.toggle("muted", !state.soundEnabled);
    try {
      localStorage.setItem(STORAGE_KEYS.SOUND, state.soundEnabled ? "on" : "off");
    } catch {}
  }

  function setSessionUser(user) {
    state.currentUser = user;
    try {
      if (user) {
        sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.SESSION);
      }
    } catch {}
    updateUserTopbar();
  }

  // ==================== KHÔNG GIAN HỌC SINH ====================
  function getStudentResults(studentName) {
    const normalized = String(studentName || "").trim().toLowerCase();
    return loadResults().filter(
      (r) => !r.isPreview && String(r.studentName || "").trim().toLowerCase() === normalized
    );
  }

  function renderStudentDashboard() {
    if (!state.currentUser || state.currentUser.role !== "student") return;
    const studentName = state.currentUser.name;
    els.studentWelcomeTitle.textContent = `Xin chào, ${studentName}! 👋`;

    const myResults = getStudentResults(studentName);
    const bestScore = myResults.reduce((m, r) => Math.max(m, Number(r.score) || 0), 0);
    const bestStreak = myResults.reduce((m, r) => Math.max(m, Number(r.maxStreak) || 0), 0);

    els.stuStatSessions.textContent = `${myResults.length} bài`;
    els.stuStatBest.textContent = `${bestScore} đ`;
    els.stuStatStreak.textContent = `🔥 ${bestStreak}`;

    // 1. Vẽ lưới Lớp 1 -> Lớp 12
    els.studentGradeGrid.innerHTML = "";
    state.db.grades.forEach((gObj) => {
      const info = countPlayableQuizzesInGrade(gObj);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grade-btn" +
        (info.quizCount > 0 ? " has-data" : "") +
        (state.studentGrade === gObj.grade ? " active" : "");

      const metaText = info.quizCount > 0
        ? `${info.chapterCount} chương • ${info.questionCount} câu`
        : "Chưa có bài";

      btn.innerHTML = `
        <strong>Lớp ${gObj.grade}</strong>
        <span class="grade-meta-pill">${escapeHtml(metaText)}</span>
      `;
      btn.addEventListener("click", () => {
        SoundFX.click();
        state.studentGrade = gObj.grade;
        renderStudentDashboard();
      });
      els.studentGradeGrid.appendChild(btn);
    });

    // 2. Vẽ cây Chương -> Bài / Tổng kết chương & Quiz tổng hợp nhiều chương
    renderStudentCurriculum(myResults);

    // 3. Lịch sử làm bài của học sinh này
    if (myResults.length > 0) {
      els.studentHistoryCard.classList.remove("hidden");
      els.studentHistoryList.innerHTML = "";
      myResults.slice(0, 8).forEach((item) => {
        const li = document.createElement("li");
        li.className = "history-item";
        li.innerHTML = `
          <div class="history-meta">
            <span class="topic-badge">Lớp ${item.grade}</span>
            <span class="history-topic">${escapeHtml(item.quizTitle)}</span>
            <span>• Đúng ${item.correct}/${item.total} (${item.percent}%)</span>
            <span class="history-date">${escapeHtml(item.date)}</span>
          </div>
          <span class="history-score">${item.score} điểm</span>
        `;
        els.studentHistoryList.appendChild(li);
      });
    } else {
      els.studentHistoryCard.classList.add("hidden");
    }
  }

  function renderStudentCurriculum(myResults) {
    const gradeObj = getGradeObj(state.studentGrade);
    const info = countPlayableQuizzesInGrade(gradeObj);
    els.studentGradeHeading.textContent = `2. Danh sách bài tập — Lớp ${gradeObj.grade}`;
    els.studentGradeSummary.textContent = info.quizCount > 0
      ? `${info.chapterCount} chương • ${info.quizCount} bài trắc nghiệm sẵn sàng`
      : "Lớp này hiện chưa có bài tập nào được mở";

    els.studentCurriculumBody.innerHTML = "";

    if (info.quizCount === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `
        <span class="empty-emoji">📭</span>
        <p><strong>Lớp ${gradeObj.grade}</strong> hiện chưa có bài tập nào.</p>
        <p class="muted-hint">Em hãy chọn <strong>Lớp 7</strong> hoặc <strong>Lớp 11</strong> (hoặc nhờ Gia sư mở thêm bài tập cho Lớp ${gradeObj.grade}) nhé!</p>
      `;
      els.studentCurriculumBody.appendChild(empty);
      return;
    }

    // Tìm điểm cao nhất của học sinh theo quizId
    const bestByQuiz = new Map();
    myResults.forEach((r) => {
      const prev = bestByQuiz.get(r.quizId);
      if (!prev || r.percent > prev.percent || (r.percent === prev.percent && r.score > prev.score)) {
        bestByQuiz.set(r.quizId, r);
      }
    });

    const createQuizRow = (quizObj, rowClass, subtitlePrefix) => {
      const count = getEffectiveQuestionCount(quizObj);
      if (!quizObj.enabled || count === 0) return null;

      const row = document.createElement("div");
      row.className = `quiz-row ${rowClass}`;

      const best = bestByQuiz.get(quizObj.id);
      const bestHtml = best
        ? `<span class="best-record-tag">🏆 Đã đạt cao nhất: ${best.correct}/${best.total} (${best.percent}%)</span>`
        : `<span>Chưa làm</span>`;

      const infoDiv = document.createElement("div");
      infoDiv.className = "quiz-row-info";
      infoDiv.innerHTML = `
        <div class="quiz-row-title">${escapeHtml(quizObj.title)}</div>
        <div class="quiz-row-sub">
          <span>📝 ${subtitlePrefix} • <strong>${count} câu hỏi</strong></span>
          ${bestHtml}
        </div>
      `;

      const startBtn = document.createElement("button");
      startBtn.type = "button";
      startBtn.className = "btn btn-primary btn-sm";
      startBtn.innerHTML = `<span>${best ? "Làm lại" : "Làm bài"}</span><span aria-hidden="true">→</span>`;
      startBtn.addEventListener("click", () => {
        SoundFX.click();
        launchQuiz(quizObj, {
          grade: gradeObj.grade,
          subtitle: subtitlePrefix,
          isPreview: false
        });
      });

      row.appendChild(infoDiv);
      row.appendChild(startBtn);
      return row;
    };

    // A. Các Chương (Chương 1, 2, 3...)
    gradeObj.chapters.forEach((ch, cIdx) => {
      const lessonRows = [];
      ch.lessons.forEach((ls) => {
        const r = createQuizRow(ls, "lesson-row", ch.title);
        if (r) lessonRows.push(r);
      });
      const sumRow = ch.summaryQuiz
        ? createQuizRow(ch.summaryQuiz, "summary-row", `${ch.title} • Tổng kết chương`)
        : null;

      if (lessonRows.length === 0 && !sumRow) return;

      const block = document.createElement("div");
      block.className = "chapter-block";

      const headerBtn = document.createElement("button");
      headerBtn.type = "button";
      headerBtn.className = "chapter-header";
      headerBtn.innerHTML = `
        <div class="chapter-title-wrap">
          <span class="chapter-icon">C${cIdx + 1}</span>
          <div>
            <strong>${escapeHtml(ch.title)}</strong>
            <div class="muted-hint">${lessonRows.length} bài học${sumRow ? " + 1 bài Tổng kết chương" : ""}</div>
          </div>
        </div>
        <span class="chapter-chevron" aria-hidden="true">▼</span>
      `;
      headerBtn.addEventListener("click", () => {
        block.classList.toggle("collapsed");
      });

      const body = document.createElement("div");
      body.className = "chapter-body";
      lessonRows.forEach((r) => body.appendChild(r));
      if (sumRow) body.appendChild(sumRow);

      block.appendChild(headerBtn);
      block.appendChild(body);
      els.studentCurriculumBody.appendChild(block);
    });

    // B. Mục Quiz tổng hợp nhiều chương
    const multiRows = [];
    gradeObj.multiChapterQuizzes.forEach((mq) => {
      const r = createQuizRow(mq, "multi-row", `Tổng hợp nhiều chương • Lớp ${gradeObj.grade}`);
      if (r) multiRows.push(r);
    });

    if (multiRows.length > 0) {
      const multiBox = document.createElement("div");
      multiBox.className = "multi-section-box";
      multiBox.innerHTML = `
        <h4 class="multi-section-title">🌟 Quiz tổng hợp nhiều chương — Lớp ${gradeObj.grade}</h4>
      `;
      multiRows.forEach((r) => multiBox.appendChild(r));
      els.studentCurriculumBody.appendChild(multiBox);
    }
  }

  // ==================== BẢNG ĐIỀU KHIỂN GIA SƯ (TUTOR STUDIO) ====================
  function switchTutorTab(tabName) {
    state.tutorTab = tabName;
    document.querySelectorAll(".tutor-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    els.tutorPanelQuizzes.classList.toggle("active", tabName === "quizzes");
    els.tutorPanelBank.classList.toggle("active", tabName === "bank");
    els.tutorPanelResults.classList.toggle("active", tabName === "results");

    if (tabName === "quizzes") {
      renderTutorTree();
      renderTutorQuizEditor();
    } else if (tabName === "bank") {
      populateQuestionFormSelectors(state.tutorGrade);
      updateQuestionLivePreview();
    } else if (tabName === "results") {
      renderTutorResultsAndSettings();
    }
  }

  function renderTutorDashboard() {
    if (!state.currentUser || state.currentUser.role !== "tutor") return;

    // Vẽ thanh chọn lớp Lớp 1 -> Lớp 12
    els.tutorGradeGrid.innerHTML = "";
    state.db.grades.forEach((gObj) => {
      const qCount = state.db.questionBank.filter((q) => Number(q.grade) === gObj.grade).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grade-pill-sm" +
        (qCount > 0 ? " has-data" : "") +
        (state.tutorGrade === gObj.grade ? " active" : "");
      btn.textContent = qCount > 0 ? `Lớp ${gObj.grade} (${qCount})` : `Lớp ${gObj.grade}`;
      btn.addEventListener("click", () => {
        SoundFX.click();
        state.tutorGrade = gObj.grade;
        state.editingTarget = null;
        autoSelectFirstTargetInTutorGrade();
        renderTutorDashboard();
      });
      els.tutorGradeGrid.appendChild(btn);
    });

    switchTutorTab(state.tutorTab);
  }

  function autoSelectFirstTargetInTutorGrade() {
    const gObj = getGradeObj(state.tutorGrade);
    if (!gObj) return;
    if (gObj.chapters.length > 0) {
      const ch0 = gObj.chapters[0];
      if (ch0.lessons.length > 0) {
        state.editingTarget = { type: "lesson", chapterId: ch0.id, quizId: ch0.lessons[0].id };
        return;
      }
      if (ch0.summaryQuiz) {
        state.editingTarget = { type: "summary", chapterId: ch0.id, quizId: ch0.summaryQuiz.id };
        return;
      }
    }
    if (gObj.multiChapterQuizzes.length > 0) {
      state.editingTarget = { type: "multi", quizId: gObj.multiChapterQuizzes[0].id };
    }
  }

  function findEditingQuizObject() {
    const t = state.editingTarget;
    if (!t) return null;
    const gObj = getGradeObj(state.tutorGrade);
    if (!gObj) return null;

    if (t.type === "lesson") {
      const ch = gObj.chapters.find((c) => c.id === t.chapterId);
      if (!ch) return null;
      const quiz = ch.lessons.find((l) => l.id === t.quizId);
      return quiz ? { quiz, chapter: ch, gradeObj: gObj } : null;
    }
    if (t.type === "summary") {
      const ch = gObj.chapters.find((c) => c.id === t.chapterId);
      if (!ch || !ch.summaryQuiz) return null;
      return { quiz: ch.summaryQuiz, chapter: ch, gradeObj: gObj };
    }
    if (t.type === "multi") {
      const quiz = gObj.multiChapterQuizzes.find((m) => m.id === t.quizId);
      return quiz ? { quiz, chapter: null, gradeObj: gObj } : null;
    }
    return null;
  }

  function renderTutorTree() {
    const gObj = getGradeObj(state.tutorGrade);
    els.tutorTreeGradeTitle.textContent = `Cấu trúc Lớp ${gObj.grade}`;
    els.tutorTreeList.innerHTML = "";

    if (gObj.chapters.length === 0 && gObj.multiChapterQuizzes.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `<p>Lớp ${gObj.grade} chưa có chương nào. Hãy bấm <strong>+ Thêm Chương</strong> ở phía trên để bắt đầu tạo bài tập.</p>`;
      els.tutorTreeList.appendChild(empty);
      return;
    }

    // Các chương
    gObj.chapters.forEach((ch) => {
      const box = document.createElement("div");
      box.className = "tree-chapter";

      const top = document.createElement("div");
      top.className = "tree-chapter-top";
      top.innerHTML = `<span class="tree-chapter-title">${escapeHtml(ch.title)}</span>`;

      const actions = document.createElement("div");
      actions.className = "tree-chapter-actions";

      const btnAddLesson = document.createElement("button");
      btnAddLesson.type = "button";
      btnAddLesson.className = "icon-mini-btn";
      btnAddLesson.textContent = "+ Bài";
      btnAddLesson.title = "Thêm bài Quiz mới vào chương này";
      btnAddLesson.addEventListener("click", () => handleAddLesson(ch.id));

      const btnRenameCh = document.createElement("button");
      btnRenameCh.type = "button";
      btnRenameCh.className = "icon-mini-btn";
      btnRenameCh.textContent = "✏️";
      btnRenameCh.title = "Đổi tên chương";
      btnRenameCh.addEventListener("click", () => handleRenameChapter(ch.id));

      const btnDelCh = document.createElement("button");
      btnDelCh.type = "button";
      btnDelCh.className = "icon-mini-btn";
      btnDelCh.textContent = "🗑️";
      btnDelCh.title = "Xóa chương này";
      btnDelCh.addEventListener("click", () => handleDeleteChapter(ch.id));

      actions.appendChild(btnAddLesson);
      actions.appendChild(btnRenameCh);
      actions.appendChild(btnDelCh);
      top.appendChild(actions);

      const itemsDiv = document.createElement("div");
      itemsDiv.className = "tree-items";

      const createTreeBtn = (quiz, type, prefix) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = state.editingTarget && state.editingTarget.quizId === quiz.id;
        const poolCount = resolveQuizPool(quiz).length;
        const playCount = getEffectiveQuestionCount(quiz);

        btn.className = "tree-quiz-btn" +
          (isActive ? " active" : "") +
          (!quiz.enabled ? " is-disabled" : "");
        btn.innerHTML = `
          <span>${prefix} ${escapeHtml(quiz.title)}</span>
          <span class="tree-count-badge">${playCount}/${poolCount} câu</span>
        `;
        btn.addEventListener("click", () => {
          SoundFX.click();
          state.editingTarget = { type, chapterId: ch.id, quizId: quiz.id };
          state.pickerPage = 1;
          renderTutorTree();
          renderTutorQuizEditor();
        });
        return btn;
      };

      ch.lessons.forEach((ls) => {
        itemsDiv.appendChild(createTreeBtn(ls, "lesson", "•"));
      });
      if (ch.summaryQuiz) {
        itemsDiv.appendChild(createTreeBtn(ch.summaryQuiz, "summary", "⭐"));
      }

      box.appendChild(top);
      box.appendChild(itemsDiv);
      els.tutorTreeList.appendChild(box);
    });

    // Khối Quiz tổng hợp nhiều chương
    if (gObj.multiChapterQuizzes.length > 0) {
      const mBox = document.createElement("div");
      mBox.className = "tree-chapter";
      mBox.innerHTML = `
        <div class="tree-chapter-top">
          <span class="tree-chapter-title">🌟 Quiz tổng hợp nhiều chương</span>
        </div>
      `;
      const itemsDiv = document.createElement("div");
      itemsDiv.className = "tree-items";

      gObj.multiChapterQuizzes.forEach((mq) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = state.editingTarget && state.editingTarget.quizId === mq.id;
        const poolCount = resolveQuizPool(mq).length;
        const playCount = getEffectiveQuestionCount(mq);
        btn.className = "tree-quiz-btn" +
          (isActive ? " active" : "") +
          (!mq.enabled ? " is-disabled" : "");
        btn.innerHTML = `
          <span>🌐 ${escapeHtml(mq.title)}</span>
          <span class="tree-count-badge">${playCount}/${poolCount} câu</span>
        `;
        btn.addEventListener("click", () => {
          SoundFX.click();
          state.editingTarget = { type: "multi", quizId: mq.id };
          state.pickerPage = 1;
          renderTutorTree();
          renderTutorQuizEditor();
        });
        itemsDiv.appendChild(btn);
      });

      mBox.appendChild(itemsDiv);
      els.tutorTreeList.appendChild(mBox);
    }
  }

  function renderTutorQuizEditor() {
    const found = findEditingQuizObject();
    if (!found) {
      els.tutorEditorEmpty.classList.remove("hidden");
      els.tutorEditorContent.classList.add("hidden");
      return;
    }

    els.tutorEditorEmpty.classList.add("hidden");
    els.tutorEditorContent.classList.remove("hidden");

    const { quiz, chapter, gradeObj } = found;
    const t = state.editingTarget;

    if (t.type === "lesson") {
      els.editorQuizTypeBadge.textContent = `Lớp ${gradeObj.grade} • ${chapter.title} • Bài học`;
    } else if (t.type === "summary") {
      els.editorQuizTypeBadge.textContent = `Lớp ${gradeObj.grade} • ${chapter.title} • Tổng kết chương`;
    } else {
      els.editorQuizTypeBadge.textContent = `Lớp ${gradeObj.grade} • Quiz tổng hợp nhiều chương`;
    }

    els.editorQuizHeading.textContent = quiz.title;
    els.editorQuizTitle.value = quiz.title;
    els.editorQuizLimit.value = String(Number(quiz.questionLimit) || 0);
    els.editorQuizEnabled.checked = Boolean(quiz.enabled);
    els.editorQuizShuffleQ.checked = Boolean(quiz.shuffleQuestions);
    els.editorQuizShuffleOpt.checked = Boolean(quiz.shuffleOptions);

    // Không cho xóa mục "Tổng kết chương" cố định của chương (chỉ có thể tắt Mở cho HS làm)
    els.btnDeleteQuiz.classList.toggle("hidden", t.type === "summary");

    // Bộ chọn chương cho Quiz tổng hợp nhiều chương
    if (t.type === "multi") {
      els.editorMultiChaptersBox.classList.remove("hidden");
      els.editorMultiChaptersList.innerHTML = "";
      if (gradeObj.chapters.length === 0) {
        els.editorMultiChaptersList.innerHTML = `<span class="muted-hint">Lớp này chưa có chương nào.</span>`;
      } else {
        gradeObj.chapters.forEach((ch) => {
          const active = quiz.chapterIds.includes(ch.id);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "chip" + (active ? " active" : "");
          chip.textContent = (active ? "✓ " : "+ ") + ch.title;
          chip.addEventListener("click", () => {
            if (quiz.chapterIds.includes(ch.id)) {
              quiz.chapterIds = quiz.chapterIds.filter((id) => id !== ch.id);
            } else {
              quiz.chapterIds.push(ch.id);
            }
            saveDB();
            renderTutorQuizEditor();
          });
          els.editorMultiChaptersList.appendChild(chip);
        });
      }
    } else {
      els.editorMultiChaptersBox.classList.add("hidden");
    }

    updateEditorSelectionSummary(quiz);
    renderBankPickerList();
  }

  function updateEditorSelectionSummary(quiz) {
    const poolCount = resolveQuizPool(quiz).length;
    const playCount = getEffectiveQuestionCount(quiz);
    const limitVal = Number(quiz.questionLimit) || 0;
    const limitDesc = limitVal === 0
      ? `Học sinh sẽ làm tất cả ${poolCount} câu`
      : `Mỗi lượt học sinh làm ${playCount} câu (rút từ ${poolCount} câu đã chọn)`;
    els.editorSelectionSummary.textContent = `Đã chọn ${poolCount} câu trong ngân hàng • ${limitDesc}`;
  }

  function getFilteredBankQuestionsForPicker() {
    const found = findEditingQuizObject();
    if (!found) return [];
    const { quiz, chapter, gradeObj } = found;
    const scope = els.pickerFilterScope.value;
    const keyword = els.pickerSearchInput.value.trim().toLowerCase();
    const t = state.editingTarget;
    const selectedSet = new Set(quiz.questionIds);

    let candidates = state.db.questionBank.filter((q) => Number(q.grade) === Number(gradeObj.grade));

    const inRecommendedScope = (q) => {
      if (t.type === "lesson") return q.lessonId === quiz.id;
      if (t.type === "summary" && chapter) return q.chapterId === chapter.id;
      if (t.type === "multi" && quiz.chapterIds.length > 0) return quiz.chapterIds.includes(q.chapterId);
      return true;
    };

    if (scope === "recommended") {
      candidates = candidates.filter((q) => inRecommendedScope(q) || selectedSet.has(q.id));
    } else if (scope === "selected") {
      candidates = candidates.filter((q) => selectedSet.has(q.id));
    } else if (scope === "unselected") {
      candidates = candidates.filter((q) => inRecommendedScope(q) && !selectedSet.has(q.id));
    }

    if (keyword) {
      candidates = candidates.filter((q) =>
        q.question.toLowerCase().includes(keyword) ||
        q.options.some((o) => o.toLowerCase().includes(keyword))
      );
    }

    return candidates;
  }

  function getQuestionLocationLabel(q) {
    const gObj = getGradeObj(q.grade);
    if (!gObj) return `Lớp ${q.grade}`;
    const ch = gObj.chapters.find((c) => c.id === q.chapterId);
    const ls = ch ? ch.lessons.find((l) => l.id === q.lessonId) : null;
    const parts = [`Lớp ${q.grade}`];
    if (ch) parts.push(ch.title);
    if (ls) parts.push(ls.title);
    return parts.join(" • ");
  }

  function renderBankPickerList() {
    const found = findEditingQuizObject();
    if (!found) return;
    const { quiz } = found;

    const list = getFilteredBankQuestionsForPicker();
    els.pickerQuestionList.innerHTML = "";

    if (list.length === 0) {
      els.pickerPagination.classList.add("hidden");
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `
        <p>Chưa có câu hỏi nào khớp bộ lọc này.</p>
        <p class="muted-hint">Bấm <strong>➕ Tự thêm câu hỏi mới vào mục này</strong> hoặc đổi bộ lọc ở thanh công cụ phía trên.</p>
      `;
      els.pickerQuestionList.appendChild(empty);
      return;
    }

    const totalPages = Math.max(1, Math.ceil(list.length / PICKER_PAGE_SIZE));
    if (state.pickerPage > totalPages) state.pickerPage = totalPages;
    if (state.pickerPage < 1) state.pickerPage = 1;

    const startIdx = (state.pickerPage - 1) * PICKER_PAGE_SIZE;
    const pageItems = list.slice(startIdx, startIdx + PICKER_PAGE_SIZE);

    if (totalPages > 1) {
      els.pickerPagination.classList.remove("hidden");
      els.btnPickerPrev.disabled = state.pickerPage <= 1;
      els.btnPickerNext.disabled = state.pickerPage >= totalPages;
      els.pickerPageInfo.textContent =
        `Trang ${state.pickerPage} / ${totalPages} (Hiển thị câu ${startIdx + 1}–${startIdx + pageItems.length} / ${list.length} câu)`;
    } else {
      els.pickerPagination.classList.add("hidden");
    }

    const selectedSet = new Set(quiz.questionIds);

    pageItems.forEach((q, idxOnPage) => {
      const isSelected = selectedSet.has(q.id);
      const item = document.createElement("div");
      item.className = "picker-item" + (isSelected ? " is-selected" : "");

      const label = document.createElement("label");
      label.className = "picker-label";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = isSelected;
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          if (!quiz.questionIds.includes(q.id)) quiz.questionIds.push(q.id);
        } else {
          quiz.questionIds = quiz.questionIds.filter((id) => id !== q.id);
        }
        item.classList.toggle("is-selected", checkbox.checked);
        saveDB();
        updateEditorSelectionSummary(quiz);
        renderTutorTree();
      });

      const body = document.createElement("div");
      body.className = "picker-q-body";

      const meta = document.createElement("div");
      meta.className = "picker-q-meta";
      meta.textContent = `#${startIdx + idxOnPage + 1} • ${getQuestionLocationLabel(q)}`;

      const qText = document.createElement("div");
      setFormattedMathText(qText, q.question);

      const ansDiv = document.createElement("div");
      ansDiv.className = "picker-q-ans";
      setFormattedMathText(ansDiv, `Đáp án đúng (${OPTION_LETTERS[q.correctIndex]}): ${q.options[q.correctIndex]}`);

      body.appendChild(meta);
      body.appendChild(qText);
      body.appendChild(ansDiv);

      label.appendChild(checkbox);
      label.appendChild(body);

      const actions = document.createElement("div");
      actions.className = "picker-item-actions";

      const btnEdit = document.createElement("button");
      btnEdit.type = "button";
      btnEdit.className = "icon-mini-btn";
      btnEdit.textContent = "✏️ Sửa";
      btnEdit.addEventListener("click", () => loadQuestionIntoForm(q));

      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "icon-mini-btn";
      btnDel.textContent = "🗑️";
      btnDel.title = "Xóa câu hỏi khỏi ngân hàng";
      btnDel.addEventListener("click", () => handleDeleteQuestionFromBank(q.id));

      actions.appendChild(btnEdit);
      actions.appendChild(btnDel);

      item.appendChild(label);
      item.appendChild(actions);
      els.pickerQuestionList.appendChild(item);
    });
  }

  // Các thao tác Thêm / Sửa / Xóa Chương, Bài, Quiz tổng hợp của Gia sư
  function handleAddChapter() {
    const gObj = getGradeObj(state.tutorGrade);
    const nextNum = gObj.chapters.length + 1;
    const title = prompt(`Nhập tên Chương mới cho Lớp ${gObj.grade}:`, `Chương ${nextNum}: Chuyên đề mới`);
    if (!title || !title.trim()) return;

    const chId = uid(`g${gObj.grade}_c`);
    const lessonId = uid(`${chId}_b`);
    const newChapter = {
      id: chId,
      title: title.trim(),
      lessons: [
        {
          id: lessonId,
          title: "Quiz Bài 1: Kiến thức cơ bản",
          questionIds: [],
          questionLimit: 5,
          shuffleQuestions: true,
          shuffleOptions: true,
          enabled: true
        }
      ],
      summaryQuiz: {
        id: `${chId}_sum`,
        title: `Tổng kết ${title.trim()}`,
        questionIds: [],
        questionLimit: 10,
        shuffleQuestions: true,
        shuffleOptions: true,
        enabled: true
      }
    };

    gObj.chapters.push(newChapter);
    state.editingTarget = { type: "lesson", chapterId: chId, quizId: lessonId };
    saveDB();
    renderTutorDashboard();
  }

  function handleRenameChapter(chapterId) {
    const gObj = getGradeObj(state.tutorGrade);
    const ch = gObj.chapters.find((c) => c.id === chapterId);
    if (!ch) return;
    const nextTitle = prompt("Đổi tên Chương:", ch.title);
    if (!nextTitle || !nextTitle.trim()) return;
    ch.title = nextTitle.trim();
    saveDB();
    renderTutorTree();
    renderTutorQuizEditor();
  }

  function handleDeleteChapter(chapterId) {
    const gObj = getGradeObj(state.tutorGrade);
    const ch = gObj.chapters.find((c) => c.id === chapterId);
    if (!ch) return;
    if (!confirm(`Xóa "${ch.title}" cùng các bài Quiz trong chương này? (Các câu hỏi trong ngân hàng vẫn được giữ lại)`)) {
      return;
    }
    gObj.chapters = gObj.chapters.filter((c) => c.id !== chapterId);
    if (state.editingTarget && state.editingTarget.chapterId === chapterId) {
      state.editingTarget = null;
      autoSelectFirstTargetInTutorGrade();
    }
    saveDB();
    renderTutorTree();
    renderTutorQuizEditor();
  }

  function handleAddLesson(chapterId) {
    const gObj = getGradeObj(state.tutorGrade);
    const ch = gObj.chapters.find((c) => c.id === chapterId);
    if (!ch) return;
    const nextIdx = ch.lessons.length + 1;
    const title = prompt(`Nhập tên Bài Quiz mới trong ${ch.title}:`, `Quiz Bài ${nextIdx}: Tên bài học`);
    if (!title || !title.trim()) return;

    const lsId = uid(`${ch.id}_b`);
    ch.lessons.push({
      id: lsId,
      title: title.trim(),
      questionIds: [],
      questionLimit: 5,
      shuffleQuestions: true,
      shuffleOptions: true,
      enabled: true
    });
    state.editingTarget = { type: "lesson", chapterId: ch.id, quizId: lsId };
    saveDB();
    renderTutorTree();
    renderTutorQuizEditor();
  }

  function handleAddMultiQuiz() {
    const gObj = getGradeObj(state.tutorGrade);
    const title = prompt(
      `Nhập tên đề Quiz tổng hợp nhiều chương cho Lớp ${gObj.grade}:`,
      `Quiz tổng hợp các chương — Lớp ${gObj.grade}`
    );
    if (!title || !title.trim()) return;

    const allChIds = gObj.chapters.map((c) => c.id);
    const allGradeQIds = state.db.questionBank
      .filter((q) => Number(q.grade) === Number(gObj.grade))
      .map((q) => q.id);

    const mqId = uid(`g${gObj.grade}_multi`);
    gObj.multiChapterQuizzes.push({
      id: mqId,
      title: title.trim(),
      chapterIds: allChIds,
      questionIds: allGradeQIds,
      questionLimit: 12,
      shuffleQuestions: true,
      shuffleOptions: true,
      enabled: true
    });
    state.editingTarget = { type: "multi", quizId: mqId };
    saveDB();
    renderTutorTree();
    renderTutorQuizEditor();
  }

  function handleSaveActiveQuizConfig(showFeedback = true) {
    const found = findEditingQuizObject();
    if (!found) return;
    const { quiz } = found;

    const newTitle = els.editorQuizTitle.value.trim();
    if (newTitle) quiz.title = newTitle;

    const rawLimit = Math.max(0, parseInt(els.editorQuizLimit.value, 10) || 0);
    quiz.questionLimit = rawLimit;
    els.editorQuizLimit.value = String(rawLimit);

    quiz.enabled = els.editorQuizEnabled.checked;
    quiz.shuffleQuestions = els.editorQuizShuffleQ.checked;
    quiz.shuffleOptions = els.editorQuizShuffleOpt.checked;

    saveDB();
    els.editorQuizHeading.textContent = quiz.title;
    updateEditorSelectionSummary(quiz);
    renderTutorTree();

    if (showFeedback) {
      SoundFX.click();
      const orig = els.btnSaveQuizConfig.textContent;
      els.btnSaveQuizConfig.textContent = "✅ Đã lưu!";
      setTimeout(() => {
        els.btnSaveQuizConfig.textContent = orig;
      }, 1200);
    }
  }

  function handleDeleteActiveQuiz() {
    const found = findEditingQuizObject();
    if (!found || !state.editingTarget) return;
    const { quiz, chapter, gradeObj } = found;
    const t = state.editingTarget;

    if (t.type === "summary") return;
    if (!confirm(`Bạn có chắc muốn xóa mục "${quiz.title}"?`)) return;

    if (t.type === "lesson" && chapter) {
      chapter.lessons = chapter.lessons.filter((l) => l.id !== quiz.id);
    } else if (t.type === "multi") {
      gradeObj.multiChapterQuizzes = gradeObj.multiChapterQuizzes.filter((m) => m.id !== quiz.id);
    }

    state.editingTarget = null;
    autoSelectFirstTargetInTutorGrade();
    saveDB();
    renderTutorTree();
    renderTutorQuizEditor();
  }

  // ==================== TAB 2: FORM TỰ THÊM / SỬA CÂU HỎI ====================
  function populateQuestionFormSelectors(preferredGrade, preferredChapterId, preferredLessonId) {
    // 1. Lớp 1 -> 12
    els.qformGrade.innerHTML = "";
    state.db.grades.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = String(g.grade);
      opt.textContent = `Lớp ${g.grade}`;
      els.qformGrade.appendChild(opt);
    });
    els.qformGrade.value = String(preferredGrade || state.tutorGrade);

    populateQuestionFormChapters(preferredChapterId, preferredLessonId);
  }

  function populateQuestionFormChapters(preferredChapterId, preferredLessonId) {
    const gNum = Number(els.qformGrade.value) || state.tutorGrade;
    const gObj = getGradeObj(gNum);
    els.qformChapter.innerHTML = "";

    if (!gObj || gObj.chapters.length === 0) {
      const opt = document.createElement("option");
      opt.value = "__AUTO_CREATE__";
      opt.textContent = `(Tự động tạo Chương 1 cho Lớp ${gNum})`;
      els.qformChapter.appendChild(opt);
    } else {
      gObj.chapters.forEach((ch) => {
        const opt = document.createElement("option");
        opt.value = ch.id;
        opt.textContent = ch.title;
        els.qformChapter.appendChild(opt);
      });
      if (preferredChapterId && gObj.chapters.some((c) => c.id === preferredChapterId)) {
        els.qformChapter.value = preferredChapterId;
      }
    }

    populateQuestionFormLessons(preferredLessonId);
  }

  function populateQuestionFormLessons(preferredLessonId) {
    const gNum = Number(els.qformGrade.value) || state.tutorGrade;
    const gObj = getGradeObj(gNum);
    const chId = els.qformChapter.value;
    els.qformLesson.innerHTML = "";

    const ch = gObj ? gObj.chapters.find((c) => c.id === chId) : null;
    if (!ch || ch.lessons.length === 0) {
      const opt = document.createElement("option");
      opt.value = "__AUTO_CREATE__";
      opt.textContent = "(Tự động tạo Quiz Bài 1)";
      els.qformLesson.appendChild(opt);
    } else {
      ch.lessons.forEach((ls) => {
        const opt = document.createElement("option");
        opt.value = ls.id;
        opt.textContent = ls.title;
        els.qformLesson.appendChild(opt);
      });
      if (preferredLessonId && ch.lessons.some((l) => l.id === preferredLessonId)) {
        els.qformLesson.value = preferredLessonId;
      }
    }
  }

  function resetQuestionForm() {
    els.qformEditId.value = "";
    els.qformHeading.textContent = "➕ Tự thêm câu hỏi mới vào Ngân hàng";
    els.btnQformSubmit.textContent = "💾 Lưu câu hỏi vào Ngân hàng";
    els.qformQuestion.value = "";
    els.qformOpt0.value = "";
    els.qformOpt1.value = "";
    els.qformOpt2.value = "";
    els.qformOpt3.value = "";
    els.qformExplanation.value = "";
    const radio0 = document.querySelector('input[name="qform-correct"][value="0"]');
    if (radio0) radio0.checked = true;
    populateQuestionFormSelectors(state.tutorGrade);
    updateQuestionLivePreview();
  }

  function loadQuestionIntoForm(q) {
    state.tutorGrade = Number(q.grade);
    switchTutorTab("bank");
    els.qformEditId.value = q.id;
    els.qformHeading.textContent = "✏️ Chỉnh sửa câu hỏi trong Ngân hàng";
    els.btnQformSubmit.textContent = "💾 Cập nhật câu hỏi";

    populateQuestionFormSelectors(q.grade, q.chapterId, q.lessonId);
    els.qformQuestion.value = q.question;
    els.qformOpt0.value = q.options[0] || "";
    els.qformOpt1.value = q.options[1] || "";
    els.qformOpt2.value = q.options[2] || "";
    els.qformOpt3.value = q.options[3] || "";
    els.qformExplanation.value = q.explanation || "";

    const radio = document.querySelector(`input[name="qform-correct"][value="${q.correctIndex}"]`);
    if (radio) radio.checked = true;
    updateQuestionLivePreview();
  }

  function updateQuestionLivePreview() {
    const qText = els.qformQuestion.value.trim() || "Nội dung câu hỏi sẽ hiển thị ở đây...";
    const opts = [
      els.qformOpt0.value.trim() || "Đáp án A",
      els.qformOpt1.value.trim() || "Đáp án B",
      els.qformOpt2.value.trim() || "Đáp án C",
      els.qformOpt3.value.trim() || "Đáp án D"
    ];
    const correctRadio = document.querySelector('input[name="qform-correct"]:checked');
    const correctIdx = correctRadio ? Number(correctRadio.value) : 0;
    const exp = els.qformExplanation.value.trim();

    els.qformLivePreview.innerHTML = "";

    const qDiv = document.createElement("div");
    qDiv.style.fontWeight = "700";
    qDiv.style.marginBottom = "10px";
    setFormattedMathText(qDiv, qText);
    els.qformLivePreview.appendChild(qDiv);

    opts.forEach((o, i) => {
      const line = document.createElement("div");
      line.style.padding = "4px 8px";
      line.style.borderRadius = "7px";
      line.style.marginBottom = "4px";
      if (i === correctIdx) {
        line.style.background = "var(--correct-bg)";
        line.style.color = "var(--correct-text)";
        line.style.fontWeight = "700";
      }
      setFormattedMathText(line, `${OPTION_LETTERS[i]}. ${o}${i === correctIdx ? " ✓" : ""}`);
      els.qformLivePreview.appendChild(line);
    });

    if (exp) {
      const expDiv = document.createElement("div");
      expDiv.style.marginTop = "8px";
      expDiv.style.paddingTop = "8px";
      expDiv.style.borderTop = "1px dashed var(--border-color)";
      expDiv.style.fontSize = "0.88rem";
      setFormattedMathText(expDiv, `💡 Giải thích: ${exp}`);
      els.qformLivePreview.appendChild(expDiv);
    }
  }

  function handleSaveQuestionForm(e) {
    e.preventDefault();
    const gNum = Number(els.qformGrade.value) || state.tutorGrade;
    const gObj = getGradeObj(gNum);

    let chId = els.qformChapter.value;
    let lsId = els.qformLesson.value;

    // Tự động khởi tạo Chương 1 / Quiz Bài 1 nếu lớp chưa có
    let chapter = gObj.chapters.find((c) => c.id === chId);
    if (!chapter) {
      chId = uid(`g${gNum}_c`);
      lsId = uid(`${chId}_b`);
      chapter = {
        id: chId,
        title: "Chương 1: Kiến thức trọng tâm",
        lessons: [
          {
            id: lsId,
            title: "Quiz Bài 1: Bài tập cơ bản",
            questionIds: [],
            questionLimit: 5,
            shuffleQuestions: true,
            shuffleOptions: true,
            enabled: true
          }
        ],
        summaryQuiz: {
          id: `${chId}_sum`,
          title: "Tổng kết Chương 1",
          questionIds: [],
          questionLimit: 10,
          shuffleQuestions: true,
          shuffleOptions: true,
          enabled: true
        }
      };
      gObj.chapters.push(chapter);
    }

    let lesson = chapter.lessons.find((l) => l.id === lsId);
    if (!lesson) {
      lsId = uid(`${chapter.id}_b`);
      lesson = {
        id: lsId,
        title: "Quiz Bài 1: Bài tập cơ bản",
        questionIds: [],
        questionLimit: 5,
        shuffleQuestions: true,
        shuffleOptions: true,
        enabled: true
      };
      chapter.lessons.push(lesson);
    }

    const correctRadio = document.querySelector('input[name="qform-correct"]:checked');
    const correctIndex = correctRadio ? Number(correctRadio.value) : 0;

    const payload = {
      grade: gNum,
      chapterId: chapter.id,
      lessonId: lesson.id,
      question: els.qformQuestion.value.trim(),
      options: [
        els.qformOpt0.value.trim(),
        els.qformOpt1.value.trim(),
        els.qformOpt2.value.trim(),
        els.qformOpt3.value.trim()
      ],
      correctIndex,
      explanation: els.qformExplanation.value.trim()
    };

    const editingId = els.qformEditId.value.trim();
    if (editingId) {
      const idx = state.db.questionBank.findIndex((q) => q.id === editingId);
      if (idx !== -1) {
        state.db.questionBank[idx] = { ...state.db.questionBank[idx], ...payload };
      }
      saveDB();
      SoundFX.correct(1);
      alert("Đã cập nhật câu hỏi thành công!");
      state.tutorGrade = gNum;
      switchTutorTab("quizzes");
      return;
    }

    const newId = uid(`g${gNum}_q`);
    const newQuestion = { id: newId, ...payload };
    state.db.questionBank.push(newQuestion);

    // Tự động tích chọn câu hỏi mới vào bài học tương ứng & Tổng kết chương
    if (!lesson.questionIds.includes(newId)) {
      lesson.questionIds.push(newId);
    }
    if (chapter.summaryQuiz && !chapter.summaryQuiz.questionIds.includes(newId)) {
      chapter.summaryQuiz.questionIds.push(newId);
    }

    // Nếu Gia sư bấm từ một bài Quiz đang mở, tích chọn luôn vào bài đó
    const activeEdit = findEditingQuizObject();
    if (activeEdit && Number(activeEdit.gradeObj.grade) === gNum) {
      if (!activeEdit.quiz.questionIds.includes(newId)) {
        activeEdit.quiz.questionIds.push(newId);
      }
    }

    saveDB();
    SoundFX.correct(1);

    if (state.returnToQuizAfterAddQuestion) {
      state.returnToQuizAfterAddQuestion = false;
      state.tutorGrade = gNum;
      if (!state.editingTarget) {
        state.editingTarget = { type: "lesson", chapterId: chapter.id, quizId: lesson.id };
      }
      resetQuestionForm();
      switchTutorTab("quizzes");
    } else {
      resetQuestionForm();
      populateQuestionFormSelectors(gNum, chapter.id, lesson.id);
      alert("Đã thêm câu hỏi mới vào Ngân hàng và tích chọn vào bài học!");
    }
  }

  function handleDeleteQuestionFromBank(questionId) {
    if (!confirm("Xóa vĩnh viễn câu hỏi này khỏi Ngân hàng câu hỏi?")) return;
    state.db.questionBank = state.db.questionBank.filter((q) => q.id !== questionId);

    // Gỡ ID khỏi mọi bài quiz
    state.db.grades.forEach((g) => {
      g.chapters.forEach((ch) => {
        ch.lessons.forEach((ls) => {
          ls.questionIds = ls.questionIds.filter((id) => id !== questionId);
        });
        if (ch.summaryQuiz) {
          ch.summaryQuiz.questionIds = ch.summaryQuiz.questionIds.filter((id) => id !== questionId);
        }
      });
      g.multiChapterQuizzes.forEach((mq) => {
        mq.questionIds = mq.questionIds.filter((id) => id !== questionId);
      });
    });

    saveDB();
    renderTutorTree();
    renderTutorQuizEditor();
  }

  // ==================== TAB 3: KẾT QUẢ HỌC SINH & XUẤT FILE ====================
  function renderTutorResultsAndSettings() {
    const creds = getTutorCredentials();
    els.inputNewTutorUser.value = creds.username;
    els.inputNewTutorPass.value = "";

    const results = loadResults().filter((r) => !r.isPreview);
    els.tutorAllResultsList.innerHTML = "";

    if (results.length === 0) {
      els.tutorAllResultsList.innerHTML = `<li class="muted-hint">Chưa có học sinh nào hoàn thành bài tập trên trình duyệt này.</li>`;
      return;
    }

    results.slice(0, 30).forEach((r) => {
      const li = document.createElement("li");
      li.className = "history-item";
      li.innerHTML = `
        <div class="history-meta">
          <strong>🎒 ${escapeHtml(r.studentName)}</strong>
          <span class="topic-badge">Lớp ${r.grade}</span>
          <span class="history-topic">${escapeHtml(r.quizTitle)}</span>
          <span>• ${r.correct}/${r.total} câu (${r.percent}%)</span>
          <span class="history-date">${escapeHtml(r.date)}</span>
        </div>
        <span class="history-score">${r.score} điểm</span>
      `;
      els.tutorAllResultsList.appendChild(li);
    });
  }

  function downloadTextFile(filename, content, mime = "text/javascript;charset=utf-8") {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportQuestionsJsFile() {
    const creds = getTutorCredentials();
    const gradesJson = JSON.stringify(state.db.grades, null, 2);
    const qLines = state.db.questionBank.map((q) => JSON.stringify(q)).join(",\n  ");
    const content = `/**
 * ============================================================================
 * NGÂN HÀNG CÂU HỎI & CẤU TRÚC CHƯƠNG TRÌNH LỚP 1 -> LỚP 12 (questions.js)
 * Xuất tự động từ Bảng điều khiển Gia sư — Chép đè vào thư mục js/questions.js
 * để cập nhật lên GitHub Pages cho học sinh làm bài!
 * ============================================================================
 */

window.TUTOR_DEFAULT_AUTH = ${JSON.stringify(creds, null, 2)};

window.DEFAULT_QUIZ_DB = {
  "version": ${Number(state.db.version) || 4},
  "grades": ${gradesJson},
  "questionBank": [
  ${qLines}
  ]
};
`;
    downloadTextFile("questions.js", content);
  }

  // ==================== BỘ CHẠY BÀI TRẮC NGHIỆM (QUIZ ENGINE) ====================
  function prepareQuestionForPlay(rawQuestion, shouldShuffleOptions) {
    const indexed = rawQuestion.options.map((text, idx) => ({
      text,
      isCorrect: idx === rawQuestion.correctIndex
    }));
    const finalOpts = shouldShuffleOptions ? shuffleArray(indexed) : indexed;
    return {
      ...rawQuestion,
      renderedOptions: finalOpts.map((o) => o.text),
      renderedCorrectIndex: finalOpts.findIndex((o) => o.isCorrect)
    };
  }

  function launchQuiz(quizObj, meta) {
    let pool = resolveQuizPool(quizObj);
    if (pool.length === 0) {
      alert("Bài này chưa có câu hỏi nào được chọn! Gia sư hãy tích chọn hoặc thêm câu hỏi trước nhé.");
      return;
    }

    const shuffleQ = Boolean(quizObj.shuffleQuestions);
    const shuffleOpt = Boolean(quizObj.shuffleOptions);

    if (shuffleQ) pool = shuffleArray(pool);

    const limit = Number(quizObj.questionLimit) || 0;
    if (limit > 0 && pool.length > limit) {
      pool = pool.slice(0, limit);
    }

    state.activeQuizMeta = {
      quizId: quizObj.id,
      title: quizObj.title,
      grade: meta.grade,
      subtitle: meta.subtitle || `Lớp ${meta.grade}`,
      isPreview: Boolean(meta.isPreview)
    };
    state.lastQuizOptions = { shuffleQuestions: shuffleQ, shuffleOptions: shuffleOpt };
    startPreparedQuizPool(pool, false);
  }

  function startPreparedQuizPool(rawPool, isReviewWrong) {
    state.lastBaseQuestions = rawPool.slice();
    const list = state.lastQuizOptions.shuffleQuestions ? shuffleArray(rawPool) : rawPool.slice();
    state.sessionQuestions = list.map((q) =>
      prepareQuestionForPlay(q, state.lastQuizOptions.shuffleOptions)
    );

    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.answered = false;
    state.isReviewWrongMode = isReviewWrong;
    state.wrongAnswers = [];

    els.quizActiveTitle.textContent = state.activeQuizMeta
      ? `• Lớp ${state.activeQuizMeta.grade} — ${state.activeQuizMeta.title}`
      : "";
    els.quizReviewBadge.classList.toggle("hidden", !isReviewWrong);

    showScreen("quiz");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const total = state.sessionQuestions.length;
    const current = state.sessionQuestions[state.currentIndex];
    state.answered = false;

    els.quizProgressText.textContent = `Câu ${state.currentIndex + 1} / ${total}`;
    els.quizScore.textContent = String(state.score);
    els.quizStreak.textContent = String(state.streak);
    els.streakPill.classList.toggle("on-fire", state.streak >= 2);

    const pct = Math.round((state.currentIndex / total) * 100);
    els.progressFill.style.width = `${pct}%`;
    els.progressTrack.setAttribute("aria-valuenow", String(pct));

    els.questionTopic.textContent = getQuestionLocationLabel(current);
    setFormattedMathText(els.questionText, current.question);

    els.optionsGrid.innerHTML = "";
    current.renderedOptions.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.textContent = OPTION_LETTERS[idx] || String(idx + 1);

      const content = document.createElement("span");
      content.className = "option-content";
      setFormattedMathText(content, optText);

      btn.appendChild(keyBadge);
      btn.appendChild(content);
      btn.addEventListener("click", () => handleSelectOption(idx));
      els.optionsGrid.appendChild(btn);
    });

    els.feedbackCard.classList.add("hidden");
    els.feedbackCard.classList.remove("is-correct", "is-wrong");
  }

  function handleSelectOption(chosenIndex) {
    if (state.answered) return;
    state.answered = true;

    const current = state.sessionQuestions[state.currentIndex];
    const isCorrect = chosenIndex === current.renderedCorrectIndex;
    const buttons = els.optionsGrid.querySelectorAll(".option-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.renderedCorrectIndex) {
        btn.classList.add("is-correct");
      } else if (idx === chosenIndex && !isCorrect) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    let earned = 0;
    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      const bonus = state.streak >= 2 ? Math.min((state.streak - 1) * 2, 10) : 0;
      earned = 10 + bonus;
      state.score += earned;
      SoundFX.correct(state.streak);

      if (state.streak === 3 || state.streak === 5 || (state.streak > 5 && state.streak % 5 === 0)) {
        Confetti.burst(42);
      }
    } else {
      state.streak = 0;
      SoundFX.wrong();
      state.wrongAnswers.push({
        question: current,
        chosenOptionText: current.renderedOptions[chosenIndex],
        correctOptionText: current.renderedOptions[current.renderedCorrectIndex]
      });
    }

    els.quizScore.textContent = String(state.score);
    els.quizStreak.textContent = String(state.streak);
    els.streakPill.classList.remove("on-fire");
    if (state.streak >= 2) {
      void els.streakPill.offsetWidth;
      els.streakPill.classList.add("on-fire");
    }

    const donePct = Math.round(((state.currentIndex + 1) / state.sessionQuestions.length) * 100);
    els.progressFill.style.width = `${donePct}%`;
    els.progressTrack.setAttribute("aria-valuenow", String(donePct));

    // Hiện Meme + Caption + Giải thích KaTeX ngay sau mỗi câu trả lời
    els.feedbackCard.classList.remove("hidden", "is-correct", "is-wrong");
    els.feedbackCard.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      els.feedbackStatusBadge.textContent = state.streak >= 3
        ? `🔥 Chính xác! Chuỗi ${state.streak} câu liên tiếp!`
        : "✅ Chính xác!";
      els.feedbackPoints.textContent = `+${earned} điểm`;
    } else {
      els.feedbackStatusBadge.textContent = "❌ Chưa chính xác!";
      els.feedbackPoints.textContent = "Đọc kỹ công thức bên dưới nhé";
    }

    const meme = pickRandomMeme(isCorrect ? "correct" : "wrong");
    renderMemeVisual(els.memeImage, els.memeSvgFallback, els.memeCaption, meme, isCorrect);

    setFormattedMathText(
      els.explanationContent,
      current.explanation || "Hãy ghi nhớ kỹ đáp án đúng được tô màu xanh ở trên nhé!"
    );

    const isLast = state.currentIndex === state.sessionQuestions.length - 1;
    els.btnNextLabel.textContent = isLast ? "Xem kết quả bài làm" : "Câu tiếp theo";
    els.feedbackCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function goToNextQuestion() {
    if (!state.answered) return;
    SoundFX.click();

    if (state.currentIndex < state.sessionQuestions.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishQuizSession();
    }
  }

  function getRankInfo(percent, studentLabel) {
    if (percent === 100) {
      return {
        badge: "👑 Thần đồng Toán học",
        title: `Tuyệt đối 100% — Xuất sắc quá ${studentLabel}!`,
        subtitle: "Toàn bộ câu hỏi trong bài đều chính xác không trượt phát nào."
      };
    }
    if (percent >= 85) {
      return {
        badge: "⚔️ Chiến thần Công thức",
        title: `Kết quả cực kỳ ấn tượng, ${studentLabel}!`,
        subtitle: "Chỉ còn một chút xíu nữa là đạt điểm tuyệt đối rồi."
      };
    }
    if (percent >= 65) {
      return {
        badge: "🎓 Học sinh Chăm chỉ",
        title: `Làm tốt lắm, ${studentLabel}!`,
        subtitle: "Xem lại vài câu nhầm bên dưới để nắm chắc toàn bộ bài nhé."
      };
    }
    if (percent >= 40) {
      return {
        badge: "🌱 Cố gắng thêm chút nữa",
        title: `Đừng nản nhé, ${studentLabel}!`,
        subtitle: "Hãy đọc kỹ lời giải bên dưới rồi bấm \"Ôn lại riêng các câu sai\"."
      };
    }
    return {
      badge: "🚀 Tân binh Khởi động",
      title: `Mới khởi động thôi, ${studentLabel}!`,
      subtitle: "Mỗi câu sai giúp mình nhớ công thức lâu hơn. Ôn lại ngay bên dưới nhé!"
    };
  }

  function finishQuizSession() {
    const total = state.sessionQuestions.length;
    const percent = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
    const userName = state.currentUser ? state.currentUser.name : "bạn";
    const meta = state.activeQuizMeta || { quizId: "custom", title: "Bài ôn tập", grade: 7, isPreview: false };

    // Kiểm tra kỷ lục mới của học sinh
    let isNewRecord = false;
    if (state.currentUser && state.currentUser.role === "student") {
      const prevBest = getStudentResults(userName).reduce((m, r) => Math.max(m, Number(r.score) || 0), 0);
      if (state.score > prevBest && state.score > 0) {
        isNewRecord = true;
      }
    }

    const now = new Date();
    const dateStr =
      now.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }) +
      " " +
      now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

    saveResultEntry({
      studentName: userName,
      role: state.currentUser ? state.currentUser.role : "student",
      isPreview: Boolean(meta.isPreview),
      grade: meta.grade,
      quizId: meta.quizId,
      quizTitle: state.isReviewWrongMode ? `${meta.title} (Ôn câu sai)` : meta.title,
      score: state.score,
      correct: state.correctCount,
      total,
      percent,
      maxStreak: state.maxStreak,
      date: dateStr
    });

    const rank = getRankInfo(percent, userName);
    els.resultRankPill.textContent = rank.badge;
    els.resultNewRecord.classList.toggle("hidden", !isNewRecord);
    els.resultRankTitle.textContent = rank.title;
    els.resultSubtitle.textContent = `Bài: Lớp ${meta.grade} — ${meta.title} • ${rank.subtitle}`;

    els.resScore.textContent = `${state.score} điểm`;
    els.resPercent.textContent = `${percent}%`;
    els.resCorrect.textContent = `${state.correctCount} / ${total}`;
    els.resStreak.textContent = `🔥 ${state.maxStreak}`;

    const isGood = percent >= 65;
    const summaryMeme = pickRandomMeme(isGood ? "correct" : "wrong");
    renderMemeVisual(
      els.resultMemeImage,
      els.resultMemeSvgFallback,
      els.resultMemeCaption,
      summaryMeme,
      isGood
    );

    if (percent >= 70 || isNewRecord) {
      SoundFX.celebrate();
      Confetti.burst(80);
    }

    const wrongCount = state.wrongAnswers.length;
    els.btnRetryWrong.classList.toggle("hidden", wrongCount === 0);
    els.wrongCountBtn.textContent = String(wrongCount);

    els.btnBackDashboardLabel.textContent =
      state.currentUser && state.currentUser.role === "tutor"
        ? "👨‍🏫 Quay về Quản trị Gia sư"
        : "📚 Về danh sách bài tập";

    renderWrongAnswersReview();
    showScreen("result");
  }

  function renderWrongAnswersReview() {
    els.wrongList.innerHTML = "";

    if (state.wrongAnswers.length === 0) {
      els.reviewSectionTitle.textContent = "Bảng vàng hoàn hảo";
      els.reviewSectionHint.textContent = "Không có câu trả lời sai nào!";
      const banner = document.createElement("div");
      banner.className = "perfect-banner";
      banner.innerHTML = `
        <span class="perfect-emoji">🌟🏆🌟</span>
        Tuyệt vời! Bạn đã trả lời chính xác tất cả các câu hỏi trong bài này.
      `;
      els.wrongList.appendChild(banner);
      return;
    }

    els.reviewSectionTitle.textContent = `Các câu cần xem lại (${state.wrongAnswers.length} câu)`;
    els.reviewSectionHint.textContent = "Đọc kỹ công thức chuẩn rồi bấm \"Ôn lại riêng các câu sai\" nhé";

    state.wrongAnswers.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "wrong-item";

      const top = document.createElement("div");
      top.className = "wrong-item-top";
      top.innerHTML = `
        <span class="topic-badge">${escapeHtml(getQuestionLocationLabel(item.question))}</span>
        <span class="muted-hint">Câu sai #${idx + 1}</span>
      `;

      const qDiv = document.createElement("div");
      qDiv.className = "wrong-item-q";
      setFormattedMathText(qDiv, item.question.question);

      const ansRow = document.createElement("div");
      ansRow.className = "wrong-answers-row";

      const userAns = document.createElement("div");
      userAns.className = "ans-pill user-wrong";
      userAns.innerHTML = `<small>Đã chọn</small>`;
      const uVal = document.createElement("div");
      setFormattedMathText(uVal, item.chosenOptionText);
      userAns.appendChild(uVal);

      const rightAns = document.createElement("div");
      rightAns.className = "ans-pill right-ans";
      rightAns.innerHTML = `<small>Đáp án đúng</small>`;
      const rVal = document.createElement("div");
      setFormattedMathText(rVal, item.correctOptionText);
      rightAns.appendChild(rVal);

      ansRow.appendChild(userAns);
      ansRow.appendChild(rightAns);

      card.appendChild(top);
      card.appendChild(qDiv);
      card.appendChild(ansRow);

      if (item.question.explanation) {
        const expDiv = document.createElement("div");
        expDiv.className = "wrong-item-exp";
        setFormattedMathText(expDiv, item.question.explanation);
        card.appendChild(expDiv);
      }

      els.wrongList.appendChild(card);
    });
  }

  function returnFromQuizToRoleHome() {
    if (!state.currentUser) {
      showScreen("auth");
      return;
    }
    if (state.currentUser.role === "tutor") {
      renderTutorDashboard();
      showScreen("tutor");
    } else {
      renderStudentDashboard();
      showScreen("student");
    }
  }

  // ==================== GẮN SỰ KIỆN ====================
  function bindEvents() {
    // Topbar
    els.brandHomeBtn.addEventListener("click", () => {
      SoundFX.click();
      returnFromQuizToRoleHome();
    });

    els.btnLogout.addEventListener("click", () => {
      SoundFX.click();
      setSessionUser(null);
      els.inputTutorPass.value = "";
      showScreen("auth");
    });

    els.themeToggle.addEventListener("click", () => {
      SoundFX.click();
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.soundToggle.addEventListener("click", () => {
      applySound(!state.soundEnabled);
      if (state.soundEnabled) SoundFX.click();
    });

    // 1. Học sinh điền Họ và tên để tham gia
    els.formStudentEnter.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.inputStudentName.value.trim();
      if (!name) {
        els.studentAuthError.textContent = "Em vui lòng nhập đầy đủ Họ và tên nhé!";
        els.studentAuthError.classList.remove("hidden");
        return;
      }
      els.studentAuthError.classList.add("hidden");
      try {
        localStorage.setItem(STORAGE_KEYS.LAST_STUDENT, name);
      } catch {}

      SoundFX.click();
      setSessionUser({ role: "student", name });
      renderStudentDashboard();
      showScreen("student");
    });

    // 2. Gia sư đăng nhập
    els.formTutorLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = els.inputTutorUser.value.trim();
      const pass = els.inputTutorPass.value;
      const valid = getTutorCredentials();

      if (user !== valid.username || pass !== valid.password) {
        els.tutorAuthError.textContent = "Sai tên đăng nhập hoặc mật khẩu Gia sư!";
        els.tutorAuthError.classList.remove("hidden");
        SoundFX.wrong();
        return;
      }

      els.tutorAuthError.classList.add("hidden");
      els.inputTutorPass.value = "";
      SoundFX.correct(1);
      setSessionUser({ role: "tutor", name: valid.username });
      autoSelectFirstTargetInTutorGrade();
      renderTutorDashboard();
      showScreen("tutor");
    });

    // 3. Các Tab trong Bảng điều khiển Gia sư
    document.querySelectorAll(".tutor-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        SoundFX.click();
        switchTutorTab(tabBtn.dataset.tab);
      });
    });

    els.btnAddChapter.addEventListener("click", handleAddChapter);
    els.btnAddMultiQuiz.addEventListener("click", handleAddMultiQuiz);

    // Tự động lưu cấu hình bài quiz khi thay đổi + nút Lưu rõ ràng
    els.btnSaveQuizConfig.addEventListener("click", () => handleSaveActiveQuizConfig(true));
    ["change"].forEach((ev) => {
      els.editorQuizTitle.addEventListener(ev, () => handleSaveActiveQuizConfig(false));
      els.editorQuizLimit.addEventListener(ev, () => handleSaveActiveQuizConfig(false));
      els.editorQuizEnabled.addEventListener(ev, () => handleSaveActiveQuizConfig(false));
      els.editorQuizShuffleQ.addEventListener(ev, () => handleSaveActiveQuizConfig(false));
      els.editorQuizShuffleOpt.addEventListener(ev, () => handleSaveActiveQuizConfig(false));
    });

    els.btnDeleteQuiz.addEventListener("click", handleDeleteActiveQuiz);

    els.btnPreviewQuiz.addEventListener("click", () => {
      handleSaveActiveQuizConfig(false);
      const found = findEditingQuizObject();
      if (!found) return;
      launchQuiz(found.quiz, {
        grade: found.gradeObj.grade,
        subtitle: "Gia sư làm thử",
        isPreview: true
      });
    });

    els.btnQuickAddQuestion.addEventListener("click", () => {
      SoundFX.click();
      const found = findEditingQuizObject();
      state.returnToQuizAfterAddQuestion = true;
      switchTutorTab("bank");
      resetQuestionForm();
      if (found) {
        const chId = found.chapter ? found.chapter.id : undefined;
        const lsId = state.editingTarget && state.editingTarget.type === "lesson"
          ? found.quiz.id
          : undefined;
        populateQuestionFormSelectors(found.gradeObj.grade, chId, lsId);
      }
      els.qformQuestion.focus();
    });

    els.pickerFilterScope.addEventListener("change", () => {
      state.pickerPage = 1;
      renderBankPickerList();
    });
    els.pickerSearchInput.addEventListener("input", () => {
      state.pickerPage = 1;
      renderBankPickerList();
    });

    els.btnPickerPrev.addEventListener("click", () => {
      if (state.pickerPage > 1) {
        state.pickerPage -= 1;
        renderBankPickerList();
        els.pickerQuestionList.scrollTop = 0;
      }
    });

    els.btnPickerNext.addEventListener("click", () => {
      state.pickerPage += 1;
      renderBankPickerList();
      els.pickerQuestionList.scrollTop = 0;
    });

    els.btnPickRandom.addEventListener("click", () => {
      const found = findEditingQuizObject();
      if (!found) return;
      const filtered = getFilteredBankQuestionsForPicker();
      if (filtered.length === 0) {
        alert("Không có câu hỏi nào trong bộ lọc hiện tại để chọn ngẫu nhiên.");
        return;
      }
      const defN = Math.min(15, filtered.length);
      const rawN = prompt(
        `Hiện có ${filtered.length} câu hỏi trong bộ lọc này.\nNhập số lượng câu hỏi bạn muốn hệ thống tích chọn ngẫu nhiên cho bài "${found.quiz.title}" (các câu ngoài danh sách lọc vẫn giữ nguyên):`,
        String(defN)
      );
      if (rawN === null) return;
      const k = Math.max(1, Math.min(filtered.length, parseInt(rawN, 10) || defN));
      const filteredIdSet = new Set(filtered.map((q) => q.id));
      const keptOutside = found.quiz.questionIds.filter((id) => !filteredIdSet.has(id));
      const picked = shuffleArray(filtered).slice(0, k).map((q) => q.id);
      found.quiz.questionIds = [...keptOutside, ...picked];
      saveDB();
      updateEditorSelectionSummary(found.quiz);
      renderTutorTree();
      renderBankPickerList();
    });

    els.btnSelectAllFiltered.addEventListener("click", () => {
      const found = findEditingQuizObject();
      if (!found) return;
      const filtered = getFilteredBankQuestionsForPicker();
      filtered.forEach((q) => {
        if (!found.quiz.questionIds.includes(q.id)) {
          found.quiz.questionIds.push(q.id);
        }
      });
      saveDB();
      updateEditorSelectionSummary(found.quiz);
      renderTutorTree();
      renderBankPickerList();
    });

    els.btnUnselectAllFiltered.addEventListener("click", () => {
      const found = findEditingQuizObject();
      if (!found) return;
      const removeSet = new Set(getFilteredBankQuestionsForPicker().map((q) => q.id));
      found.quiz.questionIds = found.quiz.questionIds.filter((id) => !removeSet.has(id));
      saveDB();
      updateEditorSelectionSummary(found.quiz);
      renderTutorTree();
      renderBankPickerList();
    });

    // Tab 2: Form thêm/sửa câu hỏi & Live KaTeX Preview
    els.qformGrade.addEventListener("change", () => populateQuestionFormChapters());
    els.qformChapter.addEventListener("change", () => populateQuestionFormLessons());
    els.btnQformReset.addEventListener("click", () => {
      state.returnToQuizAfterAddQuestion = false;
      resetQuestionForm();
    });

    const mathInputs = [
      els.qformQuestion,
      els.qformOpt0,
      els.qformOpt1,
      els.qformOpt2,
      els.qformOpt3,
      els.qformExplanation
    ];
    mathInputs.forEach((inp) => {
      inp.addEventListener("focus", () => {
        state.lastFocusedMathInput = inp;
      });
      inp.addEventListener("input", updateQuestionLivePreview);
    });
    document.querySelectorAll('input[name="qform-correct"]').forEach((r) => {
      r.addEventListener("change", updateQuestionLivePreview);
    });

    // Thanh công cụ chèn nhanh kí hiệu LaTeX
    document.querySelectorAll(".latex-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const snippet = chip.dataset.snippet || "";
        const target = state.lastFocusedMathInput || els.qformQuestion;
        const start = target.selectionStart ?? target.value.length;
        const end = target.selectionEnd ?? target.value.length;
        target.value = target.value.slice(0, start) + snippet + target.value.slice(end);
        target.focus();
        const cursor = start + snippet.length;
        target.setSelectionRange(cursor, cursor);
        updateQuestionLivePreview();
      });
    });

    els.formQuestionEditor.addEventListener("submit", handleSaveQuestionForm);

    // Tab 3: Xuất file questions.js, JSON, Khôi phục mặc định & Đổi mật khẩu
    els.btnExportQuestionsJs.addEventListener("click", exportQuestionsJsFile);
    els.btnExportJs2.addEventListener("click", exportQuestionsJsFile);

    els.btnExportJson.addEventListener("click", () => {
      downloadTextFile(
        `mathquiz_backup_${new Date().toISOString().slice(0, 10)}.json`,
        JSON.stringify(state.db, null, 2),
        "application/json;charset=utf-8"
      );
    });

    els.inputImportJson.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.grades) || !Array.isArray(parsed.questionBank)) {
            throw new Error("Cấu trúc file JSON không hợp lệ");
          }
          state.db = normalizeDB(parsed);
          saveDB();
          autoSelectFirstTargetInTutorGrade();
          renderTutorDashboard();
          alert("Đã nhập dữ liệu Ngân hàng câu hỏi thành công!");
        } catch (err) {
          alert("Không thể đọc file JSON: " + err.message);
        }
        els.inputImportJson.value = "";
      };
      reader.readAsText(file, "utf-8");
    });

    els.btnResetDefaultDb.addEventListener("click", () => {
      if (!confirm("Khôi phục lại toàn bộ Ngân hàng 4.100 câu hỏi mặc định ban đầu (Lớp 7 & Lớp 11)? Mọi chỉnh sửa cục bộ chưa xuất file sẽ bị xóa.")) {
        return;
      }
      try {
        localStorage.removeItem(STORAGE_KEYS.DB_DELTA);
      } catch {}
      state.db = normalizeDB(cloneDefaultDB());
      rebuildQuestionMap();
      autoSelectFirstTargetInTutorGrade();
      renderTutorDashboard();
      alert("Đã khôi phục Ngân hàng 4.100 câu hỏi mặc định!");
    });

    els.btnClearAllResults.addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ lịch sử làm bài của học sinh trên máy này?")) return;
      try {
        localStorage.removeItem(STORAGE_KEYS.RESULTS);
      } catch {}
      renderTutorResultsAndSettings();
    });

    els.formChangeTutorPwd.addEventListener("submit", (e) => {
      e.preventDefault();
      const newUser = els.inputNewTutorUser.value.trim();
      const newPass = els.inputNewTutorPass.value;
      if (!newUser || !newPass) return;
      saveTutorCredentials(newUser, newPass);
      setSessionUser({ role: "tutor", name: newUser });
      els.inputNewTutorPass.value = "";
      alert("Đã cập nhật tài khoản & mật khẩu Gia sư trên trình duyệt này! (Nhớ bấm 'Tải file questions.js' nếu muốn áp dụng mật khẩu mới lên GitHub Pages).");
    });

    // Quiz & Result Controls
    els.btnQuitQuiz.addEventListener("click", () => {
      SoundFX.click();
      returnFromQuizToRoleHome();
    });

    els.btnNextQuestion.addEventListener("click", goToNextQuestion);

    els.btnRetryWrong.addEventListener("click", () => {
      SoundFX.click();
      const missedRaw = state.wrongAnswers.map((w) => {
        const { renderedOptions, renderedCorrectIndex, ...raw } = w.question;
        return raw;
      });
      startPreparedQuizPool(missedRaw, true);
    });

    els.btnReplaySame.addEventListener("click", () => {
      SoundFX.click();
      startPreparedQuizPool(state.lastBaseQuestions, false);
    });

    els.btnBackDashboard.addEventListener("click", () => {
      SoundFX.click();
      returnFromQuizToRoleHome();
    });

    // Phím tắt 1-4 chọn đáp án và Enter chuyển câu khi đang làm bài
    document.addEventListener("keydown", (e) => {
      if (!els.screenQuiz.classList.contains("active")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const current = state.sessionQuestions[state.currentIndex];
        if (current && idx < current.renderedOptions.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if (state.answered && e.key === "Enter") {
        e.preventDefault();
        goToNextQuestion();
      }
    });

    window.addEventListener("resize", () => Confetti.resize());
  }

  // ==================== KHỞI ĐỘNG ====================
  function init() {
    state.db = loadDB();
    rebuildQuestionMap();

    let savedTheme = "light";
    let savedSound = true;
    try {
      savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
      if (localStorage.getItem(STORAGE_KEYS.SOUND) === "off") savedSound = false;
      const lastStu = localStorage.getItem(STORAGE_KEYS.LAST_STUDENT);
      if (lastStu) els.inputStudentName.value = lastStu;
    } catch {}

    applyTheme(savedTheme);
    applySound(savedSound);
    bindEvents();

    // Khôi phục phiên đăng nhập trong tab hiện tại (nếu có)
    try {
      const rawSession = sessionStorage.getItem(STORAGE_KEYS.SESSION);
      if (rawSession) {
        const parsed = JSON.parse(rawSession);
        if (parsed && (parsed.role === "student" || parsed.role === "tutor") && parsed.name) {
          setSessionUser(parsed);
          if (parsed.role === "tutor") {
            autoSelectFirstTargetInTutorGrade();
            renderTutorDashboard();
            showScreen("tutor");
          } else {
            renderStudentDashboard();
            showScreen("student");
          }
          return;
        }
      }
    } catch {}

    updateUserTopbar();
    showScreen("auth");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
