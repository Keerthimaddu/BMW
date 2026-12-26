
function nextPage(pageNumber) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (pageNumber === 2) {
        createConfetti();
    }

    if (pageNumber === 3) {
        createConfetti();
    }
}

function restartWebsite() {
    nextPage(1);
}

const music = document.getElementById("birthdayMusic");

function toggleMusic() {
    if (music.paused) {
        music.play().catch(() => {
            alert("Please add your music file first!");
        });
    } else {
        music.pause();
    }
}

// Floating hearts
function createHearts() {
    const container = document.getElementById("hearts");

    setInterval(() => {
        const heart = document.createElement("span");

        heart.className = "heart";
        heart.innerHTML = ["🎈", "🎉", "✨", "🥳"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }, 700);
}

// Simple confetti
function createConfetti() {
    for (let i = 0; i < 45; i++) {
        const piece = document.createElement("span");

        piece.innerHTML = ["🎉", "✨", "🎈", "🎊"][
            Math.floor(Math.random() * 4)
        ];

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-30px";
        piece.style.fontSize = "22px";
        piece.style.zIndex = "20";
        piece.style.pointerEvents = "none";
        piece.style.transition = "transform 2.5s linear, opacity 2.5s";

        document.body.appendChild(piece);

        requestAnimationFrame(() => {
            piece.style.transform =
                `translateY(${window.innerHeight + 50}px) rotate(360deg)`;
            piece.style.opacity = "0";
        });

        setTimeout(() => piece.remove(), 2600);
    }
}

createHearts();
