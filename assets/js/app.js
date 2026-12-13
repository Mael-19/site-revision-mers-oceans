/* ============================================================
   App — navigation, XP, cartes mémoire, quiz, jeux d'association
   ============================================================ */

const XP_KEY = "xp_mers_oceans_v1";
const MASTERED_KEY = "mastered_mers_oceans_v1";

const RANKS = [
  { min: 0, name: "🤿 Moussaillon" },
  { min: 100, name: "⛵ Matelot" },
  { min: 250, name: "🛥️ Second" },
  { min: 450, name: "🚢 Lieutenant" },
  { min: 700, name: "⚓ Capitaine" },
  { min: 1000, name: "🛳️ Vice-amiral" },
  { min: 1400, name: "👑 Amiral des océans" }
];
const LEVEL_STEP = 100;

let xp = parseInt(localStorage.getItem(XP_KEY) || "0", 10);
let mastered = new Set(JSON.parse(localStorage.getItem(MASTERED_KEY) || "[]"));

/* ---------- XP ---------- */
function rankFor(v) {
  let r = RANKS[0];
  for (const rank of RANKS) if (v >= rank.min) r = rank;
  return r;
}
function nextRank(v) {
  for (const rank of RANKS) if (v < rank.min) return rank;
  return null;
}
function addXP(amount, reason) {
  xp += amount;
  localStorage.setItem(XP_KEY, String(xp));
  renderXP();
  toast(`+${amount} XP — ${reason}`);
}
function renderXP() {
  const rank = rankFor(xp);
  const next = nextRank(xp);
  const prevMin = RANKS.filter(r => r.min <= xp).pop().min;
  const span = next ? next.min - prevMin : LEVEL_STEP;
  const done = next ? xp - prevMin : LEVEL_STEP;
  const pct = Math.min(100, Math.round((done / span) * 100));
  document.getElementById("xpFill").style.width = pct + "%";
  document.getElementById("xpCount").textContent = xp + " XP";
  document.getElementById("xpRank").textContent = rank.name;
  document.getElementById("xpLabel").textContent = next
    ? `Niveau ${RANKS.indexOf(rank) + 1} · ${done} / ${span} XP`
    : `Niveau max · ${xp} XP`;
}
let toastTimer = null;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Navigation ---------- */
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
    document.getElementById("view-" + btn.dataset.view).classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

/* ---------- Cartes mémoire ---------- */
const cardCategories = { all: "Toutes", notions: "Notions", chiffres: "Chiffres", malacca: "Malacca" };
let currentFilter = "all";

function renderCards() {
  const wrap = document.getElementById("flashcards");
  wrap.innerHTML = "";
  const list = FLASHCARDS.filter(c => currentFilter === "all" || c.cat === currentFilter);
  list.forEach((card, i) => {
    const key = card.front;
    const el = document.createElement("div");
    el.className = "flashcard" + (mastered.has(key) ? " mastered" : "");
    el.innerHTML = `
      <div class="flash-inner">
        <div class="flash-face flash-front">
          <span class="flash-cat">${cardCategories[card.cat]}</span>
          <p>${card.front}</p>
          <span class="flash-hint">Clique pour retourner</span>
        </div>
        <div class="flash-face flash-back">
          <p>${card.back}</p>
        </div>
      </div>
      <div class="flash-actions">
        <button class="btn-mini know" title="Je maîtrise cette carte">🖊️ Je sais</button>
        <button class="btn-mini review" title="Revoir cette carte plus tard">🔁 Revoir</button>
      </div>`;
    const inner = el.querySelector(".flash-inner");
    inner.addEventListener("click", () => el.classList.toggle("flipped"));
    el.querySelector(".know").addEventListener("click", e => {
      e.stopPropagation();
      if (!mastered.has(key)) {
        mastered.add(key);
        localStorage.setItem(MASTERED_KEY, JSON.stringify([...mastered]));
        el.classList.add("mastered");
        addXP(10, "carte maîtrisée");
        updateCardsProgress();
      } else {
        toast("Carte déjà maîtrisée 😉");
      }
    });
    el.querySelector(".review").addEventListener("click", e => {
      e.stopPropagation();
      mastered.delete(key);
      localStorage.setItem(MASTERED_KEY, JSON.stringify([...mastered]));
      el.classList.remove("mastered");
      el.classList.remove("flipped");
      updateCardsProgress();
      toast("Carte à revoir");
    });
    wrap.appendChild(el);
  });
  updateCardsProgress();
}

function updateCardsProgress() {
  const el = document.getElementById("cardsProgress");
  el.textContent = `🖊️ ${mastered.size} / ${FLASHCARDS.length} cartes maîtrisées`;
  if (mastered.size === FLASHCARDS.length) el.textContent += " — Bravo, tu es prêt pour le bac ! 🏆";
}

document.getElementById("cardFilters").addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll("#cardFilters .filter").forEach(f => f.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderCards();
});

/* ---------- Quiz ---------- */
let currentQuiz = null;
let quizState = null;

