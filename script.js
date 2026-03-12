/* MUSIC */

function playMusic() {
    let music = document.getElementById("bgMusic");
    music.play();
}

/* LETTER OPEN */

function openLetter() {
    document.querySelector(".envelope").classList.toggle("open");

    if (!started) {
        typeWriter();
        started = true;
    }
}

/* TYPEWRITER LETTER */

const text = "Babade  ❤️ मला माहिती आहे मी चुका करतो ... पण खरंच तुझ्याशिवाय माझं काहीच नाही. तुझं हसू माझ्यासाठी सगळं काही आहे. Please forgive me... I miss you so much 🥺❤️";

let i = 0;
let started = false;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("loveLetter").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 70);
    }
}

/* HEART MESSAGES */

const heart = document.getElementById("dragHeart");
const message = document.getElementById("dragMessage");

const messages = ["I miss your smile ❤️", "तू रागावलीस तर माझं जग थांबतं 🥺", "You are my favorite person 💕", "Please forgive me ❤️", "I love you so much 💖"];

let index = 0;

heart.onclick = function () {
    message.innerText = messages[index];

    index++;

    if (index >= messages.length) {
        index = 0;
    }
};

/* HEART EXPLOSION */

function heartExplosion() {
    document.getElementById("loveText").innerText = "I Love You ❤️";

    for (let i = 0; i < 100; i++) {
        let heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "80vh";
        heart.style.fontSize = Math.random() * 30 + 20 + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }
}
