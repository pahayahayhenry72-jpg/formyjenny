
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letterContent");
const clickText = document.getElementById("clickText");
const replayButton = document.getElementById("replayButton");
const memories = document.querySelector(".memories");

let isOpening = false;

envelope.addEventListener("click", openLetter);

function openLetter() {

    if (isOpening) return;

    isOpening = true;

    // Open envelope flap
    envelope.classList.add("open");

    clickText.textContent = "💌 Your special letter is opening...";

    // Reveal the complete letter
    setTimeout(() => {

        letter.classList.add("show");

        letter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        clickText.textContent = "♡ A special letter just for you ♡";

        // Reveal three memories
        setTimeout(() => {

            memories.classList.add("reveal");

            replayButton.classList.add("show");

        }, 800);

    }, 1100);

}

// REPLAY ANIMATION

replayButton.addEventListener("click", () => {

    letter.classList.remove("show");
    memories.classList.remove("reveal");
    replayButton.classList.remove("show");

    envelope.classList.remove("open");

    clickText.textContent = "✨ Click the envelope to open your letter ✨";

    isOpening = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FLOATING HEARTS

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    const symbols = ["♥", "♡", "✦", "✨"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 22) + "px";

    const duration = 5 + Math.random() * 5;

    heart.style.animationDuration = duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);

}

setInterval(createHeart, 500);
