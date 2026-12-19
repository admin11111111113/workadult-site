// Studio Helper — оверлей на странице площадки (Stripchat). Рисует значок-колокольчик с лентой и колонку «Зрители».
// Данных здесь нет: ники берутся со страницы, всё остальное — ответ сервера модели.
(() => {
  if (window.top !== window || !(globalThis.chrome && chrome.runtime && chrome.runtime.id)) return;
  { const old = document.getElementById("studio-helper-host");          // осталась мёртвая копия (расширение перезагрузили) — забираем место
    if (old) { if (Date.now() - (+old.dataset.alive || 0) < 15000) return; old.remove(); } }
  // 20.12 владелец: значок и окна на всех площадках; расположение общее (хранилище расширения)
  const HOSTP = [[/stripchat\.com$|mywebcamroom\.com$/, "sc"], [/chaturbate\.com$/, "cb"], [/bongacams\.com$|bongamodels\.com$/, "bc"], [/cam4\.com$/, "c4"], [/manyvids\.com$/, "mv"], [/loyalfans\.com$/, "lf"]];
  const P = (HOSTP.find(x => x[0].test(location.hostname)) || [0, "sc"])[1];
  const SKIP = /^\/(terms|privacy|2257|parental-control|about|signup|login|couples|men|trans|girls|favorites|watch-history|report|become-a-model|tokens|app|user|settings|messages|tags|new|categories)(\/|$)/i;
  const room = () => { if (P !== "sc") return ""; const m = location.pathname.match(/^\/([A-Za-z0-9_\-]{3,40})\/?$/); return m && !SKIP.test(location.pathname) ? m[1] : ""; };

  const host = document.createElement("div"); host.id = "studio-helper-host"; host.dataset.alive = Date.now();
  host.style.cssText = "all:initial;position:fixed;z-index:2147483646;top:0;left:0;width:0;height:0";
  document.documentElement.appendChild(host);
  const R = host.attachShadow({ mode: "closed" });
  R.innerHTML = `<style>
  *{box-sizing:border-box;font-family:Arial,sans-serif}
  .bell{position:fixed;width:54px;height:54px;border-radius:12px;overflow:visible;box-shadow:0 4px 14px rgba(0,0,0,.45);cursor:grab;user-select:none}
  .bell:active{cursor:grabbing}
  .cnt{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#ffd400;color:#111;font:700 12px/22px Arial;text-align:center;display:none}
  .dot{position:absolute;bottom:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#888;border:2px solid #fff}
  .dot.on{background:#3ddc84}
  .feed{position:fixed;width:340px;max-height:60vh;overflow:auto;background:#1d1f27;color:#e8e8ee;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.55);display:none;padding:6px 0;font-size:13px}
  .feed h4{margin:4px 12px 6px;font-size:13px;color:#ff7fb0}
  .it{padding:6px 12px;border-top:1px solid #2b2e38;line-height:1.35}
  .it.nw{background:#2a2333}
  .it .m{color:#8b8fa3;font-size:11px}
  .it b{color:#ffd76a}
  .col{position:fixed;min-width:200px;top:70px;right:0;width:270px;max-height:calc(100vh - 90px);display:flex;flex-direction:column;background:#20232dee;color:#eee;border-radius:12px 0 0 12px;box-shadow:-4px 4px 18px rgba(0,0,0,.45);font-size:14px}
  .col.min{width:auto;min-width:170px}
  .col.min .body{display:none}
  .col.min{height:auto!important;width:auto!important;min-width:0}.col.min .hd>span[style]{display:none}.col .body{flex:1;min-height:0}
  .hd{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #333847;cursor:pointer;user-select:none}
  .ttl{flex:1;font-weight:700;color:#ffd76a}
  .tg{font-size:16px;color:#aaa}
  .col .ttl{white-space:nowrap}
  .body{overflow:auto;padding:4px 0}
  .row{display:flex;align-items:center;gap:6px;padding:4px 10px;font:600 14px Arial}
  .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .o{color:#5ac8fa;font-size:12px;white-space:nowrap}
  .u{color:#4cd964;font-size:12px;white-space:nowrap}
  .rc{color:#7bd88f;font-size:11px}
  .pnew{position:relative;display:inline-block;margin-left:6px;padding:3px 1px 0;font:400 12px/1 Arial;color:#ff3b4f;vertical-align:middle}
  .pnew:before{content:"";position:absolute;left:-2px;right:-2px;top:-1px;height:5px;background:#fff;border-radius:5px 5px 2px 2px;clip-path:polygon(0 0,100% 0,100% 50%,86% 100%,72% 55%,58% 100%,44% 50%,30% 100%,16% 55%,4% 100%,0 55%)}
  .note{padding:8px 10px;color:#99a;font-size:12px;line-height:1.4}
  .code{padding:10px}
  .code input{width:100%;padding:8px;border-radius:8px;border:1px solid #444;background:#111;color:#fff;font-size:14px}
  .code button{margin-top:8px;width:100%;padding:8px;border-radius:8px;border:0;background:#ff3d8b;color:#fff;font-weight:700;cursor:pointer}
  .err{color:#ff6b6b;font-size:12px;margin-top:6px}
  .pl{color:#b39ddb;font-size:10px;font-weight:400}
  .bl{color:#ffd76a;font-size:11px;white-space:nowrap}
  /* studio-menu-v2 (20.12 hermes): меню по значку; окна «Экран» и «Уведомления» и колонка «Зрители» — каждое открепляется и ставится куда хочешь */
  .menu{position:fixed;width:240px;background:#1d1f27;color:#e8e8ee;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.55);display:none;overflow:hidden;font-size:14px}
  .menu h4{margin:0;padding:8px 12px;font-size:12px;color:#ff7fb0;background:#262935}
  .menu .mi{padding:10px 12px;border-top:1px solid #2b2e38;cursor:pointer;display:flex;justify-content:space-between}
  .menu .mi:hover{background:#2a2333}.menu .mi small{color:#8b8fa3}
  .menu .mi.on:after{content:"✓";color:#3ddc84;font-weight:700}
  .win{position:fixed;background:#14161d;color:#e8e8ee;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.65);display:none;flex-direction:column;overflow:hidden;font-size:14px;min-width:220px;min-height:110px;border:1px solid #2c2f3a}
  .win.on{display:flex}
  .gr{position:absolute;z-index:5;touch-action:none}
  .gr.r{top:0;right:-3px;width:9px;height:100%;cursor:ew-resize}.gr.l{top:0;left:-3px;width:9px;height:100%;cursor:ew-resize}
  .gr.b{left:0;bottom:-3px;height:9px;width:100%;cursor:ns-resize}
  .gr.rb{right:-3px;bottom:-3px;width:18px;height:18px;cursor:nwse-resize}.gr.lb{left:-3px;bottom:-3px;width:18px;height:18px;cursor:nesw-resize}
  .gr.rb:after{content:"";position:absolute;right:6px;bottom:6px;width:8px;height:8px;border-right:2px solid #777;border-bottom:2px solid #777}
  .win.mn .gr,.col.min .gr{display:none}
  .pin .gr{display:none}.pin .wh,.pin .hd{cursor:default!important}.wb.pnb{filter:grayscale(1);opacity:.6}.pin .wb.pnb{filter:none;opacity:1;background:#ff3d8b}
  .win.mn{height:auto!important;width:auto!important;min-width:0;min-height:0;resize:none}.win.mn .wh span{flex:none}.win.mn>:not(.wh){display:none!important}
  .wb{background:#333;color:#fff;border:0;border-radius:6px;padding:3px 9px;cursor:pointer;font:700 13px Arial}.wb:hover{background:#ff3d8b}
  .col .hd .wb{padding:2px 8px}
  .win .wh{display:flex;align-items:center;gap:8px;padding:7px 12px;background:#1d2029;border-bottom:1px solid #2c2f3a;font-weight:700;color:#ff7fb0;cursor:grab;user-select:none;touch-action:none}
  .win .wh:active{cursor:grabbing}.win .wh span{flex:1}.win .wh button{background:#333;color:#fff;border:0;border-radius:6px;padding:3px 9px;cursor:pointer}
  .scrn{left:30px;top:120px;width:480px;height:300px}
  .scrn .vid{flex:1;display:flex;align-items:center;justify-content:center;color:#887;text-align:center;line-height:1.7;background:linear-gradient(135deg,#2a1f3a,#0e0e14)}
  .nbar{left:30px;bottom:20px;width:640px;height:170px}
  .nbar .bl{flex:1;overflow-y:auto;overflow-x:hidden;background:#101218;padding:4px 0;white-space:normal;color:#e8e8ee;font-size:13px}
  .nbar .it{white-space:normal!important;overflow-wrap:anywhere;word-break:break-word;max-width:100%}
  .col.fl{border-radius:12px}.col .hd{touch-action:none}
  .tabs{display:flex;gap:4px;flex-wrap:wrap;padding:6px 10px}
  .tab{font-size:11px;padding:3px 8px;border-radius:12px;background:#2b2e38;color:#aab;cursor:pointer;user-select:none}
  .tab.on{background:#ff3d8b;color:#fff}
  .toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);background:#ff3d8b;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px Arial;box-shadow:0 6px 20px rgba(0,0,0,.5);max-width:420px}
  </style>
  <div class="bell" title="WorkAdult — уведомления, зрители, экран"><img src="data:image/jpeg;base64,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" width="54" height="54" draggable="false" style="display:block;border-radius:12px;pointer-events:none"><span class="cnt"></span><span class="dot"></span></div>
  <div class="feed"><h4>Уведомления</h4><div class="list"><div class="note">Загрузка…</div></div></div>
  <div class="menu"><h4>ЧТО ОТКРЫТЬ <small style="color:#8b8fa3;font-weight:400">· окна можно двигать</small></h4>
    <div class="mi" data-a="feed">📢 Уведомления и диалоги</div>
    <div class="mi" data-a="viewers">👥 Зрители</div>
    <div class="mi" data-a="screen">🎥 Экран эфира</div>
    <div class="mi" data-a="all">🧩 Всё сразу</div></div>
  <div class="win scrn"><div class="wh"><span>🎥 Экран эфира</span><button class="wb pnb" title="Закрепить: окно на этом месте и открыто на всех вкладках и площадках">📌</button><button class="wb mnb" title="Свернуть">—</button><button class="wb xb" title="Закрыть">✕</button></div><div class="vid">Здесь будет экран эфира<br><small>(пока заглушка)</small></div></div>
  <div class="win nbar"><div class="wh"><span>📢 Уведомления и диалоги</span><button class="wb pnb" title="Закрепить: окно на этом месте и открыто на всех вкладках и площадках">📌</button><button class="wb mnb" title="Свернуть">—</button><button class="wb xb" title="Закрыть">✕</button></div><div class="bl"></div></div>
  <div class="col"><div class="hd"><span class="ttl">👥 Зрители</span><span style="flex:1"></span><button class="wb pnb" title="Закрепить: окно на этом месте и открыто на всех вкладках и площадках">📌</button><button class="wb mnb" title="Свернуть">—</button><button class="wb xb" title="Закрыть">✕</button></div><div class="body"></div></div>`;

  const $ = s => R.querySelector(s);
  const bell = $(".bell"), feed = $(".feed"), col = $(".col"), body = $(".body"), scrn = $(".scrn"), nbar = $(".nbar"), menu = $(".menu");
  let POS = {};
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const usd = v => (Math.round(v * 100) / 100).toString();
  const send = m => new Promise(res => { try { chrome.runtime.sendMessage({ ...m, studio: 1 }, r => res(r || { err: chrome.runtime.lastError?.message || "нет ответа" })); } catch (e) { res({ err: "ext" }); } });

  // --- значок: позиция и перетаскивание ---
  let pos = { x: 24, y: window.innerHeight - 110 };
  chrome.storage.local.get(["bellPos", "colMin", "seenFeed", "winPos"], s => {
    if (s.winPos) { POS = s.winPos; applyPos(); }
    if (s.bellPos) pos = s.bellPos; place();
    if (s.colMin) col.classList.add("min");
    seen = s.seenFeed || "";
  });
  // 20.12 владелец: колокольчик закреплён слева от окна «Уведомления и диалоги» (пока оно открыто — ездит вместе с ним)
  const docked = () => nbar.classList.contains("on");
  function dock() {
    let r = nbar.getBoundingClientRect();
    if (r.left < 66) { nbar.style.left = "66px"; nbar.style.right = "auto"; r = nbar.getBoundingClientRect(); }
    pos = { x: Math.round(r.left - 62), y: Math.round(r.top) };
  }
  function place() {
    if (docked()) dock();
    pos.x = Math.max(4, Math.min(window.innerWidth - 60, pos.x)); pos.y = Math.max(4, Math.min(window.innerHeight - 60, pos.y));
    bell.style.left = pos.x + "px"; bell.style.top = pos.y + "px";
    const fx = pos.x + 340 > window.innerWidth ? window.innerWidth - 350 : pos.x;
    feed.style.left = Math.max(4, fx) + "px";
    if (pos.y > window.innerHeight / 2) { feed.style.top = ""; feed.style.bottom = (window.innerHeight - pos.y + 8) + "px"; }
    else { feed.style.bottom = ""; feed.style.top = (pos.y + 62) + "px"; }
  }
  window.addEventListener("resize", place); place();
  let drag = null, moved = false;
  bell.addEventListener("pointerdown", e => { drag = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }; moved = false; bell.setPointerCapture(e.pointerId); });
  bell.addEventListener("pointermove", e => { if (!drag) return; const nx = e.clientX - drag.dx, ny = e.clientY - drag.dy; if (Math.abs(nx - pos.x) + Math.abs(ny - pos.y) > 3) moved = true; pos = { x: nx, y: ny };
    if (docked()) { nbar.style.left = (nx + 62) + "px"; nbar.style.top = ny + "px"; nbar.style.right = "auto"; nbar.style.bottom = "auto"; nbar.classList.add("fl"); }
    place(); });
  bell.addEventListener("pointerup", () => { if (!drag) return; drag = null; if (moved) { if (docked()) savePos("bar"); else chrome.storage.local.set({ bellPos: pos }); } else toggleMenu(); });

  // --- лента ---
  let items = [], seen = "", open = false;
  const PI = { sc: "Стрип", cb: "Чатур", bc: "Бонга", mv: "MV", c4: "Cam4", lf: "LF", fs: "Fansly" };
  function toggleFeed() { open = !open; feed.style.display = open ? "block" : "none"; if (open) { drawFeed(); markSeen(); } }
  function markSeen() { if (items.length) { seen = key(items[items.length - 1]); chrome.storage.local.set({ seenFeed: seen }); } drawCnt(); }
  const key = x => x.t + "|" + x.k;
  function drawCnt() { const n = items.filter(x => key(x) > seen).length; const c = $(".cnt"); c.textContent = n > 99 ? "99+" : n; c.style.display = n && !open && !nbar.classList.contains("on") ? "block" : "none"; }
  function drawFeed() {
    const L = feed.querySelector(".list");
    if (!items.length) { L.innerHTML = '<div class="note">Пока пусто</div>'; return; }
    L.innerHTML = items.slice().reverse().map(x => `<div class="it${key(x) > seen ? " nw" : ""}"><div class="m">${esc((x.t || "").slice(11, 16))} · ${esc(PI[x.p] || x.p)}${x.who ? " · " + esc(x.who) : ""}</div>${x.tk ? `<b>+${esc(x.tk)} tk</b> ` : ""}${esc(x.text)}</div>`).join("");
  }

  // --- наблюдения со страницы (отдаём серверу, в ответ на них ничего не спрашиваем) ---
  const NICKS = new Map();   // ник → когда видели в чате
  function scan() {
    const els = document.querySelectorAll(".message-username .user-levels-username-text, .message-username:not(:has(.user-levels-username-text))");
    const now = Date.now();
    els.forEach(e => { const n = (e.textContent || "").trim(); if (n && n.length <= 40 && !/\s/.test(n)) NICKS.set(n, now); });
    for (const [n, t] of NICKS) if (now - t > 30 * 60 * 1000) NICKS.delete(n);
  }
  // --- перетаскивание окон (шапка), позиции и размеры запоминаются; меню по значку ---
  const WINS = { col: col, scr: scrn, bar: nbar };
  function applyPos() {
    for (const k in WINS) {
      const p = POS[k], el = WINS[k]; if (!p) continue;
      el.style.left = Math.max(0, Math.min(window.innerWidth - 60, p.x)) + "px"; el.style.top = Math.max(0, Math.min(window.innerHeight - 40, p.y)) + "px";
      el.style.right = "auto"; el.style.bottom = "auto"; el.classList.add("fl");
      if (p.w) { el.style.width = p.w + "px"; if (p.h) { el.style.height = p.h + "px"; if (el === col) el.style.maxHeight = "none"; } }
    }
  }
  function savePos(k) { const el = WINS[k], r = el.getBoundingClientRect(), mnd = el.classList.contains("mn") || el.classList.contains("min"), o = POS[k] || {};
    POS[k] = { x: Math.round(r.left), y: Math.round(r.top), w: mnd ? o.w : el.offsetWidth, h: mnd ? o.h : el.offsetHeight }; chrome.storage.local.set({ winPos: POS }); }
  function makeDrag(k, h, onClick) {
    const el = WINS[k];
    h.addEventListener("pointerdown", e => {
      if (e.target.closest("button") || el.classList.contains("pin")) return;
      const r = el.getBoundingClientRect(), d = { dx: e.clientX - r.left, dy: e.clientY - r.top, m: false };
      try { h.setPointerCapture(e.pointerId); } catch (x) { }
      const mv = ev => {
        const x = ev.clientX - d.dx, y = ev.clientY - d.dy;
        if (!d.m && Math.abs(x - r.left) + Math.abs(y - r.top) > 4) d.m = true; if (!d.m) return;
        el.style.left = Math.max(0, Math.min(window.innerWidth - 60, x)) + "px"; el.style.top = Math.max(0, Math.min(window.innerHeight - 40, y)) + "px";
        el.style.right = "auto"; el.style.bottom = "auto"; el.classList.add("fl");
        if (k === "bar") place();
      };
      const up = () => { h.removeEventListener("pointermove", mv); h.removeEventListener("pointerup", up); if (d.m) savePos(k); else if (onClick) onClick(); };
      h.addEventListener("pointermove", mv); h.addEventListener("pointerup", up);
    });
  }
  makeDrag("col", col.querySelector(".hd"));
  makeDrag("scr", scrn.querySelector(".wh")); makeDrag("bar", nbar.querySelector(".wh"));
  // 20.12 владелец: все панели растягиваются и сужаются — за правый/левый/нижний край и нижние углы
  function makeResize(k) {
    const el = WINS[k];
    for (const d of ["r", "l", "b", "rb", "lb"]) {
      const g = document.createElement("div"); g.className = "gr " + d; el.appendChild(g);
      g.addEventListener("pointerdown", e => {
        e.preventDefault(); e.stopPropagation();
        const r = el.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, minW = k === "col" ? 200 : 220, minH = 110;
        el.style.left = r.left + "px"; el.style.top = r.top + "px"; el.style.right = "auto"; el.style.bottom = "auto"; el.classList.add("fl");
        if (k === "col") el.style.maxHeight = "none";
        try { g.setPointerCapture(e.pointerId); } catch (x) { }
        const mv = ev => {
          const dx = ev.clientX - x0, dy = ev.clientY - y0;
          if (d.includes("r")) el.style.width = Math.max(minW, Math.min(window.innerWidth - r.left, r.width + dx)) + "px";
          if (d.includes("l")) { const w = Math.max(minW, r.width - dx); el.style.width = w + "px"; el.style.left = Math.max(0, r.right - w) + "px"; }
          if (d.includes("b")) el.style.height = Math.max(minH, Math.min(window.innerHeight - r.top, r.height + dy)) + "px";
          if (k === "bar") place();
        };
        const up = () => { g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); savePos(k); };
        g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up);
      });
    }
  }
  makeResize("col"); makeResize("scr"); makeResize("bar");
  // 20.12 владелец: у всех окон «свернуть» (—) и «закрыть» (✕); свёрнутое = одна полоска-шапка, состояние запоминается
  const MN = {};
  function setMin(k, v) {
    const el = WINS[k]; MN[k] = v;
    if (k === "col") el.classList.toggle("min", v); else el.classList.toggle("mn", v);
    const b = el.querySelector(".mnb"); if (b) { b.textContent = v ? "▢" : "—"; b.title = v ? "Развернуть" : "Свернуть"; }
    chrome.storage.local.set({ winMin: MN });
  }
  for (const k of ["col", "scr", "bar"]) {
    WINS[k].querySelector(".mnb").addEventListener("click", e => { e.stopPropagation(); setMin(k, !MN[k]); });
    WINS[k].querySelector(".xb").addEventListener("click", e => { e.stopPropagation(); setOn(k, false); if (PIN[k]) { PIN[k] = false; chrome.storage.local.set({ winPin: PIN }); applyPin(); } });
  }
  chrome.storage.local.get(["winMin"]).then(x => { const m = x.winMin || {}; for (const k in m) if (m[k] && WINS[k]) setMin(k, true); });
  // 20.12 владелец: 📌 закрепить — окно стоит на месте (не двигается/не тянется) и само открыто на любой вкладке и площадке
  let PIN = {};
  function applyPin() {
    for (const k of ["col", "scr", "bar"]) {
      const v = !!PIN[k]; WINS[k].classList.toggle("pin", v);
      const b = WINS[k].querySelector(".pnb"); b.title = v ? "Открепить" : "Закрепить: окно на этом месте и открыто на всех вкладках и площадках";
      if (v && !isOn(k)) setOn(k, true);
    }
  }
  for (const k of ["col", "scr", "bar"]) WINS[k].querySelector(".pnb").addEventListener("click", e => {
    e.stopPropagation(); PIN[k] = !PIN[k]; if (PIN[k]) savePos(k); chrome.storage.local.set({ winPin: PIN }); applyPin();
  });
  chrome.storage.local.get(["winPin"]).then(x => { PIN = x.winPin || {}; applyPin(); });
  // другие вкладки поменяли место/размер/закрепление — у нас то же сразу
  chrome.storage.onChanged.addListener((ch, area) => {
    if (area !== "local") return;
    if (ch.winPos) { POS = ch.winPos.newValue || {}; applyPos(); place(); }
    if (ch.winPin) { PIN = ch.winPin.newValue || {}; applyPin(); }
    if (ch.winMin) { const m = ch.winMin.newValue || {}; for (const k of ["col", "scr", "bar"]) if (!!m[k] !== !!MN[k]) { MN[k] = !!m[k]; if (k === "col") col.classList.toggle("min", MN[k]); else WINS[k].classList.toggle("mn", MN[k]); const b = WINS[k].querySelector(".mnb"); b.textContent = MN[k] ? "▢" : "—"; } }
    if (ch.bellPos && !docked()) { pos = ch.bellPos.newValue || pos; place(); }
  });
  try { const ro = k => new ResizeObserver(() => { if (WINS[k].classList.contains("on") && WINS[k].style.left) savePos(k); if (k === "bar") place(); }).observe(WINS[k]); ro("scr"); ro("bar"); } catch (e) { }
  const isOn = k => k === "col" ? col.style.display !== "none" : WINS[k].classList.contains("on");
  function setOn(k, v) {
    if (k === "col") { col.style.display = v ? "" : "none"; return; }
    WINS[k].classList.toggle("on", v); if (v && k === "bar") { markSeen(); drawNbar(); }
    if (k === "bar") { if (!v) chrome.storage.local.get(["bellPos"]).then(x => { if (x.bellPos) pos = x.bellPos; place(); }); else place(); }
  }
  function drawNbar() {
    if (!nbar.classList.contains("on")) return;
    const L = nbar.querySelector(".bl"), atEnd = L.scrollHeight - L.scrollTop - L.clientHeight < 40;
    L.innerHTML = items.length ? items.map(x => `<div class="it"><div class="m">${esc((x.t || "").slice(11, 16))} · ${esc(PI[x.p] || x.p)}${x.who ? " · " + esc(x.who) : ""}</div>${x.tk ? `<b>+${esc(x.tk)} tk</b> ` : ""}${esc(x.text)}</div>`).join("") : '<div class="note">Пока пусто</div>';
    if (atEnd) L.scrollTop = L.scrollHeight;
  }
  let menuOpen = false;
  function toggleMenu() {
    menuOpen = !menuOpen; if (open) toggleFeed();
    if (menuOpen) {
      menu.style.left = feed.style.left; menu.style.top = feed.style.top; menu.style.bottom = feed.style.bottom;
      menu.querySelector('[data-a="feed"]').classList.toggle("on", isOn("bar")); menu.querySelector('[data-a="viewers"]').classList.toggle("on", isOn("col")); menu.querySelector('[data-a="screen"]').classList.toggle("on", isOn("scr"));
    }
    menu.style.display = menuOpen ? "block" : "none";
  }
  menu.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if (!a) return; menuOpen = false; menu.style.display = "none"; const k = a.dataset.a;
    if (k === "feed") setOn("bar", !isOn("bar")); else if (k === "viewers") setOn("col", !isOn("col")); else if (k === "screen") setOn("scr", !isOn("scr"));
    else { setOn("scr", true); setOn("col", true); setOn("bar", true); }
    drawCnt();
  });
  const TABS = ["sc", "cb", "bc", "c4", "mv"];
  function tabsHtml() {
    const cnt = {}; rows.forEach(x => { cnt[x.p] = (cnt[x.p] || 0) + 1; });
    const ord = TABS.concat(Object.keys(cnt).filter(k => !TABS.includes(k)));
    return `<div class="tabs"><span class="tab${flt === "all" ? " on" : ""}" data-p="all">Все ${rows.length}</span>` +
      ord.map(k => `<span class="tab${flt === k ? " on" : ""}" data-p="${esc(k)}">${esc(PI[k] || k)} ${cnt[k] || 0}</span>`).join("") + `</div>`;
  }
  function bindTabs(el) { el.querySelectorAll(".tab").forEach(t => { t.onclick = e => { e.stopPropagation(); flt = t.dataset.p; drawCol(); }; }); }

  // --- «Зрители»: сервер сам присылает, кого он видит у неё в комнате (готово к показу) ---
  let rows = [], online = false, lastErr = "", flt = "all";
  function drawCol() {
    if (!online) {
      $(".ttl").textContent = "👥 Зрители";
      body.innerHTML = `<div class="code"><div class="note" style="padding:0 0 8px">Введи код приглашения от менеджера — один раз.</div><input placeholder="например alicia-xxxxxx-xxxxxx"><button>Подключить</button><div class="err">${esc(lastErr)}</div></div>`;
      const inp = body.querySelector("input"), b = body.querySelector("button");
      b.onclick = async () => { b.disabled = true; const x = await send({ op: "hello", code: inp.value }); b.disabled = false; if (x.ok) { lastErr = ""; online = true; tick(true); } else { lastErr = x.err || "не вышло"; drawCol(); } };
      return;
    }
    const L = rows.filter(x => flt === "all" || x.p === flt).sort((a, b) => (b.p === P) - (a.p === P));
    $(".ttl").textContent = `👥 Зрители · ${L.length}`;
    body.innerHTML = tabsHtml() + (L.length ? L.map(x => `<div class="row"><span class="nm" title="${esc(x.who)}">${x.p !== P ? `<span class="pl">${esc(PI[x.p] || x.p)}</span> ` : ""}${esc(x.who)}${x.rc ? ` <span class="rc" title="бот уже позвал сам в ${esc(x.rc)}">🤖✓</span>` : ""}${x.k ? " 🐋" : ""}${x.nw ? '<span class="pnew" title="из наших баз платящих — у тебя раньше не был">new</span>' : ""}</span>${x.b ? `<span class="bl" title="токенов у него сейчас">${esc(x.b)} tk</span>` : ""}${x.o ? `<span class="o" title="сколько он дал другим моделям">другим $${usd(x.o)}</span>` : ""}${x.u ? `<span class="u" title="сколько он дал тебе">тебе $${usd(x.u)}</span>` : ""}</div>`).join("")
      : '<div class="note">Сейчас в комнате нет зрителей с токенами.</div>') + (lastErr ? `<div class="note">${esc(lastErr)}</div>` : "");
    bindTabs(body);
  }
  function toast(t) {
    const d = document.createElement("div"); d.className = "toast"; d.textContent = t; R.appendChild(d);
    setTimeout(() => d.remove(), 9000);
  }

  // --- канал с сервером: раз в 6 с (сервер пускает не чаще 1 раза в 5 с) ---
  const CMD = {                                   // белый список команд «рукам»; всё прочее игнорируется
    toast: c => { toast(c.text); return "показано"; },
    open_feed: () => { if (!open) toggleFeed(); return "открыто"; },
    rescan: () => { NICKS.clear(); scan(); return "ников " + NICKS.size; }
  };
  let RES = [], busy = false;
  async function tick(force) {
    if (!(chrome.runtime && chrome.runtime.id)) { host.remove(); return; }   // расширение перезагрузили — эта копия умерла, уступаем
    host.dataset.alive = Date.now();
    if (busy) return; busy = true;
    try {
      const s = await send({ op: "state" }); online = !!s.ok; $(".dot").classList.toggle("on", online);
      if (!online) { drawCol(); return; }
      if (document.hidden && !force) return;
      scan();
      const r = room();
      const obs = r ? { p: P, room: r, url: location.pathname, nicks: [...NICKS.entries()].sort((a, b) => b[1] - a[1]).slice(0, 300).map(x => x[0]) } : {};
      const res = RES.splice(0, 20);
      const v = await send({ op: "sync", obs, res });
      if (v.err === "nocode") online = false;
      else if (v.show) {
        lastErr = "";
        rows = Array.isArray(v.show.viewers) ? v.show.viewers : [];
        if (Array.isArray(v.show.feed)) { items = v.show.feed; if (nbar.classList.contains("on")) markSeen(); drawCnt(); if (open) drawFeed(); drawNbar(); }
        for (const c of (v.cmds || [])) { const f = CMD[c.op]; let out = "", ok = false; try { if (f) { out = f(c); ok = true; } else out = "нет такой"; } catch (e) { out = String(e); } RES.push({ id: c.id, ok, out }); }
      } else { if (v.err !== "часто") lastErr = v.err || ""; else setTimeout(() => tick(true), ((+v.wait || 5) * 1000) + 400); RES.unshift(...res); }
      drawCol();
    } finally { busy = false; }
  }
  tick(true); setInterval(tick, 6000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(true); });   // открыла вкладку — сразу свежие данные
})();
