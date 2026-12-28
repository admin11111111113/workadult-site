// Backend URL — токены хранятся безопасно на сервере
const BACKEND = "https://workadult-orders.onrender.com";

// Подпись источника: с какой страницы пришло сообщение
function srcTag() {
  var path = location.pathname || "/";
  var map = {
    "/": "Главная страница",
    "/konsultaciya.html": "Заявка на расширение"
  };
  var name = map[path] || ((document.title || "").split("|")[0].trim() || "Сайт");
  return "\n\n━━━━━━━━━━━━━━━━\n📍 Источник: <b>" + name + "</b>\n🔗 " + location.host + path;
}


async function sendToTelegram(type, text) {
  try {
    const resp = await fetch(`${BACKEND}/send`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({type, text})
    });
    return resp.ok;
  } catch(e) { return false; }
}

// 27.11 владелец «вписали простое слово — написать невозможно»: ник Telegram проверяем по формату и шлём ссылкой t.me/ник
function tgNick(form) {
  const el = form.querySelector("[name=telegram]"); if (!el) return "";
  let v = (el.value || "").trim().replace(/^(https?:\/\/)?(www\.)?(t\.me|telegram\.me)\//i, "").replace(/^@+/, "").replace(/[\/?#\s].*$/, "");
  if (!/^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v) || /__/.test(v) || /_$/.test(v)) {
    alert("Впиши свой ник из Telegram — он начинается с @ и пишется латиницей, например @anna_cam.\nГде найти: Telegram → Настройки → Имя пользователя.\nЕсли ника нет — создай его там же, это 10 секунд.");
    el.focus(); return null;
  }
  el.value = "@" + v; return v;
}
// 07.12 владелец: анкета пропускала несуществующие ники (@immor_we) — проверяем, что такой ник реально есть в Telegram
async function tgNickLive(form) {
  const v = tgNick(form); if (!v) return v;
  const btn = form.querySelector("button[type=submit]");
  const was = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = "Проверяем ник..."; }
  let ex = null;
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 6000);
    const r = await fetch("https://tg-nick-check.videorils.workers.dev/?u=" + encodeURIComponent(v), { signal: ctl.signal });
    ex = (await r.json()).exists;
  } catch (e) { ex = null; }
  if (btn) { btn.disabled = false; btn.textContent = was; }
  if (ex === false) {
    alert("Ника @" + v + " нет в Telegram — проверь, нет ли ошибки.\nСвой ник смотри: Telegram → Настройки → Имя пользователя (начинается с @).\nЕсли ника нет — создай его там же, это 10 секунд.");
    const el = form.querySelector("[name=telegram]"); if (el) el.focus();
    return null;
  }
  return v;
}
function tgLine(v) { return `📱 Telegram: @${v} — <a href="https://t.me/${v}">написать</a>\n`; }

// Вопрос/поддержка
async function submitQuestion(event) {
  event.preventDefault();
  const form = event.target;
  const nick = await tgNickLive(form); if (nick === null) return;
  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true; btn.textContent = "Отправляем...";
  const data = Object.fromEntries(new FormData(form));
  const text = `❓ <b>ВОПРОС / ПОДДЕРЖКА</b>\n\n` +
    `👤 Имя: ${data.name || "—"}\n` +
    tgLine(nick) +
    `💬 Вопрос: ${data.question}` + srcTag();
  const ok = await sendToTelegram("feedback", text);
  btn.disabled = false; btn.textContent = "Отправить";
  if (ok) { form.reset(); form.nextElementSibling.style.display = "block"; }
  else alert("Ошибка. Напишите: @workadultpro");
}

document.addEventListener("DOMContentLoaded", () => {
  // Бургер меню
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }
});
