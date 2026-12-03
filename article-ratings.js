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
    if (window.firebase && ((src.indexOf("firebase-app-compat") !== -1 && window.firebase.initializeApp) || (src.indexOf("firebase-database-compat") !== -1 && window.firebase.database))) return Promise.resolve();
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
      script.onload = function(){ script.dataset.loaded = "1"; resolve(); };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  function getDatabase() {
    var app = window.firebase.apps && window.firebase.apps.length
      ? window.firebase.app()
      : window.firebase.initializeApp(config, "yzeupdates-reader-ratings");
    return window.firebase.database(app);
  }
  function browserId(slug) {
    var key = "yzeupdates-rating-v1-" + slug;
    try {
      var id = localStorage.getItem(key);
      if (!id) {
        id = "v-" + (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
        localStorage.setItem(key, id);
      }
      return id;
    } catch (_) {
      return "session-" + Math.random().toString(36).slice(2);
    }
  }
  function summary(snapshot) {
    var values = [];
    snapshot.forEach(function(child) {
      var n = Number(child.val() && child.val().stars);
      if (n >= 1 && n <= 5) values.push(n);
    });
    var total = values.reduce(function(a,b){ return a+b; }, 0);
    return { count: values.length, average: values.length ? total / values.length : 0 };
  }
  function formatSummary(el, data) {
    el.textContent = data.count
      ? data.average.toFixed(1) + " ★ · " + data.count + (data.count === 1 ? " rating" : " ratings")
      : "No rating yet";
  }
  function initArticle(db, slug) {
    var article = document.querySelector("main article") || document.querySelector("article");
    if (!article || document.getElementById("yze-reader-rating")) return;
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
    for (var n=1;n<=5;n++) {
      (function(value) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "text-3xl leading-none text-gray-300 hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 rounded";
        b.textContent = "★";
        b.setAttribute("aria-label", value + " out of 5 stars");
        b.addEventListener("click", function(){ submit(value); });
        stars.appendChild(b); buttons.push(b);
      })(n);
    }
    function paint(value) {
      current = value;
      buttons.forEach(function(b,i) {
        b.style.color = i < value ? "#d99a00" : "#cbd5e1";
        b.setAttribute("aria-pressed", i + 1 === value ? "true" : "false");
      });
    }
    widget.append(title,prompt,stars,status);
    var h1 = article.querySelector("h1");
    if (h1 && h1.parentNode) h1.parentNode.insertBefore(widget, h1.nextSibling);
    else article.insertBefore(widget, article.firstChild);
    var ref = db.ref("article-ratings/" + slug);
    var voter = browserId(slug);
    var existingVote = ref.child("votes/" + voter);
    ref.child("votes").on("value", function(snap) {
      formatSummary(status, summary(snap));
      var own = snap.child(voter).val();
      if (own && own.stars) {
        paint(Number(own.stars));
        prompt.textContent = "Thank you — you have rated this article. One rating is allowed per browser.";
        buttons.forEach(function(b){ b.disabled = true; b.style.cursor = "default"; });
      }
    }, function(){ status.textContent = "Ratings are temporarily unavailable."; });
    function submit(value) {
      if (current || buttons[0].disabled) return;
      buttons.forEach(function(b){ b.disabled = true; });
      existingVote.transaction(function(old) {
        if (old) return;
        return { stars: value, createdAt: Date.now() };
      }).then(function(result) {
        if (result.committed) {
          paint(value);
          prompt.textContent = "Thank you for rating this article!";
        } else {
          prompt.textContent = "You have already rated this article.";
        }
      }).catch(function() {
        buttons.forEach(function(b){ b.disabled = false; });
        status.textContent = "We couldn't save your rating. Please try again later.";
      });
    }
  }
  function initCards(db) {
    var links = document.querySelectorAll('#articles-grid a[href*="article-"]');
    links.forEach(function(link) {
      var slug = (link.getAttribute("href") || "").split("/").pop().replace(/\.html(?:\?.*)?$/i, "");
      if (!slug) return;
      var card = link.closest(".article-card");
      var ratingEl = card && card.querySelector("[data-yze-rating]");
      if (!ratingEl && card) {
        var row = card.querySelector(".flex.justify-between.items-center:last-child > div");
        if (row) {
          ratingEl = document.createElement("span");
          ratingEl.dataset.yzeRating = "1";
          ratingEl.className = "text-gray-500 text-sm";
          row.replaceChildren(ratingEl);
        }
      }
      if (!ratingEl) return;
      db.ref("article-ratings/" + slug + "/votes").on("value", function(snap) {
        formatSummary(ratingEl, summary(snap));
      }, function(){ ratingEl.textContent = "Ratings unavailable"; });
    });
  }
  function start() {
    Promise.resolve()
      .then(function(){ return loadScript("https://www.gstatic.com/firebasejs/9.6.0/firebase-app-compat.js"); })
      .then(function(){ return loadScript("https://www.gstatic.com/firebasejs/9.6.0/firebase-database-compat.js"); })
      .then(function(){
        var db = getDatabase();
        if (document.getElementById("articles-grid")) initCards(db);
        else {
          var slug = location.pathname.split("/").pop().replace(/\.html$/i, "");
          if (slug.indexOf("article-") === 0) initArticle(db, slug);
        }
      })
      .catch(function(){ var s=document.querySelector("#yze-reader-rating p:last-child"); if(s)s.textContent="Ratings are temporarily unavailable."; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();