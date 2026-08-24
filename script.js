// ======================================
// ELEMENTS
// ======================================

const openBtn = document.getElementById("openBtn");

const hero = document.getElementById("hero");
const mainContent = document.getElementById("mainContent");

const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");
const photosSection = document.getElementById("photosSection");
const complimentsSection = document.getElementById("complimentsSection");
const finalSection = document.getElementById("finalSection");

const questionNumber = document.getElementById("questionNumber");
const question = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const progressBar = document.getElementById("progressBar");

const continueBtn = document.getElementById("continueBtn");
const complimentBtn = document.getElementById("complimentBtn");

const compliment = document.getElementById("compliment");
const nextBtn = document.getElementById("nextBtn");
const finalBtn = document.getElementById("finalBtn");


// ======================================
// QUIZ QUESTIONS
// ======================================

const quizQuestions = [

    {
        question: "Who is more likely to make you smile?",
        options: [
            "Your best friend 👯‍♀️",
            "Your favorite person 💕",
            "Someone who made this 👀"
        ]
    },

    {
        question: "What makes your day instantly better?",
        options: [
            "Good food 🍕",
            "Good music 🎧",
            "A sweet message 💌",
            "The right person 😊"
        ]
    },

    {
        question: "What makes someone instantly likeable?",
        options: [
            "A cute smile 😊",
            "Good sense of humor 😂",
            "Kindness 🌸",
            "The way they talk ✨"
        ]
    },

    {
        question: "What kind of message would make you smile?",
        options: [
            "\"Good morning\" ☀️",
            "\"I saw this and thought of you.\" 👀",
            "\"Take care, okay?\" 🫶",
            "\"You made my day.\" 💕"
        ]
    },

    {
        question: "Be honest... how easily do you smile?",
        options: [
            "Very easily 😂",
            "Depends on the person 👀",
            "I don't smile that much 😌",
            "Make me smile and find out 😉"
        ]
    }

];


// ======================================
// VARIABLES
// ======================================

let currentQuestion = 0;

let complimentIndex = 0;


// ======================================
// OPEN WEBSITE
// ======================================

openBtn.addEventListener("click", function () {

    hero.style.display = "none";

    mainContent.classList.remove("hidden");

    quizSection.classList.remove("hidden");

    quizSection.scrollIntoView({
        behavior: "smooth"
    });

    showQuestion();

});


// ======================================
// SHOW QUESTION
// ======================================

function showQuestion() {

    const current =
        quizQuestions[currentQuestion];

    questionNumber.textContent =
        currentQuestion + 1;

    question.textContent =
        current.question;

    optionsContainer.innerHTML = "";


    current.options.forEach(function (optionText, index) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "option";

        button.textContent =
            optionText;


        button.addEventListener("click", function () {

            selectAnswer(button);

        });


        optionsContainer.appendChild(button);

    });


    const progress =
        ((currentQuestion + 1) /
        quizQuestions.length) * 100;

    progressBar.style.width =
        progress + "%";


    addPlayfulButton();

}


// ======================================
// PLAYFUL BUTTON
// ======================================

function addPlayfulButton() {

    if (
        currentQuestion !== 0 &&
        currentQuestion !== 4
    ) {
        return;
    }


    const buttons =
        optionsContainer.querySelectorAll(".option");


    if (buttons.length === 0) {
        return;
    }


    const playfulButton =
        buttons[buttons.length - 1];

    let moveCount = 0;


    function moveButton() {

        if (moveCount >= 3) {
            return;
        }

        moveCount++;


        const x =
            Math.floor(Math.random() * 60) - 30;

        const y =
            Math.floor(Math.random() * 30) - 15;


        playfulButton.style.transform =
            `translate(${x}px, ${y}px) rotate(${x / 10}deg)`;


        setTimeout(function () {

            playfulButton.style.transform =
                "translate(0, 0) rotate(0deg)";

        }, 400);

    }


    playfulButton.addEventListener(
        "mouseenter",
        moveButton
    );

}


// ======================================
// SELECT ANSWER
// ======================================

function selectAnswer(button) {

    const buttons =
        optionsContainer.querySelectorAll(".option");


    buttons.forEach(function (btn) {

        btn.disabled = true;

    });


    button.classList.add("selected");


    createSparkles(button);


    setTimeout(function () {

        if (
            currentQuestion <
            quizQuestions.length - 1
        ) {

            currentQuestion++;

            showQuestion();

        } else {

            finishQuiz();

        }

    }, 800);

}


// ======================================
// SPARKLES
// ======================================

