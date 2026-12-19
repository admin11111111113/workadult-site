async (a) => {
  // 25.11: прямой ввод текста в ОБЩИЙ чат эфира (хаб/панель вызывают через помощника exec) — без постоянного скрипта на странице
  const P = a.p, text = a.text;
  const SAYIN = /message|сообщ|chat|чат|type|напиши|say|tin nhắn|comment|write/i;
  const vis = e => e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden" && !e.disabled && !/disabled/i.test(e.className || "") && e.getAttribute("aria-disabled") !== "true";
  const txt = e => (e.innerText || e.value || "").replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
  const ph = e => (e.placeholder || "") + (e.getAttribute("aria-label") || "") + (e.getAttribute("data-placeholder") || "");
  const pick = () => [...document.querySelectorAll("textarea,input[type=text],input:not([type]),[contenteditable=true],[contenteditable='']")]
    .filter(e => e.getClientRects().length && !e.disabled && !e.readOnly && !/search|поиск|tìm|приват|private|личн/i.test(ph(e) + (e.name || ""))
      && e.type !== "password" && !/password|rules|subject|topic|descr|title|bio|price|goal|token|minute|member/i.test(e.name || "") && !/goal|цел/i.test((e.className || "") + " " + (e.id || "") + " " + (e.placeholder || "")) && !/^BWRStep/.test(e.id || "") && !/feedback/i.test(e.className || "")   /* 07.12 аудит: в консоли Бонги видны поля цен (voyeurChatTokensPerMinute, groupChatMinMembers) и «отзыв» */   // 06.12 20:5x: на cb видны поля настроек (password_for_cam, chat_rules) — текст уходил туда
      && (P !== "sc" || !!e.closest(".model-chat-public")) && !((l => l && l !== document.documentElement && l !== document.body)(e.closest("[class*=lvs-]")))
      && !e.closest("[class*=messenger i],[class*=conversation i],[class*=private-message i],[class*=pm-chat i],[class*=dialog i],[class*=popup i],[class*=float i],[class*=modal i],[role=dialog],.bm_im_float_dialog,[class*=bm_im]"))
    .sort((x, y) => (SAYIN.test(ph(y)) ? 1 : 0) - (SAYIN.test(ph(x)) ? 1 : 0) || y.getBoundingClientRect().bottom - x.getBoundingClientRect().bottom)[0];
  // 06.12 20:5x: Chaturbate — поле чата .chat-input-field (подсказка «Введите «//»…» не похожа на чат) — берём его явно
  // 16.12 ремонтник Регины: текст ДЛЯ ПРИВАТА (privSay панели, a.priv) на Стрипе — только в поле привата; вкладку «Паблик» не трогаем, в общий чат не шлём
  const pvf = () => [...document.querySelectorAll(".model-chat-input textarea")].find(e => e.getClientRects().length && !e.disabled && !e.readOnly && /private/i.test(e.closest(".model-chat-input").className) && /приват|private/i.test(ph(e)));
  const pick2 = () => { if (P === "sc" && a.priv) return pvf() || null; let el = pick();
  if (P === "c4") el = document.querySelector('input[class*=ChatInputMobileV2__chatInput]') || document.querySelector('input[placeholder*="печатать"]') || null;   // 19.12: на Кам4 ТОЛЬКО поле чата — иначе текст уходил в «Сообщение цели»   // 19.12 владелец «написал привет — нет на Кам4»: поле чата Кам4, как у бота (C4_SAY_JS)
  if (P === "cb") { const c = [...document.querySelectorAll("#ChatTabContents .chat-input-field[contenteditable],#ChatTabContents [contenteditable]")].find(e => e.getClientRects().length)
      || [...document.querySelectorAll(".chat-input-field[contenteditable],.chat-input-form [contenteditable]")].find(e => e.getClientRects().length && !e.closest("[id*=Message i],[id*=PM i],[class*=pm-]"));
    el = c || null; }   // 09.12: общий чат Чатура — только поле во вкладке «ЧАТ», не в личке (MESSAGES)
  // 06.12: Стрипчат в привате — общего чата нет, есть только поле привата «Приватное сообщение…» (ChatInput__private) — пишем туда
  if (!el && P === "sc" && !a.nopriv) el = [...document.querySelectorAll(".model-chat-input textarea")].find(e => e.getClientRects().length && !e.disabled && !e.readOnly && /private/i.test(e.closest(".model-chat-input").className) && /приват|private/i.test(ph(e)));
  return el; };
  // 09.12 владелец «бот срёт ему в личку»: после эксклюзива на Стрипе открытой остаётся вкладка привата (ник) → общего поля нет →
  // текст для общего чата уходил в ЕГО приват. Общий чат = сперва вкладка «Паблик»; в поле привата — только если вкладки «Паблик» нет вовсе.
  if (P === "sc" && !a.priv) { const pub = [...document.querySelectorAll(".model-chat-nav-item")].find(e => e.getClientRects().length && /^\s*(Паблик|Public)\s*$/i.test(e.textContent || ""));
    if (pub && !/selected/.test(pub.className)) { pub.click(); await new Promise(r => setTimeout(r, 900)); }
    if (pub) a.nopriv = true; }
  if (P === "cb") { const ct = document.querySelector(".chat-tab-default, #chat-tab-default");
    if (ct && ct.getClientRects().length && !/active/.test(ct.className)) { ct.click(); await new Promise(r => setTimeout(r, 900)); } }
  let el = pick2();
  // 09.12 16:2x ремонтник: sc (облачная вкладка эфира) 15:52 и 16:09–16:12 «не нашла поле чата», через 4 мин поле снова есть — страница перестраивала чат.
  // Ждём поле до ~6 с; не нашли — в ошибку короткая причина (страница, есть ли блок чата), чтобы в логе было видно, что на странице.
  for (let i = 0; i < 12 && !el; i++) { await new Promise(r => setTimeout(r, 500)); el = pick2(); }
  if (!el) { const d = [location.pathname.slice(0, 40), document.visibilityState, P === "sc" ? "чат " + document.querySelectorAll(".model-chat-public").length + " ⋮ " + document.querySelectorAll("[class*=ChatSettingsV2__button]").length : "",
      "полей " + document.querySelectorAll("textarea,input[type=text],[contenteditable=true]").length, ((document.querySelector("[role=dialog],[class*=modal i]") || {}).innerText || "").replace(/\s+/g, " ").slice(0, 60)].filter(Boolean).join(", ");
    return { ok: false, err: "не нашла поле чата на странице (" + d + ")" }; }
  // 06.12 владелец «приват начался, а цены не улетели»: на Чатуре текст попал в поле «Правила чата» и бот нажал «Обновить настройки» —
  // правила комнаты сохранились нашим текстом. Поле внутри формы настроек/профиля — никогда не трогаем.
  { const fm = el.closest("form"); if (fm && [...fm.querySelectorAll("button,input[type=submit]")].some(b => /настройк|settings|update|сохран|save/i.test((b.innerText || b.value || "")))) return { ok: false, err: "поле чата не найдено (нашлось поле настроек — не трогаю)" }; }
  el.focus();
  if (el.isContentEditable) { document.execCommand("selectAll", false); document.execCommand("insertText", false, text); }
  else { const set = Object.getOwnPropertyDescriptor(el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, "value").set;
    set.call(el, text); el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); }
  await new Promise(r => setTimeout(r, 300));
  let box = el, btn = P === "c4" ? document.querySelector('button[class*=ChatInputHandlers__sendButton]:not([disabled])') || null : null;   // 19.12: Кам4 — его кнопка ChatInput
  for (let i = 0; i < 5 && box.parentElement && !btn; i++) { box = box.parentElement;
    btn = [...box.querySelectorAll("button[type=submit]")].find(vis) || [...box.querySelectorAll("button,[role=button]")].find(b => !/emoji|smile|gift/i.test((b.className || "") + " " + (b.getAttribute("aria-label") || "") + " " + (b.id || "")) && vis(b) && (/^(send|отправить|gửi|say|post)$/i.test(txt(b)) || /send|отправ|submit/i.test((b.getAttribute("aria-label") || "") + (b.title || "") + (b.className || "")))); }
  if (btn) btn.click();
  else for (const t of ["keydown", "keypress", "keyup"]) el.dispatchEvent((ev => { Object.defineProperty(ev, "keyCode", { get: () => 13 }); Object.defineProperty(ev, "which", { get: () => 13 }); return ev; })(new KeyboardEvent(t, { key: "Enter", code: "Enter", bubbles: true, cancelable: true })));
  await new Promise(r => setTimeout(r, 700));
  // 06.12 22:3x ремонтник: ManyVids очищает поле позже 0,7 с — текст в чате ушёл, а мы писали «не ушёл». Ждём очистки до ~3,5 с
  const lf = () => (el.isContentEditable ? el.innerText : el.value).trim();
  for (let i = 0; i < 14 && lf() && lf() === text.trim(); i++) await new Promise(r => setTimeout(r, 200));
  // 19.12: Кам4 иногда не берёт первое нажатие (кнопка ещё серая) — до 3 повторов: «Отправить», потом Enter
  for (let k = 0; k < 3 && P === "c4" && lf() && lf() === text.trim(); k++) {
    await new Promise(r => setTimeout(r, 900)); el.focus(); el.dispatchEvent(new Event("input", { bubbles: true }));
    const b2 = document.querySelector('button[class*=ChatInputHandlers__sendButton]:not([disabled])');
    if (b2) b2.click(); else for (const t of ["keydown", "keypress", "keyup"]) el.dispatchEvent((ev => { Object.defineProperty(ev, "keyCode", { get: () => 13 }); Object.defineProperty(ev, "which", { get: () => 13 }); return ev; })(new KeyboardEvent(t, { key: "Enter", code: "Enter", bubbles: true, cancelable: true })));
    for (let i = 0; i < 8 && lf() && lf() === text.trim(); i++) await new Promise(r => setTimeout(r, 200)); }
  const left = lf();
  return left && left === text.trim() ? { ok: false, err: "текст в поле, но не ушёл — нажми Enter на сайте" } : { ok: true };
}
