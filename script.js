const openBtn = document.getElementById("openBtn");
const surprise = document.getElementById("surprise");
const music = document.getElementById("music");

const message = `Adinda, kalau aku boleh meminta satu hal di hari ulang tahunmu,
aku cuma ingin kamu selalu menemukan alasan untuk bahagia.

Tetaplah menjadi Adinda yang aku kenal:
yang punya senyum yang bisa membuat hari biasa terasa istimewa.

Semoga tahun ini menjadi awal dari banyak cerita indah.
Dan kalau boleh, aku ingin tetap ada di dalam cerita itu. ❤️`;

openBtn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  openBtn.textContent = "❤️ Surprise Terbuka";

  music.play().catch(() => {
    // Browser dapat memblokir autoplay; musik tetap tersedia setelah interaksi.
  });

  typeMessage();
  createConfetti();

  setTimeout(() => {
    surprise.scrollIntoView({ behavior: "smooth" });
  }, 200);
});

function typeMessage() {
  const target = document.getElementById("typewriter");
  target.textContent = "";
  let i = 0;

  const interval = setInterval(() => {
    target.textContent += message[i];
    i++;

    if (i >= message.length) {
      clearInterval(interval);
    }
  }, 28);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 25) + "px";
  heart.style.animationDuration = (5 + Math.random() * 7) + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 700);

function createConfetti() {
  const symbols = ["❤️", "💕", "✨", "🎉", "🎂", "💗"];

  for (let i = 0; i < 80; i++) {
    const item = document.createElement("div");
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.position = "fixed";
    item.style.left = Math.random() * 100 + "vw";
    item.style.top = "-30px";
    item.style.fontSize = (15 + Math.random() * 20) + "px";
    item.style.zIndex = "9999";
    item.style.pointerEvents = "none";
    item.style.transition = `transform ${2 + Math.random() * 3}s linear, opacity 3s`;

    document.body.appendChild(item);

    requestAnimationFrame(() => {
      item.style.transform =
        `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 720 - 360}deg)`;
      item.style.opacity = "0";
    });

    setTimeout(() => item.remove(), 5000);
  }
}
