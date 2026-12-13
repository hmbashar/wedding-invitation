/* ------------------------------------------------------------------
   Wedding invitation — behaviour.
   Sections: i18n · countdown · calendar · RSVP · music · GSAP motion
------------------------------------------------------------------- */
(function () {
  "use strict";

  var D = window.INVITE;
  var C = D.config;
  var NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {}
    return null;
  }

  /* ---------------- i18n ---------------- */
  var lang = store("invite-lang");
  if (!lang || !D.i18n[lang]) lang = C.defaultLang;

  function t(key) { return (D.i18n[lang] && D.i18n[lang][key]) || key; }
  function digits(s) {
    return lang === "bn" ? String(s).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯".charAt(d); }) : String(s);
  }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$(".lang button").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-lang") === lang); });
    $$("#rsvpForm select[name=guests] option").forEach(function (o) { o.textContent = digits(o.value); });
    document.title = t("ics.title");
    var mb = $("#musicBtn"); if (mb) mb.setAttribute("aria-label", t("music.label"));
    tick(true);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l === lang) return;
      store("invite-lang", l);
      applyLang(l);
    });
  });

  /* ---------------- countdown ---------------- */
  var target = new Date(C.dateISO).getTime();
  var last = {};
  function setUnit(id, val, force) {
    var el = document.getElementById(id);
    var text = digits(val);
    if (el.textContent === text && !force) return;
    el.textContent = text;
    if (hasGsap && !reduce && last[id] !== undefined && !force) {
      window.gsap.fromTo(el, { y: -10, opacity: .2 }, { y: 0, opacity: 1, duration: .35, ease: "power2.out" });
    }
    last[id] = val;
  }
  function tick(force) {
    var diff = Math.max(0, target - Date.now());
    var s = Math.floor(diff / 1000);
    setUnit("cd-d", Math.floor(s / 86400), force);
    setUnit("cd-h", Math.floor(s % 86400 / 3600), force);
    setUnit("cd-m", Math.floor(s % 3600 / 60), force);
    setUnit("cd-s", s % 60, force);
    var done = diff === 0;
    $("#cd-done").hidden = !done;
    $("#clock").hidden = done;
  }
  setInterval(tick, 1000);

  /* ---------------- venue / calendar ---------------- */
  $("#mapBtn").href = C.mapUrl;

  function icsDate(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function icsEsc(s) { return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); }
  $("#calBtn").addEventListener("click", function () {
    var start = new Date(C.dateISO);
    var end = new Date(start.getTime() + C.durationHours * 3600 * 1000);
    var body = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:" + start.getTime() + "@wedding-invite",
      "DTSTAMP:" + icsDate(new Date()),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(end),
      "SUMMARY:" + icsEsc(t("ics.title")),
      "LOCATION:" + icsEsc(t("ics.location")),
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    var blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });

  /* ---------------- RSVP → WhatsApp ---------------- */
  var form = $("#rsvpForm");
  var err = $("#rsvpError");
  $$("input[name=attend]", form).forEach(function (r) {
    r.addEventListener("change", function () { $("#guestsRow").hidden = form.attend.value === "no"; });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    if (!name) { err.textContent = t("rsvp.needName"); err.hidden = false; form.name.focus(); return; }
    err.hidden = true;
    var yes = form.attend.value === "yes";
    var text = t(yes ? "rsvp.msgYes" : "rsvp.msgNo")
      .replace("{name}", name).replace("{guests}", digits(form.guests.value));
    var wish = form.msg.value.trim();
    if (wish) text += "\n\n" + wish;
    var num = String(C.whatsapp || "").replace(/\D/g, "");
    window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  /* ---------------- music (hidden until a track actually loads) ---------------- */
  (function () {
    if (!C.music) return;
    var btn = $("#musicBtn");
    var audio = new Audio();
    audio.loop = true; audio.preload = "metadata"; audio.src = C.music;
    audio.addEventListener("loadedmetadata", function () { btn.hidden = false; });
    btn.addEventListener("click", function () {
      var on = btn.getAttribute("aria-pressed") === "true";
      if (on) { audio.pause(); btn.setAttribute("aria-pressed", "false"); return; }
      audio.play().then(function () { btn.setAttribute("aria-pressed", "true"); }).catch(function () {});
    });
  })();

  /* ---------------- motion (GSAP + ScrollTrigger) ---------------- */
  function rand(a, b) { return a + Math.random() * (b - a); }

  function motion() {
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    // Hero intro
    var intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".eyebrow", { y: 16, opacity: 0, duration: .7 })
      .to("#heartPath", { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 0.1)
      .from(".hero-couple", { y: 46, opacity: 0, scale: .9, transformOrigin: "50% 100%", duration: 1.1, ease: "back.out(1.5)" }, 0.8)
      .from([".hero-title", ".hero-names", ".hero-date"], { y: 26, opacity: 0, stagger: .14, duration: .9 }, 1.3)
      .from(".scroll-hint", { opacity: 0, duration: .8 }, 2.0)
      .add(function () {
        gsap.to(".hero-couple", { y: -7, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      });

    // Parallax on the hero artwork
    gsap.to(".hero-art", {
      yPercent: -10, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Floating hearts around the frame
    var fh = $("#floatHearts");
    for (var i = 0; i < 9; i++) {
      var s = document.createElementNS(NS, "svg");
      s.setAttribute("viewBox", "0 0 24 22");
      s.innerHTML = '<use href="#heart"/>';
      s.style.left = (i % 2 ? rand(4, 22) : rand(72, 90)) + "%";
      s.style.top = rand(34, 70) + "%";
      fh.appendChild(s);
      var dur = rand(3.2, 5.2);
      gsap.timeline({ repeat: -1, delay: rand(0, 4), repeatDelay: rand(.2, 1.4) })
        .set(s, { y: 0, x: 0, opacity: 0, scale: .5 })
        .to(s, { y: -rand(90, 160), x: rand(-26, 26), scale: rand(.9, 1.4), duration: dur, ease: "sine.out" }, 0)
        .to(s, { opacity: .85, duration: dur * .25 }, 0)
        .to(s, { opacity: 0, duration: dur * .4 }, dur * .6);
    }

    // Falling petals
    var hero = $("#hero"), pet = $("#petals");
    for (var p = 0; p < 12; p++) {
      var el = document.createElement("i");
      el.style.left = rand(0, 100) + "%";
      el.style.transform = "scale(" + rand(.7, 1.3) + ")";
      pet.appendChild(el);
      gsap.set(el, { rotation: rand(0, 360) });
      gsap.to(el, {
        y: function () { return hero.offsetHeight + 40; },
        x: "+=" + rand(-70, 70), rotation: "+=" + rand(200, 520),
        duration: rand(7, 12), delay: rand(0, 8), repeat: -1, ease: "none"
      });
    }

    // Section titles
    $$(".section-title").forEach(function (el) {
      gsap.from(el, { y: 26, opacity: 0, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" } });
    });

    // Invitation card
    var card = gsap.timeline({ defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: "#card", start: "top 78%" } });
    card.from("#card", { y: 60, opacity: 0, scale: .94, duration: 1 })
      .from(".corner", { opacity: 0, scale: .3, duration: .7, stagger: .1, ease: "back.out(2)" }, .3)
      .from(".card .kicker, .card .rule, .card .line, .card-names", { y: 18, opacity: 0, stagger: .12, duration: .8 }, .45);

    // ECG line draws with scroll, then the heart beats
    gsap.to("#ecg", { strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: "#pulse", start: "top 82%", end: "bottom 48%", scrub: .6 } });
    gsap.set("#pulseHeart", { scale: 0, transformOrigin: "50% 50%" });
    var beat = gsap.timeline({ paused: true })
      .to("#pulseHeart", { scale: 1.7, duration: .7, ease: "elastic.out(1,.45)" })
      .to("#pulseHeart", { scale: 2.05, duration: .28, yoyo: true, repeat: -1, repeatDelay: .55, ease: "power2.inOut" });
    window.ScrollTrigger.create({ trigger: "#pulse", start: "top 52%", onEnter: function () { beat.play(); } });

    // Event cards + their couples
    $$("[data-reveal]").forEach(function (el) {
      var st = { trigger: el, start: "top 86%" };
      gsap.from(el, { y: 60, opacity: 0, duration: .95, ease: "power3.out", scrollTrigger: st });
      var c = $(".couple", el);
      if (c) gsap.from(c, { scale: .7, y: 24, opacity: 0, transformOrigin: "50% 100%", duration: 1, delay: .15, ease: "back.out(1.7)", scrollTrigger: st });
    });

    // Countdown tiles
    gsap.from(".unit", { y: 34, opacity: 0, scale: .9, stagger: .1, duration: .8, ease: "back.out(1.6)",
      scrollTrigger: { trigger: "#clock", start: "top 88%" } });

    // RSVP + footer
    gsap.from(".form", { y: 40, opacity: 0, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: ".form", start: "top 88%" } });
    gsap.from(".footer > *", { y: 18, opacity: 0, stagger: .12, duration: .8,
      scrollTrigger: { trigger: ".footer", start: "top 92%" } });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { window.ScrollTrigger.refresh(); });
    }
  }

  /* ---------------- boot ---------------- */
  applyLang(lang);
  if (hasGsap && !reduce) {
    motion();
  } else {
    // No animation library or reduced motion: show everything statically.
    var hp = $("#heartPath"); if (hp) hp.style.strokeDashoffset = 0;
    var ec = $("#ecg"); if (ec) ec.style.strokeDashoffset = 0;
  }
})();
