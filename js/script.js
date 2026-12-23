const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function particle(text, seconds, extra = '') {
  if (calm) return;
  const el = document.createElement('span');
  el.className = 'fx ' + extra;
  el.textContent = text;
  el.setAttribute('aria-hidden', 'true');
  el.style.left = Math.random() * 95 + 'vw';
  el.style.setProperty('--x', (Math.random() * 80 - 40) + 'px');
  el.style.animationDuration = seconds + Math.random() * 2 + 's';
  if (!extra) el.style.color = ['#d9517f', '#f4a6bd', '#d9b98c', '#7a1f45'][Math.random() * 4 | 0];
  el.addEventListener('animationend', () => el.remove());
  document.body.append(el);
}

// Welcome
$('#open').addEventListener('click', () => {
  $('#welcome').classList.add('gone');
  document.body.classList.remove('locked');
  $('#site').inert = false;
  $('.player').hidden = false;
  scrollTo(0, 0);
  startRain();
});

// Lightbox
const photos = [...document.querySelectorAll('.gallery figure')];
const box = $('#box');
let current = 0;
function show(i) {
  current = (i + photos.length) % photos.length;
  const f = photos[current];
  $('#big').src = f.querySelector('button').dataset.full;
  $('#big').alt = f.querySelector('img').alt;
  $('#cap').textContent = f.querySelector('figcaption').textContent;
  const fig = box.querySelector('figure');
  fig.style.animation = 'none'; fig.offsetWidth; fig.style.animation = '';
}
photos.forEach((f, i) => f.querySelector('button').addEventListener('click', () => {
  show(i); box.showModal(); document.body.classList.add('locked');
}));
$('#prev').onclick = () => show(current - 1);
$('#next').onclick = () => show(current + 1);
function closeBox() {
  box.classList.add('leaving');
  setTimeout(() => { box.close(); box.classList.remove('leaving'); }, calm ? 0 : 300);
}
$('#close').onclick = closeBox;
box.addEventListener('cancel', e => { e.preventDefault(); closeBox(); });
box.addEventListener('close', () => document.body.classList.remove('locked'));
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
let startX = 0;
box.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
box.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
});

// Letter
let letterTimer;
document.querySelectorAll('#paper p').forEach((p, i) => p.style.setProperty('--i', i));
$('#envelope').addEventListener('click', () => {
  const opened = $('#envelope').classList.toggle('opened');
  $('#envelope').setAttribute('aria-expanded', opened);
  clearTimeout(letterTimer);
  letterTimer = setTimeout(() => $('#paper').hidden = !opened, opened && !calm ? 700 : 0);
});

// Countdown (midnight, Sierra Leone time = UTC)
const target = Date.parse('2027-01-15T00:00:00Z');
function tick() {
  const left = Math.max(0, Math.floor((target - Date.now()) / 1000));
  $('#d').textContent = Math.floor(left / 86400);
  $('#h').textContent = Math.floor(left / 3600) % 24;
  $('#m').textContent = Math.floor(left / 60) % 60;
  $('#s').textContent = left % 60;
  if (!left) $('#ct').textContent = 'Happy Anniversary! Four Years of Us ❤️';
}
tick();
setInterval(tick, 1000);

// Wish
$('#wishBtn').addEventListener('click', () => {
  $('.cake').classList.add('blown');
  $('#msg').textContent = 'May every wish in your heart find its way to you, my love. Happy birthday, Ha~Lia ❤️';
  $('#wishBtn').textContent = 'Celebrate again';
  for (let i = 0; i < 70; i++) setTimeout(() => particle(i % 4 ? '▮' : '❤', 2.5), i * 25);
});

// Music
const song = $('#song'), play = $('#play'), seek = $('#seek');
play.onclick = () => song.paused ? song.play().catch(() => play.textContent = '!') : song.pause();
function state() {
  play.textContent = song.paused ? '▶' : '❚❚';
  play.setAttribute('aria-label', song.paused ? 'Play music' : 'Pause music');
}
song.onplay = song.onpause = state;
song.onended = () => { song.currentTime = 0; state(); };
song.ontimeupdate = () => seek.value = song.currentTime / song.duration * 100 || 0;
seek.oninput = () => { if (song.duration) song.currentTime = seek.value / 100 * song.duration; };
song.volume = 0.7;
$('#vol').oninput = e => song.volume = e.target.value;

// Falling love: gentle ambient fall, a little more while scrolling
const loves = ['❤️', '💕', '💗', '💖', '💘', '💝', '🥰', '🌹'];
let rain, lastDrop = 0;
function drop() {
  const limit = innerWidth < 700 ? 12 : 22;
  if (calm || document.hidden || box.open || document.querySelectorAll('.love').length >= limit) return;
  const el = document.createElement('span');
  const inner = document.createElement('i');
  el.className = 'love';
  el.setAttribute('aria-hidden', 'true');
  inner.textContent = loves[Math.random() * loves.length | 0];
  el.style.cssText = `left:${Math.random() * 94}vw;font-size:${12 + Math.random() * 14}px;animation-duration:${7 + Math.random() * 7}s`;
  inner.style.animationDuration = 2 + Math.random() * 2 + 's';
  el.append(inner);
  el.addEventListener('animationend', e => e.target === el && el.remove());
  document.body.append(el);
}
function startRain() {
  clearInterval(rain);
  rain = setInterval(drop, 1100);
}
addEventListener('scroll', () => {
  if (!$('#site').inert && Date.now() - lastDrop > 350) { lastDrop = Date.now(); drop(); }
}, { passive: true });

// Sparkles and hearts on the opening screen
if (!calm) for (let i = 0; i < 28; i++) {
  const dot = document.createElement('span');
  dot.textContent = i % 3 ? '✦' : '♥';
  dot.style.cssText = `left:${Math.random() * 98}%;top:${Math.random() * 96}%;font-size:${8 + Math.random() * 16}px;animation-delay:-${Math.random() * 6}s`;
  $('.sparks').append(dot);
}

// Back to the splash screen
$('#back').addEventListener('click', () => {
  clearInterval(rain);
  clearTimeout(letterTimer);
  document.querySelectorAll('.fx, .love').forEach(el => el.remove());
  song.pause();
  $('#welcome').classList.remove('gone');
  document.body.classList.add('locked');
  $('#site').inert = true;
  $('.player').hidden = $('#back').hidden = true;
  $('#envelope').classList.remove('opened');
  $('#envelope').setAttribute('aria-expanded', false);
  $('#paper').hidden = true;
  $('.cake').classList.remove('blown');
  $('#msg').textContent = '';
  $('#wishBtn').textContent = 'Make a wish';
  setTimeout(() => { scrollTo({ top: 0, behavior: 'instant' }); $('#open').focus({ preventScroll: true }); }, 900);
});
$('#open').addEventListener('click', () => $('#back').hidden = false);

// Scroll reveals
if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('section > h2, .sub, .gallery figure, #envelope, li, .clock, .cake, footer > *').forEach(el => {
    el.classList.add('reveal');
    seen.observe(el);
  });
}
