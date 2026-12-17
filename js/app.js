/**
 * ============================================================================
 * MATH QUIZ — LOGIC CHÍNH (app.js)
 * ============================================================================
 * Quản lý:
 * - Điều hướng 3 màn hình: Bắt đầu (Home), Làm bài (Quiz), Tổng kết (Result)
 * - Lọc chuyên đề tự động, xáo trộn câu hỏi & đáp án, phím tắt 1-4 & Enter
 * - Render công thức Toán bằng KaTeX sau mỗi lần cập nhật DOM
 * - Chọn meme không lặp lại liền kề + cơ chế SVG dự phòng không vỡ ảnh
 * - Âm thanh nhẹ bằng Web Audio API + pháo giấy Confetti nhẹ bằng Canvas
 * - Lưu kỷ lục điểm cao, chuỗi dài nhất và lịch sử ôn tập vào localStorage
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "mathquiz_theme_v1",
    SOUND: "mathquiz_sound_v1",
    STATS: "mathquiz_stats_v1"
  };

  const OPTION_LETTERS = ["A", "B", "C", "D"];

  // ==================== TRẠNG THÁI ỨNG DỤNG ====================
  const state = {
    allQuestions: Array.isArray(window.MATH_QUESTIONS) ? window.MATH_QUESTIONS : [],
    memes: window.MEMES_DATA || { correct: [], wrong: [] },

    // Cấu hình màn hình Home
    selectedTopic: "ALL",
    selectedCount: "10",
    shuffleQuestions: true,
    shuffleOptions: true,

    // Cài đặt giao diện & âm thanh
    theme: "light",
    soundEnabled: true,

    // Phiên làm bài hiện tại
    sessionQuestions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    answered: false,
    isReviewWrongMode: false,
    wrongAnswers: [], // Lưu { question, chosenOptionText, correctOptionText }
    lastSessionBaseQuestions: [],

    // Chống lặp lại meme ngay ở câu trước
    lastMemeIndex: {
      correct: -1,
      wrong: -1
    }
  };

  // ==================== THAM CHIẾU DOM ====================
  const els = {
    // Topbar
    brandHomeBtn: document.getElementById("brand-home-btn"),
    soundToggle: document.getElementById("sound-toggle"),
    soundIcon: document.getElementById("sound-icon"),
    soundLabel: document.getElementById("sound-label"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),

    // Screens
    screenHome: document.getElementById("screen-home"),
    screenQuiz: document.getElementById("screen-quiz"),
    screenResult: document.getElementById("screen-result"),

    // Home
    statHighScore: document.getElementById("stat-high-score"),
    statBestStreak: document.getElementById("stat-best-streak"),
    statTotalSessions: document.getElementById("stat-total-sessions"),
    availableCountHint: document.getElementById("available-count-hint"),
    topicList: document.getElementById("topic-list"),
    countList: document.getElementById("count-list"),
    optShuffleQuestions: document.getElementById("opt-shuffle-questions"),
    optShuffleOptions: document.getElementById("opt-shuffle-options"),
    btnStartQuiz: document.getElementById("btn-start-quiz"),
    btnResetStats: document.getElementById("btn-reset-stats"),
    historyCard: document.getElementById("history-card"),
    historyList: document.getElementById("history-list"),

    // Quiz
    btnQuitQuiz: document.getElementById("btn-quit-quiz"),
    quizProgressText: document.getElementById("quiz-progress-text"),
    quizReviewBadge: document.getElementById("quiz-review-badge"),
    quizScore: document.getElementById("quiz-score"),
    quizStreak: document.getElementById("quiz-streak"),
    streakPill: document.getElementById("streak-pill"),
    progressTrack: document.getElementById("progress-track"),
    progressFill: document.getElementById("progress-fill"),
    questionTopic: document.getElementById("question-topic"),
    questionText: document.getElementById("question-text"),
    optionsGrid: document.getElementById("options-grid"),

    // Feedback
    feedbackCard: document.getElementById("feedback-card"),
    feedbackStatusBadge: document.getElementById("feedback-status-badge"),
    feedbackPoints: document.getElementById("feedback-points"),
    memeImage: document.getElementById("meme-image"),
    memeSvgFallback: document.getElementById("meme-svg-fallback"),
    memeCaption: document.getElementById("meme-caption"),
    explanationContent: document.getElementById("explanation-content"),
    btnNextQuestion: document.getElementById("btn-next-question"),
    btnNextLabel: document.getElementById("btn-next-label"),

    // Result
    resultRankPill: document.getElementById("result-rank-pill"),
    resultNewRecord: document.getElementById("result-new-record"),
    resultRankTitle: document.getElementById("result-rank-title"),
    resultSubtitle: document.getElementById("result-subtitle"),
    resScore: document.getElementById("res-score"),
    resPercent: document.getElementById("res-percent"),
    resCorrect: document.getElementById("res-correct"),
    resStreak: document.getElementById("res-streak"),
    resultMemeImage: document.getElementById("result-meme-image"),
    resultMemeSvgFallback: document.getElementById("result-meme-svg-fallback"),
    resultMemeCaption: document.getElementById("result-meme-caption"),
    btnRetryWrong: document.getElementById("btn-retry-wrong"),
    wrongCountBtn: document.getElementById("wrong-count-btn"),
    btnReplaySame: document.getElementById("btn-replay-same"),
    btnNewQuiz: document.getElementById("btn-new-quiz"),
    reviewSectionTitle: document.getElementById("review-section-title"),
    reviewSectionHint: document.getElementById("review-section-hint"),
    wrongList: document.getElementById("wrong-list"),

    // Confetti
    confettiCanvas: document.getElementById("confetti-canvas")
  };

  // ==================== ÂM THANH (WEB AUDIO API) ====================
  const SoundFX = {
    ctx: null,

    ensureContext() {
      if (!state.soundEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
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
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone(n, idx * 0.085, 0.28, "triangle", 0.12);
      });
    },

    click() {
      this.playTone(460, 0, 0.05, "sine", 0.05);
    }
  };

  // ==================== PHÁO GIẤY NHẸ (CONFETTI CANVAS) ====================
  const Confetti = {
    particles: [],
    rafId: null,
    colors: ["#2A9D8F", "#10B981", "#34D399", "#F59E0B", "#FB7185", "#38BDF8"],

    resize() {
      const canvas = els.confettiCanvas;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    },

    burst(count = 55) {
      const canvas = els.confettiCanvas;
      if (!canvas) return;
      this.resize();
      const cx = canvas.width / 2;
      const cy = Math.min(canvas.height * 0.35, 280);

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

      if (!this.rafId) {
        this.loop();
      }
    },

    loop() {
      const canvas = els.confettiCanvas;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18; // Trọng lực nhẹ
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > canvas.height + 20) {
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
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.rafId = null;
      }
    }
  };

  // ==================== KATEX RENDERER ====================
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
    } else if (attempt < 20) {
      // Nếu script KaTeX defer vẫn đang tải từ CDN, thử lại sau 100ms
      setTimeout(() => renderMath(targetEl, attempt + 1), 100);
    }
  }

  // ==================== LOCALSTORAGE (KỶ LỤC & LỊCH SỬ) ====================
  function getDefaultStats() {
    return {
      highScore: 0,
      bestStreak: 0,
      totalSessions: 0,
      history: [] // Tối đa 6 phiên gần nhất
    };
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STATS);
      if (!raw) return getDefaultStats();
      const parsed = JSON.parse(raw);
      return {
        highScore: Number(parsed.highScore) || 0,
        bestStreak: Number(parsed.bestStreak) || 0,
        totalSessions: Number(parsed.totalSessions) || 0,
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return getDefaultStats();
    }
  }

  function saveStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  // ==================== TIỆN ÍCH CHUNG ====================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeSvgText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Tạo ảnh Meme SVG dự phòng đẹp mắt khi file ảnh local chưa tồn tại
   */
  function buildFallbackMemeSvg(meme, isCorrect) {
    const bg = Array.isArray(meme.fallbackBg) && meme.fallbackBg.length === 2
      ? meme.fallbackBg
      : isCorrect
        ? ["#D1FAE5", "#A7F3D0"]
        : ["#FFE4E6", "#FECDD3"];
    const accent = meme.fallbackAccent || (isCorrect ? "#059669" : "#E11D48");
    const emoji = escapeSvgText(meme.fallbackEmoji || (isCorrect ? "🎉🧠" : "🤨📖"));
    const title = escapeSvgText(meme.fallbackTitle || (isCorrect ? "CHÍNH XÁC!" : "XEM LẠI NHA!"));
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

  /**
   * Chọn meme ngẫu nhiên nhưng không lặp lại ngay meme vừa hiện trước đó
   */
  function pickRandomMeme(type) {
    const pool = Array.isArray(state.memes[type]) ? state.memes[type] : [];
    if (pool.length === 0) {
      return {
        image: "",
        caption: type === "correct" ? "Tuyệt vời! Bạn nhớ công thức rất chắc!" : "Không sao, xem lại công thức bên cạnh nhé!",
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

  /**
   * Hiển thị ảnh meme với cơ chế fallback SVG tự động nếu ảnh local chưa có
   */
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

    // Reset trước khi gán src mới
    fallbackEl.classList.add("hidden");
    imgEl.classList.remove("hidden");
    imgEl.onerror = showFallback;
    imgEl.onload = () => {
      fallbackEl.classList.add("hidden");
      imgEl.classList.remove("hidden");
    };
    imgEl.src = meme.image;
  }

  // ==================== CHUYỂN MÀN HÌNH ====================
  function showScreen(name) {
    els.screenHome.classList.toggle("active", name === "home");
    els.screenQuiz.classList.toggle("active", name === "quiz");
    els.screenResult.classList.toggle("active", name === "result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== THEME & SOUND UI ====================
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

  // ==================== MÀN HÌNH HOME ====================
  function getFilteredQuestions(topic) {
    if (topic === "ALL") return state.allQuestions.slice();
    return state.allQuestions.filter((q) => q.topic === topic);
  }

  function renderHomeStats() {
    const stats = loadStats();
    els.statHighScore.textContent = `${stats.highScore} điểm`;
    els.statBestStreak.textContent = `${stats.bestStreak} câu`;
    els.statTotalSessions.textContent = `${stats.totalSessions} lượt`;

    if (stats.history.length > 0) {
      els.historyCard.classList.remove("hidden");
      els.historyList.innerHTML = "";
      stats.history.forEach((item) => {
        const li = document.createElement("li");
        li.className = "history-item";
        li.innerHTML = `
          <div class="history-meta">
            <span class="history-topic">${escapeSvgText(item.topic)}</span>
            <span>• ${item.correct}/${item.total} câu (${item.percent}%)</span>
            <span class="history-date">${escapeSvgText(item.date)}</span>
          </div>
          <span class="history-score">${item.score} điểm</span>
        `;
        els.historyList.appendChild(li);
      });
    } else {
      els.historyCard.classList.add("hidden");
    }
  }

  function renderTopicChips() {
    // Tự động lấy danh sách chuyên đề từ window.MATH_QUESTIONS
    const topicCounts = new Map();
    state.allQuestions.forEach((q) => {
      const t = q.topic || "Khác";
      topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
    });

    els.topicList.innerHTML = "";

    const createChip = (value, label, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.selectedTopic === value ? " active" : "");
      btn.dataset.topic = value;
      btn.innerHTML = `<span>${escapeSvgText(label)}</span><span class="chip-count">${count}</span>`;
      btn.addEventListener("click", () => {
        SoundFX.click();
        state.selectedTopic = value;
        updateHomeSelectionUI();
      });
      return btn;
    };

    els.topicList.appendChild(createChip("ALL", "Tất cả chuyên đề", state.allQuestions.length));
    topicCounts.forEach((count, topic) => {
      els.topicList.appendChild(createChip(topic, topic, count));
    });

    updateHomeSelectionUI();
  }

  function updateHomeSelectionUI() {
    // Cập nhật active cho topic chips
    els.topicList.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.topic === state.selectedTopic);
    });

    // Cập nhật active cho count chips
    els.countList.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.count === state.selectedCount);
    });

    const filtered = getFilteredQuestions(state.selectedTopic);
    const desired = state.selectedCount === "all"
      ? filtered.length
      : Math.min(Number(state.selectedCount), filtered.length);

    els.availableCountHint.textContent = `Sẽ luyện ${desired} / ${filtered.length} câu hỏi có sẵn`;
    els.btnStartQuiz.disabled = filtered.length === 0;
  }

  // ==================== BẮT ĐẦU PHIÊN LÀM BÀI ====================
  function prepareQuestionItem(rawQuestion) {
    const indexedOptions = rawQuestion.options.map((text, idx) => ({
      text,
      isCorrect: idx === rawQuestion.correctIndex
    }));

    const finalOptions = state.shuffleOptions ? shuffleArray(indexedOptions) : indexedOptions;
    const newCorrectIndex = finalOptions.findIndex((o) => o.isCorrect);

    return {
      ...rawQuestion,
      renderedOptions: finalOptions.map((o) => o.text),
      renderedCorrectIndex: newCorrectIndex
    };
  }

  function startQuizSession(customQuestions = null, isReviewWrong = false) {
    state.shuffleQuestions = els.optShuffleQuestions.checked;
    state.shuffleOptions = els.optShuffleOptions.checked;

    let pool = customQuestions
      ? customQuestions.slice()
      : getFilteredQuestions(state.selectedTopic);

    if (pool.length === 0) {
      alert("Chưa có câu hỏi nào trong chuyên đề này. Hãy thêm câu hỏi vào file js/questions.js!");
      return;
    }

    if (state.shuffleQuestions) {
      pool = shuffleArray(pool);
    }

    if (!customQuestions && state.selectedCount !== "all") {
      pool = pool.slice(0, Number(state.selectedCount));
    }

    state.lastSessionBaseQuestions = pool.slice();
    state.sessionQuestions = pool.map(prepareQuestionItem);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.answered = false;
    state.isReviewWrongMode = isReviewWrong;
    state.wrongAnswers = [];

    els.quizReviewBadge.classList.toggle("hidden", !isReviewWrong);
    showScreen("quiz");
    renderCurrentQuestion();
  }

  // ==================== HIỂN THỊ CÂU HỎI & XỬ LÝ CHỌN ĐÁP ÁN ====================
  function renderCurrentQuestion() {
    const total = state.sessionQuestions.length;
    const current = state.sessionQuestions[state.currentIndex];
    state.answered = false;

    // Cập nhật HUD & Thanh tiến độ
    els.quizProgressText.textContent = `Câu ${state.currentIndex + 1} / ${total}`;
    els.quizScore.textContent = String(state.score);
    els.quizStreak.textContent = String(state.streak);
    els.streakPill.classList.toggle("on-fire", state.streak >= 2);

    const progressPct = Math.round((state.currentIndex / total) * 100);
    els.progressFill.style.width = `${progressPct}%`;
    els.progressTrack.setAttribute("aria-valuenow", String(progressPct));

    // Nội dung câu hỏi
    els.questionTopic.textContent = current.topic || "Toán học";
    els.questionText.textContent = current.question;

    // Tạo 4 nút đáp án
    els.optionsGrid.innerHTML = "";
    current.renderedOptions.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(idx);

      const keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.textContent = `${OPTION_LETTERS[idx] || idx + 1}`;
      keyBadge.title = `Nhấn phím ${idx + 1}`;

      const content = document.createElement("span");
      content.className = "option-content";
      content.textContent = optText;

      btn.appendChild(keyBadge);
      btn.appendChild(content);
      btn.addEventListener("click", () => handleSelectOption(idx));
      els.optionsGrid.appendChild(btn);
    });

    // Ẩn khung phản hồi của câu trước
    els.feedbackCard.classList.add("hidden");
    els.feedbackCard.classList.remove("is-correct", "is-wrong");

    // Render KaTeX cho câu hỏi và 4 đáp án
    renderMath(els.questionText);
    renderMath(els.optionsGrid);
  }

  function handleSelectOption(chosenIndex) {
    if (state.answered) return;
    state.answered = true;

    const current = state.sessionQuestions[state.currentIndex];
    const isCorrect = chosenIndex === current.renderedCorrectIndex;
    const optionButtons = els.optionsGrid.querySelectorAll(".option-btn");

    // Khóa toàn bộ đáp án và tô màu đúng / sai
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.renderedCorrectIndex) {
        btn.classList.add("is-correct");
      } else if (idx === chosenIndex && !isCorrect) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    // Cập nhật điểm, chuỗi Streak & hiệu ứng
    let earnedPoints = 0;
    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.maxStreak) {
        state.maxStreak = state.streak;
      }
      const streakBonus = state.streak >= 2 ? Math.min((state.streak - 1) * 2, 10) : 0;
      earnedPoints = 10 + streakBonus;
      state.score += earnedPoints;

      SoundFX.correct(state.streak);

      // Hiệu ứng pháo giấy nhẹ khi đạt mốc chuỗi 3, 5, 8, 10...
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

    // Cập nhật HUD ngay lập tức
    els.quizScore.textContent = String(state.score);
    els.quizStreak.textContent = String(state.streak);
    els.streakPill.classList.remove("on-fire");
    if (state.streak >= 2) {
      void els.streakPill.offsetWidth; // Trigger lại animation
      els.streakPill.classList.add("on-fire");
    }

    // Cập nhật thanh tiến độ sau khi trả lời xong câu hiện tại
    const answeredPct = Math.round(((state.currentIndex + 1) / state.sessionQuestions.length) * 100);
    els.progressFill.style.width = `${answeredPct}%`;
    els.progressTrack.setAttribute("aria-valuenow", String(answeredPct));

    // Hiển thị khung Meme & Giải thích
    els.feedbackCard.classList.remove("hidden", "is-correct", "is-wrong");
    els.feedbackCard.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      els.feedbackStatusBadge.textContent = state.streak >= 3
        ? `🔥 Chính xác! Chuỗi ${state.streak} câu!`
        : "✅ Chính xác!";
      els.feedbackPoints.textContent = `+${earnedPoints} điểm`;
    } else {
      els.feedbackStatusBadge.textContent = "❌ Chưa đúng rồi!";
      els.feedbackPoints.textContent = "Đừng nản, xem lại công thức nhé";
    }

    const meme = pickRandomMeme(isCorrect ? "correct" : "wrong");
    renderMemeVisual(els.memeImage, els.memeSvgFallback, els.memeCaption, meme, isCorrect);

    els.explanationContent.textContent = current.explanation || "Hãy ghi nhớ kỹ công thức ở đáp án màu xanh nhé!";
    renderMath(els.explanationContent);

    const isLast = state.currentIndex === state.sessionQuestions.length - 1;
    els.btnNextLabel.textContent = isLast ? "Xem kết quả tổng kết" : "Câu tiếp theo";

    // Cuộn nhẹ để nhìn thấy rõ cả câu hỏi lẫn khung Meme + Giải thích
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
      finishQuiz();
    }
  }

  // ==================== MÀN HÌNH TỔNG KẾT (RESULT & REVIEW) ====================
  function getRankInfo(percent) {
    if (percent === 100) {
      return {
        badge: "👑 Thần đồng Toán học",
        title: "Tuyệt đối 100% — Không trượt phát nào!",
        subtitle: "Bạn đã làm chủ hoàn toàn bộ công thức này. Quá đỉnh!"
      };
    }
    if (percent >= 85) {
      return {
        badge: "⚔️ Chiến thần Công thức",
        title: "Phong độ cực kỳ ấn tượng!",
        subtitle: "Chỉ còn một xíu nữa là chạm mốc hoàn hảo rồi."
      };
    }
    if (percent >= 65) {
      return {
        badge: "🎓 Học giả Chăm chỉ",
        title: "Kết quả rất khá!",
        subtitle: "Xem lại vài câu nhầm bên dưới để ghi nhớ trọn vẹn nhé."
      };
    }
    if (percent >= 40) {
      return {
        badge: "🌱 Người khám phá Toán học",
        title: "Cố lên, bạn đang tiến bộ từng câu!",
        subtitle: "Hãy bấm nút \"Ôn lại riêng các câu sai\" để chinh phục lại ngay."
      };
    }
    return {
      badge: "🚀 Tân binh Toán học",
      title: "Khởi động nhẹ nhàng thôi nào!",
      subtitle: "Mỗi lần sai là một lần nhớ lâu hơn. Ôn lại các câu sai bên dưới nhé!"
    };
  }

  function finishQuiz() {
    const total = state.sessionQuestions.length;
    const percent = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
    const rank = getRankInfo(percent);

    // Cập nhật thống kê localStorage
    const stats = loadStats();
    const isNewRecord = state.score > stats.highScore && state.score > 0;
    if (state.score > stats.highScore) stats.highScore = state.score;
    if (state.maxStreak > stats.bestStreak) stats.bestStreak = state.maxStreak;
    stats.totalSessions += 1;

    const topicLabel = state.isReviewWrongMode
      ? "Ôn lại câu sai"
      : (state.selectedTopic === "ALL" ? "Tất cả chuyên đề" : state.selectedTopic);

    const now = new Date();
    const dateStr = now.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }) +
      " " +
      now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

    stats.history.unshift({
      topic: topicLabel,
      score: state.score,
      correct: state.correctCount,
      total,
      percent,
      date: dateStr
    });
    stats.history = stats.history.slice(0, 6);
    saveStats(stats);

    // Điền thông tin tổng kết
    els.resultRankPill.textContent = rank.badge;
    els.resultNewRecord.classList.toggle("hidden", !isNewRecord);
    els.resultRankTitle.textContent = rank.title;
    els.resultSubtitle.textContent = rank.subtitle;

    els.resScore.textContent = `${state.score} điểm`;
    els.resPercent.textContent = `${percent}%`;
    els.resCorrect.textContent = `${state.correctCount} / ${total}`;
    els.resStreak.textContent = `🔥 ${state.maxStreak}`;

    // Meme tổng kết
    const isGoodResult = percent >= 65;
    const summaryMeme = pickRandomMeme(isGoodResult ? "correct" : "wrong");
    renderMemeVisual(
      els.resultMemeImage,
      els.resultMemeSvgFallback,
      els.resultMemeCaption,
      summaryMeme,
      isGoodResult
    );

    // Hiệu ứng chúc mừng nếu điểm cao hoặc phá kỷ lục
    if (percent >= 70 || isNewRecord) {
      SoundFX.celebrate();
      Confetti.burst(85);
    }

    // Nút ôn lại riêng các câu sai
    const wrongCount = state.wrongAnswers.length;
    els.btnRetryWrong.classList.toggle("hidden", wrongCount === 0);
    els.wrongCountBtn.textContent = String(wrongCount);

    // Danh sách các câu làm sai
    renderWrongReviewList();

    showScreen("result");
  }

  function renderWrongReviewList() {
    els.wrongList.innerHTML = "";

    if (state.wrongAnswers.length === 0) {
      els.reviewSectionTitle.textContent = "Bảng vàng hoàn hảo";
      els.reviewSectionHint.textContent = "Bạn không trả lời sai câu nào!";
      const banner = document.createElement("div");
      banner.className = "perfect-banner";
      banner.innerHTML = `
        <span class="perfect-emoji">🌟🏆🌟</span>
        Xuất sắc! Toàn bộ công thức trong lượt này đều đã nằm gọn trong trí nhớ của bạn.
      `;
      els.wrongList.appendChild(banner);
      return;
    }

    els.reviewSectionTitle.textContent = `Các câu đã làm sai (${state.wrongAnswers.length} câu)`;
    els.reviewSectionHint.textContent = "Đọc lại công thức chuẩn rồi bấm \"Ôn lại riêng các câu sai\" nhé";

    state.wrongAnswers.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "wrong-item";

      const top = document.createElement("div");
      top.className = "wrong-item-top";
      top.innerHTML = `
        <span class="topic-badge">${escapeSvgText(item.question.topic || "Toán học")}</span>
        <span class="muted-hint">Câu sai #${idx + 1}</span>
      `;

      const qDiv = document.createElement("div");
      qDiv.className = "wrong-item-q";
      qDiv.textContent = item.question.question;

      const answersRow = document.createElement("div");
      answersRow.className = "wrong-answers-row";

      const userAns = document.createElement("div");
      userAns.className = "ans-pill user-wrong";
      const userLabel = document.createElement("small");
      userLabel.textContent = "Bạn đã chọn";
      const userVal = document.createElement("div");
      userVal.textContent = item.chosenOptionText;
      userAns.appendChild(userLabel);
      userAns.appendChild(userVal);

      const rightAns = document.createElement("div");
      rightAns.className = "ans-pill right-ans";
      const rightLabel = document.createElement("small");
      rightLabel.textContent = "Đáp án đúng";
      const rightVal = document.createElement("div");
      rightVal.textContent = item.correctOptionText;
      rightAns.appendChild(rightLabel);
      rightAns.appendChild(rightVal);

      answersRow.appendChild(userAns);
      answersRow.appendChild(rightAns);

      const expDiv = document.createElement("div");
      expDiv.className = "wrong-item-exp";
      expDiv.textContent = item.question.explanation || "";

      card.appendChild(top);
      card.appendChild(qDiv);
      card.appendChild(answersRow);
      if (item.question.explanation) {
        card.appendChild(expDiv);
      }

      els.wrongList.appendChild(card);
    });

    // Render KaTeX cho toàn bộ danh sách câu sai
    renderMath(els.wrongList);
  }

  // ==================== GẮN SỰ KIỆN ====================
  function bindEvents() {
    // Topbar
    els.brandHomeBtn.addEventListener("click", () => {
      SoundFX.click();
      renderHomeStats();
      showScreen("home");
    });

    els.themeToggle.addEventListener("click", () => {
      SoundFX.click();
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.soundToggle.addEventListener("click", () => {
      applySound(!state.soundEnabled);
      if (state.soundEnabled) SoundFX.click();
    });

    // Home count chips
    els.countList.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        SoundFX.click();
        state.selectedCount = chip.dataset.count;
        updateHomeSelectionUI();
      });
    });

    els.btnStartQuiz.addEventListener("click", () => {
      SoundFX.click();
      startQuizSession(null, false);
    });

    els.btnResetStats.addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xóa điểm kỷ lục và lịch sử ôn tập trên trình duyệt này?")) {
        saveStats(getDefaultStats());
        renderHomeStats();
      }
    });

    // Quiz
    els.btnQuitQuiz.addEventListener("click", () => {
      SoundFX.click();
      renderHomeStats();
      showScreen("home");
    });

    els.btnNextQuestion.addEventListener("click", goToNextQuestion);

    // Result
    els.btnRetryWrong.addEventListener("click", () => {
      SoundFX.click();
      const missedRawQuestions = state.wrongAnswers.map((w) => ({
        id: w.question.id,
        topic: w.question.topic,
        question: w.question.question,
        options: w.question.options,
        correctIndex: w.question.correctIndex,
        explanation: w.question.explanation
      }));
      startQuizSession(missedRawQuestions, true);
    });

    els.btnReplaySame.addEventListener("click", () => {
      SoundFX.click();
      startQuizSession(state.lastSessionBaseQuestions, false);
    });

    els.btnNewQuiz.addEventListener("click", () => {
      SoundFX.click();
      renderHomeStats();
      showScreen("home");
    });

    // Phím tắt 1-4 chọn đáp án và Enter chuyển câu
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

  // ==================== KHỞI TẠO ====================
  function init() {
    // Khôi phục theme & âm thanh
    let savedTheme = "light";
    let savedSound = true;
    try {
      savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
      const s = localStorage.getItem(STORAGE_KEYS.SOUND);
      if (s === "off") savedSound = false;
    } catch {}

    applyTheme(savedTheme);
    applySound(savedSound);

    renderHomeStats();
    renderTopicChips();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
