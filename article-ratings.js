/* YzeUpdates reader ratings: one rating per browser per article. */
(function () {
  "use strict";
  var config = {
    apiKey: "AIzaSyB4TTREoQLxpPOJ6V45oFH8BoPso27dQ0I",
    authDomain: "comment-4e9fa.firebaseapp.com",
    databaseURL: "https://comment-4e9fa-default-rtdb.firebaseio.com",
    projectId: "comment-4e9fa",
    storageBucket: "comment-4e9fa.appspot.com",
    messagingSenderId: "831081959449",
    appId: "1:831081959449:web:22f657b7dc6025cb301a88"
  };

  function loadScript(src) {
    if (window.firebase &&
      ((src.indexOf("firebase-app-compat") !== -1 && window.firebase.initializeApp) ||
       (src.indexOf("firebase-database-compat") !== -1 && window.firebase.database))) {
      return Promise.resolve();
    }
    return new Promise(function(resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === "1") return resolve();
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function() {
        script.dataset.loaded = "1";
        resolve();
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function getDatabase() {
    var apps = window.firebase.apps || [];
    var app = apps.find(function(item) { return item.name === "yzeupdates-reader-ratings"; }) ||
      apps.find(function(item) { return item.name === "[DEFAULT]"; }) ||
      window.firebase.initializeApp(config, "yzeupdates-reader-ratings");
    return window.firebase.database(app);
  }

  function browserId(slug) {
    var key = "yzeupdates-rating-v1-" + slug;
    try {
      var id = localStorage.getItem(key);
      if (!id) {
        id = "v-" + (window.crypto && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2) + Date.now().toString(36));
        localStorage.setItem(key, id);
      }
      return id;
    } catch (_) {
      return "session-" + Math.random().toString(36).slice(2);
    }
  }

  function summary(snapshot) {
    var count = 0;
    var total = 0;
    snapshot.forEach(function(child) {
      var vote = child.val() || {};
      var value = Number(vote.stars);
      if (value >= 1 && value <= 5) {
        count += 1;
        total += value;
      }
    });
    return { count: count, average: count ? total / count : 0 };
  }

  function formatSummary(el, data) {
    el.textContent = data.count
      ? data.average.toFixed(1) + " ★ · " + data.count + (data.count === 1 ? " rating" : " ratings")
      : "No rating yet";
  }

  /* Build the article widget before Firebase downloads, so it appears immediately. */
  function createArticleWidget(slug) {
    var article = document.querySelector("main article") || document.querySelector("article");
    if (!article || document.getElementById("yze-reader-rating")) return null;

    var widget = document.createElement("section");
    widget.id = "yze-reader-rating";
    widget.className = "bg-white rounded-xl border border-gray-200 shadow-sm p-5 my-6";
    widget.setAttribute("aria-labelledby", "yze-rating-title");

    var title = document.createElement("h2");
    title.id = "yze-rating-title";
    title.className = "text-lg font-semibold text-gray-900";
    title.textContent = "Rate this article";

    var prompt = document.createElement("p");
    prompt.className = "text-sm text-gray-600 mt-1";
    prompt.textContent = "Was this guide helpful? Choose a star rating.";

    var stars = document.createElement("div");
    stars.className = "flex items-center gap-2 mt-3";
    stars.setAttribute("role", "group");
    stars.setAttribute("aria-label", "Rate this article from 1 to 5 stars");

    var status = document.createElement("p");
    status.className = "text-sm text-gray-600 mt-2";
    status.textContent = "Loading ratings…";

    var buttons = [];
    var current = 0;
    var submitVote = function() {};

    for (var n = 1; n <= 5; n++) {
      (function(value) {
        var button = document.createElement("button");
        button.type = "button";
        button.disabled = true;
        button.className = "text-3xl leading-none text-gray-300 hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 rounded";
        button.textContent = "★";
        button.setAttribute("aria-label", value + " out of 5 stars");
        button.addEventListener("click", function() { submitVote(value); });
        stars.appendChild(button);
        buttons.push(button);
      })(n);
    }

    function paint(value) {
      current = value;
      buttons.forEach(function(button, index) {
        button.style.color = index < value ? "#d99a00" : "#cbd5e1";
        button.setAttribute("aria-pressed", index + 1 === value ? "true" : "false");
      });
    }

    widget.append(title, prompt, stars, status);
    var h1 = article.querySelector("h1");
    if (h1 && h1.parentNode) h1.parentNode.insertBefore(widget, h1.nextSibling);
    else article.insertBefore(widget, article.firstChild);

    return {
      slug: slug,
      status: status,
      prompt: prompt,
      buttons: buttons,
      paint: paint,
      setSubmit: function(fn) { submitVote = fn; }
    };
  }

  function connectArticleWidget(db, ui) {
    if (!ui) return;
    var slug = ui.slug;
    var ref = db.ref("article-ratings/" + slug);
    var voter = browserId(slug);
    var existingVote = ref.child("votes/" + voter);

    ref.child("votes").on("value", function(snapshot) {
      formatSummary(ui.status, summary(snapshot));
      var own = snapshot.child(voter).val();
      if (own && own.stars) {
        ui.paint(Number(own.stars));
        ui.prompt.textContent = "Thank you — you have rated this article. One rating is allowed per browser.";
        ui.buttons.forEach(function(button) {
          button.disabled = true;
          button.style.cursor = "default";
        });
      } else {
        ui.buttons.forEach(function(button) { button.disabled = false; });
      }
    }, function() {
      ui.status.textContent = "Ratings are temporarily unavailable.";
    });

    ui.setSubmit(function(value) {
      if (ui.buttons[0].disabled || ui.buttons.some(function(button) { return button.dataset.sending === "1"; })) return;
      ui.buttons.forEach(function(button) {
        button.disabled = true;
        button.dataset.sending = "1";
      });
      existingVote.transaction(function(old) {
        if (old) return;
        return { stars: value, createdAt: Date.now() };
      }).then(function(result) {
        ui.buttons.forEach(function(button) { delete button.dataset.sending; });
        if (result.committed) {
          ui.paint(value);
          ui.prompt.textContent = "Thank you for rating this article!";
          ui.status.textContent = "Your rating has been saved.";
        } else {
          ui.prompt.textContent = "You have already rated this article.";
        }
      }).catch(function() {
        ui.buttons.forEach(function(button) {
          delete button.dataset.sending;
          button.disabled = false;
        });
        ui.status.textContent = "We couldn't save your rating. Please try again later.";
      });
    });
  }

  /* Show cached card summaries immediately, then refresh all ratings from Firebase. */
  function initCards(db) {
    var cards = [];
    var cacheKey = "yzeupdates-article-rating-summaries-v1";
    var cached = {};
    try {
      cached = JSON.parse(localStorage.getItem(cacheKey) || "{}") || {};
    } catch (_) {
      cached = {};
    }

    document.querySelectorAll("#articles-grid a[href*='article-']").forEach(function(link) {
      var slug = (link.getAttribute("href") || "").split("/").pop().replace(/\.html(?:\?.*)?$/i, "");
      var card = link.closest(".article-card");
      var ratingEl = card && card.querySelector("[data-yze-rating]");
      if (!slug || !ratingEl) return;
      cards.push({ slug: slug, element: ratingEl });
      if (cached[slug] && Number.isFinite(Number(cached[slug].count)) &&
          Number.isFinite(Number(cached[slug].average))) {
        formatSummary(ratingEl, cached[slug]);
      }
    });

    if (!cards.length) return;
    db.ref("article-ratings").once("value").then(function(rootSnapshot) {
      var refreshed = {};
      cards.forEach(function(card) {
        var votes = rootSnapshot.child(card.slug).child("votes");
        var data = summary(votes);
        refreshed[card.slug] = data;
        formatSummary(card.element, data);
      });
      try {
        localStorage.setItem(cacheKey, JSON.stringify(refreshed));
      } catch (_) {
        /* Ratings still work when browser storage is unavailable. */
      }
    }).catch(function() {
      cards.forEach(function(card) {
        if (!cached[card.slug]) card.element.textContent = "Ratings unavailable";
      });
    });
  }

  function start() {
    var isCatalogue = !!document.getElementById("articles-grid");
    var articleUi = null;
    if (!isCatalogue) {
      var slug = location.pathname.split("/").pop().replace(/\.html$/i, "");
      if (slug.indexOf("article-") === 0) articleUi = createArticleWidget(slug);
    }

    loadScript("https://www.gstatic.com/firebasejs/9.6.0/firebase-app-compat.js")
      .then(function() {
        return loadScript("https://www.gstatic.com/firebasejs/9.6.0/firebase-database-compat.js");
      })
      .then(function() {
        var db = getDatabase();
        if (isCatalogue) initCards(db);
        else connectArticleWidget(db, articleUi);
      })
      .catch(function() {
        if (articleUi) articleUi.status.textContent = "Ratings are temporarily unavailable.";
        document.querySelectorAll("#articles-grid [data-yze-rating]").forEach(function(el) {
          el.textContent = "Ratings unavailable";
        });
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
