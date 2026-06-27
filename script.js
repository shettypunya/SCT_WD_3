const questions = [
{
    question: "What does HTML stand for?",
    answers: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "Home Tool Markup Language", correct: false },
        { text: "Hyper Transfer Language", correct: false },
        { text: "High Text Machine Language", correct: false }
    ]
},
{
    question: "Which language is used for styling web pages?",
    answers: [
        { text: "CSS", correct: true },
        { text: "Java", correct: false },
        { text: "Python", correct: false },
        { text: "C++", correct: false }
    ]
},
{
    question: "Which language is used for web interactivity?",
    answers: [
        { text: "JavaScript", correct: true },
        { text: "SQL", correct: false },
        { text: "Java", correct: false },
        { text: "C", correct: false }
    ]
},
{
    question: "Which company developed Java?",
    answers: [
        { text: "Sun Microsystems", correct: true },
        { text: "Google", correct: false },
        { text: "Microsoft", correct: false },
        { text: "Apple", correct: false }
    ]
},
{
    question: "What does CSS stand for?",
    answers: [
        { text: "Cascading Style Sheets", correct: true },
        { text: "Computer Style Sheets", correct: false },
        { text: "Creative Style System", correct: false },
        { text: "Colorful Style Sheets", correct: false }
    ]
}
];

const startBtn = document.getElementById("start-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

startBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hide");
    quizScreen.classList.remove("hide");
    startQuiz();
});

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion(){
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn");

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState(){
    nextButton.style.display = "none";

    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";

    if(correct){
        score++;
    }

    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        } else {
            button.classList.add("wrong");
        }

        button.disabled = true;
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showResult();
    }
});

function showResult(){
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    scoreElement.innerText =
        `Your Score: ${score} / ${questions.length}`;
}