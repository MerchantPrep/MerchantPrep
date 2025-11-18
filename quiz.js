const questions = [
  {
    question: "Which number comes next in the series: 2, 4, 8, 16, ?",
    options: ["18", "24", "32", "20"],
    answer: 2
  },
  {
    question: "If all bloops are razzies and all razzies are lazzies, are all bloops definitely lazzies?",
    options: ["Yes", "No", "Maybe", "Can't say"],
    answer: 0
  },
  {
    question: "Which shape has the most sides?",
    options: ["Triangle", "Pentagon", "Hexagon", "Square"],
    answer: 2
  }
];

let current = 0;
let score = 0;

function loadQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.question;
  const optionsList = document.getElementById("options");
  optionsList.innerHTML = "";
  q.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<label><input type="radio" name="option" value="${i}"> ${opt}</label>`;
    optionsList.appendChild(li);
  });
}

function nextQuestion() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) return alert("Please select an answer!");
  if (parseInt(selected.value) === questions[current].answer) score++;
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("question-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";
    document.getElementById("score").innerText = `${score} / ${questions.length}`;
  }
}

function restartQuiz() {
  current = 0;
  score = 0;
  document.getElementById("result-box").style.display = "none";
  document.getElementById("question-box").style.display = "block";
  loadQuestion();
}

window.onload = loadQuestion;