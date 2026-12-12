
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const successMessage = document.getElementById("successMessage");
const buttons = document.querySelector(".buttons");

// Der Nein-Button bekommt eine neue Position.

function moveNoButton() {
    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = window.innerWidth - buttonWidth - 10;
    const maxY = window.innerHeight - buttonHeight - 10;

    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);

    noButton.style.position = "fixed";
    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;
    noButton.style.zIndex = "1000";
    noButton.style.transition = "left 0.6s ease, top 0.6s ease";
}


// Am Computer flüchtet der Button vor der Maus.
noButton.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
        moveNoButton();
    }
});

// Auf dem Handy flüchtet er beim Berühren.
noButton.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") {
        event.preventDefault();
        moveNoButton();
    }
});

// Auch ein Klick auf den Nein-Button bringt nichts.
noButton.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoButton();
});

// Konfetti-Animation
function createConfetti() {
    const colors = ["#a33d4b", "#d6bd83", "#28513d", "#f5dca5", "#ffffff"];
    
    const style = document.createElement("style");
    style.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(-10vh) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(110vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.top = "-20px";
        piece.style.width = `${Math.random() * 8 + 5}px`;
        piece.style.height = `${Math.random() * 8 + 5}px`;
        piece.style.backgroundColor = colors[
            Math.floor(Math.random() * colors.length)
        ];
        piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        piece.style.zIndex = "9999";
        piece.style.pointerEvents = "none";
        piece.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5500);
    }

    setTimeout(() => style.remove(), 6000);
}

// Was passiert beim Klick auf Ja?
yesButton.addEventListener("click", () => {
    buttons.style.display = "none";
    successMessage.classList.remove("hidden");

    createConfetti();

    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
