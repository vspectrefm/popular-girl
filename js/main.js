/* Companion site behaviour. Content comes from js/config.js. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- helpers ---------- */
  function $(id) { return doc.getElementById(id); }
  function el(tag, attrs, children) {
    var n = doc.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function initials(name) { return (name || "?").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2); }
  function validUrl(u) { return typeof u === "string" && /^https?:\/\/\S+$/i.test(u.trim()); }

  // Fills a <figure class="art"> with an <img>. If the file is missing, the
  // figure turns into a labelled placeholder so the layout still works.
  function fillArt(fig, img, opts) {
    opts = opts || {};
    fig.innerHTML = "";
    fig.classList.add("is-missing"); // placeholder until the image actually loads
    fig.setAttribute("data-initial", opts.initial || "会");
    fig.setAttribute("data-label", opts.label || ("Art slot: " + img.src));
    if (opts.accent) fig.style.setProperty("--ph", opts.accent);
    var i = el("img", {
      src: img.src, alt: img.alt || "", width: img.width, height: img.height,
      loading: opts.eager ? "eager" : "lazy", decoding: "async"
    });
    if (opts.eager) i.setAttribute("fetchpriority", "high");
    i.addEventListener("error", function () { fig.classList.add("is-missing"); fig.setAttribute("role", "img"); fig.setAttribute("aria-label", img.alt || "Artwork coming soon"); });
    i.addEventListener("load", function () { fig.classList.remove("is-missing"); fig.removeAttribute("role"); fig.removeAttribute("aria-label"); });
    fig.appendChild(i);
    if (opts.caption) fig.appendChild(el("figcaption", { text: opts.caption }));
    return i;
  }

  // Play button, or a neutral status while OOC_STORY_URL is empty.
  function playCta(label) {
    if (validUrl(C.OOC_STORY_URL)) {
      return el("a", { class: "btn", href: C.OOC_STORY_URL.trim(), rel: "noopener" }, [
        el("span", { class: "btn__seal", "aria-hidden": "true", text: "▶" }),
        el("span", { text: label || (C.hero && C.hero.ctaLabel) || "Play on OOC.ai" })
      ]);
    }
    return el("p", { class: "status-pending" }, [
      el("span", { class: "status-pending__dot", "aria-hidden": "true" }),
      el("span", { text: (C.hero && C.hero.ctaPending) || "Coming soon to OOC.ai" })
    ]);
  }

  /* ---------- hero ---------- */
  function renderHero() {
    var h = C.hero || {};
    $("heroKicker").textContent = h.kicker || "";
    var t = $("heroTitle");
    var lines = h.titleLines || [];
    var plain = lines.map(function (l) { return l.join(" "); }).join(" ").replace(/[♀♂]/g, "");
    t.appendChild(el("span", { class: "sr-only", text: plain }));
    lines.forEach(function (chunks, li) {
      var line = el("span", { class: "line line--" + (li + 1), "aria-hidden": "true" });
      chunks.forEach(function (c, ci) {
        var m = c.match(/^(.*?)([♀♂])?$/);
        var isPunch = li === lines.length - 1 && ci === chunks.length - 1;
        var chunk = el("span", { class: "chunk" + (isPunch ? " chunk--punch" : "") }, [doc.createTextNode(m[1])]);
        if (m[2]) chunk.appendChild(el("span", { class: "sym", text: m[2] }));
        line.appendChild(chunk);
        if (ci < chunks.length - 1) line.appendChild(doc.createTextNode(" "));
      });
      t.appendChild(line);
    });
    $("heroSubhead").textContent = h.subhead || "";
    $("heroDesc").textContent = h.description || "";
    $("heroActions").appendChild(playCta());
    if (h.poster) fillArt($("heroPoster"), h.poster, { eager: true, initial: "会", accent: "#701B30", label: "Poster — drop poster.webp into assets/img/hero/" });
  }

  /* ---------- premise ---------- */
  function renderPremise() {
    var p = C.pitch || {};
    $("premiseTitle").textContent = p.heading || "";
    var ol = $("beats");
    (p.beats || []).forEach(function (b) {
      ol.appendChild(el("li", { class: "beat reveal" }, [
        el("span", { class: "beat__stamp", text: b.stamp || "" }),
        el("h3", { text: b.title }),
        el("p", { text: b.text })
      ]));
    });
    if (p.image) fillArt($("premiseArt"), p.image, { caption: p.image.caption, initial: "議", accent: "#4F7776", label: "Pitch art — " + p.image.src.split("/").pop() });
  }

  /* ---------- cast ---------- */
  function renderLeads() {
    var wrap = $("leads");
    (C.leads || []).forEach(function (L) {
      var card = el("article", { class: "lead reveal", id: "cast-" + L.id, "aria-labelledby": "name-" + L.id });
      card.style.setProperty("--acc", L.accent || "#701B30");

      var fig = el("figure", { class: "art art--portrait" });
      fillArt(fig, L.portrait, { initial: initials(L.name), accent: L.accent, label: L.name + " — " + L.portrait.src.split("/").pop() });
      var media = el("div", { class: "lead__media" }, [fig]);
      if (L.nameJa) media.appendChild(el("span", { class: "lead__ja", "aria-hidden": "true", text: L.nameJa }));

      var body = el("div", { class: "lead__body" }, [
        el("p", { class: "lead__role", text: L.role }),
        el("h3", { class: "lead__name", id: "name-" + L.id, text: L.name }),
        el("p", { class: "lead__blurb", text: L.blurb }),
        L.file ? el("p", { class: "lead__file", text: L.file }) : null
      ]);

      if (L.expressions && L.expressions.length) body.appendChild(expressionStrip(L));
      card.appendChild(media); card.appendChild(body);
      wrap.appendChild(card);
    });
  }

  function expressionStrip(L) {
    var frame = el("figure", { class: "art art--landscape expr__frame" });
    var first = L.expressions[0];
    var alt = function (e) { return L.name + ", " + e.label.toLowerCase() + " expression."; };
    var img = fillArt(frame, { src: first.src, alt: alt(first), width: 1600, height: 900 },
      { initial: initials(L.name), accent: L.accent, label: "Expression: " + first.label });
    var tabs = el("div", { class: "expr__tabs", role: "group", "aria-label": L.name + " expressions" });
    L.expressions.forEach(function (e, i) {
      var b = el("button", { type: "button", "aria-pressed": i === 0 ? "true" : "false", text: e.label });
      b.addEventListener("click", function () {
        tabs.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        frame.setAttribute("data-label", "Expression: " + e.label);
        frame.classList.add("is-swapping");
        setTimeout(function () {
          frame.classList.add("is-missing");
          img.alt = alt(e); img.src = e.src;
          frame.classList.remove("is-swapping");
        }, reduceMotion ? 0 : 160);
      });
      tabs.appendChild(b);
    });
    return el("div", { class: "expr" }, [el("p", { class: "expr__label", text: "Expressions" }), frame, tabs]);
  }

  function renderSupport() {
    var wrap = $("support");
    (C.support || []).forEach(function (S) {
      var card = el("article", { class: "scard reveal", "aria-labelledby": "name-" + S.id });
      card.style.setProperty("--acc", S.accent || "#251B2A");
      var fig = el("figure", { class: "art art--landscape" });
      fillArt(fig, S.image, { initial: initials(S.name), accent: S.accent, label: S.name + " — " + S.image.src.split("/").pop() });
      var name = el("h4", { class: "scard__name", id: "name-" + S.id, text: S.name });
      if (S.nameJa) name.appendChild(el("small", { "aria-hidden": "true", text: S.nameJa }));
      card.appendChild(el("span", { class: "scard__pin", "aria-hidden": "true" }));
      card.appendChild(fig);
      card.appendChild(el("div", { class: "scard__body" }, [
        el("p", { class: "scard__role", text: S.role }), name, el("p", { class: "scard__blurb", text: S.blurb })
      ]));
      wrap.appendChild(card);
    });
  }

  /* ---------- scenes + lightbox ---------- */
  var scenes = C.scenes || [];
  var lb = $("lightbox"), lbIndex = 0, lbReturn = null;
  function renderScenes() {
    var ul = $("sceneGrid");
    scenes.forEach(function (s, i) {
      var fig = el("figure", { class: "art art--landscape" });
      fillArt(fig, s, { initial: "記", accent: i % 2 ? "#4F7776" : "#701B30", label: s.title + " — " + s.src.split("/").pop() });
      var btn = el("button", { type: "button", "aria-label": "View larger: " + s.title + ". " + s.caption }, [
        fig,
        el("span", { class: "scene__cap", "aria-hidden": "true" }, [
          el("span", { class: "scene__title", text: s.title }),
          el("span", { class: "scene__caption", text: s.caption })
        ])
      ]);
      btn.addEventListener("click", function () { openLightbox(i, btn); });
      ul.appendChild(el("li", { class: "scene reveal" }, [btn]));
    });
  }
  function showScene(i) {
    lbIndex = (i + scenes.length) % scenes.length;
    var s = scenes[lbIndex];
    fillArt($("lightboxArt"), s, { eager: true, initial: "記", label: s.title + " — " + s.src.split("/").pop() });
    $("lightboxTitle").textContent = s.title;
    $("lightboxCaption").textContent = s.caption;
  }
  function openLightbox(i, from) {
    lbReturn = from || doc.activeElement;
    showScene(i);
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    $("lightboxClose").focus();
  }
  function closeLightbox() { if (lb.open) lb.close(); }
  if (lb) {
    lb.addEventListener("close", function () { if (lbReturn && lbReturn.focus) lbReturn.focus(); });
    $("lightboxClose").addEventListener("click", closeLightbox);
    $("lightboxPrev").addEventListener("click", function () { showScene(lbIndex - 1); });
    $("lightboxNext").addEventListener("click", function () { showScene(lbIndex + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); }); // backdrop
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") showScene(lbIndex - 1);
      if (e.key === "ArrowRight") showScene(lbIndex + 1);
    });
  }

  /* ---------- request desk ---------- */
  var STAMP_COLORS = { APPROVED: "#2F6B4F", DENIED: "#9B1B1B", REJECTED: "#9B1B1B", RETURNED: "#9B1B1B",
    PENDING: "#4F7776", AUDIT: "#2E3A5C", FLAGGED: "#701B30", NOTED: "#5E4E58", SIGHED: "#6E7F67" };
  function renderDesk() {
    var d = C.requestDesk; if (!d) { $("desk").hidden = true; return; }
    $("deskTitle").textContent = d.heading;
    $("deskIntro").textContent = d.intro;
    var opts = $("deskOptions"), keys = Object.keys(d.requests);
    keys.forEach(function (k, i) {
      var input = el("input", { type: "radio", name: "req", value: k });
      if (i === 0) input.checked = true;
      opts.appendChild(el("label", { class: "deskopt" }, [input, el("span", { text: k })]));
    });
    var last = {};
    $("deskForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var k = (new FormData(e.target)).get("req");
      var pool = d.requests[k]; if (!pool) return;
      var idx; do { idx = Math.floor(Math.random() * pool.length); } while (pool.length > 1 && idx === last[k]);
      last[k] = idx;
      var r = pool[idx];
      var stamp = el("span", { class: "verdict__stamp", "aria-hidden": "true", text: r.stamp });
      stamp.style.setProperty("--sc", STAMP_COLORS[r.stamp] || "#701B30");
      var out = $("deskResult");
      out.innerHTML = "";
      out.appendChild(el("div", { class: "verdict" }, [
        el("p", { class: "verdict__text", text: r.stamp + ": " + r.text }),
        el("p", { class: "verdict__by", text: r.by }),
        stamp
      ]));
      var form = doc.querySelector(".deskform");
      if (!reduceMotion) { form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake"); }
    });
  }

  /* ---------- ticker ---------- */
  function renderTicker() {
    var track = $("tickerTrack"), items = C.rumors || [];
    if (!items.length) { doc.querySelector(".ticker").hidden = true; return; }
    items.forEach(function (r) { track.appendChild(el("li", { text: r })); });
    // duplicate for a seamless loop; duplicates hidden from AT
    items.forEach(function (r) { track.appendChild(el("li", { text: r, "aria-hidden": "true" })); });
    var btn = $("tickerPause"), bar = doc.querySelector(".ticker");
    btn.addEventListener("click", function () {
      var paused = bar.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", paused ? "true" : "false");
      btn.textContent = paused ? "Play" : "Pause";
    });
  }

  /* ---------- footer & play ---------- */
  function renderFooter() {
    $("playActions").appendChild(playCta());
    if (C.CREATOR_NAME) { var c = $("footerCredit"); c.textContent = C.CREATOR_NAME; c.hidden = false; }
    var ul = $("footerLinks");
    var links = (C.CREATOR_LINKS || []).slice();
    if (validUrl(C.OOC_STORY_URL)) links.unshift({ label: "Play on OOC.ai", url: C.OOC_STORY_URL });
    if (validUrl(C.SITE_URL)) links.push({ label: "Companion site", url: C.SITE_URL });
    links.forEach(function (l) { if (validUrl(l.url)) ul.appendChild(el("li", {}, [el("a", { href: l.url.trim(), rel: "noopener", text: l.label })])); });
  }

  /* ---------- nav ---------- */
  function initNav() {
    var t = $("navToggle"), nav = $("siteNav");
    function set(open) { t.setAttribute("aria-expanded", open ? "true" : "false"); nav.classList.toggle("is-open", open); }
    t.addEventListener("click", function () { set(t.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { set(false); t.focus(); } });
    // Close when focus leaves the menu (no focus trap)
    nav.addEventListener("focusout", function (e) { if (!nav.contains(e.relatedTarget) && e.relatedTarget !== t) set(false); });
  }

  /* ---------- eye candy ---------- */
  function coldOpen() {
    var co = $("coldopen"); if (!co || reduceMotion) return;
    var seen = false;
    try { seen = sessionStorage.getItem("pg-coldopen") === "1"; sessionStorage.setItem("pg-coldopen", "1"); } catch (e) {}
    if (seen || location.hash) return;
    co.hidden = false;
    var done = function () { co.hidden = true; };
    setTimeout(done, 2900);
    ["keydown", "pointerdown", "wheel", "touchstart"].forEach(function (ev) { window.addEventListener(ev, done, { once: true, passive: true }); });
  }

  function paperfall() {
    var host = $("paperfall"); if (!host || reduceMotion) return;
    var colors = ["#FFF7EA", "#F6D365", "#F4B6B6", "#BFD8D2", "#E2C38C", "#FFF7EA"];
    var n = window.innerWidth < 600 ? 9 : 16;
    for (var i = 0; i < n; i++) {
      var ruled = Math.random() < .35;
      var s = el("span", { class: "scrap " + (ruled ? "scrap--ruled" : "scrap--note") });
      var w = 18 + Math.random() * 26;
      s.style.cssText = "left:" + (Math.random() * 100) + "%;--w:" + w + "px;--h:" + (w * (ruled ? 1.3 : .9)) + "px;--c:" + colors[i % colors.length] +
        ";--d:" + (12 + Math.random() * 14) + "s;--delay:" + (-Math.random() * 20) + "s;--sway:" + (Math.random() * 120 - 60) + "px;--spin:" + (Math.random() * 540 - 270) + "deg";
      host.appendChild(s);
    }
  }

  function posterTilt() {
    var t = $("posterTilt"); if (!t || reduceMotion || !finePointer) return;
    var sheen = t.querySelector(".tilt__sheen"), raf = 0;
    t.addEventListener("pointermove", function (e) {
      var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        t.classList.add("is-tilting");
        t.style.transform = "perspective(900px) rotateY(" + ((x - .5) * 10) + "deg) rotateX(" + ((.5 - y) * 10) + "deg)";
        sheen.style.setProperty("--sx", x * 100 + "%"); sheen.style.setProperty("--sy", y * 100 + "%");
      });
    });
    t.addEventListener("pointerleave", function () { t.classList.remove("is-tilting"); t.style.transform = ""; });
  }

  function reveals() {
    var items = doc.querySelectorAll(".reveal, .intertitle");
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    items.forEach(function (n, i) { n.style.transitionDelay = n.classList.contains("reveal") ? ((i % 3) * 70) + "ms" : ""; io.observe(n); });
  }

  function progress() {
    var bar = $("progressBar"), ticking = false;
    function upd() {
      var h = root.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%"; ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* ---------- go ---------- */
  coldOpen();
  renderHero(); renderTicker(); renderPremise(); renderLeads(); renderSupport(); renderScenes(); renderDesk(); renderFooter();
  initNav(); paperfall(); posterTilt(); reveals(); progress();
})();
