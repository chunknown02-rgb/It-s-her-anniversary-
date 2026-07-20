// ===== Anniversary Date =====
// Format: YYYY, MM-1, DD
const anniversaryDate = new Date(2025, 5, 12); // 12 June 2025

// ===== Loader =====
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) loader.style.display = "none";
    }, 2500);
});

// ===== Music =====
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "⏸ Pause Our Song";
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Our Song";
    }
});

// ===== Anniversary Counter =====
function updateCounter() {
    const today = new Date();
    const diff = today - anniversaryDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("days").innerHTML =
        `❤️ ${days} Beautiful Days Together ❤️`;
}

updateCounter();

// ===== Popup =====
function showMessage() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// ===== Floating Hearts =====
setInterval(() => {
    const heart = document.createElement("div");

    heart.innerHTML = "❤";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.color = "#d4af37";
    heart.style.opacity = "0.8";
    heart.style.pointerEvents = "none";
    heart.style.transition = "transform 6s linear, opacity 6s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = "translateY(-120vh)";
        heart.style.opacity = "0";
    }, 100);

    setTimeout(() => {
        heart.remove();
    }, 6000);

}, 700);

// ===== Console Message =====
console.log("❤️ Happy Anniversary ❤️");
console.log("Made with Love for My Forever Person 👑");
