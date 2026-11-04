(function () {
  var TITLES = {
    "en": "AWAVA | Hold your spot on the water",
    "zh-Hant": "AWAVA | 在水上，穩守你的釣點"
  };

  function saved() {
    try { return localStorage.getItem("awava-lang"); } catch (e) { return null; }
  }

  function setLang(lang, remember) {
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    var button = document.getElementById("lang-toggle");
    if (button) {
      button.textContent = lang === "en" ? "繁中" : "EN";
      button.setAttribute("aria-label", lang === "en" ? "切換至繁體中文" : "Switch to English");
    }
    if (remember) {
      try { localStorage.setItem("awava-lang", lang); } catch (e) {}
    }
  }

  var query = new URLSearchParams(location.search).get("lang");
  var fromBrowser = /^zh/i.test(navigator.language || "") ? "zh-Hant" : "en";
  var initial = query === "zh" ? "zh-Hant" : query === "en" ? "en" : (saved() || fromBrowser);
  setLang(TITLES[initial] ? initial : "en", false);

  document.getElementById("lang-toggle").addEventListener("click", function () {
    setLang(document.documentElement.lang === "en" ? "zh-Hant" : "en", true);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
