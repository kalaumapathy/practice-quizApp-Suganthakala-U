// Quiz Questions
const questions = [
    {
        question: "Which language is used to style web pages?",
        choices: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "Which HTML tag creates the largest heading?",
        choices: ["<h6>", "<head>", "<h1>", "<title>"],
        correct: 2
    },
    {
        question: "Which company originally developed JavaScript?",
        choices: ["Microsoft", "Apple", "Netscape", "Google"],
        correct: 2
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        choices: ["<!-- -->", "//", "#", "/* */"],
        correct: 1
    }
];

// DOM Elements
const questionElement = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-btn");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

let currentQuestion = 0;

// Load Question
function loadQuestion() {

    const quiz = questions[currentQuestion];

    questionElement.textContent = quiz.question;

    answerButtons.forEach((button, index) => {
        button.textContent = quiz.choices[index];
        button.disabled = false;
    });

    feedback.textContent = "";
}

// Handle Answer Click
answerButtons.forEach((button, index) => {

    button.addEventListener("click", function () {

        if (index === questions[currentQuestion].correct) {

            feedback.textContent = "✅ Correct!";
            feedback.style.color = "green";

        } else {

            feedback.textContent = "❌ Incorrect!";
            feedback.style.color = "red";

        }

        // Disable buttons after answer
        answerButtons.forEach(btn => btn.disabled = true);

    });

});

// Next Question
nextBtn.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        questionElement.textContent = "🎉 Quiz Complete!";

        feedback.textContent = "Thanks for playing!";

        answerButtons.forEach(btn => btn.style.display = "none");

        nextBtn.style.display = "none";

    }

});

// Start Quiz
loadQuestion();