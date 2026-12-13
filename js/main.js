(function () {
  "use strict";
  var D = window.INVITE, C = D.config;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "bn";
  try { lang = localStorage.getItem("invite-lang") || C.defaultLang; } catch (e) { lang = C.defaultLang; }

  var BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  function digits(v) { v = String(v); return lang === "bn" ? v.replace(/\d/g, function (d) { return BN_DIGITS[d]; }) : v; }
  function t(k) { var s = D.i18n[lang]; return s[k] != null ? s[k] : k; }

  /* ---------------- illustrations ---------------- */
  function mountArt() { if (window.INVITE_ART) INVITE_ART.mount(document); }

  /* ---------------- i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-label"))); });
    document.title = t("ics.title");
    $$(".lang button").forEach(function (b) { b.classList.toggle("is-on", b.dataset.lang === lang); });
    $("#musicBtn").setAttribute("aria-label", t("music.label"));
    $("#lbClose").setAttribute("aria-label", t("lightbox.close"));
    $("#lbPrev").setAttribute("aria-label", t("lightbox.prev"));
    $("#lbNext").setAttribute("aria-label", t("lightbox.next"));
    renderEvents(); renderWishes(); renderPolaroids(); tick();
  }

  /* ---------------- events ---------------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function icsStamp(d) {
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "00Z";
  }
  function downloadIcs(ev) {
    var s = new Date(ev.start), e = new Date(s.getTime() + ev.hours * 3600000);
    var name = t("ev." + ev.id + ".name") + " — " + t("ics.title");
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invite//EN", "BEGIN:VEVENT",
      "UID:" + ev.id + "-" + s.getTime() + "@wedding-invite", "DTSTAMP:" + icsStamp(new Date()),
      "DTSTART:" + icsStamp(s), "DTEND:" + icsStamp(e), "SUMMARY:" + name,
      "LOCATION:" + t("ev." + ev.id + ".place"), "END:VEVENT", "END:VCALENDAR"];
    var blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = ev.id + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function renderEvents() {
    var box = $("#eventList"), fresh = !box.children.length;
    box.innerHTML = "";
    C.events.forEach(function (ev) {
      var el = document.createElement("article");
      el.className = "event";
      el.innerHTML =
        '<div class="art-wrap" data-art="' + ev.art + '" data-label="' + t("ev." + ev.id + ".name") + '"></div>' +
        "<h3>" + t("ev." + ev.id + ".name") + "</h3>" +
        '<p class="when">' + t("ev." + ev.id + ".date") + "</p>" +
        '<p class="time">' + t("ev." + ev.id + ".time") + "</p>" +
        '<p class="where">' + t("ev." + ev.id + ".place") + "</p>" +
        '<p class="note">' + t("ev." + ev.id + ".note") + "</p>" +
        '<div class="btn-row"><a class="btn small" target="_blank" rel="noopener" href="' + ev.map + '">' + t("ev.map") + "</a>" +
        '<button class="btn small" type="button">' + t("ev.cal") + "</button></div>";
      $("button", el).addEventListener("click", function () { downloadIcs(ev); });
      box.appendChild(el);
    });
    mountArt();
    if (fresh) revealEvents();
  }

  /* ---------------- wishes ---------------- */
  function renderWishes() {
    var box = $("#wishList"); box.innerHTML = "";
    D.i18n[lang].wishes.forEach(function (w) {
      var d = document.createElement("div"); d.className = "wish";
      var p = document.createElement("p"); p.textContent = w.t;
      var b = document.createElement("b"); b.textContent = "— " + w.n;
      d.appendChild(p); d.appendChild(b); box.appendChild(d);
    });
  }

  /* ---------------- moments ---------------- */
  var photos = [];
  function placeholder(i) {
    var hues = ["#f3c6d1", "#f6dfae", "#cfe3c4", "#e8c9ef", "#c9dcef", "#f5cdb5"];
    var c = hues[i % hues.length];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="' + c + '"/>' +
      '<circle cx="230" cy="70" r="26" fill="#fff" opacity=".6"/><path d="M0 230 Q80 170 150 215 T300 190 V300 H0Z" fill="#fff" opacity=".45"/>' +
      '<g transform="translate(120 110) scale(2.5)" fill="#c25a73" opacity=".85"><path d="M12 21 C-6 9 3 -2 12 5 C21 -2 30 9 12 21Z"/></g></svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  function renderPolaroids() {
    var n = C.photos.length || 6;
    photos = []; for (var i = 0; i < n; i++) photos.push(C.photos[i] || placeholder(i));
    var box = $("#polaroids"); box.innerHTML = "";
    photos.forEach(function (src, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "polaroid";
      var im = document.createElement("img"); im.src = src; im.alt = t("moments.alt") + " " + digits(i + 1); im.loading = "lazy";
      b.appendChild(im); b.addEventListener("click", function () { openLb(i); });
      box.appendChild(b);
    });
  }
  var cur = 0, lastFocus = null;
  function showLb() { var im = $("#lbImg"); im.src = photos[cur]; im.alt = t("moments.alt") + " " + digits(cur + 1); }
  function openLb(i) { cur = i; lastFocus = document.activeElement; showLb(); $("#lightbox").hidden = false; $("#lbClose").focus(); }
  function closeLb() { $("#lightbox").hidden = true; if (lastFocus) lastFocus.focus(); }
  function stepLb(d) { cur = (cur + d + photos.length) % photos.length; showLb(); }
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { stepLb(-1); });
  $("#lbNext").addEventListener("click", function () { stepLb(1); });
  $("#lightbox").addEventListener("click", function (e) { if (e.target.id === "lightbox") closeLb(); });
  document.addEventListener("keydown", function (e) {
    if ($("#lightbox").hidden) return;
    if (e.key === "Escape") closeLb(); else if (e.key === "ArrowLeft") stepLb(-1); else if (e.key === "ArrowRight") stepLb(1);
  });
  var tx = null;
  $("#lightbox").addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $("#lightbox").addEventListener("touchend", function (e) {
    if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
  });

  /* ---------------- countdown ---------------- */
  var target = new Date(C.dateISO).getTime();
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) { $("#clock").hidden = true; $("#cd-tag").hidden = true; $("#cd-done").hidden = false; return; }
    var s = Math.floor(diff / 1000);
    $("#cd-d").textContent = digits(Math.floor(s / 86400));
    $("#cd-h").textContent = digits(Math.floor(s % 86400 / 3600));
    $("#cd-m").textContent = digits(Math.floor(s % 3600 / 60));
    $("#cd-s").textContent = digits(s % 60);
  }
  setInterval(tick, 1000);

  /* ---------------- RSVP ---------------- */
  var form = $("#rsvpForm");
  $$('input[name="attend"]', form).forEach(function (r) {
    r.addEventListener("change", function () { $("#guestsRow").hidden = form.attend.value === "no"; });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("#rsvpError"), thanks = $("#rsvpThanks");
    var name = form.name.value.trim();
    thanks.hidden = true;
    if (!name) { err.textContent = t("rsvp.needName"); err.hidden = false; form.name.focus(); return; }
    err.hidden = true;
    var yes = form.attend.value === "yes";
    var msg = t(yes ? "rsvp.msgYes" : "rsvp.msgNo").replace("{name}", name).replace("{guests}", digits(form.guests.value));
    var extra = form.msg.value.trim(); if (extra) msg += "\n\n" + extra;
    var url = "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener");
    thanks.textContent = t("rsvp.thanks"); thanks.hidden = false;
  });

  /* ---------------- language ---------------- */
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("invite-lang", lang); } catch (e) {}
      applyLang(); if (window.ScrollTrigger) ScrollTrigger.refresh(); drawThread();
    });
  });

  /* ---------------- music ---------------- */
  var audio = null, mbtn = $("#musicBtn");
  if (C.music) {
    audio = new Audio(); audio.loop = true; audio.preload = "none";
    var probe = new Audio(); probe.preload = "metadata";
    probe.addEventListener("loadedmetadata", function () { audio.src = C.music; mbtn.hidden = false; });
    probe.src = C.music;
  }
  function setMusic(on) {
    if (!audio) return;
    if (on) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); } else audio.pause();
    mbtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  mbtn.addEventListener("click", function () { setMusic(mbtn.getAttribute("aria-pressed") !== "true"); });

  /* ---------------- thread (page-long wavy line) ---------------- */
  function drawThread() {
    var page = $("#page"), svg = $("#thread"), path = $("#threadPath");
    var w = page.clientWidth, h = page.scrollHeight;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    var d = "M" + w * 0.5 + " " + $("#hero").offsetHeight, y = $("#hero").offsetHeight, side = 1, i = 0;
    while (y < h - 160) {
      var step = 240 + (i % 3) * 40, x = w * (0.5 + side * 0.4);
      d += " C" + w * 0.5 + " " + (y + step * 0.3) + " " + x + " " + (y + step * 0.2) + " " + x + " " + (y + step * 0.5);
      d += " C" + x + " " + (y + step * 0.85) + " " + w * 0.5 + " " + (y + step * 0.7) + " " + w * 0.5 + " " + (y + step);
      y += step; side = -side; i++;
    }
    path.setAttribute("d", d);
    path.style.strokeDasharray = "1";
  }

  /* ---------------- animation ---------------- */
  var gateDone = false;
  function revealEvents() {
    if (reduce || !window.gsap) return;
    $$(".event").forEach(function (el) {
      gsap.from(el, { opacity: 0, y: 40, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      var a = $(".art-wrap", el);
      gsap.from(a, { scale: .8, rotation: -3, duration: 1.1, ease: "elastic.out(1,.6)", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
      gsap.to(a, { y: -9, duration: 2.6 + Math.random(), ease: "sine.inOut", yoyo: true, repeat: -1 });
    });
  }
  function petalRain() {
    var box = $("#petals"); if (reduce) return;
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; box.appendChild(p);
      gsap.to(p, { y: window.innerHeight + 60, x: "+=" + (Math.random() * 120 - 60), rotation: Math.random() * 540,
        duration: 6 + Math.random() * 5, delay: Math.random() * 6, repeat: -1, ease: "none" });
    }
  }
  function floatHearts() {
    var box = $("#floatHearts"); if (reduce) return;
    for (var i = 0; i < 6; i++) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "0 0 24 22"); s.innerHTML = '<use href="#heart"/>';
      s.style.left = 8 + Math.random() * 80 + "%"; s.style.top = 40 + Math.random() * 40 + "%"; box.appendChild(s);
      gsap.fromTo(s, { y: 0, opacity: 0, scale: .6 }, { y: -90, opacity: .75, scale: 1, duration: 3 + Math.random() * 2, delay: Math.random() * 4, repeat: -1, ease: "sine.out" });
    }
  }
  function heroIntro() {
    if (reduce || !window.gsap) { gsap && gsap.set("#heartPath, #ecg, #endLine, #threadPath", { strokeDashoffset: 0 }); return; }
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to("#heartPath", { strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut" })
      .from(".hero-couple", { opacity: 0, y: 30, duration: .9 }, "-=1.1")
      .from(".eyebrow, .hero-title, .hero-names, .hero-date, .more", { opacity: 0, y: 24, duration: .7, stagger: .12 }, "-=.5");
    petalRain(); floatHearts();
  }
  function scrollAnims() {
    if (reduce || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.to("#threadPath", { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: .6 } });
    gsap.from(".card", { opacity: 0, y: 50, duration: .9, scrollTrigger: { trigger: ".card", start: "top 85%", once: true } });
    gsap.to("#ecg", { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: "#pulse", start: "top 90%", end: "bottom 55%", scrub: true } });
    gsap.to("#pulseHeart", { scale: 1.25, transformOrigin: "50% 50%", yoyo: true, repeat: -1, duration: .5 });
    gsap.to("#endLine", { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: "#end", start: "top 80%", end: "top 30%", scrub: true } });
    $$(".art-wrap").forEach(function (el) {
      if (el.closest(".event")) return;
      gsap.from(el, { opacity: 0, scale: .82, y: 40, rotation: -2, duration: 1.1, ease: "elastic.out(1,.6)", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      gsap.to(el, { y: -10, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: Math.random() });
    });
    $$(".section-title, .prose, .polaroid, .wish, .form").forEach(function (el) {
      if (el.closest(".event")) return;
      gsap.from(el, { opacity: 0, y: 34, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    $$(".unit").forEach(function (u, i) {
      gsap.from(u, { opacity: 0, scale: .85, duration: .6, delay: i * .08, scrollTrigger: { trigger: "#clock", start: "top 90%", once: true } });
    });
  }

  /* ---------------- gate ---------------- */
  function openGate() {
    if (gateDone) return; gateDone = true;
    var gate = $("#gate");
    function finish() {
      gate.style.display = "none"; document.body.classList.remove("is-locked");
      window.scrollTo(0, 0); drawThread();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
      heroIntro();
      setMusic(!!(audio && !mbtn.hidden));
    }
    if (reduce || !window.gsap) { finish(); return; }
    var tl = gsap.timeline({ onComplete: finish });
    tl.to("#envSeal", { scale: 0, opacity: 0, transformOrigin: "150px 188px", duration: .35, ease: "back.in(2)" })
      .to("#envFlap", { scaleY: -1, transformOrigin: "150px 108px", duration: .55, ease: "power2.inOut" }, "-=.05")
      .to("#envHeads", { y: -26, duration: .5, ease: "power2.out" }, "-=.2")
      .to(".gate-title, .gate-hint, .env-names", { opacity: 0, duration: .35 }, "-=.1")
      .to("#gate", { opacity: 0, duration: .55, ease: "power1.in" }, "+=.1");
  }
  $("#sealBtn").addEventListener("click", openGate);

  /* ---------------- init ---------------- */
  mountArt();
  if (window.gsap) gsap.set("#heartPath, #ecg, #endLine", { strokeDashoffset: 1 });
  applyLang();
  scrollAnims();
  window.addEventListener("load", drawThread);
  window.addEventListener("resize", function () { drawThread(); });
  if (window.gsap) gsap.from("#envelope", { y: 30, opacity: 0, duration: .8, ease: "power3.out" });
  $("#sealBtn").focus({ preventScroll: true });
})();
