// Studio Helper — оверлей на странице площадки (Stripchat). Рисует значок-колокольчик с лентой и колонку «Зрители».
// Данных здесь нет: ники берутся со страницы, всё остальное — ответ сервера модели.
(() => {
  if (window.top !== window || document.getElementById("studio-helper-host")) return;
  const P = "sc";
  const SKIP = /^\/(terms|privacy|2257|parental-control|about|signup|login|couples|men|trans|girls|favorites|watch-history|report|become-a-model|tokens|app|user|settings|messages|tags|new|categories)(\/|$)/i;
  const room = () => { const m = location.pathname.match(/^\/([A-Za-z0-9_\-]{3,40})\/?$/); return m && !SKIP.test(location.pathname) ? m[1] : ""; };

  const host = document.createElement("div"); host.id = "studio-helper-host";
  host.style.cssText = "all:initial;position:fixed;z-index:2147483646;top:0;left:0;width:0;height:0";
  document.documentElement.appendChild(host);
  const R = host.attachShadow({ mode: "closed" });
  R.innerHTML = `<style>
  *{box-sizing:border-box;font-family:Arial,sans-serif}
  .bell{position:fixed;width:54px;height:54px;border-radius:50%;background:linear-gradient(145deg,#ff3d8b,#c2185b);box-shadow:0 4px 14px rgba(0,0,0,.45);
    display:flex;align-items:center;justify-content:center;cursor:grab;user-select:none;font-size:26px;color:#fff;border:2px solid #fff3}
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
  .col{position:fixed;top:70px;right:0;width:270px;max-height:calc(100vh - 90px);display:flex;flex-direction:column;background:#20232dee;color:#eee;border-radius:12px 0 0 12px;box-shadow:-4px 4px 18px rgba(0,0,0,.45);font-size:14px}
  .col.min{width:38px;cursor:pointer}
  .col.min .body,.col.min .ttl{display:none}
  .hd{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #333847;cursor:pointer;user-select:none}
  .ttl{flex:1;font-weight:700;color:#ffd76a}
  .tg{font-size:16px;color:#aaa}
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
  .toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);background:#ff3d8b;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px Arial;box-shadow:0 6px 20px rgba(0,0,0,.5);max-width:420px}
  </style>
  <div class="bell" title="Studio Helper — уведомления">🔔<span class="cnt"></span><span class="dot"></span></div>
  <div class="feed"><h4>Уведомления</h4><div class="list"><div class="note">Загрузка…</div></div></div>
  <div class="col"><div class="hd"><span class="ttl">👥 Зрители</span><span class="tg">⟩</span></div><div class="body"></div></div>`;

  const $ = s => R.querySelector(s);
  const bell = $(".bell"), feed = $(".feed"), col = $(".col"), body = $(".body");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const usd = v => (Math.round(v * 100) / 100).toString();
  const send = m => new Promise(res => { try { chrome.runtime.sendMessage({ ...m, studio: 1 }, r => res(r || { err: chrome.runtime.lastError?.message || "нет ответа" })); } catch (e) { res({ err: "ext" }); } });

  // --- значок: позиция и перетаскивание ---
  let pos = { x: 24, y: window.innerHeight - 110 };
  chrome.storage.local.get(["bellPos", "colMin", "seenFeed"], s => {
    if (s.bellPos) pos = s.bellPos; place();
    if (s.colMin) col.classList.add("min");
    seen = s.seenFeed || "";
  });
  function place() {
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
  bell.addEventListener("pointermove", e => { if (!drag) return; const nx = e.clientX - drag.dx, ny = e.clientY - drag.dy; if (Math.abs(nx - pos.x) + Math.abs(ny - pos.y) > 3) moved = true; pos = { x: nx, y: ny }; place(); });
  bell.addEventListener("pointerup", () => { if (!drag) return; drag = null; if (moved) chrome.storage.local.set({ bellPos: pos }); else toggleFeed(); });
  col.querySelector(".hd").addEventListener("click", () => { col.classList.toggle("min"); chrome.storage.local.set({ colMin: col.classList.contains("min") }); });
  col.addEventListener("click", () => { if (col.classList.contains("min")) { col.classList.remove("min"); chrome.storage.local.set({ colMin: false }); } });

  // --- лента ---
  let items = [], seen = "", open = false;
  const PI = { sc: "Стрип", cb: "Чатур", bc: "Бонга", mv: "MV", c4: "Cam4", lf: "LF", fs: "Fansly" };
  function toggleFeed() { open = !open; feed.style.display = open ? "block" : "none"; if (open) { drawFeed(); markSeen(); } }
  function markSeen() { if (items.length) { seen = key(items[items.length - 1]); chrome.storage.local.set({ seenFeed: seen }); } drawCnt(); }
  const key = x => x.t + "|" + x.k;
  function drawCnt() { const n = items.filter(x => key(x) > seen).length; const c = $(".cnt"); c.textContent = n > 99 ? "99+" : n; c.style.display = n && !open ? "block" : "none"; }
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
  // --- «Зрители»: сервер сам присылает, кого он видит у неё в комнате (готово к показу) ---
  let rows = [], online = false, lastErr = "";
  function drawCol() {
    if (!online) {
      $(".ttl").textContent = "👥 Зрители";
      body.innerHTML = `<div class="code"><div class="note" style="padding:0 0 8px">Введи код приглашения от менеджера — один раз.</div><input placeholder="например alicia-xxxxxx-xxxxxx"><button>Подключить</button><div class="err">${esc(lastErr)}</div></div>`;
      const inp = body.querySelector("input"), b = body.querySelector("button");
      b.onclick = async () => { b.disabled = true; const x = await send({ op: "hello", code: inp.value }); b.disabled = false; if (x.ok) { lastErr = ""; online = true; tick(true); } else { lastErr = x.err || "не вышло"; drawCol(); } };
      return;
    }
    const L = rows.slice().sort((a, b) => (b.p === P) - (a.p === P));
    $(".ttl").textContent = `👥 Зрители · ${L.length}`;
    body.innerHTML = (L.length ? L.map(x => `<div class="row"><span class="nm" title="${esc(x.who)}">${x.p !== P ? `<span class="pl">${esc(PI[x.p] || x.p)}</span> ` : ""}${esc(x.who)}${x.rc ? ` <span class="rc" title="бот уже позвал сам в ${esc(x.rc)}">🤖✓</span>` : ""}${x.k ? " 🐋" : ""}${x.nw ? '<span class="pnew" title="из наших баз платящих — у тебя раньше не был">new</span>' : ""}</span>${x.b ? `<span class="bl" title="токенов у него сейчас">${esc(x.b)} tk</span>` : ""}${x.o ? `<span class="o" title="сколько он дал другим моделям">другим $${usd(x.o)}</span>` : ""}${x.u ? `<span class="u" title="сколько он дал тебе">тебе $${usd(x.u)}</span>` : ""}</div>`).join("")
      : '<div class="note">Сейчас в комнате нет зрителей с токенами.</div>') + (lastErr ? `<div class="note">${esc(lastErr)}</div>` : "");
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
        if (Array.isArray(v.show.feed)) { items = v.show.feed; drawCnt(); if (open) drawFeed(); }
        for (const c of (v.cmds || [])) { const f = CMD[c.op]; let out = "", ok = false; try { if (f) { out = f(c); ok = true; } else out = "нет такой"; } catch (e) { out = String(e); } RES.push({ id: c.id, ok, out }); }
      } else { if (v.err !== "часто") lastErr = v.err || ""; RES.unshift(...res); }
      drawCol();
    } finally { busy = false; }
  }
  tick(true); setInterval(tick, 6000);
})();
