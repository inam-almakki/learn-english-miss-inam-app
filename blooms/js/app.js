/* ============================================================
   Inam's Butterfly 🦋🌹 — App logic (FINAL VERSION)
   ============================================================ */

/* ---------------- الخلفية المتحركة ---------------- */
const PETAL_SVG = `<svg viewBox="0 0 20 30" xmlns="http://www.w3.org/2000/svg"><path d="M10 2 C16 8 18 18 10 28 C2 18 4 8 10 2 Z" fill="#ff9ecd" stroke="#ffd166" stroke-width="1"/></svg>`;

/* الصور الزخرفية العشرة */
const DECOS = [
  {cls: "deco-tl",  img: "images/rose-b.png"},
  {cls: "deco-tr",  img: "images/corner-top.png"},
  {cls: "deco-ml",  img: "images/butterfly-c.png"},
  {cls: "deco-mr",  img: "images/butterfly-a.png"},
  {cls: "deco-bl",  img: "images/corner-bottom.png"},
  {cls: "deco-br",  img: "images/rose-a.png"}
];

function buildSky() {
  const sky = document.getElementById("sky");

  // صور زخرفية ثابتة (الفراشات والورود المولدة)
  DECOS.forEach(d => {
    const el = document.createElement("div");
    el.className = "deco " + d.cls;
    el.innerHTML = `<img src="${d.img}" alt="decor">`;
    sky.appendChild(el);
  });

  // بتلات متساقطة
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("div");
    p.className = "petal-fall";
    const w = 12 + Math.random() * 14;
    p.style.cssText = `left:${Math.random() * 100}%; width:${w}px; height:${w * 1.5}px;
      animation: drift ${9 + Math.random() * 10}s linear ${-Math.random() * 20}s infinite;`;
    if (i % 2) p.style.opacity = ".4";
    p.innerHTML = PETAL_SVG;
    sky.appendChild(p);
  }
}

/* ---------------- النطق (الصوت) ---------------- */
let _voice = null;
let _speakToken = 0;
function pickVoice() {
  const voices = speechSynthesis.getVoices();
  return voices.find(v => /^en(-|$)/i.test(v.lang)) || voices[0] || null;
}
/* تقسيم النص إلى أجزاء قصيرة حتى لا يقطع محرك النطق آخر النص
   (الأفعال الشاذة: كل صيغة جزء مستقل فتُنطق الصيغ الثلاث كلها) */
