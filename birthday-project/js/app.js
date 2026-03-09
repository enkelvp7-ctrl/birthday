// ── app.js ──
// Main application logic: card rendering, navigation, intro transition, swipe

let current = 0;

// ── RENDER GREETING ──
function render(idx, animate = false) {
  const g   = greetings[idx];
  const em  = document.getElementById('emoji');
  const msg = document.getElementById('message');

  if (animate) {
    em.classList.add('fade-out');
    msg.classList.add('fade-out');
    setTimeout(() => {
      em.textContent  = g.emoji;
      msg.textContent = g.text;
      em.classList.remove('fade-out');
      msg.classList.remove('fade-out');
      em.style.animation = 'none';
      em.offsetHeight; // reflow
      em.style.animation = 'popIn .6s cubic-bezier(0.34,1.56,0.64,1)';
    }, 300);
  } else {
    em.textContent  = g.emoji;
    msg.textContent = g.text;
  }

  // Dots
  const dotsEl = document.getElementById('dots');
  dotsEl.innerHTML = '';
  greetings.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === idx ? ' active' : '');
    d.onclick = () => { current = i; render(i, true); };
    dotsEl.appendChild(d);
  });

  document.getElementById('counter').textContent = `${idx + 1} of ${greetings.length} greetings`;
}

// ── NAVIGATE ──
function navigate(dir) {
  current = (current + dir + greetings.length) % greetings.length;
  render(current, true);
  spawnSparkles();
}

// ── COPY TEXT ──
function copyText() {
  navigator.clipboard.writeText(greetings[current].text).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = '✓ Copied!';
    btn.classList.add('done');
    setTimeout(() => {
      btn.textContent = 'Copy 📋';
      btn.classList.remove('done');
    }, 2000);
  });
}

// ── SPARKLES ──
function spawnSparkles() {
  ['✨', '💖', '🌸', '⭐'].forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'sparkle';
    el.textContent = s;
    el.style.left         = (25 + Math.random() * 50) + '%';
    el.style.bottom       = '120px';
    el.style.animationDelay = (i * 0.12) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  });
}

// ── INTRO → MAIN TRANSITION ──
document.getElementById('enterBtn').addEventListener('click', () => {
  startMusic();
  document.getElementById('musicBtn').textContent = '🔊';
  document.getElementById('musicBtn').classList.add('playing');

  const intro = document.getElementById('intro');
  intro.classList.add('hide');
  setTimeout(() => { intro.style.display = 'none'; }, 1200);

  document.getElementById('main').classList.add('show');
  launchConfetti();
});

// ── BUTTON EVENTS ──
document.getElementById('prevBtn').addEventListener('click', () => navigate(-1));
document.getElementById('nextBtn').addEventListener('click', () => navigate(1));
document.getElementById('copyBtn').addEventListener('click', copyText);

// ── TOUCH SWIPE ──
let touchStartX = 0, touchStartY = 0;
const mainEl = document.getElementById('main');
mainEl.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
mainEl.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
    navigate(dx < 0 ? 1 : -1);
  }
}, { passive: true });

// ── INIT ──
render(0);
