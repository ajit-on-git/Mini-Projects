const footer_p = document.querySelector("footer p");
const year = new Date().getFullYear();
footer_p.innerHTML = `&copy; ${year} QuizO`;

const quizForm = document.querySelector(".quiz-form");
const timeDisplay = document.getElementById("time");
const score = document.querySelector(".score");
const marks = document.getElementById("marks");
const quizActions = document.querySelector(".quiz-actions");
const quiztimer = document.querySelector(".quiz-timer");
const start = document.getElementById("start");
const submitBtn = document.querySelector(".submit-btn");

quizForm.style.display = "none";
quiztimer.style.display = "none";
score.style.display = "none";

let timerCount = null;
let totalTime = 30; // 30 seconds countdown

// ================= QUIZ QUESTIONS =================

const quizQuestions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyper Tabular Markup Language",
      "None of the above",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Jupiter",
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape",
  },
];

// ================= RENDER QUESTIONS =================

quizQuestions.forEach((q, index) => {
  const card = `
    <div class="question-card">
      <h3>${index + 1}. ${q.question}</h3>
      ${q.options
        .map(
          (opt) => `
          <label>
            <input type="radio" name="q${index}" value="${opt}" />
            ${opt}
          </label>`
        )
        .join("")}
    </div>
  `;
  quizActions.insertAdjacentHTML("beforebegin", card);
});

// ================= TIMER =================

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function startTimer() {
  let remaining = totalTime;

  timeDisplay.textContent = formatTime(remaining);

  timerCount = setInterval(() => {
    remaining--;
    timeDisplay.textContent = formatTime(remaining);

    if (remaining <= 5) {
      quiztimer.classList.add("warning");
    }

    if (remaining <= 3) {
      quiztimer.classList.remove("warning");
      quiztimer.classList.add("danger");
    }

    if (remaining <= 0) {
      clearInterval(timerCount);
      submitQuiz(true);
    }
  }, 1000);
}

// ================= SUBMIT QUIZ =================

function submitQuiz(timeOut = false) {
  let correctCount = 0;

  quizQuestions.forEach((q, index) => {
    const selected = document.querySelector(
      `input[name="q${index}"]:checked`
    );

    const allOptions = document.querySelectorAll(
      `input[name="q${index}"]`
    );

    allOptions.forEach((radio) => {
      radio.disabled = true;

      const label = radio.closest("label");

      if (radio.value === q.answer) {
        label.classList.add("green");
      }

      if (selected && selected.value !== q.answer && radio === selected) {
        label.classList.add("red");
      }
    });

    if (selected && selected.value === q.answer) {
      correctCount++;
    }
  });

  marks.textContent = correctCount;
  score.style.display = "flex";
  quiztimer.style.display = "none";
  submitBtn.disabled = true;

  if (timerCount) clearInterval(timerCount);
}

// ================= EVENTS =================

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  submitQuiz(false);
});

start.addEventListener("click", () => {
  quizForm.style.display = "flex";
  quiztimer.style.display = "flex";
  start.disabled = true;
  startTimer();
});