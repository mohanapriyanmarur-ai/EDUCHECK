// ============================================================
// script.js — Smart Study Platform Frontend
// Handles navigation, API calls, quiz logic, and feedback UI
// ============================================================

// ── API Base URL ──────────────────────────────────────────────
// Change this if you deploy the backend elsewhere
const API = "http://localhost:3000/api";

// ── State ─────────────────────────────────────────────────────
let currentSubject = null;   // Active subject key
let quizConfig = {           // Quiz settings
  subject: "biology",
  count: 5,
  timer: 0
};
let quizState = {            // Active quiz runtime state
  questions: [],
  currentIndex: 0,
  answers: [],
  timerInterval: null,
  timeLeft: 0
};

// ── DOM Ready ─────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initMobileMenu();
  initMaterials();
  initWorkspace();
  initQuiz();
});

// ═══════════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════════

/**
 * Wire up all nav buttons (desktop + mobile) to section switching.
 */
function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.section;
      showSection(target);
      // Close mobile menu after tap
      document.getElementById("mobileNav").classList.remove("open");
      document.getElementById("hamburgerBtn").classList.remove("open");
    });
  });
}

/**
 * Show a specific section and update nav state.
 * @param {string} sectionId — one of: home | materials | workspace | quiz
 */
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  // Show target
  const target = document.getElementById(`section-${sectionId}`);
  if (target) target.classList.add("active");

  // Update active nav button state
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
}

// ── Mobile hamburger ──────────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById("hamburgerBtn");
  const nav = document.getElementById("mobileNav");
  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    nav.classList.toggle("open");
  });
}

// ═══════════════════════════════════════════════════════════════
// STUDY MATERIALS
// ═══════════════════════════════════════════════════════════════

function initMaterials() {
  loadSubjects();

  document.getElementById("backToSubjects").addEventListener("click", showSubjectGrid);
  document.getElementById("backToTopics").addEventListener("click", () => {
    showTopicsPanel(currentSubject);
  });
}

/**
 * Fetch and render all subjects from the API.
 */
async function loadSubjects() {
  const grid = document.getElementById("subjectGrid");
  grid.innerHTML = '<div class="loading-spinner">Loading subjects…</div>';

  try {
    const res = await fetch(`${API}/subjects`);
    const data = await res.json();

    if (!data.success) throw new Error("API error");

    grid.innerHTML = data.subjects.map(s => `
      <div class="subject-card" onclick="showTopicsPanel('${s.id}')"
           style="border-color: ${s.color}20;">
        <div class="subject-icon">${s.icon}</div>
        <h3>${s.name}</h3>
        <p>${s.topicCount} topic${s.topicCount !== 1 ? "s" : ""}</p>
      </div>
    `).join("");
  } catch (err) {
    grid.innerHTML = '<p style="color:var(--red);text-align:center">Could not load subjects. Is the server running?</p>';
  }
}

/**
 * Fetch and render topics for a specific subject.
 */
async function showTopicsPanel(subjectId) {
  currentSubject = subjectId;

  // Toggle panels
  document.getElementById("subjectGrid").classList.add("hidden");
  document.getElementById("topicsPanel").classList.remove("hidden");
  document.getElementById("contentViewer").classList.add("hidden");

  const listEl = document.getElementById("topicsList");
  const titleEl = document.getElementById("topicsTitle");
  listEl.innerHTML = '<div class="loading-spinner">Loading topics…</div>';

  try {
    const res = await fetch(`${API}/materials/${subjectId}`);
    const data = await res.json();
    if (!data.success) throw new Error("API error");

    titleEl.textContent = `📚 ${data.subject} — Topics`;

    listEl.innerHTML = data.topics.map(t => `
      <div class="topic-item" onclick="loadTopicContent('${subjectId}', '${t.id}')">
        <div class="topic-item-icon">📄</div>
        <div>
          <h4>${t.title}</h4>
          <span>${t.type === "notes" ? "📝 Notes" : "📖 Reading"}</span>
        </div>
      </div>
    `).join("");
  } catch (err) {
    listEl.innerHTML = '<p style="color:var(--red)">Could not load topics.</p>';
  }
}

