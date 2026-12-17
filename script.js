
// =====================================
// MODE SOMBRE / MODE CLAIR
// =====================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});


// =====================================
// BOUTON RETOUR EN HAUT
// =====================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =====================================
// ANIMATION DES CARTES
// =====================================

const cards = document.querySelectorAll(".card, .stat-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "0.7s ease";

    observer.observe(card);
});


// =====================================
// QUIZ INFORMATIQUE
// =====================================

const questions = [
    {
        question: "Que signifie CPU ?",
        answers: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Power Unit"
        ],
        correct: 0
    },

    {
        question: "Quel langage permet de structurer une page web ?",
        answers: [
            "Python",
            "HTML",
            "SQL",
            "Java"
        ],
        correct: 1
    },

    {
        question: "Quel composant stocke temporairement les données ?",
        answers: [
            "SSD",
            "Carte mère",
            "RAM",
            "Alimentation"
        ],
        correct: 2
    },

    {
        question: "Que signifie CSS ?",
        answers: [
            "Computer Style System",
            "Cascading Style Sheets",
            "Creative Software System",
            "Central Styling Source"
        ],
        correct: 1
    },

    {
        question: "Quel langage est souvent utilisé en intelligence artificielle ?",
        answers: [
            "Python",
            "HTML",
            "CSS",
            "XML"
        ],
        correct: 0
    },

    {
        question: "Quel est le rôle d'un antivirus ?",
        answers: [
            "Accélérer Internet",
            "Créer des images",
            "Protéger contre les logiciels malveillants",
            "Augmenter la RAM"
        ],
        correct: 2
    },

    {
        question: "Quel composant traite principalement les images ?",
        answers: [
            "GPU",
            "RAM",
            "SSD",
            "CPU uniquement"
        ],
        correct: 0
    },

    {
        question: "Que signifie WWW ?",
        answers: [
            "World Wide Web",
            "Web World Windows",
            "Wide World Work",
            "World Web Wire"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");

function showQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent =
        `Question ${currentQuestion + 1}/${questions.length} : ${q.question}`;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextBtn.hidden = true;

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer");

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selected, button) {

    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const allButtons = document.querySelectorAll(".answer");

    allButtons.forEach((btn, index) => {
        btn.disabled = true;

        if (index === q.correct) {
            btn.classList.add("correct");
        }
    });

    if (selected === q.correct) {

        score++;

        feedbackElement.textContent = "🎉 Bonne réponse !";
        feedbackElement.style.color = "#20d58a";

    } else {

        button.classList.add("wrong");

        feedbackElement.textContent =
            "❌ Mauvaise réponse ! La bonne réponse est : " +
            q.answers[q.correct];

        feedbackElement.style.color = "#ff6464";
    }

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "Voir mon résultat";
    } else {
        nextBtn.textContent = "Question suivante →";
    }

    nextBtn.hidden = false;
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {

    questionElement.textContent = "Quiz terminé ! 🎓";

    answersElement.innerHTML = "";

    feedbackElement.textContent =
        `Tu as obtenu ${score} bonnes réponses sur ${questions.length}.`;

    feedbackElement.style.color = "#00c8ff";

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    scoreElement.textContent =
        `Résultat : ${percentage}%`;

    nextBtn.textContent = "Recommencer le quiz";

    nextBtn.hidden = false;

    nextBtn.onclick = restartQuiz;
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    scoreElement.textContent = "";

    nextBtn.onclick = null;
    nextBtn.textContent = "Question suivante →";

    nextBtn.removeEventListener("click", restartQuiz);

    showQuestion();
}


// LANCEMENT DU QUIZ

showQuestion();


// =====================================
// MESSAGE DANS LA CONSOLE
// =====================================

console.log("Bienvenue sur INFO TECH !");
console.log("Site développé en HTML, CSS et JavaScript.");
