// --- Quiz App ---
// Récupération des éléments HTML
const screens = {
  start: document.getElementById("screen-start"),
  quiz: document.getElementById("screen-quiz"),
  end: document.getElementById("screen-end"),
};

const btnStart = document.getElementById("btn-start");
const btnNext = document.getElementById("btn-next");
const btnSkip = document.getElementById("btn-skip");
const btnRestart = document.getElementById("btn-restart");
const btnReview = document.getElementById("btn-review");

const statQuestion = document.getElementById("stat-question");
const statScore = document.getElementById("stat-score");
const statTimer = document.getElementById("stat-timer");
const progressBar = document.getElementById("progress-bar");
const feedback = document.getElementById("feedback");
const questionTitle = document.getElementById("title-quiz");
const choiceButtons = document.querySelectorAll(".choice");
const finalScore = document.getElementById("final-score");

let questions = [];
let currentIndex = 0;
let score = 0;
let timerInterval;
let seconds = 0;

// Charger les questions depuis le fichier JSON
// Charger les questions depuis le fichier JSON fourni
async function loadQuestions() {
  const res = await fetch("JSON/questions.json");
  let allQuestions = await res.json();

  // Mélanger les questions (Fisher–Yates shuffle)
  for (let i = allQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
  }

  // Garder seulement 10 questions
  questions = allQuestions.slice(0, 10);
}

// Charger les questions depuis le fichier JSON fourni
async function loadQuestions() {
  const res = await fetch("JSON/questions.json");
  let allQuestions = await res.json();

  // Mélanger les questions (Fisher–Yates shuffle)
  function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

  // Garder seulement 10 questions
  questions = allQuestions.slice(0, 10);
}

// Fonction pour démarrer le quiz
function startQuiz() {
  currentIndex = 0;
  score = 0;
  seconds = 0;
  statScore.textContent = score;
  screens.start.classList.remove("is-active");
  screens.end.classList.remove("is-active");
  screens.quiz.classList.add("is-active");
  startTimer();
  showQuestion();
}

// Charger les questions depuis le fichier JSON
// Charger les questions depuis le fichier JSON fourni
async function loadQuestions() {
  const res = await fetch("JSON/questions.json");
  let allQuestions = await res.json();

  // Mélanger les questions (Fisher–Yates shuffle)
  for (let i = allQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
  }

  // Garder seulement 10 questions
  questions = allQuestions.slice(0, 10);
}

// Charger les questions depuis le fichier JSON fourni
async function loadQuestions() {
  const res = await fetch("JSON/questions.json");
  let allQuestions = await res.json();

  // Mélanger les questions (Fisher–Yates shuffle)
  function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

  // Garder seulement 10 questions
  questions = allQuestions.slice(0, 10);
}

// Fonction pour afficher une question
function showQuestion() {
  resetState();
  let q = questions[currentIndex];
  statQuestion.textContent = currentIndex + 1 + "/" + questions.length;
  questionTitle.textContent = q.question;

  choiceButtons.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.onclick = () => selectAnswer(btn, q.options[q.correctIndex]);
  });

  progressBar.style.width = (currentIndex / questions.length) * 100 + "%";
}

// Fonction de réinitialisation de l'état
function resetState() {
  feedback.textContent = "Sélectionne une réponse.";
  choiceButtons.forEach((btn) => {
    btn.disabled = false;
    btn.classList.remove("is-correct", "is-wrong");
  });
}

// Quand on choisit une réponse
function selectAnswer(button, correctAnswer) {
  choiceButtons.forEach((btn) => (btn.disabled = true));
  if (button.textContent === correctAnswer) {
    button.classList.add("is-correct");
    feedback.textContent = "✅ Bonne réponse !";
    score++;
    statScore.textContent = score;
  } else {
    button.classList.add("is-wrong");
    feedback.textContent =
      "❌ Mauvaise réponse. Réponse correcte : " + correctAnswer;
  }
}

// Passer à la question suivante
function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}


}

// Fin du quiz
function endQuiz() {
  clearInterval(timerInterval);
  screens.quiz.classList.remove("is-active");
  screens.end.classList.add("is-active");
  finalScore.textContent = score + "/" + questions.length;
}

// Rejouer
function restartQuiz() {
  startQuiz();
}

// Timer
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    seconds++;
    let min = String(Math.floor(seconds / 60)).padStart(2, "0");
    let sec = String(seconds % 60).padStart(2, "0");
    statTimer.textContent = min + ":" + sec;
  }, 1000);
}

// Écouteurs
btnStart.addEventListener("click", startQuiz);
btnNext.addEventListener("click", nextQuestion);
btnSkip.addEventListener("click", skipQuestion);
btnRestart.addEventListener("click", restartQuiz);

// Charger les questions avant de commencer
loadQuestions();
