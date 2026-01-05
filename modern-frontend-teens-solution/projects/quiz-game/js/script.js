// Quiz Game (Solution)
// This is a complete working reference implementation that matches the book chapters.

const questionTitle = document.getElementById("questionTitle");
const choicesEl = document.getElementById("choices");
const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress");
const restartBtn = document.getElementById("restartBtn");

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
  },
  {
    question: "Which language adds interactivity in the browser?",
    choices: ["HTML", "CSS", "JavaScript"],
    answer: 2
  },
  {
    question: "In an array, what is the first index?",
    choices: ["0", "1", "It depends"],
    answer: 0
  },
  {
    question: "What does `event.preventDefault()` do (in forms)?",
    choices: [
      "Stops the page reload caused by form submit",
      "Prevents CSS from loading",
      "Prevents JavaScript from running"
    ],
    answer: 0
  }
];

// State
let currentQuestion = 0;
let score = 0;
let locked = false;

function setStatus(message, type = "") {
  statusEl.className = "status" + (type ? " " + type : "");
  statusEl.textContent = message;
}

function updateProgress() {
  // Example: "3 of 5" while answering; "5 of 5" at the end
  const shown = Math.min(currentQuestion + 1, questions.length);
  progressEl.textContent = `${shown} of ${questions.length}`;
}

function clearChoices() {
  choicesEl.innerHTML = "";
}

function createChoiceButton(label, index) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn choice";
  btn.textContent = label;
  btn.addEventListener("click", () => checkAnswer(index));
  return btn;
}

function disableChoiceButtons() {
  const buttons = choicesEl.querySelectorAll("button");
  buttons.forEach(btn => (btn.disabled = true));
}

function showQuestion() {
  const q = questions[currentQuestion];

  questionTitle.textContent = q.question;
  updateProgress();
  setStatus("Choose an answer…");

  clearChoices();
  locked = false;

  q.choices.forEach((choice, idx) => {
    choicesEl.appendChild(createChoiceButton(choice, idx));
  });
}

function checkAnswer(selectedIndex) {
  if (locked) return;
  locked = true;

  const q = questions[currentQuestion];
  const correctIndex = q.answer;

  const isCorrect = selectedIndex === correctIndex;

  if (isCorrect) {
    score++;
    setStatus("Correct! ✅", "success");
  } else {
    const correctText = q.choices[correctIndex];
    setStatus(`Not quite. The correct answer is: ${correctText}`, "error");
  }

  disableChoiceButtons();

  // Advance after a short delay (UX: let user read feedback)
  window.setTimeout(() => {
    currentQuestion++;
    nextStep();
  }, 700);
}

function showResults() {
  questionTitle.textContent = "Quiz Complete!";
  clearChoices();
  updateProgress();

  const percent = Math.round((score / questions.length) * 100);

  let message = `Your score: ${score} / ${questions.length} (${percent}%)`;

  // Friendly feedback tiers
  if (percent === 100) {
    message += " — Perfect score! 🏆";
  } else if (percent >= 80) {
    message += " — Great job! 🔥";
  } else if (percent >= 60) {
    message += " — Nice progress! Keep practicing. 💪";
  } else {
    message += " — Keep going! Try again and you’ll level up. 🚀";
  }

  setStatus(message, "success");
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

// Start
nextStep();
