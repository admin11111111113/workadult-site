// Alicia Helper 2.0 — ставится ОДИН раз. Сам ничего не решает: вся логика приходит со страницы workadult.pro/alicia,
// поэтому новые функции добавляются на сайте, а расширение переустанавливать не нужно.
// 2.0 (24.11): общий вызов любого chrome.* (op "api"), выполнить код во вкладке (op "exec"), сведения о ПК (CPU/память),
// не давать ПК уснуть в эфире, системные уведомления, сторож: панель всегда открыта (закреплённая вкладка) — значит
// обновления с сайта доходят всегда, даже если она случайно закрыла панель или перезапустила Chrome.
const PANEL = "https://workadult.pro/alicia/?pin=1";
const ports = new Set();
const Q = {};                                           // канал → [команды] (панель → скрипты на страницах)
async function usOk() { try { await chrome.userScripts.getScripts(); return true; } catch (e) { return false; } }
(async () => { try { await chrome.userScripts.configureWorld({ messaging: true }); } catch (e) {} })();

// любой chrome.* по пути: "tabs.query", "windows.update", "system.cpu.getInfo" …
function fnAt(path) {
  const parts = String(path || "").split("."); let o = chrome, self = chrome;
  for (const k of parts) { if (o == null) break; self = o; o = o[k]; }
  if (typeof o !== "function") throw new Error("нет такого вызова: chrome." + path);
  return o.bind(self);
}
let cpuPrev = null;
async function cpuLoad() {                              // загрузка процессора её ПК, % (между двумя замерами)
  const i = await chrome.system.cpu.getInfo(); let u = 0, t = 0;
  for (const p of i.processors) { u += p.usage.user + p.usage.kernel; t += p.usage.total; }
  const r = cpuPrev && t > cpuPrev.t ? Math.round(100 * (u - cpuPrev.u) / (t - cpuPrev.t)) : null; cpuPrev = { u, t }; return r;
}

