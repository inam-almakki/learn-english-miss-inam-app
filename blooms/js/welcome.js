/* ============================================================
   Inam's Butterfly 🦋 — Welcome Screen
   شاشة ترحيب فاخرة: فراشة ذهبية على بنفسجي، شارة A1 → B2،
   اسم المتعلم وزر بدء الرحلة
   إعداد وفكرة: المعلمة إنعام سعدي المكي
   ============================================================ */

const WELCOME_HTML = `
<div class="welcome" id="welcome">
  <div class="welcome-glow"></div>
  <div class="welcome-inner">
    <div class="welcome-badge"><span class="wb-ar">رحلة الطلاقة والإلهام</span><span class="wb-dot">·</span><span class="wb-level" dir="ltr">A1 → B2</span></div>

    <div class="welcome-butterfly" id="welcomeButterfly">
      <img src="images/golden-butterfly.jpg" alt="Inam's Golden Butterfly">
    </div>

    <h1 class="welcome-title">Inam's Butterfly</h1>
    <p class="welcome-title-ar">فراشة إنعام</p>
    <p class="welcome-sub">Stories, tenses, dialogues, idioms &amp; games — a golden path from your first word to fluent English.</p>
    <p class="welcome-sub-ar">قصص وأزمنة وحوارات وتعابير وألعاب تقودك من أول كلمة إلى الطلاقة.</p>

    <div class="welcome-form">
      <label class="welcome-label" for="learnerName">What's your name?<span>اكتب اسمك للترحيب</span></label>
      <input id="learnerName" class="welcome-input" type="text" maxlength="30" placeholder="Your name...  اسمك..." autocomplete="off">
      <button class="welcome-start" id="welcomeStart">ابدأ الرحلة <span class="ws-star">✦</span> Begin the journey</button>
    </div>

    <div class="welcome-greet" id="welcomeGreet" hidden></div>

    <p class="welcome-credit">إعداد وفكرة: المعلمة <strong>إنعام سعدي المكي</strong></p>
    <p class="welcome-credit-en">Prepared &amp; conceived by Teacher <strong>Inam Saadi Al-Makki</strong></p>
  </div>
</div>
`;

(function initWelcome() {
  document.body.insertAdjacentHTML("beforeend", WELCOME_HTML);

  const overlay = document.getElementById("welcome");
  const input = document.getElementById("learnerName");
  const greet = document.getElementById("welcomeGreet");
  const startBtn = document.getElementById("welcomeStart");

  const saved = localStorage.getItem("bb_learner");
  if (saved) {
    input.value = saved;
    greet.hidden = false;
    greet.innerHTML = `👋 Welcome back, <strong>${escForWelcome(saved)}</strong> — أهلاً بعودتك!`;
  }

  input.addEventListener("input", () => {
    const v = input.value.trim();
    if (v) {
      greet.hidden = false;
      greet.innerHTML = `👋 Welcome, <strong>${escForWelcome(v)}</strong> — أهلاً بك!`;
    } else {
      greet.hidden = true;
    }
  });

  startBtn.addEventListener("click", () => {
    const name = input.value.trim() || "Learner";
    localStorage.setItem("bb_learner", name);
    overlay.classList.add("hidden");
    setTimeout(() => { overlay.style.display = "none"; }, 600);
    if (typeof navTo === "function") navTo("home");
    if (typeof toast === "function") toast("🦋 Welcome, " + name + "! Let's learn together.");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startBtn.click();
  });
})();

function escForWelcome(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
