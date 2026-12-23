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

  /* ---------- Дед Мороз у заголовка (рисунок Noto Emoji, Apache 2.0) с подарком ---------- */
  var T = EN ? {
    hey: 'Ho-ho-ho!',
    txt: 'A gift for everyone who uses WorkAdult: we launched our own extension that grows the number of <b>paying members</b> on Chaturbate, Stripchat, BongaCams, Cam4, ManyVids and LoyalFans. <b>+40% income from the first week</b>, then up to +200%.',
    btn: 'Get a consultation', href: '/en/consultation.html?topic=start', close: 'Close'
  } : {
    hey: 'Хо-хо-хо!',
    txt: 'Подарок для всех, кто пользуется сайтом WorkAdult: мы запустили своё расширение, которое увеличивает число <b>платящих мемберов</b> на Chaturbate, Stripchat, BongaCams, Cam4, ManyVids и LoyalFans. <b>+40% к доходу уже с первой недели</b>, дальше — до +200%.',
    btn: 'Получить консультацию', href: '/konsultaciya.html?topic=start', close: 'Закрыть'
  };
  var host = document.querySelector('.hero-text');
  if (!host) return;
  var css = document.createElement('style');
  css.textContent =
    '.hero-text{position:relative}' +
    '#waSanta{position:absolute;right:-20px;top:40px;width:190px;z-index:5;cursor:pointer;user-select:none;animation:wsIn .9s cubic-bezier(.2,1.4,.4,1) both}' +
    '@keyframes wsIn{from{opacity:0;transform:translateY(30px) scale(.6)}to{opacity:1;transform:none}}' +
    '#waSanta .sb{position:relative;width:150px;animation:wsBob 2.4s ease-in-out infinite;transform-origin:50% 100%;filter:drop-shadow(0 14px 22px rgba(0,0,0,.5))}' +
    '@keyframes wsBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}' +
    '#waSanta svg{display:block;width:150px;height:150px}' +
    '#waSanta #mouth{transform-box:fill-box;transform-origin:50% 0;animation:wsTalk .28s ease-in-out infinite alternate}' +
    '@keyframes wsTalk{from{transform:scaleY(.7)}to{transform:scaleY(2.6)}}' +
    '#waSanta.q #mouth{animation:none;transform:none}' +
    '#waSanta .eye{transform-box:fill-box;transform-origin:50% 50%;animation:wsBlink 4s infinite}' +
    '@keyframes wsBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}' +
    '#waSanta .gift{position:absolute;left:-46px;bottom:-6px;width:86px;transform:rotate(-10deg);animation:wsGift 2.4s ease-in-out infinite}' +
    '@keyframes wsGift{0%,100%{transform:rotate(-10deg) translateY(0)}50%{transform:rotate(-4deg) translateY(-8px)}}' +
    '#waSanta .hey{position:absolute;left:96px;top:-14px;background:#fff;color:#e11d48;font-weight:900;font-size:16px;white-space:nowrap;border-radius:14px;padding:6px 12px;box-shadow:0 6px 16px rgba(0,0,0,.4);transition:opacity .3s}' +
    '#waSanta .hey:after{content:"";position:absolute;left:14px;bottom:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}' +
    '#waSanta.q .hey{opacity:.0}' +
    '#waSanta:hover .hey{opacity:1}' +
    '#waNYpop{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:10000;width:min(440px,calc(100vw - 32px));background:#fff;color:#1b1530;border-radius:20px;padding:22px 22px 18px;box-shadow:0 30px 80px rgba(0,0,0,.6);font-size:15px;line-height:1.5;animation:wsIn .4s ease-out}' +
    '#waNYpop .h{font-size:24px;font-weight:900;color:#e11d48;margin-bottom:6px;display:flex;align-items:center;gap:10px}#waNYpop .h img{width:44px;height:44px}' +
    '#waNYpop .a{display:inline-block;margin-top:14px;background:#22c55e;color:#04130b;font-weight:800;border-radius:12px;padding:10px 16px;text-decoration:none}' +
    '#waNYpop .x{position:absolute;top:8px;right:12px;background:none;border:0;font-size:24px;color:#999;cursor:pointer}' +
    '#waNYbg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999}' +
    '@media(max-width:1100px){#waSanta{right:0;top:-10px;width:120px}#waSanta .sb,#waSanta svg{width:92px;height:92px}#waSanta .gift{width:54px;left:-30px}#waSanta .hey{left:58px;top:-22px;font-size:13px}}' +
    '@media(max-width:560px){#waSanta{right:-6px;top:-18px;width:96px}#waSanta .sb,#waSanta svg{width:70px;height:70px}#waSanta .gift{width:42px;left:-24px}#waSanta .hey{left:40px;top:-26px;font-size:12px;padding:4px 8px}}';
  document.head.appendChild(css);
  var w = document.createElement('div'); w.id = 'waSanta'; w.setAttribute('role', 'button'); w.setAttribute('aria-label', T.hey);
  w.innerHTML = '<div class="hey">' + T.hey + '</div><div class="sb"></div><img class="gift" src="/images/ny/gift.webp" alt="" width="86" height="86">';
  host.appendChild(w);
  fetch('/images/ny/santa.svg').then(function (r) { return r.text(); }).then(function (t) {
    var sb = w.querySelector('.sb'); sb.innerHTML = t.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '');
    var el = sb.querySelectorAll('ellipse'); for (var k = 0; k < el.length; k++) if (/312D2D/i.test(el[k].getAttribute('style') || '')) el[k].classList.add('eye');
  });
  function talk(ms) { w.classList.remove('q'); clearTimeout(w._t); w._t = setTimeout(function () { w.classList.add('q'); }, ms); }
  talk(3500);
  setInterval(function () { talk(2200); }, 15000); /* каждые 15 с снова «хо-хо-хо» */
  w.addEventListener('click', function () {
    talk(2500);
    if (document.getElementById('waNYpop')) return;
    var bg = document.createElement('div'); bg.id = 'waNYbg';
    var p = document.createElement('div'); p.id = 'waNYpop';
    p.innerHTML = '<button class="x" aria-label="' + T.close + '">×</button><div class="h"><img src="/images/ny/gift.webp" alt="">' + T.hey + '</div>' + T.txt + '<br><a class="a" href="' + T.href + '">' + T.btn + '</a>';
    function shut() { p.remove(); bg.remove(); }
    bg.onclick = shut; p.querySelector('.x').onclick = shut;
    document.body.appendChild(bg); document.body.appendChild(p);
  });
  if (!sessionStorage.getItem('wa_ny_pop')) { sessionStorage.setItem('wa_ny_pop', '1'); setTimeout(function () { if (!document.getElementById('waNYpop')) w.click(); }, 6000); }
})();