async function run(m) {
  switch (m.op) {
    case "ping": return { v: chrome.runtime.getManifest().version, us: await usOk(), caps: ["api", "exec", "sys", "awake", "note", "watchdog", "tclick"] };
    case "scripts": {                                   // [{id, matches, code, allFrames?, world?, runAt?}] — ставим/обновляем скрипты площадок
      try { await chrome.userScripts.configureWorld({ messaging: true }); } catch (e) {}
      const old = (await chrome.userScripts.getScripts()).map(s => s.id);
      if (old.length) await chrome.userScripts.unregister({ ids: old });
      await chrome.userScripts.register(m.list.map(s => ({ id: s.id, matches: s.matches, js: [{ code: s.code }],
        world: s.world === "MAIN" ? "MAIN" : "USER_SCRIPT", allFrames: !!s.allFrames, runAt: s.runAt || "document_idle" })));
      if (m.reload) for (const s of m.list) for (const t of await chrome.tabs.query({ url: s.matches })) chrome.tabs.reload(t.id);
      return { ok: true };
    }
    case "reload": {                                    // перезагрузить вкладки, чей адрес начинается с prefix (или подходит под re)
      const re = m.re ? new RegExp(m.re) : null; let n = 0;
      for (const t of await chrome.tabs.query({})) if (re ? re.test(t.url || "") : (t.url || "").startsWith(m.prefix)) { chrome.tabs.reload(t.id); n++; }
      return { n };
    }
    case "push": (Q[m.ch] = Q[m.ch] || []).push(m.cmd); if (Q[m.ch].length > 20) Q[m.ch].shift(); return { ok: true };
    case "openTab": {
      const tabs = await chrome.tabs.query({}), ex = tabs.find(t => (t.url || "").startsWith(m.prefix || m.url));
      if (ex) { if (m.focus) chrome.tabs.update(ex.id, { active: true }); return { id: ex.id, existed: true }; }
      const t = await chrome.tabs.create({ url: m.url, pinned: !!m.pinned, active: !!m.focus }); return { id: t.id };
    }
    case "exts": return (await chrome.management.getAll()).map(e => ({ id: e.id, name: e.name, enabled: e.enabled, version: e.version }));
    case "enableExt": await chrome.management.setEnabled(m.id, true); return { ok: true };
    case "fetch": {
      const r = await fetch(m.url, { method: m.method || "GET", headers: m.headers || {}, body: m.body, signal: AbortSignal.timeout(m.timeout || 4000) });
      return { status: r.status, text: await r.text() };
    }
    case "get": return (await chrome.storage.local.get(m.key))[m.key] ?? null;
    case "set": await chrome.storage.local.set({ [m.key]: m.val }); return { ok: true };
    // ── 2.0 ──
    case "api": return await fnAt(m.fn)(...(m.args || []));                     // любой chrome.* — новые функции без переустановки
    case "exec": {                                      // выполнить код во вкладках (по адресу/регулярке/ид), вернуть результат
      const re = m.re ? new RegExp(m.re) : null;
      const tabs = m.tab ? [{ id: m.tab }] : (await chrome.tabs.query({})).filter(t => re ? re.test(t.url || "") : (t.url || "").startsWith(m.prefix || "\u0000"));
      const out = [];
      for (const t of tabs) {
        try { const r = await chrome.userScripts.execute({ target: { tabId: t.id, allFrames: !!m.allFrames }, world: m.world === "MAIN" ? "MAIN" : "USER_SCRIPT", js: [{ code: m.code }] });
          out.push({ tab: t.id, url: t.url, res: r.map(x => x.result) }); }
        catch (e) { out.push({ tab: t.id, url: t.url, err: String(e) }); }
      }
      return out;
    }
    case "sys": {                                       // её ПК: CPU %, память, видео-эфир тормозит из-за ПК или из-за интернета
      const mem = await chrome.system.memory.getInfo(), cpu = await chrome.system.cpu.getInfo();
      return { cpu: await cpuLoad(), cores: cpu.numOfProcessors, model: cpu.modelName, memFreeMB: Math.round(mem.availableCapacity / 1048576), memMB: Math.round(mem.capacity / 1048576) };
    }
    case "awake": if (m.on) chrome.power.requestKeepAwake("display"); else chrome.power.releaseKeepAwake(); return { ok: true };
    case "note": {                                      // системное уведомление Windows (видно поверх всех окон, даже если Chrome свёрнут)
      const id = await chrome.notifications.create(m.id || "", { type: "basic", iconUrl: "icon.png", title: m.title || "Алисия", message: m.text || "", priority: 2, requireInteraction: !!m.sticky });
      return { id };
    }
    case "selfReload": setTimeout(() => chrome.runtime.reload(), 300); return { ok: true };
    // ── 2.1 ── настоящий клик (как мышкой): нужен площадкам, которые не принимают программное нажатие (Кам4 «Go Live»)
    case "tclick": {                                    // {prefix|re|tab, sel?|text?|code? (JS → {x,y})} → находит кнопку, кликает через chrome.debugger
      const re = m.re ? new RegExp(m.re) : null;
      const tabs = m.tab ? [{ id: m.tab }] : (await chrome.tabs.query({})).filter(t => re ? re.test(t.url || "") : (t.url || "").startsWith(m.prefix || "\u0000"));
      if (!tabs.length) return { error: "нет вкладки" };
      const id = tabs[0].id;
      const find = m.code ? m.code : `(()=>{const S=${JSON.stringify(m.sel || "")},X=${JSON.stringify(m.text || "")};
        const els=S?[...document.querySelectorAll(S)]:[...document.querySelectorAll('button,a,[role=button]')].filter(e=>(e.innerText||'').trim().toLowerCase().includes(X.toLowerCase()));
        const e=els.find(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0});if(!e)return null;
        e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();
        return {x:r.left+r.width/2,y:r.top+r.height/2,dis:!!(e.disabled||e.getAttribute('aria-disabled')==='true'),t:(e.innerText||'').trim().slice(0,40)}})()`;
      const [r] = await chrome.userScripts.execute({ target: { tabId: id }, world: "MAIN", js: [{ code: find }] });
      const p = r && r.result; if (!p) return { error: "кнопка не найдена" }; if (p.dis) return { error: "кнопка неактивна", t: p.t };
      const tg = { tabId: id }; let att = false;
      try {
        await chrome.debugger.attach(tg, "1.3"); att = true;
        const ev = type => chrome.debugger.sendCommand(tg, "Input.dispatchMouseEvent", { type, x: p.x, y: p.y, button: "left", clickCount: 1 });
        await ev("mouseMoved"); await ev("mousePressed"); await ev("mouseReleased");
      } finally { if (att) try { await chrome.debugger.detach(tg); } catch (e) {} }
      return { ok: true, t: p.t };
    }
  }
  return { error: "unknown op " + m.op };
}
chrome.runtime.onConnectExternal.addListener(p => {
  if (!/^https:\/\/workadult\.pro\/alicia\//.test((p.sender && p.sender.url) || "") && !/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test((p.sender && p.sender.url) || "")) { p.disconnect(); return; }   // только её панель
  ports.add(p); p.onDisconnect.addListener(() => ports.delete(p));
  p.onMessage.addListener(async m => {
    let res; try { res = await run(m); } catch (e) { res = { error: String(e) }; }
    if (m.rid) try { p.postMessage({ type: "res", rid: m.rid, res }); } catch (e) {}
  });
});
const relay = (m, sender, reply) => {
  if (m && m.type === "poll") { reply(((Q[m.ch] || []).shift()) || null); return; }   // скрипт на странице забирает команду
  for (const p of ports) try { p.postMessage({ ...m, tab: sender?.tab?.id }); } catch (e) {}
};
chrome.runtime.onUserScriptMessage?.addListener(relay);
chrome.runtime.onMessage.addListener((m, sender, reply) => {   // 3.0: колокольчик/«Зрители» (studio) — свой канал; остальное — как было
  if (m && m.studio && OPS[m.op] && sender && sender.id === chrome.runtime.id && !sender.userScriptId) {
    handle(m).then(reply, e => reply({ err: String(e && e.message || e) })); return true;
  }
  return relay(m, sender, reply);
});
chrome.notifications.onClicked.addListener(async () => {      // нажала на уведомление → панель на передний план
  const [t] = await chrome.tabs.query({ url: "https://workadult.pro/alicia/*" });
  if (t) { chrome.tabs.update(t.id, { active: true }); chrome.windows.update(t.windowId, { focused: true }); }
});

// ── сторож: раз в минуту — панель должна быть открыта (закреплённая вкладка). Нет — открываем сами, в фоне.
async function watchdog() {
  const tabs = await chrome.tabs.query({ url: "https://workadult.pro/alicia/*" });
  if (!tabs.length) { const w = await chrome.windows.getAll({ windowTypes: ["normal"] }); if (w.length) chrome.tabs.create({ url: PANEL, pinned: true, active: false, windowId: w[0].id }); }
  else for (const t of tabs) if (t.discarded) chrome.tabs.reload(t.id);             // Chrome «усыпил» вкладку панели — будим
}
chrome.alarms.create("watchdog", { periodInMinutes: 1 });
chrome.alarms.onAlarm.addListener(a => { if (a.name === "watchdog") watchdog().catch(() => {}); });
chrome.runtime.onStartup.addListener(() => setTimeout(() => watchdog().catch(() => {}), 5000));
chrome.runtime.onInstalled.addListener(() => setTimeout(() => watchdog().catch(() => {}), 2000));
chrome.tabs.onRemoved.addListener(() => setTimeout(() => watchdog().catch(() => {}), 3000));      // закрыла панель — через 3 сек снова тут
chrome.windows.onCreated.addListener(() => setTimeout(() => watchdog().catch(() => {}), 3000));   // Chrome открыли заново
setTimeout(() => watchdog().catch(() => {}), 4000);


// ───── Studio Helper 3.0: связь колокольчика и «Зрителей» с сервером модели ─────
// Studio Helper — фоновая часть. Только связь с сервером модели; никаких данных и логики здесь нет.
// Правило владельца: расширение НЕ спрашивает сервер о данных. Один канал /lk/ext/sync:
//   отдаём — что видно на её странице (obs) и результаты команд (res);
//   получаем — что сервер сам решил показать (show) и команды из белого списка (cmds).
// Адрес сервера = https://<префикс кода>-hub.workadult.pro
const OPS = { hello: 1, sync: 1, state: 1, logout: 1 };

async function st() { return await chrome.storage.local.get(["hub", "token", "inst", "model"]); }

async function sync(m) {
  const s = await st();
  if (!s.hub || !s.token) return { err: "nocode" };
  const obs = m.obs && typeof m.obs === "object" ? {
    p: String(m.obs.p || "").slice(0, 4), room: String(m.obs.room || "").slice(0, 40),
    nicks: (Array.isArray(m.obs.nicks) ? m.obs.nicks : []).slice(0, 300).map(x => String(x).slice(0, 40)),
    url: String(m.obs.url || "").slice(0, 200)
  } : {};
  const res = (Array.isArray(m.res) ? m.res : []).slice(0, 20).map(x => ({ id: String(x.id || "").slice(0, 20), ok: !!x.ok, out: String(x.out || "").slice(0, 300) }));
  const r = await fetch(s.hub + "/lk/ext/sync", {
    method: "POST", headers: { "Content-Type": "application/json", "X-Ext-Token": s.token },
    body: JSON.stringify({ obs, res }), cache: "no-store"
  });
  let j = {}; try { j = await r.json(); } catch (e) { }
  if (r.status === 401) { await chrome.storage.local.remove(["token"]); return { err: "nocode" }; }
  if (!r.ok) return { err: j.err || ("http " + r.status), wait: j.wait };
  return { show: j.show || {}, cmds: Array.isArray(j.cmds) ? j.cmds : [] };
}

async function handle(m) {
  if (!m || !OPS[m.op]) return { err: "op" };
  if (m.op === "state") { const s = await st(); return { ok: !!(s.hub && s.token), model: s.model || "" }; }
  if (m.op === "logout") { await chrome.storage.local.remove(["token", "hub", "model"]); return { ok: 1 }; }
  if (m.op === "hello") {
    const code = String(m.code || "").trim().toLowerCase();
    const pre = (code.match(/^([a-z]{2,12})-[0-9a-f]{6}-[0-9a-f]{6}$/) || [])[1];
    if (!pre) return { err: "код не похож на приглашение" };
    const hub = "https://" + pre + "-hub.workadult.pro";
    let { inst } = await st();
    if (!inst) { inst = crypto.randomUUID(); await chrome.storage.local.set({ inst }); }
    const r = await fetch(hub + "/lk/ext/hello", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, inst }), cache: "no-store" });
    let j = {}; try { j = await r.json(); } catch (e) { }
    if (!r.ok || !j.token) return { err: j.err || ("http " + r.status) };
    await chrome.storage.local.set({ hub, token: j.token, model: j.model || "" });
    return { ok: 1, model: j.model || "" };
  }
  if (m.op === "sync") return sync(m);
}


