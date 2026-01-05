// Quiz Game (Starter)
// Vibe Learning: make one small change, test it, then explain what happened.

const questionTitle = document.getElementById("questionTitle");
const choicesEl = document.getElementById("choices");
const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress");
const restartBtn = document.getElementById("restartBtn");

// TODO: Add more questions.
// Each question has: question (string), choices (array), answer (index)
const questions = [
  {
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Tech Machine Language",
      "Hyperlinks and Text Markup"
    ],
    answer: 0
  },
  {
    question: "What does CSS mainly control?",
    choices: ["Structure", "Styling", "Database"],
    answer: 1
  }
];

// State (what the app remembers right now)
let currentQuestion = 0;
let score = 0;
let locked = false; // prevents double-click answering

function setStatus(message, type = "") {
  statusEl.className = "status" + (type ? " " + type : "");
  statusEl.textContent = message;
}

function updateProgress() {
  progressEl.textContent = `${Math.min(currentQuestion + 1, questions.length)} of ${questions.length}`;
}

// TODO: Build the UI for the current question.
// Hints:
// - Use questions[currentQuestion]
// - Clear choicesEl first
// - Create a <button> for each choice
// - On click, call checkAnswer(index)
function showQuestion() {
  const q = questions[currentQuestion];

  questionTitle.textContent = q.question;
  updateProgress();
  setStatus("Choose an answer…");

  choicesEl.innerHTML = "";
  locked = false;

  // TODO: create buttons here
}

function disableChoiceButtons() {
  const buttons = choicesEl.querySelectorAll("button");
  buttons.forEach(btn => (btn.disabled = true));
}

// TODO: Check if selected answer is correct.
// Requirements:
// - Prevent answering twice (use `locked`)
// - Show feedback in status
// - Update score if correct
// - Disable buttons after answering
// - Move to next question after a short delay (e.g., 700ms)
function checkAnswer(selectedIndex) {
  if (locked) return;
  locked = true;

  const q = questions[currentQuestion];
  const correctIndex = q.answer;

  // TODO: compare selectedIndex to correctIndex
  // TODO: update score
  // TODO: show feedback (success/error)
  // TODO: disable buttons

  // TODO: go next after delay
}

function showResults() {
  questionTitle.textContent = "Quiz Complete!";
  choicesEl.innerHTML = "";
  updateProgress();

  // TODO: show score out of total
  setStatus("TODO: Show your final score here.");
}

function nextStep() {
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  locked = false;
  nextStep();
}

restartBtn.addEventListener("click", restartQuiz);

// Start the app
nextStep();
