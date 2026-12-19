(function () {
  "use strict";

  var C = window.CONFIG;
  var app = document.getElementById("app");
  var tabsEl = document.querySelector(".tabs");
  var soundBtn = document.getElementById("sound-toggle");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  var DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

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
    videos().forEach(function (v) {
      v.muted = !on || v.hasAttribute("data-silent");
      // Turning sound on replays the visible animation so it is heard from the start.
      if (on && v.offsetParent !== null) { v.currentTime = 0; v.play().catch(function () {}); }
    });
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

  // eager: load right away (for images at the top of a page).
  function zoomable(src, alt, eager) {
    var btn = h("button", { type: "button", class: "zoomable skeleton", "aria-label": "Lihat ukuran penuh: " + alt });
    var pic = img(src, alt, "rounded");
    if (eager) pic.loading = "eager";
    btn.appendChild(pic);
    btn.appendChild(h("span", { class: "zoom-hint", "aria-hidden": "true" },
      '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Lihat penuh'));
    btn.addEventListener("click", function () { openViewer(src, alt, btn); });
    return btn;
  }

  /* ---------- views ---------- */
  function homeView() {
    var f = document.createDocumentFragment();
    var cover = h("section", { class: "container block" });
    cover.appendChild(zoomable(C.home.cover.src, C.home.cover.alt, true));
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
    jmo.appendChild(zoomable(C.home.jmo.src, C.home.jmo.alt));
    f.appendChild(jmo);
    return f;
  }

  function monthGrid(year, m, notes) {
    var wrap = h("div", { class: "month" });
    wrap.appendChild(h("h2", { class: "month-name" }, MONTHS[m]));

    var grid = h("div", { class: "grid", role: "grid", "aria-label": MONTHS[m] + " " + year });
    DAYS.forEach(function (d, i) {
      grid.appendChild(h("div", { class: "dow" + (i === 6 ? " sun" : ""), role: "columnheader" }, d));
    });

    var first = (new Date(year, m, 1).getDay() + 6) % 7; // Monday = 0
    var total = new Date(year, m + 1, 0).getDate();
    var byDay = {};
    (notes || []).forEach(function (n) { byDay[n.day] = n; });

    for (var i = 0; i < first; i++) grid.appendChild(h("div", { class: "day empty", "aria-hidden": "true" }));
    for (var d = 1; d <= total; d++) {
      var col = (first + d - 1) % 7;
      var note = byDay[d];
      var cls = "day";
      if (col === 6 || (note && note.color === "red")) cls += " red";
      var mark = note && note.color === "red" ? '<span class="dot red" aria-hidden="true"></span>'
        : note && note.color === "blue" ? '<span class="shield" aria-hidden="true"></span>' : "";
      grid.appendChild(h("div", { class: cls, role: "gridcell", title: note ? note.text : null }, d + mark));
    }
    wrap.appendChild(grid);

    if (notes && notes.length) {
      var ul = h("ul", { class: "notes" });
      notes.forEach(function (n) {
        ul.appendChild(h("li", { class: n.color }, "<b>" + n.day + " " + MONTHS[m] + "</b><span>" + n.text + "</span>"));
      });
      wrap.appendChild(ul);
    }
    return wrap;
  }

  function notesList(p) {
    var row = h("div", { class: "calendar-notes" });
    p.months.forEach(function (m) {
      var col = h("ul", { class: "notes" });
      ((p.notes && p.notes[m]) || []).forEach(function (n) {
        col.appendChild(h("li", { class: n.color }, "<b>" + n.day + " " + MONTHS[m] + "</b><span>" + n.text + "</span>"));
      });
      row.appendChild(col);
    });
    return row;
  }

  function calendarMedia(p, label, withSound) {
    if (reduceMotion && p.poster) return img(p.poster, label);
    var vid = h("video", { src: p.video, poster: p.poster, playsinline: "", muted: "", preload: "auto", "aria-label": label });
    if (!withSound) vid.setAttribute("data-silent", "");
    vid.muted = !soundOn || !withSound;
    return vid;
  }

  function periodView(p) {
    var f = document.createDocumentFragment();

    var hero = h("section", { class: "container block" });
    if (p.visual) {
      hero.appendChild(zoomable(p.visual.src, p.visual.alt, true));
    } else {
      hero.appendChild(h("div", { class: "rounded placeholder" },
        "<p>Visual " + MONTHS[p.months[0]] + " &ndash; " + MONTHS[p.months[1]] + " " + C.year + "</p><span>Segera hadir</span>"));
    }
    f.appendChild(hero);

    if (p.title) {
      var band = reveal(h("section", { class: "band" }));
      var bi = h("div", { class: "container band-inner" });
      if (p.qr) bi.appendChild(img(p.qr, "Kode QR, scan di sini", "qr"));
      bi.appendChild(h("div", { class: "band-text" }, "<h1>" + p.title + "</h1><p>" + p.body + "</p>"));
      band.appendChild(bi);
      f.appendChild(band);
    }

    var cal = h("section", { class: "container calendar", "aria-label": "Kalender " + p.label });
    var labelText = "Kalender " + p.months.map(function (m) { return MONTHS[m]; }).join(" dan ") + " " + C.year;
    if (p.video) {
      // Desktop: the whole two-month video.
      var media = reveal(h("div", { class: "calendar-video" }));
      media.appendChild(calendarMedia(p, labelText, true));
      cal.appendChild(media);
      cal.appendChild(notesList(p));

      // Small screens: the same video cropped to one month per pane, stacked,
      // with that month's notes as text under it. Only the first pane has sound.
      var split = h("div", { class: "calendar-split" });
      p.months.forEach(function (m, i) {
        var pane = reveal(h("div", { class: "pane pane-" + (i === 0 ? "left" : "right") }));
        var crop = h("div", { class: "crop" });
        crop.appendChild(calendarMedia(p, MONTHS[m] + " " + C.year, i === 0));
        pane.appendChild(crop);
        var ul = h("ul", { class: "notes" });
        ((p.notes && p.notes[m]) || []).forEach(function (n) {
          ul.appendChild(h("li", { class: n.color }, "<b>" + n.day + " " + MONTHS[m] + "</b><span>" + n.text + "</span>"));
        });
        pane.appendChild(ul);
        split.appendChild(pane);
      });
      cal.appendChild(split);
    } else {
      var months = h("div", { class: "months" });
      p.months.forEach(function (m, i) { months.appendChild(reveal(monthGrid(C.year, m, p.notes && p.notes[m]), i)); });
      cal.appendChild(months);
    }
    f.appendChild(cal);

    var seg = reveal(h("section", { class: "container segments" }));
    seg.appendChild(h("h2", { class: "pill" }, C.segments.heading));
    var ul = h("ul", { class: "checks" });
    C.segments.items.forEach(function (s) { ul.appendChild(h("li", null, s)); });
    seg.appendChild(ul);
    f.appendChild(seg);
    return f;
  }

  function watchVideos() {
    if (observer) observer.disconnect();
    var vids = videos();
    if (!vids.length || !("IntersectionObserver" in window)) {
      vids.forEach(function (v) { v.play().catch(function () {}); });
      return;
    }
    // Play the animation each time it scrolls into view; it stops on its last frame.
    // Watch the video's box, not the video: on phones the video is cropped
    // (.crop), so most of the element is never on screen.
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target.querySelector("video");
        if (e.isIntersecting && e.intersectionRatio >= 0.5) {
          // Half visible: resume, or replay from the start if it already finished.
          if (v.ended) v.currentTime = 0;
          if (v.paused) v.play().catch(function () {});
        } else if (!e.isIntersecting && !v.paused) {
          // Fully off screen: pause where it is.
          v.pause();
        }
      });
    }, { threshold: [0, 0.5] });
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
    if (first || same || reduceMotion) {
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

  window.addEventListener("hashchange", function () { route(); app.focus({ preventScroll: true }); });
  route();
})();
