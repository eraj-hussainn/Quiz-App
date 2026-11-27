var quiz = [
  {
    question: "Q1: Which keyword declares a block-scoped variable that can be reassigned?",
    opt1: "var",
    opt2: "let",
    opt3: "define",
    opt4: "dim",
    ans: "let",
  },
  {
    question: "Q2: What is the result of 2 + '2' in JavaScript?",
    opt1: "4",
    opt2: "22",
    opt3: "NaN",
    opt4: "Error",
    ans: "22",
  },
  {
    question: "Q3: Which array method creates a new array by transforming every element?",
    opt1: "forEach()",
    opt2: "map()",
    opt3: "filter()",
    opt4: "reduce()",
    ans: "map()",
  },
  {
    question: "Q4: Which array method returns only the elements that pass a test?",
    opt1: "find()",
    opt2: "map()",
    opt3: "filter()",
    opt4: "some()",
    ans: "filter()",
  },
  {
    question: "Q5: How do you write a single-line comment in JavaScript?",
    opt1: "//",
    opt2: "##",
    opt3: "--",
    opt4: "**",
    ans: "//",
  },
  {
    question: "Q6: What does NaN stand for?",
    opt1: "Not a Name",
    opt2: "No a Number",
    opt3: "Not a Number",
    opt4: "Null and Nothing",
    ans: "Not a Number",
  },
  {
    question: "Q7: Which event fires when a user clicks an element?",
    opt1: "onchange",
    opt2: "onclick",
    opt3: "onhover",
    opt4: "onpress",
    ans: "onclick",
  },
  {
    question: "Q8: Which method attaches an event handler to an element?",
    opt1: "addEventListener()",
    opt2: "appendChild()",
    opt3: "setAttribute()",
    opt4: "insertEvent()",
    ans: "addEventListener()",
  },
  {
    question: "Q9: Which array method joins all elements into a single string?",
    opt1: "concat()",
    opt2: "split()",
    opt3: "join()",
    opt4: "slice()",
    ans: "join()",
  },
  {
    question: "Q10: Which symbols are used to create template literals?",
    opt1: "Single quotes",
    opt2: "Double quotes",
    opt3: "Backticks",
    opt4: "Parentheses",
    ans: "Backticks",
  },
];

var index = 0;
var score = 0;

function renderQuiz() {
  var quizContainer = document.getElementById("quizContainer");
  var selected = document.querySelector('input[name="option"]:checked');

  // check previous answer
  if (index > 0) {
    if (selected === null) {
      alert("Please select an option first");
      return;
    }
    if (selected.value === quiz[index - 1].ans) {
      score++;
    }
  }

  // result screen
  if (!quiz[index]) {
    var percent = Math.round((score / quiz.length) * 100);

    var message = "Keep practicing, you will get there!";
    if (percent >= 80) {
      message = "Excellent work!";
    } else if (percent >= 50) {
      message = "Good job, a little more practice!";
    }

    quizContainer.innerHTML = `
      <div class="text-center">
        <p class="small-meta mb-1">Quiz complete</p>
        <h2 class="mb-3">Your Score is : ${score} / ${quiz.length}</h2>
        <div class="ring" style="--p: ${percent}"><span>${percent}%</span></div>
        <p class="mt-3 mb-4">${message}</p>
        <button class="btn btn-success w-100" onclick="restartQuiz()">Play again</button>
      </div>
    `;
    return;
  }

  // show question
  var q = quiz[index];
  var barPercent = Math.round((index / quiz.length) * 100);

  quizContainer.innerHTML = `
    <p class="small-meta">Question ${index + 1} of ${quiz.length} | Score: ${score}</p>
    <div class="progress mb-4">
      <div class="progress-bar" style="width: ${barPercent}%"></div>
    </div>
    <p class="question-text">${q.question}</p>
    <div class="options">
      <label class="option-card"><input type="radio" name="option" value="${q.opt1}"> ${q.opt1}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt2}"> ${q.opt2}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt3}"> ${q.opt3}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt4}"> ${q.opt4}</label>
    </div>
    <button id="next" class="btn btn-success w-100 mt-3" onclick="renderQuiz()">Next</button>
  `;

  // last question: change Next to Submit
  if (index === quiz.length - 1) {
    var nextBtn = document.getElementById("next");
    nextBtn.innerHTML = "Submit";
    nextBtn.classList.add("btn-danger");
  }

  index++;
}

function restartQuiz() {
  index = 0;
  score = 0;
  renderQuiz();
}

// theme buttons (Sunset, Ocean, Dark)
var swatches = document.querySelectorAll(".swatch");
for (var i = 0; i < swatches.length; i++) {
  swatches[i].onclick = function () {
    document.documentElement.setAttribute("data-theme", this.getAttribute("data-theme"));
  };
}

renderQuiz();
