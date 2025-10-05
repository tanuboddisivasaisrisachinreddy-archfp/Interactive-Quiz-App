// Quiz data
const quizData = [
    { question: "What is the capital of India?", answers: ["Delhi", "Mumbai", "Kolkata", "Chennai"], correct: "Delhi" },
    { question: "Which language runs in a web browser?", answers: ["Java", "C", "Python", "JavaScript"], correct: "JavaScript" },
    { question: "Who is the CEO of Tesla?", answers: ["Jeff Bezos", "Elon Musk", "Bill Gates", "Mark Zuckerberg"], correct: "Elon Musk" },
    { question: "What does HTML stand for?", answers: ["Hyper Trainer Markup Language", "Hyper Text Markup Language", "Hyper Text Makeup Language", "High Text Markup Language"], correct: "Hyper Text Markup Language" },
    { question: "What year was JavaScript created?", answers: ["1995", "2000", "1990", "1985"], correct: "1995" },
    { question: "Which company developed the Python language?", answers: ["Google", "Microsoft", "Python Software Foundation", "Sun Microsystems"], correct: "Python Software Foundation" },
    { question: "Which HTML tag is used to define an unordered list?", answers: ["<ul>", "<ol>", "<li>", "<list>"], correct: "<ul>" },
    { question: "What does CSS stand for?", answers: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"], correct: "Cascading Style Sheets" },
    { question: "Which of these is NOT a programming language?", answers: ["Python", "Java", "HTML", "C++"], correct: "HTML" },
    { question: "Which symbol is used for comments in JavaScript?", answers: ["//", "/* */", "#", "<!-- -->"], correct: "//" },
    { question: "What does API stand for?", answers: ["Application Programming Interface", "Application Process Interface", "Advanced Programming Interface", "Application Program Input"], correct: "Application Programming Interface" },
    { question: "Which of these is a front-end framework?", answers: ["React", "Node.js", "Express", "MongoDB"], correct: "React" },
    { question: "What is the full form of SQL?", answers: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "Standard Query Language"], correct: "Structured Query Language" },
    { question: "Which tag is used to create a hyperlink in HTML?", answers: ["<link>", "<a>", "<href>", "<hyperlink>"], correct: "<a>" },
    { question: "Which method is used to select an element by ID in JavaScript?", answers: ["getElementByClassName()", "getElementById()", "querySelectorAll()", "queryId()"], correct: "getElementById()" }
];


// Elements
const questionEl = document.getElementById('question');
const answerButtonsEl = document.getElementById('answer-buttons');
const nextBtn = document.getElementById('next-btn');
const quizContainer = document.getElementById('quiz');
const resultContainer = document.getElementById('result-container');
const scoreEl = document.getElementById('score');
const summaryEl = document.getElementById('summary');
const restartBtn = document.getElementById('restart-btn');
const progressEl = document.getElementById('progress');
const timerEl = document.createElement('div'); // Timer element
timerEl.id = 'timer';
quizContainer.prepend(timerEl);

let currentQuestionIndex = 0;
let score = 0;
let timer;
const timePerQuestion = 10; // seconds
let shuffledQuestions = [];

// Shuffle function
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Initialize Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    shuffledQuestions = shuffleArray([...quizData]);
    quizContainer.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    nextBtn.innerText = 'Next';
    showQuestion();
}

// Show Question
function showQuestion() {
    resetState();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    questionEl.innerText = currentQuestion.question;
    progressEl.innerText = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;

    // Shuffle answers
    const shuffledAnswers = shuffleArray([...currentQuestion.answers]);
    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.classList.add('btn');
        button.addEventListener('click', selectAnswer);
        answerButtonsEl.appendChild(button);
    });

    if (currentQuestionIndex === shuffledQuestions.length - 1) {
        nextBtn.innerText = 'View Results';
    }

    startTimer();
}

// Timer
function startTimer() {
    let timeLeft = timePerQuestion;
    timerEl.innerText = `Time Left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            disableAnswers();
            nextBtn.style.display = 'inline-block';
        }
    }, 1000);
}

// Reset State
function resetState() {
    nextBtn.style.display = 'none';
    clearInterval(timer);
    timerEl.innerText = '';
    while (answerButtonsEl.firstChild) {
        answerButtonsEl.removeChild(answerButtonsEl.firstChild);
    }
}

// Handle Answer Selection
function selectAnswer(e) {
    clearInterval(timer);
    const selectedBtn = e.target;
    const answer = selectedBtn.innerText;
    const correctAnswer = shuffledQuestions[currentQuestionIndex].correct;

    if (answer === correctAnswer) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('wrong');
        // Highlight correct answer
        Array.from(answerButtonsEl.children).forEach(button => {
            if (button.innerText === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }

    disableAnswers();
    nextBtn.style.display = 'inline-block';
}

// Disable all answer buttons
function disableAnswers() {
    Array.from(answerButtonsEl.children).forEach(button => button.disabled = true);
}

// Next Question
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

// Show Results & Review Mode
function showResults() {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    scoreEl.innerText = `${score} / ${shuffledQuestions.length}`;

    summaryEl.innerHTML = shuffledQuestions.map((q, i) => {
        const userGotItRight = score > i; // approximate check
        const status = userGotItRight ? '✔️' : '❌';
        return `<p>${status} ${q.question} - Correct Answer: ${q.correct}</p>`;
    }).join('');
}

// Restart Quiz
restartBtn.addEventListener('click', startQuiz);

// Start quiz on page load
startQuiz();
