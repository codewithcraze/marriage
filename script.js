// ---- EDIT THESE ----
const WEDDING_DATE = new Date('2027-01-31T17:00:00+05:30');
// --------------------

const music = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');

function petals(count = 40) {
  const box = document.getElementById('petals');
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal ' + ['', 'p2', 'p3'][i % 3];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    p.style.animationDuration = 5 + Math.random() * 5 + 's';
    p.style.animationDelay = Math.random() * 2.5 + 's';
    box.appendChild(p);
    setTimeout(() => p.remove(), 13000);
  }
}

// Music starts on the first tap/key (browsers block autoplay)
function startMusic() {
  music.play().then(() => musicBtn.classList.remove('off')).catch(() => musicBtn.classList.add('off'));
}
['click', 'touchend', 'keydown'].forEach(ev =>
  document.addEventListener(ev, function once(e) {
    if (e.target === musicBtn) return;
    document.removeEventListener(ev, once);
    startMusic();
  }));
musicBtn.addEventListener('click', () => {
  if (music.paused) { music.play(); musicBtn.classList.remove('off'); }
  else { music.pause(); musicBtn.classList.add('off'); }
});

let slides = [], cur = 0;
function show(i) {
  cur = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, k) => s.classList.toggle('active', k === cur));
  document.querySelectorAll('#dots i').forEach((d, k) => d.classList.toggle('on', k === cur));
  document.getElementById('prev').disabled = cur === 0;
  document.getElementById('next').disabled = cur === slides.length - 1;
}
function observe() {
  slides = [...document.querySelectorAll('.reveal')];
  const dots = document.getElementById('dots');
  slides.forEach(() => dots.appendChild(document.createElement('i')));
  document.getElementById('prev').onclick = () => show(cur - 1);
  document.getElementById('next').onclick = () => show(cur + 1);
  document.addEventListener('keydown', e => {
    if (['ArrowRight', 'ArrowDown', ' '].includes(e.key)) show(cur + 1);
    if (['ArrowLeft', 'ArrowUp'].includes(e.key)) show(cur - 1);
  });
  let x0 = null;
  document.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  document.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  show(0);
}

// Countdown
const cd = document.getElementById('countdown');
function tick() {
  const diff = WEDDING_DATE - new Date();
  if (diff <= 0) { cd.textContent = 'Today is the day! 🎉'; return; }
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5 % 24), m = Math.floor(diff / 6e4 % 60);
  cd.textContent = `${d} days ${h} hrs ${m} mins to go`;
}
tick(); setInterval(tick, 60000);

petals();
observe();
// index.html#s3 jumps straight to slide 3
const m = location.hash.match(/^#s(\d+)/);
if (m) show(+m[1] - 1);