function speechChunks(text) {
  const clean = String(text).replace(/\*\*\*/g, "").replace(/—/g, ", ").replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?;]+[.!?;]?/g) || [clean];
  const chunks = [];
  for (let part of parts) {
    part = part.trim();
    while (part.length > 90) {
      let cut = part.lastIndexOf(", ", 90);
      if (cut < 30) cut = part.lastIndexOf(" ", 90);
      if (cut < 30) break;
      chunks.push(part.slice(0, cut + 1).trim());
      part = part.slice(cut + 1).trim();
    }
    if (part) chunks.push(part);
  }
  return chunks;
}
function speak(text, onDone) {
  const chunks = Array.isArray(text) ? text.flatMap(speechChunks) : speechChunks(text);
  if (!chunks.length) { if (onDone) onDone(); return; }
  const token = ++_speakToken;
  if (window.TTSBridge) {
    try { TTSBridge.postMessage(JSON.stringify({ texts: chunks, rate: 0.92 })); } catch (e) {}
    if (onDone) {
      const ms = chunks.reduce((a, c) => a + Math.max(900, c.length * 95), 0);
      setTimeout(() => { if (token === _speakToken) onDone(); }, ms);
    }
    return;
  }
  if (!("speechSynthesis" in window)) { toast("Sound is not supported in this browser 🔇"); if (onDone) onDone(); return; }
  speechSynthesis.cancel();
  if (!_voice) _voice = pickVoice();
  let i = 0;
  const next = () => {
    if (token !== _speakToken) return;
    if (i >= chunks.length) { if (onDone) onDone(); return; }
    const u = new SpeechSynthesisUtterance(chunks[i++]);
    u.lang = "en-US";
    u.rate = 0.92;
    u.pitch = 1.05;
    if (_voice) u.voice = _voice;
    u.onend = () => setTimeout(next, 180);
    u.onerror = () => setTimeout(next, 180);
    speechSynthesis.speak(u);
  };
  next();
}
function stopSpeak() {
  _speakToken++;
  if (window.TTSBridge) { try { TTSBridge.postMessage(JSON.stringify({ stop: true })); } catch (e) {} }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

/* ---------------- المفضلة ---------------- */
const FAV_KEY = "bb_favs_v2";
let FAVS = {};
try { FAVS = JSON.parse(localStorage.getItem(FAV_KEY) || "{}"); } catch (e) { FAVS = {}; }
function saveFav(key, en, ar) {
  FAVS[key] = { en, ar };
  localStorage.setItem(FAV_KEY, JSON.stringify(FAVS));
  updateFavCount();
}
function removeFav(key) {
  delete FAVS[key];
  localStorage.setItem(FAV_KEY, JSON.stringify(FAVS));
  updateFavCount();
}
function isFav(key) { return !!FAVS[key]; }
function updateFavCount() {
  document.getElementById("favCount").textContent = Object.keys(FAVS).length;
}


/* ============================================================
   القفل المدفوع — A1 مجاني، والتفعيل الكامل 39 درهماً مرة واحدة
   الكود موقّع رقمياً ومرتبط بجهاز الطالبة، فيعمل دون إنترنت
   ولا ينتقل لجهاز آخر. لا توجد أكواد صالحة داخل التطبيق.
   ============================================================ */
const FREE_TENSES = ["present-simple","present-continuous","past-simple","future-will","future-going-to"];
const FREE_DIALOGUES = ["greetings","market"];
const FREE_CATS = ["basic","days","months","seasons"];
const FREE_VERBS = 12;
const FREE_IDIOMS = 5;
const PW_KEY = "bb_activation_v1";
const PW_PUBKEY = "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEhr2iYWqXLbz5CwJsxqB1fmYeFFFyC8OZ1PAE+/IXxaCw6eGdGOU7FGbLodRr2BpjXvlaLlyqLPhnqJKa55Ampg==";

/* المستخدمات قبل القفل: تقدم موجود (اسم أو نجمات) قبل أول تشغيل
   لهذه النسخة يبقى مفتوحاً كاملاً، دون قفل رجعي مفاجئ */
(function legacyCheck(){
  if (localStorage.getItem("bb_paywall_seen")) return;
  const hadProgress = !!localStorage.getItem("bb_learner") ||
    Object.keys(FAVS).length > 0;
  if (hadProgress) localStorage.setItem(PW_KEY, JSON.stringify({legacy:true}));
  localStorage.setItem("bb_paywall_seen","1");
})();

function isUnlocked(){
  try { return !!JSON.parse(localStorage.getItem(PW_KEY) || "null"); }
  catch(e){ return false; }
}
function deviceSecret(){
  let d = localStorage.getItem("bb_device");
  if (!d){
    const a = new Uint8Array(16); crypto.getRandomValues(a);
    d = [...a].map(x=>x.toString(16).padStart(2,"0")).join("");
    localStorage.setItem("bb_device", d);
  }
  return d;
}
async function deviceCode(){
  const buf = await crypto.subtle.digest("SHA-256",
    new TextEncoder().encode(deviceSecret()));
  const bytes = new Uint8Array(buf);
  const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let out = "", bits = 0, val = 0;
  for (const b of bytes){
    val = (val << 8) | b; bits += 8;
    while (bits >= 5){ out += abc[(val >>> (bits - 5)) & 31]; bits -= 5; }
    if (out.length >= 10) break;
  }
  return out.slice(0,10);
}
function b32decode(str){
  const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = 0, val = 0; const out = [];
  for (const c of str){
    const i = abc.indexOf(c); if (i < 0) return null;
    val = (val << 5) | i; bits += 5;
    if (bits >= 8){ out.push((val >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
async function verifyCode(raw){
  const clean = String(raw || "").toUpperCase().replace(/[^A-Z2-7]/g,"");
  if (!clean.startsWith("INAM") || clean.length < 20) return false;
  const serial = clean.slice(4,10);
  const sig = b32decode(clean.slice(10));
  if (!sig || sig.length !== 64) return false;
  const dc = await deviceCode();
  const payload = new TextEncoder().encode(`butterfly|${dc}|${serial}`);
  try {
    const key = await crypto.subtle.importKey("spki",
      Uint8Array.from(atob(PW_PUBKEY), c=>c.charCodeAt(0)),
      {name:"ECDSA", namedCurve:"P-256"}, false, ["verify"]);
    return await crypto.subtle.verify(
      {name:"ECDSA", hash:"SHA-256"}, key, sig, payload);
  } catch(e){ return false; }
}
async function renderActivation(){
  const dc = await deviceCode();
  render(`
    <div class="activation">
      <div class="welcome-badge"><span class="wb-ar">رحلة الطلاقة والإلهام</span><span class="wb-dot">·</span><span class="wb-level" dir="ltr">A1 - B2</span></div>
      <div class="activation-butterfly"><img src="images/app-icon.png" alt="Inam's Butterfly"></div>
      <h1 class="welcome-title">Inam's Butterfly</h1>
      <p class="welcome-title-ar">فراشة إنعام</p>
      <div class="activation-box">
        <div class="activation-box-title">بالتفعيل ينفتح لك</div>
        <ul>
          <li>مستويات A2 وB1 وB2 كاملة</li>
          <li>كل الأزمنة والحوارات والتعبيرات</li>
          <li>المفردات والأفعال الشاذة والألعاب</li>
        </ul>
      </div>
      <div class="activation-price">39 درهماً فقط</div>
      <p class="activation-note">مرة واحدة · مدى الحياة · بدون اشتراك شهري<br>
      مستوى A1 يبقى مجانياً كاملاً دائماً</p>
      <div class="activation-device">رمز جهازك: <strong dir="ltr" id="deviceCode">${dc}</strong>
        <button class="ghost-btn" onclick="copyDeviceCode()">نسخ</button><br>
        <span>أرسليه مع طلب التفعيل حتى يُصنع كودك الخاص بجهازك</span></div>
      <input id="activationInput" class="welcome-input activation-input" type="text"
        placeholder="أدخلي كود التفعيل هنا" autocomplete="off" dir="ltr">
      <div class="activation-error" id="activationError"></div>
      <button class="welcome-start activation-btn" onclick="submitActivation()">تفعيل التطبيق</button>
      <a class="activation-order" href="https://www.instagram.com/inam_bookstore" target="_blank" rel="noopener">اطلبي الكود عبر إنستغرام</a>
      <button class="ghost-btn" onclick="navTo('home')">رجوع للمحتوى المجاني A1</button>
    </div>`);
  window.scrollTo(0,0);
}
window.copyDeviceCode = async () => {
  const dc = await deviceCode();
  try { await navigator.clipboard.writeText(dc); toast("تم نسخ رمز الجهاز 🦋"); }
  catch(e){ toast(dc); }
};
window.submitActivation = async () => {
  const input = document.getElementById("activationInput");
  const err = document.getElementById("activationError");
  err.textContent = "";
  const ok = await verifyCode(input.value);
  if (!ok){
    err.textContent = "الكود غير صحيح أو مصنوع لجهاز آخر. تأكدي من نسخه كاملاً كما وصلك، أو راسلينا على إنستغرام.";
    return;
  }
  localStorage.setItem(PW_KEY, JSON.stringify({activated:true, at:Date.now()}));
  toast("🎉 تم التفعيل! كل المستويات مفتوحة الآن");
  navTo("home");
};
function lockedTile(onclick, icon, en, ar, free){
  if (free || isUnlocked())
    return `<div class="tile" onclick="${onclick}"><span class="icon">${icon}</span><span class="t-en">${esc(en)}</span><span class="t-ar">${esc(ar)}</span></div>`;
  return `<div class="tile locked" onclick="renderActivation()"><span class="icon">${icon}</span><span class="t-en">${esc(en)} 🔒</span><span class="t-ar">${esc(ar)} · بالتفعيل</span></div>`;
}

/* ---------------- أدوات ---------------- */
const app = document.getElementById("app");

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/* تمرير النصوص داخل onclick بأمان: الفاصلة العليا في don't / I'm
   كانت تكسر الزر فلا يعمل الصوت في كل جملة فيها اختصار */
function jsArg(s) { return esc(JSON.stringify(String(s))); }
function renderSentence(raw) {
  // ***word*** => خط ذهبي تحت الكلمة
  const parts = esc(raw).split("***");
  let html = "";
  for (let i = 0; i < parts.length; i++) {
    html += (i % 2 === 1) ? `<span class="key">${parts[i]}</span>` : parts[i];
  }
  return html;
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 1800);
}
function render(html) { app.innerHTML = html; }
function navTo(page, arg) {
  stopSpeak();
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.page === page || (page === "tense" && b.dataset.page === "tenses") || (page === "dialogue" && b.dataset.page === "dialogues")));
  if (page === "home") renderHome();
  else if (page === "tenses") renderTenses();
  else if (page === "tense") renderTense(arg);
  else if (page === "dialogues") renderDialogues();
  else if (page === "dialogue") renderDialogue(arg);
  else if (page === "fun") renderFun();
  else if (page === "extras") renderExtras();
  else if (page === "favorites") renderFavorites();
  window.scrollTo(0, 0);
}

/* ============================================================
   الصفحة الرئيسية
   ============================================================ */
function renderHome() {
  const dailyPool = isUnlocked() ? FLASHCARDS : FLASHCARDS.filter(f => FREE_CATS.includes(f.cat));
  const daily = dailyPool[Math.floor(Math.random() * dailyPool.length)];
  const learner = localStorage.getItem("bb_learner") || "";
  render(`
    <div class="hero">
      <img class="hero-img" src="images/hero2.jpg" alt="Butterfly & roses">
      <h2>🦋 Inam's Butterfly</h2>
      <p>${learner ? `👋 Welcome, <strong>${esc(learner)}</strong>!<br>` : ""}Learn English from <strong>A1</strong> to <strong>B2</strong> — through colors, stories, voices, and a garden of beautiful knowledge.<br>
      <span class="badge-level">A1 · A2 · B1 · B2</span></p>
    </div>
    <img class="deco-strip" src="images/banner-strip.png" alt="decor">

    <div class="card">
      <div class="form-title">✨ What will you learn today?</div>
      <div class="grid">
        <div class="tile" onclick="navTo('tenses')"><span class="icon">⏳</span><span class="t-en">Tenses</span><span class="t-ar">الأزمنة</span></div>
        <div class="tile" onclick="navTo('dialogues')"><span class="icon">💬</span><span class="t-en">Dialogues</span><span class="t-ar">الحوارات</span></div>
        <div class="tile" onclick="navTo('fun')"><span class="icon">🎯</span><span class="t-en">Fun Zone</span><span class="t-ar">المرح</span></div>
        <div class="tile" onclick="navTo('extras')"><span class="icon">🎴</span><span class="t-en">Extras</span><span class="t-ar">إضافات</span></div>
        <div class="tile" onclick="navTo('favorites')"><span class="icon">⭐</span><span class="t-en">My Stars</span><span class="t-ar">نجماتي</span></div>
      </div>
    </div>

    <div class="quick-word">
      <div><div class="qw-en">🌟 Word of the Day</div><div class="qw-ar">كلمة اليوم — ${esc(daily.ar)}</div></div>
      <button class="speak-btn" onclick="speakWord(${jsArg(daily.en)})">🔊</button>
    </div>
    ${isUnlocked() ? "" : `<div class="quick-word" onclick="renderActivation()" style="cursor:pointer">
      <div><div class="qw-en">🔓 Unlock A2 · B1 · B2</div><div class="qw-ar">مستوى A1 مجاني كاملاً — فعّلي كل المستويات بـ39 درهماً مرة واحدة</div></div>
      <span class="chip">تفعيل</span>
    </div>`}
    <div class="quick-word">
      <div><div class="qw-en">📈 Learning Path</div><div class="qw-ar">ابدأ من A1 وارتفع تدريجياً إلى B2 بخطوات ممتعة</div></div>
      <span class="chip">🦋 Daily practice</span>
    </div>
  `);
  window.speakWord = (en) => speak(en, () => toast("🔊 " + en));
}

/* ============================================================
   صفحة الأزمنة
   ============================================================ */
function renderTenses() {
  const tiles = TENSES.map(t => {
    const free = FREE_TENSES.includes(t.id) || isUnlocked();
    return `<div class="tense-tile${free ? "" : " locked"}" onclick="${free ? `navTo('tense','${t.id}')` : "renderActivation()"}">
      <span class="icon">${t.icon}</span>
      <span class="t-en">${esc(t.en)}${free ? "" : " 🔒"}</span>
      <span class="t-ar">${esc(t.ar)}${free ? "" : " · بالتفعيل"}</span>
    </div>`;
  }).join("");
  render(`
    <h1 class="page-title">⏳ The Twelve Tenses</h1>
    <p class="page-sub">الأزمنة الاثنا عشر — كل زمن بثلاث حالات: مثبت · نفي · سؤال + قصة</p>
    <div class="card"><div class="tense-grid">${tiles}</div></div>
  `);
}

function renderTense(id) {
  if (!FREE_TENSES.includes(id) && !isUnlocked()) { renderActivation(); return; }
  const t = TENSES.find(x => x.id === id);
  if (!t) { navTo("tenses"); return; }
  const pattern = t.pattern.map(p => `<span class="${p[0]}">${esc(p[1])}</span>`).join(" + ");
  const markers = t.markers.map(m => `<span class="chip">🔑 ${esc(m.en)} — ${esc(m.ar)}</span>`).join("");
  const form = (cls, label, f) => `
    <div class="form-block">
      <div class="form-title"><span class="dot ${cls}"></span>${label}</div>
      <div class="form-rule">📖 ${esc(f.ruleAr)}</div>
      ${f.sentences.map(s => `<div class="sent"><div class="txt">${renderSentence(s.en)}<span class="ar-line">${esc(s.ar)}</span></div><button class="speak-btn" onclick="speakSentence(this,${jsArg(s.en.replace(/\*\*\*/g, ""))})">🔊</button></div>`).join("")}
    </div>`;
  const storyLines = t.story.map((s, i) => `<div class="story-line" id="storyLine${i}"><div class="story-txt">${renderSentence(s.en)}<span class="ar-line">${esc(s.ar)}</span></div><button class="speak-btn" onclick="speakSentence(this,${jsArg(s.en.replace(/\*\*\*/g, ""))})">🔊</button></div>`).join("");
  render(`
    <button class="back-btn" onclick="navTo('tenses')">← Back to Tenses</button>
    <h1 class="page-title">${t.icon} ${esc(t.en)}</h1>
    <p class="page-sub">${esc(t.ar)}</p>
    <div class="card">
      <div class="pattern">${pattern}</div>
      <div class="form-rule">📖 <strong>شرح الزمن:</strong> ${esc(t.rule)}</div>
      <div class="form-title"><span class="dot aff"></span>🔑 Key Words — الكلمات الدالة على هذا الزمن</div>
      <div>${markers}</div>
    </div>
    <div class="card">
      ${form("aff", "✔ Affirmative — المثبت", t.aff)}
      ${form("neg", "✘ Negative — النفي", t.neg)}
      ${form("q", "❓ Question — السؤال", t.q)}
      <div class="story-box">
        <div class="story-head">
          <strong>🦋 A Little Story — قصة قصيرة</strong>
          <button class="play-story" id="playStory" onclick="playStory('${id}')">▶ Play Story</button>
        </div>
        ${storyLines}
      </div>
    </div>
  `);
}

window.speakSentence = (btn, text) => {
  document.querySelectorAll(".speak-btn.playing").forEach(b => b.classList.remove("playing"));
  btn.classList.add("playing");
  speak(text, () => btn.classList.remove("playing"));
};

window.playStory = (id) => {
  const t = TENSES.find(x => x.id === id);
  const btn = document.getElementById("playStory");
  if (btn.dataset.playing === "1") { stopSpeak(); btn.dataset.playing = ""; btn.textContent = "▶ Play Story"; document.querySelectorAll(".story-line.now").forEach(l => l.classList.remove("now")); return; }
  let i = 0;
  document.querySelectorAll(".story-line.now").forEach(l => l.classList.remove("now"));
  btn.dataset.playing = "1";
  btn.textContent = "⏹ Stop";
  const next = () => {
    if (i >= t.story.length) {
      document.querySelectorAll(".story-line.now").forEach(l => l.classList.remove("now"));
      btn.dataset.playing = ""; btn.textContent = "▶ Play Story"; return;
    }
    document.querySelectorAll(".story-line.now").forEach(l => l.classList.remove("now"));
    const line = document.getElementById("storyLine" + i);
    if (line) line.classList.add("now");
    const text = t.story[i].en.replace(/\*\*\*/g, "");
    speak(text, () => { i++; setTimeout(next, 350); });
  };
  next();
};

/* ============================================================
   صفحة الحوارات (8 حوارات)
   ============================================================ */
function renderDialogues() {
  const tiles = DIALOGUES.map(d =>
    lockedTile(`navTo('dialogue','${d.id}')`, d.icon, d.en, d.ar, FREE_DIALOGUES.includes(d.id))
  ).join("");
  render(`
    <h1 class="page-title">💬 Daily Life Dialogues</h1>
    <p class="page-sub">أهم الحوارات في حياتنا اليومية — 8 حوارات صوتية ومكتوبة</p>
    <div class="card"><div class="dialogue-grid">${tiles}</div></div>
  `);
}

function renderDialogue(id) {
  if (!FREE_DIALOGUES.includes(id) && !isUnlocked()) { renderActivation(); return; }
  const d = DIALOGUES.find(x => x.id === id);
  if (!d) { navTo("dialogues"); return; }
  const lines = d.lines.map(l => `
    <div class="dialogue-line">
      <div class="speaker ${l.s}">${l.s === "a" ? "A" : "B"}</div>
      <div class="line-body">
        <div><div class="line-en">${esc(l.en)}</div><div class="line-ar">${esc(l.ar)}</div></div>
        <button class="speak-btn" onclick="speakSentence(this,${jsArg(l.en)})">🔊</button>
      </div>
    </div>`).join("");
  const phrases = d.phrases.map(p => `
    <div class="phrase-row">
      <div><div class="pf-en">${esc(p.en)}</div><div class="pf-ar">${esc(p.ar)}</div></div>
      <button class="speak-btn" onclick="speakSentence(this,${jsArg(p.en)})" style="padding:5px 8px">🔊</button>
      <button class="star-btn ${isFav("d:" + d.id + ":" + p.en) ? "saved" : ""}" onclick="toggleFav(${jsArg("d:" + d.id + ":" + p.en)},${jsArg(p.en)},${jsArg(p.ar)},this)">★</button>
    </div>`).join("");
  render(`
    <button class="back-btn" onclick="navTo('dialogues')">← Back to Dialogues</button>
    <h1 class="page-title">${d.icon} ${esc(d.en)}</h1>
    <p class="page-sub">${esc(d.ar)}</p>
    <div class="card">${lines}</div>
    <div class="card">
      <div class="form-title">⭐ Key Phrases & Verbs — أهم الأفعال والعبارات</div>
      ${phrases}
      <div class="rule-note">اضغط ★ لحفظ العبارة في «نجماتي»، واضغط 🔊 للنطق.</div>
    </div>
  `);
}

window.toggleFav = (key, en, ar, btn) => {
  if (isFav(key)) { removeFav(key); btn.classList.remove("saved"); toast("Removed from Stars ✨"); }
  else { saveFav(key, en, ar); btn.classList.add("saved"); toast("Saved to Stars ⭐"); }
};

/* ============================================================
   صفحة المرح — لعبة مطابقة التعبيرات الاصطلاحية
   ============================================================ */
let gameState = null;
function renderFun() {
  render(`
    <h1 class="page-title">🎯 Fun Zone — Idioms</h1>
    <p class="page-sub">طابِق كل تعبير إنجليزي مع معناه بالعربية — اضغط البطاقات واجمع الأزواج المتطابقة</p>
    <div class="card">
      <div class="game-hud">
        <div class="hud-box"><span class="num" id="hudPairs">0</span><span class="lbl">Pairs</span></div>
        <div class="hud-box"><span class="num" id="hudMoves">0</span><span class="lbl">Moves</span></div>
        <div class="hud-box"><span class="num" id="hudLeft">${(isUnlocked() ? IDIOM_KEYS.length : FREE_IDIOMS) * 2}</span><span class="lbl">Cards</span></div>
      </div>
      <div class="game-grid" id="gameGrid"></div>
      <div class="game-actions">
        <button class="ghost-btn" onclick="renderFun()">🔄 New Game</button>
      </div>
    </div>
  `);
  startGame();
}

function startGame() {
  const pool = isUnlocked() ? IDIOM_KEYS : IDIOM_KEYS.slice(0, FREE_IDIOMS);
  const deck = [...pool, ...pool]
    .map(c => ({ ...c, k: c.id + "_" + Math.random() }))
    .sort(() => Math.random() - 0.5);
  gameState = { deck, open: [], moves: 0, pairs: 0, busy: false };
  const grid = document.getElementById("gameGrid");
  grid.innerHTML = deck.map(c => `
    <div class="game-card" data-k="${esc(c.k)}" data-id="${c.id}" onclick="flipCard(${jsArg(c.k)})">
      <div class="inner">
        <div class="face front">
          <span class="en">${esc(c.en)}</span>
          <button class="mini-speak" onclick="speakIdiom(${jsArg(c.en)},event)" title="Listen">🔊</button>
        </div>
        <div class="face back">
          <span class="ar">${esc(c.ar)}</span>
          <button class="mini-speak" onclick="speakIdiom(${jsArg(c.en)},event)" title="Listen">🔊</button>
        </div>
      </div>
    </div>`).join("");
  updateHud();
}

window.speakIdiom = (en, ev) => {
  if (ev) ev.stopPropagation();
  speak(en);
};

window.flipCard = (k) => {
  if (!gameState || gameState.busy) return;
  const card = document.querySelector(`.game-card[data-k="${CSS.escape(k)}"]`);
  if (!card || card.classList.contains("flipped") || card.classList.contains("matched")) return;
  card.classList.add("flipped");
  const id = card.dataset.id;
  const idiom = IDIOM_KEYS.find(x => x.id == id);
  if (idiom) speak(idiom.en);
  gameState.open.push(card);
  if (gameState.open.length === 2) {
    gameState.busy = true;
    gameState.moves++;
    document.getElementById("hudMoves").textContent = gameState.moves;
    const [a, b] = gameState.open;
    if (a.dataset.id === b.dataset.id) {
      a.classList.add("matched"); b.classList.add("matched");
      gameState.pairs++;
      document.getElementById("hudPairs").textContent = gameState.pairs;
      document.getElementById("hudLeft").textContent = gameState.deck.length - gameState.pairs * 2;
      gameState.open = []; gameState.busy = false;
      const idiom = IDIOM_KEYS.find(x => x.id == a.dataset.id);
      if (idiom) speak(idiom.en);
      if (gameState.pairs * 2 === gameState.deck.length) {
        toast(isUnlocked() ? "🎉 Amazing! You matched all 20 idioms!" : "🎉 أحسنت! فعّلي التطبيق لفتح كل التعبيرات العشرين");
      }
    } else {
      setTimeout(() => {
        a.classList.remove("flipped"); b.classList.remove("flipped");
        gameState.open = []; gameState.busy = false;
      }, 750);
    }
  }
};

function updateHud() {
  document.getElementById("hudPairs").textContent = gameState ? gameState.pairs : 0;
  document.getElementById("hudMoves").textContent = gameState ? gameState.moves : 0;
  document.getElementById("hudLeft").textContent = gameState ? gameState.deck.length - gameState.pairs * 2 : 0;
}

/* ============================================================
   الإضافات — المفردات، الأفعال الشاذة، النصائح
   ============================================================ */
let extrasTab = "flash";
let flashCat = "all";
const CAT_NAMES = {
  all: "🌐 All", basic: "🏠 Basics", days: "📅 Days", months: "📆 Months",
  seasons: "🌦️ Seasons", animals: "🦁 Animals", vegetables: "🥬 Vegetables", fruits: "🍓 Fruits"
};

function renderExtras() {
  render(`
    <h1 class="page-title">🎴 Extras — Boost Your English</h1>
    <p class="page-sub">إضافات تقوّي لغتك: مفردات · أفعال شاذة · نصائح</p>
    <div class="tabs">
      <button class="tab ${extrasTab === "flash" ? "active" : ""}" onclick="setTab('flash')">🔤 Vocabulary</button>
      <button class="tab ${extrasTab === "verbs" ? "active" : ""}" onclick="setTab('verbs')">⚡ Irregular Verbs</button>
      <button class="tab ${extrasTab === "tips" ? "active" : ""}" onclick="setTab('tips')">💡 Tips</button>
    </div>
    <div id="extrasBody"></div>
  `);
  if (extrasTab === "flash") renderFlashcards();
  else if (extrasTab === "verbs") renderVerbs();
  else renderTips();
}
window.setTab = (t) => { extrasTab = t; renderExtras(); };

function renderFlashcards() {
  const cats = Object.keys(CAT_NAMES).filter(c => isUnlocked() || c === "all" || FREE_CATS.includes(c));
  const chips = cats.map(c => `<button class="tab ${flashCat === c ? "active" : ""}" style="padding:6px 14px;font-size:.82rem" onclick="setFlashCat('${c}')">${CAT_NAMES[c]}</button>`).join("");
  const list = FLASHCARDS.filter(f => (isUnlocked() || FREE_CATS.includes(f.cat)) && (flashCat === "all" || f.cat === flashCat));
  const cards = list.map(f => `
    <div class="flashcard" onclick="flipFlash(this,${jsArg(f.en)})">
      <div class="inner">
        <div class="face front"><span class="flash-emoji">${f.emoji}</span><span class="flash-en">${esc(f.en)}</span></div>
        <div class="face back"><span class="flash-en">${esc(f.en)}</span><span class="flash-ar">${esc(f.ar)}</span></div>
      </div>
    </div>`).join("");
  document.getElementById("extrasBody").innerHTML = `
    <div class="card">
      <div class="form-title">📖 Vocabulary Cards — ${list.length} words — اضغط البطاقة لتقلبها ونطق الكلمة</div>
      <div class="tabs">${chips}</div>
      <div class="flash-grid">${cards}</div>
    </div>`;
}
window.setFlashCat = (c) => { flashCat = c; renderFlashcards(); };
window.flipFlash = (el, en) => {
  el.classList.toggle("flipped");
  speak(en);
};

function renderVerbs() {
  const verbList = isUnlocked() ? IRREGULAR_VERBS : IRREGULAR_VERBS.slice(0, FREE_VERBS);
  const rows = verbList.map(v => `
    <tr>
      <td>${esc(v.v1)} <span class="ar-meaning">${esc(v.ar)}</span></td>
      <td>${esc(v.v2)}</td><td>${esc(v.v3)}</td>
      <td style="text-align:center;white-space:nowrap">
        <button class="mini-speak" onclick="speakVerb(${jsArg(v.v1)},${jsArg(v.v2)},${jsArg(v.v3)},event)" title="Listen: ${esc(v.v1)} / ${esc(v.v2)} / ${esc(v.v3)}">🔊</button>
        <button class="star-btn ${isFav("v:" + v.v1) ? "saved" : ""}" style="padding:4px 9px" onclick="toggleFav(${jsArg("v:" + v.v1)},${jsArg(v.v1 + " — " + v.v2 + " — " + v.v3)},${jsArg("الفعل الشاذ: " + v.v1 + " (" + v.ar + ")")},this)">★</button>
      </td>
    </tr>`).join("");
  document.getElementById("extrasBody").innerHTML = `
    <div class="card">
      <div class="form-title">⚡ ${verbList.length} Irregular Verbs — معنى كل فعل بالعربية، 🔊 للنطق، واحفظ بالنجمة</div>
      <table class="verb-table">
        <thead><tr><th>Base + المعنى</th><th>Past</th><th>Past Participle</th><th>🔊 / ★</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="rule-note">Base = الفعل الأصلي · Past = الماضي · Past Participle = التصريف الثالث · اضغط 🔊 لتسمع الأشكال الثلاثة</div>
    </div>`;
}
window.speakVerb = (v1, v2, v3, ev) => {
  if (ev) ev.stopPropagation();
  speak([v1, v2, v3]);
};

function renderTips() {
  const items = TIPS.map(t => `
    <div class="tip-item">
      <div class="tip-ico">💡</div>
      <div><div class="tip-en">${esc(t.en)}</div><div class="tip-ar">${esc(t.ar)}</div></div>
    </div>`).join("");
  document.getElementById("extrasBody").innerHTML = `<div class="card">${items}</div>`;
}

/* ============================================================
   المفضلة (نجماتي)
   ============================================================ */
function renderFavorites() {
  const keys = Object.keys(FAVS);
  if (!keys.length) {
    render(`
      <h1 class="page-title">⭐ My Stars</h1>
      <div class="card"><div class="empty-note">
      🦋 No favorites yet — احفظ العبارات والأفعال بالنجمة 🌟<br><br>
      جرب الحوارات في صفحة <strong>Dialogues</strong> أو الأفعال في <strong>Extras</strong>.
      </div></div>`);
    return;
  }
  const items = keys.map(k => {
    const f = FAVS[k];
    return `<div class="phrase-row">
      <div><div class="pf-en">${esc(f.en)}</div><div class="pf-ar">${esc(f.ar)}</div></div>
      <button class="speak-btn" onclick="speakSentence(this,${jsArg(f.en)})" style="padding:5px 8px">🔊</button>
      <button class="star-btn saved" onclick="removeFavAt(${jsArg(k)},this)">★</button>
    </div>`;
  }).join("");
  render(`
    <h1 class="page-title">⭐ My Stars</h1>
    <p class="page-sub">${keys.length} محفوظة — راجع ما حفظته واختر ما تريد</p>
    <div class="card">${items}</div>
  `);
}
window.removeFavAt = (k, btn) => {
  removeFav(k);
  btn.classList.remove("saved");
  btn.innerHTML = "☆";
  toast("Removed from Stars ✨");
};

/* ============================================================
   التشغيل
   ============================================================ */
document.querySelectorAll(".nav-btn").forEach(b => {
  b.addEventListener("click", () => navTo(b.dataset.page));
});
document.getElementById("favBell").addEventListener("click", () => navTo("favorites"));
if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = () => { _voice = pickVoice(); };
  _voice = pickVoice();
}

buildSky();
updateFavCount();
navTo("home");
