/* Новогоднее оформление WorkAdult: снег + Дед Мороз «Хо-хо-хо». Само выключается после 14.01.2027. */
(function () {
  if (new Date() > new Date('2027-01-14T23:59:59')) return;
  var EN = location.pathname.indexOf('/en/') === 0;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- снег ---------- */
  if (!reduce) {
    var c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998';
    document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, fl = [];
    function size() {
      W = c.width = innerWidth; H = c.height = innerHeight;
      var n = Math.min(W < 900 ? 22 : 110, Math.round(W / 12));
      fl = [];
      for (var i = 0; i < n; i++) fl.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, s: .4 + Math.random() * 1.1, d: Math.random() * 6.28 });
    }
    size(); addEventListener('resize', size);
    (function tick() {
      x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath();
      for (var i = 0; i < fl.length; i++) {
        var f = fl[i]; f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .45;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.moveTo(f.x, f.y); x.arc(f.x, f.y, f.r, 0, 6.283);
      }
      x.fill(); if (W < 900) setTimeout(function(){ requestAnimationFrame(tick); }, 33); else requestAnimationFrame(tick);
    })();
  }

  /* ---------- Дед Мороз в полный рост с мешком подарков (freesvg.org #18556, CC0) — правее заголовка ---------- */
  var HEY = EN ? 'Ho-ho-ho!' : 'Хо-хо-хо!';
  var host = document.querySelector('.hero-inner');
  if (!host) return;
  var css = document.createElement('style');
  css.textContent =
    '.hero-inner{position:relative}' +
    '#waSanta{position:absolute;right:300px;top:-62px;width:190px;height:190px;z-index:4;cursor:pointer;user-select:none;animation:wsIn 1s cubic-bezier(.2,1.3,.4,1) both}' +
    '@keyframes wsIn{from{opacity:0;transform:translateX(120px)}to{opacity:1;transform:none}}' +
    '#waSanta .walk{width:100%;height:100%;animation:wsWalk .9s ease-in-out infinite;transform-origin:50% 100%}' +
    '@keyframes wsWalk{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-9px) rotate(3deg)}}' +
    '#waSanta img{width:100%;height:100%;display:block;filter:drop-shadow(0 16px 24px rgba(0,0,0,.55))}' +
    '#waSanta .shadow{position:absolute;left:22%;right:22%;bottom:-6px;height:12px;border-radius:50%;background:rgba(0,0,0,.45);filter:blur(4px);animation:wsSh .9s ease-in-out infinite}' +
    '@keyframes wsSh{0%,100%{transform:scaleX(1);opacity:.55}50%{transform:scaleX(.8);opacity:.35}}' +
    '#waSanta .hey{position:absolute;left:-70px;top:-8px;background:#fff;color:#e11d48;font-weight:900;font-size:17px;white-space:nowrap;border-radius:14px;padding:7px 13px;box-shadow:0 6px 16px rgba(0,0,0,.4);opacity:0;transform:scale(.6);transition:opacity .3s,transform .3s}' +
    '#waSanta .hey:after{content:"";position:absolute;right:16px;bottom:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}' +
    '#waSanta.say .hey{opacity:1;transform:none}' +
    '@media(max-width:1180px){#waSanta{right:250px;top:-46px;width:150px;height:150px}}' +
    '@media(max-width:900px){.hero-chips .live-badge{display:none}#waSanta{right:4px;top:-22px;width:84px;height:84px}#waSanta .hey{left:-66px;top:4px;font-size:12px;padding:4px 8px}#waSanta .hey:after{display:none}}';
  document.head.appendChild(css);
  var w = document.createElement('div'); w.id = 'waSanta'; w.setAttribute('role', 'button'); w.setAttribute('aria-label', HEY);
  w.innerHTML = '<div class="hey">' + HEY + '</div><div class="shadow"></div><div class="walk"><img src="/images/ny/santa-sack.svg" alt="" width="190" height="190"></div>';
  host.appendChild(w);
  function say(ms) { w.classList.add('say'); clearTimeout(w._t); w._t = setTimeout(function () { w.classList.remove('say'); }, ms); }
  setTimeout(function () { say(3500); }, 900);
  setInterval(function () { say(2600); }, 12000);
  w.addEventListener('click', function () { say(2500); var t = document.getElementById('tariffs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
})();
