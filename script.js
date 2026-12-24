/* Keerthi's Christmas letter - interactions */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Snow (lightweight canvas) ---------- */
  var canvas = $('snow'), ctx = canvas.getContext('2d'), flakes = [], W, H;
  function resize() {
    W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight;
    var count = reduce ? 0 : (W < 600 ? 28 : 60);
    flakes = [];
    for (var i = 0; i < count; i++) flakes.push({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + 0.8,
      s: Math.random() * 0.6 + 0.3, d: Math.random() * Math.PI * 2 });
  }
  function snow() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(155,129,115,0.45)';
    flakes.forEach(function (f) {
      f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.3;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    });
    requestAnimationFrame(snow);
  }
  window.addEventListener('resize', resize);
  resize(); if (!reduce) snow();

  /* ---------- Music (official video via YouTube IFrame API, only after a click) ---------- */
  var VIDEO_ID = 'yXQViqx6GMY'; // Mariah Carey - All I Want For Christmas Is You (official)
  var btn = $('music'), note = $('music-note'), player = null, ready = false, wantPlay = false, loading = false, failed = false;

  function setUI(on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
    btn.querySelector('.music__text').textContent = on ? 'pause' : 'music';
  }
  function fail() {
    failed = true; wantPlay = false; setUI(false);
    note.textContent = 'The music could not load. The letter is still all yours.';
  }
  function loadAPI() {
    if (loading) return; loading = true;
    window.onYouTubeIframeAPIReady = function () {
      player = new YT.Player('yt-player', {
        videoId: VIDEO_ID, playerVars: { playsinline: 1, controls: 0, loop: 1, playlist: VIDEO_ID },
        events: {
          onReady: function (e) { ready = true; e.target.setVolume(35); if (wantPlay) e.target.playVideo(); },
          onError: fail
        }
      });
    };
    var s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api'; s.onerror = fail;
    document.head.appendChild(s);
    setTimeout(function () { if (!ready && !failed) fail(); }, 8000);
  }
  function toggleMusic() {
    note.textContent = '';
    if (failed) { failed = false; loading = false; }
    if (!player && !loading) { wantPlay = true; setUI(true); loadAPI(); return; }
    if (!ready) { wantPlay = !wantPlay; setUI(wantPlay); return; }
    var playing = player.getPlayerState() === 1;
    if (playing) { player.pauseVideo(); wantPlay = false; setUI(false); }
    else { player.playVideo(); wantPlay = true; setUI(true); }
  }
  btn.addEventListener('click', toggleMusic);

  /* ---------- Envelope -> letter -> ending ---------- */
  var landing = $('landing'), env = $('envelope'), letterSec = $('letter-section'), ending = $('ending'), opened = false;
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? 50 : ms); }); }

  $('open').addEventListener('click', function () {
    if (opened) return; opened = true;
    this.disabled = true; this.style.opacity = '.5';
    if (!wantPlay && !failed && !player) toggleMusic(); // visitor's click starts music; can be paused any time
    env.classList.add('open');
    wait(2600).then(function () {
      landing.classList.add('is-leaving'); return wait(900);
    }).then(function () {
      landing.hidden = true; letterSec.hidden = false; ending.hidden = false;
      window.scrollTo(0, 0);
      requestAnimationFrame(function () { requestAnimationFrame(function () { letterSec.classList.add('show'); }); });
    });
  });

  /* Gentle fade-in of ending when scrolled into view */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { ending.classList.add('show'); o.disconnect(); } });
    }, { threshold: 0.25 }).observe(ending);
  } else { ending.classList.add('show'); }

  $('replay').addEventListener('click', function () {
    letterSec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
})();
