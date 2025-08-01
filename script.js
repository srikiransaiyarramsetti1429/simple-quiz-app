// Utility function to shuffle an array (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
  
  // Quiz questions
  const questions = [
    {
      question: "What is the capital of France?",
      answers: [
        { text: "Berlin", correct: false },
        { text: "Paris", correct: true },
        { text: "Madrid", correct: false },
        { text: "Rome", correct: false }
      ]
    },
    {
      question: "Which language is used for web apps?",
      answers: [
        { text: "Python", correct: false },
        { text: "Java", correct: false },
        { text: "JavaScript", correct: true },
        { text: "C++", correct: false }
      ]
    },
    {
      question: "Who is the founder of Microsoft?",
      answers: [
        { text: "Steve Jobs", correct: false },
        { text: "Bill Gates", correct: true },
        { text: "Mark Zuckerberg", correct: false },
        { text: "Larry Page", correct: false }
      ]
    },
    {
      question: "What does CPU stand for?",
      answers: [
        { text: "Central Process Unit", correct: false },
        { text: "Central Processing Unit", correct: true },
        { text: "Computer Personal Unit", correct: false },
        { text: "Control Processing Unit", correct: false }
      ]
    },
    {
      question: "Which planet is known as the Red Planet?",
      answers: [
        { text: "Mars", correct: true },
        { text: "Jupiter", correct: false },
        { text: "Saturn", correct: false },
        { text: "Venus", correct: false }
      ]
    },
    {
      question: "Which HTML tag is used to create a hyperlink?",
      answers: [
        { text: "<a>", correct: true },
        { text: "<link>", correct: false },
        { text: "<href>", correct: false },
        { text: "<hyper>", correct: false }
      ]
    },
    {
      question: "Which number is a prime?",
      answers: [
        { text: "15", correct: false },
        { text: "21", correct: false },
        { text: "17", correct: true },
        { text: "25", correct: false }
      ]
    },
    {
      question: "What does CSS stand for?",
      answers: [
        { text: "Creative Style Sheets", correct: false },
        { text: "Cascading Style Sheets", correct: true },
        { text: "Computer Style Sheets", correct: false },
        { text: "Colorful Style Sheets", correct: false }
      ]
    },
    {
      question: "Who invented the World Wide Web?",
      answers: [
        { text: "Tim Berners-Lee", correct: true },
        { text: "Elon Musk", correct: false },
        { text: "Bill Gates", correct: false },
        { text: "Mark Zuckerberg", correct: false }
      ]
    },
    {
      question: "What is 9 + 10?",
      answers: [
        { text: "21", correct: false }, // Meme
        { text: "18", correct: false },
        { text: "19", correct: true },
        { text: "20", correct: false }
      ]
    }
  ];
  
  let currentQuestionIndex = 0;
  let score = 0;
  
  const questionElement = document.getElementById("question");
  const answerButtons = document.getElementById("answer-buttons");
  const nextButton = document.getElementById("next-btn");
  
  function startQuiz() {
    shuffleArray(questions); // Randomize question order
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerText = "Next";
    showQuestion();
  }
  
  function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
  
    // Shuffle answer options before displaying
    const shuffledAnswers = [...currentQuestion.answers];
    shuffleArray(shuffledAnswers);
  
    shuffledAnswers.forEach(answer => {
      const btn = document.createElement("button");
      btn.innerText = answer.text;
      btn.classList.add("btn");
      if (answer.correct) {
        btn.dataset.correct = true;
      }
      btn.addEventListener("click", selectAnswer);
  
      const li = document.createElement("li");
      li.appendChild(btn);
      answerButtons.appendChild(li);
    });
  }
  
  function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
      answerButtons.removeChild(answerButtons.firstChild);
    }
  }
  
  function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
      selectedBtn.classList.add("correct");
      score++;
    } else {
      selectedBtn.classList.add("wrong");
    }
  
    Array.from(answerButtons.children).forEach(li => {
      const btn = li.firstChild;
      if (btn.dataset.correct === "true") {
        btn.classList.add("correct");
      }
      btn.disabled = true;
    });
  
    nextButton.style.display = "inline-block";
  }
  
  function showScore() {
    resetState();
    questionElement.innerText = `🎉 Your Score: ${score} out of ${questions.length}`;
    nextButton.innerText = "Restart Quiz";
    nextButton.style.display = "inline-block";
  }
  
  function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  }
  
  nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
      handleNextButton();
    } else {
      startQuiz();
    }
  });
  
  startQuiz();
  