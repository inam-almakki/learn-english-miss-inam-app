/* ============================================================
   Inam's Butterfly 🦋 — Welcome Screen (ANIMATED)
   شاشة ترحيب محركة: فراشة ذهبية فاخرة ترفرف أجنحتها
   + اسم المتعلم + ترحيب
   إعداد وفكرة: المعلمة إنعام سعدي المكي
   ============================================================ */

const WELCOME_HTML = `
<div class="welcome" id="welcome">
  <div class="welcome-glow"></div>
  <div class="welcome-inner">
    <!-- الفراشة الذهبية المحركة: أجنحة مولدة + رفرفة -->
    <div class="welcome-butterfly" id="welcomeButterfly">
      <img class="wing-l" src="images/wing-left.png" alt="">
      <img class="wing-r" src="images/wing-right.png" alt="">
      <svg class="butterfly-body" viewBox="0 0 40 110" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="20" cy="62" rx="4.5" ry="44" fill="#2a0a3a"/>
        <circle cx="20" cy="14" r="5.5" fill="#2a0a3a"/>
        <path d="M20 14 C14 4 10 0 5 -2" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>
        <path d="M20 14 C26 4 30 0 35 -2" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>
        <circle cx="4.5" cy="-1" r="2.6" fill="#ffd166"/>
        <circle cx="35.5" cy="-1" r="2.6" fill="#ffd166"/>
      </svg>
    </div>

    <h1 class="welcome-title">Inam's Butterfly</h1>
    <p class="welcome-sub">Learn English — A1 to B2<br>فراشات ذهبية وورود تفتح أمامك رحلة التعلم</p>

    <div class="welcome-form">
      <label class="welcome-label" for="learnerName">اسمك · Your Name</label>
      <input id="learnerName" class="welcome-input" type="text" maxlength="30" placeholder="اكتب اسمك هنا / Type your name" autocomplete="off">
      <button class="welcome-start" id="welcomeStart">ابدأ الرحلة · Let's Begin 🦋</button>
    </div>

    <div class="welcome-greet" id="welcomeGreet" hidden></div>

    <p class="welcome-credit">إعداد وفكرة: المعلمة <strong>إنعام سعدي المكي</strong></p>
    <p class="welcome-credit-en">Designed & created by <strong>Ms. Inam Saadi Al-Makki</strong></p>
  </div>
</div>
`;

(function initWelcome() {
  // إضافة شاشة الترحيب فوق التطبيق
  document.body.insertAdjacentHTML("beforeend", WELCOME_HTML);

  const overlay = document.getElementById("welcome");
  const input = document.getElementById("learnerName");
  const greet = document.getElementById("welcomeGreet");
  const startBtn = document.getElementById("welcomeStart");

  // تعبئة الاسم السابق إن وُجد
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
    // إعادة رسم الصفحة الرئيسية لتظهر التحية باسم المتعلم
    if (typeof navTo === "function") navTo("home");
    if (typeof toast === "function") toast("🦋 Welcome, " + name + "! Let's learn together.");
  });

  // السماح بالدخول بضغط زر Enter
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startBtn.click();
  });
})();

function escForWelcome(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