function renderQuizChooser() {
  const wrap = document.getElementById("quizChooser");
  wrap.innerHTML = "";
  Object.entries(QUIZZES).forEach(([id, quiz]) => {
    const btn = document.createElement("button");
    btn.className = "choice-card";
    btn.innerHTML = `<strong>${quiz.title}</strong><span>${quiz.questions.length} questions</span>`;
    btn.addEventListener("click", () => startQuiz(id));
    wrap.appendChild(btn);
  });
}

function startQuiz(id) {
  currentQuiz = id;
  const quiz = QUIZZES[id];
  quizState = { index: 0, score: 0, answers: [] };
  document.getElementById("quizArea").innerHTML = `
    <div class="quiz-box card">
      <h3>${quiz.title}</h3>
      <div class="quiz-progress"><div id="quizProgressFill"></div></div>
      <p class="quiz-step" id="quizStep"></p>
      <div id="quizQuestion"></div>
      <div class="quiz-score" id="quizScoreTag">Score : 0</div>
    </div>`;
  showQuestion();
}

function showQuestion() {
  const quiz = QUIZZES[currentQuiz];
  const st = quizState;
  const total = quiz.questions.length;
  document.getElementById("quizProgressFill").style.width = (st.index / total) * 100 + "%";
  document.getElementById("quizStep").textContent = `Question ${st.index + 1} / ${total}`;
  document.getElementById("quizScoreTag").textContent = `Score : ${st.score}`;
  const q = quiz.questions[st.index];
  const box = document.getElementById("quizQuestion");
  box.innerHTML = `<p class="quiz-q">${q.q}</p><div class="quiz-answers" id="quizAnswers"></div>`;
  const answers = document.getElementById("quizAnswers");
  if (q.isText) {
    answers.innerHTML = `
      <input type="text" id="quizInput" placeholder="Ta réponse…" autocomplete="off">
      <button class="btn" id="quizValidate">Valider</button>`;
    const check = () => {
      const val = document.getElementById("quizInput").value.trim().toLowerCase();
      if (!val) return;
      finishAnswer(q.accept.some(a => val.includes(a)), q.a);
    };
    document.getElementById("quizValidate").addEventListener("click", check);
    document.getElementById("quizInput").addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    document.getElementById("quizInput").focus();
  } else {
    q.a.forEach((ans, i) => {
      const b = document.createElement("button");
      b.className = "answer";
      b.textContent = ans;
      b.addEventListener("click", () => finishAnswer(i === q.c, q.c));
      answers.appendChild(b);
    });
  }
}

function finishAnswer(correct, correctIndex) {
  const quiz = QUIZZES[currentQuiz];
  const st = quizState;
  const q = quiz.questions[st.index];
  const answersBox = document.getElementById("quizAnswers");
  answersBox.querySelectorAll(".answer").forEach((b, i) => {
    b.disabled = true;
    if (q.isText) return;
    if (i === correctIndex) b.classList.add("correct");
    else if (b === answersBox.querySelector(":focus")) b.classList.add("wrong");
  });
  if (q.isText) {
    const note = document.createElement("p");
    note.className = "quiz-reveal " + (correct ? "ok" : "ko");
    note.textContent = correct ? `✅ Exact ! (${q.a})` : `❌ Réponse : ${q.a}`;
    answersBox.appendChild(note);
  }
  if (correct) {
    st.score++;
    addXP(20, "bonne réponse");
  }
  document.getElementById("quizScoreTag").textContent = `Score : ${st.score}`;
  const nextBtn = document.createElement("button");
  nextBtn.className = "btn next";
  nextBtn.textContent = st.index + 1 < quiz.questions.length ? "Question suivante →" : "Voir mon résultat 🏁";
  nextBtn.addEventListener("click", () => {
    st.index++;
    if (st.index < quiz.questions.length) showQuestion();
    else endQuiz();
  });
  answersBox.appendChild(nextBtn);
}

function endQuiz() {
  const quiz = QUIZZES[currentQuiz];
  const st = quizState;
  const pct = Math.round((st.score / quiz.questions.length) * 100);
  let msg = "Courage, révise la fiche et retente ! 💪";
  if (pct >= 90) msg = "Excellent ! Tu maîtrises ce chapitre 🏆";
  else if (pct >= 70) msg = "Très bien ! Encore quelques détails à revoir 👍";
  else if (pct >= 50) msg = "Pas mal ! Continue les cartes mémoire 📚";
  addXP(30, "quiz terminé");
  document.getElementById("quizArea").innerHTML = `
    <div class="quiz-result card">
      <h3>${quiz.title}</h3>
      <div class="result-score">${st.score} / ${quiz.questions.length}</div>
      <div class="result-pct">${pct} %</div>
      <p>${msg}</p>
      <button class="btn" id="quizReplay">Recommencer</button>
      <button class="btn ghost" id="quizBack">Choisir un autre quiz</button>
    </div>`;
  document.getElementById("quizReplay").addEventListener("click", () => startQuiz(currentQuiz));
  document.getElementById("quizBack").addEventListener("click", () => {
    document.getElementById("quizArea").innerHTML = "";
  });
}

