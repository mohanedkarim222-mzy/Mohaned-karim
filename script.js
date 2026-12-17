(function () {
  "use strict";

  /* ===== الوضع الفاتح / الداكن ===== */
  var root = document.documentElement;
  var KEY = "fe-theme";

  function savedTheme() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveTheme(t) {
    try { localStorage.setItem(KEY, t); } catch (e) { /* التخزين غير متاح */ }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    var dark = theme === "dark";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", dark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن");
    var label = btn.querySelector(".theme-label");
    if (label) label.textContent = dark ? "فاتح" : "داكن";
  }

  /* الافتراضي فاتح، ويُحترم اختيار الزائر المحفوظ */
  var initial = savedTheme() || "light";

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(initial);

    document.getElementById("themeToggle").addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });

    /* ===== المختبر التفاعلي ===== */
    var stage = document.getElementById("stage");
    var swCss = document.getElementById("swCss");
    var swJs = document.getElementById("swJs");
    var btn = document.getElementById("miniBtn");
    var count = document.getElementById("miniCount");
    var note = document.getElementById("labNote");
    var likes = 0;

    var notes = {
      "00": "HTML فقط: عنوان وفقرة وزر بلا أي تنسيق، والزر لا يفعل شيئًا.",
      "10": "أضفنا CSS: ألوان وخطوط وظل وحواف مدوّرة، لكن الزر ما زال لا يستجيب.",
      "01": "أضفنا JavaScript بدون CSS: الزر يعمل الآن، لكن الشكل بدائي.",
      "11": "الأدوات الثلاث معًا: هيكل واضح ومظهر جميل وتفاعل حقيقي."
    };

    function render() {
      var css = swCss.checked, js = swJs.checked;
      stage.classList.toggle("has-css", css);
      count.hidden = !(js && likes > 0);
      note.textContent = notes[(css ? "1" : "0") + (js ? "1" : "0")];
    }

    btn.addEventListener("click", function () {
      if (!swJs.checked) return; /* بدون JavaScript لا يحدث شيء */
      likes++;
      count.textContent = likes + " إعجاب";
      render();
    });

    swCss.addEventListener("change", render);
    swJs.addEventListener("change", render);
    render();
  });
})();
