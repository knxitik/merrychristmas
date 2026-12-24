const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const behavior = calm ? 'auto' : 'smooth';
const later = (fn, ms) => setTimeout(fn, calm ? 0 : ms);
let opened = false;

function openSurprise() {
  const read = () => $('read').scrollIntoView({ behavior });
  if (opened) return read();
  opened = true;
  $('env').classList.add('big');                                  // grows first
  later(() => {
    $('env').scrollIntoView({ block: 'center', behavior });
    $('env').classList.add('open');                               // then opens
  }, 950);
  later(() => {
    $('after').classList.add('show');
    $('btn').firstChild.textContent = 'Read your letter ';
    later(read, 900);
  }, 3600);
}
$('btn').onclick = $('env').onclick = openSurprise;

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
