/* Alpine Ascents - main script (jQuery). Content comes from the JSON files in /data. */
$(function () {
  var FILES = ["history","types","techniques","sheltering","hazards","records","clubs","stories","news","gallery","guidelines"];

  /* helpers */
  function intro(d, light) {
    return '<div class="section-intro' + (light ? ' section-intro--light' : '') + '"><p class="eyebrow">' + d.eyebrow +
      '</p><h2>' + d.title + '</h2><p class="section-intro__lead">' + d.lead + '</p></div>';
  }
  function wrap(html) { return '<div class="container">' + html + '</div>'; }
  function loadJson(name) {
    return $.getJSON("data/" + name + ".json").then(null, function () {
      // Fallback when the page is opened directly from disk (file://) and fetch doesnt work
      if (window.SITE_DATA && window.SITE_DATA[name]) return $.Deferred().resolve(window.SITE_DATA[name]).promise();
      return $.Deferred().reject().promise();
    });
  }

  /* renderers (one per section) */
  var render = {
    history: function (d) {
      var h = d.timeline.map(function (i) {
        return '<article class="history-timeline__item"><p class="history-timeline__era">' + i.era + '</p><div><h3>' + i.title + '</h3><p>' + i.text + '</p></div></article>';
      }).join("");
      return wrap(intro(d) + '<div class="history-timeline">' + h + '</div>');
    },
    types: function (d) {
      var h = d.types.map(function (t) {
        return '<div class="col-12 col-sm-6 col-xl-3"><article class="style-card h-100"><div class="style-card__image-wrap"><img class="style-card__image" src="' + t.image + '" alt="' + t.imageAlt + '" loading="lazy"><span class="style-card__tag">' + t.tag + '</span></div><div class="style-card__body"><p class="style-card__level">' + t.level + '</p><h3>' + t.name + '</h3><p>' + t.description + '</p><p class="style-card__kit"><span>STARTING KIT</span>' + t.kit + '</p></div></article></div>';
      }).join("");
      return wrap(intro(d) + '<div class="row g-4">' + h + '</div>');
    },
    techniques: function (d) {
      var s = d.steps.map(function (x) {
        return '<article class="technique-step"><span class="technique-step__number">' + x.number + '</span><div><h3>' + x.title + '</h3><p>' + x.text + '</p></div></article>';
      }).join("");
      return wrap(intro(d) + '<div class="row g-5 align-items-start"><div class="col-lg-7"><div class="technique-list">' + s + '</div></div><div class="col-lg-5"><aside class="field-tip"><p class="eyebrow">A small habit, a big difference</p><h3>' + d.fieldTip.label + '</h3><p>' + d.fieldTip.text + '</p><span class="field-tip__mark" aria-hidden="true">&#10003;</span></aside></div></div>');
    },
    sheltering: function (d) {
      var s = d.shelters.map(function (x, i) {
        return '<article class="shelter-row"><span class="shelter-row__number">0' + (i + 1) + '</span><div><p class="shelter-row__best">' + x.bestFor + '</p><h3>' + x.type + '</h3><p>' + x.text + '</p></div></article>';
      }).join("");
      var c = d.checklist.map(function (x) { return '<li><span aria-hidden="true">&#10003;</span>' + x + '</li>'; }).join("");
      return wrap(intro(d) + '<div class="row g-5"><div class="col-lg-7"><div class="shelter-list">' + s + '</div></div><div class="col-lg-5"><aside class="check-panel"><p class="eyebrow">A quick reset</p><h3>' + d.checklistTitle + '</h3><ul class="check-list">' + c + '</ul></aside></div></div>');
    },
    hazards: function (d) {
      var h = d.hazards.map(function (x, i) {
        return '<article class="hazard-item"><span class="hazard-item__index">0' + (i + 1) + '</span><div><h3>' + x.name + '</h3><p class="hazard-item__signal"><span>WATCH FOR</span>' + x.signal + '</p><p>' + x.response + '</p></div></article>';
      }).join("");
      return wrap(intro(d) + '<div class="hazard-grid">' + h + '</div><p class="safety-notice">' + d.notice + '</p>');
    },
    records: function (d) {
      var h = d.highlights.map(function (x) {
        return '<div class="col-12 col-sm-6 col-xl-3"><article class="record-item h-100"><p class="record-item__value">' + x.value + '</p><h3>' + x.label + '</h3><p>' + x.context + '</p></article></div>';
      }).join("");
      return wrap(intro(d) + '<div class="row g-3">' + h + '</div><p class="fine-print">' + d.note + '</p>');
    },
    clubs: function (d) {
      var h = d.clubs.map(function (c) {
        var link = c.url ? '<a href="' + c.url + '" target="_blank" rel="noopener">Visit club <span aria-hidden="true">&nearr;</span></a>' : '<span class="club-row__local">Start close to home</span>';
        return '<article class="club-row"><div class="club-row__main"><p class="club-row__region">' + c.region + '</p><h3>' + c.name + '</h3><p>' + c.focus + '</p></div><div class="club-row__aside"><p>' + c.note + '</p>' + link + '</div></article>';
      }).join("");
      return wrap(intro(d) + '<div id="clubMap" aria-label="Map of mountaineering clubs"></div><div class="club-list">' + h + '</div>');
    },
    stories: function (d) {
      var h = d.stories.map(function (s, i) {
        return '<div class="col-12 col-lg-4"><article class="story-card h-100"><p class="story-card__number">FIELD VIGNETTE / 0' + (i + 1) + '</p><p class="story-card__place">' + s.place + '</p><h3>' + s.title + '</h3><p>' + s.story + '</p><p class="story-card__lesson"><span>THE TAKEAWAY</span>' + s.lesson + '</p></article></div>';
      }).join("");
      return wrap(intro(d) + '<div class="row g-4">' + h + '</div>');
    },
    news: function (d) {
      var h = d.dispatches.map(function (n, i) {
        return '<div class="col-12 col-lg-4"><article class="dispatch-item h-100"><div class="dispatch-item__top"><span>' + n.category + '</span><span>0' + (i + 1) + '</span></div><h3>' + n.title + '</h3><p>' + n.summary + '</p></article></div>';
      }).join("");
      return wrap(intro(d) + '<div class="row g-4">' + h + '</div><p class="fine-print">' + d.sourceNote + '</p>');
    },
    gallery: function (d) {
      var g = d.images.map(function (im, i) {
        return '<figure class="gallery-tile gallery-tile--' + (i + 1) + '"><img src="' + im.src + '" alt="' + im.alt + '" loading="lazy"><figcaption><span>' + im.caption + '</span><span>' + im.place + '</span></figcaption></figure>';
      }).join("");
      var v = (d.videos || []).map(function (x) {
        var url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(x.query);
        if (x.youtubeId) return '<div class="video-card"><iframe src="https://www.youtube.com/embed/' + x.youtubeId + '" title="' + x.title + '" allowfullscreen loading="lazy"></iframe></div>';
        return '<a class="video-card" href="' + url + '" target="_blank" rel="noopener"><img src="' + x.image + '" alt=""><span>' + x.title + '</span></a>';
      }).join("");
      return wrap(intro(d) + '<div class="gallery-grid">' + g + '</div>' + (v ? '<h3 class="mt-5" style="color:#1a1a2e;">Informative videos</h3><div class="video-grid">' + v + '</div>' : ""));
    },
    guidelines: function (d) {
      var g = d.guidelines.map(function (x) {
        return '<article class="guideline-row"><span>' + x.number + '</span><div><h3>' + x.title + '</h3><p>' + x.text + '</p></div></article>';
      }).join("");
      return wrap(intro(d, true) + '<div class="row g-5 align-items-start"><div class="col-lg-8"><div class="guideline-list">' + g + '</div></div><div class="col-lg-4"><aside class="guideline-note"><p class="eyebrow">Keep learning</p><p>' + d.closing + '</p><a class="btn btn-accent" href="#home">Back to the beginning <span aria-hidden="true">&uarr;</span></a></aside></div></div>');
    }
  };

  /* load all JSON and build the page */
  FILES.forEach(function (name) {
    loadJson(name).done(function (d) {
      if (name === "history") {
        var h = d.hero;
        $("#home").html('<img class="hero-section__image" src="' + h.image + '" alt="' + h.imageAlt + '"><div class="hero-section__shade" aria-hidden="true"></div><div class="container hero-section__content"><p class="eyebrow eyebrow--light">' + h.eyebrow + '</p><h1>' + h.title + '</h1><p class="hero-section__lead">' + h.lead + '</p><a class="btn btn-accent hero-section__cta" href="#types">' + h.cta + '<span aria-hidden="true"> &searr;</span></a><p class="hero-section__location">' + h.location + '</p></div><a class="hero-section__scroll" href="#history" aria-label="Scroll to history"><span aria-hidden="true">&darr;</span></a>');
      }
      $("#" + name).html(render[name](d)).find(".container").addClass("reveal");
      if (name === "clubs") initMap(d.clubs);
      observeReveal();
    }).fail(function () {
      $("#" + name).html('<div class="container"><p class="section-error">These notes could not be loaded. Run the site through a local web server (see README).</p></div>');
    });
  });

  /* map (Leaflet + OpenStreetMap) and HTML5 Geolocation */
  var map;
  function initMap(clubs) {
    if (!window.L || !document.getElementById("clubMap")) return;
    map = L.map("clubMap", { scrollWheelZoom: false }).setView([30, 10], 2);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
    clubs.forEach(function (c) {
      if (c.lat === undefined) return;
      var pop = "<strong>" + c.name + "</strong><br>" + c.region + "<br>" + c.focus + (c.url ? '<br><a href="' + c.url + '" target="_blank" rel="noopener">Visit club</a>' : "");
      L.marker([c.lat, c.lng]).addTo(map).bindPopup(pop);
    });
    if (userPos) addUserMarker();
    setTimeout(function () { map.invalidateSize(); }, 200);
  }
  var userPos = null;
  function addUserMarker() {
    if (map && userPos) L.circleMarker([userPos.lat, userPos.lng], { radius: 8, color: "#f07a2b", fillOpacity: .9 }).addTo(map).bindPopup("You are here");
  }

  /*  ticker: date, live time and location */
  var locationText = "locating you...";
  function updateTicker() {
    var now = new Date();
    var date = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    $("#tickerText").text("Today: " + date + "   |   Time: " + now.toLocaleTimeString() + "   |   Your location: " + locationText + "   |   Welcome to Alpine Ascents - go prepared, come back with a story.");
  }
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function (p) {
      userPos = { lat: p.coords.latitude, lng: p.coords.longitude };
      addUserMarker();
      $.getJSON("https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=" + userPos.lat + "&lon=" + userPos.lng)
        .done(function (geo) {
          var a = geo.address || {};
          locationText = a.city || a.town || a.village || a.county || a.state || geo.display_name || (userPos.lat.toFixed(3) + ", " + userPos.lng.toFixed(3));
          updateTicker();
        })
        .fail(function () {
          locationText = userPos.lat.toFixed(3) + ", " + userPos.lng.toFixed(3);
          updateTicker();
        });
    }, function () { locationText = "permission denied or unavailable"; });
  } else { locationText = "geolocation not supported"; }
  updateTicker(); setInterval(updateTicker, 1000);

  /* visitor counter (stored in the browser) */
  var count = parseInt(localStorage.getItem("aaVisitors") || "1200", 10);
  if (!sessionStorage.getItem("aaCounted")) { count++; localStorage.setItem("aaVisitors", count); sessionStorage.setItem("aaCounted", "1"); }
  $("#visitorCount").text(count.toLocaleString());

  /* menu: fade, hover, click colour, active section */
  var $nav = $(".site-nav");
  $(document).on("click", 'a[href^="#"]', function (e) {
    var id = $(this).attr("href");
    if (id.length < 2 || !$(id).length) return;
    e.preventDefault();
    if ($(this).hasClass("nav-link")) { $(".nav-link").removeClass("is-clicked"); $(this).addClass("is-clicked"); }
    $nav.addClass("is-transitioning"); setTimeout(function () { $nav.removeClass("is-transitioning"); }, 280);
    $nav.removeClass("is-open"); $(".mobile-menu-toggle").attr("aria-expanded", "false");
    $("html, body").animate({ scrollTop: $(id).offset().top - 76 }, 500);
  });
  $(".mobile-menu-toggle").on("click", function () {
    var open = !$nav.hasClass("is-open"); $nav.toggleClass("is-open", open); $(this).attr("aria-expanded", open);
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { $(".nav-link").removeAttr("aria-current").filter('[href="#' + en.target.id + '"]').attr("aria-current", "location"); }
    });
  }, { rootMargin: "-18% 0px -62% 0px" });
  $("main section[id]").each(function () { spy.observe(this); });

  /* ---------- fade-in on scroll ---------- */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { $(en.target).addClass("in"); revealObs.unobserve(en.target); } });
  }, { threshold: 0.08 });
  function observeReveal() { $(".reveal:not(.seen)").each(function () { $(this).addClass("seen"); revealObs.observe(this); }); }

  /*gallery lightbox */
  $(document).on("click", ".gallery-tile img", function () { $("#lightbox img").attr({ src: this.src, alt: this.alt }); $("#lightbox").prop("hidden", false); });
  $("#lightbox").on("click", function () { $(this).prop("hidden", true); });
  $(document).on("keydown", function (e) { if (e.key === "Escape") $("#lightbox").prop("hidden", true); });
});
