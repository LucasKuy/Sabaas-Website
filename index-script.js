const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelope-screen");
const card = document.getElementById("card");
const mainContent = document.getElementById("main-content");
const muteBtn = document.getElementById("mute-btn");

const songs = [
  "Music/Blood.mp3",
  "Music/BoyInLuv.mp3",
  "Music/Butter.mp3",
  "Music/Dang.mp3",
  "Music/Euphoria.mp3",
  "Music/MaCity.mp3",
  "Music/PiedPiper.mp3",
  "Music/Universe.mp3",
  "Music/Wings.mp3"
];

let currentAudio = new Audio();
currentAudio.volume = 0.009;

function playRandomSong() {
  const song = songs[Math.floor(Math.random() * songs.length)];
  currentAudio.src = song;
  currentAudio.play();
}

currentAudio.addEventListener("ended", playRandomSong);

muteBtn.addEventListener("click", () => {
  currentAudio.muted = !currentAudio.muted;
  muteBtn.textContent = currentAudio.muted ? "🔇" : "🔊";
});

envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  card.style.display = "block";
  setTimeout(() => {
    envelopeScreen.style.display = "none";
    mainContent.style.display = "block";
    playRandomSong();
  }, 3000);
});

// Quotes and funny image logic
const quotes = {
  bts: [
    "I'm worldwide handsome - Jin",
    "I purple you 💜",
    "You got no jams!",
    "Jimin, you nice, keep going",
    "I’m Jungshook 😳",
    "Love myself, love yourself, peace ✌",
    "I’m not a baby, I’m a man!",
    "Where is my banana milk?",
    "I hate snakeu 🐍",
    "This is a snack, not a meal 🍘",
    "Chimmy is the cutest 💛",
    "Namjoon’s destroying things again!",
    "Let’s BTS run it!",
    "Bangtan bomb incoming!",
    "Permission to dance? Always 💃",
    "RM’s dimples are illegal 😆",
    "V is a whole vibe 🧸",
    "Butter is smoother than me 😎",
    "I speak fluent BTS 💬",
    "Tannies for life 💖",
    "Every ARMY needs hugs 🤗",
    "Spring Day is therapy 🌸",
    "DNA? More like Destiny 🧬",
    "When in doubt, dance it out 💃🕺",
    "ARMY power is unstoppable 🚀",
    "Mic Drop and mood drop 🎤",
    "Crying in Korean 🥲",
    "J-Hope is sunshine ☀️",
    "BTS in my veins 💉💜",
    "We’re bulletproof 💥"
  ],
  ahri: [
    "You don't have to press E to charm me 💘",
    "You're the red buff to my jungle ❤️",
    "Catch me if you can~",
    "Play time's over~",
    "Better nerf Ahri",
    "K/DA in the streets, fox in the sheets 🦊",
    "Just like a fox, unpredictable 😏",
    "Fangs out, let's dance!",
    "Why so serious, summoner?",
    "You look tasty...",
    "Nine tails, one goal 🔥",
    "I make charm look deadly",
    "Kiss me and die 💋",
    "One fox to rule them all",
    "You like it wild?",
    "I’m the MVP: Most Vulpine Player 🦊",
    "This fox has claws and class 💅",
    "You're stunned by more than my charm 😉",
    "Solo mid, solo heart 💘",
    "Wanna 1v1 in love? 💞",
    "I don’t need boots—I speedrun your heart 💓",
    "Just like League, love needs vision 💡",
    "Even Teemo can’t blind you from this love 💘",
    "Let’s jungle... together 🌿",
    "Caught you in my charm trap 😍",
    "Ulted straight into your heart 💥",
    "Foxes > every other champ 🦊",
    "Ward your heart, I’m diving 💘",
    "It’s not a crit, it’s chemistry 💘",
    "I snowballed this date 🌨️❤️"
  ],
  ironman: [
    "I am Iron Man.",
    "Genius, billionaire, playboy, philanthropist.",
    "Doth mother know you weareth her drapes?",
    "I’m bringing the party to you.",
    "I'm not saying I'm a hero... okay maybe I am.",
    "You can take away my suits, but not my swagger.",
    "This is how dad did it, how America does it.",
    "Jarvis, drop my needle.",
    "I love you 3000 ❤️",
    "I shouldn’t be alive unless it was for a reason.",
    "Avengers, assemble!",
    "Sometimes you gotta run before you can walk.",
    "If we can’t protect Earth, we’ll avenge it.",
    "Let’s face it, this is not the worst thing I’ve done.",
    "Proof that Tony Stark has a heart 💖",
    "Eat your heart out, Cap.",
    "I make nanotech look good.",
    "Friday, remind me to be awesome.",
    "I debug problems with explosions 💥",
    "Just upgraded your expectations.",
    "Arc reactor > caffeine ☕",
    "When life gives you enemies, blast them 🔥",
    "Armor on, feelings off 🧠",
    "Saving the world in style.",
    "One-liner? Delivered. 🔥",
    "Yes, I do my own stunts… emotionally.",
    "Tony Stark, CEO of Sass 😏",
    "No suit? No problem. Just charisma.",
    "Retirement? Never heard of her.",
    "Snap decisions? I make them perfectly. ✨"
  ]
};

