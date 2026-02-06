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

// MEMORY GAME
const memoryGrid = document.getElementById("memory-grid");
const resetMemoryBtn = document.getElementById("reset-memory");
const memoryTimerDisplay = document.getElementById("memory-timer");
const emojis = ["🌸", "🧸", "🐱", "🍰", "🌈", "🎀", "💎", "🐾"];

let flipped = [];
let lockMemoryBoard = false;
let gameStarted = false;
let memoryStartTime = null;
let memoryTimerInterval = null;

function updateMemoryTimer() {
  const now = Date.now();
  const time = ((now - memoryStartTime) / 1000).toFixed(2);
  memoryTimerDisplay.textContent = `Time: ${time}s`;
}

function stopMemoryTimer() {
  clearInterval(memoryTimerInterval);
  memoryTimerInterval = null;
}

function resetMemoryTimer() {
  memoryTimerDisplay.textContent = "Time: 0.00s";
  stopMemoryTimer();
}

function shuffleMemory() {
  const doubleEmojis = [...emojis, ...emojis];
  doubleEmojis.sort(() => 0.5 - Math.random());
  memoryGrid.innerHTML = "";
  flipped = [];
  lockMemoryBoard = false;
  gameStarted = false;
  memoryStartTime = null;
  resetMemoryTimer();

  doubleEmojis.forEach(emoji => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.dataset.emoji = emoji;

    card.addEventListener("click", () => {
      if (card.classList.contains("matched") || lockMemoryBoard || card === flipped[0]) return;

      if (!gameStarted) {
        gameStarted = true;
        memoryStartTime = Date.now();
        memoryTimerInterval = setInterval(updateMemoryTimer, 100);
      }

      card.textContent = emoji;
      flipped.push(card);

      if (flipped.length === 2) {
        lockMemoryBoard = true;

        if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
          flipped.forEach(c => c.classList.add("matched"));
          flipped = [];
          lockMemoryBoard = false;

          if (document.querySelectorAll(".matched").length === doubleEmojis.length) {
            stopMemoryTimer();
            const totalTime = ((Date.now() - memoryStartTime) / 1000).toFixed(2);
            showVictory(`You matched them all in ${totalTime}s!`);
          }
        } else {
          setTimeout(() => {
            flipped.forEach(c => c.textContent = "");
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

// REACTION GAME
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

// BT21 GAME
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

/* --------------------------------------------------
   FLOATING GAME EMOJI DECORATIONS (subtle version)
   -------------------------------------------------- */
const GAME_EMOJI = ["🎮", "💖", "🦝", "🌟", "💥", "🧠", "🎯", "🧩", "⭐"];
let activeEmojiCount = 0;
const MAX_EMOJI = 8; // reduced from 20

function spawnGameEmoji() {
  if (activeEmojiCount >= MAX_EMOJI) return;

  const span = document.createElement("span");
  span.className = "game-emoji";
  span.textContent = GAME_EMOJI[Math.floor(Math.random() * GAME_EMOJI.length)];

  // Only spawn emojis on left 20% or right 20% of screen
  const leftOrRight = Math.random() < 0.5
    ? Math.random() * 15 + 2  // 2vw–17vw
    : Math.random() * 15 + 83; // 83vw–98vw

  span.style.left = leftOrRight + "vw";
  span.style.bottom = "-5vh";
  span.style.fontSize = (Math.random() * 1.1 + 0.9) + "rem";
  span.style.animationDuration = (Math.random() * 2 + 6) + "s";

  activeEmojiCount++;
  span.addEventListener("animationend", () => {
    span.remove();
    activeEmojiCount--;
  });

  document.body.appendChild(span);
}

// Slower spawn rate (every 2.8s)
setInterval(spawnGameEmoji, 2800);