/**
 * Fetch and render full content for a specific topic.
 */
async function loadTopicContent(subjectId, topicId) {
  document.getElementById("topicsPanel").classList.add("hidden");
  document.getElementById("contentViewer").classList.remove("hidden");

  const titleEl   = document.getElementById("contentTitle");
  const bodyEl    = document.getElementById("contentBody");
  const badgeEl   = document.getElementById("contentBadge");

  bodyEl.innerHTML = '<div class="loading-spinner">Loading content…</div>';

  try {
    const res = await fetch(`${API}/materials/${subjectId}/${topicId}`);
    const data = await res.json();
    if (!data.success) throw new Error("API error");

    titleEl.textContent = data.topic.title;
    badgeEl.textContent = data.topic.type === "notes" ? "Notes" : "Reading";

    // Render Markdown using marked.js
    bodyEl.innerHTML = marked.parse(data.topic.content);
  } catch (err) {
    bodyEl.innerHTML = '<p style="color:var(--red)">Could not load content.</p>';
  }
}

/** Return to subject grid from topics view */
function showSubjectGrid() {
  document.getElementById("subjectGrid").classList.remove("hidden");
  document.getElementById("topicsPanel").classList.add("hidden");
  document.getElementById("contentViewer").classList.add("hidden");
}

// ═══════════════════════════════════════════════════════════════
// ANSWER WRITING WORKSPACE
// ═══════════════════════════════════════════════════════════════

function initWorkspace() {
  loadPracticeQuestions();

  const textarea = document.getElementById("answerEditor");
  const select   = document.getElementById("questionSelect");
  const submitBtn = document.getElementById("submitAnswer");
  const clearBtn  = document.getElementById("clearAnswer");

  // Live word counter
  textarea.addEventListener("input", () => {
    const words = textarea.value.trim().split(/\s+/).filter(Boolean).length;
    document.getElementById("wordCount").textContent = words;
  });

  // Show question when selected
  select.addEventListener("change", () => {
    const qId = select.value;
    const qDisplay = document.getElementById("questionDisplay");
    const qText    = document.getElementById("questionText");

    if (qId) {
      // Fetch the question text from the selected option label
      const selectedOpt = select.options[select.selectedIndex];
      qText.textContent = selectedOpt.dataset.question || selectedOpt.text;
      qDisplay.classList.remove("hidden");
    } else {
      qDisplay.classList.add("hidden");
    }
  });

  // Clear button
  clearBtn.addEventListener("click", () => {
    textarea.value = "";
    document.getElementById("wordCount").textContent = "0";
    resetFeedback();
  });

  // Submit button
  submitBtn.addEventListener("click", submitAnswer);
}

/**
 * Load practice questions from the API into the select dropdown.
 */
async function loadPracticeQuestions() {
  const select = document.getElementById("questionSelect");
  try {
    const res  = await fetch(`${API}/correction/questions`);
    const data = await res.json();
    if (!data.success) return;

    data.questions.forEach(q => {
      const opt = document.createElement("option");
      opt.value = q.id;
      opt.textContent = q.question.length > 70 ? q.question.slice(0, 70) + "…" : q.question;
      opt.dataset.question = q.question;
      select.appendChild(opt);
    });
  } catch (err) {
    console.error("Could not load questions", err);
  }
}

/**
 * Submit the student's answer to the API and display feedback.
 */
