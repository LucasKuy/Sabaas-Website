// Envelope Animation on Load
window.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelope");
  const card = document.getElementById("card");
  const envelopeScreen = document.getElementById("envelope-screen");
  const mainContent = document.getElementById("main-content");
  const music = document.getElementById("bg-music");
  const muteBtn = document.getElementById("mute-btn");

  let musicStarted = false;

  const musicTracks = [
    "Music/Blood.mp3",
    "Music/BoyInLuv.mp3",
    "Music/Butter.mp3",
    "Music/Dang.mp3",
    "Music/Euphoria.mp3",
    "Music/MaCity.mp3",
    "Music/PiedPiper.mp3",
    "Music/Saxophone.mp3",
    "Music/Universe.mp3",
    "Music/Wings.mp3"
  ];

  // On envelope click
  envelope?.addEventListener("click", () => {
    envelope.classList.add("open");
    card.classList.add("reveal");

    setTimeout(() => {
      envelopeScreen.style.display = "none";
      mainContent.style.display = "block";

      if (!musicStarted) {
        const randomTrack = musicTracks[Math.floor(Math.random() * musicTracks.length)];
        music.src = randomTrack;
        music.volume = 0.009;
        music.play().catch(() => {});
        musicStarted = true;
      }
    }, 2500);
  });

  // Mute/unmute music
  muteBtn?.addEventListener("click", () => {
    if (music.muted) {
      music.muted = false;
      muteBtn.textContent = "🔊";
    } else {
      music.muted = true;
      muteBtn.textContent = "🔇";
    }
  });
});

// Funny images array
const funnyImages = [
  "Images/funnytonystark.jpg",
  "Images/funnytonystark2.jpg",
  "Images/funnytonystark3.jpg",
  "Images/funnyBts.jpg",
  "Images/funnyJungKook.jpg",
  "Images/funnyJungKook2.jpg",
  "Images/FunnyJimin.jpg",
  "Images/funnyahri1.jpg",
  "Images/funnyahri2.jpg"
];

// Victory Popup
function showVictory(message) {
  const popup = document.createElement("div");
  popup.className = "victory-popup";
  popup.innerHTML = `
    <h2>${message}</h2>
    <img src="${funnyImages[Math.floor(Math.random() * funnyImages.length)]}" alt="Victory Image" />
  `;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 5000);
}

// ------------------ Memory Game ------------------
const memoryGrid = document.getElementById("memory-grid");
const resetMemoryBtn = document.getElementById("reset-memory");
const emojis = ["🌸", "🧸", "🐱", "🍰", "🌈", "🎀", "💎", "🐾"];
let flipped = [];
let lockMemoryBoard = false;

function shuffleMemory() {
  const doubleEmojis = [...emojis, ...emojis];
  doubleEmojis.sort(() => 0.5 - Math.random());
  memoryGrid.innerHTML = "";
  flipped = [];

  doubleEmojis.forEach(emoji => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.dataset.emoji = emoji;

    card.addEventListener("click", () => {
      if (lockMemoryBoard || card.classList.contains("matched") || card === flipped[0]) return;

      card.textContent = emoji;
      flipped.push(card);

      if (flipped.length === 2) {
        lockMemoryBoard = true;
        if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
          flipped.forEach(c => c.classList.add("matched"));
          flipped = [];
          lockMemoryBoard = false;

          if (document.querySelectorAll(".matched").length === doubleEmojis.length) {
            showVictory("You matched them all!");
          }
        } else {
          setTimeout(() => {
            flipped.forEach(c => (c.textContent = ""));
            flipped = [];
            lockMemoryBoard = false;
          }, 800);
        }
      }
    });

    memoryGrid.appendChild(card);
  });
}

resetMemoryBtn?.addEventListener("click", shuffleMemory);
if (memoryGrid) shuffleMemory();

// ------------------ Reaction Time Game ------------------
const reactionBox = document.getElementById("reaction-box");
if (reactionBox) {
  let waiting = false;
  let startTime;

  reactionBox.addEventListener("click", () => {
    if (!waiting) {
      reactionBox.textContent = "Wait for green...";
      reactionBox.classList.remove("ready");
      reactionBox.classList.add("waiting");
      waiting = true;

      setTimeout(() => {
        reactionBox.textContent = "CLICK NOW!";
        reactionBox.classList.remove("waiting");
        reactionBox.classList.add("ready");
        startTime = new Date().getTime();
      }, Math.random() * 3000 + 2000);
    } else {
      if (reactionBox.classList.contains("ready")) {
        const endTime = new Date().getTime();
        const reactionTime = endTime - startTime;
        reactionBox.textContent = `Your time: ${reactionTime} ms. Click to try again!`;
        reactionBox.classList.remove("ready");
        waiting = false;
      } else {
        reactionBox.textContent = "Too Soon! Wait for green.";
        reactionBox.classList.remove("waiting");
        waiting = false;
      }
    }
  });
}

// ------------------ Catch the BT21s Game ------------------
const startStarBtn = document.getElementById("start-star-game");
const starScoreDisplay = document.getElementById("star-score");
const starTimerDisplay = document.createElement("p");
starTimerDisplay.id = "star-timer";
starScoreDisplay?.insertAdjacentElement("afterend", starTimerDisplay);

const bt21Images = [
  "Images/cooky.jpg",
  "Images/mang.jpg",
  "Images/tata.jpg",
  "Images/shooky.jpg",
  "Images/rj.jpg",
  "Images/koya.jpg",
  "Images/chimmy.jpg"
];

let starScore = 0;
let starCountdown;
let gameActive = false;

if (startStarBtn) {
  startStarBtn.addEventListener("click", () => {
    if (gameActive) return;

    starScore = 0;
    starScoreDisplay.textContent = "Score: 0";
    starTimerDisplay.textContent = "Time: 30s";
    gameActive = true;

    let timeLeft = 30;

    const spawnStar = () => {
      if (!gameActive) return;

      const star = document.createElement("img");
      star.src = bt21Images[Math.floor(Math.random() * bt21Images.length)];
      star.className = "star";
      star.style.top = `${Math.random() * 80 + 10}%`;
      star.style.left = `${Math.random() * 90}%`;

      star.addEventListener("click", () => {
        star.remove();
        starScore++;
        starScoreDisplay.textContent = `Score: ${starScore}`;
      });

      document.body.appendChild(star);
      setTimeout(() => star.remove(), 2000);
      if (gameActive) setTimeout(spawnStar, 800);
    };

    spawnStar();

    starCountdown = setInterval(() => {
      timeLeft--;
      starTimerDisplay.textContent = `Time: ${timeLeft}s`;

      if (timeLeft <= 0) {
        clearInterval(starCountdown);
        gameActive = false;
        document.querySelectorAll(".star").forEach(s => s.remove());
        showVictory(`You clicked ${starScore} BT21s!`);
      }
    }, 1000);
  });
}