function createSparkles(element) {

    const rect =
        element.getBoundingClientRect();


    for (let i = 0; i < 8; i++) {

        const sparkle =
            document.createElement("span");

        sparkle.textContent =
            Math.random() > 0.5
                ? "✦"
                : "♡";


        sparkle.style.position =
            "fixed";

        sparkle.style.left =
            rect.left +
            rect.width / 2 +
            "px";

        sparkle.style.top =
            rect.top +
            rect.height / 2 +
            "px";

        sparkle.style.color =
            "#d99aaa";

        sparkle.style.fontSize =
            "18px";

        sparkle.style.pointerEvents =
            "none";

        sparkle.style.zIndex =
            "9999";

        sparkle.style.transition =
            "all 0.8s ease";


        document.body.appendChild(
            sparkle
        );


        const angle =
            (Math.PI * 2 / 8) * i;

        const distance =
            40 + Math.random() * 40;


        setTimeout(function () {

            sparkle.style.transform =
                `translate(
                    ${Math.cos(angle) * distance}px,
                    ${Math.sin(angle) * distance}px
                )`;

            sparkle.style.opacity = "0";

        }, 20);


        setTimeout(function () {

            sparkle.remove();

        }, 900);

    }

}


// ======================================
// QUIZ FINISHED
// ======================================

function finishQuiz() {

    quizSection.classList.add("hidden");

    resultSection.classList.remove("hidden");

    resultSection.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();

}


// ======================================
// RESULT → PHOTOS
// ======================================

continueBtn.addEventListener("click", function () {

    resultSection.classList.add("hidden");

    photosSection.classList.remove("hidden");

    photosSection.scrollIntoView({
        behavior: "smooth"
    });


    startPhotoAnimation();

});


// ======================================
// PHOTO ANIMATION
// ======================================

function startPhotoAnimation() {

    const photoOne =
        document.querySelector(".card-one");

    const photoTwo =
        document.querySelector(".card-two");

    const photoThree =
        document.querySelector(".card-three");


    photoOne.classList.remove("show-one");
    photoTwo.classList.remove("show-two");
    photoThree.classList.remove("show-three");


    setTimeout(function () {

        photoOne.classList.add("show-one");

    }, 300);


    setTimeout(function () {

        photoTwo.classList.add("show-two");

    }, 1000);


    setTimeout(function () {

        photoThree.classList.add("show-three");

    }, 1700);

}


// ======================================
// PHOTOS → COMPLIMENTS
// ======================================

complimentBtn.addEventListener("click", function () {

    photosSection.classList.add("hidden");

    complimentsSection.classList.remove("hidden");

    complimentsSection.scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// COMPLIMENTS
// ======================================

const compliments = [

    "You're genuinely fun to talk to. 😊",

    "You have a really beautiful vibe. ✨",

    "Your smile can make a boring day better. 🌸",

    "Talking to you never feels boring. 💬",

    "And honestly... you're pretty amazing. 💕"

];


nextBtn.addEventListener("click", function () {

    complimentIndex++;


    if (
        complimentIndex <
        compliments.length
    ) {

        compliment.style.opacity = "0";


        setTimeout(function () {

            compliment.textContent =
                compliments[complimentIndex];

            compliment.style.opacity = "1";

        }, 250);

    }


    if (
        complimentIndex ===
        compliments.length - 1
    ) {

        nextBtn.classList.add("hidden");

        finalBtn.classList.remove("hidden");

    }

});


// ======================================
// FINAL
// ======================================

finalBtn.addEventListener("click", function () {

    complimentsSection.classList.add("hidden");

    finalSection.classList.remove("hidden");

    finalSection.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();

});


// ======================================
// HEARTS
// ======================================

function createHearts() {

    for (let i = 0; i < 18; i++) {

        const heart =
            document.createElement("div");

        heart.textContent =
            Math.random() > 0.5
                ? "♡"
                : "✦";


        heart.style.position =
            "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom =
            "-30px";

        heart.style.fontSize =
            18 + Math.random() * 20 + "px";

        heart.style.color =
            "#d99aaa";

        heart.style.pointerEvents =
            "none";

        heart.style.zIndex =
            "9999";

        heart.style.animation =
            `heartFloat ${3 + Math.random() * 3}s linear forwards`;


        document.body.appendChild(
            heart
        );


        setTimeout(function () {

            heart.remove();

        }, 6000);

    }

}


// ======================================
// HEART CSS
// ======================================

const heartStyle =
document.createElement("style");


heartStyle.textContent = `

@keyframes heartFloat {

    0% {
        transform:
            translateY(0)
            rotate(0deg);

        opacity: 0;
    }

    15% {
        opacity: 1;
    }

    100% {
        transform:
            translateY(-100vh)
            rotate(360deg);

        opacity: 0;
    }

}

`;


document.head.appendChild(heartStyle);