async function submitAnswer() {
  const questionId    = document.getElementById("questionSelect").value;
  const studentAnswer = document.getElementById("answerEditor").value.trim();
  const feedbackPanel = document.getElementById("feedbackPanel");
  const submitBtn     = document.getElementById("submitAnswer");

  // Validation
  if (!questionId) {
    alert("Please select a question first.");
    return;
  }
  if (studentAnswer.length < 10) {
    alert("Please write a more complete answer before submitting.");
    return;
  }

  // Loading state
  submitBtn.disabled = true;
  submitBtn.textContent = "Checking…";
  feedbackPanel.innerHTML = '<div class="feedback-placeholder"><div class="placeholder-icon">⏳</div><p>Analysing your answer…</p></div>';

  try {
    const res = await fetch(`${API}/correction/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId, studentAnswer })
    });
    const data = await res.json();
    if (!data.success) throw new Error("API error");

    renderFeedback(feedbackPanel, data);
  } catch (err) {
    feedbackPanel.innerHTML = '<div class="feedback-placeholder"><p style="color:var(--red)">Could not get feedback. Is the server running?</p></div>';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "🔍 Check My Answer";
  }
}

/**
 * Render the correction feedback into the feedback panel.
 */
function renderFeedback(panel, data) {
  const { analysis, correctAnswer } = data;
  const { grade, annotated, coverageScore, feedback } = analysis;

  // Build annotated answer HTML
  const annotatedHTML = annotated.map(token =>
    `<span class="${token.status === "correct" ? "word-correct" : "word-neutral"}">${escHtml(token.word)} </span>`
  ).join("");

  // Score bar width
  const barWidth = Math.min(coverageScore, 100);

  panel.innerHTML = `
    <!-- Grade bar -->
    <div class="grade-bar">
      <div class="grade-letter" style="background:${grade.color}">${grade.letter}</div>
      <div class="grade-info">
        <h4>${grade.label}</h4>
        <p>Coverage score: ${coverageScore}%</p>
      </div>
    </div>

    <!-- Score progress bar -->
    <div class="score-bar-wrap">
      <div class="score-bar-fill" style="width:${barWidth}%; background:${grade.color}"></div>
    </div>

    <!-- Annotated answer -->
    <p style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--navy);margin-bottom:.4rem;">
      Your Answer <span style="font-weight:400;color:var(--text-muted)">(green = key concepts found)</span>
    </p>
    <div class="annotated-answer">${annotatedHTML}</div>

    <!-- Feedback messages -->
    <div class="feedback-messages">
      ${feedback.map(msg => `<div class="feedback-msg">${escHtml(msg)}</div>`).join("")}
    </div>

    <!-- Model answer -->
    <div class="correct-answer-box">
      <h4>✅ Model Answer</h4>
      <p>${escHtml(correctAnswer)}</p>
    </div>
  `;
}

/** Reset the feedback panel to its placeholder state */
function resetFeedback() {
  document.getElementById("feedbackPanel").innerHTML = `
    <div class="feedback-placeholder">
      <div class="placeholder-icon">🔍</div>
      <p>Write your answer and click <strong>"Check My Answer"</strong> to see detailed feedback here.</p>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════════════
// QUICK QUIZ
// ═══════════════════════════════════════════════════════════════

function initQuiz() {
  // Subject pill selection
  document.getElementById("quizSubjectPills").addEventListener("click", e => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    selectPill("quizSubjectPills", pill);
    quizConfig.subject = pill.dataset.subject;
  });

  // Count pill selection
  document.getElementById("quizCountPills").addEventListener("click", e => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    selectPill("quizCountPills", pill);
    quizConfig.count = parseInt(pill.dataset.count);
  });

  // Timer pill selection
  document.getElementById("quizTimerPills").addEventListener("click", e => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    selectPill("quizTimerPills", pill);
    quizConfig.timer = parseInt(pill.dataset.timer);
  });

  // Start quiz
  document.getElementById("startQuizBtn").addEventListener("click", startQuiz);

  // Next question
  document.getElementById("nextQuestionBtn").addEventListener("click", nextQuestion);

  // Retry
  document.getElementById("retryQuizBtn").addEventListener("click", () => {
    showQuizScreen("setup");
  });
}

