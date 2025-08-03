const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("title");

let songIndex = 0;

const songs = [
  { name: "Humsafar", title: "Humsafar", artist: "Sachet Tandon" },
  { name: "Saiyaara", title: "Saiyaara", artist: "Faheem Abdullah" },
  { name: "Tum Ho Toh", title: "Tum Ho Toh", artist: "Vishal Mishra" },
];

function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  document.getElementById("artist").textContent = song.artist;
  audio.src = `music/${song.name}.mp3`;
  songIndex = index;
  playSong();
}

function playSong() {
  audio.play();
  playBtn.textContent = "⏸";
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
});

nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
});


audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});


progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

audio.addEventListener("ended", () => {
  nextBtn.click(); // Autoplay next
});

// Load first song initially
loadSong(songIndex);
