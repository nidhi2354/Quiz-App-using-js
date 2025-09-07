const questions = [
  {
    question: "Which is largest animal in the world?",
    answers: [
      {
        text: "Shark",
        correct: false,
      },
      {
        text: "Bluewhale",
        correct: true,
      },
      {
        text: "Elephant",
        correct: false,
      },
      {
        text: "Girraffe",
        correct: false,
      },
    ],
  },

  {
    question: "Which color mango?",
    answers: [
      {
        text: "red",
        correct: false,
      },
      {
        text: "Blue",
        correct: false,
      },
      {
        text: "green",
        correct: false,
      },
      {
        text: "yellow",
        correct: true,
      },
    ],
  },

  {
    question: "Which is bird our national?",
    answers: [
      {
        text: "Peacock",
        correct: true,
      },
      {
        text: "Bluewhale",
        correct: false,
      },
      {
        text: "pigion",
        correct: false,
      },
      {
        text: "sparrow",
        correct: false,
      },
    ],
  },

  {
    question: "Which is animal our nation?",
    answers: [
      {
        text: "Lion",
        correct: true,
      },
      {
        text: "Tiger",
        correct: false,
      },
      {
        text: "Elephant",
        correct: false,
      },
      {
        text: "Girraffe",
        correct: false,
      },
    ],
  },

  {
    question: "Which is our primeminister?",
    answers: [
      {
        text: "amithsha",
        correct: false,
      },
      {
        text: "modi",
        correct: true,
      },
      {
        text: "xxxx",
        correct: false,
      },
      {
        text: "yyy",
        correct: false,
      },
    ],
  },
];

const questionElement = document.getElementById("question");

const answerButton = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

let currenetQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currenetQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  ShowQuestion();
}

function ShowQuestion() {
  resetState();
  let currenetQuestion = questions[currenetQuestionIndex];
  let questionNo = currenetQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currenetQuestion.question;

  currenetQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";

  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.disabled = true;
    }
  });
  nextButton.style.display = "block";
}

function ShowScore() {
  resetState();

  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "play again";
  nextButton.style.display = "block";
}
function handleNextButton() {
  currenetQuestionIndex++;
  if (currenetQuestionIndex < questions.length) {
    ShowQuestion();
  } else {
    ShowScore();
  }
}
nextButton.addEventListener("click", () => {
  if (currenetQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});
startQuiz();
