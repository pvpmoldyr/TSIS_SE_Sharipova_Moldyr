/* ==========================================================================
   Moldyr Sharipova — personal website
   Shared script: language module (FR-02/03/10/11/14), ember particles,
   fade-in on scroll. Vanilla JS only, no dependencies.
   ========================================================================== */

(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "lang"; // NFR-04 privacy: only this key, only a language code

  /* -- i18n: dictionary cache --------------------------------------------- */
  var dictionaries = {}; // lang -> object

  function fetchDictionary(lang) {
    if (dictionaries[lang]) {
      return Promise.resolve(dictionaries[lang]);
    }
    return fetch("lang/" + lang + ".json")
      .then(function (res) {
        if (!res.ok) {
          throw new Error("HTTP " + res.status);
        }
        return res.json();
      })
      .then(function (data) {
        dictionaries[lang] = data;
        return data;
      });
  }

  /* Look up a dotted key ("nav.home" or "education.subject.calculus").
     Dictionary keys may themselves contain dots (e.g. "subject.calculus"
     inside "education"), so every possible split point is tried. */
  function lookup(node, key) {
    if (node == null || typeof node !== "object") {
      return undefined;
    }
    if (typeof node[key] === "string") {
      return node[key];
    }
    for (var i = key.indexOf("."); i !== -1; i = key.indexOf(".", i + 1)) {
      var child = node[key.slice(0, i)];
      if (child != null && typeof child === "object") {
        var found = lookup(child, key.slice(i + 1));
        if (found !== undefined) {
          return found;
        }
      }
    }
    return undefined;
  }

  /* -- language selection (FR-03) ------------------------------------------ */
  function readStoredLang() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return v && SUPPORTED.indexOf(v) !== -1 ? v : null;
    } catch (e) {
      return null; // storage may be unavailable; ignore
    }
  }

  function browserLang() {
    var candidates = [];
    if (navigator.languages) {
      candidates = navigator.languages.slice();
    }
    if (navigator.language) {
      candidates.push(navigator.language);
    }
    for (var i = 0; i < candidates.length; i++) {
      var code = String(candidates[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) {
        return code;
      }
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }
  }

  /* -- apply a dictionary to the page -------------------------------------- */
  function applyTranslations(dict) {
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      var text = lookup(dict, key);
      if (text === undefined) {
        text = lookup(dictionaries[DEFAULT_LANG], key); // FR-11: English fallback
      }
      if (text === undefined) {
        text = ""; // never show a raw key
      }
      // NFR-05 security: textContent only, no innerHTML
      els[i].textContent = text;
    }
  }

  function applyMeta(dict, lang) {
    var titleEl = document.querySelector("title");
    var descEl = document.querySelector('meta[name="description"]');
    var key = document.documentElement.getAttribute("data-i18n-meta") || "home";
    var title = lookup(dict, "meta." + key + ".title");
    var desc = lookup(dict, "meta." + key + ".description");
    if (titleEl && title !== undefined) {
      titleEl.textContent = title;
    }
    if (descEl && desc !== undefined) {
      descEl.setAttribute("content", desc);
    }
    document.documentElement.setAttribute("lang", lang); // NFR-03
  }

  /* English is always loaded first so the fallback (FR-11) is available.
     <html lang> and the active button follow the language that really
     loaded. */
  function setLanguage(lang, fromSwitcher) {
    return fetchDictionary(DEFAULT_LANG)
      .catch(function () {
        return null;
      })
      .then(function (enDict) {
        return fetchDictionary(lang)
          .catch(function () {
            return null;
          })
          .then(function (dict) {
            var active = dict || enDict;
            if (!active) {
              return; // both failed: keep the hard-coded markup
            }
            var used = dict ? lang : DEFAULT_LANG;
            applyTranslations(active);
            applyMeta(active, used);
            if (fromSwitcher && dict) {
              saveLang(lang);
            }
            updateLangButtons(used);
          });
      });
  }

  function updateLangButtons(activeLang) {
    var btns = document.querySelectorAll(".lang-switch__btn");
    for (var i = 0; i < btns.length; i++) {
      var isActive = btns[i].getAttribute("data-lang") === activeLang;
      btns[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  /* -- language switcher wiring --------------------------------------------- */
  function initLangSwitcher() {
    var btns = document.querySelectorAll(".lang-switch__btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        setLanguage(ev.currentTarget.getAttribute("data-lang"), true);
      });
    }
  }

  /* -- active page marking (NFR-02) ----------------------------------------- */
  function markActivePage() {
    var path = location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".site-nav a");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href");
      if (href === path) {
        links[i].setAttribute("aria-current", "page");
      }
    }
  }

  /* -- ember particles (CSS animation, JS only spawns spans) ----------------- */
  function spawnEmbers() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return; // NFR-03
    }
    var field = document.createElement("div");
    field.className = "ember-field";
    field.setAttribute("aria-hidden", "true");
    var count = window.innerWidth < 760 ? 10 : 18;
    for (var i = 0; i < count; i++) {
      var ember = document.createElement("span");
      ember.className = "ember";
      ember.style.left = Math.random() * 100 + "%";
      ember.style.animationDuration = 9 + Math.random() * 12 + "s";
      ember.style.animationDelay = -Math.random() * 18 + "s";
      var size = 3 + Math.random() * 4;
      ember.style.width = size + "px";
      ember.style.height = size + "px";
      ember.style.setProperty("--ember-drift", (Math.random() * 120 - 60) + "px");
      field.appendChild(ember);
    }
    document.body.appendChild(field);
  }

  /* -- fade-in on scroll ------------------------------------------------------ */
  function initFadeIn() {
    var els = document.querySelectorAll(".fade-in");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < els.length; i++) {
        els[i].classList.add("is-visible");
      }
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-visible");
            observer.unobserve(entries[i].target);
          }
        }
      },
      { threshold: 0.12 }
    );
    for (var j = 0; j < els.length; j++) {
      observer.observe(els[j]);
    }
  }

  /* -- boot ------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    markActivePage();
    initLangSwitcher();
    initFadeIn();
    spawnEmbers();
    setLanguage(readStoredLang() || browserLang(), false);
  });
})();