/** Make only one pill active in a group */
function selectPill(groupId, activePill) {
  document.getElementById(groupId).querySelectorAll(".pill").forEach(p => {
    p.classList.toggle("active", p === activePill);
  });
}

/** Show one of: setup | active | result */
function showQuizScreen(screen) {
  document.getElementById("quizSetup").classList.toggle("hidden",  screen !== "setup");
  document.getElementById("quizActive").classList.toggle("hidden", screen !== "active");
  document.getElementById("quizResult").classList.toggle("hidden", screen !== "result");
}

/**
 * Fetch questions from API and start the quiz.
 */
async function startQuiz() {
  const btn = document.getElementById("startQuizBtn");
  btn.disabled = true;
  btn.textContent = "Loading…";

  try {
    const res = await fetch(`${API}/quiz/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: quizConfig.subject, count: quizConfig.count })
    });
    const data = await res.json();
    if (!data.success) throw new Error("API error");

    // Reset quiz state
    quizState.questions   = data.questions;
    quizState.currentIndex = 0;
    quizState.answers     = [];
    clearQuizTimer();

    showQuizScreen("active");
    renderQuestion();
  } catch (err) {
    alert("Could not start quiz. Is the server running?");
  } finally {
    btn.disabled = false;
    btn.textContent = "🚀 Start Quiz";
  }
}

/**
 * Render the current question card.
 */
function renderQuestion() {
  const q = quizState.questions[quizState.currentIndex];
  const total = quizState.questions.length;
  const idx   = quizState.currentIndex;

  // Progress
  document.getElementById("quizProgressText").textContent = `Question ${idx + 1} of ${total}`;
  const pct = ((idx + 1) / total) * 100;
  document.getElementById("progressBarFill").style.width = `${pct}%`;

  // Question text
  document.getElementById("qNumber").textContent = `Q${idx + 1}`;
  document.getElementById("qText").textContent   = q.question;

  // Options
  const letters = ["A", "B", "C", "D"];
  const optGrid = document.getElementById("optionsGrid");
  optGrid.innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" data-index="${i}" onclick="selectOption(this, ${i})">
      <span class="option-letter">${letters[i]}</span>
      <span>${escHtml(opt)}</span>
    </button>
  `).join("");

  // Reset Next button
  const nextBtn = document.getElementById("nextQuestionBtn");
  nextBtn.disabled = true;
  nextBtn.textContent = idx === total - 1 ? "Finish Quiz 🎉" : "Next →";

  // Start timer if configured
  if (quizConfig.timer > 0) {
    startQuizTimer(quizConfig.timer);
  } else {
    document.getElementById("timerBox").style.display = "none";
  }
}

/**
 * Handle option selection — locks in the answer and enables Next.
 */
function selectOption(clickedBtn, optionIndex) {
  // Already answered this question
  if (!document.getElementById("nextQuestionBtn").disabled) return;

  // Highlight selection
  document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  clickedBtn.classList.add("selected");

  // Store the answer
  quizState.answers[quizState.currentIndex] = {
    questionId: quizState.questions[quizState.currentIndex].id,
    selectedOption: optionIndex
  };

  // Enable Next
  document.getElementById("nextQuestionBtn").disabled = false;
  clearQuizTimer();
}

/**
 * Advance to the next question or submit the quiz.
 */
async function nextQuestion() {
  quizState.currentIndex++;

  if (quizState.currentIndex < quizState.questions.length) {
    renderQuestion();
  } else {
    await submitQuiz();
  }
}

/**
 * Submit the completed quiz to the API and display results.
 */
async function submitQuiz() {
  try {
    // Fill in missing answers (if timer ran out)
    const allAnswers = quizState.questions.map((q, i) =>
      quizState.answers[i] || { questionId: q.id, selectedOption: -1 }
    );

    const res = await fetch(`${API}/quiz/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: quizConfig.subject, answers: allAnswers })
    });
    const data = await res.json();
    if (!data.success) throw new Error("API error");

    renderResults(data);
    showQuizScreen("result");
  } catch (err) {
    alert("Could not submit quiz. Is the server running?");
  }
}

/**
 * Render the results screen.
 */
function renderResults(data) {
  const { score, total, percentage, results } = data;

  document.getElementById("resultScore").textContent   = `${score}/${total}`;
  document.getElementById("resultPercent").textContent  = `${percentage}%`;

  // Result message
  let msg = "Quiz Complete!";
  let subMsg = "";
  if (percentage >= 90) { msg = "🎉 Outstanding!"; subMsg = "You nailed it! Truly exceptional performance."; }
  else if (percentage >= 75) { msg = "✅ Well Done!"; subMsg = "Great score! Keep it up and aim for 90%+."; }
  else if (percentage >= 60) { msg = "👍 Good Effort!"; subMsg = "You're on the right track. Review the missed questions."; }
  else if (percentage >= 40) { msg = "📚 Keep Studying!"; subMsg = "A decent attempt. Focus on the explanations below."; }
  else { msg = "💪 Don't Give Up!"; subMsg = "Review your notes and try again. You've got this!"; }

  document.getElementById("resultMessage").textContent   = msg;
  document.getElementById("resultSubMessage").textContent = subMsg;

  // Color the result circle
  const circle = document.getElementById("resultCircle");
  if (percentage >= 75) circle.style.boxShadow = "0 0 0 8px var(--emerald-l)";
  else if (percentage >= 50) circle.style.boxShadow = "0 0 0 8px #fef3c7";
  else circle.style.boxShadow = "0 0 0 8px var(--red-l)";

  // Render question review
  const letters = ["A", "B", "C", "D"];
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = results.map((r, idx) => `
    <div class="review-item ${r.isCorrect ? "" : "wrong"}">
      <div class="ri-header">
        <span class="ri-q">Q${idx + 1}: ${escHtml(r.question)}</span>
        <span class="ri-badge ${r.isCorrect ? "" : "wrong"}">${r.isCorrect ? "✅ Correct" : "❌ Wrong"}</span>
      </div>
      ${!r.isCorrect ? `
        <p class="ri-answer">Your answer: <strong>${r.selectedOption >= 0 ? escHtml(r.options[r.selectedOption]) : "Not answered"}</strong></p>
        <p class="ri-answer">Correct answer: <strong>${escHtml(r.options[r.correctOption])}</strong></p>
      ` : `
        <p class="ri-answer">Your answer: <strong>${escHtml(r.options[r.selectedOption])}</strong></p>
      `}
      <p class="ri-exp">💡 ${escHtml(r.explanation)}</p>
    </div>
  `).join("");
}

// ── Quiz Timer ────────────────────────────────────────────────

function startQuizTimer(seconds) {
  const timerBox = document.getElementById("timerBox");
  const timerDisplay = document.getElementById("timerDisplay");
  timerBox.style.display = "flex";
  quizState.timeLeft = seconds;
  timerDisplay.textContent = formatTime(seconds);
  timerBox.classList.remove("warning");

  quizState.timerInterval = setInterval(() => {
    quizState.timeLeft--;
    timerDisplay.textContent = formatTime(quizState.timeLeft);

    if (quizState.timeLeft <= 10) timerBox.classList.add("warning");

    if (quizState.timeLeft <= 0) {
      clearQuizTimer();
      // Auto-advance with no answer
      document.getElementById("nextQuestionBtn").disabled = false;
      nextQuestion();
    }
  }, 1000);
}

function clearQuizTimer() {
  if (quizState.timerInterval) {
    clearInterval(quizState.timerInterval);
    quizState.timerInterval = null;
  }
  document.getElementById("timerBox").classList.remove("warning");
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// ── Utility ───────────────────────────────────────────────────

/** Escape HTML to prevent XSS in dynamic content */
function escHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
