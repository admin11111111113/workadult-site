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
      var n = Math.min(W < 700 ? 45 : 110, Math.round(W / 12));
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
      x.fill(); requestAnimationFrame(tick);
    })();
  }

  /* ---------- Дед Мороз ---------- */
  if (localStorage.getItem('wa_ny_closed') === '1') return;
  var T = EN ? {
    hey: 'Ho-ho-ho!',
    txt: 'We have a gift for everyone who uses WorkAdult: we launched our own extension that grows the number of <b>paying members</b> on Chaturbate, Stripchat, BongaCams, Cam4, ManyVids and LoyalFans. <b>+40% income from the first week</b>, then up to +200%.',
    btn: 'Get a consultation', href: '/en/consultation.html?topic=start', close: 'Close'
  } : {
    hey: 'Хо-хо-хо!',
    txt: 'У нас подарок для всех, кто пользуется сайтом WorkAdult: мы запустили своё расширение, которое увеличивает число <b>платящих мемберов</b> на Chaturbate, Stripchat, BongaCams, Cam4, ManyVids и LoyalFans. <b>+40% к доходу уже с первой недели</b>, дальше — до +200%.',
    btn: 'Получить консультацию', href: '/konsultaciya.html?topic=start', close: 'Закрыть'
  };
  var css = document.createElement('style');
  css.textContent =
    '#waNY{position:fixed;left:14px;bottom:14px;z-index:9999;display:flex;align-items:flex-end;gap:8px;max-width:min(430px,calc(100vw - 28px));font-family:inherit;animation:waNYin .7s ease-out}' +
    '@keyframes waNYin{from{transform:translateY(140%)}to{transform:none}}' +
    '#waNY svg{flex:none;width:96px;height:118px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))}' +
    '#waNY .b{position:relative;background:#fff;color:#1b1530;border-radius:16px;padding:12px 14px 12px;font-size:13.5px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.45);margin-bottom:46px}' +
    '#waNY .b:before{content:"";position:absolute;left:-9px;bottom:22px;border:10px solid transparent;border-right-color:#fff;border-left:0}' +
    '#waNY .h{font-size:20px;font-weight:900;color:#e11d48;margin-bottom:4px}' +
    '#waNY .a{display:inline-block;margin-top:9px;background:linear-gradient(120deg,#16a34a,#22c55e);color:#fff;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none}' +
    '#waNY .x{position:absolute;top:4px;right:8px;background:none;border:0;font-size:20px;line-height:1;color:#888;cursor:pointer}' +
    '#waNY .m{transform-origin:60px 63px;animation:waNYm .5s ease-in-out infinite alternate}' +
    '@keyframes waNYm{0%{transform:scaleY(.25)}100%{transform:scaleY(1.15)}}' +
    '#waNY.q .m{animation:none;transform:scaleY(.25)}' +
    '#waNY.s .b{display:none}#waNY.s svg{cursor:pointer}#waNY .t{display:none;position:absolute;left:62px;bottom:96px;background:#fff;color:#e11d48;font-weight:900;font-size:13px;border-radius:12px;padding:4px 9px;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.4)}#waNY.s .t{display:block}' +
    '@media(max-width:560px){#waNY svg{width:70px;height:86px}#waNY .b{font-size:12.5px;margin-bottom:34px}#waNY .h{font-size:17px}}';
  document.head.appendChild(css);
  var d = document.createElement('div'); d.id = 'waNY';
  d.innerHTML =
    '<svg viewBox="0 0 120 148" aria-hidden="true">' +
      '<path d="M20 52 Q60 -6 100 52 Z" fill="#e11d48"/><path d="M60 8 Q92 10 104 34" stroke="#e11d48" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<circle cx="104" cy="36" r="9" fill="#fff"/><rect x="16" y="46" width="88" height="14" rx="7" fill="#fff"/>' +
      '<ellipse cx="60" cy="70" rx="30" ry="24" fill="#ffd7bf"/>' +
      '<circle cx="49" cy="64" r="3.4" fill="#2a1d1d"/><circle cx="71" cy="64" r="3.4" fill="#2a1d1d"/>' +
      '<circle cx="41" cy="73" r="5" fill="#ffb3a7" opacity=".8"/><circle cx="79" cy="73" r="5" fill="#ffb3a7" opacity=".8"/>' +
      '<path d="M28 74 Q24 112 60 128 Q96 112 92 74 Q84 92 60 92 Q36 92 28 74 Z" fill="#fff"/>' +
      '<ellipse class="m" cx="60" cy="88" rx="9" ry="8" fill="#7f1d1d"/>' +
      '<path d="M40 82 Q50 76 60 82 Q70 76 80 82 Q70 88 60 84 Q50 88 40 82 Z" fill="#fff"/>' +
      '<ellipse cx="60" cy="74" rx="6" ry="5" fill="#ff9e8f"/>' +
      '<path d="M22 132 Q60 120 98 132 L104 148 L16 148 Z" fill="#e11d48"/>' +
    '</svg>' +
    '<div class="t">' + T.hey + '</div><div class="b"><button class="x" aria-label="' + T.close + '">×</button><div class="h">' + T.hey + '</div>' + T.txt +
    '<br><a class="a" href="' + T.href + '">' + T.btn + '</a></div>';
  document.body.appendChild(d);
  setTimeout(function () { d.classList.add('q'); }, 4500); /* рот «хо-хо-хо» первые секунды, потом молчит */
  setTimeout(function () { d.classList.add('s'); }, 14000); /* через 14 с сворачивается в маленького Деда Мороза */
  d.querySelector('svg').addEventListener('click', function () { d.classList.remove('q'); d.classList.toggle('s'); setTimeout(function () { d.classList.add('q'); }, 2500); });
  d.querySelector('.x').addEventListener('click', function () { d.remove(); localStorage.setItem('wa_ny_closed', '1'); });
})();
