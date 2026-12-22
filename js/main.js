(function () {
  "use strict";

  var C = window.CONFIG;
  var app = document.getElementById("app");
  var tabsEl = document.querySelector(".tabs");
  var soundBtn = document.getElementById("sound-toggle");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  var soundOn = false;
  var observer = null;

  function h(tag, attrs, html) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] !== undefined && attrs[k] !== null) el.setAttribute(k, attrs[k]);
    });
    if (html !== undefined) el.innerHTML = html;
    return el;
  }

  // Images start transparent and fade in once decoded; a parent with
  // .skeleton shows a shimmer until then (see css "Image loading").
  function img(src, alt, cls) {
    var el = h("img", { alt: alt || "", class: (cls ? cls + " " : "") + "fade-img", loading: "lazy", decoding: "async" });
    function done() { el.classList.add("is-loaded"); }
    el.addEventListener("load", done, { once: true });
    el.addEventListener("error", done, { once: true });
    el.src = src;
    if (el.complete && el.naturalWidth) done();
    return el;
  }

  // Scroll reveal: fade up when the element enters the viewport.
  // i staggers siblings (40ms apart).
  function reveal(el, i) {
    el.classList.add("reveal");
    if (i !== undefined) el.style.setProperty("--i", i);
    return el;
  }

  var revealObserver = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;

  function watchReveals() {
    var els = app.querySelectorAll(".reveal");
    els.forEach(function (el) {
      if (revealObserver && !reduceMotion) revealObserver.observe(el);
      else el.classList.add("is-visible");
    });
  }

  /* ---------- header tabs ---------- */
  C.periods.forEach(function (p) {
    var a = h("a", { href: "#" + p.id, class: "tab", "data-id": p.id, "aria-label": p.label.replace(" - ", " sampai ") });
    a.appendChild(h("img", { src: "media/tab-" + p.id + ".png", alt: "", class: "tab-default", width: 623, height: 233 }));
    a.appendChild(h("img", { src: "media/tab-" + p.id + "-active.png", alt: "", class: "tab-active", width: 623, height: 233 }));
    tabsEl.appendChild(a);
  });

  /* ---------- footer hotspots ---------- */
  var contact = document.querySelector(".contact");
  C.contactLinks.forEach(function (l) {
    var a = h("a", {
      href: l.href, target: "_blank", rel: "noopener", "aria-label": l.label, title: l.label, class: "hotspot",
      style: "left:" + l.left + "%;width:" + l.width + "%;top:" + C.contactHotspot.top + "%;height:" + C.contactHotspot.height + "%"
    });
    contact.appendChild(a);
  });

  var contactMobile = document.querySelector(".contact-mobile");
  var badge = h("li", { class: "contact-badge" });
  badge.appendChild(h("img", { src: C.contactBadge.src, alt: C.contactBadge.alt, loading: "lazy" }));
  contactMobile.appendChild(badge);
  C.contactLinks.forEach(function (l) {
    var li = h("li");
    var a = h("a", { href: l.href, target: "_blank", rel: "noopener" });
    a.appendChild(h("img", { src: l.img, alt: l.label, loading: "lazy" }));
    li.appendChild(a);
    contactMobile.appendChild(li);
  });

  /* ---------- header: on small screens, hide while scrolling down ---------- */
  var header = document.querySelector(".site-header");
  var lastY = window.scrollY;
  var smallScreen = window.matchMedia("(max-width: 600px)");
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    var hide = smallScreen.matches && y > lastY && y > header.offsetHeight;
    header.classList.toggle("is-hidden", hide);
    lastY = y;
  }, { passive: true });
  header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });

  /* ---------- sound ---------- */
  function videos() { return app.querySelectorAll("video"); }

  function setSound(on) {
    soundOn = on;
    soundBtn.setAttribute("aria-pressed", String(on));
    soundBtn.setAttribute("aria-label", on ? "Matikan suara" : "Nyalakan suara");
    soundBtn.querySelector("img").src = on ? "media/icon-sound-on.png" : "media/icon-sound-off.png";
    soundBtn.classList.remove("pop");
    void soundBtn.offsetWidth;
    soundBtn.classList.add("pop");
    // Turning sound on replays the animation in view so it is heard from the start.
    var v = on && mostVisible();
    if (v) { v.currentTime = 0; v.play().catch(function () {}); }
    applySound();
  }

  // Only one animation is heard at a time: the one with sound that is most in view.
  function mostVisible() {
    var best = null;
    videos().forEach(function (v) {
      if (!v.hasAttribute("data-silent") && v.ratio > 0 && (!best || v.ratio > best.ratio)) best = v;
    });
    return best;
  }
  function applySound() {
    var best = soundOn ? mostVisible() : null;
    videos().forEach(function (v) { v.muted = v !== best; });
  }
  soundBtn.addEventListener("click", function () { setSound(!soundOn); });

  /* ---------- full-size image viewer ---------- */
  var viewer = document.getElementById("viewer");
  var viewerScroll = viewer.querySelector(".viewer-scroll");
  var viewerImg = viewer.querySelector(".viewer-img");
  var viewerZoom = viewer.querySelector(".viewer-zoom");
  var lastTrigger = null;

  function setZoom(on, clientX, clientY) {
    // Keep the point that was tapped under the finger when zooming in.
    var rect = viewerImg.getBoundingClientRect();
    var fx = clientX === undefined ? 0.5 : (clientX - rect.left) / rect.width;
    var fy = clientY === undefined ? 0.5 : (clientY - rect.top) / rect.height;
    viewer.classList.toggle("is-zoomed", on);
    viewerZoom.setAttribute("aria-pressed", String(on));
    viewerZoom.setAttribute("aria-label", on ? "Perkecil gambar" : "Perbesar gambar");
    if (on) {
      viewerScroll.scrollLeft = viewerImg.offsetWidth * fx - viewerScroll.clientWidth / 2;
      viewerScroll.scrollTop = viewerImg.offsetHeight * fy - viewerScroll.clientHeight / 2;
    }
  }

  var closingTimer = null;

  function openViewer(src, alt, trigger) {
    clearTimeout(closingTimer);
    viewer.classList.remove("is-closing");
    lastTrigger = trigger;
    viewerImg.src = src;
    viewerImg.alt = alt;
    setZoom(false);
    viewer.showModal();
    document.documentElement.classList.add("no-scroll");
    // The phone's back button closes the viewer instead of leaving the page.
    history.pushState({ viewer: true }, "");
  }

  // Exit runs at ~60% of the enter time; a timer, not animationend, does the
  // closing, so the dialog always closes even if the animation is skipped.
  function closeViewer() {
    if (!viewer.open || viewer.classList.contains("is-closing")) return;
    if (reduceMotion) { viewer.close(); return; }
    viewer.classList.add("is-closing");
    closingTimer = setTimeout(function () {
      viewer.classList.remove("is-closing");
      viewer.close();
    }, 170);
  }
  // Esc: run the same animated close instead of the instant default.
  viewer.addEventListener("cancel", function (e) { e.preventDefault(); closeViewer(); });

  viewer.addEventListener("close", function () {
    document.documentElement.classList.remove("no-scroll");
    if (history.state && history.state.viewer) history.back();
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  });
  window.addEventListener("popstate", closeViewer);
  viewer.querySelector(".viewer-close").addEventListener("click", closeViewer);
  viewerZoom.addEventListener("click", function () { setZoom(!viewer.classList.contains("is-zoomed")); });
  viewerImg.addEventListener("click", function (e) {
    e.stopPropagation();
    setZoom(!viewer.classList.contains("is-zoomed"), e.clientX, e.clientY);
  });
  // Tapping the dark area around the image closes it.
  viewerScroll.addEventListener("click", function (e) { if (e.target === viewerScroll || e.target.classList.contains("viewer-stage")) closeViewer(); });

  // A looping animation. Muted until the sound toggle is on (see applySound).
  function video(src, poster, label, withSound) {
    var vid = h("video", { src: src, poster: poster, playsinline: "", muted: "", loop: "", preload: "metadata", "aria-label": label });
    if (!withSound) vid.setAttribute("data-silent", "");
    vid.muted = true;
    return vid;
  }

  // The still shown until a hero animation plays is its first frame, so starting
  // playback changes nothing on screen. media.poster (the finished artwork) is
  // only for the full-size view and reduced motion.
  function startStill(media) { return media.poster.replace(".jpg", "-start.jpg"); }

  // A hero animation; clicking it opens its still frame full size.
  function zoomable(media) {
    var btn = h("button", { type: "button", class: "zoomable skeleton", "aria-label": "Lihat ukuran penuh: " + media.alt });
    var pic;
    if (reduceMotion) {
      pic = img(media.poster, media.alt, "rounded");
      pic.loading = "eager";
    } else {
      pic = video(media.video, startStill(media), media.alt, true);
      pic.className = "rounded";
    }
    btn.appendChild(pic);
    btn.appendChild(h("span", { class: "zoom-hint", "aria-hidden": "true" },
      '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Lihat penuh'));
    btn.addEventListener("click", function () { openViewer(media.poster, media.alt, btn); });
    return btn;
  }

  /* ---------- views ---------- */
  function homeView() {
    var f = document.createDocumentFragment();
    var cover = h("section", { class: "container block" });
    cover.appendChild(zoomable(C.home.cover));
    f.appendChild(cover);

    var programs = h("section", { class: "programs" });
    programs.appendChild(h("h2", { class: "sr-only" }, "Lima program jaminan"));
    var list = h("ul", { class: "container program-list" });
    C.home.programs.forEach(function (p) {
      var li = reveal(h("li", { class: "skeleton" }), list.children.length);
      li.appendChild(img(p.src, p.name));
      list.appendChild(li);
    });
    programs.appendChild(list);
    f.appendChild(programs);

    var jmo = reveal(h("section", { class: "container block" }));
    jmo.appendChild(zoomable(C.home.jmo));
    f.appendChild(jmo);
    return f;
  }

  function notesFor(p, m) {
    var ul = h("ul", { class: "notes" });
    p.notes[m].forEach(function (n) {
      ul.appendChild(h("li", { class: n.color }, "<b>" + n.day + " " + MONTHS[m] + "</b><span>" + n.text + "</span>"));
    });
    return ul;
  }

  function calendarMedia(p, label) {
    return reduceMotion ? img(p.poster, label) : video(p.video, p.poster, label, false);
  }

  function periodView(p) {
    var f = document.createDocumentFragment();

    var hero = h("section", { class: "container block" });
    hero.appendChild(zoomable(p.visual));
    f.appendChild(hero);

    var band = reveal(h("section", { class: "band" }));
    var bi = h("div", { class: "container band-inner" });
    var qr = img(p.qr, "Kode QR, scan di sini", "qr");
    qr.loading = "eager";
    bi.appendChild(qr);
    bi.appendChild(h("div", { class: "band-text" }, "<h1>" + p.title + "</h1><p>" + p.body + "</p>"));
    band.appendChild(bi);
    f.appendChild(band);

    var cal = h("section", { class: "container calendar", "aria-label": "Kalender " + p.label });
    var labelText = "Kalender " + p.months.map(function (m) { return MONTHS[m]; }).join(" dan ") + " " + C.year;
    // Desktop: the whole two-month video. Its notes are drawn in the video, so
    // the text copy is only there for screen readers.
    var media = reveal(h("div", { class: "calendar-video" }));
    media.appendChild(calendarMedia(p, labelText));
    cal.appendChild(media);
    var row = h("div", { class: "calendar-notes" });
    p.months.forEach(function (m) { row.appendChild(notesFor(p, m)); });
    cal.appendChild(row);

    // Small screens: the same video cropped to one month per pane, stacked,
    // with that month's notes as readable text under it.
    var split = h("div", { class: "calendar-split" });
    p.months.forEach(function (m, i) {
      var pane = reveal(h("div", { class: "pane pane-" + (i === 0 ? "left" : "right") }));
      var crop = h("div", { class: "crop" });
      crop.appendChild(calendarMedia(p, MONTHS[m] + " " + C.year));
      pane.appendChild(crop);
      pane.appendChild(notesFor(p, m));
      split.appendChild(pane);
    });
    cal.appendChild(split);
    f.appendChild(cal);

    var seg = reveal(h("section", { class: "container segments" }));
    seg.appendChild(h("h2", { class: "pill" }, p.benefits.heading));
    // Four short items sit in two columns, as in the design; other lists in one.
    var ul = h("ul", { class: "checks" + (p.id === "jan-feb" ? " two-col" : "") });
    p.benefits.items.forEach(function (s) {
      var sub = Array.isArray(s);
      var li = h("li", null, sub ? s[0] : s);
      if (sub) {
        var inner = h("ul");
        s[1].forEach(function (t) { inner.appendChild(h("li", null, t)); });
        li.appendChild(inner);
      }
      ul.appendChild(li);
    });
    seg.appendChild(ul);
    if (p.benefits.footnote) seg.appendChild(h("p", { class: "footnote" }, p.benefits.footnote));
    f.appendChild(seg);
    return f;
  }

  function watchVideos() {
    if (observer) observer.disconnect();
    var vids = videos();
    if (!vids.length || !("IntersectionObserver" in window)) {
      vids.forEach(function (v) { v.ratio = 1; v.play().catch(function () {}); });
      return;
    }
    // Play while in view. Watch the video's box, not the video: on phones the
    // video is cropped (.crop), so most of the element is never on screen.
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target.querySelector("video");
        v.ratio = e.isIntersecting ? e.intersectionRatio : 0;
        if (v.ratio >= 0.25) { if (v.paused) v.play().catch(function () {}); }
        else if (!v.ratio && !v.paused) v.pause();
      });
      applySound();
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    vids.forEach(function (v) { observer.observe(v.parentElement); });
  }

  // Page order for the slide direction: home, then the periods left to right.
  var currentIndex = null;

  function route() {
    var id = (location.hash || "").replace(/^#/, "") || "beranda";
    var period = null, index = -1;
    C.periods.forEach(function (p, i) { if (p.id === id) { period = p; index = i; } });

    var first = currentIndex === null;
    var same = index === currentIndex;
    document.documentElement.setAttribute("data-nav", index >= currentIndex ? "forward" : "back");
    currentIndex = index;

    var update = function () { render(period); };
    // Phones swap pages at once: cross-fading two full-screen pages reads as flicker.
    if (first || same || reduceMotion || smallScreen.matches) {
      update();
    } else if (document.startViewTransition) {
      // Cross-fade with a short slide toward the chosen tab. A newer
      // navigation skips the running transition, so it never queues up.
      document.startViewTransition(update);
    } else {
      update();
      app.classList.remove("route-enter");
      void app.offsetWidth; // restart the fallback animation
      app.classList.add("route-enter");
    }
  }

  // After a tab tap on a phone, what is already on screen shows without fading in.
  function showAboveFold() {
    if (!smallScreen.matches) return;
    app.querySelectorAll(".reveal").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-instant", "is-visible");
    });
  }

  // Fetch the hero stills and QR codes ahead of time so a tab opens complete.
  function preloadStills() {
    var heroes = [C.home.cover, C.home.jmo].concat(C.periods.map(function (p) { return p.visual; }));
    heroes.forEach(function (m) { new Image().src = reduceMotion ? m.poster : startStill(m); });
    C.periods.forEach(function (p) { new Image().src = p.qr; });
  }

  function render(period) {
    app.innerHTML = "";
    app.appendChild(period ? periodView(period) : homeView());
    document.title = (period ? period.label.replace(" - ", "–") + " · " : "") + "E-Calendar BPJS Ketenagakerjaan " + C.year;

    tabsEl.querySelectorAll(".tab").forEach(function (t) {
      var on = period && t.getAttribute("data-id") === period.id;
      t.classList.toggle("is-active", !!on);
      if (on) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
    });

    window.scrollTo({ top: 0, behavior: "instant" }); // not smooth: a new page starts at the top
    watchVideos();
    watchReveals();
  }

  window.addEventListener("hashchange", function () {
    route();
    showAboveFold();
    app.focus({ preventScroll: true });
  });
  route();
  if (document.readyState === "complete") preloadStills();
  else window.addEventListener("load", preloadStills);
})();
