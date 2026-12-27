/* =============================================================
   ZOHATEC — assets/js/main.js
   Sticky nav, 9-dot mobile menu, service strip (> scroll), hero
   slider (4 images x 2s, infinite), hero typing + zoom effects,
   scroll-reveal animation system, FAQ accordion, contact form
   validation (5 layers incl. mailbox existence) + AJAX send — success
   goes to the localized thanks page, failure shows a bilingual popup
   —, scroll-to-top, toasts.

   SITE CONFIGURATION — edit the values below to customize your
   contact details, WhatsApp number and social links.
   ============================================================= */
"use strict";

/* ---------------- SITE CONFIG (edit here) ---------------- */
var SITE_CONFIG = {
  /* WhatsApp number in international format, digits only (no +, spaces or dashes) */
  whatsappNumber: "8801719550700",
  email: "zoha@zohatec.com",
  emailSubject: "Website inquiry — Free consultation request",

  /* OPTIONAL mailbox-level email existence check (layer 4 of the form).
     With a key set below, the visitor's FULL address is verified against
     the provider before any mail is sent to zoha@zohatec.com — an address
     that was never created cannot pass. Both providers are CORS-enabled
     and work straight from the browser:
       • Emailable   → https://app.emailable.com/signup   (250 free checks)
       • AbstractAPI → https://www.abstractapi.com/email-verification-validation-api
                       (100 free checks)
     How to activate: create a free account, copy the API key, paste it
     below (emailVerifyApiKey: "your-key"), upload main.js → done.
     With the key EMPTY (default) the form still hard-blocks every address
     whose DOMAIN cannot receive mail — the free DNS/MX check (layer 5,
     unlimited, no signup). */
  emailVerifyProvider: "emailable",   /* "emailable" or "abstractapi" */
  emailVerifyApiKey: "",              /* paste your API key here, e.g. "a1b2c3..." */

  slideInterval: 2000, /* each hero image stays 2 seconds */
  social: {
    facebook: "https://www.facebook.com/zohatec",
    instagram: "https://www.instagram.com/zohatec",
    linkedin: "https://www.linkedin.com/in/zohatec",
    youtube: "https://www.youtube.com/@Techbd19"
  }
};
/* ---------------------------------------------------------- */

