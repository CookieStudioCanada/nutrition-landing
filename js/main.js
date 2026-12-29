(function () {
  "use strict";

  if (window.NutritionI18n) {
    window.NutritionI18n.init();
  }

  var nav = document.getElementById("mainNav");
  var themeMeta = document.getElementById("theme-color");
  var ctaSection = document.querySelector(".cta-section");
  var THEME_HERO = "#eef8f6";
  var THEME_CTA = "#0d6e63";

  function setChromeTheme(isCta) {
    var root = document.documentElement;
    if (isCta) {
      root.classList.add("is-cta-zone");
      if (themeMeta) {
        themeMeta.setAttribute("content", THEME_CTA);
      }
      if (nav && nav.classList.contains("fixed-top")) {
        nav.classList.add("nav-on-cta");
      }
    } else {
      root.classList.remove("is-cta-zone");
      if (themeMeta) {
        themeMeta.setAttribute("content", THEME_HERO);
      }
      if (nav) {
        nav.classList.remove("nav-on-cta");
      }
    }
  }

  if (ctaSection && "IntersectionObserver" in window) {
    var ctaObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          setChromeTheme(entry.isIntersecting && entry.intersectionRatio > 0.35);
        });
      },
      { threshold: [0, 0.35, 0.55] }
    );
    ctaObserver.observe(ctaSection);
  } else {
    setChromeTheme(false);
  }

  if (nav && nav.classList.contains("fixed-top")) {
    function onScroll() {
      if (window.scrollY > 20) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var fadeTargets = document.querySelectorAll(
    ".pain-line, .fix-row, .cta-card"
  );

  fadeTargets.forEach(function (el) {
    el.classList.add("fade-in");
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  fadeTargets.forEach(function (el) {
    observer.observe(el);
  });

  document.querySelectorAll(".pain-line, .fix-row").forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 0.12 + "s";
  });

  var waitlistForm = document.querySelector(".waitlist-form");
  if (waitlistForm) {
    var feedback = waitlistForm.querySelector(".waitlist-feedback");

    waitlistForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var lang = window.NutritionI18n ? window.NutritionI18n.getPreferredLang() : "en";
      var submitBtn = waitlistForm.querySelector(".waitlist-btn");
      if (submitBtn) {
        submitBtn.disabled = true;
      }

      fetch(waitlistForm.action, {
        method: "POST",
        body: new FormData(waitlistForm),
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("submit failed");
          }
          if (feedback) {
            feedback.hidden = false;
            feedback.textContent = window.NutritionI18n
              ? window.NutritionI18n.t(lang, "waitlist.success")
              : "Thanks — you're on the list.";
            feedback.classList.add("is-success");
          }
          waitlistForm.reset();
        })
        .catch(function () {
          if (feedback) {
            feedback.hidden = false;
            feedback.textContent = window.NutritionI18n
              ? window.NutritionI18n.t(lang, "waitlist.error")
              : "Something went wrong. Please try again.";
            feedback.classList.add("is-error");
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
          }
        });
    });

    document.addEventListener("nutrition:langchange", function (event) {
      if (!feedback || feedback.hidden) {
        return;
      }
      var detailLang = event.detail && event.detail.lang ? event.detail.lang : "en";
      if (feedback.classList.contains("is-success")) {
        feedback.textContent = window.NutritionI18n.t(detailLang, "waitlist.success");
      }
      if (feedback.classList.contains("is-error")) {
        feedback.textContent = window.NutritionI18n.t(detailLang, "waitlist.error");
      }
    });
  }
})();