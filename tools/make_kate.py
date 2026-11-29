"""29.11 владелец: «что у Алисии — то и у Кейт, только настроено под Кейт».
Панель Кейт (kate/index.html, kate/sites/*.js) собирается из панели Алисии заменой её данных на данные Кейт.
Запуск: python tools/make_kate.py  (после любых правок alicia/index.html или alicia/sites)."""
import os, re, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A, K = os.path.join(ROOT, "alicia"), os.path.join(ROOT, "kate")
REP = [  # порядок важен: сначала длинные/точные
    ("alicia-hub.workadult.pro", "kate-hub.workadult.pro"),
    ("workadult.pro/alicia", "workadult.pro/kate"),
    ('"/alicia/', '"/kate/'), ("'/alicia/", "'/kate/"), ("`/alicia/", "`/kate/"),
    ("^_?(skitlstrynka|bad_secret|analqueenka)_?$", "^[-_]?(kittenmeow|sweet-cherry|kitten-meow|secret_bad)[-_]?$"),
    ("(.*broadcast|_?skitlstrynka)", "(.*broadcast|-?sweet-cherry)"),
    ("broadcast|skitlstrynka", "broadcast|sweet-cherry"),
    ("^_?skitlstrynka_?$", "^_?kittenmeow_?$"),
    ("_Skitlstrynka_", "-Sweet-cherry"),
    ("_skitlstrynka_", "_kittenmeow_"),
    ("live\\/cam\\/bad_secret", "live\\/cam\\/secret_bad"),
    ("/live/cam/bad_secret", "/live/cam/secret_bad"),
    ("Bad_Secret", "Secret_bad"),
    ("193919081", "226825921"),
    ("Alicia Helper", "Kate Helper"), ("AliciaHelper", "KateHelper"),
    ("alicia_reddit", "kate_reddit"),
    ("Алисия", "Кейт"),
]
LEFT = re.compile(r"(?i)skitl|bad_secret|analqueen|193919081|alicia-hub|aliciahelper|alicia helper")

def conv(src, dst):
    t = open(src, encoding="utf-8").read()
    for a, b in REP: t = t.replace(a, b)
    bad = sorted(set(m.group(0) for m in LEFT.finditer(t)))
    if bad: raise SystemExit(f"{os.path.basename(src)}: остались данные Алисии {bad}")
    open(dst, "w", encoding="utf-8", newline="").write(t)

conv(os.path.join(A, "index.html"), os.path.join(K, "index.html"))
for f in os.listdir(os.path.join(A, "sites")):
    if f == "reddit.js": continue                     # Reddit-бот только у Алисии
    conv(os.path.join(A, "sites", f), os.path.join(K, "sites", f))
print("kate собрана из alicia")
