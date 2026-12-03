(() => {
  "use strict";

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = window.IMAGES || {};

  /* ============================================================
     DATA — edit the text below to change the site's content
     ============================================================ */

  // Citation numbers map to this list. Replace with your own references as needed.
  const SOURCES = [
    { n: 1, title: "Electronic Arts — Wikipedia", url: "https://en.wikipedia.org/wiki/Electronic_Arts" },
    { n: 2, title: "EA Sports — Wikipedia", url: "https://en.wikipedia.org/wiki/EA_Sports" },
    { n: 3, title: "EA Sports — Wikipedia (franchises and licences)", url: "https://en.wikipedia.org/wiki/EA_Sports" },
    { n: 4, title: "EA Sports FC — Wikipedia", url: "https://en.wikipedia.org/wiki/EA_Sports_FC" },
  ];

  const HERO_WORDS = ["GAME.", "MADDEN.", "FC.", "NHL.", "F1.", "UFC."];
  const TICKER = ["MADDEN NFL", "EA SPORTS FC", "NHL", "F1", "COLLEGE FOOTBALL", "UFC", "PGA TOUR", "FIFA"];

  const FACTS = [
    { year: 1982, text: "Electronic Arts founded by Trip Hawkins", cite: 1 },
    { year: 1991, text: "EA SPORTS label introduced", cite: 2 },
    { year: 1993, text: "“It's in the game” slogan debuts", cite: 2 },
    { year: 2023, text: "FIFA series becomes EA SPORTS FC", cite: 4 },
  ];

  const MILESTONES = [
    { year: "1982", title: "Electronic Arts is founded", text: "Trip Hawkins founds the company that would become one of the largest game publishers in the world.", cite: 1 },
    { year: "1991", title: "The EA SPORTS label arrives", text: "EA groups its sports titles under a single brand, built around official licences and realism.", cite: 2 },
    { year: "1993", title: "“It's in the game” debuts", text: "The slogan becomes the voice of the brand and stays associated with EA SPORTS for decades.", cite: 2 },
    { year: "2023", title: "FIFA becomes EA SPORTS FC", text: "The long-running soccer series is renamed EA SPORTS FC, opening a new chapter for the franchise.", cite: 4 },
  ];

  const FRANCHISES = [
    { name: "Madden NFL", sport: "Football", emoji: "🏈", hue: 140, blurb: "EA's flagship American football series, built on official NFL licensing of teams, players and stadiums." },
    { name: "College Football", sport: "Football", emoji: "🏈", hue: 28, blurb: "American college football simulation, recreating the sport at the collegiate level." },
    { name: "EA SPORTS FC", sport: "Soccer", emoji: "⚽", hue: 215, blurb: "The soccer series formerly known as FIFA, renamed EA SPORTS FC in 2023." },
    { name: "NHL", sport: "Hockey", emoji: "🏒", hue: 195, blurb: "Ice hockey simulation covering the professional game." },
    { name: "EA SPORTS F1", sport: "Motorsport", emoji: "🏎️", hue: 355, blurb: "Formula 1 racing simulation with real teams, drivers and circuits." },
    { name: "PGA TOUR", sport: "Golf", emoji: "⛳", hue: 95, blurb: "Golf simulation featuring professional tour play." },
    { name: "UFC", sport: "Combat", emoji: "🥊", hue: 8, blurb: "Mixed martial arts simulation based on the UFC." },
  ];
  const F = name => FRANCHISES.find(f => f.name === name);

  // Moving gallery. "img" items use photos from images.js (key must exist there).
  // To add a photo: add a key to images.js, then add an "img" item here with its width/height ratio.
  const GALLERY = [
    { t: "img", key: "ufc", ratio: 1, title: "EA SPORTS UFC 6", tag: "COMBAT", text: "Ultimate Edition artwork for EA SPORTS UFC 6.", alt: "EA SPORTS UFC 6 Ultimate Edition artwork showing two fighters in mid-air" },
    { t: "tile", f: "Madden NFL" },
    { t: "img", key: "campus", ratio: 334 / 598, title: "College Football fan event", tag: "FOOTBALL", text: "Fans playing EA SPORTS College Football at an outdoor event.", alt: "Two people playing EA SPORTS College Football under a branded tent" },
    { t: "tile", f: "EA SPORTS FC" },
    { t: "img", key: "fc", ratio: 588 / 330, title: "EA SPORTS FC gameplay", tag: "SOCCER", text: "Players challenge for the ball in an EA SPORTS FC match.", alt: "Players competing for the ball in an EA SPORTS FC match" },
    { t: "tile", f: "NHL" },
    { t: "tile", f: "EA SPORTS F1" },
    { t: "tile", f: "PGA TOUR" },
    { t: "tile", f: "UFC" },
    { t: "tile", f: "College Football" },
  ];

  const QUESTIONS = [
    { q: "Who founded Electronic Arts?", options: ["Trip Hawkins", "John Madden", "Bill Gates", "Shigeru Miyamoto"], answer: 0, explain: "Trip Hawkins founded Electronic Arts in 1982." },
    { q: "When was the EA SPORTS label introduced?", options: ["1982", "1991", "2005", "2023"], answer: 1, explain: "EA SPORTS was introduced as a label in 1991." },
    { q: "Which slogan is tied to EA SPORTS?", options: ["Just do it", "It's in the game", "Play beyond", "Feel the game"], answer: 1, explain: "“It's in the game” debuted in 1993." },
    { q: "What did the FIFA series become in 2023?", options: ["EA SPORTS FIFA+", "Madden FC", "EA SPORTS FC", "Ultimate Soccer"], answer: 2, explain: "The FIFA series was renamed EA SPORTS FC in 2023." },
  ];

  /* ============================================================
     HELPERS
     ============================================================ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    kids.flat().forEach(k => n.append(k));
    return n;
  };
  const cite = n => {
    const sup = el("sup", { className: "cite" });
    sup.append(el("a", { href: `#src-${n}`, textContent: `[${n}]`, title: SOURCES.find(s => s.n === n)?.title || "" }));
    return sup;
  };
  $$("[data-cite]").forEach(s => s.replaceWith(cite(+s.dataset.cite)));

  // Real photos: <img data-img="key"> and <div data-bg="key">
  $$("[data-img]").forEach(i => { if (IMG[i.dataset.img]) i.src = IMG[i.dataset.img]; });
  $$("[data-bg]").forEach(d => { if (IMG[d.dataset.bg]) d.style.backgroundImage = `url("${IMG[d.dataset.bg]}")`; });

  /* ============================================================
     SCROLL: progress bar + hero parallax
     ============================================================ */
  const bar = $("#progress i"), hero = $("#hero");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (!reduce && y < hero.offsetHeight) hero.style.setProperty("--sy", `${y * 0.22}px`);
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ============================================================
     HERO: mouse parallax + rotating word
     ============================================================ */
  if (!reduce) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 2);
      hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    hero.addEventListener("pointerleave", () => { hero.style.setProperty("--px", 0); hero.style.setProperty("--py", 0); });

    const w = $("#word"); let wi = 0;
    setInterval(() => {
      wi = (wi + 1) % HERO_WORDS.length;
      w.textContent = HERO_WORDS[wi];
      w.classList.remove("rise"); void w.offsetWidth; w.classList.add("rise");
    }, 2300);
  }

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  const revIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); revIO.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$(".reveal").forEach(n => revIO.observe(n));

  /* ============================================================
     TICKER
     ============================================================ */
  $("#ticker").append(...[...TICKER, ...TICKER].map(t => el("span", { textContent: t + " ✦" })));

  /* ============================================================
     KEY DATES (bento + count-up)
     ============================================================ */
  const bento = $("#bento"), counters = [];
  FACTS.forEach((f, i) => {
    const num = el("div", { className: "n", textContent: reduce ? f.year : f.year - 60 });
    num.dataset.to = f.year;
    const card = el("div", { className: "bcard reveal" }, num, el("p", {}, f.text, cite(f.cite)));
    card.style.transitionDelay = i * 90 + "ms";
    card.setAttribute("data-spot", "");
    bento.append(card);
    revIO.observe(card);
    counters.push(num);
  });
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const to = +e.target.dataset.to, from = to - 60, t0 = performance.now();
    if (reduce) { e.target.textContent = to; return; }
    (function tick(now) {
      const t = Math.min(1, (now - t0) / 1500), k = 1 - Math.pow(1 - t, 3);
      e.target.textContent = Math.round(from + (to - from) * k);
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.5 });
  counters.forEach(n => countIO.observe(n));

  /* ============================================================
     MOVING GALLERY + LIGHTBOX
     ============================================================ */
  function makeCard(item, i, hidden) {
    let b;
    if (item.t === "img") {
      const img = el("img", { src: IMG[item.key] || "", alt: hidden ? "" : item.alt, draggable: false, loading: "eager" });
      b = el("button", { className: "gcard" }, img,
        el("span", { className: "gcap" }, el("small", { textContent: item.tag }), el("b", { textContent: item.title })));
      b.style.aspectRatio = String(item.ratio);
    } else {
      const f = F(item.f);
      b = el("button", { className: "gcard gtile" },
        el("span", { className: "em", textContent: f.emoji, ariaHidden: "true" }),
        el("small", { textContent: f.sport.toUpperCase() }),
        el("b", { textContent: f.name }));
      b.style.setProperty("--hue", f.hue);
      b.style.aspectRatio = "4 / 5";
    }
    b.type = "button";
    b.dataset.i = i;
    b.setAttribute("aria-label", "Open " + (item.t === "img" ? item.title : F(item.f).name));
    if (hidden) { b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); }
    return b;
  }

  let lbOpen = false;
  const rows = [];

  function makeRow(root, order, dir, speed) {
    const track = $(".track", root);
    for (let rep = 0; rep < 2; rep++) order.forEach(i => track.append(makeCard(GALLERY[i], i, rep === 1)));
    const R = { root, track, dir, speed, x: 0, setW: 1, mult: 1, mom: 0, hover: false, focus: false, drag: false, moved: 0, visible: false };

    R.measure = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
      R.setW = (track.scrollWidth + gap) / 2;
      if (dir < 0 && R.x === 0) R.x = R.setW / 2;
    };
    R.render = () => {
      R.x = ((R.x % R.setW) + R.setW) % R.setW;
      track.style.transform = `translate3d(${-R.x}px,0,0)`;
    };

    // hover / focus pause
    root.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") R.hover = true; });
    root.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") R.hover = false; });
    root.addEventListener("focusin", () => R.focus = true);
    root.addEventListener("focusout", () => R.focus = false);

    // drag / swipe
    let sx = 0, sOff = 0, lx = 0, lt = 0;
    root.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      R.drag = true; R.moved = 0; R.mom = 0;
      sx = lx = e.clientX; sOff = R.x; lt = performance.now();
      root.classList.add("drag");
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
      addEventListener("pointercancel", up);
    });
    function move(e) {
      const now = performance.now(), dt = Math.max(1, now - lt) / 1000;
      R.x = sOff - (e.clientX - sx);
      R.moved = Math.max(R.moved, Math.abs(e.clientX - sx));
      R.mom = R.mom * 0.6 + (-(e.clientX - lx) / dt) * 0.4;
      lx = e.clientX; lt = now;
      R.render();
    }
    function up() {
      R.drag = false;
      root.classList.remove("drag");
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      if (performance.now() - lt > 90) R.mom = 0;
      R.mom = Math.max(-1800, Math.min(1800, R.mom));
    }
    // a drag must not count as a click
    root.addEventListener("click", e => {
      if (R.moved > 6) { e.stopPropagation(); e.preventDefault(); R.moved = 0; return; }
      const c = e.target.closest(".gcard");
      if (c) openLB(+c.dataset.i);
    }, true);

    new IntersectionObserver(es => es.forEach(e => R.visible = e.isIntersecting), { rootMargin: "100px" }).observe(root);
    rows.push(R);
    return R;
  }

  const n = GALLERY.length;
  const forward = [...Array(n).keys()];
  const backward = forward.map(i => (n - 1 - i + 3) % n);
  makeRow($("#row1"), forward, 1, 46);
  makeRow($("#row2"), backward, -1, 34);
  rows.forEach(r => r.measure());
  addEventListener("resize", () => rows.forEach(r => r.measure()));
  addEventListener("load", () => rows.forEach(r => r.measure()));
  rows.forEach(r => r.render());

  let last = performance.now();
  (function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (const R of rows) {
      if (!R.visible) continue;
      const paused = reduce || lbOpen || R.hover || R.focus || R.drag;
      if (!R.drag) {
        R.mult += ((paused ? 0 : 1) - R.mult) * Math.min(1, dt * 5);
        R.x += R.dir * R.speed * R.mult * dt + R.mom * dt;
        R.mom *= Math.pow(0.02, dt);
        R.render();
      }
    }
    requestAnimationFrame(loop);
  })(last);

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), stage = $("#lbStage");
  let lbIdx = 0, lastFocus = null;

  function lbRender() {
    const item = GALLERY[lbIdx];
    let node, title, text;
    if (item.t === "img") {
      node = el("img", { src: IMG[item.key] || "", alt: item.alt });
      title = item.title; text = item.text;
    } else {
      const f = F(item.f);
      node = el("div", { className: "gcard gtile", style: `--hue:${f.hue}` },
        el("span", { className: "em", textContent: f.emoji, ariaHidden: "true" }),
        el("small", { textContent: f.sport.toUpperCase() }),
        el("b", { textContent: f.name }));
      title = f.name; text = f.blurb;
    }
    stage.replaceChildren(node);
    $("#lbTitle").textContent = title;
    $("#lbText").textContent = text;
    $("#lbCount").textContent = `${lbIdx + 1} / ${GALLERY.length}`;
  }
  function openLB(i) {
    lbIdx = i; lastFocus = document.activeElement; lbOpen = true;
    lb.hidden = false; document.body.classList.add("lb-open");
    lbRender(); $("#lbClose").focus();
  }
  function closeLB() {
    lbOpen = false; lb.hidden = true; document.body.classList.remove("lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  const step = d => { lbIdx = (lbIdx + d + GALLERY.length) % GALLERY.length; lbRender(); };
  $("#lbClose").onclick = closeLB;
  $("#lbPrev").onclick = () => step(-1);
  $("#lbNext").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb || e.target === stage) closeLB(); });
  document.addEventListener("keydown", e => {
    if (!lbOpen) return;
    if (e.key === "Escape") closeLB();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") { // keep focus inside the viewer
      const f = $$("button", lb), i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let tx = null;
  stage.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
  stage.addEventListener("touchend", e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    tx = null;
  });

  /* ============================================================
     ABOUT: 3D tilt on the gameplay frame
     ============================================================ */
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    $$("[data-tilt]").forEach(t => {
      t.addEventListener("pointermove", e => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
      });
      t.addEventListener("pointerleave", () => t.style.transform = "");
    });
  }

  /* ============================================================
     TIMELINE
     ============================================================ */
  (() => {
    const root = $("#tl");
    let act = 0;
    const list = el("div", { className: "tl-bar", role: "tablist", ariaLabel: "EA SPORTS milestones" });
    const fill = el("div", { className: "fill" });
    list.append(el("div", { className: "rail" }), fill);
    const tabs = MILESTONES.map((m, i) => {
      const b = el("button", { className: "tl-tab", role: "tab", id: `tl-tab-${i}` }, el("span", { className: "dot" }), el("span", { className: "yr", textContent: m.year }));
      b.setAttribute("aria-controls", "tl-panel");
      b.onclick = () => set(i);
      list.append(b);
      return b;
    });
    const panel = el("div", { className: "tl-panel", role: "tabpanel", id: "tl-panel" });
    root.append(list, panel);
    function set(n, focus) {
      act = (n + MILESTONES.length) % MILESTONES.length;
      const m = MILESTONES[act];
      tabs.forEach((t, i) => {
        t.classList.toggle("on", i === act);
        t.classList.toggle("past", i < act);
        t.setAttribute("aria-selected", i === act);
        t.tabIndex = i === act ? 0 : -1;
      });
      fill.style.width = (act / (MILESTONES.length - 1)) * 100 + "%";
      panel.setAttribute("aria-labelledby", `tl-tab-${act}`);
      panel.replaceChildren(
        el("h3", { textContent: m.title }),
        el("p", {}, m.text, cite(m.cite)),
        el("div", { className: "nav" },
          el("button", { className: "sm-btn", textContent: "← Previous", onclick: () => set(act - 1, true) }),
          el("button", { className: "sm-btn", textContent: "Next →", onclick: () => set(act + 1, true) }))
      );
      if (!reduce) { panel.classList.remove("rise"); void panel.offsetWidth; panel.classList.add("rise"); }
      if (focus) tabs[act].focus();
    }
    list.addEventListener("keydown", e => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowDown") { e.preventDefault(); set(act + 1, true); }
      else if (k === "ArrowLeft" || k === "ArrowUp") { e.preventDefault(); set(act - 1, true); }
      else if (k === "Home") { e.preventDefault(); set(0, true); }
      else if (k === "End") { e.preventDefault(); set(MILESTONES.length - 1, true); }
    });
    set(0);
  })();

  /* ============================================================
     FRANCHISES
     ============================================================ */
  (() => {
    const chips = $("#chips"), cards = $("#cards");
    const sports = ["All", ...new Set(FRANCHISES.map(f => f.sport))];
    let filter = "All", open = null;
    function render() {
      $$("button", chips).forEach(b => b.setAttribute("aria-pressed", b.dataset.s === filter));
      cards.replaceChildren(...FRANCHISES.filter(f => filter === "All" || f.sport === filter).map((f, i) => {
        const isOpen = open === f.name;
        const b = el("button", { className: "fcard" },
          el("div", { className: "top" }, el("span", { className: "sp", textContent: f.sport.toUpperCase() }), el("span", { className: "em", textContent: f.emoji, ariaHidden: "true" })),
          el("div", { className: "nm" }, f.name, el("span", { className: "pl", textContent: "+", ariaHidden: "true" })),
          el("div", { className: "more" }, el("p", { textContent: f.blurb })));
        b.style.setProperty("--hue", f.hue);
        b.setAttribute("aria-expanded", isOpen);
        b.setAttribute("data-spot", "");
        b.onclick = () => { open = isOpen ? null : f.name; render(); };
        const li = el("li", {}, b);
        if (!reduce) { li.className = "rise"; li.style.animationDelay = i * 60 + "ms"; }
        return li;
      }));
    }
    sports.forEach(s => {
      const b = el("button", { className: "chip", textContent: s.toUpperCase() });
      b.dataset.s = s;
      b.onclick = () => { filter = s; open = null; render(); };
      chips.append(b);
    });
    render();
  })();

  // cursor spotlight on cards (delegated so it also covers re-rendered cards)
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest("[data-spot]");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* ============================================================
     QUIZ
     ============================================================ */
  (() => {
    const box = $("#quizBox");
    let i = 0, score = 0, picked = null;
    function render() {
      if (i >= QUESTIONS.length) {
        const pct = Math.round(score / QUESTIONS.length * 100);
        box.replaceChildren(el("div", { className: "score" },
          el("div", { className: "big", textContent: `${score}/${QUESTIONS.length}` }),
          el("p", { className: "muted", style: "margin-top:.5rem", textContent: pct === 100 ? "Perfect score — you're in the game." : pct >= 50 ? "Solid. Skim the timeline to lock it in." : "Good start. Read the guide and try again." }),
          el("button", { className: "btn btn-primary", style: "margin-top:1.5rem", textContent: "TRY AGAIN", onclick: () => { i = 0; score = 0; picked = null; render(); } })));
        return;
      }
      const q = QUESTIONS[i];
      const opts = el("div", { className: "opts", role: "group", ariaLabel: "Answer options" });
      q.options.forEach((o, k) => {
        const b = el("button", { className: "opt", textContent: o, disabled: picked !== null });
        if (picked !== null) {
          if (k === q.answer) { b.classList.add("right"); b.append(el("span", { className: "sr-only", textContent: " (correct)" })); }
          else if (k === picked) { b.classList.add("wrong"); b.append(el("span", { className: "sr-only", textContent: " (incorrect)" })); }
          else b.classList.add("dim");
        }
        b.onclick = () => { picked = k; if (k === q.answer) score++; render(); };
        opts.append(b);
      });
      const fb = el("div", { className: "fb" });
      fb.setAttribute("aria-live", "polite");
      if (picked !== null) fb.append(el("p", { textContent: q.explain }),
        el("button", { className: "btn btn-primary", style: "padding:.5rem 1.3rem;font-size:1.05rem", textContent: i + 1 >= QUESTIONS.length ? "SEE RESULT" : "NEXT →", onclick: () => { i++; picked = null; render(); } }));
      const done = i + (picked !== null ? 1 : 0);
      box.replaceChildren(
        el("div", { className: "meta" }, el("span", { textContent: `Question ${i + 1} of ${QUESTIONS.length}` }), el("span", { textContent: `Score: ${score}` })),
        el("div", { className: "bar" }, el("i", { style: `width:${done / QUESTIONS.length * 100}%` })),
        el("h3", { textContent: q.q }), opts, fb);
    }
    render();
  })();

  /* ============================================================
     SOURCES
     ============================================================ */
  $("#srcList").append(...SOURCES.map(s => el("li", { id: `src-${s.n}` }, el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", textContent: s.title }))));

  /* ============================================================
     BOTTOM DOCK: active section + magnify-on-hover
     ============================================================ */
  (() => {
    const dock = $("#dock"), items = $$("a", dock);
    const map = Object.fromEntries(items.map(a => [a.dataset.s, a]));
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      items.forEach(a => { const on = a === map[e.target.id]; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    }), { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

    if (reduce || !matchMedia("(pointer: fine)").matches) return;
    const SIGMA = 62, MAX = 0.48;
    dock.addEventListener("pointermove", e => {
      items.forEach(a => {
        const r = a.getBoundingClientRect(), d = e.clientX - (r.left + r.width / 2);
        a.style.setProperty("--s", (1 + MAX * Math.exp(-(d * d) / (2 * SIGMA * SIGMA))).toFixed(3));
      });
    });
    dock.addEventListener("pointerleave", () => items.forEach(a => a.style.setProperty("--s", 1)));
  })();
})();
