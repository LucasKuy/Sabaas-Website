const muteBtn = document.getElementById("mute-btn");
const bgMusic = document.getElementById("bg-music");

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
  // excluding saxophone songs
];

bgMusic.volume = 0.009;

function playRandomSong() {
  const randomSong = songs[Math.floor(Math.random() * songs.length)];
  bgMusic.src = randomSong;
  bgMusic.play().catch(() => {});
}

bgMusic.addEventListener("ended", playRandomSong);

muteBtn.addEventListener("click", () => {
  bgMusic.muted = !bgMusic.muted;
  muteBtn.textContent = bgMusic.muted ? "🔇" : "🔊";
});

// Start music after user interaction to satisfy autoplay policies
document.addEventListener("click", () => {
  if (bgMusic.paused) {
    playRandomSong();
  }
});
