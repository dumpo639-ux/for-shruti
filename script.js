/* ==========================================
   BAYDI FRIENDSHIP WEBSITE
   Interactive JavaScript
========================================== */


/* =========================
   KISS APPLICATION
========================= */

const yesKiss = document.getElementById("yesKiss");
const noKiss = document.getElementById("noKiss");
const kissResult = document.getElementById("kissResult");

let noMessages = [
    "Application rejected 😭. Respecting the doctor's decision.",
    "Doctor Baydi has spoken. Patient will behave. 😂",
    "Okay okay 😭. Friendship department accepts the verdict.",
    "NO received. Dignity temporarily restored. 😂",
    "Fineee 😭. I'll just take the friendship hug department.",
    "Request denied. Friendship subscription remains active. 🤝"
];

let noIndex = 0;

yesKiss.addEventListener("click", function () {

    kissResult.textContent =
        "WAIT 😳 Doctor Baydi approved the application?! Someone archive this moment.";

    createHearts();

});


noKiss.addEventListener("click", function () {

    kissResult.textContent =
        noMessages[noIndex];

    noIndex++;

    if (noIndex >= noMessages.length) {
        noIndex = 0;
    }

});


/* =========================
   MESSAGE GENERATOR
========================= */

const messages = [

    "Baydi, I don't need therapy today. I just need my friend to reply. 😭",

    "Doctor, my emotional symptoms have returned. Prescription: one conversation with you. 👩‍⚕️",

    "I was going to behave today, but then I remembered I haven't seen you since February. 😭",

    "Breaking news: local idiot misses his friend again. More at 9 PM.",

    "Hello Doctor Baydi. Please prescribe one friendship hug immediately. 🫂",

    "I miss you. This message has no funny explanation. Okay maybe one: COME BACK. 😂",

    "Our friendship has been buffering since February. Please reconnect. 📶",

    "I have officially diagnosed myself with 'where the hell is Baydi?' syndrome.",

    "Just checking if my favorite emotional support human is still alive. 👀",

    "I love you, idiot. Friend edition. Don't panic. 😂❤️",

    "Emergency: I require nonsense conversations immediately.",

    "You disappeared for so long that I almost had to open a missing-person investigation. 😂"

];


const generateBtn = document.getElementById("generateBtn");
const generatedMessage = document.getElementById("generatedMessage");

generateBtn.addEventListener("click", function () {

    const randomIndex =
        Math.floor(Math.random() * messages.length);

    generatedMessage.style.opacity = "0";

    setTimeout(() => {

        generatedMessage.textContent =
            `"${messages[randomIndex]}"`;

        generatedMessage.style.opacity = "1";

    }, 200);

});


/* =========================
   QUIZ
========================= */

const quizOptions =
    document.querySelectorAll(".quiz-option");

const quizResult =
    document.getElementById("quizResult");

quizOptions.forEach(option => {

    option.addEventListener("click", function () {

        if (this.classList.contains("correct")) {

            quizResult.textContent =
                "Correct! 👩‍⚕️ Baydi is officially the emotional doctor.";

            quizResult.style.color = "#e95d82";

        } else {

            quizResult.textContent =
                "Wrong 😂. You have been temporarily removed from the friendship department.";

            quizResult.style.color = "#806f76";

        }

    });

});


/* =========================
   VIRTUAL HUG
========================= */

const hugBtn =
    document.getElementById("hugBtn");

const hugMessage =
    document.getElementById("hugMessage");

hugBtn.addEventListener("click", function () {

    hugMessage.textContent =
        "🫂 Sending a legally certified friendship hug... delivered.";

    createHearts();

});


/* =========================
   HEART ANIMATION
========================= */

function createHearts() {

    for (let i = 0; i < 15; i++) {

        const heart =
            document.createElement("div");

        heart.textContent =
            ["♡", "♥", "✦", "💗"][Math.floor(Math.random() * 4)];

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-20px";

        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.color =
            "#ff7b9c";

        heart.style.pointerEvents =
            "none";

        heart.style.zIndex =
            "9999";

        document.body.appendChild(heart);

        const duration =
            Math.random() * 2000 + 2000;

        heart.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-out"
            }
        );

        setTimeout(() => {

            heart.remove();

        }, duration);

    }

}


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(
        ".timeline-card, .charge-card, .memory-card, .step, .love-card, .application-card"
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

});


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================
   NAVBAR SHADOW
