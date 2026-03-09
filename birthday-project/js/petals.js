// ── petals.js ──
// Animated falling petals on the intro screen

(function () {
  const container = document.getElementById('petals');
  const icons = ['🌸', '🌺', '✿', '❀', '🌷'];

  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = icons[Math.floor(Math.random() * icons.length)];
    p.style.left             = (Math.random() * 100) + '%';
    p.style.fontSize         = (12 + Math.random() * 14) + 'px';
    p.style.animationDuration = (4 + Math.random() * 5) + 's';
    p.style.animationDelay   = (Math.random() * 6) + 's';
    container.appendChild(p);
  }
})();