/* ---------- Jeux d'association ---------- */
let currentGame = null;

function renderGameChooser() {
  const wrap = document.getElementById("gameChooser");
  wrap.innerHTML = "";
  Object.entries(GAMES).forEach(([id, game]) => {
    const btn = document.createElement("button");
    btn.className = "choice-card";
    btn.innerHTML = `<strong>${game.title}</strong><span>${game.pairs.length} paires à associer</span>`;
    btn.addEventListener("click", () => startGame(id));
    wrap.appendChild(btn);
  });
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startGame(id) {
  currentGame = id;
  const game = GAMES[id];
  const left = game.pairs.map((p, i) => ({ i, text: p[0] }));
  const right = shuffle(game.pairs.map((p, i) => ({ i, text: p[1] })));
  const box = document.getElementById("gameArea");
  box.innerHTML = `
    <div class="game-box card">
      <h3>${game.title}</h3>
      <p class="hint">Clique un élément à gauche puis sa correspondance à droite (ou l'inverse). Associe les ${game.pairs.length} paires !</p>
      <div class="game-cols">
        <div class="game-col" id="gameLeft"></div>
        <div class="game-col" id="gameRight"></div>
      </div>
      <p class="game-score" id="gameScore">Paires trouvées : 0 / ${game.pairs.length}</p>
    </div>`;
  let selected = null;
  let found = 0;
  let errors = 0;
  const leftEl = document.getElementById("gameLeft");
  const rightEl = document.getElementById("gameRight");
  left.forEach(item => {
    const b = document.createElement("button");
    b.className = "game-tile";
    b.textContent = item.text;
    b.dataset.pair = item.i;
    b.dataset.side = "left";
    leftEl.appendChild(b);
  });
  right.forEach(item => {
    const b = document.createElement("button");
    b.className = "game-tile";
    b.textContent = item.text;
    b.dataset.pair = item.i;
    b.dataset.side = "right";
    rightEl.appendChild(b);
  });
  function handleClick(e) {
    const tile = e.target.closest(".game-tile");
    if (!tile || tile.classList.contains("done")) return;
    if (!selected) {
      selected = tile;
      tile.classList.add("selected");
      return;
    }
    if (selected === tile) {
      tile.classList.remove("selected");
      selected = null;
      return;
    }
    if (selected.dataset.side === tile.dataset.side) {
      selected.classList.remove("selected");
      selected = tile;
      tile.classList.add("selected");
      return;
    }
    if (selected.dataset.pair === tile.dataset.pair) {
      selected.classList.add("correct", "done");
      tile.classList.add("correct", "done");
      selected.classList.remove("selected");
      selected = null;
      found++;
      document.getElementById("gameScore").textContent = `Paires trouvées : ${found} / ${game.pairs.length}`;
      addXP(10, "paire associée");
      if (found === game.pairs.length) {
        const bonus = Math.max(20, 80 - errors * 5);
        addXP(bonus, `jeu terminé avec ${errors} erreur${errors > 1 ? "s" : ""}`);
        document.getElementById("gameScore").innerHTML = `🎉 Bravo ! Toutes les paires trouvées${errors ? ` (${errors} erreur${errors > 1 ? "s" : ""})` : " sans faute !"} <button class="btn" id="gameReplay">Rejouer</button>`;
        document.getElementById("gameReplay").addEventListener("click", () => startGame(currentGame));
      }
    } else {
      errors++;
      const a = selected, b = tile;
      a.classList.add("wrong");
      b.classList.add("wrong");
      a.classList.remove("selected");
      selected = null;
      setTimeout(() => { a.classList.remove("wrong"); b.classList.remove("wrong"); }, 600);
    }
  }
  box.querySelectorAll(".game-col").forEach(col => col.addEventListener("click", handleClick));
}

/* ---------- Notes de vidéos (localStorage) ---------- */
const NOTES_KEY = "notes_videos_mers_oceans_v1";
let videoNotes = {};
try { videoNotes = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}"); } catch (e) { videoNotes = {}; }

function initVideoNotes() {
  document.querySelectorAll(".video-notes").forEach(ta => {
    const key = ta.dataset.notekey;
    if (videoNotes[key]) ta.value = videoNotes[key];
    let saveTimer = null;
    ta.addEventListener("input", () => {
      videoNotes[key] = ta.value;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        localStorage.setItem(NOTES_KEY, JSON.stringify(videoNotes));
        const status = document.querySelector(`[data-statusfor="${key}"]`);
        if (status) {
          status.textContent = "✔ Enregistré";
          setTimeout(() => { status.textContent = ""; }, 1800);
        }
      }, 500);
    });
  });
}

/* ---------- Init ---------- */
document.getElementById("badgeCards").textContent = FLASHCARDS.length;
document.getElementById("badgeQuiz").textContent = Object.keys(QUIZZES).length;
renderCards();
renderQuizChooser();
renderGameChooser();
renderXP();
initVideoNotes();