========================= */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.style.boxShadow =
            "0 10px 30px rgba(80, 50, 60, 0.08)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


/* =========================
   MUSIC BUTTON
========================= */

const musicBtn =
    document.getElementById("musicBtn");

let musicOn = false;

musicBtn.addEventListener("click", function () {

    musicOn = !musicOn;

    if (musicOn) {

        musicBtn.textContent = "🔊";

        alert(
            "Imagine your favorite friendship song playing here. 🎵\n\nYou can add an audio file later."
        );

    } else {

        musicBtn.textContent = "🎵";

    }

});


/* =========================
   DOUBLE CLICK HEART
========================= */

document.addEventListener("dblclick", function (event) {

    const heart =
        document.createElement("div");

    heart.textContent = "❤️";

    heart.style.position = "fixed";

    heart.style.left =
        event.clientX + "px";

    heart.style.top =
        event.clientY + "px";

    heart.style.fontSize = "30px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "10000";

    document.body.appendChild(heart);

    heart.animate(
        [
            {
                transform: "translate(-50%, -50%) scale(0)",
                opacity: 0
            },

            {
                transform: "translate(-50%, -100%) scale(1.5)",
                opacity: 1
            },

            {
                transform: "translate(-50%, -200%) scale(1)",
                opacity: 0
            }
        ],
        {
            duration: 1000,
            easing: "ease-out"
        }
    );

    setTimeout(() => {

        heart.remove();

    }, 1000);

});


/* =========================
   CONSOLE MESSAGE
========================= */

console.log(
    "%c💗 Baydi Friendship Department",
    "font-size:20px;color:#e95d82;font-weight:bold;"
);

console.log(
    "Diagnosis: Too much friendship. Treatment: Meet soon. 🫂"
);

/* ==========================================
   FRIENDSHIP SURVIVAL KIT
========================================== */


/* =========================
   HUG COUNTER
========================= */

const addHug =
    document.getElementById("addHug");

const hugCount =
    document.getElementById("hugCount");

let hugs = 0;

if (addHug) {

    addHug.addEventListener("click", function () {

        hugs++;

        hugCount.textContent = hugs;

        createHearts();

        if (hugs === 1) {

            addHug.textContent =
                "Another hug 🫂";

        }

        if (hugs === 5) {

            addHug.textContent =
                "Okay that's enough 😂";

        }

    });

}


/* =========================
   TREATMENT SELECTOR
========================= */

const treatmentSelect =
    document.getElementById("treatmentSelect");

const treatmentResult =
    document.getElementById("treatmentResult");


if (treatmentSelect) {

    treatmentSelect.addEventListener(
        "change",
        function () {

            const treatment =
                this.value;

            let result = "";

            if (treatment === "talk") {

                result =
                    "Prescription: 30 minutes of nonsense conversation. 🗣️";

            }

            else if (treatment === "hug") {

                result =
                    "Prescription: One friendship-certified hug. 🫂";

            }

            else if (treatment === "laugh") {

                result =
                    "Prescription: Laugh at something completely stupid. 😂";

            }

            else if (treatment === "meet") {

                result =
                    "Prescription: Actually meet in real life. HIGHLY RECOMMENDED. 😭";

            }

            treatmentResult.textContent =
                result;

        }
    );

}


/* =========================
   DISAPPEARANCE ALERT
========================= */

const alertBtn =
    document.getElementById("alertBtn");

const alertResult =
    document.getElementById("alertResult");


if (alertBtn) {

    alertBtn.addEventListener(
        "click",
        function () {

            alertResult.textContent =
                "🚨 SEARCH PARTY ACTIVATED. Finding Baydi...";

            alertBtn.textContent =
                "Searching... 🔍";

            setTimeout(() => {

                alertResult.textContent =
                    "FOUND! 👩‍⚕️ She was apparently busy living her life. Investigation closed. 😂";

                alertBtn.textContent =
                    "Deactivate Search Party";

            }, 2500);

        }
    );

}