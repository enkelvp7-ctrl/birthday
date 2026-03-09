const bgMusic = new Audio('assets/cinnamon.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.4;

let musicPlaying = false;

function startMusic() {
  bgMusic.play();
  musicPlaying = true;
}

function stopMusic() {
  bgMusic.pause();
  bgMusic.currentTime = 0;
  musicPlaying = false;
}

document.getElementById('musicBtn').addEventListener('click', () => {
  const btn = document.getElementById('musicBtn');
  if (musicPlaying) {
    stopMusic();
    btn.textContent = '🎵';
    btn.classList.remove('playing');
  } else {
    startMusic();
    btn.textContent = '🔊';
    btn.classList.add('playing');
  }
});