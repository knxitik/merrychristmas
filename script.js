const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const steps = [...document.querySelectorAll('.step')];
let current = 0;
function next() {
  steps[current].classList.remove('on');
  steps[++current].classList.add('on');
  scrollTo(0, 0);
}
document.querySelectorAll('.next').forEach(b => b.onclick = next);
$('replay').onclick = () => location.reload();

function openEnvelope() {
  const env = $('env');
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  setTimeout(next, calm ? 600 : 3600);
}
$('env').onclick = openEnvelope;
$('env').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); } };

// 00:00 on 31 December 2026, visitor's local time
const target = new Date(2026, 11, 31);
const two = n => String(n).padStart(2, '0');
function tick() {
  const t = Math.max(0, Math.floor((target - Date.now()) / 1000));
  $('d').textContent = Math.floor(t / 86400);
  $('h').textContent = two(Math.floor(t / 3600) % 24);
  $('m').textContent = two(Math.floor(t / 60) % 60);
  $('s').textContent = two(t % 60);
  if (!t) $('when').textContent = 'Happy first anniversary';
}
tick();
setInterval(tick, 1000);