const funnyImages = {
  bts: ["Images/funnyBts.jpg", "Images/FunnyJimin.jpg", "Images/funnyJungKook.jpg", "Images/funnyJungKook2.jpg"],
  ahri: ["Images/funnyahri1.jpg", "Images/funnyahri2.jpg"],
  ironman: ["Images/funnytonystark.jpg", "Images/funnytonystark2.jpg", "Images/funnytonystark3.jpg"]
};

function showQuote(character) {
  const msg = quotes[character][Math.floor(Math.random() * quotes[character].length)];

  const popup = document.createElement("div");
  popup.id = "quote-popup";
  popup.textContent = msg;
  document.body.appendChild(popup);

  for (let i = 0; i < 5; i++) {
    const img = document.createElement("img");
    img.src = funnyImages[character][Math.floor(Math.random() * funnyImages[character].length)];
    img.className = "falling-image";
    img.style.left = Math.random() * 80 + 10 + "%";
    document.body.appendChild(img);
    setTimeout(() => img.remove(), 5000);
  }

  setTimeout(() => popup.remove(), 5000);
}

document.getElementById("bts-pic").addEventListener("click", () => showQuote("bts"));
document.getElementById("ahri-pic").addEventListener("click", () => showQuote("ahri"));
document.getElementById("ironman-pic").addEventListener("click", () => showQuote("ironman"));
["ahri-pic", "bts-pic", "ironman-pic"].forEach(id => {
  const el = document.getElementById(id);
  setInterval(() => {
    el.classList.add("idle-animate");
    setTimeout(() => el.classList.remove("idle-animate"), 1500);
  }, 10000);
});
// Cute falling emoji drizzle (hearts, butterflies, raccoons)
const cuteThings = ["💖", "🦋", "💕", "💗", "🦝", "💞", "💘"];
let cuteCount = 0;
const MAX_CUTE = 15; // Soft cap

function spawnCuteDrizzle() {
  if (cuteCount >= MAX_CUTE) return;

  const span = document.createElement("span");
  span.className = "falling-cute";
  span.textContent = cuteThings[Math.floor(Math.random() * cuteThings.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.fontSize = (Math.random() * 1.5 + 1.2) + "rem";
  span.style.animationDuration = (Math.random() * 4 + 8) + "s";

  document.body.appendChild(span);
  cuteCount++;

  span.addEventListener("animationend", () => {
    span.remove();
    cuteCount--;
  });
}

// Spawn one every 1.8 seconds
setInterval(spawnCuteDrizzle, 1800);
