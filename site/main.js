(function () {
  var TITLES = {
    "en": "AWAVA | Holds your spot. Keeps you steady.",
    "zh-Hant": "AWAVA | 穩守釣點，穩如平地"
  };

  function saved() {
    try { return localStorage.getItem("awava-lang"); } catch (e) { return null; }
  }

  var buttons = document.querySelectorAll(".lang-switch button");

  function setLang(lang, remember) {
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (remember) {
      try { localStorage.setItem("awava-lang", lang); } catch (e) {}
    }
  }

  var query = new URLSearchParams(location.search).get("lang");
  var fromBrowser = /^zh/i.test(navigator.language || "") ? "zh-Hant" : "en";
  var initial = query === "zh" ? "zh-Hant" : query === "en" ? "en" : (saved() || fromBrowser);
  setLang(TITLES[initial] ? initial : "en", false);

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  // Header turns solid after the hero starts to scroll away
  var header = document.getElementById("header");
  function onScroll() { header.classList.toggle("is-solid", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Track-record accordion: hover or click opens a card
  var items = document.querySelectorAll(".acc-item");
  function open(item) {
    items.forEach(function (i) {
      var on = i === item;
      i.classList.toggle("is-open", on);
      i.setAttribute("aria-expanded", on ? "true" : "false");
    });
  }
  var canHover = window.matchMedia("(hover: hover) and (min-width: 861px)").matches;
  items.forEach(function (i) {
    i.addEventListener("click", function () { open(i); });
    i.addEventListener("focus", function () { open(i); });
    if (canHover) i.addEventListener("mouseenter", function () { open(i); });
  });

  // Fade sections in as they scroll into view
  var targets = document.querySelectorAll(".split, .journey, .voices-wrap, .cards, .perf, .specs, .accordion, .market, .team, .mentors, .logos, .proof-grid");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