(function () {
  var topnav = document.querySelector(".topnav");
  var dotBtn = document.getElementById("dotBtn");
  var mPanel = document.getElementById("mPanel");
  var strip = document.getElementById("svcStrip");
  var stripNext = document.getElementById("stripNext");
  var toTop = document.getElementById("toTop");
  var form = document.getElementById("contactForm");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= 1. Sticky nav state + floating scroll-to-top =================
     ONE shared, requestAnimationFrame-throttled scroll handler. Reacting to
     every single scroll event (and reading layout inside it) forced a layout
     recalculation on each frame on mobile — that was the header/menu shake. */
  var spyPick = null;              /* assigned by the scroll-spy below */
  var scrollTicking = false;
  function handleScrollFrame() {
    scrollTicking = false;
    if (topnav) topnav.classList.toggle("scrolled", window.scrollY > 30);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 480);
    if (spyPick) spyPick();
  }
  function requestScrollFrame() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(handleScrollFrame);
    }
  }
  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  handleScrollFrame();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ================= 1b. Scroll-spy — active status for the section on screen =================
     When a section is on the screen, its item in the sticky nav lights up:
     home -> logo, about -> About (header), services/related -> service buttons,
     contact -> Contact (header). Sections without their own nav item keep the
     last mapped highlight so one indicator is always visible. */
  (function initScrollSpy() {
    var logo = document.querySelector(".topnav .logo");
    var aboutBtn = document.querySelector('.tb-btn[href="#about"]');
    var contactBtn = document.querySelector('.tb-btn[href="#contact"]');
    var svcBtns = Array.prototype.slice.call(document.querySelectorAll(".svc-strip .svc-btn"));
    var current = null;

    function setActive(id) {
      if (id === current) return;
      current = id;
      if (logo) logo.classList.toggle("active", id === "home");
      if (aboutBtn) aboutBtn.classList.toggle("active", id === "about");
      if (contactBtn) contactBtn.classList.toggle("active", id === "contact");
      svcBtns.forEach(function (b) { b.classList.toggle("active", id === "services"); });
    }

    var order = ["home", "about", "services", "work-process", "why-us", "faq", "contact"];
    var mapped = { "home": "home", "about": "about", "services": "services",
                   "work-process": "services", "why-us": "services", "faq": "services", "contact": "contact" };
    var secs = order.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!secs.length) return;

    /* Section top offsets are CACHED and only re-measured when the layout can
       really change (load, resize, fonts, language switch) — NEVER inside the
       scroll handler. Reading layout on every scroll event was the cause of
       the mobile header/menu jitter. */
    var tops = [];
    function measure() {
      tops = secs.map(function (s) { return s.getBoundingClientRect().top + window.scrollY; });
    }
    function pick() {
      if (!tops.length) measure();
      var probe = window.scrollY + window.innerHeight * 0.42; /* imaginary line 42% down the viewport */
      var active = 0;
      for (var i = 0; i < tops.length; i++) {
        if (probe >= tops[i]) active = i;
      }
      var id = secs[active].id;
      setActive(mapped[id] || id);
    }
    spyPick = pick;
    var mT = null;
    window.addEventListener("resize", function () {
      clearTimeout(mT);
      mT = setTimeout(function () { measure(); pick(); }, 160);
    });
    window.addEventListener("load", function () { measure(); pick(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { measure(); pick(); });
    }
    setTimeout(function () { measure(); pick(); }, 900); /* after early layout shifts */
    if (window.ZohatecLang) {
      window.ZohatecLang.onLangChange(function () {
        setTimeout(function () { measure(); pick(); }, 80);
      });
    }
    measure();
    pick();
  })();

  /* ================= 2. 9-dot <-> cross mobile menu (accessible) =================
     One tap on the 9-dot icon opens the menu and turns the icon into a cross;
     tapping the cross closes it again. */
  function setPanel(open) {
    if (!dotBtn || !mPanel) return;
    dotBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (window.ZohatecLang) {
      dotBtn.setAttribute("aria-label", open ? window.ZohatecLang.t("navMenuClose") : window.ZohatecLang.t("navMenuBtn"));
    }
    mPanel.classList.toggle("open", open);
  }
  if (dotBtn && mPanel) {
    dotBtn.addEventListener("click", function () {
      setPanel(dotBtn.getAttribute("aria-expanded") !== "true");
    });
    mPanel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setPanel(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setPanel(false);
    });
    document.addEventListener("click", function (e) {
      if (
        dotBtn.getAttribute("aria-expanded") === "true" &&
        !e.target.closest("#mPanel") &&
        !e.target.closest("#dotBtn") &&
        !e.target.closest("[data-lang-btn]")
      ) {
        setPanel(false);
      }
    });
    if (window.ZohatecLang) {
      window.ZohatecLang.onLangChange(function () {
        var open = dotBtn.getAttribute("aria-expanded") === "true";
        dotBtn.setAttribute("aria-label", window.ZohatecLang.t(open ? "navMenuClose" : "navMenuBtn"));
      });
    }
  }

  /* ================= 3. Service strip '>' — reveal VDO Editing =================
     Desktop & tablet: VDO Editing starts hidden in the menubar. Clicking '>'
     brings it on screen and the '>' itself disappears (per spec).
     Once revealed, VDO Editing STAYS open like the other items: clicking it
     keeps it visible on the VDO Editing page and for the rest of the session. */
  var VDO_OPEN_KEY = "zohatecVdoOpen";
  function openVdoItem(persist) {
    if (!strip) return;
    strip.classList.remove("hide-vdo");
    if (stripNext) { stripNext.style.display = "none"; stripNext.setAttribute("aria-hidden", "true"); }
    if (persist) { try { sessionStorage.setItem(VDO_OPEN_KEY, "1"); } catch (e) { /* private mode */ } }
  }
  function isVdoPage() { return /(^|\/)vdo-editing\.html?$/.test(location.pathname); }
  if (strip && stripNext) {
    var vdoAlreadyOpen = false;
    try { vdoAlreadyOpen = sessionStorage.getItem(VDO_OPEN_KEY) === "1"; } catch (e) { /* private mode */ }
    /* On the VDO Editing page — or after '>' was used anywhere this session —
       the item is already open, exactly like the other service items. */
    if (isVdoPage() || vdoAlreadyOpen) openVdoItem(false);
    stripNext.addEventListener("click", function () {
      if (strip.classList.contains("hide-vdo")) {
        openVdoItem(true);
        return;
      }
      var atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 8;
      if (atEnd) {
        strip.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
      } else {
        strip.scrollBy({ left: strip.clientWidth * 0.9, behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
    /* Clicking the VDO Editing item itself must never hide it again. */
    document.querySelectorAll(".svc-strip .svc-vdo").forEach(function (a) {
      a.addEventListener("click", function () {
        openVdoItem(true);
      });
    });
    /* When the item is open but the strip overflows, make sure the current
       service (highlighted page) is in view right after load. */
    var curSvc = strip.querySelector(".svc-current");
    if (curSvc) {
      window.addEventListener("load", function () {
        try {
          var sRect = strip.getBoundingClientRect();
          var cRect = curSvc.getBoundingClientRect();
          if (cRect.left < sRect.left + 4 || cRect.right > sRect.right - 4) {
            strip.scrollLeft += (cRect.left - sRect.left) - 12;
          }
        } catch (e) { /* ignore */ }
      });
    }
  }

  /* ================= 4. Scroll reveal animation system =================
     Every [data-reveal] element animates in each time it ENTERS the
     viewport — whether the user scrolls down or back up.
     Direction alternates: 1st item -> enters from the RIGHT,
     2nd -> from the LEFT, 3rd -> right again, and so on (per section).
     Elements reset when they leave the viewport, so the animation
     replays on every visit in either scroll direction. */
  function buildReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!items.length) return;

    var groupCounters = new Map();
    items.forEach(function (el) {
      var group = el.closest("[data-reveal-group]") || document.body;
      var idx = groupCounters.get(group) || 0;
      var dir = el.getAttribute("data-reveal-dir");
      if (dir !== "left" && dir !== "right") {
        dir = idx % 2 === 0 ? "right" : "left";
      }
      el.classList.add("reveal-" + dir);
      /* Small stagger for siblings that enter the viewport together */
      el.style.setProperty("--rd", Math.min(idx * 70, 350) + "ms");
      groupCounters.set(group, idx + 1);
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    /* ===== COPIED 1:1 FROM THE ORIGINAL SITE (zohatec-old file.zip) =====
       Exact same observer as the old site: threshold 0.12 + -24px bottom
       margin, observed synchronously — this is the smooth right/left slide
       the site used to have. */
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            /* Reset so it re-animates next time it enters (up or down) */
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    items.forEach(function (el) { io.observe(el); });

    /* Invisible safety net (not part of the animation): if an element sits
       DEEP inside the viewport but never got revealed (a full blog article
       opened directly on a phone — 12% of it is taller than the screen, the
       old b1/b3/b5 stuck bug), show it shortly after load. Normal-height
       items always reach 12% long before this, so they animate exactly as
       on the old site; this only rescues permanently-hidden states. */
    setTimeout(function () {
      items.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight - 80 && r.bottom > 80) el.classList.add("is-visible");
      });
    }, 1500);
  }
  buildReveal();

  /* ================= 4b. Hero slogan fitting — heroLine1 & heroLine2 each stay on ONE line =================
     Both lines are white-space:nowrap; JS measures the real rendered width
     (works for English and Bengali) and shrinks the font just enough so
     every slogan always shows as exactly two clean lines, never wrapped. */
  (function initHeroFit() {
    var copy = document.querySelector(".hero-copy");
    var line1 = document.querySelector(".hero-line1");
    var line2 = document.querySelector(".hero-line2");
    var typed = document.getElementById("typedLine");
    if (!copy || (!line1 && !line2)) return;

    var meas = document.createElement("span");
    meas.className = "fit-measure";
    meas.setAttribute("aria-hidden", "true");
    copy.appendChild(meas);

    function fit(el, text, avail) {
      if (!el || !text) return;
      el.style.fontSize = "";                       /* start from the CSS clamp value */
      var cs = getComputedStyle(el);
      var fs = parseFloat(cs.fontSize);
      meas.style.fontFamily = cs.fontFamily;
      meas.style.fontWeight = cs.fontWeight;
      meas.style.letterSpacing = cs.letterSpacing;
      meas.style.fontSize = fs + "px";
      meas.textContent = text;
      var w = meas.offsetWidth;
      if (w > avail && w > 0) {
        el.style.fontSize = Math.max(13, Math.floor((fs * avail / w) * 100) / 100) + "px";
      }
    }

    function fitAll() {
      var avail = copy.clientWidth;
      if (!avail) return;
      var t1 = window.ZohatecLang ? window.ZohatecLang.t("heroLine1") : (line1 ? line1.textContent : "");
      /* heroZoom peaks at scale(1.07) — keep a 7% safety margin on line 1 */
      if (line1) fit(line1, t1, avail / 1.07);
      if (line2 && typed) {
        var t2 = window.ZohatecLang ? window.ZohatecLang.t("heroLine2") : (typed.getAttribute("data-text") || "");
        var caret = line2.querySelector(".type-caret");
        var reserve = caret ? caret.offsetWidth + 6 : 0;
        fit(line2, t2, avail - reserve);
      }
    }

    var rT = null;
    window.addEventListener("resize", function () {
      clearTimeout(rT); rT = setTimeout(fitAll, 140);
    });
    if (window.ZohatecLang) window.ZohatecLang.onLangChange(function () { setTimeout(fitAll, 60); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
    window.addEventListener("load", fitAll);
    fitAll();
  })();

  /* ================= 5. Hero image slider — 1 placeholder, 4 images, 2s each, infinite ================= */
  var slides = document.querySelectorAll(".hero-slider .slide");
  var caption = document.getElementById("slideCaption");
  var sliderEl = document.querySelector(".hero-slider");
  /* Restart the glaze shine on every slide change so it is always in sync:
     the shine sweeps across, and right after it the caption text appears. */
  function restartGlaze() {
    if (!sliderEl) return;
    sliderEl.classList.remove("glazing");
    void sliderEl.offsetWidth;
    sliderEl.classList.add("glazing");
  }
  if (slides.length > 1) {
    var slideIdx = 0;
    var capKeys = ["svcWebTitle", "svcMktTitle", "svcSeoTitle", "svcVdoTitle"];
    function showSlide(n) {
      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === n);
        s.setAttribute("aria-hidden", i === n ? "false" : "true");
      });
      if (caption) {
        if (window.ZohatecLang) caption.textContent = window.ZohatecLang.t(capKeys[n % capKeys.length]);
        /* replay the clock animation: spin in from the right, stop at the top-center */
        caption.classList.remove("clock-in");
        void caption.offsetWidth;
        caption.classList.add("clock-in");
      }
      restartGlaze();
    }
    if (caption) {
      caption.classList.add("clock-in");   /* first entrance on page load */
    }
    restartGlaze();
    setInterval(function () {
      slideIdx = (slideIdx + 1) % slides.length;
      showSlide(slideIdx);
    }, SITE_CONFIG.slideInterval);
  } else if (caption) {
    caption.classList.add("clock-in");
  }

  /* ================= 6. Hero typing effect (line 2) — loops forever, restarts on language change ================= */
  var typedEl = document.getElementById("typedLine");
  if (typedEl && !reduceMotion) {
    var typeTimer = null;
    function startTyping() {
      if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
      var text = window.ZohatecLang ? window.ZohatecLang.t("heroLine2") : typedEl.getAttribute("data-text") || "";
      var i = 0;
      var deleting = false;
      function tick() {
        if (!deleting) {
          i++;
          typedEl.textContent = text.slice(0, i);
          if (i >= text.length) {
            deleting = true;
            typeTimer = setTimeout(tick, 2400); /* hold the full sentence */
            return;
          }
          typeTimer = setTimeout(tick, 65);
        } else {
          i -= 2;
          if (i <= 0) { i = 0; deleting = false; }
          typedEl.textContent = text.slice(0, i);
          typeTimer = setTimeout(tick, deleting ? 24 : 65);
        }
      }
      tick();
    }
    startTyping();
    if (window.ZohatecLang) window.ZohatecLang.onLangChange(startTyping);
  } else if (typedEl) {
    /* prefers-reduced-motion: show the full sentence without animation */
    if (window.ZohatecLang) {
      typedEl.textContent = window.ZohatecLang.t("heroLine2");
      window.ZohatecLang.onLangChange(function () {
        typedEl.textContent = window.ZohatecLang.t("heroLine2");
      });
    }
  }

  /* ================= 7. FAQ accordion (from the online site) ================= */
  var faqItems = document.querySelectorAll(".faq-list > li");
  faqItems.forEach(function (item) {
    item.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      faqItems.forEach(function (li) {
        li.classList.remove("open");
        var a = li.querySelector(".faq-a");
        if (a) a.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        var a = item.querySelector(".faq-a");
        if (a) a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ================= 8. Toast notifications ================= */
  var toastWrap = document.querySelector(".toast-wrap");
  function toast(msgKey, type) {
    if (!toastWrap) return;
    var msg = window.ZohatecLang.t(msgKey);
    var el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " toast--error" : "");
    var icon = type === "error"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>';
    el.innerHTML = icon + "<span></span>";
    el.querySelector("span").textContent = msg;
    el.setAttribute("role", "status");
    toastWrap.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-leaving");
      setTimeout(function () { el.remove(); }, 350);
    }, 4200);
  }
  window.ZohatecToast = toast;

  /* ================= 9. Contact form (validation, from the online site) =================
     Name & email arrive pre-filled with default values; the default
     disappears as soon as the user clicks into the field or types. */
  var DEFAULT_FIELDS = [
    { id: "name",  key: "formDefaultName" },
    { id: "email", key: "formDefaultEmail" }
  ];
  DEFAULT_FIELDS.forEach(function (f) {
    var el = document.getElementById(f.id);
    if (!el) return;
    if (el.value.trim() !== "") el.classList.add("is-default");
    el.addEventListener("focus", function () {
      if (el.classList.contains("is-default")) {
        el.classList.remove("is-default");
        el.value = "";
      }
    });
    el.addEventListener("input", function () {
      el.classList.remove("is-default");
    });
  });
  function reapplyDefaultStyles() {
    DEFAULT_FIELDS.forEach(function (f) {
      var el = document.getElementById(f.id);
      if (!el) return;
      var def = window.ZohatecLang ? window.ZohatecLang.t(f.key) : "";
      if (def && el.value === def) el.classList.add("is-default");
    });
  }
  if (window.ZohatecLang) window.ZohatecLang.onLangChange(reapplyDefaultStyles);

  if (form) {
    /* JS is running → switch off the browser's native validation bubbles so
       our own bilingual warnings are shown instead. If JavaScript were off,
       the browser itself would enforce type=email + required + pattern and
       stop invalid data right there (the form tag no longer has novalidate). */
    form.noValidate = true;

    /* Strict email format gate. The old regex ^[^\s@]+@[^\s@]+\.[^\s@]+$
       let clearly invalid addresses through to zoha@zohatec.com — e.g.
       a@b (no TLD), a@-b.c, a@b..c, a@.b.c, a@b.c., .user@x.com,
       user.@x.com, a@b.c1, "a @b.c", 300-character strings. This one checks
       the local part, every domain label, the TLD and the length limits. */
    function isEmailValid(v) {
      if (v.length > 254) return false;
      var at = v.lastIndexOf("@");
      if (at <= 0 || at === v.length - 1) return false;
      if (v.indexOf("..") !== -1) return false;
      var local = v.slice(0, at);
      var domain = v.slice(at + 1);
      if (local.length > 64) return false;
      if (local.charAt(0) === "." || local.charAt(local.length - 1) === ".") return false;
      if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)) return false;
      if (domain.charAt(0) === "." || domain.charAt(domain.length - 1) === ".") return false;
      var labels = domain.split(".");
      if (labels.length < 2) return false;
      if (!/^[A-Za-z]{2,}$/.test(labels[labels.length - 1])) return false;
      for (var i = 0; i < labels.length; i++) {
        var L = labels[i];
        if (L.length === 0 || L.length > 63) return false;
        if (!/^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?$/.test(L)) return false;
      }
      return true;
    }

    /* ================= Email validation — 5 layers =================
       1. Strict format check        — instant, on every keystroke
       2. Popular-domain typos       — instant "Did you mean …?" warning
       3. Disposable/temp addresses  — instant block
       4. Mailbox existence check    — when an API key is set in SITE_CONFIG
          (Emailable / AbstractAPI), the FULL address is verified by the
          provider — an address nobody ever created is rejected. No key →
          this layer is skipped (saves the free credit pool).
       5. DNS (MX) check via dns.google — the domain must really be able to
          RECEIVE mail, otherwise the message could never arrive at
          zoha@zohatec.com. Without an API key THIS is the existence check.
          If the DNS service is unreachable we trust the format check
          instead, so a real visitor is never blocked by a network hiccup. */
    var emailInput = document.getElementById("email");
    var emailErrEl = document.getElementById("emailError");
    var emailTimer = 0;
    var emailSeq = 0;   /* token — stale async DNS results are ignored */
    var mxCache = {};   /* domain → true (can receive) | false (cannot) */

    /* Built-in English fallbacks: warnings stay readable even if a new
       main.js is served with an older language.js that misses a key. */
    var EMAIL_MSGS = {
      errEmailInv: "Please enter a valid email address — e.g. name@example.com",
      errEmailDns: "This email domain can't receive mail — please check the address (e.g. name@gmail.com)",
      errEmailDisposable: "Temporary or disposable email addresses are not allowed — please use your real email address",
      errEmailSuggest: "Did you mean {s}?",
      errEmailNotExist: "This email address doesn't exist — please use a working email you can actually check",
      btnSending: "Sending…",
      popFailTitle: "Message Not Sent",
      popFailText: "Sorry — your message could not be sent just now. Please check your internet connection and try again, or email us directly:",
      popFailRetry: "Try Again",
      popBadEmailText: "The email address you entered looks wrong or doesn't exist, so nothing was sent. Please correct your email address and try again.",
      popBadEmailBtn: "Fix & Try Again"
    };
    function tr(key) {
      var v = window.ZohatecLang ? window.ZohatecLang.t(key) : "";
      return (typeof v === "string" && v) ? v : (EMAIL_MSGS[key] || key);
    }

    var POPULAR_DOMAINS = ["gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "yahoo.com.bd", "outlook.com", "hotmail.com", "hotmail.co.uk", "live.com", "msn.com", "aol.com", "icloud.com", "me.com", "protonmail.com", "proton.me", "mail.com", "zoho.com", "gmx.com", "yandex.com", "mail.ru"];
    var DISPOSABLE_DOMAINS = ["mailinator.com", "yopmail.com", "guerrillamail.com", "sharklasers.com", "grr.la", "10minutemail.com", "temp-mail.org", "tempmail.com", "tempmail.net", "throwawaymail.com", "getnada.com", "dispostable.com", "maildrop.cc", "fakeinbox.com", "trashmail.com", "mailnesia.com", "tempinbox.com", "mailcatch.com", "mohmal.com", "emailondeck.com", "spam4.me", "discard.email", "tempr.email", "1secmail.com", "burnermail.io", "instant-mail.de", "mailsac.com", "tempail.com"];

    function levenshtein(a, b) {
      var m = a.length, n = b.length, i, j;
      if (!m) return n;
      if (!n) return m;
      var prev = [], cur = [];
      for (j = 0; j <= n; j++) prev[j] = j;
      for (i = 1; i <= m; i++) {
        cur = [i];
        for (j = 1; j <= n; j++) {
          cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
        }
        prev = cur.slice();
      }
      return prev[n];
    }

    /* Instant layer: disposable list + near-miss popular domains.
       Returns null when the domain passes, otherwise a fault object. */
    function quickDomainFault(v) {
      var at = v.lastIndexOf("@");
      var domain = v.slice(at + 1).toLowerCase();
      if (DISPOSABLE_DOMAINS.indexOf(domain) !== -1) return { key: "errEmailDisposable" };
      var best = null, bestDist = 99;
      for (var i = 0; i < POPULAR_DOMAINS.length; i++) {
        var d = levenshtein(domain, POPULAR_DOMAINS[i]);
        if (d < bestDist) { bestDist = d; best = POPULAR_DOMAINS[i]; }
      }
      if (best && domain !== best && bestDist <= (best.length >= 8 ? 2 : 1)) {
        return { key: "errEmailSuggest", suggest: v.slice(0, at + 1) + best };
      }
      return null;
    }

    function faultMessage(fault) {
      return tr(fault.key).replace("{s}", fault.suggest || "");
    }

    /* DNS layer: MX record, or an A record fallback (RFC 5321 §5.1).
       Resolves true / false; "unknown" when the lookup itself fails. */
    function domainCanReceiveMail(domain) {
      if (domain in mxCache) return Promise.resolve(mxCache[domain]);
      var query = function (type) {
        return fetch("https://dns.google/resolve?name=" + encodeURIComponent(domain) + "&type=" + type)
          .then(function (r) { return r.json(); })
          .then(function (j) { return !!(j && j.Status === 0 && j.Answer && j.Answer.length > 0); });
      };
      return query("MX").then(function (hasMx) {
        if (hasMx) { mxCache[domain] = true; return true; }
        return query("A").then(function (hasA) {
          mxCache[domain] = hasA;
          return hasA;
        });
      }).catch(function () { return "unknown"; });
    }

    /* Layer 4 — mailbox existence (optional API). "valid" / "invalid" /
       "unknown"; any provider or network failure is "unknown" so a real
       visitor is never blocked by an outage. Results are cached per full
       address to protect the free credit pool ("unknown" is not cached →
       it retries on the next submit). */
    function mailboxVerdict(email) {
      var key = (SITE_CONFIG.emailVerifyApiKey || "").trim();
      if (!key) return Promise.resolve("unknown");
      var prov = (SITE_CONFIG.emailVerifyProvider || "emailable").toLowerCase();
      var url;
      if (prov === "abstractapi") {
        url = "https://emailvalidation.abstractapi.com/v1/?api_key=" + encodeURIComponent(key) +
              "&email=" + encodeURIComponent(email);
      } else { /* emailable (default) */
        url = "https://api.emailable.com/v1/verify?api_key=" + encodeURIComponent(key) +
              "&email=" + encodeURIComponent(email);
      }
      return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
        var v = prov === "abstractapi"
          ? (j && j.deliverability ? String(j.deliverability).toLowerCase() : "")
          : (j && j.state ? String(j.state).toLowerCase() : "");
        if (v === "undeliverable") return "invalid";
        if (v === "deliverable") return "valid";
        return "unknown";   /* risky / catch-all / anything unexpected */
      }).catch(function () { return "unknown"; });
    }
    function withVerdictTimeout(promise, ms) {
      return new Promise(function (resolve) {
        var settled = false;
        var timer = setTimeout(function () { if (!settled) { settled = true; resolve("unknown"); } }, ms);
        promise.then(function (v) {
          if (!settled) { settled = true; clearTimeout(timer); resolve(v); }
        }, function () {
          if (!settled) { settled = true; clearTimeout(timer); resolve("unknown"); }
        });
      });
    }
    var mailboxCache = {};   /* email → "valid" | "invalid" */
    function mailboxExists(email) {
      if (mailboxCache[email]) return Promise.resolve(mailboxCache[email]);
      return withVerdictTimeout(mailboxVerdict(email), 9000).then(function (v) {
        if (v === "valid" || v === "invalid") mailboxCache[email] = v;
        return v;
      });
    }
    /* Final deliverability verdict for one full address.
       allowMailbox=false (live typing) never calls the paid API — only the
       free DNS check runs while the visitor types; the mailbox check runs
       on blur and at submit time. */
    function deliverabilityVerdict(email, allowMailbox) {
      if ((SITE_CONFIG.emailVerifyApiKey || "").trim() && allowMailbox !== false) {
        return mailboxExists(email);
      }
      var dom = email.slice(email.lastIndexOf("@") + 1).toLowerCase();
      return withVerdictTimeout(
        domainCanReceiveMail(dom).then(function (r) {
          return r === false ? "invalid" : "valid";
        }),
        4500
      );
    }
    /* Which warning to show when an address is proven non-existent:
       the mailbox-level message when the verification API is active,
       otherwise the domain/DNS message. */
    function existMsgKey() {
      return (SITE_CONFIG.emailVerifyApiKey || "").trim() ? "errEmailNotExist" : "errEmailDns";
    }

    function emailFault(v) {
      if (!isEmailValid(v)) return { key: "errEmailInv" };
      return quickDomainFault(v);
    }

    /* Live warning: while the visitor types, the field turns red the moment
       the address looks wrong, and green only once the domain is proven
       able to receive mail. Sending stays blocked until then. */
    function setEmailState(state, msg) {
      if (!emailInput || !emailErrEl) return;
      emailInput.classList.remove("input-invalid", "input-valid");
      if (state === "bad") {
        emailInput.classList.add("input-invalid");
        emailErrEl.textContent = msg || tr("errEmailInv");
        emailErrEl.style.display = "block";
      } else if (state === "ok") {
        emailInput.classList.add("input-valid");
        emailErrEl.style.display = "none";
        emailErrEl.textContent = "";
      } else {
        emailErrEl.style.display = "none";
        emailErrEl.textContent = "";
      }
    }
    function liveEmailCheck(allowMailbox) {
      if (!emailInput) return;
      var v = emailInput.value.trim();
      emailSeq++;
      var seq = emailSeq;
      if (v === "") { setEmailState(""); return; }
      var fault = emailFault(v);
      if (fault) { setEmailState("bad", faultMessage(fault)); return; }
      setEmailState(""); /* format OK — green only after the existence check */
      deliverabilityVerdict(v, allowMailbox).then(function (verdict) {
        if (seq !== emailSeq) return;              /* newer keystroke won */
        if (!emailInput || emailInput.value.trim() !== v) return;
        if (verdict === "invalid") {
          setEmailState("bad", tr(existMsgKey()));
        } else {
          setEmailState("ok");                     /* "valid" or "unknown" */
        }
      });
    }
    if (emailInput) {
      emailInput.addEventListener("input", function () {
        clearTimeout(emailTimer);
        emailTimer = setTimeout(function () { liveEmailCheck(false); }, 350);
      });
      emailInput.addEventListener("blur", function () { liveEmailCheck(true); });
    }

    function showErr(id, msg) {
      var el = document.getElementById(id);
      if (el) { el.textContent = msg; el.style.display = "block"; }
    }
    function clearErrs() {
      form.querySelectorAll(".error-message").forEach(function (el) { el.style.display = "none"; el.textContent = ""; });
      form.querySelectorAll(".input-invalid, .input-valid").forEach(function (el) { el.classList.remove("input-invalid", "input-valid"); });
      var s = document.getElementById("formSuccess");
      if (s) s.style.display = "none";
    }
    /* ---------- SEND (AJAX) helpers (form scope — shared by the submit
       handler AND the failure popup's Try Again button) ----------
       Success → the browser is redirected to the localized thanks page
       (the same _next as before; language.js keeps it language-correct).
       Failure → NO navigation to any other page: a bilingual popup opens
       over the form, the typed message is preserved and the visitor can
       simply tap Try Again.
       One final deliverability gate before sending: only a PROVEN invalid
       address stops the send. "unknown" (verification API or DNS
       unreachable) never blocks a real visitor — an infrastructure hiccup
       must not cost an inquiry. */
    var sendBtn = form.querySelector(".contact-btn");
    /* Turn the submit button busy / idle. The resting label is captured at
       the moment of going busy, so a mid-flow Eng ↔ বাংলা language switch
       can never restore a stale label. */
    var setSending = function (on) {
      if (!sendBtn) return;
      if (on) {
        setSending.label = sendBtn.textContent;
        sendBtn.disabled = true;
        sendBtn.classList.add("is-busy");
        sendBtn.textContent = tr("btnSending");
      } else {
        sendBtn.disabled = false;
        sendBtn.classList.remove("is-busy");
        if (setSending.label) sendBtn.textContent = setSending.label;
      }
    };

    /* One automatic retry: a dropped response or a momentary network blip
       must not cost an inquiry. If the retry fails too, the visitor sees
       the popup (stays on the page, message preserved). `attempt` lives in
       THIS scope so the popup's Try Again button can really re-send without
       reloading or leaving the page. */
    var attempt = function (retriesLeft) {
      sendViaAjax().then(function () {
        /* SUCCESS → localized thanks page */
        var next = form.querySelector('[name="_next"]');
        window.location.href = (next && next.value) ||
          (window.ZohatecLang && window.ZohatecLang.currentLang() === "bn"
            ? "/bn/thanks.html" : "/thanks.html");
      }).catch(function () {
        if (retriesLeft > 0) { attempt(retriesLeft - 1); return; }
        /* FAILURE → popup, stay on the page */
        setSending(false);
        showSendFailPopup("network");
      });
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrs();
      var valid = true;
      var name = document.getElementById("name").value.trim();
      var email = emailInput ? emailInput.value.trim() : "";
      var message = document.getElementById("message").value.trim();

      if (name === "") { showErr("nameError", window.ZohatecLang.t("errNameReq")); valid = false; }
      if (email === "") {
        showErr("emailError", window.ZohatecLang.t("errEmailReq"));
        if (emailInput) { emailInput.classList.add("input-invalid"); emailInput.focus(); }
        valid = false;
      } else {
        /* Invalid address (wrong format, typo, disposable or a domain that
           cannot receive mail) → warning + hard stop: form.submit() further
           down is never reached, so nothing is POSTed to formsubmit.co and
           no mail can arrive at zoha@zohatec.com. */
        var fault = emailFault(email);
        if (fault) {
          showErr("emailError", faultMessage(fault));
          if (emailInput) { emailInput.classList.add("input-invalid"); emailInput.focus(); }
          valid = false;
          /* Wrong address = the message will NOT be sent → the user sees the
             "Message Not Sent" popup, not just the small field warning. */
          showSendFailPopup("email");
        }
      }
      if (message === "") { showErr("messageError", window.ZohatecLang.t("errMsgReq")); valid = false; }

      if (!valid) return;

      /* ---------- SEND (AJAX) ----------
         Success → the browser is redirected to the localized thanks page
         (the same _next as before; language.js keeps it language-correct).
         Failure → NO navigation to any other page: a bilingual popup opens
         over the form, the typed message is preserved and the visitor can
         simply tap Try Again.
         One final deliverability gate before sending: only a PROVEN
         invalid address stops the send. "unknown" (verification API or DNS
         unreachable) never blocks a real visitor — an infrastructure
         hiccup must not cost an inquiry. */
      setSending(true);
      deliverabilityVerdict(email, true).then(function (verdict) {
        if (verdict === "invalid") {
          /* Address proven non-existent / unable to receive mail → nothing
             is sent to zoha@zohatec.com and the "Message Not Sent" popup
             opens over the form (plus the precise warning under the field). */
          setSending(false);
          showErr("emailError", tr(existMsgKey()));
          if (emailInput) { emailInput.classList.add("input-invalid"); emailInput.focus(); }
          showSendFailPopup("email");
          return;
        }
        attempt(1);
      });
    });

    /* AJAX POST to FormSubmit (https://formsubmit.co/ajax/zoha@zohatec.com).
       {success:"true"} = the inquiry is accepted for delivery to the ZOHATEC
       mailbox and the visitor's localized thank-you email (_autoresponse)
       is on its way. Resolves ONLY on success; rejects on everything else
       (network down, service unavailable, non-JSON, success:"false"). */
    function sendViaAjax() {
      /* The hidden FormSubmit fields always follow the ACTIVE language:
         language.js keeps them in sync on every Eng ↔ বাংলা switch, and
         we re-read them from the dictionary here at submit time in case
         the visitor switched language after page load. */
      if (window.ZohatecLang) {
        var setFs = function (name, key) {
          var el = form.querySelector('[name="' + name + '"]');
          if (el) el.setAttribute("value", window.ZohatecLang.t(key));
        };
        setFs("_subject", "fsSubject");
        setFs("_autoresponse", "fsAuto");
        setFs("_next", "fsNext");
      }
      var action = form.getAttribute("action") || "https://formsubmit.co/zoha@zohatec.com";
      var ajaxUrl = action.replace("formsubmit.co/", "formsubmit.co/ajax/");
      /* IMPORTANT: send multipart FormData WITHOUT setting Content-Type.
         A JSON body would trigger a CORS preflight (OPTIONS) and FormSubmit's
         Cloudflare answers preflights with 403 — the send would always fail.
         multipart/form-data is a CORS-safelisted content type, so the request
         goes out directly (exactly like the native form POST did). */
      var body = new FormData(form);
      return fetch(ajaxUrl, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: body
      }).then(function (resp) {
        return resp.json().catch(function () { return {}; }).then(function (data) {
          if (!resp.ok || String(data && data.success) !== "true") {
            throw new Error((data && data.message) || "send-failed");
          }
        });
      });
    }

    /* Send-failure popup — bilingual, built on the fly (no HTML change
       needed on any page). Two variants:
       • "email"   — the address was rejected (wrong / never created / its
                     domain cannot receive mail). Nothing was sent. The
                     visitor is asked to correct the address; Try Again
                     closes the popup and focuses the email field.
       • "network" — the verification passed but the send itself failed
                     (connection, FormSubmit outage). The visitor can tap
                     Try Again to re-send immediately, or use the direct
                     email fallback. Both keep the visitor ON the page and
                     preserve the typed message. */
    function showSendFailPopup(variant) {
      var existing = document.querySelector(".mail-popup-overlay");
      if (existing) {
        /* A popup that is mid-fade-out (is-closing) is already leaving the
           screen — yank it out right away so a NEW failure can show its
           popup instantly. This happens when the popup's Try Again re-send
           fails within the 200 ms close animation: without this, the new
           popup would be silently swallowed and the visitor would think
           everything is fine while nothing was sent. A fully open popup
           still wins — never stack two popups. */
        if (existing.classList.contains("is-closing")) existing.remove();
        else return;
      }
      var isEmail = variant === "email";
      var ov = document.createElement("div");
      ov.className = "mail-popup-overlay";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-labelledby", "mailPopTitle");
      var card = document.createElement("div");
      card.className = "mail-popup";
      card.innerHTML =
        '<button type="button" class="mail-popup-x" aria-label="Close">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
        '</button>' +
        '<div class="mail-popup-icon">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>' +
        '</div>' +
        '<h3 id="mailPopTitle" class="mail-popup-title"></h3>' +
        '<p class="mail-popup-text"></p>' +
        (isEmail ? '' : '<a class="mail-popup-mail" href="mailto:zoha@zohatec.com">zoha@zohatec.com</a>') +
        '<button type="button" class="contact-btn mail-popup-retry"></button>';
      ov.appendChild(card);
      card.querySelector(".mail-popup-title").textContent = tr("popFailTitle");
      card.querySelector(".mail-popup-text").textContent = tr(isEmail ? "popBadEmailText" : "popFailText");
      card.querySelector(".mail-popup-retry").textContent = tr(isEmail ? "popBadEmailBtn" : "popFailRetry");
      document.body.appendChild(ov);
      var onKey = function (ev) { if (ev.key === "Escape") close(); };
      var close = function () {
        document.removeEventListener("keydown", onKey);
        ov.classList.add("is-closing");
        setTimeout(function () { ov.remove(); }, 200);
      };
      ov.querySelector(".mail-popup-x").addEventListener("click", close);
      ov.querySelector(".mail-popup-retry").addEventListener("click", function () {
        close();
        if (isEmail) {
          /* Put the cursor straight into the wrong address so the visitor
             can fix it without hunting for the field. */
          if (emailInput) {
            emailInput.focus();
            emailInput.select && emailInput.select();
          }
        } else {
          /* Real re-send: the popup's Try Again repeats the AJAX send. */
          setSending(true);
          attempt(1);
        }
      });
      ov.addEventListener("click", function (ev) { if (ev.target === ov) close(); });
      document.addEventListener("keydown", onKey);
      var retry = card.querySelector(".mail-popup-retry");
      if (retry) setTimeout(function () { retry.focus(); }, 80);
    }
  }

  /* ================= 10. WhatsApp + social links ================= */
  var waUrl = "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" +
    encodeURIComponent("Hello ZOHATEC! I would like a free consultation about growing my business online.");
  document.querySelectorAll("[data-wa-link]").forEach(function (a) {
    a.setAttribute("href", waUrl);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var key = a.getAttribute("data-social");
    if (SITE_CONFIG.social[key]) {
      a.setAttribute("href", SITE_CONFIG.social[key]);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  });

  /* ================= 11. Our Work grid — 6 projects per page, auto pagination =================
     The grid shows every .work-item that exists in the HTML; the pager below it
     is built from the real count, so whenever new project cards are added later
     (copy-paste a card) the extra pages appear automatically — 6 items per page. */
  (function initWorkPagination() {
    var grid = document.getElementById("workGrid");
    var pager = document.getElementById("workPagination");
    if (!grid || !pager) return;
    var PER_PAGE = 6;
    var items = Array.prototype.slice.call(grid.querySelectorAll(".work-item"));
    if (!items.length) return;
    var pages = Math.ceil(items.length / PER_PAGE);
    var current = 1;
    var section = grid.closest("section");

    function t(key) {
      return window.ZohatecLang ? window.ZohatecLang.t(key) : "";
    }

    function buildPager() {
      pager.innerHTML = "";
      if (pages <= 1) { pager.style.display = "none"; return; }
      pager.style.display = "";

      var mk = function (html, label, cls) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "work-page-btn" + (cls ? " " + cls : "");
        b.innerHTML = html;
        if (label) b.setAttribute("aria-label", label);
        return b;
      };
      var prev = mk('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>', t("workPrev"), "nav-btn");
      prev.addEventListener("click", function () { showPage(current - 1); });
      pager.appendChild(prev);

      for (var n = 1; n <= pages; n++) {
        (function (n) {
          var b = mk(String(n), t("workPage") + " " + n, "");
          b.addEventListener("click", function () { showPage(n); });
          pager.appendChild(b);
        })(n);
      }

      var next = mk('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>', t("workNext"), "nav-btn");
      next.addEventListener("click", function () { showPage(current + 1); });
      pager.appendChild(next);
    }

    function showPage(n) {
      current = Math.min(Math.max(1, n), pages);
      items.forEach(function (item, i) {
        var on = i >= (current - 1) * PER_PAGE && i < current * PER_PAGE;
        item.style.display = on ? "" : "none";
      });
      var btns = pager.querySelectorAll(".work-page-btn");
      btns.forEach(function (b, idx) {
        if (b.classList.contains("nav-btn")) {
          /* prev is btns[0], next is the last button */
          var isPrev = idx === 0;
          b.disabled = isPrev ? current === 1 : current === pages;
        } else {
          b.classList.toggle("active", idx === current);
        }
      });
      /* Keep the section head in view when switching pages */
      if (section) {
        var top = section.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.45) {
          section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        }
      }
    }

    buildPager();
    showPage(1);
    if (window.ZohatecLang) {
      window.ZohatecLang.onLangChange(function () { buildPager(); showPage(current); });
    }
  })();

  /* ================= 12. Blog articles — Read More accordion =================
     Each article shows its banner image, meta and headline; the detailed body
     (sections, list, takeaway and CTA) expands in place on the SAME page when
     "Read More" is tapped — no separate post pages, no reload. */
  document.querySelectorAll(".post-article").forEach(function (art) {
    var btn = art.querySelector(".post-more-btn");
    var more = art.querySelector(".post-more");
    if (!btn || !more) return;
    btn.addEventListener("click", function () {
      var open = art.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      more.style.maxHeight = open ? more.scrollHeight + "px" : "";
      /* Recalculate right after the reveal transition ends, so late-loading
         images or font swaps never clip the expanded text. */
      if (open) setTimeout(function () { more.style.maxHeight = more.scrollHeight + "px"; }, 470);
    });
    /* When the language switches, text lengths change — re-fit open articles. */
    if (window.ZohatecLang) {
      window.ZohatecLang.onLangChange(function () {
        if (art.classList.contains("is-open")) {
          setTimeout(function () { more.style.maxHeight = more.scrollHeight + "px"; }, 60);
        }
      });
    }
  });
})();
