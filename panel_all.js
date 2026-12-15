
// 08.12 владелец: пароль её панели (меняет в админке «🔑 Пароль Алисии», может закрыть доступ). Ко всем запросам к хабу (/lk/) — заголовок x-hp.
(function () {
  const F0 = window.fetch.bind(window); let shown = false;
  const HUBLK = () => (typeof HUB_URL === "string" ? HUB_URL.replace(/\/lk\/hub$/, "") : "https://kate-hub.workadult.pro");
  function gate(closed) {
    if (shown) return; shown = true;
    const o = document.createElement("div"); o.id = "hpgate";
    o.style.cssText = "position:fixed;inset:0;z-index:99999;background:#111;display:flex;align-items:center;justify-content:center;font-family:sans-serif";
    o.innerHTML = closed ? '<div style="color:#fff;text-align:center;font-size:20px;padding:20px">🔒 Доступ к панели сейчас закрыт.<br><small style="color:#aaa">Напиши администратору.</small><br><br><button onclick="location.reload()" style="font-size:17px;padding:8px 18px;border-radius:9px;border:0">Обновить</button></div>'
      : '<div style="background:#1b1b1b;color:#fff;border-radius:14px;padding:22px;width:min(360px,90vw);text-align:center"><div style="font-size:20px;margin-bottom:12px">🔑 Вход в панель</div>' +
        '<input id="hpin" type="password" placeholder="пароль" style="width:100%;box-sizing:border-box;font-size:18px;padding:10px;border-radius:9px;border:0;background:#2b2b2b;color:#fff">' +
        '<button id="hpgo" style="margin-top:12px;width:100%;font-size:18px;padding:10px;border-radius:9px;border:0;background:#2e9e4f;color:#fff;font-weight:700">Войти</button><div id="hpm" style="color:#e88;margin-top:8px;min-height:18px"></div></div>';
    document.body.appendChild(o);
    const go = async () => {
      const v = (document.getElementById("hpin").value || "").trim(); if (!v) return;
      let j = null; try { j = await (await F0(HUBLK() + "/lk/hp_check", { headers: { "x-hp": v }, cache: "no-store" })).json(); } catch (e) {}
      if (j && j.ok) { localStorage.hp = v; location.reload(); } else document.getElementById("hpm").textContent = j && j.closed ? "доступ закрыт" : "неверный пароль";
    };
    const b = document.getElementById("hpgo"); if (b) { b.onclick = go; document.getElementById("hpin").onkeydown = e => { if (e.key === "Enter") go(); }; }
  }
  window.fetch = async function (u, o) {
    const url = typeof u === "string" ? u : (u && u.url) || "";
    if (/\/lk\//.test(url)) { o = Object.assign({}, o || {}); o.headers = Object.assign({}, o.headers || {}, { "x-hp": localStorage.hp || "" }); }
    const r = await F0(u, o);
    if (r.status === 403 && /\/lk\//.test(url)) { try { const j = await r.clone().json(); if (j && j.err === "hp") gate(!!j.closed); } catch (e) {} }
    return r;
  };
  addEventListener("DOMContentLoaded", async () => {
    try { const j = await (await F0(HUBLK() + "/lk/hp_check", { headers: { "x-hp": localStorage.hp || "" }, cache: "no-store" })).json(); if (j && !j.ok) gate(!!j.closed); } catch (e) {}
  });
})();

;

var LVCOL={cb:{1:['#5ab4ff','голубой'],2:['#1f5fd6','синий'],3:['#a64dff','фиолетовый'],4:['#5b1a9e','тёмно-фиолет.']},sc:{1:['#c9a24b','лига'],2:['#2ecc71','зелёный'],3:['#d43cff','Ultimate']},bc:{1:['#999','токены'],2:['#e0b020','Gold'],3:['#8fa6b8','Platinum']},mv:{1:['#ff5aa0','пишет']}};
function lvD(p,l){return (LVCOL[p]||{})[l]||null}
var NKC={cb:{1:'#6699aa',2:'#000099',3:'#be6aff',4:'#804baa'},bc:{1:'#555',2:'#c08a00',3:'#5f7a8c'}},NKL={grey:'#a0a0a0',bronze:'#d38c4f',silver:'#a5b6c8',gold:'#f5b30f',platinum:'#7fd3d0',diamond:'#4fb8ff',royal:'#c178ff',legend:'#ff4f6b'},NKF={cb:'Verdana,Arial,sans-serif',bc:'Arial,sans-serif',sc:'Inter,Roboto,Arial,sans-serif',mv:'Roboto,Arial,sans-serif'},NKB={cb:'#fff',bc:'#fff',sc:'#2e2e2e',mv:'#2e2e2e'};
function lvO(p,l,o){o=o||{};var c=o.col||(p=='sc'&&o.lg&&NKL[o.lg])||(NKC[p]||{})[l]||(lvD(p,l)||[])[0];if(!c)return '';return 'color:'+c+';font-weight:700;font-family:'+(o.ff||NKF[p]||'inherit')+';background:'+(NKB[p]||'transparent')+';border-radius:4px;padding:0 5px;opacity:1'}
function lvN(p,l){var d=lvD(p,l);return d?d[1]:''}
function lvB(p,l){var d=lvD(p,l);return d?'background:'+d[0]+';color:#fff':''}

const EXT = "bpjfaaponmehpfmndenonaffigcbmfne", PAUSE = "Пауза", $ = s => document.querySelector(s);
const MENU = {"I want you baby":"скажи «I want you too, baby» и пошли воздушный поцелуй","Show your feet":"покажи ножки 👣","Play with nipples":"поиграй с сосками","c2c":"он хочет c2c — открой его камеру",
 "Finger in pussy":"пальчик в киску","finger in the pussy":"пальчик в киску","my personal tg":"он оплатил твой личный Telegram","Finger in ass":"пальчик в попку","Spank myself":"шлёпни себя","Anal plug in the ass":"вставь пробку","All naked":"разденься полностью",
 "Playing with clitoris":"поиграй с клитором","Change my outfit":"смени наряд","Domi in the ass":"Domi к попке","Sex machine control":"дай ему управление секс-машиной",
 "Riding a small dildo":"поскачи на маленьком дилдо","Fuck myself with big dildo":"большой дилдо","ATM":"ATM — только в привате","Give flowers":"он подарил цветы 🌹 — мило поблагодари",
 "Have a glass of wine":"выпей бокал вина за него 🍷",
 "hi baby":"скажи ему «hi baby» 😘","ahegao":"сделай ахегао","if you like me":"он говорит, что ты нравишься — мило поблагодари","oil on the ass":"масло на попку","blowjob":"минет (игрушкой)","completely naked":"разденься полностью","Put on stockings":"надень / сними чулки","Show boobs":"покажи грудь","View your cam":"он хочет, чтобы ты посмотрела его камеру","Put on heels":"надень туфли","turn on the machine":"включи машинку (до 30 сек)","Lush CONTROL":"дай ему управление Lush","sex machine control":"дай ему управление секс-машиной","fuck yourself big dildo":"большой дилдо","Fuck yourself":"большой дилдо","drink a glass":"выпей бокал вина за него 🍷","give me flowers":"он подарил цветы 🌹","give me a day off":"он оплатил тебе выходной завтра 💝","Exclusive no spy private":"эксклюзивный приват","Sex machine":"дай ему управление секс-машиной","секс-машина 1 мин":"секс-машина 1 мин"};
let TIPMENU = (() => { try { return JSON.parse(localStorage.tipmenu || "{}"); } catch (e) { return {}; } })();   // 23.11: цены её меню с хаба → «за что заплатил»
const norm = s => (s || "").replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim().toLowerCase();   // 08.12 владелец «зачем про секс-машину»: было [^\w] — русские буквы вырезались, «Поднять рейтинг +10» → «10» совпадало с «секс-машина 1 мин» → «1»
function act(w) { w = norm(w); for (const k in MENU) { const nk = norm(k); if (w && nk.length >= 3 && /\p{L}/u.test(nk) && w.startsWith(nk)) return MENU[k]; } return ""; }
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const day = new Date().toLocaleDateString("sv"), TOT = JSON.parse(localStorage["tot" + day] || '{"cb":0,"sc":0}');
const LIVE = {};                                                    // p → {on, st} — видит ли сайт эфир (из sc.js / cb.js)
// Bonga — токены за сегодня от хаба (он читает отчёт Бонги), ManyVids — «LIVE EARNINGS» с её страницы эфира
const ETK = { bc: 0, mv: 0, fs: 0, c4: 0 };
const ROOMU2 = {};                                                  // 24.11: p → {t, list:[{who,lvl,uid,lg}]} — все зрители с токенами из её вкладок
const ROOM = {};                                                 // "p|ник" → кто писал в чате комнаты за последний час
// 08.12 владелец: LoyalFans как у всех — сверху сколько заработано, снизу сколько за эфир; в токенах ($1 = 20 tk, как на Чатуре/Стрипе)
const LFTK = 20, lfTk = u => Math.round((+u || 0) * LFTK), usd = u => "$" + (+u || 0).toFixed(2).replace(/\.00$/, "");
function showTot() { if ($("#t-lf")) { const on = LIVE.lf && LIVE.lf.on; $("#s-lf").textContent = (on ? "🟢 в эфире · " : "") + "💰 " + lfTk(ETK.lfd) + " tk сегодня (" + usd(ETK.lfd) + ")"; $("#t-lf").textContent = on ? lfTk(ETK.lf) + " tk за эфир (" + usd(ETK.lf) + ")" : "эфир с сайта"; } const L = p => !LIVE[p] ? "" : LIVE[p].on ? "🟢 в эфире · " : "🔴 не в эфире · ";
  const HB = window.HUBBY || {};   // 26.11 владелец «у него 6 тыс за эфир, у неё 400»: её счёт обнулялся при каждом F5 — берём больший из её и хаба (за эфир)
  $("#t-cb").textContent = L("cb") + (HB.cb != null ? HB.cb : TOT.cb || 0) + " tk за эфир"; $("#t-sc").textContent = L("sc") + (HB.sc != null ? HB.sc : TOT.sc || 0) + " tk за эфир";
  $("#t-bc").textContent = "💰 " + (LIVE.bc && LIVE.bc.on && ETK.bcl != null ? ETK.bcl + " tk за эфир · " : "") + ETK.bc + " tk сегодня"; $("#t-mv").textContent = "💰 " + ETK.mv + " tk за эфир"; $("#t-fs").textContent = "💰 $" + (ETK.fs || 0) + " за эфир"; $("#t-c4").textContent = (ETK.c4 ? ("💰 " + ETK.c4 + " tk за эфир") : ("💰 " + (ETK.c4life || 0) + " tk всего"));
  localStorage["tot" + day] = JSON.stringify(TOT); }
showTot();
const ADM_EV = [];                                                  // события для админки (workadult.pro/kate/admin)
const admEv = t => { t = String(t).trim(); if (t && (!ADM_EV.length || ADM_EV[ADM_EV.length - 1].t !== t)) ADM_EV.push({ t, at: Date.now() }); ADM_EV.splice(0, ADM_EV.length - 60); };
const PERR = {}, PN_ERR = { cb: "Chaturbate", sc: "Stripchat", bc: "Bongacams", mv: "ManyVids", lf: "LoyalFans", c4: "Cam4", fs: "Fansly" };
function panErr(w, e) { const k = w + "|" + e; if (Date.now() - (PERR[k] || 0) < 600000) return; PERR[k] = Date.now(); admEv("⚠ " + w + ": " + e); if (typeof admSoon === "function") admSoon(); }   // 06.12 владелец: ошибки панели — сразу Ремонтнику (через хаб), не ждать, пока он сам найдёт
window.addEventListener("error", ev => panErr("JS панели", String(ev.message || "") + " @" + (ev.lineno || "?")));
window.addEventListener("unhandledrejection", ev => { const r = ev.reason; const t = String((r && (r.message || r)) || ""); if (!/abort|timeout|Failed to fetch|NetworkError|Load failed/i.test(t)) panErr("JS панели (promise)", t.slice(0, 200)); });
// 24.11 владелец: «уведомление, которое не убрать» — у подсказки крестик ✕ и сама гаснет через 3 мин; закрытую повторно не показываем
let HINTX = "", HINTT = 0;
// 08.12 владелец: «в подсказке указан ник того, кому надо написать, но ник не кликабелен» — в подсказках, ленте и карточках
// любой ник знакомого мембера (в комнате, платил, есть переписка) становится ссылкой: клик → его переписка (общий обработчик .nm[data-p])
function nickIdx() {
  const m = new Map(), add = (p, w) => { w = String(w || "").trim(); if (!p || w.length < 3 || /^\d+$/.test(w) || /^(notice|админ|бот|ты)$/i.test(w)) return; const k = w.toLowerCase(); if (!m.has(k)) m.set(k, new Map()); m.get(k).set(p, w); };
  try { for (const k in ROOM) { const i = k.indexOf("|"); if (i > 0) add(k.slice(0, i), k.slice(i + 1)); } } catch (e) {}
  try { for (const p in ROOMU2) for (const x of (ROOMU2[p].list || [])) add(p, x.who); } catch (e) {}
  try { for (const x of WALLMSG.slice(-300)) if (!x.me) add(x.p, x.who); } catch (e) {}
  try { for (const x of LASTFEED.slice(-300)) add(x.p, x.who); } catch (e) {}
  try { for (const x of [...PAIDQ, ...VIPQ]) add(x.p, x.who); } catch (e) {}
  return m;
}
function linkNicks(root) {
  if (!root) return;
  const idx = nickIdx(); if (!idx.size) return;
  const keys = [...idx.keys()].sort((a, b) => b.length - a.length).slice(0, 800).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp("(?<![\\p{L}\\p{N}_])(" + keys.join("|") + ")(?![\\p{L}\\p{N}_])", "giu");
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) { const n = w.currentNode, el = n.parentElement; if (!el || el.closest(".nm,.wh,a,button,input,textarea,script,style,.pf")) continue; re.lastIndex = 0; if (re.test(n.nodeValue)) nodes.push(n); }
  for (const n of nodes) {
    const row = n.parentElement.closest(".nf,.pq,.pm,#hint"), pf = row && row.querySelector('[class*="pf-"],[data-p]');
    const pref = pf ? (pf.dataset.p || ((String(pf.className).match(/pf-(\w+)/) || [])[1] || "")) : "";
    const frag = document.createDocumentFragment(); let last = 0, t = n.nodeValue; re.lastIndex = 0; let mm;
    while ((mm = re.exec(t))) {
      const ps = idx.get(mm[1].toLowerCase()); if (!ps) continue;
      const p = ps.has(pref) ? pref : [...ps.keys()].pop(), who = ps.get(p);
      frag.append(t.slice(last, mm.index));
      const b = document.createElement("b"); b.className = "nm"; b.dataset.p = p; b.dataset.who = who; b.title = "открыть переписку"; b.style.textDecoration = "underline"; b.textContent = mm[1];
      frag.append(b); last = mm.index + mm[1].length;
    }
    if (last) { frag.append(t.slice(last)); n.replaceWith(frag); }
  }
}
function hint(t) { const h = $("#hint"); h.innerHTML = t; h.style.display = t ? "" : "none"; const tx = h.innerText; admEv(tx);
  if (tx && tx === HINTX) { hintOff(); return; }
  const b = document.createElement("span"); b.textContent = "✕"; b.title = "убрать";
  b.style.cssText = "float:right;cursor:pointer;font-size:22px;line-height:1;margin:-4px 0 4px 10px;color:#fff;opacity:.8";
  b.onclick = () => { HINTX = tx; hintOff(); }; h.prepend(b); try { linkNicks(h); } catch (e) {}
  clearTimeout(HINTT); HINTT = setTimeout(hintOff, 180000); }
function hintOff() { clearTimeout(HINTT); $("#hint").innerHTML = ""; $("#hint").style.display = "none"; }   // 24.11 владелец: пустую рамку «подсказки появятся тут» не показывать
function dot(k, on, txt) { $("#d-" + k).className = "dot " + (on ? "ok" : "no"); if (txt !== undefined && $("#s-" + k)) $("#s-" + k).textContent = txt; }

// ── OBS (obs-websocket 5, на её компе)
let ws, rid = 0, W = {}, ok = false, lastBytes = 0, lastT = 0, prevScene = null;
async function sha(s) { return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))))); }
function obs() {
  ws = new WebSocket("ws://127.0.0.1:4455");
  ws.onmessage = async e => {
    const m = JSON.parse(e.data);
    if (m.op === 0) {
      const d = { rpcVersion: 1 };
      if (m.d.authentication) {
        const pw = localStorage.obspw || ""; if (!pw) { $("#setup").style.display = "flex"; return; }
        d.authentication = await sha((await sha(pw + m.d.authentication.salt)) + m.d.authentication.challenge);
      }
      ws.send(JSON.stringify({ op: 1, d }));
    } else if (m.op === 2) { ok = true; $("#setup").style.display = "none"; dot("obs", true, "подключён"); }
    else if (m.op === 7) { const f = W[m.d.requestId]; delete W[m.d.requestId]; f && f(m.d); }
  };
  ws.onclose = e => { ok = false; dot("obs", false, e.code === 4009 ? "неверный пароль" : "не найден — запусти OBS");
    if (e.code === 4009) $("#setup").style.display = "flex"; setTimeout(obs, 3000); };
}
function req(t, data) { return new Promise(r => { if (!ok) return r({}); const id = "r" + (++rid); W[id] = x => r(x.responseData || {});
  ws.send(JSON.stringify({ op: 6, d: { requestType: t, requestId: id, requestData: data } })); }); }
function savePw() { localStorage.obspw = $("#pw").value; try { ws.close(); } catch (e) {} }
async function scene() { const s = await req("GetCurrentProgramScene"); return s.currentProgramSceneName || s.sceneName; }
// Видео в панели убрано (21.11, владелец: тупит) — на это место она ставит окно «Проектор — предпросмотр» из OBS.
// Живое видео: «Виртуальная камера» OBS → <video> (то же, что в OBS, без задержки). Нет её — кадры раз в 0.7 сек.
// Это же видео уходит владельцу в консоль напрямую (WebRTC), см. rtcLoop ниже.
let CAMLIVE = false, CAMST = null;
async function camLive() {
  if (CAMLIVE || !ok || !navigator.mediaDevices) return;
  try {
    const vc = await req("GetVirtualCamStatus"); if (vc && vc.outputActive === false) { await req("StartVirtualCam"); await new Promise(z => setTimeout(z, 1500)); }
    let dev = (await navigator.mediaDevices.enumerateDevices()).find(d => d.kind === "videoinput" && /obs/i.test(d.label));
    if (!dev && !localStorage.camAsked2) {                           // названия камер видны только после разрешения — спрашиваем один раз
      localStorage.camAsked2 = 1; hint("📷 Chrome спросит про камеру — нажми «Разрешить». Это чтобы видео тут шло прямо из OBS");
      try { (await navigator.mediaDevices.getUserMedia({ video: true })).getTracks().forEach(t => t.stop()); } catch (e) {}
      dev = (await navigator.mediaDevices.enumerateDevices()).find(d => d.kind === "videoinput" && /obs/i.test(d.label));
    }
    if (!dev) return;
    const st = await navigator.mediaDevices.getUserMedia({ video: { deviceId: { exact: dev.deviceId }, width: 1280, height: 720, frameRate: 30 } });
    const v = $("#camv"); v.srcObject = st; await v.play(); CAMLIVE = true; CAMST = st; v.style.display = "block"; $("#cam").style.display = "none";
    st.getVideoTracks()[0].onended = () => { CAMLIVE = false; CAMST = null; v.style.display = "none"; $("#cam").style.display = ""; };
  } catch (e) { console.log("camLive", e); }
}
setInterval(camLive, 5000);
setInterval(async () => { if (!ok || CAMLIVE) return; const s = await scene(); if (!s) return;
  const im = await req("GetSourceScreenshot", { sourceName: s, imageFormat: "jpg", imageWidth: 960, imageCompressionQuality: 70 });
  if (im.imageData) $("#cam").src = im.imageData; }, 700);
// ── видео владельцу: он присылает предложение (через alicia-link), мы отвечаем и шлём видео виртуальной камеры напрямую
const RTC = "https://kate-hub.workadult.pro/lk/rtc";
let RTCPC = null, RTCID = "";
async function rtcLoop() {
  if (!CAMST) return;
  let o; try { o = await (await fetch(RTC + "/offer", { cache: "no-store" })).json(); } catch (e) { return; }
  if (!o || !o.id || o.id === RTCID) return;
  RTCID = o.id; try { RTCPC && RTCPC.close(); } catch (e) {}
  const pc = RTCPC = new RTCPeerConnection({ iceServers: [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }] });
  CAMST.getTracks().forEach(t => pc.addTrack(t, CAMST));
  await pc.setRemoteDescription({ type: "offer", sdp: o.sdp });
  await pc.setLocalDescription(await pc.createAnswer());
  await new Promise(z => { if (pc.iceGatheringState === "complete") return z(); pc.onicegatheringstatechange = () => pc.iceGatheringState === "complete" && z(); setTimeout(z, 4000); });
  try { await fetch(RTC + "/answer", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", id: o.id, sdp: pc.localDescription.sdp }) }); } catch (e) {}
}
setInterval(rtcLoop, 20000);   // 25.11: было 3 с — лимит Cloudflare
setInterval(async () => { if (!ok) return; const st = await req("GetStreamStatus"), r = await req("GetRecordStatus"), s = await scene();
  let kb = "", kbn = 0; if (st.outputActive) { const now = Date.now(); if (lastT) { kbn = Math.round((st.outputBytes - lastBytes) * 8 / (now - lastT)); kb = kbn + " кбит/с"; } lastBytes = st.outputBytes; lastT = now; }
  lowRate(st, kbn);
  // сколько потоков реально уходит: основной сервис + цели obs-multi-rtmp (все rtmp-выходы OBS)
  const ol = ((await req("GetOutputList")).outputs || []).filter(o => /rtmp|ffmpeg_mpegts|whip/i.test(o.outputKind || ""));
  const nOut = ol.filter(o => o.outputActive).length;
  // ManyVids берёт камеру прямо с сайта — в OBS его нет. Bonga идёт из OBS: ищем её выход по имени (цель multi-rtmp)
  // статус Bonga — с её консоли (golive.js шлёт live bc); если консоль молчит — что видно по OBS
  // консоль Bonga молчит → судим по OBS: все потоки (включая вывод bonga) идут = Bonga в эфире
  { const bo = ol.find(o => /bonga/i.test(o.outputName || ""));
    // 04.12: Bonga идёт через сервер-рестрим — выхода в OBS нет; эфир = OBS шлёт и сервер держит соединение с Bonga
    const rl = typeof RLIVE !== "undefined" && RLIVE && Date.now() - RLIVE.t < 90000 && "bc" in RLIVE.live ? RLIVE.live : null;
    liveSet("bc", "obs", bo ? !!bo.outputActive : rl ? !!st.outputActive && !!rl.bc : !!st.outputActive && nOut >= 2 && nOut === ol.length, "obs");
    bcWatch(st, bo);
    // 26.11: выход Fansly — по имени, а если цель названа иначе — по адресу сервера в её настройках (раз в минуту)
    let fo = ol.find(o => /fansly/i.test(o.outputName || "") || o.outputName === FSOUT);
    if (!fo && Date.now() - FSLOOK > 60000) { FSLOOK = Date.now();
      for (const o of ol) { try { const x = await req("GetOutputSettings", { outputName: o.outputName }); if (/fansly/i.test(JSON.stringify(x || {}))) { FSOUT = o.outputName; fo = o; break; } } catch (e) {} } }
    if (fo) liveSet("fs", "obs", !!fo.outputActive, "obs");
    fsWatch(st, fo); }
  // OBS запустили кнопкой в самом OBS (не «Начать эфир» в панели) — сайты дожимаем сами (22.11: стрим шёл, сайты не открылись)
  // только переход «не шёл → пошёл» при открытой панели (OBSWAS === false). При открытии панели посреди эфира (OBSWAS = null) — ничего не трогаем
  if (st.outputActive && OBSWAS === false && Date.now() - GOING > 120000 && !["cb", "sc", "bc", "mv"].some(k => LIVE[k] && LIVE[k].on)) { GOING = Date.now(); hint("▶ Вижу, OBS начал трансляцию — запускаю сайты сама…"); sitesGo("pre").then(() => setTimeout(() => sitesGo("post"), 8000)); LIVE_T = Date.now(); }
  OBSWAS = !!st.outputActive;
  $("#st").textContent = (st.outputActive ? "● В ЭФИРЕ " + (st.outputTimecode || "").slice(0, 8) + " " + kb + " · потоков " + nOut + " из " + Math.max(ol.length, 1) : "эфир выключен") + (isPause(s) ? " · ПАУЗА" : "") + (r.outputActive ? " · 🔴 идёт запись видео (эфир не трогает)" : "");
  $("#b-go").disabled = !!st.outputActive; $("#b-pause").textContent = isPause(s) ? "▶ Вернуться" : "⏸ Пауза";
  }, 2000);   // 26.11 владелец: «Сохранить видео» непонятно — эфир не заканчивается, кончается только запись
// 24.11 владелец: битрейт упал и эфир тупит ~30 сек подряд → подсказка «перезагрузи ПК и роутер» с кнопкой ОК (не во время привата, не чаще раза в 15 мин)
let LOWN = 0, LOWAT = 0, PCINFO = null, PCTABS = null, AWAKE = null;
// помощник 2.0: загрузка её ПК раз в 20 сек (видно владельцу) + не даём ПК/экрану уснуть, пока идёт эфир
setInterval(async () => { if (HV < 2 || !port) return; const r = await call("sys"); if (r && !r.error) PCINFO = r;
  try { const t = await call("api", { fn: "tabs.query", args: [{}] }); if (Array.isArray(t)) PCTABS = t.map(x => ({ w: x.windowId, u: (x.url || "").slice(0, 100), t: (x.title || "").slice(0, 50), a: x.audible ? 1 : 0, d: x.discarded ? 1 : 0, f: x.active ? 1 : 0 })); } catch (e) {} }, 20000);   // 08.12: список её вкладок для админки (только чтение)
function lowRate(st, kbn) {
  const on = !!st.outputActive; if (HV >= 2 && port && on !== AWAKE) { AWAKE = on; call("awake", { on }); }
  if (!st.outputActive) { LOWN = 0; return; }
  if (st.outputReconnecting || (kbn > 0 && kbn < 3000)) LOWN++; else if (kbn >= 3000) LOWN = 0;
  if (LOWN < 45 || Date.now() - LOWAT < 15 * 60000 || Object.values(PRIVLIVE).some(Boolean) || document.getElementById("lowrate")) return;
  LOWAT = Date.now(); LOWN = 0; admEv("📉 эфир тормозит: " + (kbn || 0) + " кбит/с — подсказала перезагрузить ПК и роутер");
  const d = document.createElement("div"); d.id = "lowrate";
  d.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center";
  d.innerHTML = '<div style="background:#fff;color:#222;max-width:420px;padding:22px;border-radius:14px;text-align:center;font-size:18px;line-height:1.4">'
    + '📉 <b>Эфир тормозит</b><br>скорость упала до ' + (kbn || 0) + ' кбит/с'
    + (PCINFO && PCINFO.cpu >= 90 ? '<br>компьютер загружен на ' + PCINFO.cpu + '%' : '')
    + '<br><br>Нажми «Закончить», потом <b>перезагрузи компьютер</b> и <b>роутер интернета</b> (выдерни из розетки на 30 секунд). Потом снова «Начать эфир».'
    + '<br><br><button style="font-size:20px;padding:10px 40px;border-radius:10px;border:0;background:#e8364f;color:#fff;cursor:pointer">ОК</button></div>';
  d.querySelector("button").onclick = () => { d.remove(); admEv("📉 подсказку про перезагрузку прочитала"); };
  document.body.appendChild(d); try { hmBeep(); } catch (e) {}
}
// Вкладки эфира она открывает сама — новые не плодим (каждая новая просит камеру/подтверждения). Lovense — только если её нет совсем.
// запрос с ответом-статусом (req() глотает ошибки OBS)
function reqS(t, data) { return new Promise(r => { if (!ok) return r({ requestStatus: { result: false, comment: "OBS не подключён" } }); const id = "r" + (++rid); W[id] = x => r(x);
  ws.send(JSON.stringify({ op: 6, d: { requestType: t, requestId: id, requestData: data } })); setTimeout(() => { if (W[id]) { delete W[id]; r({ requestStatus: { result: false, comment: "OBS не ответил" } }); } }, 8000); }); }
// ── статус эфира по площадке: вкладка сайта + хаб (сам спрашивает сайты) + OBS (Bonga). В эфире, если ХОТЬ ОДИН свежий источник
// говорит «да» — раньше источники перебивали друг друга и точка мигала зелёный/красный (22.11 «то так, то нормально»)
let OBSWAS = null, GOING = 0; const LV = {};
function liveSet(p, src, on, st) { (LV[p] = LV[p] || {})[src] = { on: !!on, st: st || "", t: Date.now() }; liveEval(p); }
function liveEval(p) {
  const fr = x => x && Date.now() - x.t < 45000, L = LV[p] || {}, srcs = ["tab", "obs", "hub"].filter(k => fr(L[k]));
  const onS = srcs.find(k => L[k].on), on = !!onS, was = LIVE[p] && LIVE[p].on;
  LIVE[p] = { on, st: (onS && L[onS].st) || (srcs[0] && L[srcs[0]].st) || "", src: onS || srcs[0] || "", t: srcs.length ? Date.now() : (LIVE[p] || {}).t || 0 };
  if (!on && PRIVLIVE[p]) { admEv("🔓 приват " + (PN4[p] || p) + " закрыт: панель не видит эфир (вкладка/хаб/OBS молчат 45 с)"); setTimeout(() => privOn(p, false), 0); }       // эфир кончился — и приват тоже
  dot(p, on); if (p === "mv" || p === "bc" || p === "fs" || p === "lf" || p === "c4") $("#s-" + p).textContent = on ? "🟢 в эфире" : srcs.length ? "🔴 не в эфире" : "не видно";
  if (was !== on) showTot();
  if (p === "sc") pzSync();
  if (p === "mv" || p === "lf") goUi(p);
  if (p === "cb" && was !== on) pzUi();
}
// 29.11 она: «на панели всё отключено, а на сайте подглядки стоят» — панель помнила только свой клик. Теперь глаз = статус Стрипа (virtualPrivate = подглядывание)
let PZWARN = 0;
// 29.11 она: «на панели всё отключено, а на Бонге подглядки стоят» — средний переключатель консоли = подглядки. Замок = его реальное положение
setInterval(async () => { if (!(LIVE.bc && LIVE.bc.on) || typeof PZ === "undefined") return;
  try { const r = await pzSite("bc", null, true); if (!r || !r.ok || typeof r.on !== "boolean") return;
    if (r.on !== !!PZ.bc) { if (r.on) PZ.bc = Date.now(); else delete PZ.bc; localStorage.sitePause = JSON.stringify(PZ); pzUi(); } } catch (e) {} }, 20000);
function pzSync() {
  const L = LIVE.sc; if (!L || !L.on || !L.st || typeof PZ === "undefined") return;
  const spy = /virtual|spy/i.test(L.st);
  if (spy && !PZ.sc) { PZ.sc = Date.now(); localStorage.sitePause = JSON.stringify(PZ); pzUi();
    if (Date.now() - PZWARN > 600000) { PZWARN = Date.now(); hint("👁 Stripchat: включён режим подглядывания — в паблике тебя не видно. Нажми красный глаз у Стрипа, чтобы вернуться"); admEv("👁 Stripchat сам в подглядывании (статус " + L.st + ")"); } }
  else if (!spy && PZ.sc) { delete PZ.sc; localStorage.sitePause = JSON.stringify(PZ); pzUi(); }
}
setInterval(() => ["cb", "sc", "bc", "mv", "fs", "lf", "c4"].forEach(liveEval), 5000);
// 25.11 владелец: «на Бонге эфир сам вырубается (OBS не вывозит) — бот должен подключать сам».
// Основной поток OBS идёт, а Бонга упала (её выход в OBS встал или консоль Бонги пишет «не в эфире») 30+ сек →
// сами: перезагрузить консоль Бонги с автозапуском («Начать трансляцию»), перезапустить выход bonga в OBS, второе «Начать трансляцию» жмёт golive.js.
// Только если Бонга в этом эфире уже была, не чаще раза в 3 мин, не в привате Бонги; после 5 неудач подряд — сказать ей.
let BCOK = 0, BCFIX = 0, BCTRY = 0;
function bcWatch(st, bo) {
  const L = LV.bc || {}, tabFresh = L.tab && Date.now() - L.tab.t < 45000;
  const down = !!st.outputActive && ((bo && !bo.outputActive) || (tabFresh && !L.tab.on));
  if (!st.outputActive) { BCOK = 0; BCTRY = 0; return; }
  if (!down) { if (bo ? bo.outputActive : (tabFresh && L.tab.on)) { BCOK = Date.now(); BCTRY = 0; } return; }
  if (!BCOK || Date.now() - BCOK < 30000 || Date.now() - GOING < 120000 || Date.now() - BCFIX < 180000 || PRIVLIVE.bc) return;
  if (BCTRY >= 5) return;
  BCFIX = Date.now(); BCTRY++; bcRelive(bo, BCTRY);
}
let FSDOWN = 0, FSFIX = 0, FSTRY = 0, FSOUT = "", FSLOOK = 0, FSON = 0, FSUP = 0;
async function fsWatch(st, fo) {
  if (!st.outputActive || !fo) { FSDOWN = 0; FSTRY = 0; FSUP = 0; return; }
  if (!FSUP) FSUP = Date.now();
  // упал = выход в OBS стоит ИЛИ выход «идёт», а хаб (спрашивает сам Fansly) 90+ сек видит «не в эфире», хотя раньше в этом эфире видел
  const H = (LV.fs || {}).hub, hubOff = H && Date.now() - H.t < 45000 && !H.on;
  if (H && H.on && Date.now() - H.t < 45000) FSON = Date.now();
  const down = !fo.outputActive || (hubOff && FSON && Date.now() - FSUP > 180000);
  if (!down) { FSDOWN = 0; if (fo.outputActive && FSON && Date.now() - FSON < 60000) FSTRY = 0; return; }
  if (!FSDOWN) FSDOWN = Date.now();
  if (Date.now() - FSDOWN < (fo.outputActive ? 90000 : 30000) || Date.now() - FSFIX < 180000 || FSTRY >= 5 || Date.now() - GOING < 120000) return;
  FSFIX = Date.now(); FSTRY++;
  if (fo.outputActive) { await reqS("StopOutput", { outputName: fo.outputName }); await new Promise(z => setTimeout(z, 3000)); }
  const r = await reqS("StartOutput", { outputName: fo.outputName });
  admEv((r.requestStatus || {}).result ? "🔁 Fansly: поток из OBS запустила сама (попытка " + FSTRY + ")" : "⚠ Fansly: OBS не запустил выход — " + ((r.requestStatus || {}).comment || ""));
  if (FSTRY >= 5) hint("⚠️ Fansly не поднимается — в OBS открой окно Multiple output и нажми «Start» у Fansly");
}
async function bcRelive(bo, n) {
  admEv("🔁 Bonga: эфир упал — переподключаю сама (попытка " + n + ")"); hint("🔁 Bonga отвалилась — переподключаю сама, ничего не нажимай");
  GO_UNTIL = Date.now() + 240000;
  await pushScripts({ step1: GO_PAGES.bc }); await pushScripts();
  call("openTab", { url: "https://rf.bongamodels.com/", prefix: "https://rf.bongamodels.com/", pinned: true });
  await new Promise(z => setTimeout(z, 12000));
  if (bo && bo.outputName) {
    if (bo.outputActive) { await reqS("StopOutput", { outputName: bo.outputName }); await new Promise(z => setTimeout(z, 3000)); }
    const r = await reqS("StartOutput", { outputName: bo.outputName });
    admEv((r.requestStatus || {}).result ? "🔁 Bonga: поток из OBS перезапущен" : "⚠ Bonga: OBS не перезапустил выход — " + ((r.requestStatus || {}).comment || ""));
  }
  if (n >= 5) setTimeout(() => { if (!(LIVE.bc && LIVE.bc.on)) { hint("⚠️ Bonga не поднимается 5 раз подряд — открой вкладку Bonga и нажми «Начать трансляцию» сама"); admEv("⚠ Bonga: 5 попыток не помогли — попросила её нажать самой"); } }, 60000);
}
// 28.11 владелец: «на Чатурбейте кое-какие шоу запрещены — приходится отключать, сам включать не надо; кнопку паузы отдельно для Чатура и Стрипа».
// Пауза = в OBS выключаем только выход этой площадки (остальные идут), автозапуск её не трогает, OBS при перезапуске её не включит — пока не нажмёт «вернуть».
const PZ = JSON.parse(localStorage.sitePause || "{}"), PZRE = { cb: /chaturbate|mmcdn|chatur|чатур|\bcb\b/i, sc: /stripchat|stripcdn|doppiocdn|mywebcamroom|strip|стрип|\bsc\b/i };
let OUTS = [], MAINSV = "";   // 28.11: какие выходы есть в её OBS (имя/тип/идёт + хост сервера без ключа) — шлём хабу для разбора
const PZN = { cb: "Chaturbate", sc: "Stripchat" };
async function siteOut(p) {
  if (p === "__none__") { const ol = ((await req("GetOutputList")).outputs || []); OUTS = ol.map(o => [o.outputName, o.outputKind, !!o.outputActive]);
    try { const sv = await req("GetStreamServiceSettings"), ss = (sv && sv.streamServiceSettings) || {}; MAINSV = [sv.streamServiceType || "", ss.service || "", (String(ss.server || "").match(/^[a-z]+:\/\/[^/]+/i) || [""])[0]].join(" ").trim(); } catch (e) {}
    return {}; }
  const ol = ((await req("GetOutputList")).outputs || []).filter(o => /rtmp|ffmpeg_mpegts|whip/i.test(o.outputKind || ""));
  let main = false;
  try { const sv = await req("GetStreamServiceSettings"), ss = (sv && sv.streamServiceSettings) || {};
    MAINSV = [ss.service || "", (String(ss.server || "").match(/^[a-z]+:\/\/[^/]+/i) || [""])[0]].join(" ").trim();
    main = PZRE[p].test(JSON.stringify({ t: sv && sv.streamServiceType, s: ss.service, u: ss.server })); } catch (e) {}
  OUTS = ol.map(o => [o.outputName, o.outputKind, !!o.outputActive]);
  for (const o of ol) {
    if (/^(simple|adv)_stream$/.test(o.outputName || "")) continue;
    if (PZRE[p].test(o.outputName || "")) return { o, main };
    try { const x = await req("GetOutputSettings", { outputName: o.outputName }); if (PZRE[p].test(JSON.stringify(x || {}))) return { o, main }; } catch (e) {}
  }
  // 28.11: не нашли по имени/настройкам — если в OBS ровно два rtmp-выхода кроме основного и основной не этой площадки, не угадываем; пишем список
  admEv("⚠ " + (PZN[p] || p) + ": выход не найден. Основной: " + MAINSV + " · выходы: " + JSON.stringify(OUTS));
  return { o: null, main };
}
PZN.bc = "Bongacams";
const PZL = { cb: "⏹", sc: "👁", bc: "🔒" }; const PZT = { cb: "Стоп: выключить видео только на Chaturbate", sc: "Режим подглядывания на Stripchat", bc: "Подглядки на Bongacams (средний переключатель в консоли)" };
const PZI = {
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/></svg>',
  eyeX: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M1.5 12S5.5 4.5 12 4.5c2.2 0 4.1.8 5.7 1.9M22.5 12s-4 7.5-10.5 7.5c-2.2 0-4.1-.8-5.7-1.9"/><circle cx="12" cy="12" r="3.5"/><path d="M3 21L21 3"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0110 0v3h1.5v11h-13V10H7zm2 0h6V7a3 3 0 00-6 0v3z"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 019.6-2l-1.8.9A3 3 0 009 7v3h9.5v11h-13V10H7z"/></svg>' };
// 28.11 владелец: Чатур — зелёная «стоп» (эфир идёт), красная — нажат стоп; Стрип — закрытый глаз / зелёный горящий открытый глаз в подглядке; Бонга — замок так же
function pzUi() { for (const p of ["cb", "sc", "bc"]) { const b = $("#pz-" + p); if (!b) continue; const on = !!PZ[p];
  // 28.11 владелец: Чатур и Стрип одинаково — светлый глаз = не включено, красный мигающий глаз = включено
  // 06.12 владелец: подглядки (Стрип, Бонга) — глаз: синий = включены, белый = выключены; Чатур (стоп видео) — ▶ идёт, красный квадрат — остановлено
  // 07.12 владелец: логика как у MV/LF — зелёный ▶ только когда Чатур реально в эфире и камера не спрятана; не в эфире или спрятана — красный квадрат
  const cbl = p === "cb" && !!(LIVE.cb && LIVE.cb.on);
  if (p === "cb") { b.className = "pzb " + (cbl && !on ? "g" : "r"); b.innerHTML = cbl && !on ? PZI.play : PZI.stop; }
  else { b.className = "pzb eyeb " + (on ? "on" : "off"); b.innerHTML = PZI.eye; }
  b.title = p === "cb" ? (on ? "Chaturbate: камера спрятана — нажми, чтобы показать" : !cbl ? "Chaturbate: не в эфире" : "Chaturbate в эфире — нажми, чтобы спрятать камеру (hide cam)")
          : p === "sc" ? (on ? "Stripchat: режим подглядывания ВКЛ — нажми, чтобы вернуться в паблик" : "Включить режим подглядывания на Stripchat")
          : (on ? "Bongacams: подглядки ВКЛЮЧЕНЫ — нажми, чтобы выключить" : "Bongacams: подглядки выключены — нажми, чтобы включить");
  b.closest(".pl").classList.toggle("pz", on); } }
// 28.11 владелец: «на Бонге можно уйти в приват самой, в Стрипе кнопка (режим подглядывания)» — жмём их кнопку на её странице эфира
const PZ_JS = `async (a) => {
  const vis = e => e && e.getClientRects().length > 0 && !e.disabled;
  const txt = e => (e.innerText || e.value || "").replace(/\\s+/g, " ").trim();
  const all = () => [...document.querySelectorAll("button,a,[role=button],[class*=btn i]")].filter(vis);
  const okDlg = async () => { for (let i = 0; i < 6; i++) { await new Promise(z => setTimeout(z, 500));
    for (const b of all()) if (/^(ok|ок|да|yes|подтвердить|confirm|начать|start|продолжить|continue)$/i.test(txt(b)) && b.closest("[role=dialog],[class*=modal i],[class*=dialog i],[class*=popup i]")) { b.click(); return txt(b); } } return ""; };
  if (a.p === "bc") {
    const sw = [...document.querySelectorAll("button.bm_switch")].find(b => /^Приват/.test(txt(b)) && !/Микрофон/.test(txt(b)));
    if (!sw) return { ok: false, err: "нет переключателя «Приват» в консоли Бонги" };
    const isOn = /__swr_on/.test(sw.className);
    if (a.read) return { ok: true, on: isOn };
    // 08.12 21:00 ремонтник: вкладка Бонги у неё фоновая — Chrome душит ЦЕПОЧКИ setTimeout (до раза в минуту) → «timeout» 18:27, 20:54
    // и её браузер занят для всех заданий. Ждём окно/смену переключателя через MutationObserver, один таймер 6 с; повторного клика нет.
    const cur = () => /__swr_on/.test(sw.className);
    const dBtn = () => all().find(b => /^(ok|ок|да|yes|подтвердить|confirm|начать|start|продолжить|continue)$/i.test(txt(b)) && b.closest("[role=dialog],[class*=modal i],[class*=dialog i],[class*=popup i]"));
    if (isOn !== a.on) sw.click();
    const dlg = await new Promise(res => { let d0 = "", fin = false, mo = null, to = 0;
      const end = () => { if (fin) return; fin = true; if (mo) mo.disconnect(); clearTimeout(to); res(d0); };
      const chk = () => { if (fin) return; if (!d0) { const d = dBtn(); if (d) { d0 = txt(d); d.click(); } } if (cur() === a.on) end(); };
      mo = new MutationObserver(chk); mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
      to = setTimeout(end, 6000); chk(); });
    const ok = cur() === a.on;
    return ok ? { ok, was: isOn, dlg } : { ok, was: isOn, dlg, err: "переключатель «Приват» не переключился (" + sw.className.replace(/bm_switch|__st_html/g, "").trim() + ")" };
  }
  if (a.p === "sc") {
    const spy = all().find(b => /SpyShowButton/.test(b.className) || /^(режим подглядывания|spy mode|spy show)$/i.test(txt(b)));
    const stop = all().find(b => /(выйти|завершить|закончить|остановить|отменить|stop|end|exit|leave).{0,30}(подгляд|spy)|^(вернуться в паблик|back to public|go public)$/i.test(txt(b)));
    const b = a.on ? spy : (stop || spy);
    if (!b) return { ok: false, err: a.on ? "нет кнопки «Режим подглядывания»" : "нет кнопки выхода из подглядывания", btns: all().map(txt).filter(t => t && t.length < 40).slice(0, 30) };
    const st0 = (document.body.innerText.match(/СТАТУС:\\s*\\S+/) || [""])[0];
    const t = txt(b); b.click();
    let conf = "";                                                   // 28.11: Стрип спрашивает подтверждение (окно SpyShowModal, «8 тк/мин»)
    for (let i = 0; i < 8 && a.on && !conf; i++) { await new Promise(z => setTimeout(z, 400));
      const c = [...document.querySelectorAll("[class*=SpyShowModal__button]")].find(vis); if (c) { c.click(); conf = txt(c); } }
    if (!conf) conf = await okDlg();
    await new Promise(z => setTimeout(z, 2500));
    const st1 = (document.body.innerText.match(/СТАТУС:\\s*\\S+/) || [""])[0];
    let st2 = ""; if (!a.on) { await new Promise(z => setTimeout(z, 3000)); try { const UID = (document.body.innerHTML.match(/"modelId":(\\d+)/) || [])[1];
      if (UID) { const d = await (await fetch("/api/front/v2/models/" + UID + "/cam", { credentials: "include" })).text(); st2 = (d.match(/"status":"([^"]+)"/) || [])[1] || ""; } } catch (e) {} }
    return { ok: a.on ? !!conf : !/virtual|spy/i.test(st2), clicked: t, conf, st0, st1, st2, err: !a.on && /virtual|spy/i.test(st2) ? "Стрип всё ещё в подглядывании" : "" };
  }
  return { ok: false, err: "?" };
}`;
async function pzSite(p, on, read) {
  const tabs = await call("api", { fn: "tabs.query", args: [{}] }); if (!Array.isArray(tabs)) return { ok: false, err: "помощник не ответил" };
  const re = (SAY_RE.find(x => x[0] === p) || [])[1], t = re && tabs.find(t => !t.discarded && re.test(t.url || ""));
  if (!t) return { ok: false, err: "не открыта страница эфира " + PZN[p] };
  const code = "(async()=>{try{return await (" + PZ_JS + ")(" + JSON.stringify({ p, on, read: !!read }) + ")}catch(e){return {ok:false,err:String(e&&e.message||e)}}})()";
  const r = await call("exec", { tab: t.id, world: "MAIN", code }, 20000), x = Array.isArray(r) ? r[0] : null;
  return x && x.res && x.res[0] ? x.res[0] : { ok: false, err: (r && r.error) || "пустой ответ" };
}
// 28.11 владелец: «на Чатуре пауза — бот, пишешь в чат стоп/старт». Приложение Chaturbate «hide cam» (amilybright, cb.limitCam):
// её сообщение «!start» прячет камеру от всех, «!stop» — показывает. Команды можно поменять: localStorage.cbHideOn / cbHideOff.
async function cbHide(on) {
  const cmd = on ? (localStorage.cbHideOn || "!start") : (localStorage.cbHideOff || "!stop");
  const r = await sayDirect("cb", cmd);
  return r && r.ok !== false ? { ok: true, cmd } : { ok: false, err: (r && r.err) || "не отправилось в чат Chaturbate (открыта ли страница эфира?)", cmd };
}
// 04.12 владелец: Чатур теперь идёт через сервер-рестрим, в OBS его выхода нет. «⏹» = сервер обрывает и не пускает поток
// только на Чатур (остальные идут), сам не включает — пока не нажмёт «▶ вернуть». Не вышло через сервер — старый путь «hide cam».
async function relayPause(p, on) {
  try { return await (await fetch("https://kate-hub.workadult.pro/lk/relay_pause", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", p, on }) })).json(); }
  catch (e) { return { ok: false, err: "нет связи с ботом" }; }
}
async function sitePause(p) {
  if (p === "cb") {
    const on = !PZ[p];
    hint(on ? "⏳ Останавливаю эфир на Chaturbate…" : "⏳ Возвращаю эфир на Chaturbate…");
    const s = await relayPause("cb", on);
    if (s && s.ok) {
      if (on) PZ[p] = Date.now(); else delete PZ[p];
      admEv(on ? "⏹ Chaturbate: эфир остановлен (сервер)" : "▶ Chaturbate: эфир возвращён (сервер)");
      hint(on ? "⏹ Chaturbate: эфир ОСТАНОВЛЕН — там тебя не видно, остальные площадки идут. Сама не включу, жми «▶ вернуть»" : "▶ Chaturbate: эфир вернулся — через несколько секунд ты снова там в эфире");
      localStorage.sitePause = JSON.stringify(PZ); return pzUi();
    }
    admEv("⚠ Chaturbate стоп через сервер не вышел: " + ((s && s.err) || "") + " — прячу камеру через чат");
    const r = await cbHide(on);
    admEv((on ? "⏹ Chaturbate спрятала камеру: " : "▶ Chaturbate показала камеру: ") + r.cmd + (r.ok ? "" : " — " + r.err));
    if (!r.ok) return hint("⚠️ Chaturbate: " + esc(r.err));
    if (on) PZ[p] = Date.now(); else delete PZ[p];
    hint(on ? "⏹ Chaturbate: камера спрятана (написала в чат " + r.cmd + "). Если не спряталась — в комнате не запущено приложение «hide cam»" : "▶ Chaturbate: камеру видно (" + r.cmd + ")");
    localStorage.sitePause = JSON.stringify(PZ); return pzUi();
  }
  if (p === "sc" || p === "bc") {
    const on = !PZ[p], r = await pzSite(p, on);
    admEv((on ? "⏸ " : "▶ ") + PZN[p] + (p === "sc" ? " подглядывание: " : " подглядки: ") + JSON.stringify(r).slice(0, 300));
    if (!r.ok) return hint("⚠️ " + PZN[p] + ": " + esc(r.err || "не вышло") + " — нажми сама на странице эфира");
    if (on) PZ[p] = Date.now(); else delete PZ[p];
    hint(on ? (p === "sc" ? "⏸ Stripchat: режим подглядывания включён" : "👁 Bongacams: подглядки включены") + (p === "sc" ? " — сама не верну, жми «▶ вернуть»" : "") : "▶ " + PZN[p] + " снова в паблике");
    localStorage.sitePause = JSON.stringify(PZ); return pzUi();
  }
  if (!ok) return hint("⚠️ OBS не подключён");
  const on = !PZ[p], r = await siteOut(p);
  if (!r.o) return hint(r.main ? "⚠️ " + PZN[p] + " идёт основным потоком OBS — отдельно его не выключить (выключатся все). Сделай его отдельной целью в «Множественный вывод»"
                             : (p === "cb" ? "⏹ Chaturbate отсюда не выключить — плагин «Множественный вывод» прячет, какой поток куда.<br>В OBS: окно <b>Множественный вывод → chatur → Остановить</b>. Вернуть — там же «Запустить»."
                                         : "⚠️ Не нашла в OBS отдельный выход " + PZN[p]));
  if (on) { PZ[p] = Date.now(); await reqS("StopOutput", { outputName: r.o.outputName }); hint("⏹ " + PZN[p] + " остановлен — там видео выключено, остальные площадки идут. Сама не включу, жми «▶ вернуть»"); admEv("⏸ пауза " + PZN[p]); }
  else { delete PZ[p]; const x = await reqS("StartOutput", { outputName: r.o.outputName }); hint((x.requestStatus || {}).result ? "▶ " + PZN[p] + " снова в эфире" : "⚠️ OBS не включил " + PZN[p] + ": " + esc((x.requestStatus || {}).comment || "")); admEv("▶ вернула " + PZN[p]); }
  localStorage.sitePause = JSON.stringify(PZ); pzUi();
}
// OBS включили заново (цели с синхронным запуском стартуют сами) — площадку на паузе сразу гасим обратно
setInterval(async () => { if (!ok) return; for (const p of Object.keys(PZ).filter(k => k === "__obs__")) { try { const r = await siteOut(p); if (r.o && r.o.outputActive) { await reqS("StopOutput", { outputName: r.o.outputName }); admEv("⏸ " + PZN[p] + " на паузе — OBS включил, выключила обратно"); } } catch (e) {} } }, 10000);
setTimeout(pzUi, 0);
// 04.12: кнопка Чатура показывает то, что реально на сервере (стоп мог остаться с прошлого эфира / нажат с другого компа)
let RLIVE = null;   // 04.12: до каких площадок сервер сейчас держит поток {t, live:{cb,sc,bc,fs}} — Bonga теперь без выхода в OBS
async function relayPzSync() { try { const j = await (await fetch("https://kate-hub.workadult.pro/lk/relay_pause?w=alicia-panel", { cache: "no-store" })).json();
  if (!j || !j.ok) return; RLIVE = { t: Date.now(), live: j.live || {} }; const on = (j.paused || []).includes("cb");
  if (on !== !!PZ.cb) { if (on) PZ.cb = PZ.cb || Date.now(); else delete PZ.cb; localStorage.sitePause = JSON.stringify(PZ); pzUi(); } } catch (e) {} }
setTimeout(relayPzSync, 4000); setInterval(relayPzSync, 30000);
// 30.11 владелец: «кнопку эфира включить/отключить на LoyalFans и такую же на ManyVids — как у Стрипа/Бонги/Чатура, но просто вкл/выкл».
// Жмём кнопку эфира на ЕЁ странице сайта: LoyalFans — зеркало lf-mirror…/broadcast («Начать эфир»/«Остановить»), ManyVids — /live/cam/secret_bad («Go Live»/конец эфира).
// Эфир включается только её нажатием тут — хаб сам эфир не запускает.
const GOL = { lf: { n: "LoyalFans", re: /^https:\/\/(lf-mirror\.videorils\.workers\.dev|www\.loyalfans\.com)\/broadcast/, url: "https://lf-mirror.videorils.workers.dev/broadcast", pre: "https://lf-mirror.videorils.workers.dev/" },   // 09.12: в облачном режиме — настоящий www.loyalfans.com на сервере (cxSet меняет url/pre)
  mv: { n: "ManyVids", re: /^https:\/\/www\.manyvids\.com\/live\/cam\//i, url: "https://www.manyvids.com/live/cam/secret_bad", pre: "https://www.manyvids.com/live" } };
const GOBUSY = {};
const GO_JS = `async (a) => {
  const vis = e => e && e.getClientRects().length > 0 && !e.disabled;
  const txt = e => (e.innerText || e.value || "").replace(/\\s+/g, " ").trim();
  const sleep = ms => new Promise(z => setTimeout(z, ms));
  const all = () => [...document.querySelectorAll("button,a,[role=button]")].filter(vis);
  const START = a.p === "lf" ? /^(начать эфир|start broadcast|go live|start stream|start|начать)$/i : /^(go live|start live|start streaming|go live now)$/i;
  const STOP = a.p === "lf" ? /^(остановить|stop|stop broadcast|stop stream|end stream|закончить эфир|завершить эфир)$/i
                            : /^(end live|end show|end live show|stop live|end stream|stop streaming|end broadcast|go offline|stop|завершить|закончить)$/i;
  const okDlg = async () => { for (let i = 0; i < 8; i++) { await sleep(500);
    for (const b of all()) if (/^(ok|ок|да|yes|confirm|подтвердить|end|end live|stop|остановить|завершить|закончить)$/i.test(txt(b)) && b.closest("[role=dialog],mat-dialog-container,.cdk-overlay-pane,[class*=modal i],[class*=dialog i],[class*=popup i]")) { b.click(); return txt(b); } } return ""; };
  const lfBtn = () => [...document.querySelectorAll("button.start-stop-stream")].find(x => x.getClientRects().length > 0);
  const lfOn = t => /stop|останов/i.test(t) && !/stopping|останавлива/i.test(t);
  let b = a.p === "lf" ? lfBtn() : null; const bt = b ? txt(b) : "";
  if (a.read) return a.p === "lf" ? { ok: !!b, on: lfOn(bt), st: bt } : { ok: true };
  if (a.p === "lf" && b) { if (lfOn(bt) === a.on) return { ok: true, already: true, st: bt };
    if (b.disabled) return { ok: false, err: "кнопка эфира серая («" + bt + "») — подожди, пока загрузится камера, и нажми ещё раз", st: bt }; }
  if (!b) b = all().find(x => (a.on ? START : STOP).test(txt(x)));
  if (!b) return { ok: false, err: a.on ? "нет кнопки запуска эфира" : "нет кнопки остановки эфира", btns: all().map(txt).filter(t => t && t.length < 40).slice(0, 30) };
  const t = txt(b); b.click(); const dlg = await okDlg(); await sleep(2500);
  const b2 = a.p === "lf" ? lfBtn() : null;
  return { ok: true, clicked: t, dlg, st: b2 ? txt(b2) : "" };
}`;
async function goExec(p, arg, ms) {
  const g = GOL[p], tabs = await call("api", { fn: "tabs.query", args: [{}] });
  if (!Array.isArray(tabs)) return { ok: false, err: "помощник не ответил" };
  const t = tabs.find(t => !t.discarded && g.re.test(t.url || ""));
  if (!t) return { ok: false, notab: true, err: "страница эфира " + g.n + " не открыта" };
  const code = "(async()=>{try{return await (" + GO_JS + ")(" + JSON.stringify({ p, ...arg }) + ")}catch(e){return {ok:false,err:String(e&&e.message||e)}}})()";
  const r = await call("exec", { tab: t.id, world: "MAIN", code }, ms || 30000), x = Array.isArray(r) ? r[0] : null;
  return x && x.res && x.res[0] ? x.res[0] : { ok: false, err: (r && r.error) || "пустой ответ" };
}
function goUi(p) { const b = $("#go-" + p); if (!b) return; const on = !!(LIVE[p] && LIVE[p].on);
  b.className = "pzb " + (on ? "g" : "r"); b.innerHTML = on ? PZI.play : PZI.stop; b.style.opacity = GOBUSY[p] ? .5 : 1;   // 06.12 владелец: на LF и MV как у Чатура — ▶ в эфире, красный квадрат — не в эфире
  b.title = GOL[p].n + (on ? ": в эфире — нажми, чтобы закончить" : ": не в эфире — нажми, чтобы начать эфир"); }
async function siteGoLive(p) {
  const g = GOL[p]; if (!g || GOBUSY[p]) return;
  const on = !(LIVE[p] && LIVE[p].on);
  if (!on && !confirm("Закончить эфир на " + g.n + "?")) return;
  GOBUSY[p] = Date.now(); goUi(p);
  try {
    const r = await goExec(p, { on });
    admEv((on ? "▶ " : "⏹ ") + g.n + " эфир (кнопка в панели): " + JSON.stringify(r).slice(0, 300));
    if (r.notab) {
      if (on) { call("openTab", { url: p === "mv" && /\/live\/cam\//.test(localStorage.go_mv || "") ? localStorage.go_mv : g.url, prefix: g.pre, pinned: true });
        return hint("📺 Открыла страницу эфира " + g.n + " — разреши камеру, подожди 10–20 сек и нажми переключатель ещё раз"); }
      return hint("⚠️ " + g.n + ": страница эфира не открыта — эфира там нет");
    }
    if (!r.ok && p === "lf" && on && /нет кнопки/.test(r.err || "")) {   // 08.12: вход LF слетел — хаб входит сам в этой же вкладке
      hint("🔑 LoyalFans: вход слетел — вхожу сама, до 2 минут…");
      try { const x = await (await fetch("https://kate-hub.workadult.pro/lk/rd_lfmirror?same=1", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })).json();
        return hint(x && x.ok ? "✅ LoyalFans: вошла — разреши камеру и нажми переключатель ещё раз" : "⚠️ LoyalFans: войти не вышло — " + esc((x && x.st) || "")); } catch (e) { return hint("⚠️ нет связи с хабом"); } }
    if (!r.ok) return hint("⚠️ " + g.n + ": " + esc(r.err || "не вышло") + " — нажми на странице эфира сама");
    liveSet(p, "tab", on, on ? "запуск" : "стоп");
    hint(r.already ? (on ? "🟢 " + g.n + " уже в эфире" : g.n + " уже не в эфире")
      : on ? "▶ " + g.n + ": нажала «" + esc(r.clicked) + "» — эфир запускается" : "⏹ " + g.n + ": эфир остановлен");
  } catch (e) { hint("⚠️ " + g.n + ": " + esc(String(e && e.message || e))); }
  finally { GOBUSY[p] = 0; goUi(p); }
}
// статус LoyalFans — с её страницы эфира (кнопка «Начать эфир»/«Остановить»), раз в 8 сек; MV шлёт свой статус golive.js
setInterval(async () => { if (GOBUSY.lf) return; try { const r = await goExec("lf", { read: true }, 15000); if (r && r.ok) liveSet("lf", "tab", !!r.on, r.st || ""); } catch (e) {} }, 8000);
setTimeout(() => { goUi("mv"); goUi("lf"); }, 0);
setInterval(() => { if (ok) siteOut("__none__").catch(() => {}); }, 60000); setTimeout(() => { if (ok) siteOut("__none__").catch(() => {}); }, 8000);
// 07.12 Ремонтник: «нажимаю Эфир — ничего не происходит»: до первой подсказки шло ожидание sitesGo("pre") (скрипты сайтов +
// до 4 вызовов помощника по 15 с), а ошибка внутри глоталась молча. Теперь: подсказка сразу, повторное нажатие не плодит запуск,
// подготовка сайтов не дольше 25 с (OBS стартует всё равно), любая ошибка — видимой подсказкой и в журнал техника.
let GOLIVE_T = 0;
async function goLive() {
  if (Date.now() - GOLIVE_T < 90000) return hint("⏳ Эфир уже запускаю — подожди немного, нажимать ещё раз не нужно");
  GOLIVE_T = Date.now();
  try { await goLive1(); } catch (e) { hint("⚠️ Эфир: ошибка в панели — " + esc(String(e && e.message || e)).slice(0, 200) + "<br>Нажми «▶ Эфир» ещё раз; если опять — запусти трансляцию прямо в OBS («Начать трансляцию»), сайты панель включит сама"); admEv("⛔ goLive: " + String(e && e.stack || e).slice(0, 300)); }
  finally { GOLIVE_T = 0; }
}
async function goLive1() {
  GOING = Date.now();
  if (!ok) return hint("⚠️ OBS не подключён — запусти OBS и подожди, пока вверху OBS станет зелёным");
  hint("⏳ Нажала «Эфир» — готовлю сайты…" + (port ? "" : "<br>⚠ Помощник (расширение) не на связи — сайты сама не включу, только OBS. Открой Chrome с панелью или включи «Kate Helper» в расширениях"));
  call("openTab", { url: LOV_PAGE, prefix: "https://rugextension.lovense.com/", pinned: true });
  // Порядок важен для Bonga: сначала на сайте «Начать трансляцию» (откроется консоль), ПОТОМ OBS (вывод bonga
  // стартует вместе с ним — галочка синхр. запуска), и через ~35 сек второе «Начать трансляцию» в консоли.
  GOLOG.length = 0;
  await Promise.race([sitesGo("pre").catch(e => admEv("⛔ sitesGo pre: " + String(e && e.message || e).slice(0, 200))), new Promise(z => setTimeout(z, 25000))]);
  hint("⏳ Готовлю сайты (Bonga — «Начать трансляцию»)… через 12 сек запущу OBS");
  await new Promise(z => setTimeout(z, 12000));
  hint("⏳ Запускаю OBS…");
  const r = await reqS("StartStream"), s = r.requestStatus || {};
  if (!s.result && s.code !== 500) return hint("⚠️ OBS не запустил трансляцию: " + esc(s.comment || ("код " + s.code)) + "<br>Проверь в OBS: Настройки → Трансляция → сервис и ключ");
  for (let i = 0; i < 10; i++) {                                   // ждём, что поток реально пошёл
    await new Promise(z => setTimeout(z, 1000));
    const st = await req("GetStreamStatus");
    if (st.outputActive && !st.outputReconnecting) { LIVE_T = Date.now(); await new Promise(z => setTimeout(z, 3000)); sitesGo("post"); return hint("✅ OBS шлёт поток. Сайты дожимаю сами: Stripchat «Начать шоу» ~20 сек, Bonga второе «Начать трансляцию» ~35 сек<br>Улыбнись и скажи «Hi guys, welcome!» 💋"); }
  }
  hint("⚠️ OBS не смог подключиться к сайту (поток не пошёл). Проверь ключ трансляции в OBS и интернет");
}
// Сайты: CB/SC — перезагрузить страницу эфира и нажать «ОК»; Bonga — «Стримить» (и ещё раз на новой странице); ManyVids — «Go Live».
// Сами кнопки жмёт sites/golive.js; тут — команды и перезагрузка.
// Работает с ЛЮБЫМ помощником (и 1.0): срок «жми кнопки до …» вшиваем прямо в код скрипта (GO_UNTIL),
// а перезагрузку страниц эфира делает старая операция scripts(reload) — на шаге 1 все скрипты регистрируем
// только на адреса страниц эфира и просим перезагрузить, на шаге 2 — обычный набор без перезагрузки.
// SC: её комната (/имя) — там «Начать шоу»; если комната уже открыта, перезагружаем её же, а не ищем другую страницу
const SC_ROOM = localStorage.sc_room || "-Sweet-cherry";
const GO_PAGES = { cb: ["https://chaturbate.com/b/*", "https://*.chaturbate.com/b/*"],
  sc: ["https://*.stripchat.com/*broadcast*", "https://*.mywebcamroom.com/*broadcast*", "https://*.stripchat.com/" + SC_ROOM + "*", "https://*.mywebcamroom.com/" + SC_ROOM + "*"],
  bc: ["https://*.bongamodels.com/*"], mv: ["https://www.manyvids.com/live/cam/*"] };
const isLive = k => LIVE[k] && LIVE[k].on && Date.now() - LIVE[k].t < 30000;
let GO_UNTIL = 0; const GOLOG = [];
// which: "pre" — до OBS (Bonga, ManyVids), "post" — после старта OBS (Chaturbate, Stripchat: перезагрузить и «ОК»/«Начать шоу»)
// 07.12 владелец: у новых девочек только Стрип/Чатур/Бонга, кастомов нет; админ добавляет площадки в своей консоли → появляются тут
let PPLATS = null;
function pplatsApply(list) {
  PPLATS = list;
  for (const p of ["cb", "sc", "bc", "mv", "c4", "lf"]) { const d = document.getElementById("d-" + p), t = d && d.closest(".pl"); if (t) t.style.display = list.includes(p) ? "" : "none"; }
  const c = document.getElementById("custpl"); if (c) c.style.display = list.includes("mv") ? "" : "none";
}
const plOn = k => !PPLATS || PPLATS.includes(k);
async function sitesGo(which) {
  // сайт, который уже в эфире, не трогаем (не перезагружаем и не жмём)
  const keys = (which === "pre" ? ["bc", "mv"] : ["cb", "sc"]).filter(k => plOn(k) && !isLive(k) && !PZ[k]);   // 07.12: только её площадки   // 28.11: на паузе — не запускаем
  if (which === "pre") GO_UNTIL = Date.now() + 240000;
  if (keys.length) await pushScripts({ step1: keys.flatMap(k => GO_PAGES[k]) });    // перезагрузка нужных вкладок с включённым автозапуском
  await pushScripts();                                               // обычный набор (уже с GO_UNTIL), без перезагрузки
  if (which === "pre") {
    if (keys.includes("bc")) call("openTab", { url: "https://rf.bongamodels.com/", prefix: "https://rf.bongamodels.com/", pinned: true });
    const mv = /\/live\/cam\//.test(localStorage.go_mv || "") ? localStorage.go_mv : "https://www.manyvids.com/live/cam/secret_bad";   // старый go_mv мог быть dashboard
    if (keys.includes("mv")) call("openTab", { url: mv, prefix: "https://www.manyvids.com/live", pinned: true });      // любая уже открытая страница live — новую не плодим
  } else if (keys.includes("sc")) {
    const sc = "https://ru.mywebcamroom.com/start-broadcasting";     // её Stripchat — зеркало mywebcamroom (если её вкладка уже открыта — новую не открываем)
    call("openTab", { url: sc, prefix: "https://ru.mywebcamroom.com/", pinned: true });
  }
}
// 04.12 владелец: «эфир Кам4 — на ЕЁ ПК, не на моём». Помощник 2.1 умеет настоящий клик (chrome.debugger) — Cam4 включаем в её Chrome.
// Помощник ниже 2.1 — эфир Cam4 по-старому включает хаб (он смотрит её версию помощника и не дублирует).
const C4U = "https://ru4.cam4.com/broadcast";
// 09.12 16:2x ремонтник («⚠ Cam4: не открылась страница эфира» 15:56, 16:01): сайт уводит ru4.cam4.com/broadcast → www.cam4.com/broadcast,
// поиск вкладки по «ru4…*» её не находил → каждый раз новая вкладка и ложная ошибка. Ищем вкладку эфира на любом поддомене cam4.com.
const C4Q = "*://*.cam4.com/broadcast*", C4RE = "^https://[^/]*cam4\\.com/broadcast";
let C4GO = 0, C4OFF = 0, C4BUSY = false, C4SEEN = false, C4LT = Date.now();   // 05.12: было 0 → сразу после каждой перезагрузки панели (хаб ещё не ответил) c4Go перезагружал живую вкладку Cam4 = обрыв + перекидывание
const C4ENC = `(()=>{const c=[...document.querySelectorAll('div')].filter(e=>e.offsetParent&&/^External Encoder/.test((e.innerText||'').trim())).sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!c)return null;let p=c;for(let i=0;i<5&&p;i++){const x=[...p.querySelectorAll('button,[role=button]')].find(e=>e.offsetParent);if(x){x.scrollIntoView({block:'center'});const r=x.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}}p=p.parentElement}return null})()`;
// последняя видимая НЕзаблокированная кнопка «Перейти в онлайн трансляцию / Добавить и выйти в эфир» (в окне ниш она поверх серой); серая → {dis}
const C4BTN = `(()=>{const a=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&/перейти в онлайн|добавить и выйти/i.test(e.innerText||''));if(!a.length)return null;const b=a.filter(e=>!e.disabled).pop();if(!b)return {dis:true,t:'серая'};b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,t:b.innerText.trim()}})()`;
const c4Sleep = ms => new Promise(z => setTimeout(z, ms));
// 05.12 владелец: «Кам4 не перекидывай на эту вкладку — пусть сама грузится и жми сам, она сидит на одной странице». Всё в ФОНЕ:
// вкладка Cam4 не становится активной; отладчик держит её «в фокусе» и заставляет рисовать кадры (screencast) — иначе плеер в фоне не грузится и кнопка серая.
// Клики — настоящие, через тот же отладчик. Если за ~2 мин в фоне кнопка так и не ожила — один раз на 5–10 с показываем Cam4 и сразу возвращаем её вкладку.
async function c4Tab() { const t = await call("api", { fn: "tabs.query", args: [{ url: C4Q }] }); return Array.isArray(t) && t.length ? t[0] : null; }
const c4Dbg = (id, m, p) => call("api", { fn: "debugger.sendCommand", args: [{ tabId: id }, m, p || {}] }, 20000);
async function c4Find(id, code) { try { const r = await c4Dbg(id, "Runtime.evaluate", { expression: code, returnByValue: true }); return r && r.result ? r.result.value : null; } catch (e) { return null; } }
async function c4Click(id, p) { for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) await c4Dbg(id, "Input.dispatchMouseEvent", { type, x: p.x, y: p.y, button: "left", clickCount: 1 }); }
async function c4Go() {
  if (C4BUSY) return; C4BUSY = true; C4GO = Date.now();
  let id = null, att = false;
  try {
    let t = await c4Tab();
    if (t) { await call("api", { fn: "tabs.reload", args: [t.id] }); }                                   // старая страница эфира → свежая, вкладку НЕ активируем
    else { await call("api", { fn: "tabs.create", args: [{ url: C4U, pinned: true, active: false }] }); for (let k = 0; k < 6 && !t; k++) { await c4Sleep(1500); t = await c4Tab(); } }   // перенаправление на www — до ~9 с
    if (!t) return hint("⚠ Cam4: не открылась страница эфира");
    id = t.id; await c4Sleep(4000);
    try { await call("api", { fn: "debugger.attach", args: [{ tabId: id }, "1.3"] }); att = true;
      await c4Dbg(id, "Emulation.setFocusEmulationEnabled", { enabled: true });
      await c4Dbg(id, "Page.enable"); await c4Dbg(id, "Page.startScreencast", { format: "jpeg", quality: 5, maxWidth: 160, maxHeight: 90 });
    } catch (e) {}
    let ok = false, flashed = false;
    for (let i = 0; i < 50 && !ok; i++) {                        // ждём, пока кнопка оживёт (~30 сек «загрузка компонентов плеера»); экран выбора источника → External Encoder
      await c4Sleep(3000);
      if (!att) break;
      const p = await c4Find(id, C4BTN);
      if (p && !p.dis) { await c4Click(id, p); ok = true; break; }
      if (!p) { const e = await c4Find(id, C4ENC); if (e) await c4Click(id, e); }
      if (i === 40 && !flashed) {                                // 2 мин в фоне не ожила — на секунды показываем Cam4 и возвращаем её вкладку
        flashed = true;
        try { const cur = await call("api", { fn: "tabs.query", args: [{ active: true, windowId: t.windowId }] });
          await call("api", { fn: "tabs.update", args: [id, { active: true }] });
          for (let k = 0; k < 6 && !ok; k++) { await c4Sleep(2000); const q = await c4Find(id, C4BTN); if (q && !q.dis) { await c4Click(id, q); ok = true; } }
          if (Array.isArray(cur) && cur[0] && cur[0].id !== id) await call("api", { fn: "tabs.update", args: [cur[0].id, { active: true }] });
        } catch (e) {}
      }
    }
    if (!att && !ok) {                                           // отладчик не подключился (занят?) — старый путь кликом помощника, тоже без перекидывания
      for (let i = 0; i < 40 && !ok; i++) { await c4Sleep(3000); const r = await call("tclick", { prefix: C4U, re: C4RE, code: C4BTN }, 20000);
        if (r && r.ok) ok = true; else if (r && r.error === "кнопка не найдена") await call("tclick", { prefix: C4U, re: C4RE, code: C4ENC }, 20000); }
    }
    if (!ok) return hint("⚠ Cam4 сам в эфир не вышел — открой вкладку Cam4 и нажми «Перейти в онлайн трансляцию»");
    for (let i = 0; i < 8; i++) {                                // окно ниш → такая же кнопка «Перейти в онлайн трансляцию» (в окне, поверх серой)
      await c4Sleep(2500);
      if (att) { const p = await c4Find(id, C4BTN); if (p && !p.dis) { await c4Click(id, p); break; } }
      else { const r = await call("tclick", { prefix: C4U, re: C4RE, code: C4BTN }, 20000); if (r && r.ok) break; }
    }
    hint("✅ Cam4 в эфире");
  } finally {
    if (att) { try { await c4Dbg(id, "Page.stopScreencast"); } catch (e) {} try { await call("api", { fn: "debugger.detach", args: [{ tabId: id }] }); } catch (e) {} }
    C4BUSY = false;
  }
}
async function c4OwnWindow() {                                 // 04.12 владелец: «вкладку Кам4 закрепи и не передвигай» — оставляем в её окне закреплённой, только делаем активной
  try {
    const t = await call("api", { fn: "tabs.query", args: [{ url: C4Q }] }); if (!Array.isArray(t) || !t.length) return;
    const x = t[0];
    await call("api", { fn: "tabs.update", args: [x.id, { pinned: true, active: true }] });
    call("api", { fn: "windows.update", args: [x.windowId, { focused: true }] });
  } catch (e) {}
}
// владелец: её вкладка Cam4 закреплённая — её не трогаем (не открепляем, не закрываем), только выводим на передний план
async function c4Show(focus) {
  const t = await call("api", { fn: "tabs.query", args: [{ url: C4Q }] });
  if (!Array.isArray(t)) return false;
  if (!t.length) {                                             // эфир Cam4 идёт, а вкладки нет (закрыла) — открываем закреплённой: там чат, хаб через неё ставит цель и пишет в чат
    if (focus && isLive("c4") && !C4BUSY) await call("openTab", { url: C4U, prefix: C4U, pinned: true, focus: false });
    return false; }
  if (focus) { const x = t[0];
    await call("api", { fn: "tabs.update", args: [x.id, { active: true }] });
    call("api", { fn: "windows.update", args: [x.windowId, { focused: true }] }); }
  return true;
}
setInterval(async () => {
  if (!(HV >= 2.1) || PZ.c4) return;
  // 05.12 владелец «дрочит этот несчастный Кам4»: панель не видела эфир Cam4 и раз в 5 мин перезагружала его вкладку (= обрыв эфира). Хаб видит эфир — значит в эфире
  if (isLive("c4") || Date.now() - (window.HUBC4 || 0) < 90000) C4LT = Date.now(); else if (Date.now() - C4LT > 180000) C4SEEN = false;   // 04.12 владелец «вкладка Кам4 сама часто открывается»: статус мигал → вкладку дёргали; сбрасываем только после 3 мин без эфира
  // 09.12 ремонтник: sc шёл мимо сервера, а сервер на Cam4 ничего не слал → c4Go каждые 5 мин перезагружал/показывал вкладку Cam4 и писал «не вышел». Хаб знает, что поток на Cam4 не идёт (свежие сведения <5 мин) — не дёргаем
  const relC4 = !(window.HUBREL4 && Date.now() - window.HUBREL4.t < 300000 && !window.HUBREL4.c4);
  if (["cb", "sc", "bc"].some(isLive)) { C4OFF = 0; if (!isLive("c4") && relC4 && Date.now() - C4LT > 90000 && Date.now() - C4GO > 300000) c4Go(); /* только если Cam4 правда не в эфире 1,5 мин (не мигание статуса) — иначе перезагрузка вкладки рвала эфир */ else if (!C4BUSY && !C4SEEN && isLive("c4")) { C4SEEN = true; c4Show(false); /* 05.12: на вкладку Cam4 её НЕ перекидываем */ } return; }
  if (++C4OFF === 8 && !isLive("c4") && Date.now() - (window.HUBC4 || 0) > 90000) call("reload", { prefix: C4U });            // ~2 мин без эфира → страница эфира Cam4 в исходное состояние (вкладку оставляем)
}, 15000);
let LIVE_T = 0;
setInterval(() => {                                                 // через 60 сек после старта: какие сайты так и не увидели эфир
  if (!LIVE_T || Date.now() - LIVE_T < 60000) return; LIVE_T = 0;
  const off = ["cb", "sc"].filter(p => LIVE[p] && !LIVE[p].on && !PZ[p]).map(p => p === "cb" ? "Chaturbate" : "Stripchat");
  if (off.length) hint("⚠️ OBS шлёт, но " + off.join(" и ") + " эфир не видит. Открой страницу эфира и проверь, что там выбран OBS / внешний кодировщик и ключ совпадает");
}, 5000);
async function stopLive() { if (confirm("Закончить эфир?")) { await req("StopStream"); hint("Эфир закончен. Отдыхай 💜"); } }
const isPause = s => s === PAUSE || /^brb$/i.test(s || "");   // 25.11 владелец: «Пауза» = её сцена brb
// 25.11 владелец: на паузе звук выключен (микрофон и звук ПК), «Вернуться» — включаем обратно только то, что выключили мы
async function pauseMute(on) {
  try {
    if (on) { const l = await req("GetInputList"), done = [];
      for (const i of l.inputs || []) { if (!/wasapi|pulse|coreaudio|dshow_input|audio/i.test(i.inputKind || "")) continue;
        try { const m = await req("GetInputMute", { inputName: i.inputName }); if (!m.inputMuted) { await req("SetInputMute", { inputName: i.inputName, inputMuted: true }); done.push(i.inputName); } } catch (e) {} }
      localStorage.pauseMuted = JSON.stringify(done); }
    else { const done = JSON.parse(localStorage.pauseMuted || "[]");
      for (const n of done) { try { await req("SetInputMute", { inputName: n, inputMuted: false }); } catch (e) {} } localStorage.pauseMuted = "[]"; }
  } catch (e) {}
}
// лишняя сцена «Пауза» (её делала старая кнопка) — убираем, если есть brb и сейчас не на ней
let pauseClean = setInterval(async () => { try { const l = await req("GetSceneList"); if (!l.scenes) return; const s = await scene();
  if (!l.scenes.some(x => x.sceneName === PAUSE)) return clearInterval(pauseClean);
  if (l.scenes.some(x => /^brb$/i.test(x.sceneName)) && s !== PAUSE) { await req("RemoveScene", { sceneName: PAUSE }); clearInterval(pauseClean); } } catch (e) {} }, 15000);
async function pause() {
  const s = await scene();
  const l = await req("GetSceneList");
  if (isPause(s)) { await req("SetCurrentProgramScene", { sceneName: (prevScene && !isPause(prevScene) ? prevScene : null) || l.scenes.find(x => !isPause(x.sceneName)).sceneName }); await pauseMute(false); return; }
  const brb = l.scenes.find(x => /^brb$/i.test(x.sceneName));
  if (brb) { prevScene = s; await req("SetCurrentProgramScene", { sceneName: brb.sceneName }); await pauseMute(true); return; }
  if (!l.scenes.some(x => x.sceneName === PAUSE)) { await req("CreateScene", { sceneName: PAUSE });
    await req("CreateInput", { sceneName: PAUSE, inputName: "Пауза — текст", inputKind: "text_gdiplus_v3", inputSettings: { text: "Скоро вернусь 💋", font: { face: "Arial", size: 96, style: "Bold" } } }); }
  prevScene = s; await req("SetCurrentProgramScene", { sceneName: PAUSE });
}
// 27.11 владелец: «нажала REC — записалось и сразу у тебя», «музыку на эфире глушим — бери видео с эфира».
// REC: OBS пишет копию у неё на ПК, а бот сам пишет поток её эфира (Chaturbate, звук как у зрителей) — после «Остановить» видео уже у бота.
function recHub(on) { return fetch(HUB_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", rec: { on } }) }).catch(() => {}); }
// 28.11 владелец: «REC как у меня» — пишет только бот (поток её эфира с Chaturbate, со звуком), кнопка «⏹ STOP мм:сс» как в его консоли; OBS ничего не пишет
let HREC = { on: false, sec: 0, at: 0 }, HRECW = 0;
function recBtn() { const b = $("#b-rec"); if (!b) return; const sec = HREC.on ? HREC.sec + Math.round((Date.now() - HREC.at) / 1000) : 0;
  b.textContent = HRECW && Date.now() - HRECW < 8000 ? (HREC.on ? "сохраняю…" : "включаю…") : HREC.on ? "⏹ STOP " + String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0") : "⏺ REC";
  b.style.background = HREC.on ? "#e74c3c" : "#7a1f2b"; }
setInterval(recBtn, 1000);
async function rec() {
  const on = !HREC.on; HRECW = Date.now(); recBtn(); await recHub(on);
  if (on) { hint("⏺ Запись пошла — бот пишет твой эфир"); admEv("⏺ REC: бот пишет эфир"); }
  else { hint("⏹ Запись остановлена ✅ видео уже у бота. Короткое (до 1 мин) — в «🔒 Верификация», длинное — в «📸 Фото и видео»"); admEv("⏹ REC остановлена"); }
}
obs();

// ── помощник (расширение Kate Helper 1.x — исполнитель; вся логика тут, на сайте)
let port = null, RID = 0, HV = 0; const WAIT = {};   // 0 = ещё не знаем (первые секунды после открытия) — владельцу не пишем «помощник v1»
const SITES = [
  { id: "sc", file: "sites/sc.js", matches: ["https://*.stripchat.com/*", "https://*.mywebcamroom.com/*"] },
  { id: "cb", file: "sites/cb.js", matches: ["https://chaturbate.com/b/*", "https://*.chaturbate.com/b/*"] },
  { id: "lovense", file: "sites/lovense.js", matches: ["https://*.lovense.com/*"] },
  { id: "reddit", file: "sites/reddit.js", matches: ["https://www.reddit.com/*"] },   // 27.11: бот заполняет пост, она жмёт «Опубликовать»
  // автозапуск эфира на сайтах (любой помощник; GO_UNTIL вшивается в код)
  { id: "golive", go: 1, file: "sites/golive.js", matches: ["https://chaturbate.com/b/*", "https://*.chaturbate.com/b/*", "https://*.stripchat.com/*", "https://*.mywebcamroom.com/*", "https://*.bongamodels.com/*", "https://www.manyvids.com/*"] },
  { id: "golivem", minHV: 1.2, go: 1, file: "sites/golive_main.js", world: "MAIN", runAt: "document_start", matches: ["https://chaturbate.com/b/*", "https://*.chaturbate.com/b/*", "https://*.stripchat.com/*", "https://*.mywebcamroom.com/*"] },
  // значок 💋 на сайтах убран (21.11): всё управление Lovense — тут, в панели
];
const LOV_PAGE = "https://rugextension.lovense.com/cam-model/pages/settings/";   // cam_model (с _) = 404
function callLocal(op, data = {}, tmo = 15000) { return new Promise(r => { if (!port) return r({ error: "нет связи" }); const rid = ++RID; WAIT[rid] = r;
  port.postMessage({ op, rid, ...data }); setTimeout(() => { if (WAIT[rid]) { delete WAIT[rid]; r({ error: "timeout" }); } }, tmo); }); }
// ── 09.12 владелец «панель ей на телефоне/ПК, на сервере дубля не надо, сервер пусть общается с её панелью»: ОБЛАКО.
// Вкладки площадок живут на облачном ПК; её панель видит их как свои (id «c123»): команды → хаб → Помощник на сервере, сообщения скриптов площадок ← оттуда же.
// Её Chrome остаётся для панели, OBS, Lovense; её вкладки площадок в облачном режиме панель не трогает (их можно закрыть).
let CX_ON = false, CX_SEQ = 0, CX_RUN = 0;
// 09.12 ремонтник (Ж59): эфир LF — камера во вкладке. У облачного Chrome камеры нет → его вкладка LF вышибала её эфир (duplicated-session).
// CX_LF (от хаба h.cxlf) = у облака есть камера. Пока нет — LF остаётся в её Chrome (зеркало), как до облака; остальные площадки — в облаке.
let CX_LF = false;
const LF_HERE = /^https:\/\/(lf-mirror\.videorils\.workers\.dev|www\.loyalfans\.com)(\/|$)/i;
const lfHere = u => !CX_LF && LF_HERE.test(u || "");
function lfUrls() { const c = CX_ON && CX_LF;
  GOL.lf.url = c ? "https://www.loyalfans.com/broadcast" : "https://lf-mirror.videorils.workers.dev/broadcast"; GOL.lf.pre = c ? "https://www.loyalfans.com/" : "https://lf-mirror.videorils.workers.dev/";
  const m = document.getElementById("lf-mir"); if (m) m.style.display = c ? "none" : ""; }
async function lfEnsureHere() {                                 // облачный режим, у облака нет камеры: её вкладка зеркала LF должна быть открыта (не в эфире её ничего не трогаем)
  try { if (Object.values(LIVE || {}).some(x => x && x.on)) return;
    const ts = await callLocal("api", { fn: "tabs.query", args: [{}] }, 15000);
    if (Array.isArray(ts) && !ts.some(t => /^https:\/\/lf-mirror\.videorils\.workers\.dev\//.test(t.url || "")))
      await callLocal("openTab", { url: GOL.lf.url, prefix: GOL.lf.pre, pinned: true }, 15000);
  } catch (e) {} }
const CX_SITE = /^https:\/\/([^/]*\.)?(chaturbate\.com|stripchat\.com|mywebcamroom\.com|bongamodels\.com|manyvids\.com|cam4\.com|my\.club|modelshelperbot\.com|fansly\.com|rugextension\.lovense\.com|extension\.lovense\.com|loyalfans\.com|lf-mirror\.videorils\.workers\.dev)(\/|$)/i;   // 09.12: + LoyalFans (облако без зеркала)
const cxIsC = v => typeof v === "string" && /^c\d+$/.test(v);
const cxHasC = d => /"c\d+"/.test(JSON.stringify(d || {}));
async function cxCall(op, data = {}, tmo = 15000) {
  const rq = RQ_H; if (!rq) return { error: "хаб не на связи" };
  try { const j = await (await fetch(rq.url + "/cx/call?k=" + rq.k, { method: "POST", body: JSON.stringify({ op, ...data, tmo }), headers: { "content-type": "text/plain" }, signal: AbortSignal.timeout(tmo + 8000) })).json();
    return j.error ? { error: j.error } : j.res; } catch (e) { return { error: "облако: " + (e.message || e) }; }
}
function cxWhere(op, d) {                                       // "c" — облако, "l" — её Chrome, "b" — оба
  if (op === "scripts" || op === "push") return "c";        // 09.12: облако — автозапуск эфира/команды скриптам только на сервере (иначе её домашние MV/LF вышли бы в эфир вторыми)
  if (cxHasC(d)) return "c";
  if (op === "api") {
    const a0 = (d.args || [])[0];
    if (d.fn === "tabs.query") return "q";
    if (d.fn === "tabs.create" && a0 && CX_SITE.test(a0.url || "") && !lfHere(a0.url)) return "c";
    return "l";
  }
  if (["exec", "tclick", "reload", "openTab"].includes(op)) {
    const u = d.url || d.prefix || ""; if (u && CX_SITE.test(u) && !lfHere(u)) return "c";
    if (d.re) { try { const re = new RegExp(d.re); if (["https://chaturbate.com/b/", "https://stripchat.com/", "https://bongamodels.com/console", "https://www.manyvids.com/", "https://www.cam4.com/", "https://my.club/"].some(x => re.test(x))) return "c"; } catch (e) {} }
  }
  return "l";
}
async function call(op, data = {}, tmo = 15000) {
  if (!CX_ON) return callLocal(op, data, tmo);
  const w = cxWhere(op, data);
  if (w === "c") return cxCall(op, data, tmo);
  if (w === "b") { const [a, b] = await Promise.all([callLocal(op, data, tmo), cxCall(op, data, tmo)]); return a && !a.error ? a : b; }
  if (w === "q") {                                              // вкладки: её Chrome без площадок + облачные
    const [a, b] = await Promise.all([callLocal(op, data, tmo), cxCall(op, data, tmo)]);
    return [...(Array.isArray(a) ? a.filter(t => !CX_SITE.test(t.url || "") || lfHere(t.url)) : []), ...(Array.isArray(b) ? b.filter(t => !lfHere(t.url)) : [])];   // Ж59: LF без камеры в облаке — её вкладка
  }
  return callLocal(op, data, tmo);
}
async function cxLoop() {                                       // сообщения скриптов площадок с облака → как от её Помощника
  if (CX_RUN) return; CX_RUN = 1;
  while (CX_ON) {
    const rq = RQ_H; if (!rq) { await new Promise(z => setTimeout(z, 3000)); continue; }
    try { const j = await (await fetch(rq.url + "/cx/poll?k=" + rq.k + "&since=" + CX_SEQ, { cache: "no-store", signal: AbortSignal.timeout(30000) })).json();
      if (j.off) break; if (j.seq < CX_SEQ) CX_SEQ = 0;
      for (const m of j.msgs || []) { try { onExt(m); } catch (e) {} }
      CX_SEQ = j.seq || CX_SEQ;
    } catch (e) { await new Promise(z => setTimeout(z, 3000)); }
  }
  CX_RUN = 0;
}
async function cxSet(on) {
  if (on === CX_ON) return; CX_ON = on;
  // 09.12 владелец «в лоялс вошло без зеркала — убери кнопку зеркала»: в облаке LF — настоящий сайт на сервере, зеркало не нужно
  lfUrls();                                                     // Ж59: облачный адрес LF — только если у облака есть камера (CX_LF)
  admEv(on ? "☁️ облачный ПК включён: площадки работают на сервере" : "☁️ облачный ПК выключен: площадки снова в её Chrome");
  if (on) { cxLoop(); try { await pushScripts({ cloud: 1 }); } catch (e) {} }
}
async function hash(s) { return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join(""); }
const CODE = {};
async function pushScripts(o = {}) {
  // step1 = список адресов страниц эфира: все скрипты только на них + перезагрузка (только эти вкладки)
  const dom = u => u.split("/")[2].split(".").slice(-2).join(".");          // "https://*.stripchat.com/*", "https://*.mywebcamroom.com/*" → "stripchat.com"
  const list = (await Promise.all(SITES.filter(x => (x.minHV || 1) <= HV).map(async x => {
    const code = CODE[x.file] || (CODE[x.file] = await (await fetch(x.file + "?v=" + Date.now(), { cache: "no-store" })).text());
    const doms = x.matches.map(dom), m = o.step1 ? o.step1.filter(s => doms.includes(dom(s))) : x.matches;
    return { id: x.id, matches: m, allFrames: !!x.allFrames, world: x.world, runAt: x.runAt, code: (x.go ? "var GO_UNTIL=" + GO_UNTIL + ";\n" : "") + code };
  }))).filter(x => x.matches.length);
  if (o.step1) { const r = await call("scripts", { list, reload: true }); await call("set", { key: "scriptsHash", val: "" }); return r; }
  if (o.cloud) { const hc = await hash(JSON.stringify(list)); if (localStorage.cxScripts !== hc) { const r = await cxCall("scripts", { list, reload: true }, 30000); if (!r || !r.error) localStorage.cxScripts = hc; } return; }
  const h = await hash(JSON.stringify(list)), was = await call("get", { key: "scriptsHash" });
  if (h !== was) { const r = await call("scripts", { list, reload: false }); /* открытые вкладки НЕ перезагружаем — эфир/подтверждения */ if (!r.error) await call("set", { key: "scriptsHash", val: h }); }
  // 24.11: помощник поставили заново (его память пустая) — в уже открытые вкладки сайтов скрипты сами не попадут.
  // Вкладки не перезагружаем (эфир!) — вкалываем скрипты прямо в них, один раз на установку помощника.
  if (HV >= 2 && (await call("get", { key: "injOpen" })) !== "1") {
    const tabs = await call("api", { fn: "tabs.query", args: [{}] });
    if (Array.isArray(tabs)) {
      const rx = g => new RegExp("^" + g.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
      let n = 0;
      for (const s of list) for (const t of tabs) if (!t.discarded && s.matches.some(g => rx(g).test(t.url || ""))) {
        const r = await call("exec", { tab: t.id, allFrames: s.allFrames, world: s.world === "MAIN" ? "MAIN" : "USER_SCRIPT", code: s.code }, 20000); n++;
        if (r && r.error) admEv("скрипт " + s.id + " во вкладку не встал: " + r.error);
      }
      await call("set", { key: "injOpen", val: "1" }); admEv("🧩 скрипты сайтов вставлены в открытые вкладки: " + n);
    }
  }
}
function ext() {
  try { port = chrome.runtime.connect(EXT); } catch (e) { dot("ext", false, "не установлен"); return setTimeout(ext, 5000); }
  port.onMessage.addListener(m => { if (m.type === "res") { const f = WAIT[m.rid]; delete WAIT[m.rid]; f && f(m.res); } else if (!(CX_ON && (/^(cb|sc|bc|mv|mc|c4|mhb)$/.test(m.p || "") || (CX_LF && m.p === "lf")))) onExt(m); });   // Ж59: LF без камеры в облаке — её вкладка   // 09.12: облако — сообщения её домашних вкладок площадок не берём (ложный «эфир sc» с её ПК), площадки — с сервера
  port.onDisconnect.addListener(() => { port = null; dot("ext", false, "нет связи"); setTimeout(ext, 3000); });
  call("ping").then(async r => {
    if (r.error) return;
    lovense();
    if (!r.us) { dot("ext", false, "включи «Разрешить пользовательские скрипты»"); hint("⚙️ В chrome://extensions → Kate Helper → Сведения включи «Разрешить пользовательские скрипты» (Allow user scripts), потом обнови эту страницу"); return; }
    HV = parseFloat(r.v) || 1; dot("ext", true, "на связи v" + r.v); updLoad();
    if (HV < 2) admEv("🧩 у неё старый помощник v" + r.v + " — нужен 2.0 (один раз): workadult.pro/kate/helper.zip");
    if (await pinSelf()) return;
    pushScripts();
    if (!TABS_DONE) { TABS_DONE = 1; ensureTabs(); }
  });
}
let TABS_DONE = 0;
// 04.12 владелец: «сохрани её текущие вкладки и пусть сами открываются+закрепляются при каждом старте, на автомате».
// Закрепляем её вкладки площадок (Chrome сам восстановит их при перезапуске), гарантируем контент-площадки, свежим зеркало LoyalFans.
const PLAT_RE = /bongamodels\.com|chaturbate\.com|mywebcamroom\.com|stripchat\.com|manyvids\.com|cam4\.com|my\.club|lf-mirror\.videorils\.workers\.dev/;   // 04.12 владелец: Fansly из закреплённых убрать, Cam4 добавить
const domOf = u => (String(u || "").match(PLAT_RE) || [""])[0];
const KNOWN_TABS = { "manyvids.com": "https://www.manyvids.com/", "my.club": "https://my.club/" };
// 07.12 владелец «у неё 4 вкладки ManyVids — оставь одну»: рабочие вкладки заданий (MV Activity, бот CB, меню Бонги) НЕ закрепляем и не запоминаем —
// раньше ensureTabs закреплял их, а закреплённую рабочая логика не брала и открывала новую → копились. ManyVids держим ОДНУ.
const JOBU_RE = /^https:\/\/(www\.manyvids\.com\/Activity\/|chaturbate\.com\/(v2apps|photo_videos)\/|([^/]*\.)?bongamodels\.com\/chatbots\/)/;
const isJobTab = t => JOBU_RE.test(t.url || "") || (window.__rqpg && t.id === window.__rqpg);
async function ensureTabs() {
  if (CX_ON) { if (!CX_LF) lfEnsureHere(); return; }           // 09.12: облако — площадки живут на сервере, у неё только LF, пока у облака нет камеры (Ж59)
  let tabs = [];
  try { tabs = (await call("api", { fn: "tabs.query", args: [{}] })) || []; } catch (e) { return; }
  // 1) её текущие вкладки площадок — закрепить (чтобы Chrome сам их восстанавливал) и запомнить
  const cur = {};
  const mvT = tabs.filter(t => /^https:\/\/www\.manyvids\.com\//.test(t.url || ""));         // ManyVids — одна вкладка
  if (mvT.length > 1) {
    const keep = mvT.find(t => !isJobTab(t) && /\/live\/cam\//.test(t.url || "")) || mvT.find(t => !isJobTab(t) && t.pinned) || mvT.find(t => !isJobTab(t)) || mvT[0];
    for (const t of mvT) if (t.id !== keep.id && !(window.__rqpg && t.id === window.__rqpg && RQPG_BUSY)) { try { await call("api", { fn: "tabs.remove", args: [t.id] }); } catch (e) {} }
    tabs = tabs.filter(t => !mvT.includes(t) || t.id === keep.id);
  }
  for (const t of tabs) { const d = domOf(t.url); if (!d || isJobTab(t)) continue; cur[d] = (t.url || "").split("#")[0];
    if (!t.pinned) { try { await call("api", { fn: "tabs.update", args: [t.id, { pinned: true }] }); } catch (e) {} } }
  let saved = {}; try { saved = JSON.parse((await call("get", { key: "savedTabs" })) || "{}"); } catch (e) {}
  Object.assign(saved, cur);                                   // текущие перезаписывают сохранённые
  delete saved["fansly.com"];                                  // 04.12 владелец: Fansly больше не нужен — вкладку закрываем
  for (const x of tabs) if (/^https:\/\/([^/]*\.)?fansly\.com\//.test(x.url || "")) { try { await call("api", { fn: "tabs.remove", args: [x.id] }); } catch (e) {} }
  for (const d in KNOWN_TABS) if (!saved[d]) saved[d] = KNOWN_TABS[d];   // нужные площадки должны быть всегда
  try { await call("set", { key: "savedTabs", val: JSON.stringify(saved) }); } catch (e) {}
  // 2) дооткрыть+закрепить те, которых сейчас нет
  const open = new Set(Object.keys(cur));
  for (const d in saved) {
    if (open.has(d)) continue;
    let url = saved[d];
    if (/lf-mirror/.test(d)) {                                 // LoyalFans через зеркало — вход протухает, берём СВЕЖИЙ
      try { const r = await (await fetch("https://kate-hub.workadult.pro/lk/rd_lfmirror", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })).json(); if (r && r.url) url = r.url; } catch (e) {}
    }
    try { await call("openTab", { url, prefix: "https://" + d + "/", pinned: true }); } catch (e) {}
  }
}
// 24.11 владелец: раздел «Обновления» — ссылки на скачивание (список в updates.json на сайте, панель не трогаем)
let UPDS = [];
async function updLoad() { try { UPDS = (await (await fetch("updates.json?x=" + Date.now(), { cache: "no-store" })).json()).items || []; } catch (e) {}
  const h = UPDS.find(u => u.id === "helper"), need = h && HV && HV < parseFloat(h.ver);
  const s = document.getElementById("s-upd"); if (s) { s.textContent = need ? "есть новый помощник" : "всё актуально"; s.style.color = need ? "#ffb347" : ""; } }
function updOpen() {
  let o = document.getElementById("updbox");
  if (!o) { o = document.createElement("div"); o.id = "updbox"; o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center";
    o.onclick = e => { if (e.target === o) o.remove(); }; document.body.appendChild(o); }
  const rows = UPDS.map(u => {
    const cur = u.id === "helper" && HV ? `<div style="color:#9aa;font-size:13px">у тебя сейчас: v${HV}${HV >= parseFloat(u.ver) ? " ✅" : " — обнови"}</div>` : "";
    return `<div style="background:#2a2a2a;border-radius:10px;padding:12px;margin:8px 0"><b>${u.name}</b> v${u.ver}${cur}
      <div style="color:#bbb;font-size:13px;margin:6px 0">${u.note || ""}</div>
      <a href="${u.url}" download style="display:inline-block;background:#2e9e4f;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700">⬇️ Скачать</a>
      ${u.help ? ` <a href="${u.help}" target="_blank" style="color:#8cf;margin-left:10px">как поставить</a>` : ""}</div>`; }).join("") || "<div>пока нечего скачивать</div>";
  o.innerHTML = `<div style="background:#1b1b1b;color:#fff;border-radius:14px;padding:18px;width:min(520px,92vw);max-height:85vh;overflow:auto">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">⬇️ Обновления</b><button onclick="this.closest('#updbox').remove()">✕</button></div>
    <div style="color:#9aa;font-size:13px;margin-top:6px">Файл скачается в папку «Загрузки». Архив распакуй в C:\\KateHelper (не прямо на рабочий стол).</div>${rows}</div>`;
}
updLoad(); setInterval(updLoad, 10 * 60 * 1000);// Панель живёт в ЗАКРЕПЛЁННОЙ вкладке (после её закреплённых), адрес …/alicia/?pin=1. Открыли обычную — переносимся туда, эту гасим.
async function pinSelf() {
  if (/[?&]pin=1/.test(location.search)) return false;
  const r = await call("openTab", { url: "https://workadult.pro/kate/?pin=1", prefix: "https://workadult.pro/kate/?pin=1", pinned: true, focus: true });
  if (!r || r.error) return false;
  const last = setTimeout(() => {}, 0); for (let i = 0; i <= last; i++) { clearInterval(i); clearTimeout(i); }   // эта копия больше ничего не делает
  try { ws.onclose = null; ws.close(); } catch (e) {} try { port.disconnect(); } catch (e) {}
  document.body.innerHTML = '<div style="margin:auto;font-size:24px;text-align:center;padding:40px">📌 Панель открыта в закреплённой вкладке слева.<br><small style="color:#889">Эту вкладку можно закрыть.</small></div>';
  setTimeout(() => window.close(), 1500); return true;
}
// Lovense: расширение Lovense Cam Extension (включаем, если выключено) + игрушки через Lovense Remote/Connect на ПК
const LBASES = ["https://127-0-0-1.lovense.club:30010", "https://127.0.0.1:30010", "http://127.0.0.1:20010", "https://127-0-0-1.lovense.club:34568", "http://127.0.0.1:34567"];
let LOV = { sites: null };
async function lovense() {
  if (!port) return;
  const ex = await call("exts"); let le = Array.isArray(ex) ? ex.find(e => /lovense/i.test(e.name) && e.id !== EXT) : null;
  if (le) LOV.ext = le.id;
  if (le && !le.enabled) { await call("enableExt", { id: le.id }); le.enabled = true; }
  let toys = null;
  for (const b of LBASES) {
    const r = await call("fetch", { url: b + "/command", method: "POST", headers: { "content-type": "application/json", "X-platform": "Alicia" }, body: JSON.stringify({ command: "GetToys" }), timeout: 2500 });
    if (r.error || !r.text) continue;
    try { const j = JSON.parse(r.text); let t = (j.data || {}).toys || {}; if (typeof t === "string") t = JSON.parse(t || "{}");
      toys = Object.values(t).map(x => ({ name: x.nickName || x.name, on: String(x.status) === "1", battery: x.battery })); LOV.base = b; break; } catch (e) {}
  }
  if ((!toys || !toys.length) && LOV.toys && LOV.toys.length) toys = LOV.toys;
  const on = (toys || []).filter(x => x.on), have = (LOV.have || []).length;
  const txt = !le ? "нет расширения Lovense" : LOV.sites === 0 ? "в Lovense не добавлены сайты" : (LOV.sites != null && have < 4) ? "в Lovense сайтов " + have + " из 4" :
    on.length ? on.map(x => x.name + (x.battery != null ? " " + x.battery + "%" : "")).join(", ") : toys ? "игрушка не подключена" : "запусти Lovense Connect на ПК";
  dot("lov", !!le && on.length > 0 && (LOV.sites == null || have >= 4), txt + (have ? " · сайтов " + have + "/4" : ""));
}
setInterval(lovense, 15000);
function lovOpen() { call("openTab", { url: LOV_PAGE, prefix: "https://rugextension.lovense.com/", focus: true }); }
// Тест игрушки: короткая вибрация (+ толчки машины) через Lovense Connect на ПК, 3 сек.
async function lovCmd(action, timeSec, okMsg) {
  const bases = LOV.base ? [LOV.base, ...LBASES.filter(b => b !== LOV.base)] : LBASES;
  for (const b of bases) {
    const r = await call("fetch", { url: b + "/command", method: "POST", headers: { "content-type": "application/json", "X-platform": "Alicia" },
      body: JSON.stringify({ command: "Function", action, timeSec, apiVer: 1 }), timeout: 3000 });
    if (r.error || !r.text) continue;
    let j = {}; try { j = JSON.parse(r.text); } catch (e) {}
    LOV.base = b; return hint(String(j.code) === "200" || j.type === "OK" ? okMsg : "📳 Lovense ответил: " + esc(r.text.slice(0, 120)));
  }
  hint("📳 Не достучалась до Lovense Connect на ПК — он запущен?");
}
const lovTest = () => lovCmd("Vibrate:12,Thrusting:12", 3, "📳 Игрушка: тест отправлен ✅");
// ручная вибрация с панели: сила 0–20, держится 30 сек (или до «Стоп»)
const lovVib = n => n ? lovCmd("Vibrate:" + n + ",Thrusting:" + n, 30, "📳 Вибрация " + (n < 8 ? "слабо" : n < 16 ? "средне" : "сильно") + " — 30 сек (⏹ Стоп — выключить)")
  : lovCmd("Stop", 0, "⏹ Игрушка остановлена");
// Ссылка управления: Lovense делает её только внутри своего окна, а Chrome не пускает скрипты внутрь окна
// чужого расширения (проверено 20.11) и создание идёт через их фон, не через сайт. Поэтому просто открываем окно Lovense.
async function lovLink() {
  const url = LOV.ext ? `chrome-extension://${LOV.ext}/pages/chrome_popup.html` : "";
  const r = url ? await call("openTab", { url, prefix: url, focus: true }) : { error: 1 }; if (r.error) lovOpen();
  hint("🔗 Открыла Lovense — «Ссылка управления» → время → «Создать новую ссылку» → «Копировать» и отправь мемберу");
}
// 26.11 владелец: «undefined -При поддержке Chatbox» — служебка расширения Chatbox на Чатуре, не сообщение. Только его и её текст
const JUNK = /(undefined\s*)?-?\s*(При поддержке|Powered by|Supported by)\s*Chatbox|^\s*undefined\s*$/gi;
function onExt(m) {
  if ((m.type === "chat" || m.type === "pm") && m.text) { m.text = String(m.text).replace(JUNK, "").trim(); if (!m.text) return; }
  if (m.type === "chat" && m.p === "cb" && /^\d{1,2}\s*[ap]\.?m/i.test(String(m.text || "").trim())) return;   // 08.12 владелец «мусорные строки убирай»: превью лички Чатура «ник6:54 pmтекст» → ник «Tник6», текст «54 pm…» — не чат
  if (m.type === "chat" && m.p === "cb" && /^\d{1,2}$/.test(String(m.who || "").trim())) {   // 07.12 аудит: старый cb.js во вкладке — время «10:21 PM ник: …» давало ник «10» (бот отвечал «@10 …»)
    const t = String(m.text || "").replace(/^\d{2}(?::\d{2})?\s*(?:[AaPp]\.?[Mm]\.?)?\s+/, ""); let k;
    if ((k = /^(\S+)\s+tipped\s+(\d+)\s+tokens?(?:\s*--\s*(.+))?$/i.exec(t))) m = { type: "tip", p: "cb", who: k[1], tk: +k[2], what: (k[3] || "").trim() };
    else if ((k = /^([\w.\-]{2,40})\s*:\s*(.+)$/.exec(t)) && !/^\d+$/.test(k[1])) { m.who = k[1]; m.text = k[2].slice(0, 300); }
    else return;
  }
  if (m.type === "clinkres") {
    call("push", { ch: "badge", cmd: { type: "clink", url: m.url, err: m.err, min: m.min } });
    hint(m.url ? `🔗 Ссылка на ${m.min} мин: <b>${esc(m.url)}</b> — отправь мемберу` : "🔗 " + esc(m.err || "не вышло"));
  }
  if (m.type === "lovprobe") {
    const ifr = (m.iframes || []).length, info = `Lovense на ${esc(m.site)}: на странице ${m.dom}, в тени ${m.shadow}, во фреймах ${ifr}` +
      (m.sample && m.sample.length ? " · " + esc(m.sample.join(" ")) : "") + (ifr ? " · " + esc(m.iframes.join(" ")) : "");
    LOV.probe = info; setTimeout(() => hint("🔗 Открыла Lovense — «Ссылка управления» → «Создать новую ссылку» → «Копировать»<br><small style='font-size:13px;color:#aab'>🔎 " + info + "</small>"
      + (m.linkTxt ? "<br>Текущая ссылка: <b>" + esc(m.linkTxt) + "</b>" : "")), 300);
  }
  if (m.type === "badge") {
    if (m.act === "test") lovTest();
    else if (m.act === "link") lovLink();
    else if (m.act === "panel") call("openTab", { url: location.href, prefix: location.origin + location.pathname, focus: true });
  }
  if (m.type === "login") { dot(m.p, m.ok);
    if (m.p === "mv" && !m.ok) { $("#s-mv").textContent = "не вошла в аккаунт"; hint("🔑 ManyVids: ты не вошла в аккаунт — войди на вкладке ManyVids (логин Secret_bad), потом снова «Начать эфир»"); } }
  const NAME = { cb: "Chaturbate", sc: "Stripchat", bc: "Bonga", mv: "ManyVids" };
  if (m.type === "golog") {                                         // журнал запуска: последние 8 строк, не затираем
    GOLOG.push(new Date().toTimeString().slice(0, 8) + " " + NAME[m.p] + ": " + m.text); GOLOG.splice(0, GOLOG.length - 8);
    hint("▶ Запуск сайтов:<br><small style='font-size:15px'>" + GOLOG.map(esc).join("<br>") + "</small>");
  }
  // запоминаем только ManyVids (у Bonga 2-й шаг в консоли — её открывать напрямую нельзя)
  if (m.type === "golearn" && m.p === "mv" && /\/live\/cam\//.test(m.url || "")) localStorage.go_mv = m.url;
  if (m.type === "live") liveSet(m.p, "tab", m.on, m.st);
  if (m.type === "earn" && m.p === "mv") { if (ETK.mv && m.tk > ETK.mv) glowTip("mv"); ETK.mv = m.tk; showTot(); }
  if (m.type === "lovlog") hint("🎀 " + esc(m.text.replace(/^Lovense: /, "Lovense: ")));
  if (m.type === "lovsites") {
    LOV.sites = m.n; LOV.have = m.have || []; LOV.toys = m.toys || [];
    const miss = (m.need || []).filter(x => !LOV.have.includes(x));
    if (m.done) if (miss.length) hint("🎀 Lovense: не добавились " + miss.join(", ") + " — добавь вручную на странице Lovense"); else admEv("🎀 Lovense подключён ко всем 4 сайтам");   // 24.11 владелец: «всё ок» в подсказки не писать
    lovense();
  }
  if (m.type === "c2c") hint(m.ok ? "📷 Камера <b>" + esc(m.who) + "</b> открыта — окошко справа внизу на Бонге (тяни за верх, размер — за угол, ⧉ — поверх всех окон)" : "⚠ Камера " + esc(m.who) + " не открылась сама — на Бонге нажми его ник → «камера»");
  if (m.type === "tip" && m.p === "bc" && /^(кто-то|\d+ донатов)$/.test(m.who || "") && Date.now() - (window.BCCHAT_AT || 0) < 120000) return;   // 26.11: донаты Бонги уже идут строками чата с ником и пунктом меню — счётчик не дублирует
  if (m.type === "tip") { glowTip(m.p);
    if (!m.what && m.p === "sc" && +m.tk === 55) m.what = "секс-машина 1 мин (Lovense включает сама)";   // 23.11 владелец
    // 24.11: спецкоманды её Lovense (из её настроек): ровно эта сумма без пункта меню — реакция игрушки, а не «просто чаевые»
    const LOVTK = { 25: "Lovense: случайный уровень вибрации", 38: "Lovense: случайное время вибрации 10–50 сек", 100: "Lovense: землетрясение 20 сек", 120: "Lovense: фейерверк 22 сек", 160: "Lovense: волна 30 сек", 200: "Lovense: пульс 40 сек", 1000: "Lovense: очистить очередь", 5555: "Lovense: пауза игрушки 10 сек" };
    if (!m.what && ["sc", "cb", "bc"].includes(m.p)) m.what = LOVTK[+m.tk] || (+m.tk >= 55 && +m.tk <= 75 ? "Lovense: полный контроль игрушки 60 сек" : "");
    // 24.11 владелец: сумма = цена пункта ещё не значит, что он выбрал пункт (25 tk — может, просто чаевые). Пункт — только если сайт сам подписал.
    TOT[m.p] = (TOT[m.p] || 0) + m.tk; showTot(); const a = act(m.what);
    const LT = { id: "l" + Date.now() + Math.random(), at: Date.now(), t: nowT(), p: m.p, who: m.who, tk: m.tk, text: (m.what || "") + (a ? " 👉 " + a : ""), kind: "tip" };
    LOCALTIPS.push(LT); feedShow(null);
    if (m.what && !/[а-яё]/i.test(m.what) && /[^\s\d\p{P}\p{S}]{2}/u.test(m.what))   // 26.11 владелец «опять английские слова»: подпись доната — по-русски
      fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=" + encodeURIComponent(m.what)).then(r => r.json()).then(j => { const t = j[0].map(x => x[0]).join(""); if (t) { LT.text = t + (a ? " 👉 " + a : ""); feedShow(null); } }).catch(() => {});
    $("#wall").insertAdjacentHTML("afterbegin", `<div class="tip"><b>${esc(m.who)}</b> ${m.tk} tk · ${({ cb: "Chaturbate", sc: "Stripchat", bc: "Bongacams", mv: "ManyVids" })[m.p] || m.p}${m.what ? " — " + esc(m.what) : ""}${a ? "<br>👉 " + esc(a) : ""}</div>`);
    // 26.11 владелец: «как у меня — строкой с площадкой, без жёлтого окна и ОК»: донат только строкой в «Донаты и сообщения»
    // hint(`💰 <b>${esc(m.who)}</b> дал ${m.tk} tk <small>(${esc(PN4[m.p] || m.p)})</small><br>${m.what ? `<b style="color:#ffd24d">ЗА: ${esc(m.what)}</b>` : `<span style="color:#aaa">просто чаевые (не по меню)</span>`}${a ? "<br>👉 СДЕЛАЙ: " + esc(a) : ""}`);   // 26.11 владелец: «скажи спасибо» убрать — видно «просто чаевые» и достаточно
    if (a) { if (isC2C(m)) { PAIDQ.push({ p: m.p, who: m.who, tk: m.tk, what: m.what, act: a }); PAIDQ.splice(0, PAIDQ.length - 5); paidShow(); } ding(); PAIDBEEP = Date.now(); admEv("💰 оплатили по меню: " + m.who + " — " + m.what); }
  }
  if (m.type === "lovctl") lovCtl(m);
  if (m.type === "saidres") { const x = PRIVMSG.find(y => y.id === m.id); if (x) { x.st = m.ok ? "✓ ушло" : "⚠ " + (m.err || "не ушло"); privShowChat(); if (!m.ok) panErr("приват " + (PN_ERR[x.p] || x.p) + " — текст не ушёл", m.err || "не ушло"); } }
  if (m.type === "privreq") privShow(m.p, m.text);
  if (m.type === "privgone" && PRIVREQ === m.p) privHide();
  if (m.type === "private") SITEPV[m.p] = m.on ? Date.now() : 0;
  if (m.type === "private" && !m.on && PRIVLIVE[m.p] && Date.now() - (PVACC[m.p] || 0) < 25000) return;   // 08.12: только что приняла — сайт ещё не обновил статус
  if (m.type === "private" && m.on) delete PVACC[m.p];
  if (m.type === "private" && !!PRIVLIVE[m.p] === !!m.on) { if (!m.on) delete PRIVIGN[m.p]; return; }   // 06.12: сайты шлют состояние привата каждые 3–5 с — действуем только при смене
  if (m.type === "private") { if (!m.on && PRIVLIVE[m.p]) admEv("🔓 приват " + (PN4[m.p] || m.p) + " кончился — так говорит сам сайт с её компа"); if (!m.on) delete PRIVIGN[m.p]; if (!(m.on && PRIVIGN[m.p])) privOn(m.p, m.on); }   // PRIVIGN: она сама нажала «приват закончился» — старый сигнал «идёт» не слушаем, пока сайт не скажет «кончился»
  if (m.type === "probe") admEv("🔎 " + (NAME[m.p] || m.p) + " " + m.text);   // разведка — только в журнал владельца
  // 24.11: Dream Bot пишет «tipped for → пункт» на ЛЮБЫЕ чаевые с такой суммой — это не выбор зрителя. Пункт засчитываем,
  // только если в самих чаевых есть подпись (он выбрал пункт в окне чаевых) — это ловит обработчик "tip" выше.
  if (false && m.type === "menubuy" && m.who && m.what) {               // отключено 24.11 (см. выше)
    const a = act(m.what), lt = LOCALTIPS.slice().reverse().find(x => x.p === m.p && x.who === m.who && Date.now() - x.at < 120000);
    if (lt) lt.text = m.what + (a ? " 👉 " + a : ""); else LOCALTIPS.push({ id: "l" + Date.now() + Math.random(), at: Date.now(), t: nowT(), p: m.p, who: m.who, tk: 0, text: m.what + (a ? " 👉 " + a : ""), kind: "tip" });
    feedShow(null);
    PAIDQ.push({ p: m.p, who: m.who, tk: lt ? lt.tk : "", what: m.what, act: a || m.what }); PAIDQ.splice(0, PAIDQ.length - 5); paidShow(); ding(); PAIDBEEP = Date.now();
    hint(`💰 <b class="nm" data-p="${esc(m.p)}" data-who="${esc(m.who)}" title="открыть переписку" style="text-decoration:underline">${esc(m.who)}</b> оплатил «${esc(m.what)}»${a ? "<br>👉 " + esc(a) : ""}`); admEv("💰 оплатили по меню: " + m.who + " — " + m.what);
  }
  if (m.type === "saidres" && RSAYDONE.has(m.id)) { RSAID[m.id] = m.ok ? "ok" : (m.err || "не ушло"); }
  if (m.type === "saidres" && WSAY[m.id]) { WSAY[m.id].st = m.ok ? "✓ ушло" : "⚠ " + (m.err || "не ушло"); wallShow(true); if (!m.ok) panErr("ответ в чат " + (PN_ERR[WSAY[m.id].p] || WSAY[m.id].p || "") + " не ушёл", m.err || "не ушло"); }
  if (m.type === "chat" && m.text && m.who && !m.me && !/^notice$/i.test(m.who) && !/^_?(kittenmeow|secret_bad|sweet-cherry|kitten-meow)_?$/i.test(String(m.who).trim())) wallAdd(m);   // 27.11 владелец: её же строки в чате (бот → чат ушло) — не показывать, засоряет
  if (m.type === "users" && Array.isArray(m.list)) { ROOMU2[m.p] = { t: Date.now(), list: m.list.filter(x => x && x.who && !/\s/.test(String(x.who).trim()) && !/^(всего|итого|чаевые|приват|полный приват|групповой|групповой приват|чат-боты|чат боты|подглядки|подглядывание|баланс|потрачено.*|заработано.*|total|tips|private|full private|group|group show|chat ?bots|spy|peek|balance|tokens spent|spent|earned)$/i.test(String(x.who).trim())).slice(0, 300) };   /* 24.11: не строки статистики Бонги */ pplShow(); }   // 24.11: зрители с токенами из её вкладок → хабу
  if (m.type === "saidres" && RSAYDONE.has(m.id) && !WSAY[m.id]) admEv((m.ok ? "📣 бот написал в общий чат " : "⚠ не ушло в общий чат ") + (PN4[m.p] || m.p) + (m.err ? ": " + m.err : ""));
  if (m.type === "chat" && m.text && m.who && !m.me && !/^notice$/i.test(m.who)) {   // кто пишет в чате комнаты — хабу (бот знакомится с ними в личке)
    const k = m.p + "|" + m.who, o = ROOM[k] || {};
    ROOM[k] = { p: m.p, who: m.who, uid: m.uid || o.uid || "", lvl: Math.max(+m.lvl || 0, o.lvl || 0), text: String(m.text).slice(0, 200), t: Date.now(), n: (o.n || 0) + 1 }; pplShow();
    const ks = Object.keys(ROOM); if (ks.length > 120) ks.sort((x, y) => ROOM[x].t - ROOM[y].t).slice(0, ks.length - 120).forEach(x => delete ROOM[x]);
  }
  if (m.type === "chat" && m.text && PRIVLIVE[m.p] && m.p !== PSEL) { PUNREAD[m.p] = (PUNREAD[m.p] || 0) + 1; ding(); }
  // 24.11: Бонга — в привате он пишет в ЛИЧКУ (окошко в консоли), не в общий чат → golive шлёт type "pm"; в общий чат/бота НЕ идёт
  if (m.type === "pm" && m.text) { admSoon(); PRIVMSG.push({ p: m.p, who: m.who || "", me: !!m.me, text: "✉ " + String(m.text).slice(0, 400), t: new Date().toTimeString().slice(0, 5) }); PRIVMSG.splice(0, PRIVMSG.length - 150);
    if (!m.me) { if (m.p !== PSEL || FT !== "priv") PUNREAD[m.p] = (PUNREAD[m.p] || 0) + 1; ding(); if (!PRIVLIVE[m.p]) admEv("✉ " + (NAME[m.p] || m.p) + " личка " + (m.who || "") + ": " + String(m.text).slice(0, 120)); }
    if (FT === "priv") privShowChat(); }
  if (m.type === "chat" && m.text) { CHATBUF.push({ p: m.p, who: m.who || "", me: !!m.me, text: String(m.text).slice(0, 400), t: new Date().toTimeString().slice(0, 5), ts: Date.now() }); if (CHATBUF.length > 300) CHATBUF.splice(0, CHATBUF.length - 300); }   // 06.12 владелец «из привата Чатура долго доходят»: буфер её вкладки — при начале привата сразу показываем, не ждём хаб
  if (m.type === "chat" && m.text && !PRIVLIVE[m.p] && HUBWHO[m.p] && (m.who || "").toLowerCase() === HUBWHO[m.p]) { HUBPV[m.p] = 1; privOn(m.p, true); }   // пишет тот, кто у хаба в привате — значит приват уже идёт
  if (m.type === "chat" && m.text && PRIVLIVE[m.p]) { admSoon(); PRIVMSG.push({ p: m.p, who: m.who || "", me: !!m.me, text: String(m.text).slice(0, 400), t: new Date().toTimeString().slice(0, 5) }); PRIVMSG.splice(0, PRIVMSG.length - 150); if (FT === "priv") privShowChat(); }
  if (m.type === "chat" && m.text) {
    const box = $("#chat-" + m.p) || $("#chat-cb"); box.insertAdjacentHTML("afterbegin", `<div class="chat"><b>${esc(m.who)}</b>: ${esc(m.text)}</div>`);
    while (box.children.length > 80) box.lastChild.remove();
    // 26.11 владелец: «Скажи Hello …» убрано — уведомления только когда надо что-то показать/сделать
  }
}
if (window.chrome && chrome.runtime && chrome.runtime.connect) ext(); else dot("ext", false, "нужен Chrome с помощником");
// 24.11: личка через её браузер (помощник 2.0). Хаб даёт задание «сходи в API сайта» → выполняем в её уже открытой вкладке
// (Стрип/MV/Fansly/My.Club) тихо, без новых вкладок и кликов → итог обратно хабу. Нет 2.0 / нет вкладки — хаб всё делает по-старому.
let RQ_H = null;
const RQ_RE = [["sc", /^https:\/\/([^/]*\.)?(stripchat\.com|mywebcamroom\.com)\//], ["mv", /^https:\/\/www\.manyvids\.com\//], ["fs", /^https:\/\/fansly\.com\//], ["mc", /^https:\/\/my\.club\//], ["cb", /^https:\/\/([^/]*\.)?chaturbate\.com\//], ["bc", /^https:\/\/([^/]*\.)?bongamodels\.com\//], ["mhb", /^https:\/\/d\.modelshelperbot\.com\//], ["lov", /^https:\/\/rugextension\.lovense\.com\//], ["rd", /^https:\/\/(www|old|new)\.reddit\.com\//], ["lf", /^https:\/\/lf-mirror\.videorils\.workers\.dev\//], ["c4", /^https:\/\/[^/]*cam4\.com\//]];   /* 28.11: верификация в разделах Reddit — её вкладка reddit (вход только у неё) */   /* 26.11: настройки Lovense (Chatbox-переводчик) */   /* 24.11: mhb — проверка трат зрителя по нику (её вход в MHB) */   // cb/bc — только оплаты (отчёты API)
const rqSleep = ms => new Promise(r => setTimeout(r, ms));
/* 07.12 ремонтник (Ж8): итог задания уходил одним запросом без повтора — обрыв туннеля в эту секунду = итог потерян, хаб ждал 20–30 с
   («её браузер не ответил (взял задание)»). Теперь до 4 попыток (через 1, 3, 6 с) и таймаут 15 с; повтор безвреден — хаб берёт первый итог. */
async function rqPost(rq, d) {
  const b = JSON.stringify(d);
  for (const w of [0, 1000, 3000, 6000]) {
    if (w) await rqSleep(w);
    try { const r = await fetch(rq.url + "/rq/res?k=" + rq.k, { method: "POST", body: b, signal: AbortSignal.timeout(15000) }); if (r.ok || r.status === 403 || r.status === 400) return; } catch (e) {}
  }
}
const CBBOT_U = "https://chaturbate.com/v2apps/apps/f5d265d2-Dream-Bot---";   /* 05.12 владелец: Dream Bot Чатура включает ЕЁ браузер (не ПК владельца) */
const CBBOT_JS = "(async(on)=>{if(location.host!=='directory-v3-live.cb.dev')return null;const S=ms=>new Promise(r=>setTimeout(r,ms));const f=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===t);" +
  "for(let i=0;i<25&&!f('Start Bot')&&!f('Stop Bot');i++)await S(1000);if(!f('Start Bot')&&!f('Stop Bot'))return {err:'нет кнопки бота',btn:[...document.querySelectorAll('button')].map(b=>b.innerText.trim()).filter(Boolean).slice(0,25),u:location.href.slice(0,120)};const run=!!f('Stop Bot');if(run===on)return {running:run,was:1};" +
  "f(on?'Start Bot':'Stop Bot').click();await S(3000);if(!on)for(const t of ['Stop','Yes','Confirm','OK']){const x=f(t);if(x&&x.offsetParent){x.click();break}}" +
  "for(let i=0;i<12;i++){if(!!f('Stop Bot')===on)break;await S(1000)}return {running:!!f('Stop Bot')}})";
async function rqCbBot(job, rq) {
  let id = null, made = false;
  try {
    const q = await call("api", { fn: "tabs.query", args: [{ url: CBBOT_U + "*" }] });
    if (Array.isArray(q) && q.length) id = q[0].id;
    else { const n = await call("api", { fn: "tabs.create", args: [{ url: CBBOT_U, active: false }] }); id = n && n.id; made = true; await rqSleep(10000); }
    if (!id) return rqPost(rq, { id: job.id, ok: 0, err: "не открылась страница бота" });
    const r = await call("exec", { tab: id, world: "MAIN", allFrames: true, code: CBBOT_JS + "(" + (job.fx.on ? "true" : "false") + ")" }, 70000);
    const x = Array.isArray(r) ? r[0] : null, v = x && x.res ? x.res.find(y => y) : null;
    if (!v) return rqPost(rq, { id: job.id, ok: 0, err: (r && r.error) || (x && x.err) || "окно бота не ответило" });
    return rqPost(rq, { id: job.id, ok: 1, res: v });
  } catch (e) { return rqPost(rq, { id: job.id, ok: 0, err: String(e) }); }
  finally { if (made && id) call("api", { fn: "tabs.remove", args: [id] }); }
}
// 07.12 владелец «ManyVids плодится вкладками — оставь одну»: раньше на каждое задание открывалась новая вкладка и закрывалась в конце;
// панель перезагрузилась посреди задания — вкладка оставалась навсегда. Теперь ОДНА рабочая вкладка (не закреплённая), задания по очереди
// переходят в ней на нужную страницу; лишние такие же вкладки (сироты прошлых заданий) закрываем.
let RQPG_TAB = +(localStorage.rqpgTab || 0) || null, RQPG_Q = Promise.resolve();
async function rqPgTab(url) {
  if (RQPG_TAB) { let t = null; try { t = await call("api", { fn: "tabs.get", args: [RQPG_TAB] }); } catch (e) {} if (!t || t.error || !t.id) RQPG_TAB = null;
    else if (t.pinned) { try { await call("api", { fn: "tabs.update", args: [RQPG_TAB, { pinned: false }] }); } catch (e) {} } }
  const all = await call("api", { fn: "tabs.query", args: [{}] }), tabs = Array.isArray(all) ? all : [];
  const orph = tabs.filter(t => !t.active && JOBU_RE.test(t.url || "") && t.id !== RQPG_TAB);   // 07.12: и закреплённые сироты тоже
  if (!RQPG_TAB && orph.length) RQPG_TAB = orph.shift().id;                       // сирота прошлых заданий — берём её рабочей
  for (const t of orph) call("api", { fn: "tabs.remove", args: [t.id] });         // остальные такие же — закрываем
  let upd = null; if (RQPG_TAB) { try { upd = await call("api", { fn: "tabs.update", args: [RQPG_TAB, { url }] }); } catch (e) {} if (!upd || upd.error) RQPG_TAB = null; }
  if (!RQPG_TAB) { const n = await call("api", { fn: "tabs.create", args: [{ url, active: false }] }); RQPG_TAB = n && n.id; }
  localStorage.rqpgTab = RQPG_TAB || ""; window.__rqpg = RQPG_TAB; return RQPG_TAB;
}
// 07.12: задания кончились — через 30 с рабочую вкладку закрываем (чтобы не висела лишняя вкладка ManyVids)
var RQPG_BUSY = 0, RQPG_CLOSE = 0;   // var: ensureTabs читает раньше объявления
function rqPgDone() { clearTimeout(RQPG_CLOSE); RQPG_CLOSE = setTimeout(() => { if (RQPG_BUSY || !RQPG_TAB) return;
  const id = RQPG_TAB; RQPG_TAB = null; window.__rqpg = null; localStorage.rqpgTab = ""; call("api", { fn: "tabs.remove", args: [id] }); }, 30000); }
function rqPage(job, rq) { RQPG_BUSY++; clearTimeout(RQPG_CLOSE);
  const p = RQPG_Q.then(() => rqPage1(job, rq)).finally(() => { RQPG_BUSY--; if (!RQPG_BUSY) rqPgDone(); }); RQPG_Q = p.catch(() => {}); return p; }
async function rqPage1(job, rq) {                                  /* 05.12 владелец «всё к ней»: открыть страницу у неё в фоне, выполнить код (во всех фреймах) */
  try {
    const id = await rqPgTab(job.fx.url);
    if (!id) return rqPost(rq, { id: job.id, ok: 0, err: "не открылась страница" });
    await rqSleep(job.fx.wait || 8000);
    const r = await call("exec", { tab: id, world: "MAIN", allFrames: !!job.fx.frames, code: "(" + job.fx.code + ")(" + JSON.stringify(job.fx.arg ?? null) + ")" }, 80000);
    const x = Array.isArray(r) ? r[0] : null, v = x && x.res ? x.res.find(y => y != null) : null;
    if (v == null) return rqPost(rq, { id: job.id, ok: 0, err: (r && r.error) || (x && x.err) || "страница не ответила" });
    return rqPost(rq, { id: job.id, ok: 1, res: v });
  } catch (e) { return rqPost(rq, { id: job.id, ok: 0, err: String(e) }); }
}
async function rqRun(job, have, rq) {
  if (job.fx && job.fx.op === "cbbot") return rqCbBot(job, rq);
  if (job.fx && job.fx.op === "page") return rqPage(job, rq);
  if (job.fx && job.fx.op === "obssrv") { try {   // 08.12: перенос на новый сервер — в OBS меняем только адрес (старый → новый), только когда эфир не идёт
      const st = await req("GetStreamStatus"); if (st && st.outputActive) return rqPost(rq, { id: job.id, ok: 0, err: "идёт эфир — не трогаю" });
      const sv = await req("GetStreamServiceSettings"), ss = (sv && sv.streamServiceSettings) || {}, old = String(ss.server || "");
      if (!job.fx.set) return rqPost(rq, { id: job.id, ok: 1, res: JSON.stringify({ type: sv.streamServiceType, server: old }) });
      if (old.indexOf(job.fx.from) < 0) return rqPost(rq, { id: job.id, ok: 0, err: "в OBS другой адрес: " + old });
      await req("SetStreamServiceSettings", { streamServiceType: sv.streamServiceType, streamServiceSettings: { ...ss, server: old.split(job.fx.from).join(job.fx.to) } });
      const nv = await req("GetStreamServiceSettings"); admEv("📡 OBS переведён на новый сервер"); return rqPost(rq, { id: job.id, ok: 1, res: JSON.stringify({ was: old, now: (nv.streamServiceSettings || {}).server }) });
    } catch (e) { return rqPost(rq, { id: job.id, ok: 0, err: String(e) }); } }
  if (job.fx && job.fx.op === "tabexec") { try { const re = new RegExp(job.fx.re), t = await call("api", { fn: "tabs.query", args: [{}] }), x = (Array.isArray(t) ? t : []).find(y => re.test(y.url || "")); if (!x) return rqPost(rq, { id: job.id, ok: 0, err: "нет вкладки" }); const r = await call("exec", { tab: x.id, world: "MAIN", code: "(" + job.fx.code + ")()" }, 60000); const v = Array.isArray(r) && r[0] && r[0].res ? r[0].res.find(y => y != null) : null; return rqPost(rq, { id: job.id, ok: v != null ? 1 : 0, res: v, err: v == null ? JSON.stringify(r).slice(0, 300) : undefined }); } catch (e) { return rqPost(rq, { id: job.id, ok: 0, err: String(e) }); } }   // 08.12: проверка в уже открытой вкладке (без новых вкладок)
  if (job.fx && job.fx.op === "tabclose") { try { const re = new RegExp(job.fx.re), t = await call("api", { fn: "tabs.query", args: [{}] }), ids = (Array.isArray(t) ? t : []).filter(x => re.test(x.url || "")).map(x => x.id); if (ids.length) await call("api", { fn: "tabs.remove", args: [ids] }); return rqPost(rq, { id: job.id, ok: 1, res: ids.length }); } catch (e) { return rqPost(rq, { id: job.id, ok: 0, res: String(e) }); } }   // 08.12 владелец: закрыть лишние вкладки (кино и т.п.) по адресу
  if (job.fx && job.fx.op === "c4go") { const busy = C4BUSY; if (!busy) c4Go(); return rqPost(rq, { id: job.id, ok: 1, res: busy ? "уже включаю" : "включаю" }); }   // 06.12: вкладка Cam4 «Вы офлайн» (нет полей цели/чата) — хаб просит включить
  let tab = have[job.p];
  if (!tab) tab = await rqWake(job.p);   // 09.12 ремонтник (Ж55): вкладка есть, но Chrome её выгрузил (discarded) — оживляем, а не «нет вкладки»
  if (!tab) return rqPost(rq, { id: job.id, ok: 0, err: "нет открытой вкладки " + job.p });
  const FX = "async([u,h])=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{credentials:'include',headers:h||{},signal:c.signal});return [r.status,await r.text()]}finally{clearTimeout(t)}}";
  if (job.fx) { job.code = FX; job.arg = [job.fx.url, job.fx.headers || {}]; }      // простой запрос к сайту (хаб: fetch)
  const code = "(async()=>{try{const __f=(" + job.code + ");const __r=typeof __f==='function'?await __f(" + JSON.stringify(job.arg ?? null) + "):await __f;return {ok:1,r:__r}}catch(e){return {ok:0,e:String(e&&e.message||e)}}})()";
  const r = await call("exec", { tab, world: job.world === "USER_SCRIPT" ? "USER_SCRIPT" : "MAIN", code }, 35000);
  const x = Array.isArray(r) ? r[0] : null, v = x && x.res ? x.res[0] : null;
  if (!x || r.error || x.err || !v) return rqPost(rq, { id: job.id, ok: 0, err: (r && r.error) || (x && x.err) || "пустой ответ" });
  return rqPost(rq, v.ok ? { id: job.id, ok: 1, res: v.r } : { id: job.id, ok: 0, err: v.e });
}
/* 09.12 ремонтник (Главный №137 Ж55): «её браузер: нет открытой вкладки lf» ×7 (01:34–02:13), в тот же миг хаб видел вкладки без lf и mhb —
   Chrome выгружал (discarded) фоновые вкладки площадок, а список вкладок их пропускал. Теперь: выгруженную вкладку этой площадки
   перезагружаем (она и так «мёртвая») и ждём до 15 с; вкладкам площадок ставим autoDiscardable:false (как панели), чтобы не выгружались. */
const rqPlatRe = p => [...SAY_RE, ...RQ_RE].filter(x => x[0] === p).map(x => x[1]);
async function rqWake(p) { try {
  const ts = await call("api", { fn: "tabs.query", args: [{}] }); if (!Array.isArray(ts)) return null;
  const res = rqPlatRe(p), t = ts.find(x => !x.discarded && res.some(re => re.test(x.url || ""))) || ts.find(x => res.some(re => re.test(x.url || "")));
  if (!t) return null;
  if (t.discarded) { await call("api", { fn: "tabs.reload", args: [t.id] }); const end = Date.now() + 15000;
    while (Date.now() < end) { await rqSleep(700); const x = await call("api", { fn: "tabs.get", args: [t.id] }); if (x && !x.discarded && x.status === "complete") break; } }
  return t.id; } catch (e) { return null; } }
setInterval(async () => { if (HV < 2 || !port) return; try { const ts = await call("api", { fn: "tabs.query", args: [{}] }); if (!Array.isArray(ts)) return; const all = [...SAY_RE, ...RQ_RE].map(x => x[1]);
  for (const x of ts) if (x.autoDiscardable !== false && all.some(re => re.test(x.url || ""))) call("api", { fn: "tabs.update", args: [x.id, { autoDiscardable: false }] }); } catch (e) {} }, 60000);
let RQ_GEN = 0, RQ_BEAT = Date.now();
/* 07.12 ремонтник (Главный №112 Ж8): «её браузер не ответил (взял задание)» 21:45 и 22:01 — ровно после деплоев v257/v258: панель
   перезагружалась посреди задания, итог терялся. Теперь перед перезагрузкой (новая версия / команда хаба) новые задания не берём
   и ждём, пока взятые вернут итог (не дольше 90 с). */
let RQ_RUN = 0, RQ_TAKING = 0, RQ_DRAIN = 0;
function rqGo(job, have, rq) { RQ_RUN++; Promise.resolve().then(() => rqRun(job, have, rq)).catch(() => {}).finally(() => { RQ_RUN--; }); }
async function rqDrain() { RQ_DRAIN = Date.now(); const end = Date.now() + 90000; while ((RQ_RUN || RQ_TAKING) && Date.now() < end) await rqSleep(500); }
async function rqLoop(gen) {
  /* 05.12 владелец «у неё ничего не спит, а связь теряется»: запрос задания к хабу висел без таймаута (обрыв туннеля/перезапуск хаба) —
     оба цикла застревали навсегда до F5. Теперь: таймаут 35 с на запрос + сторож перезапускает циклы, если они молчат >100 с. */
  for (;;) {
    if (gen !== RQ_GEN) return;
    RQ_BEAT = Date.now();
    const rq = RQ_H;
    if (HV < 2 || !port || !rq || RQ_DRAIN) { await rqSleep(RQ_DRAIN ? 1000 : 3000); continue; }
    const tabs = await call("api", { fn: "tabs.query", args: [{}] }), have = {};
    if (!Array.isArray(tabs)) { await rqSleep(5000); continue; }
    for (const t of tabs) if (!t.discarded) for (const [p, re] of RQ_RE) if (!have[p] && re.test(t.url || "")) have[p] = t.id;
    for (const t of tabs) if (!t.discarded) for (const [p, re] of SAY_RE) if (re.test(t.url || "")) have[p] = t.id;   // 25.11: страница эфира важнее (общий чат); личке всё равно какая вкладка
    let j; const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 35000);
    RQ_TAKING++;
    try { j = await (await fetch(rq.url + "/rq/take?k=" + rq.k + "&hv=" + HV + "&tabs=" + Object.keys(have).join(","), { cache: "no-store", signal: ac.signal })).json(); }
    catch (e) { clearTimeout(tm); RQ_TAKING--; await rqSleep(5000); continue; }
    clearTimeout(tm);
    for (const job of j.jobs || []) rqGo(job, have, rq);                 // параллельно, не ждём (и в старом поколении — взятое выполняем)
    RQ_TAKING--;
    if (gen !== RQ_GEN) return;
    if (j.err) { await rqSleep(5000); continue; }
  }
}
function rqStart() { RQ_GEN++; RQ_BEAT = Date.now(); rqLoop(RQ_GEN); rqLoop(RQ_GEN); }
setInterval(() => { if (Date.now() - RQ_BEAT > 100000) rqStart(); }, 30000);
/* вкладку панели Chrome не выгружает и не замораживает: держим Web Lock + помощник ставит autoDiscardable:false */
try { navigator.locks && navigator.locks.request("alicia-panel-keepalive", () => new Promise(() => {})); } catch (e) {}
setInterval(async () => { if (HV < 2 || !port) return; try { const me = await call("api", { fn: "tabs.query", args: [{ url: location.origin + location.pathname + "*" }] });
  for (const x of (Array.isArray(me) ? me : [])) if (x.autoDiscardable !== false) call("api", { fn: "tabs.update", args: [x.id, { autoDiscardable: false }] }); } catch (e) {} }, 60000);
rqStart();   // 04.12: два ожидающих запроса — пока один забирает итог/вкладки, второй уже ждёт задание (без провалов по 5 с)

// ── сводка для админки владельца: раз в 15 сек что видно на панели (статусы, подсказки, донаты, чат, маленький кадр)
document.addEventListener("click", e => { const b = e.target.closest("button"); if (b) admEv("👆 нажала «" + b.textContent.trim() + "»"); }, true);
const ADM_URL = "https://kate-hub.workadult.pro/lk/her";
function admShot() { const im = CAMLIVE ? $("#camv") : $("#cam"), w = im.videoWidth || im.naturalWidth, h = im.videoHeight || im.naturalHeight; if (!w) return "";
  try { const c = document.createElement("canvas"); c.width = 320; c.height = Math.round(320 * h / w);
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.5); } catch (e) { return ""; } }
async function admSend() {
  const card = k => ({ on: ($("#d-" + k) || {}).className || "", t: (($("#t-" + k) || $("#s-" + k)) || {}).textContent || "" });
  const ev = ADM_EV.splice(0);
  const st = { w: "alicia-panel", obs: ok, obsTxt: $("#s-obs").textContent, stream: $("#st").textContent, ext: $("#s-ext").textContent, lov: $("#s-lov").textContent,
    sites: { cb: card("cb"), sc: card("sc"), bc: card("bc"), mv: card("mv"), lf: card("lf") }, room: Object.values(ROOM).filter(x => Date.now() - x.t < 3600000), bctips: BCT, roomu: Object.fromEntries(Object.entries(ROOMU2).filter(([k, v]) => Date.now() - v.t < 180000)), tot: { ...TOT, ...ETK }, live: LIVE, etk: ETK, c4v: { live: !!C4V.live, n: C4V.n, priv: !!C4V.priv, who: (C4V.who || []).length }, priv: PRIVLIVE, privmsg: PRIVMSG.slice(-60).map(m => ({ me: !!m.me, by: m.by || "", p: m.p, who: m.who || "", text: m.text, out: m.out || "", t: m.t, st: m.st || "" })), hint: $("#hint").innerText, golog: GOLOG.slice(),
    wall: [...document.querySelectorAll("#wall .tip")].slice(0, 15).map(e => e.innerText), chat: [...document.querySelectorAll("#rooms .chat")].slice(0, 25).map(e => e.innerText),
    shot: admShot(), events: ev, pv: PANEL_V, pz: PZ, outs: OUTS, mainsv: MAINSV, hv: HV, pc: PCINFO, tabs: PCTABS, rsaid: RSAID, lovctl: LOVCTL, ua: navigator.userAgent.slice(0, 80) };
  try { const r = await fetch(ADM_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(st), signal: AbortSignal.timeout(20000) }); if (!r.ok) throw 0; window.ADM_OK = Date.now(); }
  catch (e) { ADM_EV.unshift(...ev); }                               // не ушло — события отправим в следующий раз
}
// ── Lovense «Ссылка управления» идёт (окно Lovense на странице сайта) → полоска тут + в консоль владельца
let LOVCTL = null;
function lovCtl(m) {
  const el = $("#lovctl");
  if (m.gone || (!m.on && !m.code)) { if (LOVCTL) admEv("🎮 управление Lovense закончилось"); LOVCTL = null; el.style.display = "none"; return; }
  if (!LOVCTL && m.on) admEv("🎮 мембер управляет игрушкой (код " + (m.code || "?") + ")");
  LOVCTL = m; el.style.display = "flex";
  el.querySelector("span").innerHTML = (m.on ? "🎮 <b>Мембер управляет игрушкой</b>" : "🎮 Ссылка управления создана, ждём мембера") + (m.code ? " · код <b>" + esc(m.code) + "</b>" : "") +
    (m.timer ? " · ⏱ <b>" + esc(m.timer) + "</b>" : "") + (m.limit ? " · " + esc(m.limit) : "") + ((m.toys || []).length ? "<br><small>" + esc(m.toys.join(" · ")) + "</small>" : "");
}
async function lovStop() { if (!LOVCTL || !confirm("Закончить управление игрушкой?")) return;
  try { await fetch("https://kate-hub.workadult.pro/lk/pcmd?p=" + LOVCTL.p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", act: "lovstop" }) }); hint("⏳ Заканчиваю управление…"); } catch (e) {} }
// ── ПРИВАТ: запрос с сайта → большое окно тут; «Принять/Отклонить» уходит на сайт (golive.js нажмёт кнопку сам)
let PRIVREQW = {}, PRIVREQ = null, PRIVLIVE = {}, PORDER = [], PSEL = "", PUNREAD = {};
const PN4 = { cb: "Chaturbate", sc: "Stripchat", bc: "Bongacams", mv: "ManyVids", lf: "LoyalFans", c4: "Cam4" };
// 24.11 владелец: разные звуки — приват = «звонок телефона», сообщение от админа = противная сирена (слышно и с другой вкладки)
let ACX = null;
function acx() { try { if (!ACX) ACX = new AudioContext(); if (ACX.state === "suspended") ACX.resume(); } catch (e) {} return ACX; }
document.addEventListener("click", acx, true); document.addEventListener("keydown", acx, true);
function tone(a, f, t0, dur, vol, type) { const o = a.createOscillator(), g = a.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(a.destination);
  g.gain.setValueAtTime(vol, t0); g.gain.setValueAtTime(vol, t0 + dur * .8); g.gain.exponentialRampToValueAtTime(.001, t0 + dur); o.start(t0); o.stop(t0 + dur + .02); }
function privRing() { const a = acx(); if (!a) return; const t = a.currentTime;                    // «дзынь-дзынь» как телефон: 2 трели
  [0, 1.1].forEach(b => { for (let i = 0; i < 10; i++) { tone(a, 1000, t + b + i * .08, .07, .3); tone(a, 1250, t + b + i * .08 + .04, .04, .2); } }); }
function hmAlarm() { const a = acx(); if (!a) return; const t = a.currentTime;                      // противная сирена: низко-высоко, «пила», громко
  for (let i = 0; i < 6; i++) tone(a, i % 2 ? 1400 : 520, t + i * .22, .2, .45, "sawtooth"); }
let TFL = null; function titleFlash(on, txt) { clearInterval(TFL); if (!window.T0) window.T0 = document.title;
  if (!on) { document.title = window.T0; return; } let k = 0; TFL = setInterval(() => { document.title = (k++ % 2) ? txt : window.T0; }, 700); }
function sysNote(title, body) { if (HV >= 2 && port) { call("note", { title, text: body || "", sticky: true }); return; }   // помощник 2.0: уведомление Windows без разрешений браузера
  try { if (!("Notification" in window)) return;
  if (Notification.permission === "granted") { const n = new Notification(title, { body, requireInteraction: true, tag: "alicia-" + title }); n.onclick = () => { window.focus(); n.close(); }; }
  else if (Notification.permission !== "denied") Notification.requestPermission(); } catch (e) {} }
document.addEventListener("click", () => { try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission(); } catch (e) {} }, { once: true });
function ding() { try { const a = new AudioContext(); [880, 1175, 1568, 1175, 1568].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination);
  g.gain.setValueAtTime(.2, a.currentTime + i * .15); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + i * .15 + .14); o.start(a.currentTime + i * .15); o.stop(a.currentTime + i * .15 + .15); }); } catch (e) {} }
function privShow(p, text) {
  if (PRIVLIVE[p]) return;                                            // 25.11 владелец: приват уже идёт — не звоним и не кидаем уведомления
  if (PRIVREQ === p && Date.now() - (window.PRIVAT || 0) < 90000) { $("#privt").textContent = text || ""; return; }   // тот же запрос — одно уведомление, не три
  window.PRIVAT = Date.now(); { const w = String(text || "").trim().match(/^@?([\w.-]{3,40})\s/); if (w) PRIVREQW[p] = { who: w[1].toLowerCase(), at: Date.now() }; }   // 06.12: кто просит приват — расценки этому человеку
  PRIVREQ = p; $("#privp").textContent = PN4[p] || p; $("#privt").textContent = text || ""; $("#privst").textContent = ""; $("#priv").style.display = "flex"; privRing(); titleFlash(true, "🔒 ПРИВАТ!"); sysNote("🔒 Запрос привата", (PN4[p] || p) + " — зайди в панель");
  clearInterval(window.PRING); let n = 0; window.PRING = setInterval(() => { if (!PRIVREQ || ++n > 15) { titleFlash(false); return clearInterval(window.PRING); } privRing(); }, 2500);   // 23.11: звенит, пока не ответит (до ~40 сек)
  admEv("🔒 запрос привата на " + (PN4[p] || p) + ": " + (text || ""));
}
function privHide() { PRIVREQ = null; $("#priv").style.display = "none"; }
async function privAns(act) {
  if (!PRIVREQ) return; $("#privst").textContent = act === "accept" ? "⏳ принимаю на сайте…" : "⏳ отклоняю…";
  try { await fetch("https://kate-hub.workadult.pro/lk/pcmd?p=" + PRIVREQ, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", act }) }); }
  catch (e) { $("#privst").textContent = "⚠ нет связи — нажми на сайте"; return; }
  admEv(act === "accept" ? "🔒 приняла приват" : "🔒 отклонила приват"); setTimeout(privHide, 6000);
  if (act === "accept") { const p = PRIVREQ; PVACC[p] = Date.now(); setTimeout(() => { if (!PRIVLIVE[p]) privOn(p, true); }, 1500); }   // 08.12 владелец «приват на Чатуре в панели через 30 с» — сразу после «Принять»
}
const PRIVIGN = {}, PVACC = {};
// 08.12: начало текущего привата по площадке и сообщения прошлых приватов (хаб по выписке Чатура ещё пару минут считает, что в привате прошлый человек)
const PVSTART = {}, PVOLD = {};
const pvKey = m => m.p + "|" + (m.me ? 1 : 0) + "|" + String(m.text || "").slice(0, 40);
function privFresh(p) {
  PVSTART[p] = Date.now();
  const old = PVOLD[p] = new Set();   // старее прошлого привата отсекает время
  for (const m of PRIVMSG) if (m.p === p) old.add(pvKey(m));
  for (let i = PRIVMSG.length - 1; i >= 0; i--) if (PRIVMSG[i].p === p) PRIVMSG.splice(i, 1);
}
// сообщение хаба с временем «ЧЧ:ММ» раньше начала этого привата (с запасом 1 мин) — из прошлого
function pvBefore(p, t) {
  if (!PVSTART[p] || !/^\d{1,2}:\d{2}/.test(t || "")) return false;
  const d = new Date(PVSTART[p]), st = d.getHours() * 60 + d.getMinutes(), [h, mi] = String(t).split(":"), mm = (+h) * 60 + (+mi);
  const back = (st - mm + 1440) % 1440; return back >= 2 && back < 720;
}
// 08.12 владелец: «кнопку закончить приват самой» — команда странице сайта (golive.js жмёт «Покинуть приватное шоу» и подтверждение)
const PVSTOP = {};
async function privStop(p) {
  if (!PRIVLIVE[p] || !confirm("Закончить приват на " + (PN4[p] || p) + "?")) return;
  PVSTOP[p] = Date.now(); privBarDraw();
  try { await fetch("https://kate-hub.workadult.pro/lk/pcmd?p=" + p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", act: "endpriv" }) }); }
  catch (e) { delete PVSTOP[p]; privBarDraw(); admEv("⚠ нет связи — закончи приват на сайте"); return; }
  admEv("⏹ заканчиваю приват на " + (PN4[p] || p) + "…");
  setTimeout(() => { if (PVSTOP[p] && PRIVLIVE[p]) { delete PVSTOP[p]; privBarDraw(); admEv("⚠ " + (PN4[p] || p) + ": сайт не закончил приват за 15 с — нажми «Покинуть приватное шоу» на сайте"); } }, 15000);
}
function privEnd() { for (const k of Object.keys(PRIVLIVE)) if (PRIVLIVE[k]) { PRIVIGN[k] = 1; privOn(k, false); } admEv("🔓 сама закрыла приват кнопкой"); }   // 24.11 владелец: приват кончился, а панель не закрыла
// 08.12 владелец: кнопка «закончить приват» самой — в красной полосе привата
function privBarDraw() { const any = Object.keys(PRIVLIVE).filter(k => PRIVLIVE[k]);
  $("#privbar").style.display = any.length ? "block" : "none"; $("#privbar").innerHTML = "🔒 ИДЁТ ПРИВАТ — " + PORDER.map((k, i) => (PORDER.length > 1 ? (i + 1) + ") " : "") + PN4[k]).join(", ") + " · его сообщения и ответ — во вкладке «🔒 Приват» " +
    PORDER.map(k => `<button style="margin-left:10px;font-size:16px;padding:6px 14px;background:#fff;color:#c0182c;font-weight:800;border-radius:8px" ${PVSTOP[k] ? "disabled" : ""} onclick="privStop('${k}')">${PVSTOP[k] ? "⏳ заканчиваю…" : "⏹ Закончить приват" + (PORDER.length > 1 ? " " + (PN4[k] || k) : "")}</button>`).join(""); }
function privOn(p, on) {
  if (on && !(LIVE[p] && LIVE[p].on)) on = false;                    // 23.11: не в эфире на этой площадке — привата быть не может
  if (on && !PRIVLIVE[p]) privFresh(p);                             // 08.12 владелец: «приват с другим, а в окне старый диалог» — окно только про этот приват
  if (on && !PRIVLIVE[p]) {                                          // 06.12: приват начался — сразу показать, что он уже написал (из буфера её вкладки), а не ждать круг через хаб
    const key = m => m.p + "|" + (m.me ? 1 : 0) + "|" + (m.text || "").slice(0, 40), have = new Set(PRIVMSG.map(key)), w = (PRIVREQW[p] && Date.now() - PRIVREQW[p].at < 300000 ? PRIVREQW[p].who : "") || HUBWHO[p] || "";
    for (const x of CHATBUF) if (x.p === p && Date.now() - x.ts < 120000 && !x.me && (!w || (x.who || "").toLowerCase() === w) && !have.has(key(x)))   /* 08.12 владелец «в привате старое не удаляет»: её сообщения до привата (прайс в общий чат 20:24) больше не тянем */ { PRIVMSG.push({ ...x }); have.add(key(x)); }
  }
  const wasPv = !!PRIVLIVE[p];
  PRIVLIVE[p] = on; if (on && PRIVREQ === p) privHide();
  // 06.12 владелец «опять пришлось ей отправлять»: пауза 10 мин была на ВСЮ площадку — новый человек через минуту после прошлого привата расценки не получал.
  // Теперь пауза — на одного и того же человека (кто просил приват / кого видит хаб); неизвестно кто — пауза 90 с (сайт мигает «приват/не приват»).
  const _pw = (PRIVREQW[p] && Date.now() - PRIVREQW[p].at < 300000 ? PRIVREQW[p].who : "") || (HUBWHO[p] || "").toLowerCase(), _pk = p + "|" + (_pw || "?");
  if (on && !wasPv && PVHELLO[p] && Date.now() - (PVHSENT[_pk] || 0) > (_pw ? 600000 : 90000)) { PVHSENT[_pk] = Date.now(); PVHSENT[p] = Date.now(); sessionStorage.pvh = JSON.stringify(PVHSENT); setTimeout(() => privSay(PVHELLO[p], p, 1), 300); }   // 06.12 владелец: «приват включился — расценки человеку сразу», не ждём круг через хаб            // 25.11: приват начался — окно запроса убираем
  PORDER = PORDER.filter(k => k !== p && PRIVLIVE[k]); if (on) { PORDER.push(p); if (!PSEL || !PRIVLIVE[PSEL]) PSEL = p; } else if (PSEL === p) PSEL = PORDER[0] || "";   // 23.11: два привата сразу — «Приват 1/2»
  const any = Object.keys(PRIVLIVE).filter(k => PRIVLIVE[k]);
  if (!on) delete PVSTOP[p];
  privBarDraw();   // 26.11 владелец: «самому надо знать, когда закончится» — кнопку убрали, конец привата берём с сайта/хаба
  for (const k in PN4) { const b = $("#chat-" + k); if (b) b.style.outline = PRIVLIVE[k] ? "3px solid #e8364f" : ""; }
  $("#ft-priv").classList.toggle("live", any.length > 0); $("#ft-priv").textContent = any.length ? "🔒 Приват — идёт!" : "🔒 Приват";
  if (on && FT !== "priv") ftab("priv"); if (!any.length && FT === "priv") ftab("ppl"); if (FT === "priv") privShowChat();
  setTimeout(admSend, 300);                                         // хабу сразу: в привате бот молчит
  if (on) { ding(); admEv("🔒 приват идёт на " + (PN4[p] || p)); /* 06.12 владелец: окно «Приват на … — смотри его сообщения» не нужно и висело после привата — убрано */ }
}
// ── бот (работает на ПК владельца): галочки «авто» по площадкам + что он написал людям
const HUB_URL = "https://kate-hub.workadult.pro/lk/hub", PNAME = { cb: "Chaturbate", sc: "Stripchat", bc: "Bongacams", mv: "ManyVids", fs: "Fansly", lf: "LoyalFans" };
let AUTO_T = 0;
async function autoSet(p, on) { AUTO_T = Date.now(); admEv((on ? "🤖 включила" : "🤖 выключила") + " авто на " + PNAME[p]);
  try { await fetch(HUB_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", p, on }) }); } catch (e) {} }
// 09.12 владелец «зацепим Lovense к панели по-человечески»: облачный Lovense (их Server API) — игрушка через Lovense Remote на её телефоне, без ПК
async function lovClCall(path) { const rq = RQ_H; if (!rq) return { err: "хаб не на связи" };
  try { return await (await fetch(rq.url + path + (path.includes("?") ? "&" : "?") + "k=" + rq.k, { cache: "no-store", signal: AbortSignal.timeout(20000) })).json(); } catch (e) { return { err: String(e.message || e) }; } }
async function lovClQr() { const r = await lovClCall("/cx/lovqr"); if (!r.ok) return hint("⚠️ Lovense: " + esc(r.err || "не вышло"));
  $("#lovqri").src = r.qr; $("#lovqrc").textContent = r.code || ""; $("#lovqr").style.display = ""; hint("🔗 Введи код в Lovense Remote на ПК (или отсканируй картинку телефоном) — после этого игрушка будет слушаться сервер"); }
async function lovClTest() { const r = await lovClCall("/cx/lov?a=test&power=8&sec=3"); hint(r.ok ? "✅ Lovense через сервер: игрушка должна вибрировать 3 сек" : "⚠️ Lovense через сервер: " + esc((r.res && (r.res.message || r.res.code)) || r.err || "не вышло")); lovClSt(); }
async function lovClOn(on) { await lovClCall("/cx/lov?a=on&v=" + (on ? 1 : 0)); hint(on ? "☁️ Чаевые → игрушка теперь через сервер (по твоим уровням)" : "Чаевые через сервер выключены"); lovClSt(); }
async function lovClSt() { const r = await lovClCall("/cx/lov"); const e = $("#s-lovcl"), c = $("#a-lovcl"); if (!e) return;
  if (r.err) { e.textContent = " нет связи с хабом"; return; }
  const toys = (r.toys || []).map(t => t.name + (t.on ? "" : " (выкл)")).join(", ");
  e.textContent = r.mode === "api" && r.ok ? " подключено: " + (toys || "игрушек нет") : r.api_at ? " телефон подключён: " + (toys || "игрушек нет") : " не подключено";
  if (c) c.checked = r.mode === "api" && !!r.on; }
setTimeout(lovClSt, 4000); setInterval(lovClSt, 30000);
async function lfMirror(b) {                       // 08.12 владелец: «сам делал зеркало и переходил на ссылку без пароля/логина в этой же вкладке» — новых вкладок не открываем
  const o = b.textContent; b.textContent = "⏳"; b.disabled = true; hint("🪞 Обновляю вход LoyalFans в её вкладке… до 2 минут");
  try {
    const r = await (await fetch("https://kate-hub.workadult.pro/lk/rd_lfmirror?same=1", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })).json();
    if (r && r.ok) hint(r.st === "ok" ? "🪞 Вошла в LoyalFans заново — вкладка LF на странице эфира" : "🪞 Вход в LoyalFans в порядке — вкладка LF на странице эфира");
    else if (r && /нет её вкладки/.test(r.st || "")) { call("openTab", { url: GOL.lf.url, prefix: GOL.lf.pre, pinned: true }); hint("🪞 Открыла вкладку LoyalFans — если попросит вход, нажми 🪞 ещё раз"); }
    else hint("🪞 Не вышло: " + esc((r && r.st) || "")); }
  catch (e) { hint("🪞 Нет связи с хабом"); }
  finally { b.textContent = o; b.disabled = false; } }
// лента уведомлений (как у владельца в консоли): свежие сверху, новые мигают + короткий звук
const TIPW = { offlineTip: "чаевые вне эфира", videoUnlock: "купил видео", photoUnlock: "купил фото", privateTip: "чаевые в привате", private: "приват", spy: "подглядывал в привате", groupShow: "групповое шоу", ticketShow: "билет на шоу", subscription: "подписка", fanClub: "фан-клуб", tip: "" };
function tipWhat(w) { w = (w || "").trim().replace(/^к его словам в эфире:\s*«([\s\S]*?)»?$/, "💬 $1"); if (/^💬\s*(notice:|(подписаться\s*)?(подарил|tipped|sent)\s+\d+|ты подписан)/i.test(w) || /^💬\s*(присоединил\S* к|покинул\S*)\s.*приватн/i.test(w)) w = ""; if (!w) return ""; if (w.includes("👉")) return w; if (w in TIPW) return TIPW[w] || ""; if (/^(🔒|👀)/u.test(w) || /·\s*\d+\s*мин$|^(подглядыван|запись|приват|эксклюзив|групп)/iu.test(w)) return w; const a = act(w); return a ? w + " → " + a : w; }
let UNANS = {};   // 05.12 владелец: красный кружок — сколько чатов без ответа на площадке
let FEEDSEEN = null, LASTFEED = [], LOCALTIPS = [], FEEDTYPED = 0;
document.addEventListener("input", e => { if (e.target && e.target.closest && e.target.closest("#feed")) FEEDTYPED = Date.now(); }, true);
const nowT = () => new Date().toLocaleString("sv").slice(0, 16);
// 24.11 владелец: сообщения админа после «ОК» не теряются — остаются в ленте (храним на её ПК, переживают F5)
let HMLOG = []; try { HMLOG = JSON.parse(localStorage.hmlog || "[]"); } catch (e) {}
function hmLog(id, text, kind) {
  if (HMLOG.some(x => x.id === id)) return;
  HMLOG.push({ id, text: String(text || "").slice(0, 500), kind, ft: nowT() }); HMLOG = HMLOG.slice(-40);
  try { localStorage.hmlog = JSON.stringify(HMLOG); } catch (e) {}
}
function feedShow(l, force) {
  const el = $("#feed");
  // она пишет ответ — не перерисовываем. 29.11: раньше хватало забытой буквы в поле — лента вставала навсегда (не видно «ЗАКАЗ ОТПРАВЛЕН»);
  // теперь держим, только пока поле в фокусе или печатала меньше 2 мин назад
  if (!force && [...el.querySelectorAll("input")].some(i => i === document.activeElement || (i.value && Date.now() - (FEEDTYPED || 0) < 120000))) { if (l) LASTFEED = l; return; }
  if (l) LASTFEED = l; else if (!LOCALTIPS.length && !WALLMSG.length && !HMLOG.length) { el.innerHTML = '<div class="chat" style="color:#889">нет связи с компьютером бота</div>'; return; }
  // донаты с её страниц приходят сразу (LOCALTIPS); когда тот же донат придёт от бота — локальный убираем
  LOCALTIPS = LOCALTIPS.filter(x => Date.now() - x.at < 600000 && !LASTFEED.some(y => y.kind === "tip" && y.p === x.p && y.who === x.who && +y.tk === +x.tk));
  l = [...LASTFEED, ...LOCALTIPS].sort((a, b) => (a.t || "").localeCompare(b.t || "")).slice(-150);
  // 24.11 владелец: видно всё — что бот делает, кому пишет, кто оплатил, кто что хочет (раньше переписку бота прятали)
  l = l.filter(x => ["cb", "sc", "bc", "mv", "lf", "c4"].includes(x.p) && !/^(⚠|💰 дал|🧐)/.test(x.text || "") && !/одобри/.test(x.text || ""));
  { const q = s => ((s || "").match(/«([^»]+)»/) || [])[1] || "", hi = new Set(l.filter(x => /^👋/.test(x.text || "")).map(x => q(x.text)).filter(Boolean));   // 24.11: «✉️ написала ему» с тем же текстом, что «👋 познакомилась», — дубль
    l = l.filter(x => !(/^(✉️|📨) написала ему/.test(x.text || "") && hi.has(q(x.text)))); }
  // 08.12 владелец «по привату много уведомлений, а одной строкой не видно, сколько он был»: строка привата («🔒 … приват 19:38–19:45, 8 мин — закончен · 💝 чаевые +220 tk»)
  // уже считает его чаевые — отдельные строки его чаевых за время привата и «🔥 хочет в приват» прячем в неё (оплаты по меню 🎯 оставляем — их надо сделать)
  { const PV = l.filter(x => x.who && /^🔒 \S+ приват/.test(x.text || "")).map(x => { const d = String(x.t || "").slice(0, 10), m = /(\d\d:\d\d)[–-](\d\d:\d\d)/.exec(x.text || ""), g = /идёт с (\d\d:\d\d)/.exec(x.text || "");
      const a = m ? m[1] : g ? g[1] : ""; return a ? { p: x.p, w: String(x.who).toLowerCase(), a: d + " " + a, b: d + " " + (m ? m[2] : new Date().toTimeString().slice(0, 5)) } : null; }).filter(Boolean);
    const inPv = x => PV.some(v => v.p === x.p && v.w === String(x.who || "").toLowerCase() && String(x.t || "").slice(0, 16) >= v.a && String(x.t || "").slice(0, 16) <= v.b);
    if (PV.length) l = l.filter(x => !(inPv(x) && ((x.kind === "tip" && !/^🎯/.test(x.text || "")) || /^🔥/.test(x.text || "")))); }
  const seen = new Set(FEEDSEEN || []), fresh = FEEDSEEN && l.some(x => !seen.has(x.id));
  if (FEEDSEEN) { const ph = l.filter(x => !seen.has(x.id) && /^🔥/.test(x.text || "") && Date.now() - new Date(String(x.t || "").replace(" ", "T")) < 600000 && LIVE[x.p] && LIVE[x.p].on).pop(); if (ph) hint(`<b class="nm" data-p="${esc(ph.p)}" data-who="${esc(ph.who)}" title="открыть переписку" style="text-decoration:underline">${esc(ph.who)}</b> <small>(${esc(PNAME[ph.p] || ph.p)})</small><br>${esc(ph.text)}`); }   // 23.11: приват-подсказки — крупно в «Подсказки»; 07.12 владелец: не в эфире — в приват не зовём, старые (>10 мин) не всплывают
  const WANTRE = /хочу|хочешь|покаж|можешь|сделай|сколько|цена|приват|пвт|кастом|видео|want|show|can you|could you|will you|how much|price|pvt|private|custom|video|let me see|do you do|please|плиз|пожалуйста/i;   // 05.12: как у владельца — из чатов только тот, кто с токенами и чего-то хочет
  const NOACT = /просто так|чаев|вибрац|игрушк|lovense|lush|к его словам|подписа|подписк|фан-клуб|fan ?club|любов|follow|купил видео|купил фото|подглядывал|групповое шоу|билет на шоу|^приват$/i;
  const one = (x, n) => {
    // 05.12 владелец: «оплаченное выделяй, как на площадке, чтоб в глаза бросалось — что ОПЛАЧЕНО, а не просто просит; выигрыши в играх — тоже»
    const tw = x.kind === "tip" ? tipWhat(x.text) : "", game = /выигр|выиграл|won\b|winner|prize|приз|колес|wheel|jackpot|джекпот|лотер|lottery|рулетк|roulette|dice|кубик/i.test(x.text || "");
    const paidAct = x.kind === "tip" && +x.tk >= 10 && !/^I want you/i.test(x.text || "") && tw && /→|👉|^🎯/.test(tw) && (/^🎯/.test(tw) || !NOACT.test(tw + " " + (x.text || "")));   // 05.12 владелец: простые чаевые/вибрация/подписка — делать нечего, не выделять
    const cls = /^(🤖|📨|✍️|✉️)/.test(x.text) ? "bot" : game && (x.kind === "tip" || x.kind === "pay") ? "game" : paidAct ? "paidact" : x.kind === "pay" || x.kind === "whale" ? "pay" : x.kind === "tip" ? "tipx" : x.kind === "ask" ? "ask" : "";
    const lab = cls === "game" ? `<span class="badge bg-game">🎰 ВЫИГРАЛ — СДЕЛАЙ</span>` : cls === "paidact" ? `<span class="badge bg-paid">✅ ОПЛАЧЕНО</span>` : cls === "ask" ? `<span class="badge bg-ask">🙏 просит · не оплачено</span>` : /купил[аи]? (видео|фото)|video ?unlock|photo ?unlock|bought .*video/i.test(tw + " " + (x.text || "")) ? `<span class="badge bg-vid">🎬 ${/фото|photo/i.test(tw + " " + (x.text || "")) ? "КУПИЛ ФОТО" : "КУПИЛ ВИДЕО"}</span>` : "";   // 05.12 владелец: купленное видео — пометка, не вся строка
    // 07.12 владелец: порядок — площадка, токены, «КУПИЛ ВИДЕО», ник; слова «купил видео» второй раз не писать
    const buy = /купил[аи]? (видео|фото)|video ?unlock|photo ?unlock|bought .*video/i.test(tw + " " + (x.text || "")) && cls !== "game";
    const lab2 = buy ? `<span class="badge bg-vid">🎬 ${/фото|photo/i.test(tw + " " + (x.text || "")) ? "КУПИЛ ФОТО" : "КУПИЛ ВИДЕО"}</span>` : lab;
    const txt = x.kind === "tip" ? (buy ? tw.replace(/^🎯\s*/, "").replace(/(🎬\s*)?купил[аи]? (видео|фото)\s*/i, "").replace(/^«(.*)»$/, "$1").trim() : tw) : feedRu(x.text);
    return `<div class="nf ${cls} ${FEEDSEEN && !seen.has(x.id) ? "newx" : ""}"><span class="pf pf-${esc(x.p)}">${esc(PNAME[x.p] || x.p)}</span>${x.kind === "tip" ? `<span class="tkn">${n > 1 ? n + "× " : ""}${+x.tk || 0} tk</span>` : ""}${lab2}<span class="wh" data-p="${esc(x.p)}" data-who="${esc(x.who)}" title="открыть переписку / написать">${esc(x.who)}</span>` +
      `<span class="tx" title="${esc(x.text)}">${esc(txt)}</span><span class="tm">${esc((x.t || "").slice(11, 16))}</span></div>`; };
  if (FT === "pay") l = l.filter(x => x.kind === "tip" || x.kind === "pay");
  // 05.12 владелец: «что он просит — всем похуй, бот сам разводит; видно только оплаты, и если зашёл кит — подсказывать»
  l = l.filter(x => x.kind === "tip" || x.kind === "pay" || (/^(🎯|🔥)/.test(x.text || "") && !/поставил цель/.test(x.text || "")) || /выигр|won\b|winner|jackpot|джекпот/i.test(x.text || ""));
  const hmOne = x => `<div class="nf" style="background:${x.kind === "rep" ? "#1d2a44" : "#4a1020"};border:2px solid ${x.kind === "rep" ? "#4a6fb3" : "#e8364f"}"><span class="wh" style="color:#fff;cursor:default">${x.kind === "rep" ? "💬 ты → админу" : "✉️ Админ"}</span><span class="tx">${esc(x.text)}</span><span class="tm">${esc((x.ft || "").slice(11, 16))}</span></div>`;
  // 24.11 владелец: «Подарил 1 Токен!» из чата сайта — это донат, он и так есть строкой доната; одинаковые подряд — одной строкой «N×»
  const SYS = /^\s*(notice:|(подписаться\s*)?(подарил[аи]?|tipped|sent|отправил[аи]?)\s+\d+\s*(токен|token|tk|tkn))/i;   // + «Подписаться Подарил 10 Токенов!», «Notice: …» — служебные строки Бонги
  const all0 = [...l.map(x => ({ k: x.t || "", s: x.p + "|" + x.who + "|" + (x.kind === "tip" ? "tip" + x.tk + (x.text || "") : x.text), h: n => one(x, n) })),
    ...WALLMSG.filter(x => !x.me && (!!winOf(x) || ((+x.lvl || 0) >= 1 && WANTRE.test((x.ru || "") + " " + (x.text || ""))))).map(x => ({ k: x.ft || "", s: x.me ? "" : "w|" + x.p + "|" + x.who + "|" + (x.ru || x.text), h: n => wallOne(x, n) })),
    ...HMLOG.map(x => ({ k: x.ft || "", s: "", h: () => hmOne(x) }))].sort((a, b) => a.k.localeCompare(b.k)).slice(-250);
  const all = []; for (const y of all0) { const z = all[all.length - 1]; if (z && y.s && z.s === y.s && (y.k || "").slice(0, 15) === (z.k || "").slice(0, 15)) { z.n = (z.n || 1) + 1; z.k = y.k; continue; } all.push(y); }
  el.innerHTML = all.slice(-200).reverse().map(x => x.h(x.n || 1)).join("") || '<div class="chat" style="color:#667">пока тихо — тут будут донаты, сообщения из чатов, что бот написал и сообщения админа</div>';
  try { linkNicks(el); } catch (e) {}   // 08.12: ники в текстах ленты — ссылки на переписку
  if (fresh) { try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination);
    g.gain.setValueAtTime(.15, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .25); o.start(); o.stop(a.currentTime + .25); } catch (e) {} }
  FEEDSEEN = l.map(x => x.id);
}
let DMHOLD = 0, DMS = [];
async function dmSend(i) {
  const c = DMS[i], inp = $("#dmi" + i), text = (inp && inp.value || "").trim(); if (!c || !text) return;
  inp.disabled = true;
  try { await fetch(HUB_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", send: { p: c.p, cid: c.cid, who: c.who, text } }) });
    inp.value = ""; inp.placeholder = "✅ отправлено — уйдёт через ~10 сек"; admEv("✍️ ответила " + c.who + ": " + text); } catch (e) { inp.placeholder = "⚠ нет связи"; }
  inp.disabled = false; DMHOLD = 0;
}
let HUBAT = 0, HUBLP = false, ADMT = 0;
function admSoon() { if (!ADMT) ADMT = setTimeout(() => { ADMT = 0; admSend(); }, 700); }
async function hubSync() {
  let j; HUBLP = false; try { j = await (await fetch(HUB_URL + (HUBAT ? "?w=" + HUBAT : ""), { cache: "no-store", signal: AbortSignal.timeout(30000) })).json(); HUBLP = !!j.lp; if (j.hub && j.hub.at) HUBAT = j.hub.at; window.HUB_OK = Date.now(); } catch (e) { return; }   // 05.12: без таймаута зависший запрос навсегда останавливал связь с хабом
  const h = j.hub || {}, alive = !!h.at && j.now - h.at < 60000;   // 07.12 аудит: hub=null (хаб только что стартовал) — h.fsv падал TypeError
  if (h.fsv) FSV = h.fsv;
  if (h.c4v) C4V = h.c4v;
  RQ_H = alive && h.rq && h.rq.url ? h.rq : null;
  if (alive && h.cx != null && !!h.cxlf !== CX_LF) { CX_LF = !!h.cxlf; lfUrls(); if (CX_ON && !CX_LF) lfEnsureHere(); }   // 09.12 Ж59: LF в облаке только с камерой
  if (alive && h.cx != null) cxSet((!!h.cx || /[?&]cx=1/.test(location.search)) && !!RQ_H);   // ?cx=1 — проверка облака в отдельной вкладке
  CLOUDK = alive && h.cloudk ? h.cloudk : CLOUDK; if ($("#cloudpl")) $("#cloudpl").style.display = CLOUDK && RQ_H ? "" : "none";
  feedShow(alive ? h.feed || [] : null);
  // 05.12 владелец: «сам перезагружай её страницу после изменений» — хаб/админ ставит rl, панель перезагружается (не в привате и не при загрузке кастома)
  if (alive && h.rl && h.rl > +(localStorage.rlDone || 0) && !Object.values(PRIVLIVE).some(Boolean) && !Object.keys(CUP).length) { localStorage.rlDone = h.rl; await rqDrain(); admEv("🔄 панель перезагружена по команде"); try { await admSend(); } catch (e) {} location.reload(); return; }   // 07.12 Ж8: сначала дождаться взятых заданий
  if (alive && h.unans) { UNANS = h.unans; }
  if (alive) { if (h.tipmenu) { TIPMENU = h.tipmenu; try { localStorage.tipmenu = JSON.stringify(TIPMENU); } catch (e) {} } CUSTS = h.customs || []; custRender(); typeShow((h.typing || []).filter(t => !TYPEDONE.has(t.id))); hmShow(h.msgs || []); } else typeShow([]);
  if (alive) faqBadge(h.faq_n || 0, Object.values(h.live_on || {}).some(Boolean));
  if (alive) rdShow(h.rd || null);
  if (alive) hubPriv(h.hubpriv || {}, h.hubprivmsg || []);
  // 29.11 владелец «в привате не отправляет то, что решили писать»: psay шёл ДО hubPriv → приват ещё не отмечен → «писать некуда», сообщение терялось
  if (h.pvhello) PVHELLO = h.pvhello;
  if (alive) for (const x of h.psay || []) if (!PSAYDONE.has(x.id)) { PSAYDONE.add(x.id); if (Date.now() - (PVHSENT[x.p] || 0) < 180000 && /tk\/min|\/мин|tk\/мин/i.test(x.text || "")) continue; privSay(x.text, x.p, 1); }   // 06.12: расценки панель уже отправила сама — дубль от хаба не шлём
  if (alive && h.rec2 && h.rec2.ok !== false) { const was = HREC.on; HREC = { on: !!h.rec2.on, sec: h.rec2.sec || 0, at: Date.now() }; if (was !== HREC.on) HRECW = 0; recBtn(); }
  if (alive && h.livem) lbatShow(h.livem);
  if (alive && Array.isArray(h.pplats)) pplatsApply(h.pplats);   // 07.12 владелец: площадки модели выбирает админ у себя в консоли
  if (alive && h.today) { ETK.bc = h.today.bc || 0; ETK.bcl = h.ltk ? h.ltk.bc || 0 : null; showTot(); }
  // её вкладка сайта молчит (закрыта / скрипт не подцепился) → статус эфира от хаба (он сам спрашивает сайты)
  if (alive) for (const k of ["mv", "sc", "cb", "bc", "fs", "lf", "c4"]) liveSet(k, "hub", !!(h.live_on || {})[k], "hub");
  if (alive && h.rel4) window.HUBREL4 = { c4: !!h.rel4.c4, t: Date.now() };   // 09.12: шлёт ли сервер поток на Cam4 (без этого кнопка эфира Cam4 не оживёт)
  if (alive && (h.live_on || {}).c4) window.HUBC4 = Date.now();   // 05.12: хаб видит Cam4 в эфире (по API Cam4) — вкладку Cam4 не трогаем
  if (alive && h.lfusd != null) { ETK.lf = +h.lfusd || 0; ETK.lfd = +h.lfday || 0; showTot(); }   // 08.12 владелец: LoyalFans — сколько пришло за эфир
  if (alive && h.ltk) { ETK.fs = h.ltk.fs || 0; ETK.c4 = h.ltk.c4 || 0; ETK.c4life = h.c4life || 0; window.HUBBY = h.ltk; showTot(); }
  // 26.11 владелец «рамка не загорается зелёным, когда донаты»: её вкладки донаты почти не шлют — светим, как в его консоли, по счётчикам хаба (за эфир + за сегодня), все площадки
  if (alive) { const cur = {}; for (const src of [h.ltk || {}, h.today || {}]) for (const k in src) cur[k] = (cur[k] || 0) + (+src[k] || 0);
    const pv = window.TKPV; if (pv) for (const k in cur) if (k !== "bc" && pv[k] != null && cur[k] > pv[k]) glowTip(k);   // 27.11 владелец «Бонга горит зелёным, когда нет донатов»: у Бонги счётчик дёргался от отчёта (отстаёт на час) и повторов — светим только по самим донатам из её чата   // 26.11: ключ пропал/появился (сбой счётчика) — не донат
    window.TKPV = { ...(pv || {}), ...cur }; }   // пропавший на миг ключ помним прежним; новый эфир/день — счёт с нуля
  if (alive) for (const c of h.rchat || []) if (!RCHSEEN.has(c.id)) { RCHSEEN.add(c.id);    // чат её комнат, который хаб видит сам (как зритель)
    if (!/^_?(kittenmeow|secret_bad|sweet-cherry|kitten-meow)_?$/i.test(String(c.who || "").trim()) && !WALLMSG.some(x => !x.me && x.p === c.p && x.who === c.who && x.text === c.text)) wallAdd({ ...c, fromHub: 1 }); }
  if (alive) vipIn(h.vipin);
  if (alive) { HUBPPL = h.ppl || []; GWH = {}; for (const r of HUBPPL) if (r.wh && r.wh.k === "кит") GWH[r.p] = 1; glow(); MHBM = h.mhb || {}; MVV = h.mvv || {}; pplShow(); for (const x of h.rsay || []) if (!RSAYDONE.has(x.id)) { RSAYDONE.add(x.id); /* хаб сам кладёт текст на сервер (/say), страница эфира забирает */
      // 24.11: что бот (или админ) написал в общий чат — тоже в ленту
      const d = x.at ? new Date(x.at * 1000) : new Date();
      const w = { id: "r" + x.id, me: true, bot: !/^🙋/.test(x.ru || ""), p: x.p, to: "чат", ru: x.ru || x.text, out: x.text, st: "", t: d.toTimeString().slice(0, 5), ft: d.toLocaleString("sv").slice(0, 16) };
      if (!w.bot) { WALLMSG.push(w); ruOf(w); wallShow(); } } }   // 28.11 владелец: «не засоряй уведомления» — что бот написал в общий чат, в ленту не кладём
  if (Date.now() - DMHOLD < 30000) return;                           // она печатает ответ — не перерисовываем
  DMS = (h && h.dm) || [];
  for (const p in PNAME) { const c = $("#a-" + p); c.disabled = !alive; if (h && Date.now() - AUTO_T > 15000) c.checked = !!(h.auto || {})[p]; }
  $("#bot").innerHTML = !alive ? '<div class="chat" style="color:#889">бот выключен (не на связи компьютер с ботом)</div>'
    : (h.dm || []).length ? h.dm.map((c, i) => `<div class="chat" style="border-left:3px solid #e0363c;margin-bottom:6px"><b>${esc(PNAME[c.p] || c.p)} · ${esc(c.who)}</b>` +
        c.msgs.map(x => `<br><span style="color:${x.me ? "#9fbaff" : "#ffd76a"}">${x.me ? "мы" : "он"}:</span> ${esc(x.ru || x.text)}` +
          (x.ru && x.ru !== x.text ? ` <small style="color:#778">(${esc(x.text)})</small>` : "")).join("") +
        `<div style="display:flex;gap:4px;margin-top:4px"><input id="dmi${i}" placeholder="ответить по-русски — уйдёт ему на его языке" style="margin:0;padding:5px;font-size:13px"
          onfocus="DMHOLD=Date.now()" oninput="DMHOLD=Date.now()" onkeydown="if(event.key==='Enter')dmSend(${i})"><button style="padding:4px 10px;font-size:13px" onclick="dmSend(${i})">➤</button></div></div>`).join("")
    : (h.bot || []).slice().reverse().map(b => `<div class="chat"><b>${esc(PNAME[b.p] || b.p)} · ${esc(b.who)}</b> <small style="color:#889">${esc((b.t || "").slice(11, 16))}</small><br>${esc(b.text)}</div>`).join("")
      || '<div class="chat" style="color:#889">пока ничего не писал</div>';
}
// ── кастомы: она видит, что просят (решает админ — кнопок «да/нет» тут нет); оплачено → «сними и загрузи» → бот сам отправит ему
const UP_URL = "https://kate-hub.workadult.pro/lk/up", CUP = {};      // id → % загрузки / "err:…"
let CUSTS = [], CUSTPAID = null;
const CST = { new: ["💬 обсуждают", "#aab"], ok: ["🤝 договорились — ждём оплату", "#9fe0b0"], paid: ["💰 ОПЛАЧЕНО — сними и загрузи", "#ffb347"],
  uploaded: ["📤 загружено — бот отправляет", "#7fc4ff"], sent: ["✅ ВИДЕО ОТПРАВЛЕНО", "#7ee08a"], closed: ["✅ готово", "#7ee08a"] };
const dd = s => s ? new Date(s.replace(" ", "T")).toLocaleDateString("ru", { day: "numeric", month: "long" }) : "";
function custOpen() { $("#custv").style.display = "flex"; custRender(); }
function custClose() { $("#custv").style.display = "none"; }
function custCard(c) {
  // 29.11 владелец: чтобы было понятно — отправлено / не ушло, а не вечное «бот отправляет»
  const [st, col] = c.st === "uploaded" && c.manual ? ["⚠ НЕ ОТПРАВЛЕНО", "#ff7b7b"] : CST[c.st] || [c.st, "#aab"], up = CUP[c.id];
  let s = `<div class="cu ${c.st}"><div class="h"><span class="pf">${esc(PNAME[c.p] || ({ fs: "Fansly", mc: "My.Club", x: "X" })[c.p] || c.p)}</span><span class="w">${esc(c.who)}</span><span class="s" style="color:${col}">${st}</span></div>` +
    `<div class="q">${esc(c.ru || c.what)}</div>` + (c.terms || c.price ? `<div class="tr">💵 ${esc(c.terms || c.price)}</div>` : "");
  if (c.st === "paid") { const due = c.paid_at ? new Date(new Date(c.paid_at.replace(" ", "T")).getTime() + 7 * 864e5).toISOString() : "";
    s += due ? `<div class="dl">⏰ отдать до ${dd(due.slice(0, 10))}</div>` : ""; }
  if (c.st === "uploaded" && c.manual) s += c.p === "mv" ? `<div class="dl" style="color:#ffb347">Это заказ из магазина ManyVids — сдай видео в сам заказ: ManyVids → Earnings → «Pending Custom Vids» → у ${esc(c.who)} кнопка «Upload». Сдашь — тут станет «✅ ВИДЕО ОТПРАВЛЕНО»</div>` : `<div class="dl">видео у админа — он отправит сам</div>`;
  if (c.st === "sent") s += `<div class="dl" style="color:#7ee08a;font-weight:700">✅ Видео отправлено ${esc((c.sent_at || "").slice(11, 16))} ${dd(c.sent_at)}</div>`;
  if (c.st === "paid" || (c.st === "uploaded" && c.manual)) {
    if (typeof up === "number") s += `<div class="bar"><i style="width:${up}%"></i></div><div class="dl">загружаю… ${up}% — не закрывай панель</div>`;
    else s += (typeof up === "string" ? `<div class="dl" style="color:#ff7b7b">⚠ ${esc(up)}</div>` : "") +
      `<label class="up">📤 Загрузить видео<input type="file" accept="video/*" style="display:none" onchange="custUp('${esc(c.id)}',this)"></label>`;
  }
  return s + "</div>";
}
function custRender() {
  const paid = CUSTS.filter(c => c.st === "paid"), busy = CUSTS.filter(c => c.st === "uploaded" && !c.manual), stuck = CUSTS.filter(c => c.st === "uploaded" && c.manual), talk = [], done = CUSTS.filter(c => c.st === "sent" || c.st === "closed");
  const unpaid = CUSTS.filter(c => c.st === "new");   // 29.11 владелец: красная — новый, не подтвердили; ждущие оплату не считаем   // 29.11 владелец: зелёная — оплачен, красная — не оплачен
  $("#custn").innerHTML = (paid.length ? `<span title="оплачено — надо снять" style="background:#1f9d55;color:#fff;border-radius:10px;padding:0 8px">${paid.length}</span>` : "") +
    (unpaid.length ? ` <span title="новый заказ — ещё не подтвердили" style="background:#e74c3c;color:#fff;border-radius:10px;padding:0 8px">${unpaid.length}</span>` : "");
  $("#custs").textContent = paid.length ? "надо снять: " + paid.length : talk.length ? "обсуждают: " + talk.length : stuck.length ? "⚠ не отправлено: " + stuck.length : busy.length ? "бот отправляет" : "нет заказов";
  $("#custpl").style.background = paid.length ? "#5a3a0c" : "";
  $("#custbar").style.display = paid.length ? "block" : "none";
  $("#custbar").textContent = paid.length ? `🎬 Оплачен кастом — ${paid.map(c => c.who).join(", ")}: надо снять и загрузить → нажми сюда` : "";
  const ids = paid.map(c => c.id).join();
  if (CUSTPAID !== null && ids && ids !== CUSTPAID && paid.some(c => !CUSTPAID.includes(c.id))) { admEv("🎬 у неё появился оплаченный кастом"); try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 660; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.2, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .6); o.start(); o.stop(a.currentTime + .6); } catch (e) {} }
  CUSTPAID = ids;
  if ($("#custv").style.display !== "flex") return;
  const sec = (t, l) => l.length ? `<div class="csec">${t}</div>` + l.map(custCard).join("") : "";
  $("#custl").innerHTML = (sec("🔥 Снять сейчас", paid) + sec("⚠ Не отправлено — сдай сама", stuck) + sec("📤 Бот отправляет", busy) + sec("💬 Просят — пока обсуждают (решать не нужно)", talk) + sec("✅ Сделано", done))
    || '<div style="color:#889;font-size:16px;padding:20px 0">Заказов пока нет. Когда кто-то оплатит видео на заказ — тут появится оранжевая карточка.</div>';
}
async function custUp(id, inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  const c = CUSTS.find(x => x.id === id) || {};
  if (!confirm(`Отправить это видео (${Math.round(f.size / 1048576)} МБ) для ${c.who}?`)) return;
  const CH = 20 * 1048576, n = Math.max(1, Math.ceil(f.size / CH)), ext = ((f.name.split(".").pop() || "mp4").toLowerCase().match(/^(mp4|mov|m4v|webm)$/) || ["mp4"])[0];
  CUP[id] = 0; custRender(); admEv("📤 загружает кастом для " + c.who + " (" + Math.round(f.size / 1048576) + " МБ)");
  for (let i = 0; i < n; i++) {
    let j = null;
    for (let t = 0; t < 4 && !(j && j.ok); t++) {
      try { j = await (await fetch(`${UP_URL}?id=${encodeURIComponent(id)}&i=${i}&n=${n}&ext=${ext}`, { method: "POST", headers: { "x-w": "alicia-panel" }, body: f.slice(i * CH, (i + 1) * CH) })).json(); }
      catch (e) { j = { ok: false, err: "нет связи — пробую ещё" }; }
      if (j && !j.ok && /не ждёт|уже загружено|mp4/.test(j.err || "")) break;
      if (!(j && j.ok)) await new Promise(r => setTimeout(r, 3000));
    }
    if (!(j && j.ok)) { CUP[id] = (j && j.err) || "не загрузилось — попробуй ещё раз"; custRender(); admEv("⚠ кастом не загрузился: " + CUP[id]); return; }
    CUP[id] = Math.round((i + 1) / n * 100); custRender();
  }
  delete CUP[id]; c.st = "uploaded"; custRender(); admEv("✅ загрузила кастом для " + c.who); setTimeout(hubSync, 2000);
}
// ── «Фото и видео»: её загрузки → alicia-link /up?lib=1 → хаб; список с подписями ИИ — /lls
const LLS = "https://kate-hub.workadult.pro/lk/lls?w=alicia-panel";
function libOpen() { document.documentElement.classList.remove("light"); $("#libv").style.display = "flex"; libLoad(); }   // в светлой теме фото блёклые (двойная инверсия) — галерея всегда в тёмной
function libClose() { $("#libv").style.display = "none"; thSet(localStorage.theme !== "dark"); }
// 29.11 владелец: фото в двух разделах — «Обычные» и «🔞 Ню». ИИ раскладывает сам; «☑ Выбрать» → отметить → «Перенести»
let LIBL = [], LIBT = "photo", LIBSEL = null, LIBM = null;   // LIBM — фото, на которое нажала (меню «перенести»)
const LMV = "https://kate-hub.workadult.pro/lk/lmv";
function libTab(t) { LIBT = t; LIBSEL = null; LIBM = null; libDraw(); }
function libSel() { LIBSEL = LIBSEL ? null : new Set(); LIBM = null; libDraw(); }
// 29.11 владелец: нажала на фото → сразу кнопка «перенести в другой раздел»
function libPick(id) {
  if (!LIBSEL) { if (LIBT === "video") return; LIBM = LIBM === id ? null : id; return libDraw(); }
  LIBSEL.has(id) ? LIBSEL.delete(id) : LIBSEL.add(id); libDraw();
}
async function libMove(nude, one) {
  const ids = one ? [one] : LIBSEL ? [...LIBSEL] : []; if (!ids.length) return; LIBM = null;
  $("#libst").textContent = "Переношу…";
  try { const j = await (await fetch(LMV, { method: "POST", headers: { "x-w": "alicia-panel", "content-type": "application/json" }, body: JSON.stringify({ ids, nude }) })).json();
    $("#libst").textContent = j.ok ? "✅ Перенесла " + j.n + " фото в «" + (nude ? "🔞 Ню" : "Обычные") + "»" : "⚠ " + (j.err || "не вышло"); } catch (e) { $("#libst").textContent = "нет связи с ботом"; }
  clearTimeout(window.LIBST_T); window.LIBST_T = setTimeout(() => { if (/^✅ Перенесла/.test($("#libst").textContent)) $("#libst").textContent = ""; }, 2500);   // 29.11 владелец: «хватит её держать»
  LIBSEL = null; libLoad();
}
async function libLoad() {
  let l = []; try { l = await (await fetch(LLS, { cache: "no-store" })).json(); } catch (e) { $("#libst").textContent = "нет связи с ботом"; return; }
  if (!Array.isArray(l)) { $("#libst").textContent = l.err || "нет связи с ботом"; return; }
  LIBL = l; libDraw();
  if (l.some(x => x.st === "new") && $("#libv").style.display === "flex") setTimeout(libLoad, 10000);
}
function libDraw() {
  const l0 = LIBL, cnt = t => l0.filter(x => t === "video" ? x.kind === "video" : x.kind === "photo" && !!x.nude === (t === "nude")).length;
  const tb = (t, n) => `<button onclick="libTab('${t}')" style="font-size:16px;padding:8px 14px;border-radius:10px;${LIBT === t ? "background:#7c5cff;color:#fff" : "background:#444;color:#ddd"}">${n} ${cnt(t)}</button>`;
  $("#libtabs").innerHTML = tb("photo", "🖼 Обычные") + tb("nude", "🔞 Ню") + tb("video", "🎬 Видео") +
    (LIBT !== "video" ? `<button onclick="libSel()" style="font-size:16px;padding:8px 14px;border-radius:10px;background:${LIBSEL ? "#7a2b36" : "#2f3445"};color:#fff;margin-left:auto">${LIBSEL ? "✖ Отмена" : "☑ Выбрать"}</button>` : "") +
    (LIBSEL ? `<button onclick="libMove(${LIBT !== "nude"})" style="font-size:16px;padding:8px 14px;border-radius:10px;background:#2ecc71;color:#06210f;font-weight:700">Перенести ${LIBSEL.size} → ${LIBT === "nude" ? "в Обычные" : "в 🔞 Ню"}</button>` : "");
  $("#libtabs").insertAdjacentHTML("beforeend", `<div style="flex-basis:100%;color:#ffd76a;font-size:15px">${LIBT === "nude" ? "⬆ Загрузить сейчас — фото лягут в «🔞 Ню» (голые, топлес, откровенные)" : LIBT === "photo" ? "⬆ Загрузить сейчас — фото лягут в «Обычные» (одетая, бельё, купальник). Голые — сначала открой «🔞 Ню»" : "⬆ Видео бот разберёт сам"}</div>`);
  const l = l0.filter(x => LIBT === "video" ? x.kind === "video" : x.kind === "photo" && !!x.nude === (LIBT === "nude"));
  $("#libupt").textContent = LIBT === "nude" ? "⬆ Загрузить в 🔞 Ню" : LIBT === "photo" ? "⬆ Загрузить в Обычные" : "⬆ Загрузить видео";
  const mm = d => d ? Math.floor(d / 60) + ":" + String(d % 60).padStart(2, "0") : "";
  $("#libl").innerHTML = l.map(x => `<div onclick="libPick('${x.id}')" style="position:relative;background:#3a3a3a;border-radius:6px;overflow:hidden;aspect-ratio:1/1;${LIBSEL ? "cursor:pointer;" : ""}${LIBSEL && LIBSEL.has(x.id) ? "outline:3px solid #2ecc71;" : ""}">${LIBSEL ? `<span style="position:absolute;left:3px;top:3px;z-index:1;font-size:20px">${LIBSEL.has(x.id) ? "✅" : "⬜"}</span>` : ""}${x.th ? `<img src="${x.th}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">` : '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#889">⏳</div>'}
    ${x.kind === "video" ? `<span style="position:absolute;left:3px;bottom:3px;background:#000a;color:#fff;border-radius:5px;padding:0 4px;font-size:11px">🎬 ${mm(x.dur)}</span>` : ""}
    ${LIBM === x.id ? `<div style="position:absolute;inset:0;z-index:2;background:#000b;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:4px"><button onclick="event.stopPropagation();libMove(${LIBT !== "nude"},'${x.id}')" style="font-size:14px;padding:8px 6px;border-radius:8px;background:#2ecc71;color:#06210f;font-weight:700;width:100%">${LIBT === "nude" ? "→ в Обычные" : "→ в 🔞 Ню"}</button><button onclick="event.stopPropagation();LIBM=null;libDraw()" style="font-size:13px;padding:4px 6px;border-radius:8px;background:#555;color:#fff;width:100%">отмена</button></div>` : ""}</div>`).join("")
    || '<div style="color:#889;font-size:16px;padding:20px 0">Тут пока пусто.</div>';
}
// 28.11 владелец: «где у неё для верификации» — отдельная папка, ничего оттуда никуда не идёт
const VLS = "https://kate-hub.workadult.pro/lk/vls?w=alicia-panel", VDEL = "https://kate-hub.workadult.pro/lk/vdel";
// 09.12 владелец: «вкладку Облачный ПК в её панели, чтобы могла зайти на аккаунты» — экран Chrome на сервере (через хаб, свой ключ)
let CLOUDK = "";
function cloudOpen() {
  if (!CLOUDK || !RQ_H) return hint("⚠ облачный ПК сейчас недоступен — хаб не на связи");
  const u0 = RQ_H.url.replace(/\/$/, "") + "/cloud/?k=" + encodeURIComponent(CLOUDK), t0 = window.open(u0, "cloudpc");
  if (t0) { try { t0.focus(); } catch (e) {} return; }
  let w = $("#cloudw");
  if (!w) {
    w = document.createElement("div"); w.id = "cloudw";
    w.style.cssText = "position:fixed;inset:0;z-index:9999;background:#111;display:flex;flex-direction:column";
    w.innerHTML = `<div style="display:flex;gap:10px;align-items:center;padding:6px 10px;background:#1d5a6e;color:#fff;font-size:15px">
      <b>🖥 Облачный ПК</b><span style="opacity:.85">войди в аккаунты площадок прямо здесь — мышкой и клавиатурой, как на своём компьютере</span>
      <a id="cloudnew" target="_blank" style="margin-left:auto;color:#fff">открыть в новой вкладке</a>
      <button onclick="cloudClose()" style="padding:4px 14px;font-size:15px;background:#e8364f;color:#fff;border:0;border-radius:6px">✕ закрыть</button></div>
      <iframe id="cloudf" style="flex:1;border:0;width:100%" allow="clipboard-read; clipboard-write; fullscreen"></iframe>`;
    document.body.appendChild(w);
  }
  const u = RQ_H.url.replace(/\/$/, "") + "/cloud/?k=" + encodeURIComponent(CLOUDK);
  // 09.12 владелец: «пусть открывает ещё одну вкладку справа, а её панель никуда не теряется» — отдельная вкладка браузера (одна и та же при повторном нажатии)
  $("#cloudnew").href = u; if (!$("#cloudf").src) $("#cloudf").src = u; w.style.display = "flex";   // всплывающие окна запрещены — тогда поверх панели
}
function cloudClose() { const w = $("#cloudw"); if (w) { w.style.display = "none"; $("#cloudf").removeAttribute("src"); } }
function verOpen() { $("#verv").style.display = "flex"; verLoad(); }
function verClose() { $("#verv").style.display = "none"; }
async function verLoad() {
  let l = []; try { l = await (await fetch(VLS, { cache: "no-store" })).json(); } catch (e) { $("#verst").textContent = "нет связи с ботом"; return; }
  if (!Array.isArray(l)) { $("#verst").textContent = l.err || "нет связи с ботом"; return; }
  $("#verl").innerHTML = l.map(x => `<div style="background:#3a3a3a;border-radius:8px;overflow:hidden"><div style="aspect-ratio:1/1;background:#222;display:flex;align-items:center;justify-content:center;font-size:34px;position:relative">${x.th ? `<img src="${x.th}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : (x.kind === "video" ? "🎬" : "🖼")}</div>
    <div style="font-size:12px;padding:4px 6px;color:#ccc;display:flex;align-items:center;gap:4px">${esc(x.at)} · ${x.mb} МБ<button style="margin-left:auto;padding:2px 8px;font-size:12px;background:#7a2b36" onclick="verDel('${esc(x.f)}')">✕</button></div></div>`).join("")
    || '<div style="color:#889;font-size:16px;padding:20px 0">Пока пусто — нажми «⬆ Загрузить».</div>';
}
async function verDel(f) {
  if (!confirm("Удалить этот файл?")) return;
  try { await fetch(VDEL, { method: "POST", headers: { "x-w": "alicia-panel", "content-type": "application/json" }, body: JSON.stringify({ f }) }); } catch (e) {}
  verLoad();
}
async function verUp(inp) {
  const fs = [...inp.files]; inp.value = "";
  for (let k = 0; k < fs.length; k++) {
    const f = fs[k], CH = 20 * 1048576, n = Math.max(1, Math.ceil(f.size / CH)), id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    for (let i = 0; i < n; i++) {
      let j = null;
      for (let t = 0; t < 4 && !(j && j.ok); t++) {
        $("#verst").textContent = `⬆ ${k + 1} из ${fs.length}: ${Math.round(i / n * 100)}%`;
        try { j = await (await fetch(`${UP_URL}?verif=1&id=${id}&i=${i}&n=${n}&name=${encodeURIComponent(f.name)}`, { method: "POST", headers: { "x-w": "alicia-panel" }, body: f.slice(i * CH, (i + 1) * CH) })).json(); }
        catch (e) { j = { ok: false, err: "нет связи — пробую ещё" }; }
        if (!(j && j.ok)) await new Promise(r => setTimeout(r, 3000));
      }
      if (!(j && j.ok)) { $("#verst").textContent = "⚠ " + f.name + ": " + ((j && j.err) || "не загрузилось, попробуй ещё раз"); return; }
    }
  }
  $("#verst").textContent = "✅ Загружено: " + fs.length + ". Это только для верификации — никуда не уходит 🔒"; verLoad();
  setTimeout(() => { if (/^✅ Загружено/.test($("#verst").textContent)) $("#verst").textContent = ""; }, 4000);   // 29.11 владелец: «загружено» не висит, само убирается
}
async function libUp(inp) {
  const fs = [...inp.files]; inp.value = ""; let dups = 0;   // 29.11: одинаковые бот не добавляет второй раз
  for (let k = 0; k < fs.length; k++) {
    const f = fs[k], CH = 20 * 1048576, n = Math.max(1, Math.ceil(f.size / CH)), id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    admEv("📸 загружает в «Фото и видео»: " + f.name + " (" + Math.round(f.size / 1048576) + " МБ)");
    for (let i = 0; i < n; i++) {
      let j = null;
      for (let t = 0; t < 4 && !(j && j.ok); t++) {
        $("#libst").textContent = `⬆ ${k + 1} из ${fs.length}: ${Math.round(i / n * 100)}%`;
        try { j = await (await fetch(`${UP_URL}?lib=1${/^image/.test(f.type) && LIBT !== "video" ? "&nude=" + (LIBT === "nude" ? 1 : 0) : ""}&id=${id}&i=${i}&n=${n}&name=${encodeURIComponent(f.name)}${LIBT === "nude" ? "&nude=1" : LIBT === "photo" ? "&nude=0" : ""}`, { method: "POST", headers: { "x-w": "alicia-panel" }, body: f.slice(i * CH, (i + 1) * CH) })).json(); }
        catch (e) { j = { ok: false, err: "нет связи — пробую ещё" }; }
        if (!(j && j.ok)) await new Promise(r => setTimeout(r, 3000));
      }
      if (!(j && j.ok)) { $("#libst").textContent = "⚠ " + f.name + ": " + ((j && j.err) || "не загрузилось, попробуй ещё раз"); return; }
      if (j.dup) dups++;
    }
  }
  const np = fs.filter(f => !/\.(mp4|mov|m4v|webm)$/i.test(f.name)).length, nv = fs.length - np;
  $("#libst").textContent = "✅ Всё отлично! Загружено" + (np ? " фото: " + np : "") + (nv ? (np ? ", видео: " : " видео: ") + nv : "") + (dups ? " (" + dups + " уже были раньше — второй раз не добавляла)" : "") + ". Можно закрывать и выходить 💋"; libLoad();
  setTimeout(() => { if (/^✅ Всё отлично/.test($("#libst").textContent)) $("#libst").textContent = ""; }, 5000);
}
// ── «руки на клавиатуру»: бот хочет написать мемберу в эфире → она кладёт руки на клаву и жмёт OK → бот печатает и шлёт (как будто она)
let TYPESEEN = new Set(), TYPES = [], TYPEDONE = new Set();
function typeShow(l) {
  TYPES = l || []; const fresh = TYPES.some(t => !TYPESEEN.has(t.id)); TYPES.forEach(t => TYPESEEN.add(t.id));
  $("#typing").innerHTML = TYPES.map(t => `<div class="ty"><div class="t1">⌨️ Руки на клавиатуру — пишешь <span style="color:#ffd76a">${esc(t.who)}</span> (${esc(PNAME[t.p] || t.p)})</div>` +
    `<div class="t2">«${esc(t.ru)}»</div><div class="row"><button class="ok" onclick="typeGo('${esc(t.id)}',1)">✅ OK</button><button onclick="typeGo('${esc(t.id)}',0)">✖ не надо</button>` +
    `<small>сам уйдёт через ${t.left} сек</small></div></div>`).join("");
  if (fresh) { admEv("⌨️ подсказка: пишешь " + TYPES.map(t => t.who).join(", ")); try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 990; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.15, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .3); o.start(); o.stop(a.currentTime + .3); } catch (e) {} }
}
async function typeGo(id, ok) {
  TYPEDONE.add(id); TYPES = TYPES.filter(t => t.id !== id); typeShow(TYPES); admEv(ok ? "✅ нажала OK — бот печатает" : "✖ отказалась от сообщения");
  try { await fetch(HUB_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", go: { id, ok: !!ok } }) }); } catch (e) {}
}
// ── сообщения от владельца: всплывают с пиком-пиликом, пока не нажмёт «прочитала» или не ответит
let HMQ = [], HMDONE = new Set(), HMSEEN = new Set(), HMBEEP = 0;
function hmBeep() { try { const a = new AudioContext(); [880, 1320, 880, 1320].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination); const t = a.currentTime + i * .16; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .14); o.start(t); o.stop(t + .15); }); } catch (e) {} }
function hmShow(l) {
  HMQ = (l || []).filter(m => m.st === "sent" && !HMDONE.has(m.id));
  if (!HMQ.length) { if ($("#hmv").style.display !== "none" && !PRIVREQ) titleFlash(false); $("#hmv").style.display = "none"; return; }
  const m = HMQ[0], neu = !HMSEEN.has(m.id);
  if ($("#hmv").style.display !== "flex" || neu) { $("#hmtx").textContent = m.text; if (neu) $("#hmrep").value = ""; }
  $("#hmn").textContent = HMQ.length > 1 ? "ещё " + (HMQ.length - 1) : ""; $("#hmv").style.display = "flex";
  if (neu || Date.now() - HMBEEP > 10000) { hmAlarm(); HMBEEP = Date.now(); titleFlash(true, "✉️ СООБЩЕНИЕ!"); }
  if (neu) sysNote("✉️ Сообщение от админа", m.text.slice(0, 120));            // новое — пик сразу, потом напоминание раз в 30 сек
  if (neu) { HMSEEN.add(m.id); admEv("✉️ пришло сообщение от админа"); hmLog("hm" + m.id, m.text, "msg"); wallShow(); }
}
async function hmAns(rep) {
  const m = HMQ[0]; if (!m) return; const reply = $("#hmrep").value.trim();   // 02.12: написала ответ, а нажала «Прочитала» — текст терялся; теперь уходит при любой кнопке
  if (rep && !reply) { $("#hmrep").focus(); $("#hmrep").placeholder = "напиши ответ тут ↑"; return; }
  HMDONE.add(m.id); hmLog("hm" + m.id, m.text, "msg"); if (reply) hmLog("hr" + m.id, reply, "rep"); hmShow(HMQ); wallShow(true); admEv(reply ? "💬 ответила админу: " + reply : "✅ прочитала сообщение админа");
  try { await fetch(HUB_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", msg: { id: m.id, reply } }) }); } catch (e) {}
}
// ── вкладки над лентой: все / кто что оплатил / приватный чат
let FT = "ppl", PRIVMSG = [], CHATBUF = [], HUBWHO = {}, SITEPV = {}, PVHELLO = {}, PVHSENT = JSON.parse(sessionStorage.pvh || "{}"), PSAYDONE = new Set(JSON.parse(sessionStorage.psay || "[]"));
setInterval(() => { sessionStorage.psay = JSON.stringify([...PSAYDONE].slice(-50)); }, 5000);
function ftab(t) { if (!["priv", "ppl", "faq"].includes(t)) t = "ppl";              // 24.11: стены справа нет — её сообщения в ленте слева
  FT = t; ["priv", "wall", "ppl", "faq"].forEach(k => $("#ft-" + k).classList.toggle("sel", k === t));
  $("#privw").style.display = t === "priv" ? "flex" : "none"; $("#wallw").style.display = t === "wall" ? "flex" : "none"; $("#pplw").style.display = t === "ppl" ? "flex" : "none"; $("#faqw").style.display = t === "faq" ? "flex" : "none"; if (t === "faq") faqLoad();
  if (!DLG) $("#feed").style.display = "";
  if (t === "priv") privShowChat(); else if (t === "wall") { WALLNEW = 0; $("#walln").textContent = ""; wallShow(true); } else pplShow(); }
// ── СТЕНА: все сообщения чатов эфира со всех сайтов, по-русски; ответ сама (перевод на его язык → чат сайта) или ботом
let WALLMSG = [], WALLNEW = 0, WID = 0;
const hasRu = s => /[а-яё]/i.test(s || "");
// 06.12 владелец: написал «пошли» — Google перевёл «went». Короткие ответы — своим словарём (Google без контекста их коверкает)
const SHORTEN = { "пошли": "Let's go 😈", "пойдём": "Let's go 😈", "пойдем": "Let's go 😈", "го": "Let's go 😈", "погнали": "Let's go 😈", "давай": "Sure, let's do it 😘", "давай пошли": "Let's go 😈",
  "да": "Yes 😘", "ага": "Yes 😘", "нет": "No", "ок": "OK 😘", "окей": "OK 😘", "хорошо": "OK 😘", "конечно": "Of course 😘", "жду": "Waiting for you 😘", "жду тебя": "Waiting for you 😘",
  "спасибо": "Thank you 😘", "спс": "Thank you 😘", "привет": "Hi babe 😘", "приветик": "Hi babe 😘", "не могу": "I can't, sorry", "можно": "Yes, you can 😘", "нельзя": "No, sorry", "иди сюда": "Come here 😈", "иди ко мне": "Come to me 😈" };
function shortEn(t) { const k = String(t || "").toLowerCase().replace(/[!.?,)\s]+$/u, "").replace(/^[\s]+/u, "").trim(); return SHORTEN[k] || ""; }
async function tr(text, to) {                                           // бесплатный переводчик Google через помощник
  if (!port || !text) return text;
  if (to === "en" && shortEn(text)) return shortEn(text);
  const r = await call("fetch", { url: "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" + to + "&dt=t&q=" + encodeURIComponent(text), timeout: 6000 });
  try { return JSON.parse(r.text)[0].map(x => x[0]).join("") || text; } catch (e) { return text; }
}
const BCTIPSEEN = new Set(), BCTIPLAST = {}; let BCT = [];   // BCT — донаты Бонги со своим номером → хабу (считает каждый ровно раз)
function wallAdd(m) {
  // 26.11 владелец «почему у неё нет донатов с подсказками»: Бонга пишет донат строкой чата «Подарил 98 Токенов! Меню чаевых blowjob» — делаем из неё донат (кто, сколько, что сделать)
  if (m.p === "bc") { const t = String(m.text || "").replace(/^\s*Подписаться\s*/i, ""), g = t.match(/^Подарил[аи]?\s+(\d+)\s+Токен\S*!?\s*(.*)$/i);
    if (g && m.who) { const k0 = m.who + "|" + g[1] + "|" + g[2], last = BCTIPLAST[k0] || 0;   // 27.11 владелец «4 раза + 1»: новый скрипт консоли (cv) шлёт только новые строки — верим каждой;
      if (!m.cv) BCTIPLAST[k0] = Date.now();                                                       // старый/хаб — та же строка за 15 мин = перерисовка чата, не донат
      if (m.cv || Date.now() - last > 900000) { window.BCCHAT_AT = Date.now();
        const what = g[2].replace(/^Меню\s+чаевых\s*/i, "").replace(/[.!]+$/, "").trim();
        if (!m.fromHub) { BCT.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), who: m.who, tk: +g[1], what, t: Date.now() }); BCT = BCT.filter(x => Date.now() - x.t < 3600000).slice(-80); }
        onExt({ type: "tip", p: "bc", who: m.who, tk: +g[1], what: /^меню|^$/i.test(g[2].trim()) && !what ? "" : what }); } } }
  if (/\d\s*[ap]m\s*(Вы|You)\s*:/i.test(String(m.text || ""))) return;   // 24.11: превью лички Чатура («38 pmВы: …» — это её же сообщение ему), не чат эфира
  const x = { id: "w" + (++WID), p: m.p, who: m.who, uid: m.uid || "", lvl: +m.lvl || 0, text: String(m.text).slice(0, 300), ru: "", t: new Date().toTimeString().slice(0, 5), ft: nowT() };
  WALLMSG.push(x); WALLMSG.splice(0, WALLMSG.length - 200);
  if (FT !== "wall") { WALLNEW++; $("#walln").textContent = WALLNEW ? "(" + WALLNEW + ")" : ""; }
  const cyr = (x.text.match(/[а-яё]/gi) || []).length, lat = (x.text.match(/[a-z]/gi) || []).length;   // 24.11: «по-русски» — только если русских букв больше, чем английских
  if (cyr >= lat) x.ru = x.text; else tr(x.text, "ru").then(r => { x.ru = r || x.text; wallShow(); });
  setTimeout(() => { if (!x.ru) { x.ru = x.text; wallShow(); } }, 8000);   // переводчик не ответил — показываем как есть
  wallShow();
}
// 24.11 владелец: в ленте всё по-русски — английские куски от бота («hey, saw you…», «бот → чат: Thanks…») переводим, кэш
const FRU = {};
function feedRu(t) {
  t = String(t || "");
  return t.replace(/«([^«»]+)»|(:\s)([^«»]*[a-z]{3}[^«»]*)$/gi, (all, q, pre, tail) => {
    const s = q != null ? q : tail; if (!s || hasRu(s) || !/[a-z]{3}/i.test(s)) return all;
    if (FRU[s] === undefined) { FRU[s] = null; tr(s, "ru").then(r => { FRU[s] = r && r !== s ? r : s; feedShow(LASTFEED); }); }
    const r = FRU[s] || s; return q != null ? "«" + r + "»" : pre + r; });
}
function ruOf(x) { if (!x.ru || hasRu(x.ru)) return; const o = x.ru; tr(o, "ru").then(r => { if (r && r !== o) { x.ru = r; wallShow(); } }); }   // сообщения бота в чат — тоже по-русски
// 24.11 владелец: стены справа нет — её сообщения идут в общую ленту слева (feedShow), тут только вёрстка одной строки
function wallShow(force) { if (!DLG) feedShow(LASTFEED, force); }
// 08.12 владелец «написано ВЫИГРАЛ — СДЕЛАЙ, а что сделать?»: ник «2Twins» (в нём «wins») + «подписался» давал ложный выигрыш.
// Теперь: слова только целиком (не кусок ника), ник из текста убираем, подписки/фолловы — не выигрыш; что выиграл — пишем в плашке.
const WINRE = /(?<![\p{L}\d])(выиграл[аи]?|победил[аи]?|won|wins|winner|prize|приз|jackpot|джекпот|wheel of fortune|колесо фортуны)(?![\p{L}\d])/iu;
const WINNOT = /подписал|подписаться|subscrib|follow|фоллов|в друзья|friend/i;
function winOf(x) {
  const nk = String(x.who || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), cut = t => nk ? String(t || "").replace(new RegExp(nk, "gi"), " ") : String(t || "");
  const ru = cut(x.ru), en = cut(x.text), all = ru + " " + en;
  if (!WINRE.test(all) || WINNOT.test(all)) return null;
  const pz = t => { const m = /(?<![\p{L}\d])(?:выиграл[аи]?|won|wins|winner of|prize|приз|получил[аи]?|выпало|выпал[аи]?)(?![\p{L}\d])(?:\s*(?:приз|prize))?\s*[:\-–—]?\s*[«"']?([^«»"'.!\n]{2,70})/iu.exec(t); return m ? m[1].trim().replace(/[\s,;:]+$/, "") : ""; };
  return { prize: pz(ru) || pz(en) };
}   // 05.12: выигрыши в играх сайтов — выделять
function wallOne(x, n) {
  return (x.me
    ? `<div class="pm me"><span class="tm">${esc(x.t)} ${esc(x.st || "")}</span><b style="color:#9fbaff">${x.bot ? "🤖 бот" : "ты"} → ${esc(x.to)}</b> <small style="color:#889">${esc(PN4[x.p] || x.p)}</small>: ${esc(x.ru)}</div>`   // 24.11 владелец: только по-русски, без английского дубля
    : `<div class="pm${winOf(x) ? " game" : ""}">${(w => w ? `<span class="badge bg-game">🎰 ВЫИГРАЛ${w.prize ? ": «" + esc(w.prize) + "» — СДЕЛАЙ" : " — что именно, смотри в строке ниже"}</span> ` : "")(winOf(x))}<span class="tm">${esc(x.t)}</span><span class="pf pf-${esc(x.p)}" style="font-size:12px;border-radius:6px;padding:2px 7px;font-weight:700">${esc(PN4[x.p] || x.p)}</span> ` +
      `<b class="nm" data-p="${esc(x.p)}" data-who="${esc(x.who)}" data-uid="${esc(x.uid)}" style="${lvO(x.p, x.lvl, x)}">${esc(x.who)}</b>${n > 1 ? ` <b style="color:#ffd76a">${n}×</b>` : ""}: ` +           // 24.11: цвет ника и так виден — подпись «зелёный» убрана
      `${x.ru ? esc(x.ru) : '<span style="color:#889">⏳ перевожу…</span>'}` +                    // только по-русски, английский не показываем

      `<div style="display:flex;gap:5px;margin-top:4px"><input id="wi-${x.id}" placeholder="ответить ему по-русски… (Esc — закрыть)" style="margin:0;padding:5px 8px;font-size:14px;display:${WOPEN === x.id ? '' : 'none'}" onkeydown="if(event.key==='Enter')wallSay('${x.id}');if(event.key==='Escape'){this.style.display='none';WOPEN=''}">` +
      `<button style="padding:5px 10px;font-size:13px" onclick="wallSay('${x.id}')">✍️ Ответить</button><button style="padding:5px 10px;font-size:13px;background:#6e2a30" onclick="wallBot('${x.id}')">🤖 Бот</button>${x.rs ? `<span style="align-self:center;font-size:13px;font-weight:700;color:${/✅/.test(x.rs) ? '#7dffa8' : /⚠/.test(x.rs) ? '#ff8a8a' : '#ffd76a'}">${esc(x.rs)}</span>` : ""}</div></div>`);
}
// в чат сайта: «@ник текст» на его языке (пишет по-русски — уходит по-русски)
async function roomSay(p, who, ru, his, bot, out0) {
  const x = { id: "w" + (++WID), me: true, bot, p, to: who, ru, out: "", st: "⏳", t: new Date().toTimeString().slice(0, 5), ft: nowT() };
  WALLMSG.push(x); wallShow(true);
    // 24.11 владелец: общий чат Стрипа/Чатура/MV — всегда по-английски; Бонга — по-русски
    const body = out0 || (p === "bc" || !hasRu(ru) ? ru : await tr(ru, "en"));
  x.out = "@" + who + " " + body; RSAYDONE.add(x.id);
  WSAY[x.id] = x;                                                   // 07.12 аудит: WSAY ставили ПОСЛЕ отправки — итог «ушло» терялся, через 8 с ложное «страница не ответила» (и ошибка Ремонтнику)
  await sayQ(p, x.id, x.out); if (x.st === "⏳" && RSAID[x.id]) x.st = RSAID[x.id] === "ok" ? "✅" : "⚠ " + RSAID[x.id]; wallShow(true);
  admEv((bot ? "🤖 бот ответил в чат " : "🧱 ответила в чат ") + who + ": " + ru);
  setTimeout(() => { if (x.st === "⏳") { x.st = "⚠ страница сайта не ответила"; wallShow(true); panErr("ответ в чат " + (PN_ERR[x.p] || x.p || ""), "страница сайта не ответила за 8 с"); } }, 8000);
}
const WSAY = {};
var WOPEN = "";
async function wallSay(id) {
  const x = WALLMSG.find(y => y.id === id), inp = $("#wi-" + id), t = fixLayout((inp && inp.value || "").trim());
  if (inp && inp.style.display === "none") { WOPEN = id; inp.style.display = ""; inp.focus(); return; }
  if (!x || !t) return;
  inp.value = ""; WOPEN = ""; const st = document.createElement("div"); st.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:99999;background:#222;border:2px solid #ffd76a;border-radius:10px;padding:10px 14px;color:#ffd76a;font-size:15px;max-width:420px;box-shadow:0 4px 18px #000a"; st.textContent = "⏳ " + x.who + ": отправляю «" + t + "»"; document.body.appendChild(st);
  x.rs = "⏳ отправляю…"; wallShow(true);   // 08.12 владелец: «ответ отправлен» — прямо справа от кнопки «Бот»
  await roomSay(x.p, x.who, t, x.text, false);   // 06.12 владелец: «нажал, написал — не вижу, ушло ли» — статус прямо под сообщением
  const w = Object.values(WSAY).reverse().find(y => y.to === x.who && y.ru === t); const ok = w && /✅|✓/.test(w.st || ""), bad = w && /⚠/.test(w.st || "");
  st.style.color = ok ? "#7dffa8" : bad ? "#ff8a8a" : "#ffd76a"; st.style.borderColor = st.style.color; setTimeout(() => st.remove(), 8000); wallRs(x, w); st.textContent = x.who + ": " + (ok ? "✅ ушло: «" : bad ? (w.st + ": «") : "⏳ ушло в очередь: «") + t + "»" + (w && w.out ? " → " + w.out.replace(/^@\S+\s*/, "") : "");
}
// 08.12: статус ответа на самом сообщении; если ещё ⏳ — перепроверяем, пока не станет ✅/⚠
function wallRs(x, w, n) {
  const s = w && w.st || "";
  x.rs = /✅|✓/.test(s) ? "✅ ответ отправлен" : /⚠/.test(s) ? s.replace(/^⚠\s*/, "⚠ не ушло: ") : "⏳ отправляю…";
  wallShow(true);
  if (/⏳/.test(x.rs) && (n || 0) < 6) setTimeout(() => wallRs(x, w, (n || 0) + 1), 2000);
}
async function wallBot(id) {
  const x = WALLMSG.find(y => y.id === id); if (!x) return;
  x.rs = "⏳ бот пишет…"; wallShow(true);
  const j = await pq({ op: "botreply", p: x.p, who: x.who, uid: x.uid, text: x.text });
  if (!j || !j.text) { x.rs = "⚠ бот не смог ответить"; wallShow(true); admEv("⚠ бот не смог ответить: " + ((j && j.err) || "")); return; }
  const ru = j.ru || j.text; await roomSay(x.p, x.who, ru, x.text, true, j.text);
  wallRs(x, Object.values(WSAY).reverse().find(y => y.to === x.who && y.ru === ru));
}
function privSel(p) { PSEL = p; PUNREAD[p] = 0; privShowChat(); }
// 25.11 владелец «почему не по-русски»: его строки в привате — перевод на русский (оригинал мелко под ним)
const PTRQ = new Set();
async function privTr() {
  const need = PRIVMSG.filter(m => (!m.me || !m.out) && !m.ru && m.text && !/[а-яё]/i.test(m.text) && /[^\s\d\p{P}\p{S}]{2}/u.test(m.text.replace(/:[a-z_]+:/gi, "")) && !PTRQ.has(m.text)).slice(-15);
  if (!need.length) return;
  need.forEach(m => PTRQ.add(m.text));
  let done = 0;
  await Promise.all(need.map(async m => {
    try { const u = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=" + encodeURIComponent(m.text);
      let raw = ""; try { raw = (await call("fetch", { url: u, timeout: 6000 })).text; } catch (e) {}
      if (!raw) raw = await (await fetch(u)).text();                          // 26.11 «без перевода приват стрипа»: помощник не ответил — напрямую
      const t = JSON.parse(raw)[0].map(x => x[0]).join("");
      if (t && t.trim().toLowerCase() !== m.text.trim().toLowerCase()) { for (const x of PRIVMSG) if (x.text === m.text && !!x.me === !!m.me) x.ru = t; done++; }
    } catch (e) {}
  }));
  if (done && FT === "priv") privShowChat();
}
// 26.11 владелец «не видно картинок, что он шлёт»: смайлы-картинки Чатура %%%[emoticon имя|url|…]%%% → картинка
// 26.11 владелец «где смайлы»: коды смайлов Стрипа (:shy: :flirt: …) — показываем картинкой-эмодзи
// 08.12 владелец «тут смайликов нет»: кнопка 😊 у полей ответа — ряд смайлов, клик вставляет в текст (там, где курсор)
const EMOS = "😘 😍 🥰 😏 😈 🔥 💋 💦 🍑 🍒 👅 🙈 😉 😊 😂 🤭 🥺 😜 ❤️ 💕 💖 🌹 🎁 👍 🙏 💃 😇 🤤 😳 👀".split(" ");
function emoPop(id, btn) {
  let b = document.getElementById("emo-" + id);
  if (b) { b.remove(); return; }
  b = document.createElement("div"); b.id = "emo-" + id;
  b.style.cssText = "display:flex;flex-wrap:wrap;gap:2px;padding:6px;background:#23263a;border:1px solid #444a66;border-radius:10px;margin:4px 0";
  b.innerHTML = EMOS.map(e => `<button style="background:none;border:0;font-size:24px;padding:2px 4px;cursor:pointer" onmousedown="event.preventDefault()" onclick="emoIns('${id}','${e}')">${e}</button>`).join("");
  btn.parentElement.after(b);
}
function emoIns(id, e) {
  const i = document.getElementById(id); if (!i) return;
  const a = i.selectionStart ?? i.value.length, z = i.selectionEnd ?? i.value.length;
  i.value = i.value.slice(0, a) + e + i.value.slice(z); i.focus(); i.selectionStart = i.selectionEnd = a + e.length; window.LASTKEY = Date.now();
}
const SCE = { shy: "🙈", flirt: "😏", crazyguy: "🤪", crazy: "🤪", love: "😍", inlove: "😍", kiss: "😘", lol: "😂", laugh: "😂", wink: "😉", smile: "🙂", happy: "😊", sad: "😢", cry: "😭", devil: "😈", fire: "🔥", heart: "❤️", hearts: "💕", cool: "😎", tongue: "😛", hot: "🥵", angel: "😇", blush: "😊", omg: "😱", wow: "😮", yes: "👍", like: "👍", ok: "👌", clap: "👏", party: "🥳", drool: "🤤", lick: "😋", hug: "🤗", rose: "🌹", flower: "🌸", gift: "🎁", money: "💰", sexy: "🔥", naughty: "😈", bye: "👋", hi: "👋", hello: "👋", thinking: "🤔", sleep: "😴", angry: "😠", sweat: "😅", peach: "🍑", eggplant: "🍆", drops: "💦", horny: "😈", moan: "😩" };
const emo = h => String(h).replace(/(^|[\s>]):([a-z_]{2,15}):(?=$|[\s<.,!?])/gi, (w, b, n) => SCE[n.toLowerCase()] ? b + SCE[n.toLowerCase()] : w).replace(/%%%\[emoticon ([^|\]]*)\|(https:\/\/[^|\]\s]+)[^\]]*\]%%%/g, (_, n, u) => `<img src="${u}" alt="${n}" style="max-height:60px;max-width:220px;vertical-align:middle;border-radius:6px">`);
function privShowChat() {
  const any = PORDER.filter(k => PRIVLIVE[k]), two = any.length > 1;
  if (any.length && !any.includes(PSEL)) PSEL = any[0];
  if (PSEL) PUNREAD[PSEL] = 0;
  const whoOf = k => ((PRIVMSG.filter(m => !m.me && m.p === k).pop() || {}).who || "");
  const tabs = two ? `<div style="display:flex;gap:6px;margin-bottom:6px">${any.map((k, i) => `<button class="pf pf-${k}" onclick="privSel('${k}')" style="flex:1;font-size:14px;padding:6px 8px;border-radius:8px;border:3px solid ${k === PSEL ? "#fff" : "transparent"};opacity:${k === PSEL ? 1 : .6};cursor:pointer">🔒 Приват ${i + 1} · ${esc(PN4[k] || k)}${whoOf(k) ? " · " + esc(whoOf(k)) : ""}${PUNREAD[k] ? ` <b style="background:#fff;color:#e0363c;border-radius:8px;padding:0 6px">${PUNREAD[k]}</b>` : ""}</button>`).join("")}</div>` : "";
  let list = two ? PRIVMSG.filter(m => m.p === PSEL) : any.length ? PRIVMSG.filter(m => m.p === any[0]) : PRIVMSG.slice();   // 26.11: личка Бонги не лезет в приват Чатура
  // 26.11 владелец «дублируется»: её сообщение приходит и от панели (⏳), и с вкладки сайта/хаба — одно и то же в пределах 3 мин показываем один раз
  { const mm = s => { const [h, x] = String(s || "").split(":"); return (+h || 0) * 60 + (+x || 0); }, nt = s => String(s || "").replace(/^✉\s*/, "").replace(/\s+/g, " ").trim().toLowerCase(), last = {};
    const keep = [], outs = {};
    for (const m of list) if (m.me && m.out) outs[m.p + "|" + nt(m.out)] = m;   // 26.11 владелец: её сообщение по-русски + оно же с сайта по-английски = одно (показываем её русский, «ушло:» — английский)
    for (const m of list) { const k = m.p + "|" + (m.me ? 1 : 0) + "|" + nt(m.text), o = last[k];
      const src = m.me && !m.out ? outs[m.p + "|" + nt(m.text)] : null;
      if (src && src !== m && Math.abs(mm(m.t) - mm(src.t)) <= 3) { src.st = "✅"; continue; }
      if (o && Math.abs(mm(m.t) - mm(o.t)) <= 3) { if (o.st === "⏳" && !m.st) o.st = "✅"; continue; }
      last[k] = m; keep.push(m); }
    list.length = 0; list.push(...keep); }
  $("#privc").innerHTML = (any.length ? tabs + `<div style="color:#ff8b8b;font-weight:700;margin-bottom:6px">🔒 ${two ? "Сейчас открыт: Приват " + (any.indexOf(PSEL) + 1) + " — " + esc(PN4[PSEL] || PSEL) + ". Ответ уйдёт ТОЛЬКО сюда." : "Идёт приват — " + esc(PN4[any[0]] || any[0]) + "."} Бот молчит — отвечай внизу.</div>`
    : '<div style="color:#889;margin-bottom:6px">Привата сейчас нет. Когда начнётся — его сообщения будут тут, бот в это время не пишет.</div>') +
    (list.slice().reverse().map(m => m.me ? `<div class="pm me"><span class="tm">${esc(m.t)} ${m.pend ? `<button onclick="privCancel('${m.id}')" style="padding:2px 8px;font-size:13px;background:#e8364f;color:#fff;border-radius:6px">✕ отменить</button>` : m.st || ""}</span><b style="color:#9fbaff">${m.by ? "Админ" : "ты"}</b>: ${m.ru && !m.out ? emo(esc(m.ru)) + `<br><small style="color:#99a">${emo(esc(m.text))}</small>` : esc(m.text)}${m.out && m.out !== m.text ? `<br><small style="color:#99a">ушло: ${esc(m.out)}</small>` : ""}</div>`
      : `<div class="pm"><span class="tm">${esc(m.t)}</span><span class="pf pf-${esc(m.p)}" style="font-size:11px;padding:1px 5px;border-radius:5px">${esc(PN4[m.p] || m.p)}</span> <b>${esc(m.who)}</b>: ${m.ru ? emo(esc(m.ru)) + `<br><small style="color:#99a">${emo(esc(m.text))}</small>` : emo(esc(m.text))}</div>`).join("") || "");
  privTr();
  const pin = $("#privin"); if (pin) pin.placeholder = any.length ? "ответ в " + (two ? "Приват " + (any.indexOf(PSEL) + 1) + " · " : "") + (PN4[PSEL] || PN4[any[0]] || "") + "…" : "привата нет";
}
// её сообщение в приват: перевод (если он пишет не по-русски) → помощник → поле чата на странице эфира сайта
// 08.12 владелец: «написала не той раскладкой (nhf[ye vj. rbcre) — пусть бот понимает и пишет правильно»: русский текст, набранный
// в английской раскладке, переводим обратно в русский (по раскладке ЙЦУКЕН), если это явно не английский
const EN2RU = (() => { const a = "qwertyuiop[]asdfghjkl;'zxcvbnm,./`", b = "йцукенгшщзхъфывапролджэячсмитьбю.ё", m = {};
  for (let i = 0; i < a.length; i++) { m[a[i]] = b[i]; if (/[a-z]/.test(a[i])) m[a[i].toUpperCase()] = b[i].toUpperCase(); }
  m["{"] = "Х"; m["}"] = "Ъ"; m[":"] = "Ж"; m['"'] = "Э"; m["<"] = "Б"; m[">"] = "Ю"; m["?"] = ","; m["~"] = "Ё"; m["&"] = "?"; return m; })();
const ENWORDS = /(^|[^a-z])(i|im|i'm|you|u|me|my|the|a|an|and|to|is|are|am|be|baby|babe|ok|okay|yes|yeah|no|hi|hey|hello|love|so|it|in|on|for|of|what|do|can|want|how|tk|tks|tokens?|min|pvt|private|lol|omg|wow|please|pls|thanks?|thx|sexy|cute|nice|good|bye|come|go|show|now|wait|sorry|xo|xoxo)(?=$|[^a-z])/i;
function fixLayout(t) {
  t = String(t || "");
  if (/[а-яё]/i.test(t) || !/[a-z]/i.test(t) || ENWORDS.test(t)) return t;
  const lat = (t.match(/[a-z]/gi) || []).join(""), enV = (lat.match(/[aeiouy]/gi) || []).length / Math.max(1, lat.length);
  const ru = t.replace(/[a-z\[\]{};:'",.<>\/`~?&]/gi, c => EN2RU[c] ?? c), cyr = (ru.match(/[а-яё]/gi) || []).join(""), ruV = (cyr.match(/[аеёиоуыэюя]/gi) || []).length / Math.max(1, cyr.length);
  if (lat.length >= 4 && ruV >= 0.28 && ruV <= 0.65 && (enV < 0.3 || /[a-z][\[\];',.`][a-z]/i.test(t))) return ru;
  return t;
}
// 08.12 владелец: «крестики — удалить сообщения, которые отправила: могла ошибиться». С сайта отправленное не удалить —
// поэтому её сообщение в приват уходит через 3 с, а пока идёт отсчёт — «✕ отменить»
function privCancel(id) { const m = PRIVMSG.find(x => x.id === id); if (!m || !m.pend) return; m.cancel = true; PRIVMSG.splice(PRIVMSG.indexOf(m), 1); privShowChat(); const i = $("#privin"); if (i && !i.value) { i.value = m.text; i.focus(); } }
async function privSay(ownerText, op, fromHub) {
  const inp = $("#privin"), text = ownerText ? String(ownerText).trim() : fixLayout(inp.value.trim()); if (!text) return;
  const p = (op && (PRIVLIVE[op] || fromHub) ? op : "") || (PRIVLIVE[PSEL] ? PSEL : "") || Object.keys(PRIVLIVE).find(k => PRIVLIVE[k]) || (PRIVMSG.length ? PRIVMSG[PRIVMSG.length - 1].p : "");
  if (!p) { inp.placeholder = "привата сейчас нет — писать некуда"; return; }
  
  if (!ownerText) inp.value = ""; const his = PRIVMSG.filter(m => !m.me && m.p === p).map(m => String(m.text || "").replace(JUNK, "").replace(/%%%\[[^\]]*\]%%%/g, "").replace(/^✉\s*/u, "").replace(/^💰.*$/u, "").trim()).filter(Boolean).slice(-3).join(" ");   // 26.11: «При поддержке Chatbox» (кириллица) считало его русским → ей ушло по-русски
  let out = text;
  if (/[а-яё]/i.test(text) && !/[а-яё]/i.test(his) && shortEn(text)) out = shortEn(text);
  else if (/[а-яё]/i.test(text) && !/[а-яё]/i.test(his)) {
    const r = await call("fetch", { url: "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl=en&dt=t&q=" + encodeURIComponent(text), timeout: 6000 });
    try { out = JSON.parse(r.text)[0].map(x => x[0]).join("") || text; } catch (e) {}
  }
  const m = { me: true, by: ownerText ? "Админ" : "", p, text, out, t: new Date().toTimeString().slice(0, 5), st: "⏳", id: "s" + Date.now(), pend: !ownerText }; PRIVMSG.push(m); privShowChat();
  if (m.pend) { await new Promise(z => setTimeout(z, 3000)); if (m.cancel) return; m.pend = false; privShowChat(); }
  await sayQ(p, m.id, out); if (RSAID[m.id]) { m.st = RSAID[m.id] === "ok" ? "✓ ушло" : "⚠ " + RSAID[m.id]; privShowChat(); }   // 06.12: было всегда «⚠ не ответила» через 8 с, хотя ушло
  admEv((ownerText ? "🔒 Админ написал в приват: " : "🔒 написала в приват: ") + text); setTimeout(admSend, 1500);
  setTimeout(() => { if (m.st === "⏳") { m.st = "⚠ страница сайта не ответила — напиши там"; privShowChat(); panErr("приват " + (PN_ERR[p] || p), "страница сайта не ответила за 8 с"); } }, 8000);
}
// ── оплатили по меню: карточка + сигнал, пока она не нажмёт «Сделала»
let PAIDQ = [], PAIDBEEP = 0;
function paidShow() {
  $("#paidq").innerHTML = PAIDQ.map((x, i) => `<div class="pq"><span class="tk">${x.tk ? x.tk + " tk" : "💰"}</span><div class="tx"><b class="nm" data-p="${esc(x.p)}" data-who="${esc(x.who)}" title="открыть переписку" style="text-decoration:underline">${esc(x.who)}</b> (${esc(PN4[x.p] || x.p)}) оплатил «${esc(x.what)}»<div class="do">👉 ${esc(x.act)}</div></div>${isC2C(x) ? `<button onclick="c2cGo(${i})" style="background:#2ecc71;color:#06210f">📷 Подключиться</button>` : ""}<button onclick="paidOk(${i})">✅ OK</button></div>`).join("");
  try { linkNicks($("#paidq")); } catch (e) {}
}
// 24.11 владелец: Bonga «Посмотреть камеру» оплачен → одна кнопка: помощник жмёт его ник → камера, окошко «как пачка сигарет» на странице Бонги
const isC2C = x => x.p === "bc" && /view your cam|посмотреть камеру|c2c|cam2cam/i.test(x.what || "");
async function c2cGo(i) {
  const x = PAIDQ[i]; if (!x) return;
  try { await fetch("https://kate-hub.workadult.pro/lk/pcmd?p=bc", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", act: "c2c", who: x.who }) }); }
  catch (e) { hint("⚠ нет связи — открой его камеру на Бонге сама (его ник → камера)"); return; }
  hint("📷 Подключаюсь к камере <b>" + esc(x.who) + "</b> — открываю Бонгу, его камера появится маленьким окошком справа внизу. ⧉ — поверх всех окон");
  call("openTab", { url: "https://rf.bongamodels.com/", prefix: "https://rf.bongamodels.com/", focus: true });
  admEv("📷 C2C: подключилась к камере " + x.who); paidOk(i);
}
// 08.12 владелец: зашёл тот, кто платил ей очень много → карточка, пищит, пока не нажмёт «Прочитала»; потом остаётся строкой в ленте
let VIPQ = [], VIPBEEP = 0; const VIPSEEN = new Set(JSON.parse(localStorage.getItem("vipseen") || "[]"));
function vipShow() {
  $("#vipq").innerHTML = VIPQ.map((x, i) => `<div class="pq" style="border-color:#4fc3f7"><span class="tk">🐳</span><div class="tx"><b class="nm" data-p="${esc(x.p)}" data-who="${esc(x.who)}" title="открыть переписку" style="text-decoration:underline">${esc(x.who)}</b> (${esc(PN4[x.p] || x.p)})<div class="do">${esc(x.text)}</div></div><button onclick="vipOk(${i})">👀 Прочитала</button></div>`).join("");
  try { linkNicks($("#vipq")); } catch (e) {}
}
function vipOk(i) { const x = VIPQ.splice(i, 1)[0]; if (x) admEv("👀 прочитала: зашёл " + x.who); vipShow(); }
function vipIn(list) {
  for (const x of list || []) if (x && x.id && !VIPSEEN.has(x.id)) { VIPSEEN.add(x.id); VIPQ.push(x); ding(); VIPBEEP = Date.now(); }
  localStorage.setItem("vipseen", JSON.stringify([...VIPSEEN].slice(-100))); vipShow();
}
setInterval(() => { if (VIPQ.length && Date.now() - VIPBEEP > 12000) { ding(); VIPBEEP = Date.now(); } }, 3000);   // пищит, пока не нажмёт «Прочитала»
function paidOk(i) { const x = PAIDQ.splice(i, 1)[0]; if (x) admEv("✅ нажала OK: " + x.who + " — " + x.what); paidShow(); }
setInterval(() => { if (PAIDQ.length && Date.now() - PAIDBEEP > 12000) { ding(); PAIDBEEP = Date.now(); } }, 3000);   // пищит, пока не нажмёт OK
// ── «В комнате — с токенами»: кто писал в чате эфира (её страницы) + что знает бот (траты, писал ли он уже) — с кнопкой «написать»
// текст в чат сайта: на сервер (/say) — страница эфира забирает сама (помощник 1.0 не передаёт команды вкладкам)
// 25.11: общий чат — сразу в её вкладку эфира (помощник exec), без постоянного скрипта на странице; не вышло — старый путь через сервер
const SAY_RE = [["lf", /^https:\/\/lf-mirror\.videorils\.workers\.dev\/broadcast/], ["cb", /^https:\/\/([^/]*\.)?chaturbate\.com\/b\//], ["sc", /^https:\/\/([^/]*\.)?(stripchat|mywebcamroom)\.com\/(.*broadcast|-?sweet-cherry)/i], ["bc", /^https:\/\/([^/]*\.)?bongamodels\.com\/console/], ["mv", /^https:\/\/www\.manyvids\.com\/live\/cam\/secret_bad/i], ["c4", /^https:\/\/[^/]*cam4\.com\/broadcast/]];
let SAYJS = "";
async function sayDirect(p, text) {
  if (HV < 2 || !port) return null;
  if (!SAYJS) try { SAYJS = await (await fetch("sites/say_direct.js?v=" + Date.now(), { cache: "no-store" })).text(); } catch (e) { return null; }
  const tabs = await call("api", { fn: "tabs.query", args: [{}] }); if (!Array.isArray(tabs)) return null;
  const re = (SAY_RE.find(x => x[0] === p) || [])[1], t = re && tabs.find(t => !t.discarded && re.test(t.url || "")); if (!t) return null;
  const code = "(async()=>{try{return await (" + SAYJS + ")(" + JSON.stringify({ p, text }) + ")}catch(e){return {ok:false,err:String(e&&e.message||e)}}})()";
  const r = await call("exec", { tab: t.id, world: "MAIN", code }, 20000); const x = Array.isArray(r) ? r[0] : null;
  return x && x.res && x.res[0] ? x.res[0] : null;
}
// 06.12 владелец «одно ушло, второе нет — нельзя так»: два сообщения подряд шли в поле чата одновременно и мешали друг другу.
// Теперь по очереди (на каждую площадку своя очередь) и одна повторная попытка, если страница не ответила/не нашла поле.
const SAYCH = {};
function sayQ(p, id, text) { const r = (SAYCH[p] || Promise.resolve()).then(() => sayQ1(p, id, text)).catch(() => {}); SAYCH[p] = r.then(() => new Promise(z => setTimeout(z, 400))); return r; }
async function sayQ1(p, id, text) {
  try { let v = await sayDirect(p, text);
    if (!v || (!v.ok && !/в поле, но не ушёл/.test(v.err || ""))) { await new Promise(z => setTimeout(z, 1500)); v = await sayDirect(p, text) || v; }
    if (v) { const w = WSAY[id]; if (w) { w.st = v.ok ? "✅" : "⚠ " + (v.err || "не ушло"); wallShow(true); } if (!v.ok) panErr("текст в чат " + (PN_ERR[p] || p || "") + " не ушёл", v.err || "не ушло"); RSAID[id] = v.ok ? "ok" : (v.err || "не ушло");
      fetch("https://kate-hub.workadult.pro/lk/say?res=1", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, ok: !!v.ok, err: v.err || "" }) }).catch(() => {});
      if (v.ok) return; } } catch (e) {}
  try { await fetch("https://kate-hub.workadult.pro/lk/say?p=" + p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", id, text }) }); } catch (e) {} }
const PQ = "https://kate-hub.workadult.pro/lk/pq", LVN = ["", "есть токены", "тратит", "много тратит", "VIP"];
// 25.11 владелец: как в его консоли — карточка площадки светится ЗЕЛЁНЫМ, когда пришёл донат (20 сек), КРАСНЫМ — когда там сейчас кит; оба — двойная рамка
const GDON = {}; let GWH = {};
function glowTip(p) { GDON[p] = Date.now(); glow(); }
function glow() { for (const k of ["cb", "sc", "bc", "mv", "fs", "c4"]) { const d = $("#d-" + k), c = d && d.closest(".pl"); if (!c) continue;
  c.classList.toggle("gdon", Date.now() - (GDON[k] || 0) < 20000); c.classList.toggle("gwh", !!GWH[k]); } }
setInterval(glow, 2000);
let HUBPPL = [], RSAYDONE = new Set(), PPLHOLD = 0, RCHSEEN = new Set(), RSAID = {};
// версия панели: хаб пишет в общий чат только через панель, которая это умеет (v ≥ 3); новая версия на сайте → панель обновится сама
const PANEL_V = 301;
document.addEventListener("input", () => { window.LASTKEY = Date.now(); }, true);
setInterval(async () => {
  try { const t = await (await fetch(location.pathname + "?vchk=" + Date.now(), { cache: "no-store" })).text(), v = +((t.match(/const PANEL_V = (\d+)/) || [])[1] || 0);
    const busy = Object.values(PRIVLIVE).some(Boolean) || TYPES.length || PAIDQ.length || [...document.querySelectorAll("input,textarea")].some(i => i.value && i.type !== "file" && (i === document.activeElement || Date.now() - (window.LASTKEY || 0) < 120000)) || Object.keys(CUP).length;   // 05.12: забытый текст в поле больше не держит обновление навсегда
    if (v > PANEL_V && !busy && !RQ_DRAIN) { await rqDrain(); admEv("🔄 панель обновилась сама до v" + v); await admSend(); location.reload(); } } catch (e) {}
}, 60000);
// ── 25.11 владелец «пишет привата нет, а он есть на Чатуре»: её вкладка приват Чатура не ловит — берём то, что видит бот (списания/статус комнаты)
const HUBPV = {};
const HUBOFF = {};
function hubPriv(hp, msgs) {
  for (const k in hp) {
    const on = !!(hp[k] && hp[k].on);
    HUBWHO[k] = on ? String((hp[k] && hp[k].who) || "").toLowerCase() : "";
    if (on && !PRIVLIVE[k] && !PRIVIGN[k]) { HUBPV[k] = 1; privOn(k, true); }
    else if (!on && HUBPV[k] && PRIVLIVE[k] && !(Date.now() - (SITEPV[k] || 0) < 15000)) { delete HUBPV[k]; admEv("🔓 приват " + (PN4[k] || k) + " закрыт по данным хаба"); privOn(k, false); }
    // 26.11 владелец «приват закончился, а в панели висит»: открыла страница сайта, а «кончился» она не прислала — хаб 90 с подряд видит комнату без привата → закрываем
    if (on || !PRIVLIVE[k]) delete HUBOFF[k]; else if (!HUBOFF[k]) HUBOFF[k] = Date.now();
    else if (Date.now() - HUBOFF[k] > 90000 && PRIVLIVE[k] && !(Date.now() - (SITEPV[k] || 0) < 15000)) { delete HUBOFF[k]; delete HUBPV[k]; admEv("🔓 приват " + (PN4[k] || k) + " закрыт: хаб 90 с не видит привата"); privOn(k, false); }
    if (!on) delete PRIVIGN[k];
  }
  if (msgs.length) {
    const key = pvKey;
    const have = new Set(PRIVMSG.map(key));
    const stale = m => (PVOLD[m.p] && PVOLD[m.p].has(key(m))) || pvBefore(m.p, m.t);   // 08.12: прошлый приват в окно не возвращаем
    let add = 0;
    for (const m of msgs) { const tm = /^💰 \d{1,2}:\d{2} — /.exec(m.text || "");   // 08.12: чаевые в привате по минутам — строка этой минуты обновляется на месте
      if (!tm || stale(m)) continue; const x = PRIVMSG.find(y => y.p === m.p && String(y.text || "").startsWith(tm[0]));
      if (x) { if (x.text !== m.text) { x.text = m.text; add++; } have.add(key(m)); } }
    for (const m of msgs) if (String(m.text || "").replace(JUNK, "").trim() && !have.has(key(m)) && !stale(m)) { PRIVMSG.push({ ...m, hub: 1 }); add++; }
      else if (m.ru) for (const x of PRIVMSG) if (!x.ru && key(x) === key(m)) { x.ru = m.ru; add++; }   // 26.11: перевод хаба — и тем, что панель уже показала без него
    if (add && FT === "priv") privShowChat();
  }
}
// ── 27.11 REDDIT: бот готовит пост → кнопка зелёная → она открывает, всё уже заполнено, жмёт «Опубликовать»
let RD = null;
function rdShow(p) {
  RD = p && p.url ? p : null; const b = $("#b-rd"); if (!b) return;
  b.style.display = RD ? "" : "none"; b.style.background = "#1f9d55";
}
// 29.11 владелец: не открывать сразу «создать пост» — бот идёт как человек: главная → раздел → «Create Post» (reddit.js)
// 29.11 владелец: у неё закреплённая вкладка Reddit — работать в ней, новую не открывать
// 07.12 владелец: батарейка «сколько в эфире за месяц» (как у админа): до 1/3 красная, до 2/3 жёлтая, дальше зелёная
function lbatShow(x) { const b = $("#lbat"); if (!b || !x || !x.goal) return; const h = (x.min || 0) / 60, pc = Math.min(100, h / x.goal * 100);
  b.style.display = "inline-block"; $("#lbatt").textContent = Math.floor(h) + " из " + x.goal + " ч";
  const f = $("#lbatf"); f.style.width = `calc(${pc}% - 2px)`; f.style.background = pc >= 66 ? "#2ecc71" : pc >= 33 ? "#f1c40f" : "#e74c3c";
  b.title = `в эфире с 1-го числа: ${Math.floor(h)} ч ${Math.round((x.min || 0) % 60)} мин из ${x.goal} ч (${Math.floor(pc)}%)`; }
async function toAdm() { const i = $("#toadmt"), t = (i.value || "").trim(); if (!t) { i.focus(); return; }
  i.disabled = true;
  try { const r = await fetch(HUB_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", msg: { id: "new", reply: t } }) });
    if (!r.ok) throw new Error(r.status);
    i.value = ""; hmLog("hn" + Date.now(), t, "rep"); wallShow(true); admEv("✉️ написала админу: " + t); hint("✅ Отправила админу");
  } catch (e) { hint("⚠️ Не отправилось — нет связи с ботом, попробуй ещё раз"); }
  i.disabled = false; i.focus(); }
// 07.12 владелец: техпомощник — отвечает про панель, программы, OBS, фото/видео, RustDesk; видит скрин; токены/выплаты — к админу
let TECHH = []; try { TECHH = JSON.parse(localStorage.techh || "[]"); } catch (e) {}
let TECHIMG = "";
const TECH_URL = "https://kate-hub.workadult.pro/lk/tech";
function techSave() { TECHH = TECHH.slice(-30); try { localStorage.techh = JSON.stringify(TECHH); } catch (e) {} }
function techDraw() {
  const l = $("#techl"); if (!l) return;
  l.innerHTML = (TECHH.length ? "" : `<div style="color:#9aa;padding:8px">Напиши, что не работает или что непонятно: OBS, панель, помощник, игрушка, как загрузить фото и видео, RustDesk… Можно приложить скрин 📎 или вставить его (Ctrl+V).<br><br>Про токены, выплаты и фанов — это к админу (✉️ Админу).</div>`) +
    TECHH.map(m => `<div style="margin:6px 0;display:flex;${m.me ? "justify-content:flex-end" : ""}"><div style="max-width:85%;white-space:pre-wrap;border-radius:12px;padding:8px 11px;font-size:15px;background:${m.me ? "#2c4a7a" : "#2b2b2b"}">${m.img ? "🖼 скрин<br>" : ""}${esc(m.t || "")}</div></div>`).join("");
  l.scrollTop = l.scrollHeight;
}
function techOpen() {
  let o = $("#techbox");
  if (!o) { o = document.createElement("div"); o.id = "techbox"; o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center";
    o.onclick = e => { if (e.target === o) o.style.display = "none"; };
    o.innerHTML = `<div style="background:#1b1b1b;color:#fff;border-radius:14px;padding:16px;width:min(620px,94vw);height:min(720px,88vh);display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;align-items:center;gap:8px"><b style="font-size:18px;flex:1">🛠 Помощь — если что-то не работает</b><button onclick="TECHH=[];techSave();techDraw()" title="начать заново" style="background:#3d3d3d;color:#fff">очистить</button><button onclick="$('#techbox').style.display='none'">✕</button></div>
      <div id="techl" style="flex:1;overflow:auto;background:#111;border-radius:10px;padding:8px"></div>
      <div id="techimgp" style="display:none;align-items:center;gap:8px;font-size:13px;color:#9aa"><img id="techimgi" style="height:54px;border-radius:6px"> скрин приложен <button onclick="TECHIMG='';$('#techimgp').style.display='none'" style="background:#3d3d3d;color:#fff;padding:2px 8px">убрать</button></div>
      <div style="display:flex;gap:8px;align-items:flex-end">
        <label title="приложить скрин" style="cursor:pointer;font-size:26px;padding:0 4px">📎<input type="file" accept="image/*" style="display:none" onchange="techFile(this.files[0]);this.value=''"></label>
        <textarea id="techq" placeholder="что не работает? (можно вставить скрин Ctrl+V)" style="flex:1;min-height:52px;max-height:140px;padding:8px 10px;border-radius:9px;border:0;background:#2b2b2b;color:#fff;font-size:15px" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();techSend()}"></textarea>
        <button id="techb" onclick="techSend()" style="background:#2e9e4f;color:#fff;font-weight:700;padding:12px 16px">Спросить</button></div></div>`;
    document.body.appendChild(o);
    $("#techq").addEventListener("paste", e => { const it = [...(e.clipboardData || {}).items || []].find(i => i.type.startsWith("image/")); if (it) { e.preventDefault(); techFile(it.getAsFile()); } });
  }
  o.style.display = "flex"; techDraw(); setTimeout(() => $("#techq").focus(), 50);
}
function techFile(f) {
  if (!f || !f.type.startsWith("image/")) return;
  const im = new Image(), u = URL.createObjectURL(f);
  im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
    c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    TECHIMG = c.toDataURL("image/jpeg", 0.82); URL.revokeObjectURL(u); $("#techimgi").src = TECHIMG; $("#techimgp").style.display = "flex"; };
  im.src = u;
}
async function techSend() {
  const qi = $("#techq"), q = (qi.value || "").trim(), img = TECHIMG; if (!q && !img) { qi.focus(); return; }
  const hist = TECHH.slice(-6).map(m => ({ me: m.me, t: m.t }));
  TECHH.push({ me: 1, t: q, img: !!img }); TECHH.push({ me: 0, t: "⏳ думаю…", wait: 1 }); techDraw();
  qi.value = ""; TECHIMG = ""; $("#techimgp").style.display = "none"; $("#techb").disabled = true;
  admEv("🛠 спросила помощника: " + q.slice(0, 200) + (img ? " (+скрин)" : ""));
  let a = "";
  try { const r = await fetch(TECH_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", q, img, hist }) });
    let j = await r.json();
    for (let i = 0; j.pending && i < 60; i++) { await new Promise(z => setTimeout(z, 4000));   // со скрином думает дольше — спрашиваем результат
      try { j = await (await fetch(TECH_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", job: j.pending }) })).json(); } catch (e) {} }
    a = j.answer || ("Не получилось: " + (j.err || r.status) + ". Попробуй ещё раз или напиши админу."); }
  catch (e) { a = "Нет связи с помощником — попробуй через минуту или напиши админу в «✉️ Админу»."; }
  TECHH = TECHH.filter(m => !m.wait); TECHH.push({ me: 0, t: a }); techSave(); techDraw(); $("#techb").disabled = false; $("#techq").focus();
}
// 07.12 владелец: «📊 Оценка профиля» — нажала, бот сам изучает её (манера, прайс, на что согласна, платящие, заработок) и показывает отчёт с планом
const AUD_URL = "https://kate-hub.workadult.pro/lk/audit";
let AUDT = 0;
async function audCall(op) { try { return await (await fetch(AUD_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", op }) })).json(); } catch (e) { return null; } }
function audLi(a) { return (a || []).map(x => `<li style="margin:3px 0">${esc(String(x))}</li>`).join(""); }
function audDraw(j) {
  const b = $("#audb"); if (!b) return;
  if (!j) { b.innerHTML = `<div style="color:#f99">Нет связи с ботом — попробуй через минуту.</div>`; return; }
  if (document.activeElement && document.activeElement.closest && document.activeElement.closest("#audab")) return;   // она пишет анкету — не перерисовываем
  const r = j.rep, f = (r && r.facts) || {}, ab = j.about || {};
  let h = `<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px"><button onclick="audStart()" ${j.run ? "disabled" : ""} style="background:#5a3d8a;color:#fff;font-weight:700;padding:10px 16px">${j.run ? "⏳ проверяю…" : (r ? "🔄 Проверить заново" : "🔍 Проверить мой профиль")}</button>
    <span style="color:#9aa;font-size:13px">${j.run ? esc(j.step || "") : (r ? "от " + esc(r.at || "") : "бот изучит твою манеру, меню и платящих — 5–15 минут")}</span></div>`;
  if (j.run) h += `<div style="background:#111;border-radius:10px;padding:8px;font-size:14px;margin-bottom:10px">${(j.steps || []).map(x => `<div>${esc(x)}</div>`).join("")}<div style="color:#9aa">⏳ ${esc(j.step || "")}</div></div>`;
  if (r) {
    const tile = (v, t, c) => `<div style="background:#2b2b2b;border-radius:10px;padding:8px 12px"><div style="font-size:22px;font-weight:800;${c ? "color:" + c : ""}">${v ?? "?"}</div><div style="font-size:12px;color:#9aa">${t}</div></div>`;
    const sec = (t, x) => x ? `<div style="margin:10px 0"><b>${t}</b><div style="margin-top:4px;white-space:pre-wrap">${esc(String(x))}</div></div>` : "";
    const lst = (t, a) => (a && a.length) ? `<div style="margin:10px 0"><b>${t}</b><ul style="margin:4px 0 0 18px;padding:0">${audLi(a)}</ul></div>` : "";
    h += `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px">${tile(f.waste, "отсеяли без денег", "#e9a23b")}${tile(f.saved_h != null ? "~" + f.saved_h + " ч" : "?", "сэкономил тебе бот: ответил за тебя " + (f.botmsg ?? "?") + " раз" + (f.botinit ? ", ещё " + f.botinit + " написал сам (приветы, возвраты)" : ""), "#6cf")}${tile(f.vids, "продано видео" + (f.vbuy ? " — " + f.vbuy + " покупателей, " + (f.vnew ?? 0) + " из них начали платить с видео" : ""))}${tile(f.live30 != null ? Math.round(f.live30 / 60) + " ч" : "?", "в эфире за 30 дней")}</div>`;
    const w = j.wb || {};
    if (w.gone) { const pc = n => Math.round(n / w.gone * 100), bk = pc(w.back), wr = pc(w.wrote) - bk, rest = 100 - bk - wr;
      const hs = Object.entries(w.hist || {}).slice(-14), mx = Math.max(1, ...hs.map(([, v]) => v.back));
      h += `<div style="margin:12px 0;background:#222;border-radius:10px;padding:10px"><b>🔁 Ушедшие платящие — ${w.gone}</b>
        <div style="display:flex;height:22px;border-radius:6px;overflow:hidden;margin:8px 0;font-size:12px;font-weight:700;color:#000">
          <div style="width:${bk}%;background:#5c5;display:flex;align-items:center;justify-content:center">${bk >= 4 ? bk + "%" : ""}</div>
          <div style="width:${wr}%;background:#e9a23b;display:flex;align-items:center;justify-content:center">${wr >= 6 ? wr + "%" : ""}</div>
          <div style="width:${rest}%;background:#555;color:#ddd;display:flex;align-items:center;justify-content:center">${rest >= 6 ? rest + "%" : ""}</div></div>
        <div style="font-size:14px;line-height:1.45;margin:4px 0 8px;color:#ddd">${(() => { const rest = w.gone - w.wrote, hs2 = Object.entries(w.hist || {}), y = hs2.length > 1 ? hs2[hs2.length - 2][1] : null;
          return `Ушли ${w.gone} платящих (давали от 100 tk и молчат больше месяца). Бот уже написал ${w.wrote} из них, вернулись и снова платят — ${w.back}.` +
            (y ? ` За сутки: написал ещё ${Math.max(0, w.wrote - y.wrote)}, вернулось ${Math.max(0, w.back - y.back)}.` : "") +
            (rest > 0 ? ` Осталось написать ${rest} — бот пишет до 40 в день, это примерно ${Math.ceil(rest / 40)} дн.` : " Написал всем.") +
            ` Чаще всего возвращаются те, кто ушёл недавно.`; })()}</div>
        <div style="font-size:13px;display:flex;gap:14px;flex-wrap:wrap"><span><b style="color:#5c5">■</b> вернули ${bk}% (${w.back})</span><span><b style="color:#e9a23b">■</b> написали, ждём ${wr}% (${w.wrote - w.back})</span><span><b style="color:#888">■</b> ещё не писали ${rest}% (${w.gone - w.wrote})</span></div>
        ${hs.length > 1 ? `<div style="display:flex;align-items:flex-end;gap:3px;height:46px;margin-top:10px">${hs.map(([d, v]) => `<div title="${d}: вернули ${v.back}, написали ${v.wrote}" style="flex:1;background:#5c5;min-height:2px;height:${Math.round(v.back / mx * 100)}%;border-radius:2px 2px 0 0"></div>`).join("")}</div><div style="font-size:11px;color:#9aa">вернули по дням (обновляется каждый день)</div>` : `<div style="font-size:11px;color:#9aa;margin-top:6px">график по дням появится с завтрашнего дня</div>`}</div>`; }
    h += sec("💬 Как ты общаешься (бот это перенял)", r.voice) + sec("💰 Твой прайс", r.menu) + lst("✅ Что делаешь", r.agrees) + lst("⛔ Чего не делаешь", r.no);
  }
  h += `<div id="audab" style="margin-top:14px;background:#222;border-radius:10px;padding:10px"><b>📝 О себе</b> <span style="color:#9aa;font-size:13px">— это бот будет знать и рассказывать фанам</span>` +
    (j.about_q || []).map(([k, t]) => `<div style="margin-top:8px"><div style="font-size:13px;color:#bbb">${esc(t)}</div><textarea data-k="${k}" style="width:100%;box-sizing:border-box;min-height:38px;padding:6px 8px;border-radius:8px;border:0;background:#2b2b2b;color:#fff;font-size:14px">${esc(ab[k] || "")}</textarea></div>`).join("") +
    `<div style="margin-top:8px;display:flex;gap:8px;align-items:center"><button onclick="audAbout()" style="background:#2e9e4f;color:#fff;font-weight:700">💾 Сохранить</button><span id="audabm" style="color:#9aa;font-size:13px">${ab.at ? "сохранено " + esc(ab.at) : ""}</span></div></div>`;
  b.innerHTML = h;
}
async function audAbout() { const about = {}; document.querySelectorAll("#audab textarea[data-k]").forEach(t => about[t.dataset.k] = t.value);
  const j = await (async () => { try { return await (await fetch(AUD_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", op: "about_save", about }) })).json(); } catch (e) { return null; } })();
  $("#audabm").textContent = j && j.ok ? "✅ сохранено — бот уже знает" : "⚠️ не сохранилось, попробуй ещё раз"; }
async function audOpen() {
  let o = $("#audbox");
  if (!o) { o = document.createElement("div"); o.id = "audbox"; o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center";
    o.onclick = e => { if (e.target === o) { o.style.display = "none"; clearInterval(AUDT); } };
    o.innerHTML = `<div style="background:#1b1b1b;color:#fff;border-radius:14px;padding:16px;width:min(760px,95vw);height:min(820px,90vh);display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;align-items:center"><b style="font-size:18px;flex:1">📊 Оценка профиля</b><button onclick="$('#audbox').style.display='none';clearInterval(AUDT)">✕</button></div>
      <div id="audtabs" style="display:flex;gap:6px"><button data-t="b" onclick="audTab('b')">📊 Оценка</button><button data-t="pr" onclick="audTab('pr')">💰 Прайс</button><button data-t="pf" onclick="audTab('pf')">👤 Профиль</button></div>
      <div id="audb" style="flex:1;overflow:auto;font-size:15px;line-height:1.4">⏳…</div>
      <div id="audpr" style="flex:1;overflow:auto;font-size:15px;line-height:1.4;display:none">⏳…</div>
      <div id="audpf" style="flex:1;overflow:auto;font-size:15px;line-height:1.4;display:none">⏳…</div></div>`;
    document.body.appendChild(o); }
  o.style.display = "flex"; audTab(AUDTAB); const j = await audCall("get"); audDraw(j);
  clearInterval(AUDT); AUDT = setInterval(async () => { const j = await audCall("get"); audDraw(j); if (j && !j.run) clearInterval(AUDT); }, 5000);
}
async function audStart() { const j = await audCall("start"); audDraw(j); admEv("📊 запустила оценку профиля");
  clearInterval(AUDT); AUDT = setInterval(async () => { const j = await audCall("get"); audDraw(j); if (j && !j.run) clearInterval(AUDT); }, 5000); }
// 07.12 владелец: «💰 Прайс» — галочками что делаешь + цена, «➕ Добавить» своё; сохранила → бот сам пишет меню на Стрип/Чатур/Бонгу (не в эфире).
// «👤 Профиль» — вопросы с вариантами ответа; бот заполняет профили площадок.
let AUDTAB = localStorage.audtab || "b", PRC = null, PRT = 0, PFD = null, PFT = 0;
async function audPost(o) { try { return await (await fetch(AUD_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", ...o }) })).json(); } catch (e) { return null; } }
function audTab(t) { AUDTAB = localStorage.audtab = t; for (const k of ["b", "pr", "pf"]) { const d = $("#aud" + k); if (d) d.style.display = k === t ? "" : "none"; }
  document.querySelectorAll("#audtabs button").forEach(b => { b.style.background = b.dataset.t === t ? "#5a3d8a" : "#333"; b.style.color = "#fff"; });
  if (t === "pr") prLoad(); if (t === "pf") pfLoad(); }
async function prLoad() { const j = await audPost({ op: "price_get" }); PRC = j && j.price; prDraw(); }
function prStat() { return Object.entries((PRC && PRC.plats) || {}).map(([p, s]) => `<span style="background:#2b2b2b;border-radius:8px;padding:3px 8px;margin:0 6px 4px 0;display:inline-block">${esc(s.name)}: ${esc(s.st === "ok" && s.msg === "без изменений" ? "✅ как на сайте" : (s.msg || ""))}</span>`).join(""); }
function prDraw() {
  const b = $("#audpr"); if (!b) return;
  if (!PRC) { b.innerHTML = `<div style="color:#f99">Нет связи с ботом — попробуй через минуту.</div>`; return; }
  if (document.activeElement && document.activeElement.closest && document.activeElement.closest("#prtab")) { const s = $("#prst"); if (s) s.innerHTML = prStat(); return; }
  const hasBc = !!(PRC.plats || {}).bc, inp = "width:64px;padding:5px;border-radius:6px;border:0;background:#2b2b2b;color:#fff;font-size:14px;text-align:right";
  const row = x => `<tr data-id="${esc(x.id || "")}"><td><input type="checkbox" ${x.on ? "checked" : ""} style="width:20px;height:20px"></td>
    <td><input class="prw" value="${esc(x.what || "")}" placeholder="что делаешь" style="width:100%;box-sizing:border-box;padding:5px;border-radius:6px;border:0;background:#2b2b2b;color:#fff;font-size:14px">${x.ru && x.ru !== x.what ? `<div style="font-size:11px;color:#888">${esc(x.ru)}</div>` : ""}</td>
    <td><input class="prt" inputmode="numeric" value="${x.tk ?? ""}" style="${inp}">${x.cbtk ? `<div style="font-size:11px;color:#888">Чатур ${x.cbtk}</div>` : ""}</td>
    ${hasBc ? `<td><input class="prb" inputmode="numeric" value="${x.bc ?? ""}" style="${inp}"></td>` : ""}<td><button onclick="this.closest('tr').remove()" title="убрать" style="background:#333;padding:4px 8px">✕</button></td></tr>`;
  b.innerHTML = `<div style="color:#bbb;font-size:13px;margin-bottom:6px">Галочка — делаешь. Цена в токенах. Пустая цена — на этой площадке пункта нет. Сохранишь — бот сам поменяет меню на сайтах (когда ты не в эфире).</div>
    <div id="prst" style="margin-bottom:6px">${prStat()}</div>
    <table id="prtab" style="width:100%;border-collapse:collapse"><tr style="font-size:12px;color:#9aa;text-align:left"><th></th><th>Что делаешь</th><th>Стрип и Чатур</th>${hasBc ? "<th>Бонга</th>" : ""}<th></th></tr>${(PRC.items || []).map(row).join("")}</table>
    <div style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button onclick="prAdd()" style="background:#333">➕ Добавить</button><button onclick="prSave()" style="background:#2e9e4f;color:#fff;font-weight:700">💾 Сохранить</button><span id="prm" style="color:#9aa;font-size:13px"></span></div>`;
}
function prAdd() { const t = $("#prtab"); if (!t) return; const hasBc = !!(PRC.plats || {}).bc, inp = "width:64px;padding:5px;border-radius:6px;border:0;background:#2b2b2b;color:#fff;font-size:14px;text-align:right";
  t.insertAdjacentHTML("beforeend", `<tr data-id=""><td><input type="checkbox" checked style="width:20px;height:20px"></td><td><input class="prw" placeholder="что делаешь (можно по-русски)" style="width:100%;box-sizing:border-box;padding:5px;border-radius:6px;border:0;background:#2b2b2b;color:#fff;font-size:14px"></td><td><input class="prt" inputmode="numeric" placeholder="tk" style="${inp}"></td>${hasBc ? `<td><input class="prb" inputmode="numeric" placeholder="tk" style="${inp}"></td>` : ""}<td><button onclick="this.closest('tr').remove()" style="background:#333;padding:4px 8px">✕</button></td></tr>`);
  t.querySelector("tr:last-child .prw").focus(); }
async function prSave() {
  const items = [...document.querySelectorAll("#prtab tr[data-id]")].map(r => ({ id: r.dataset.id, on: r.querySelector("input[type=checkbox]").checked, what: r.querySelector(".prw").value.trim(),
    tk: r.querySelector(".prt").value.trim(), bc: r.querySelector(".prb") ? r.querySelector(".prb").value.trim() : (PRC.items.find(x => x.id === r.dataset.id) || {}).bc })).filter(x => x.what);
  $("#prm").textContent = "⏳ сохраняю…"; document.activeElement && document.activeElement.blur && document.activeElement.blur();
  const j = await audPost({ op: "price_save", items }); if (!j || !j.ok) { $("#prm").textContent = "⚠️ не сохранилось — попробуй ещё раз"; return; }
  PRC = j.price; prDraw(); $("#prm").textContent = "✅ сохранено"; admEv("💰 поменяла прайс");
  clearInterval(PRT); let n = 0; PRT = setInterval(async () => { const k = await audPost({ op: "price_get" }); if (k && k.price) { PRC.plats = k.price.plats; const s = $("#prst"); if (s) s.innerHTML = prStat(); }
    if (++n > 40 || !Object.values((PRC && PRC.plats) || {}).some(s => s.st === "run" || (s.st === "wait" && /записываю/.test(s.msg || "")))) clearInterval(PRT); }, 8000); }
async function pfLoad(refresh) { const b = $("#audpf"); if (b && !PFD) b.innerHTML = "⏳ читаю твои профили на сайтах…";
  const j = await audPost({ op: "prof_get", refresh: refresh ? 1 : 0 }); PFD = j && j.prof; pfDraw(); }
function pfStat() { return Object.values((PFD && PFD.plats) || {}).map(s => `<span style="background:#2b2b2b;border-radius:8px;padding:3px 8px;margin:0 6px 4px 0;display:inline-block">${esc(s.name)}: ${esc(s.msg || "")}</span>`).join(""); }
function pfDraw() {
  const b = $("#audpf"); if (!b) return;
  if (!PFD) { b.innerHTML = `<div style="color:#f99">Нет связи с ботом — попробуй через минуту.</div>`; return; }
  if (document.activeElement && document.activeElement.closest && document.activeElement.closest("#pfq")) { const s = $("#pfst"); if (s) s.innerHTML = pfStat(); return; }
  const chip = "display:inline-flex;align-items:center;gap:4px;background:#2b2b2b;border-radius:16px;padding:4px 10px;margin:3px 4px 3px 0;cursor:pointer;font-size:14px";
  let g0 = "", h = "";
  for (const q of PFD.q || []) {
    if (q.g !== g0) { g0 = q.g; h += `<div style="margin:12px 0 4px;font-weight:700;color:#e9a23b">${esc(g0)}</div>`; }
    h += `<div class="pfq" data-id="${esc(q.id)}" data-t="${q.t}" style="margin:6px 0"><div style="font-size:14px;color:#ccc;margin-bottom:2px">${esc(q.q)}</div>`;
    if (q.t === "text") h += `<textarea style="width:100%;box-sizing:border-box;min-height:36px;padding:6px 8px;border-radius:8px;border:0;background:#2b2b2b;color:#fff;font-size:14px">${esc(q.v || "")}</textarea>`;
    else { const v = q.t === "many" ? (q.v || []).map(String) : [String(q.v ?? "")];
      h += (q.o || []).map(([k, l]) => `<label style="${chip}"><input type="${q.t === "many" ? "checkbox" : "radio"}" name="pf_${esc(q.id)}" value="${esc(String(k))}" ${v.includes(String(k)) ? "checked" : ""}>${esc(l || k)}</label>`).join(""); }
    h += `</div>`;
  }
  b.innerHTML = `<div style="color:#bbb;font-size:13px;margin-bottom:6px">Отметь, что про тебя правда. Бот сам заполнит профили на сайтах (когда ты не в эфире) и будет знать это в разговорах. Сейчас отмечено так, как уже стоит на сайтах.</div>
    <div id="pfst" style="margin-bottom:6px">${pfStat()}</div><div id="pfq">${h}</div>
    <div style="margin-top:12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button onclick="pfSave()" style="background:#2e9e4f;color:#fff;font-weight:700">💾 Сохранить</button><button onclick="pfLoad(1)" style="background:#333">🔄 Перечитать с сайтов</button><span id="pfm" style="color:#9aa;font-size:13px">${PFD.at ? "прочитано " + esc(PFD.at) : ""}</span></div>
    <div style="font-size:12px;color:#888;margin-top:6px">«📝 О себе» во вкладке «📊 Оценка» — там можно рассказать о себе своими словами.</div>`;
}
async function pfSave() {
  const answers = {};
  document.querySelectorAll("#pfq .pfq").forEach(d => { const t = d.dataset.t, id = d.dataset.id;
    if (t === "text") answers[id] = d.querySelector("textarea").value.trim();
    else if (t === "many") answers[id] = [...d.querySelectorAll("input:checked")].map(x => x.value);
    else { const x = d.querySelector("input:checked"); if (x) answers[id] = x.value; } });
  $("#pfm").textContent = "⏳ сохраняю…"; document.activeElement && document.activeElement.blur && document.activeElement.blur();
  const j = await audPost({ op: "prof_save", answers }); if (!j || !j.ok) { $("#pfm").textContent = "⚠️ не сохранилось — попробуй ещё раз"; return; }
  PFD = j.prof; pfDraw(); $("#pfm").textContent = "✅ сохранено"; admEv("👤 поменяла профиль");
  clearInterval(PFT); let n = 0; PFT = setInterval(async () => { const k = await audPost({ op: "prof_get" }); if (k && k.prof) { PFD.plats = k.prof.plats; const s = $("#pfst"); if (s) s.innerHTML = pfStat(); } if (++n > 30) clearInterval(PFT); }, 10000); }
// 07.12 владелец: мастер «🚀 Начало» — первый вход новой модели. Шаги с галочками, которые зеленеют сами. У Алисии и Кейт не показывается (model.json onboarded).
let ONB = null, ONBT = 0;
const ONB_LOGIN_RE = /login|signin|sign-in|auth|register|signup|join/i;
const ONB_PN = { cb: "Чатур", sc: "Стрип", bc: "Бонга", mv: "ManyVids", c4: "Cam4", lf: "LoyalFans" };
async function onbInit() { const j = await audPost({ op: "onb_get" }); if (!j || !j.ok) return setTimeout(onbInit, 30000); ONB = j;
  if (!j.onboarded) { if (!$("#onbpl")) $("#topr").insertAdjacentHTML("afterbegin", `<div class="pl mini" id="onbpl" style="cursor:pointer;background:#2e9e4f" onclick="onbOpen()">🚀 Начало</div>`);
    if (!sessionStorage.onbShown) { sessionStorage.onbShown = 1; onbOpen(); } } }
async function onbTabs() {
  const out = {}; if (HV < 2 || !port) return out;
  let tabs = []; try { tabs = await call("api", { fn: "tabs.query", args: [{}] }); } catch (e) {}
  for (const t of Array.isArray(tabs) ? tabs : []) for (const [p, re] of RQ_RE) if (re.test(t.url || "")) { const login = ONB_LOGIN_RE.test((t.url || "").replace(/^https:\/\/[^/]+/, "")); if (!out[p] || !login) out[p] = login ? "login" : "ok"; }
  return out;
}
async function onbDraw() {
  const b = $("#onbb"); if (!b || !ONB) return;
  const o = ONB.onb || {}, tk = o.ticks || {}, plats = (ONB.plats || ["cb", "sc", "bc"]).filter(p => ONB_PN[p]);
  const ext = /\bok\b/.test($("#d-ext").className), obs = /\bok\b/.test($("#d-obs").className), lov = $("#d-lov") && /\bok\b/.test($("#d-lov").className);
  const tabs = await onbTabs(), pin = plats.every(p => tabs[p] === "ok");
  const rd = (UPDS || []).find(u => /RustDesk/i.test(u.name || "")) || {};
  const st = (ok, t, body) => `<div style="background:${ok ? "#173d22" : "#262626"};border:2px solid ${ok ? "#2e9e4f" : "#3a3a3a"};border-radius:12px;padding:10px 12px;margin:8px 0">
    <div style="font-weight:800;font-size:16px">${ok ? "✅" : "⬜"} ${t}</div><div style="font-size:14px;color:#ccc;margin-top:4px">${body}</div></div>`;
  const rad = (v, t) => `<label style="display:block;margin:4px 0;cursor:pointer"><input type="radio" name="onbst" value="${v}" ${o.stream === v ? "checked" : ""} onchange="onbSet({stream:'${v}'})"> ${t}</label>`;
  let h = `<div style="color:#bbb;font-size:14px;margin-bottom:4px">Пройди по шагам — галочки зеленеют сами. Застряла — жми «🛠 Помощь», напиши, что не получается (можно скрин).</div>`;
  h += st(!!o.consent_at, "Согласие", o.consent_at ? "Спасибо, согласие записано " + esc(o.consent_at) + "." :
    `<label style="cursor:pointer"><input type="checkbox" id="onbcons"> Мне есть 18 лет. Я согласна, что мои эфиры, фото и видео показываются и продаются на подключённых площадках, а бот общается с фанами от моего имени.</label>
     <div><button style="margin-top:6px;background:#2e9e4f;color:#fff" onclick="if($('#onbcons').checked)onbSet({consent:true});else alert('Поставь галочку, если согласна')">Согласна</button></div>`);
  h += st(!!o.stream, "Как ты будешь стримить?", rad("pc", "💻 Компьютер + вебкамера") + rad("pcphone", "💻 Компьютер + телефон как камера") + rad("phone", "📱 Только телефон") +
    (o.stream === "pcphone" ? `<div style="margin-top:6px">Ставь телефон задней камерой к себе (она лучше). На телефон и компьютер поставь приложение-вебкамеру (например, Iriun Webcam или DroidCam) — в OBS телефон появится как обычная камера.</div>` : "") +
    (o.stream === "phone" ? `<div style="margin-top:6px;color:#ffb36b">Честно: без компьютера бот на сайтах не работает (ему нужен Chrome с «Помощником»). Можно стримить с телефона на наш сервер, а «компьютер» тебе сделаем в облаке — нажми «🛠 Помощь» и напиши «скажи админу: только телефон».</div>` : ""));
  h += st(ext, "Chrome и «Помощник»", ext ? "Помощник на связи." : `Поставь «Помощник» по инструкции: <a href="helper.html" target="_blank" style="color:#6cf">как поставить</a>. Когда он заработает, вверху у «Помощник» станет зелёная точка.`);
  h += st(obs, "OBS (программа для эфира)", obs ? "OBS подключён к панели." : `Скачай OBS в «⬇️ Обновления», открой. В OBS: Сервис → Настройки сервера WebSocket → включить сервер → «Показать данные подключения» → скопируй пароль в окошко «Подключение OBS» здесь в панели.`);
  h += st(lov || tk.nolov, "Игрушка Lovense", lov ? "Игрушка на связи." : (tk.nolov ? "Без игрушки — ок, можно подключить потом." :
    `Поставь «Lovense Connect» и «Lovense Cam Extension» из «⬇️ Обновления», включи игрушку. <button style="margin-left:6px;background:#333" onclick="onbSet({tick:'nolov'})">У меня нет игрушки</button>`));
  h += st(!!tk.rustdesk, "RustDesk — чтобы админ мог помочь с твоего компьютера", tk.rustdesk ? "Готово." :
    `${esc(rd.note || "Скачай RustDesk в «⬇️ Обновления» и установи.")} ${rd.url ? `<a href="${esc(rd.url)}" target="_blank" style="color:#6cf">скачать</a>` : ""}<div><button style="margin-top:6px;background:#2e9e4f;color:#fff" onclick="onbSet({tick:'rustdesk'})">Поставила</button></div>`);
  h += st(pin, "Вход на площадки", plats.map(p => `${tabs[p] === "ok" ? "🟢" : (tabs[p] === "login" ? "🟡 открыта, но не вошла —" : "⚪ открой и войди —")} ${ONB_PN[p]}`).join("<br>") +
    (pin ? "" : `<div style="margin-top:4px">Открой в этом же Chrome вкладки площадок и войди под своим логином. Вкладки не закрывай — бот работает через них.</div>`));
  const ready = !!o.consent_at && !!o.stream && ext && pin;
  h += `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button style="background:#5a3d8a;color:#fff" onclick="audOpen()">📊 Оценка профиля (о себе, прайс, профиль)</button>
    <button style="background:#333" onclick="techOpen()">🛠 Помощь</button>
    <button ${ready ? "" : "disabled"} style="background:#2e9e4f;color:#fff;font-weight:700" onclick="onbSet({finish:true})" title="${ready ? "" : "сначала согласие, как стримишь, Помощник и входы на площадки"}">✅ Всё готово</button></div>`;
  b.innerHTML = h;
}
async function onbSet(x) { const j = await audPost({ op: "onb_set", ...x }); if (j && j.ok) ONB = j;
  if (x.finish && j && j.onboarded) { $("#onbbox").style.display = "none"; clearInterval(ONBT); const p = $("#onbpl"); if (p) p.remove(); admEv("🚀 прошла «Начало»"); return; }
  onbDraw(); }
function onbOpen() {
  let o = $("#onbbox");
  if (!o) { o = document.createElement("div"); o.id = "onbbox"; o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9998;display:flex;align-items:center;justify-content:center";
    o.onclick = e => { if (e.target === o) { o.style.display = "none"; clearInterval(ONBT); } };
    o.innerHTML = `<div style="background:#1b1b1b;color:#fff;border-radius:14px;padding:16px;width:min(680px,95vw);max-height:90vh;display:flex;flex-direction:column">
      <div style="display:flex;align-items:center"><b style="font-size:19px;flex:1">🚀 Начало</b><button onclick="$('#onbbox').style.display='none';clearInterval(ONBT)">✕</button></div>
      <div id="onbb" style="overflow:auto;flex:1;font-size:15px;line-height:1.4">⏳…</div></div>`;
    document.body.appendChild(o); }
  o.style.display = "flex"; onbDraw(); clearInterval(ONBT); ONBT = setInterval(() => { if (!(document.activeElement && document.activeElement.closest && document.activeElement.closest("#onbb"))) onbDraw(); }, 5000);
}
setTimeout(onbInit, 6000);
// 07.12 владелец: поломку техник чинит сразу — когда починил, ответ приходит сюда в «Помощь» (+ всплывашка)
async function techDonePoll() {
  try { const first = !localStorage.techda;
    const j = await (await fetch(TECH_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", done_after: localStorage.techda || "9" }) })).json();
    if (!j || !j.ok) return;
    if (!first) for (const x of j.done || []) { TECHH.push({ me: 0, t: "🛠 Техник: " + x.text }); hint("🛠 Техник: " + x.text); }
    if ((j.done || []).length) { techSave(); techDraw(); }
    localStorage.techda = ((j.done || []).slice(-1)[0] || {}).t || localStorage.techda || j.now;
  } catch (e) {}
}
setInterval(techDonePoll, 60000); setTimeout(techDonePoll, 8000);
async function rdOpen() { if (!RD) return; const id = (RD.url.match(/alicia-rd=([0-9a-f]+)/) || [])[1], url = id ? "https://www.reddit.com/#alicia-rd=" + id : RD.url;
  if (port) try {
    const tabs = await call("api", { fn: "tabs.query", args: [{}] });
    const rt = Array.isArray(tabs) && tabs.filter(t => /^https:\/\/(www\.)?reddit\.com\//.test(t.url || "")).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))[0];
    if (rt) {
      const r = await call("api", { fn: "tabs.update", args: [rt.id, { url, active: true }] });
      if (r && !r.error) { call("api", { fn: "windows.update", args: [rt.windowId, { focused: true }] }); return; }
    }
  } catch (e) {}
  { const w = window.open(url, "alicia_reddit"); try { w && w.focus(); } catch (e) {} } }   // 27.11: одна вкладка Reddit, не плодить новые

// ── 25.11 ВОПРОСЫ ФАНОВ: бот собирает, она отвечает — бот потом отвечает её словами
let FAQ_N = 0, FAQ_WAS_LIVE = false, FAQ_SHOWN = false;
function faqBadge(n, live) {
  FAQ_N = n; $("#faqn").textContent = n ? n : "";
  if (live) FAQ_WAS_LIVE = true;
  else if (FAQ_WAS_LIVE && n && !FAQ_SHOWN && !DLG) { FAQ_SHOWN = true; ftab("faq"); }   // эфир закончился — сразу показываем вопросы
}
async function faqLoad() {
  const r = await pq({ op: "faq" }); const el = $("#faqc"); if (!el) return;
  if (!r.ok) { el.innerHTML = '<div style="color:#e99;padding:8px">' + esc(r.err || "нет связи с ботом") + '</div>'; return; }
  r.items = r.items.filter(x => !x.a);                               // 25.11 владелец: ответила — вопрос закрыт, тут только те, где нужен ответ
  if (!r.items.length) { el.innerHTML = '<div style="color:#99a;padding:8px">Новых вопросов нет — бот запишет, как только фаны что-то спросят про тебя.</div>'; return; }
  el.innerHTML = r.items.map(x => `<div style="padding:8px 6px;border-bottom:1px solid #333;${x.a ? "opacity:.75" : ""}">
    <div style="font-size:17px;font-weight:bold">${esc(x.q)} ${x.n > 1 ? `<span style="color:#f0b52a;font-size:13px">спросили ${x.n} раз</span>` : ""}</div>
    ${x.ex.length ? `<div style="color:#99a;font-size:12px;margin:2px 0 4px">${x.ex.map(esc).join("<br>")}</div>` : ""}
    <div style="display:flex;gap:6px"><input id="fa-${x.id}" value="${esc(x.a || "")}" placeholder="твой ответ по-русски" style="margin:0;font-size:16px;flex:1" onkeydown="if(event.key==='Enter')faqSave('${x.id}')">
    <button class="go" onclick="faqSave('${x.id}')">${x.a ? "✓ Изменить" : "✓ Ответить"}</button><button style="background:#444" onclick="faqDel('${x.id}')">убрать</button></div></div>`).join("");
}
// 25.11: бот перезапускался — ответ не терялся: пробуем ещё 8 раз раз в 5 сек, без окошек «нет связи»
async function faqSave(id, n = 0) { const inp = $("#fa-" + id), v = ((inp && inp.value) || "").trim(); if (!v) return;
  const r = await pq({ op: "faqans", id, a: v });
  if (r.ok) { FAQ_N = Math.max(0, FAQ_N - 1); faqLoad(); return; }
  if (inp) { inp.style.borderColor = "#e8a33d"; inp.title = "сохраняю… бот перезапускается"; }
  if (n < 8) return setTimeout(() => faqSave(id, n + 1), 5000);
  if (inp) { inp.style.borderColor = "#e8364f"; inp.title = "не сохранилось — нажми «Ответить» ещё раз"; } }
async function faqDel(id) { const r = await pq({ op: "faqans", id, del: 1 }); if (r.ok) faqLoad(); }
async function pq(body) { try { return await (await fetch(PQ, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ w: "alicia-panel", ...body }) })).json(); } catch (e) { return { ok: false, err: "нет связи с ботом" }; } }
// сводка зрителей с токенами: сколько уникальных и каких цветов на каждой площадке (цвет ника = сколько токенов)
const PCOL={cb:{1:['#5ab4ff','голубые'],2:['#1f5fd6','синие'],3:['#a64dff','фиолет.'],4:['#5b1a9e','т.-фиолет.']},sc:{1:['#c9a24b','с лигой'],2:['#2ecc71','зелёные'],3:['#d43cff','Ultimate']},bc:{1:['#999','есть'],2:['#e0b020','Gold'],3:['#8fa6b8','Platinum']},mv:{1:['#ff5aa0','пишут']}};
const PSN2={cb:'Чатур',sc:'Стрип',bc:'Бонга',mv:'MV'};
function pplSum(l){const u={};l.forEach(r=>{const k=r.p+'|'+r.who.toLowerCase();u[k]=r});const v=Object.values(u),by={};v.forEach(r=>{by[r.p]=(by[r.p]||0)+1});   // 24.11 владелец: без лиг — только сколько с токенами на каждом сайте
 return `<b>${v.length} с токенами</b> · `+['sc','cb','bc','mv'].filter(p=>by[p]).map(p=>`${PSN2[p]} ${by[p]}`).join(' · ')}
function pplShow() {
  if (Date.now() - PPLHOLD < 20000) return;                          // она печатает — не перерисовываем
  const m = {}; for (const r of Object.values(ROOM)) if (Date.now() - r.t < 3600000) m[r.p + "|" + r.who.toLowerCase()] = { ...r };
  for (const [p, u] of Object.entries(ROOMU2)) if (Date.now() - u.t < 180000) for (const x of u.list) { const k = p + "|" + x.who.toLowerCase();   // 24.11: из её вкладок + баланс (Бонга даёт «796 Tkn»)
    m[k] = { ...(m[k] || { p, who: x.who, t: 0, text: "" }), lvl: Math.max(+x.lvl || 0, (m[k] || {}).lvl || 0), ...(x.bal != null ? { bal: +x.bal } : {}), ...(x.hid ? { hid: 1 } : {}), ...(x.lg ? { lg: x.lg } : {}) }; }
  for (const h of HUBPPL) { const k = h.p + "|" + h.who.toLowerCase(); m[k] = { ...(m[k] || { p: h.p, who: h.who, t: 0, text: "" }), ...h, lvl: Math.max(h.lvl || 0, (m[k] || {}).lvl || 0), text: (m[k] || {}).text || h.said || "" }; }
  // сверху самые ценные: $ = (сколько дал + уровень токенов) × цена токена площадки — Stripchat/Chaturbate дороже Бонги
  const TV = { cb: .05, sc: .05, bc: .025, mv: .08 }, sc = r => (r.bal != null ? r.bal * 3 : (r.spent || 0) + (r.lvl || 0) * 100) * (TV[r.p] || .05);   // 24.11: у кого сейчас больше токенов — выше
  const l = Object.values(m).filter(r => (r.lvl || 0) >= 1 || r.spent || r.bal > 0 || r.hid).sort((a, b) => sc(b) - sc(a) || b.t - a.t).slice(0, 120);
  PPL = l; $("#ppln").textContent = l.length ? "(" + l.length + ")" : ""; $("#pssum").innerHTML = l.length ? pplSum(l) : "";
  // 24.11 владелец: в строке только площадка, цветной ник и сколько tk — больше ничего (нажать на ник — переписка)
  pplSite(l);   // 24.11 владелец: у неё зрители как у него в консоли — вкладки сайтов, сводка, список как на площадке
  $("#ppl").innerHTML = l.map((r, i) => `<div class="pp"><span class="pf pf-${esc(r.p)}" style="border-radius:6px;padding:1px 6px;font-size:11px;font-weight:700">${esc(PN4[r.p] || r.p)}</span>` +
    `<span class="nm" data-p="${esc(r.p)}" data-who="${esc(r.who)}" data-uid="${esc(r.uid || "")}" style="flex:1;font-size:17px;${lvO(r.p, r.lvl, r)};background:transparent">${esc(r.who)}</span><span style="margin-left:8px;font-weight:700;color:#ffd76a;white-space:nowrap">${r.bal != null ? esc(r.bal) + " tk" : esc(nowTk(r))}</span></div>`   /* 24.11 владелец: подписи «лига/1000+ за 2 нед/дал ей» убраны — по цвету ника и так видно; точный баланс сайты не отдают */).join("")
    || '<div class="chat" style="color:#667">пока никого с токенами — появятся, когда напишут в чате эфира</div>';
}
let PPL = [];
// 24.11 владелец: «у неё зрители так же, как у меня» — копия списка из его консоли (hub.html siteList)
let PSITE = localStorage.psite || "sc", MHBM = {}, MVV = {};   // MHBM: «p|ник» → {u30: $ за 30 дн всем моделям, n, all} (MHB)
const u30 = r => (MHBM[r.p + "|" + String(r.who).toLowerCase()] || {}).u30;
function usdTag(r) { const v = u30(r), vd = (MHBM[r.p + "|" + String(r.who).toLowerCase()] || {}).vd || 0; if (v == null) return ""; const c = v >= 200 ? "#ffd700" : v >= 50 ? "#4cd964" : v >= 10 ? "#bdbdbd" : "#777";
  return `<span title="тратит за 30 дней всем моделям (MHB) · был у неё в эфире ${vd} дн." style="color:${c};font-weight:${v >= 50 ? 800 : 600};font-size:13px;margin-left:8px;white-space:nowrap">$${Math.round(v)}/мес</span>`; }
const PSN = { cb: "Чатур", sc: "Стрип", bc: "Бонга", mv: "MV", fs: "Fansly", c4: "Cam4" };
let FSV = {}, C4V = {};   // 04.12 владелец: Cam4 вместо Fansly — сколько смотрят + кто дал токены за эфир (от хаба)
if (localStorage.psite === "fs") localStorage.psite = "c4";
   // 26.11 владелец: Fansly в «Зрителях» — сколько смотрят + кто писал в чат эфира (от хаба)
const DKC = { cb: { 1: "#6ec6ff", 2: "#5b8cff", 3: "#c77dff", 4: "#9b59ff" }, bc: { 1: "#cfcfcf", 2: "#f0b52a", 3: "#a9c4d6" } };
function psite(p) { PSITE = localStorage.psite = p; PPLHOLD = 0; pplSite(PPL); }
function scNick(r) { return r.lvl >= 3 && !/royal|legend|diamond/.test(r.lg || "") ? "#c86bff" : (r.lg && NKL[r.lg] && r.lg != "grey") ? NKL[r.lg] : r.lvl == 2 ? "#4caf50" : "#e0e0e0"; }
// 24.11: важность цвета ника. Стрип: legend>royal>diamond>Ultimate>platinum>gold>silver>bronze>зелёный>серый; Чатур/Бонга — уровень цвета
const LGR={legend:9,royal:8,diamond:7,platinum:5,gold:4,silver:3,bronze:2};
function colRank(r){if(r.p!='sc')return +r.lvl||0;const lg=r.lg||'';if(LGR[lg]>=7)return LGR[lg];if((r.lvl||0)>=3)return 6;return LGR[lg]||((r.lvl||0)>=2?1:0)}
function pplSite(all) {
  const n = {}; all.forEach(r => n[r.p] = (n[r.p] || 0) + 1); $("#pssum").innerHTML = "";
  const tabs = '<div style="display:flex;gap:4px;margin:2px 0 6px">' + ["sc", "cb", "bc", "mv", "c4"].map(p => `<button class="pf-${p}" style="flex:1;position:relative;padding:5px 2px;border:0;border-radius:8px;color:#fff;font-weight:700;cursor:pointer;${p == PSITE ? "outline:2px solid #fff;" : "opacity:.55;"}" onclick="psite('${p}')">${(UNANS[p] || 0) > 0 ? `<span class="unb" title="чатов без ответа">${UNANS[p]}</span>` : ""}${PSN[p]} ${p == "c4" ? (C4V.n ?? "—") : p == "fs" ? (FSV.n ?? "—") : p == "mv" && MVV.at ? (MVV.total ?? (MVV.guest || 0) + (MVV.member || []).length) : n[p] || 0}</button>`).join("") + "</div>";
  if (PSITE == "c4") { const w = C4V.who || [], sum = w.reduce((s, r) => s + (+r.tip || 0), 0);
    $("#ppl2").innerHTML = tabs + `<div style="background:#1b1e28;border-radius:8px;padding:6px 8px;margin-bottom:6px;font-size:13px;color:#ffd76a">${C4V.live ? `👀 смотрят сейчас: <b>${C4V.n ?? "?"}</b>${C4V.priv ? " · 🔒 приват" : ""}` : "Cam4 сейчас не в эфире"}${w.length ? ` · дали токены за эфир: <b>${w.length}</b>, всего <b>${sum}</b> tk` : ""}<br><small style="color:#99a">Cam4 показывает только число зрителей — по никам видно тех, кто дал токены (с опозданием ~1 мин)</small></div>`
      + (w.length ? '<div style="background:#2b2b2b;border-radius:6px;padding:4px 0;border:1px solid #3a3a3a">' + w.map(r => `<div style="display:flex;gap:6px;padding:4px 10px;font:600 16px Arial"><span style="flex:1;color:#ff9a6e">${esc(r.who)}</span><span style="color:#ffd76a;font-size:13px;font-weight:700">${r.tip} tk</span></div>`).join("") + "</div>" : "");
    return; }
  if (PSITE == "fs") { const w = FSV.who || [];
    $("#ppl2").innerHTML = tabs + `<div style="background:#1b1e28;border-radius:8px;padding:6px 8px;margin-bottom:6px;font-size:13px;color:#8fd3ff">${FSV.live ? `👀 смотрят сейчас: <b>${FSV.n ?? "?"}</b>` : "Fansly сейчас не в эфире"}${w.length ? ` · писали в чат за час: <b>${w.length}</b>` : ""}<br><small style="color:#99a">Fansly показывает только число зрителей — по никам видно лишь тех, кто пишет в чат</small></div>`
      + (w.length ? '<div style="background:#2b2b2b;border-radius:6px;padding:4px 0;border:1px solid #3a3a3a">' + w.map(r => `<div style="display:flex;gap:6px;padding:4px 10px;font:600 16px Arial"><span style="flex:1;color:#8fd3ff">${esc(r.who)}</span>${r.tip ? `<span style="color:#ffd76a;font-size:13px;font-weight:700">$${r.tip}</span>` : ""}</div>`).join("") + "</div>" : "");
    return; }
  const l = all.filter(r => r.p == PSITE && u30(r) !== 0).sort(   /* 24.11 владелец: кто тратит $0/мес (по MHB) — убираем, ищем китов */(a, b) => (colRank(b) - colRank(a)) || ((u30(b) ?? -1) - (u30(a) ?? -1)) || ((b.bal ?? -1) - (a.bal ?? -1)));   // 24.11 владелец: по цвету ника от важных к мелким, внутри — кто больше тратит (MHB)
  const wb = l.filter(r => r.bal > 0), sum = wb.reduce((s, r) => s + r.bal, 0), hid = l.filter(r => r.hid).length;
  const leg = '<div style="background:#1b1e28;border-radius:8px;padding:6px 8px;margin-bottom:6px;font-size:13px;color:#ffd76a">' + (PSITE == "sc" || PSITE == "bc" ? `💰 сейчас с токенами: <b>${wb.length}</b> из ${l.length}, всего у них <b>${sum}</b> tk${hid ? ` · баланс скрыт у ${hid}` : ""}` : `👥 с токенами: <b>${l.length}</b>` + (PSITE == "mv" && MVV.at ? `<br>👀 смотрят сейчас: <b>${MVV.total ?? "?"}</b> · в чате с аккаунтом ${(MVV.member || []).length}, гостей ${MVV.guest || 0}. Остальных ManyVids по никам не показывает` : "")) + "</div>";
  const list = !l.length ? '<div class="chat" style="color:#667">тут сейчас никого с токенами</div>' : '<div style="background:#2b2b2b;border-radius:6px;padding:4px 0;border:1px solid #3a3a3a">' + l.map(r => {
    const col = r.p == "sc" ? scNick(r) : ((DKC[r.p] || {})[r.lvl] || (r.p == "mv" ? "#ff5aa0" : "#cfcfcf"));
    const dot = r.p == "sc" ? `<i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${NKL[r.lg || "grey"] || "#a0a0a0"};flex:none"></i>` : "";
    const tk = r.bal != null ? r.bal + " tk" : r.hid ? "скрыт" : nowTk(r);
    return `<div style="display:flex;align-items:center;gap:6px;padding:4px 10px;font:${r.p == "cb" ? "700 15px" : "600 16px"} ${NKF[r.p] || "Arial"}">${dot}<span class="nm" data-p="${esc(r.p)}" data-who="${esc(r.who)}" data-uid="${esc(r.uid || "")}" style="flex:1;color:${col};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r.who)}</span>${usdTag(r)}<span style="color:${r.bal > 0 ? "#ffd76a" : "#bdbdbd"};font-size:13px;font-weight:700;white-space:nowrap;margin-left:8px">${esc(tk)}</span></div>`; }).join("") + "</div>";
  $("#ppl2").innerHTML = tabs + leg + list;
}
// 24.11 владелец: сколько у него токенов СЕЙЧАС. Точный баланс зрителя сайты не показывают никому — показываем то, что сайт даёт:
// Чатур — цвет ника (сколько тратит за 2 недели), Стрип — лига/Ultimate/зелёный, Бонга — статус.
function nowTk(r) {   // 24.11 владелец: «пиши сколько у него СЕЙЧАС токенов» — без лиг и «потратил». Число даёт только Бонга (r.bal); Стрип/Чатур баланс зрителя не отдают
  if (r.bal != null) return r.bal + " tk";
  if (r.hid) return "баланс скрыт";
  return (+r.lvl || 0) >= 1 ? "есть tk" : "";
}

// ── переписка с человеком: нажала на ник (в ленте, донатах или списке) → весь диалог, «← Назад», можно написать самой
let DLG = null;
document.addEventListener("click", e => { const n = e.target.closest(".wh[data-p],.nm[data-p]"); if (n) dlgOpen(n.dataset.p, n.dataset.who, n.dataset.uid || ""); });
async function dlgOpen(p, who, uid) {
  if (!["cb", "sc", "bc", "mv"].includes(p) || !who) return;
  DLG = { p, who, uid: uid || ((ROOM[p + "|" + who] || {}).uid) || "" };
  $("#feed").style.display = "none"; $("#dlgw").style.display = "flex";
  $("#dlgh").textContent = (PN4[p] || p) + " · " + who; $("#dlgst").textContent = ""; $("#dlgc").innerHTML = '<div class="chat" style="color:#889">⏳ загружаю переписку…</div>'; $("#dlgin").focus();
  dlgLoad();
}
async function dlgLoad() {
  if (!DLG) return; const d = DLG, j = await pq({ op: "dlg", p: d.p, who: d.who, uid: d.uid });
  if (DLG !== d) return;
  const ms = (j && j.msgs) || [];
  $("#dlgc").innerHTML = ms.length ? ms.slice().reverse().map(x => `<div class="pm ${x.me ? "me" : ""}"><span class="tm">${esc((x.t || "").slice(5, 16))}</span><b style="color:${x.me ? "#9fbaff" : "#ffd76a"}">${x.me ? "ты" : esc(d.who)}</b>: ${emo(esc(x.ru || x.text))}` +
      (x.ru && x.ru !== x.text ? `<br><small style="color:#889">${emo(esc(x.text))}</small>` : "") +
      (x.img ? `<br><a href="${esc(x.img)}" target="_blank" rel="noreferrer"><img src="${esc(x.img)}" referrerpolicy="no-referrer" loading="lazy" style="max-width:260px;max-height:260px;border-radius:8px;margin-top:4px" onerror="this.replaceWith('🖼 фото не открылось — посмотри на сайте')"></a>` : "") + `</div>`).join("")
    : `<div class="chat" style="color:#889">${esc((j && j.err) || "переписки с ним ещё нет — напиши первой внизу")}</div>`;
  if (j && j.info) $("#dlgst").textContent = j.info;
}
setInterval(() => { if (DLG && $("#dlgw").style.display === "flex") dlgLoad(); }, 6000);
function dlgClose() { DLG = null; $("#dlgw").style.display = "none"; $("#feed").style.display = ""; feedShow(LASTFEED.length ? LASTFEED : null); }
async function dlgSay() {
  const inp = $("#dlgin"), text = fixLayout(inp.value.trim()); if (!DLG || !text) return;
  inp.value = ""; $("#dlgst").textContent = "⏳ отправляю… (бот переведёт и отправит ему в личку)";
  const j = await pq({ op: "send", p: DLG.p, who: DLG.who, uid: DLG.uid, text });
  $("#dlgst").textContent = j && j.ok ? "✅ ушло в очередь — через ~10–30 сек появится в переписке" : "⚠ " + ((j && j.err) || "не ушло");
  admEv("✍️ написала " + DLG.who + ": " + text); setTimeout(dlgLoad, 8000); setTimeout(dlgLoad, 25000);
}
async function dlgBot() {
  if (!DLG) return; $("#dlgst").textContent = "⏳ бот пишет ему в личку…";
  let j = await pq({ op: "botdm", p: DLG.p, who: DLG.who, uid: DLG.uid });
  if (j && !j.ok && /в личку/.test(j.err || "")) {                     // 25.11 владелец: лички нет — бот пишет ему на стене (в чат эфира)
    $("#dlgst").textContent = "⏳ лички нет — бот пишет ему в чат эфира…";
    const d = DLG, k = await pq({ op: "botreply", p: d.p, who: d.who, uid: d.uid, text: "(he is in her room, silent — she greets him first, warm and playful, light hook)" });
    if (k && k.ok && k.text) { await roomSay(d.p, d.who, k.ru || k.text, "", true, k.text); $("#dlgst").textContent = "🤖 бот написал ему в чат эфира: «" + (k.ru || k.text) + "»"; }
    else $("#dlgst").textContent = "⚠ " + ((k && k.err) || "бот не смог написать");
    admEv("🤖 попросила бота написать " + d.who + " (в чат эфира)"); return;
  }
  $("#dlgst").textContent = j && j.ok ? ((j.ru || j.text) ? "🤖 бот пишет: «" + (j.ru || j.text) + "» — через ~10–30 сек появится тут" : "🤖 бот уже пишет ему — через ~30–60 сек сообщение появится тут") : "⚠ " + ((j && j.err) || "не вышло");
  admEv("🤖 попросила бота написать " + DLG.who); setTimeout(dlgLoad, 10000); setTimeout(dlgLoad, 30000);
}
async function hubLoop() { try { await hubSync(); } catch (e) {} setTimeout(hubLoop, HUBLP ? 200 : TYPES.length ? 4000 : Object.values(PRIVLIVE).some(Boolean) ? 5000 : 10000); }   // 06.12: в привате связь с хабом чаще   // 25.11: было 2/5 с — лимит Cloudflare; 05.12: ошибка не обрывает цикл
// 05.12 владелец «сам её панель обновляй, когда надо»: связь с хабом или отчёт молчат 2,5+ мин (сеть была, а панель встала) → панель перезагружается сама.
// Не во время привата и загрузки кастома; набранный текст — не повод ждать дольше 6 мин.
window.HUB_OK = window.ADM_OK = Date.now(); let SELFRL = 0;
setInterval(async () => {
  const stale = Math.max(Date.now() - window.HUB_OK, Date.now() - window.ADM_OK);
  if (stale < 150000 || !navigator.onLine) return;
  let net = false; try { net = (await fetch(location.pathname + "?ping=" + Date.now(), { cache: "no-store", signal: AbortSignal.timeout(10000) })).ok; } catch (e) {}
  if (!net) return;                                                  // нет интернета — перезагрузка не поможет
  const hold = Object.values(PRIVLIVE).some(Boolean) || Object.keys(CUP).length || ([...document.querySelectorAll("input,textarea")].some(i => i.value && i.type !== "file") && stale < 360000);
  if (hold) return;
  admEv("🔄 панель сама перезагрузилась: связь молчала " + Math.round(stale / 1000) + " с");
  try { localStorage.selfrl = JSON.stringify({ t: Date.now(), s: Math.round(stale / 1000) }); } catch (e) {}
  location.reload();
}, 30000);
hubLoop();
admEv("📂 панель открыта"); setTimeout(admSend, 3000); setInterval(admSend, 6000);

;
function thSet(l){document.documentElement.classList.toggle('light',l);localStorage.theme=l?'light':'dark';var b=document.getElementById('thb');if(b)b.textContent=l?'🌙 Тёмный':'☀️ Белый'}thSet(localStorage.theme!=='dark');