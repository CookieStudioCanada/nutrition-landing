(function () {
  "use strict";

  var STORAGE_KEY = "nutrition-lang";
  var SITE_ORIGIN = window.location.origin;
  var SITE_PATH = window.location.pathname.replace(/\/[^/]*$/, "/") || "/";

  var translations = {
    en: {
      "meta.description":
        "Nutrition — track what you eat. Calories, protein, and six other nutrients, without measuring everything. Photo, voice, or text. Your data stays on your iPhone.",
      "meta.title": "Nutrition — Track what you eat.",
      "nav.help": "Help",
      "nav.privacy": "Privacy",
      "nav.terms": "Terms",
      "nav.getApp": "Get the app",
      "lang.toggle": "Language",
      "hero.title1": "Track what you eat.",
      "hero.sub":
        "Calories, protein, and the other macros without measuring everything.",
      "hero.lead":
        "Take a photo of your meal, or describe it out loud or in writing. Your coach estimates your calories, your protein, and six other nutrients, then shows you where you stand for the day.",
      "hero.cta1": "Join the waitlist",
      "hero.cta2": "See why ↓",
      "hero.proof.steak": "Steak, potatoes & chimichurri",
      "hero.proof.steak.meta": "740 kcal · 48g protein",
      "hero.proof.ramen": "Tonkotsu ramen",
      "hero.proof.ramen.meta": "890 kcal · 34g protein · 38g fat",
      "hero.proof.banhmi": "Banh mi",
      "hero.proof.banhmi.meta": "540 kcal · 22g protein · 62g carbs",
      "pain.kicker": "The problem",
      "pain.title": "Tracking food feels like homework.",
      "pain.item1": "Searching a database for “1 cup rice, cooked”",
      "pain.item2": "Weighing chicken breast at 8 a.m.",
      "pain.item3": "Guessing portions when you eat out",
      "pain.item4": "Re-logging the same breakfast every day",
      "pain.item5": "Giving up after a few days",
      "fix.kicker": "The fix",
      "fix.title": "So we removed the homework.",
      "fix.intro":
        "Five ways Nutrition replaces the chores: faster logging, answers when you need them, and progress you can actually see.",
      "fix.item1.title": "Snap it",
      "fix.item1.desc":
        "Photograph your meal — calories, protein, and six more nutrients land in your log within seconds. Typing or voice works the same way.",
      "fix.item2.title": "Ask your coach",
      "fix.item2.desc":
        "Your coach knows your goals, meals, and habits, and can read restaurant menus. Ask what to order, how your week went, or anything else.",
      "fix.item3.title": "Log favorites in one tap",
      "fix.item3.desc":
        "Save your usual coffee, lunch, or snack once, then log it again with one tap. Recent meals stay on deck for the same shortcut.",
      "fix.item4.title": "Get goals that fit you",
      "fix.item4.desc":
        "Daily targets come from your body, activity, and goal — not a generic chart. Update your profile and your numbers adjust with you.",
      "fix.item5.title": "Track your history",
      "fix.item5.desc":
        "Color-coded progress through the day: green means you're on track. Open the calendar anytime to revisit a day you've logged.",
      "cta.title": "Be first to try it.",
      "cta.lead": "Coming soon to the App Store",
      "cta.badgeAlt": "Download on the App Store — coming soon",
      "waitlist.label": "Get notified at launch",
      "waitlist.placeholder": "you@example.com",
      "waitlist.button": "Notify me",
      "waitlist.success": "Thanks — you're on the list.",
      "waitlist.error": "Something went wrong. Please try again.",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.help": "Help",
      "footer.contact": "Contact",
    },
    fr: {
      "meta.description":
        "Nutrition — suivez votre alimentation. Calories, protéines et six autres indicateurs, sans tout mesurer. Photo, voix ou texte. Vos données restent sur votre iPhone.",
      "meta.title": "Nutrition — Suivez votre alimentation.",
      "nav.help": "Aide",
      "nav.privacy": "Confidentialité",
      "nav.terms": "Conditions",
      "nav.getApp": "Obtenir l'app",
      "lang.toggle": "Langue",
      "hero.title1": "Suivez votre alimentation.",
      "hero.sub":
        "Calories, protéines et autres macros sans tout mesurer.",
      "hero.lead":
        "Prenez une photo de votre repas, décrivez-le à voix haute ou par écrit. Votre coach estime vos calories, vos protéines et six autres indicateurs nutritionnels, puis vous montre où vous en êtes dans votre journée.",
      "hero.cta1": "Rejoindre la liste d'attente",
      "hero.cta2": "Voir pourquoi ↓",
      "hero.proof.steak": "Steak, patates et chimichurri",
      "hero.proof.steak.meta": "740 kcal · 48 g protéines",
      "hero.proof.ramen": "Ramen tonkotsu",
      "hero.proof.ramen.meta": "890 kcal · 34 g protéines · 38 g lipides",
      "hero.proof.banhmi": "Banh mi",
      "hero.proof.banhmi.meta": "540 kcal · 22 g protéines · 62 g glucides",
      "pain.kicker": "Le problème",
      "pain.title": "Suivre son alimentation, c'est comme des devoirs.",
      "pain.item1": "Chercher « 1 tasse de riz cuit » dans une base de données",
      "pain.item2": "Peser son poulet à 8 h le matin",
      "pain.item3": "Deviner les portions au restaurant",
      "pain.item4": "Re-noter le même déjeuner chaque matin",
      "pain.item5": "Abandonner après quelques jours",
      "fix.kicker": "La solution",
      "fix.title": "On a enlevé les devoirs.",
      "fix.intro":
        "Cinq façons de remplacer les corvées : noter plus vite, obtenir des réponses quand il faut, et voir vos progrès clairement.",
      "fix.item1.title": "Une photo, c'est tout",
      "fix.item1.desc":
        "Une photo suffit : calories, protéines et six indicateurs notés en secondes. Écrire ou dicter, c'est tout aussi rapide.",
      "fix.item2.title": "Demandez à votre coach",
      "fix.item2.desc":
        "Il connaît vos objectifs, repas et habitudes, et lit les menus de resto. Demandez quoi commander, comment s'est passée votre semaine, ou autre.",
      "fix.item3.title": "Vos favoris en un tap",
      "fix.item3.desc":
        "Enregistrez café, lunch ou collation une fois, puis notez-les en un tap. Vos repas récents restent prêts pour le même raccourci.",
      "fix.item4.title": "Des cibles faites pour vous",
      "fix.item4.desc":
        "Des objectifs quotidiens selon votre corps, activité et but — pas un graphique générique. Changez votre profil, vos chiffres suivent.",
      "fix.item5.title": "Suivez votre historique",
      "fix.item5.desc":
        "Progrès en couleurs dans la journée : vert, vous êtes sur la bonne voie. Ouvrez le calendrier pour revoir n'importe quelle journée notée.",
      "cta.title": "Soyez parmi les premiers.",
      "cta.lead": "Bientôt sur l'App Store",
      "cta.badgeAlt": "Télécharger dans l'App Store — bientôt disponible",
      "waitlist.label": "Recevoir un avis au lancement",
      "waitlist.placeholder": "vous@exemple.com",
      "waitlist.button": "M'aviser",
      "waitlist.success": "Merci — vous êtes inscrit.",
      "waitlist.error": "Une erreur s'est produite. Veuillez réessayer.",
      "footer.privacy": "Confidentialité",
      "footer.terms": "Conditions",
      "footer.help": "Aide",
      "footer.contact": "Contact",
    },
  };

  function detectBrowserLang() {
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var code = (langs[i] || "").toLowerCase();
      if (code.indexOf("fr") === 0) {
        return "fr";
      }
    }
    return "en";
  }

  function getLangFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var lang = params.get("lang");
      if (lang === "en" || lang === "fr") {
        return lang;
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function getStoredLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "fr") {
        return stored;
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function getPreferredLang() {
    return getLangFromUrl() || getStoredLang() || detectBrowserLang();
  }

  function t(lang, key) {
    var table = translations[lang] || translations.en;
    return table[key] || translations.en[key] || key;
  }

  function localizeHref(href, lang) {
    if (!href || href.indexOf("mailto:") === 0 || href.indexOf("http") === 0) {
      return href;
    }

    var hashIndex = href.indexOf("#");
    var hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
    var pathQuery = hashIndex >= 0 ? href.slice(0, hashIndex) : href;

    if (lang === "fr") {
      if (pathQuery.indexOf("lang=fr") >= 0) {
        return pathQuery + hash;
      }
      pathQuery += pathQuery.indexOf("?") >= 0 ? "&lang=fr" : "?lang=fr";
      return pathQuery + hash;
    }

    pathQuery = pathQuery
      .replace(/([?&])lang=fr(&|$)/, function (_match, prefix, suffix) {
        return suffix === "&" ? prefix : "";
      })
      .replace(/\?&/, "?")
      .replace(/\?$/, "");

    return pathQuery + hash;
  }

  function updateLocaleLinks(lang) {
    document.querySelectorAll("[data-locale-link]").forEach(function (link) {
      var base = link.getAttribute("data-locale-link") || link.getAttribute("href");
      if (base) {
        link.setAttribute("href", localizeHref(base, lang));
      }
    });
  }

  function updateUrlLang(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === "fr") {
        url.searchParams.set("lang", "fr");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (e) {
      /* ignore */
    }
  }

  function updateHreflangTags() {
    var pagePath = window.location.pathname.split("/").pop() || "index.html";
    if (pagePath === "") {
      pagePath = "index.html";
    }

    var enLink = document.getElementById("hreflang-en");
    var frLink = document.getElementById("hreflang-fr");
    var defaultLink = document.getElementById("hreflang-default");

    if (!enLink || !frLink) {
      return;
    }

    var base = SITE_ORIGIN + SITE_PATH + (pagePath === "index.html" ? "" : pagePath);
    enLink.setAttribute("href", base.replace(/\?$/, ""));
    frLink.setAttribute("href", localizeHref(base, "fr"));
    if (defaultLink) {
      defaultLink.setAttribute("href", enLink.getAttribute("href"));
    }
  }

  function applyLegalContent(lang) {
    var page = document.body.getAttribute("data-legal-page");
    if (!page || !window.LegalContent || !window.LegalContent[page]) {
      return;
    }

    var content = window.LegalContent[page][lang] || window.LegalContent[page].en;
    var h1 = document.getElementById("legal-h1");
    var meta = document.getElementById("legal-meta");
    var summary = document.getElementById("legal-summary");
    var body = document.getElementById("legal-body");

    document.title = content.metaTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", content.metaDescription);
    }
    if (h1) {
      h1.textContent = content.h1;
    }
    if (meta) {
      meta.textContent = content.meta;
    }
    if (summary) {
      summary.innerHTML = content.summaryHtml;
    }
    if (body) {
      body.innerHTML = localizeLegalHtml(content.bodyHtml, lang);
    }
  }

  function localizeLegalHtml(html, lang) {
    return html.replace(/href="([^"]+)"/g, function (_match, href) {
      return 'href="' + localizeHref(href, lang) + '"';
    });
  }

  function applyLang(lang) {
    if (lang !== "en" && lang !== "fr") {
      lang = "en";
    }

    document.documentElement.lang = lang === "fr" ? "fr-CA" : "en-CA";

    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      document.title = t(lang, titleEl.getAttribute("data-i18n"));
    }

    var metaDesc = document.querySelector('meta[name="description"][data-i18n]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t(lang, metaDesc.getAttribute("data-i18n")));
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.tagName === "TITLE" || el.tagName === "META") {
        return;
      }
      el.textContent = t(lang, el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(lang, el.getAttribute("data-i18n-html"));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(lang, el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(lang, el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(lang, el.getAttribute("data-i18n-alt")));
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    document.querySelectorAll(".lang-switch, .lang-toggle").forEach(function (group) {
      group.setAttribute("data-active-lang", lang);
    });

    document.querySelectorAll(".app-store-badge-img").forEach(function (img) {
      img.src = lang === "fr" ? "assets/app-store-badge-fr.svg" : "assets/app-store-badge-en.svg";
    });

    updateLocaleLinks(lang);
    updateUrlLang(lang);
    updateHreflangTags();
    applyLegalContent(lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }

    document.dispatchEvent(new CustomEvent("nutrition:langchange", { detail: { lang: lang } }));
  }

  function initLangToggleKeyboard() {
    document.querySelectorAll(".lang-switch, .lang-toggle").forEach(function (group) {
      group.addEventListener("keydown", function (event) {
        var buttons = group.querySelectorAll(".lang-btn");
        var currentIndex = Array.prototype.findIndex.call(buttons, function (btn) {
          return btn.classList.contains("active");
        });

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          var next = buttons[(currentIndex + 1) % buttons.length];
          next.focus();
          applyLang(next.getAttribute("data-lang"));
        }

        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          var prev = buttons[(currentIndex - 1 + buttons.length) % buttons.length];
          prev.focus();
          applyLang(prev.getAttribute("data-lang"));
        }
      });
    });
  }

  function initI18n() {
    var lang = getPreferredLang();
    applyLang(lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });

    initLangToggleKeyboard();
  }

  window.NutritionI18n = {
    init: initI18n,
    apply: applyLang,
    getPreferredLang: getPreferredLang,
    localizeHref: localizeHref,
    t: t,
  };
})();
