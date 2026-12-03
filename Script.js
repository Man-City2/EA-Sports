/* Generated artwork used whenever a real image file is missing, so the page never needs an assets folder. */
window.__art=function(key,label){
  var h=0;for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))%360;
  if(key==="hero")h=355;
  var h2=(h+40)%360;
  var svg='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">'
   +'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+h+',55%,20%)"/><stop offset="1" stop-color="hsl('+h2+',65%,7%)"/></linearGradient></defs>'
   +'<rect width="1600" height="900" fill="url(#g)"/>'
   +'<polygon points="1000,0 1600,0 1600,900 600,900" fill="hsl('+h+',85%,55%)" opacity=".14"/>'
   +'<polygon points="1250,0 1600,0 1600,900 900,900" fill="hsl('+h+',85%,55%)" opacity=".14"/>'
   +'<g stroke="#fff" stroke-opacity=".16" stroke-width="5" fill="none"><rect x="90" y="90" width="1420" height="720"/><line x1="800" y1="90" x2="800" y2="810"/><circle cx="800" cy="450" r="200"/><rect x="90" y="300" width="220" height="300"/><rect x="1290" y="300" width="220" height="300"/></g>'
   +(label?'<text x="800" y="490" text-anchor="middle" font-family="Bebas Neue,Impact,Arial Narrow,sans-serif" font-size="190" fill="#fff" fill-opacity=".92" letter-spacing="6">'+label.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</text>':'')
   +'</svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
};

document.addEventListener("DOMContentLoaded", function () {
(() => {
  "use strict";

  /* ================= DATA (edit me) ================= */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Citation numbers map to this list. Replace with your own references as needed.
  const SOURCES = [
    { n: 1, title: "Electronic Arts — Wikipedia", url: "https://en.wikipedia.org/wiki/Electronic_Arts" },
    { n: 2, title: "EA Sports — Wikipedia", url: "https://en.wikipedia.org/wiki/EA_Sports" },
    { n: 3, title: "EA Sports — Wikipedia (franchises and licences)", url: "https://en.wikipedia.org/wiki/EA_Sports" },
    { n: 4, title: "EA Sports FC — Wikipedia", url: "https://en.wikipedia.org/wiki/EA_Sports_FC" },
  ];

  const HERO_WORDS = ["MADDEN.", "FC.", "NHL.", "F1.", "UFC.", "THE GAME."];
  const TICKER = ["MADDEN NFL", "EA SPORTS FC", "NHL", "F1", "COLLEGE FOOTBALL", "UFC", "PGA TOUR", "FIFA"];

  const FACTS = [
    { year: 1982, text: "Electronic Arts founded by Trip Hawkins", cite: 1 },
    { year: 1991, text: "EA SPORTS label introduced", cite: 2 },
    { year: 1993, text: "“It's in the game” slogan debuts", cite: 2 },
    { year: 2023, text: "FIFA series becomes EA SPORTS FC", cite: 4 },
  ];

  // Put your photos in assets/photos/. Missing files show a placeholder instead of breaking.
  const PHOTOS = [
    { file: "fifa20.jpg",  alt: "Players at a FIFA 20 event",          cap: "FIFA 20" },
    { file: "madden.jpg",  alt: "Fans playing Madden NFL",             cap: "Madden NFL" },
    { file: "booth.jpg",   alt: "An EA SPORTS booth at a trade show",  cap: "Trade show booth" },
    { file: "fifa18.jpg",  alt: "Players at a FIFA 18 event",          cap: "FIFA 18" },
    { file: "snow.jpg",    alt: "An outdoor winter EA SPORTS event",   cap: "Winter event" },
    { file: "stage.jpg",   alt: "A competition stage",                 cap: "On stage" },
    { file: "wcg.jpg",     alt: "A tournament floor",                  cap: "World Cyber Games" },
  ];

  const MILESTONES = [
    { year: "1982", title: "Electronic Arts is founded", text: "Trip Hawkins founds the company that would become one of the largest game publishers in the world.", cite: 1 },
    { year: "1991", title: "The EA SPORTS label arrives", text: "EA groups its sports titles under a single brand, built around official licences and realism.", cite: 2 },
    { year: "1993", title: "“It's in the game” debuts", text: "The slogan becomes the voice of the brand and stays associated with EA SPORTS for decades.", cite: 2 },
    { year: "2023", title: "FIFA becomes EA SPORTS FC", text: "The long-running soccer series is renamed EA SPORTS FC, opening a new chapter for the franchise.", cite: 4 },
  ];

  const FRANCHISES = [
    { name: "Madden NFL", sport: "Football", blurb: "EA's flagship American football series, built on official NFL licensing of teams, players and stadiums." },
    { name: "College Football", sport: "Football", blurb: "American college football simulation, recreating the sport at the collegiate level." },
    { name: "EA SPORTS FC", sport: "Soccer", blurb: "The soccer series formerly known as FIFA, renamed EA SPORTS FC in 2023." },
    { name: "NHL", sport: "Hockey", blurb: "Ice hockey simulation covering the professional game." },
    { name: "EA SPORTS F1", sport: "Motorsport", blurb: "Formula 1 racing simulation with real teams, drivers and circuits." },
    { name: "PGA TOUR", sport: "Golf", blurb: "Golf simulation featuring professional tour play." },
    { name: "UFC", sport: "Combat", blurb: "Mixed martial arts simulation based on the UFC." },
  ];

  const QUESTIONS = [
    { q: "Who founded Electronic Arts?", options: ["Trip Hawkins", "John Madden", "Bill Gates", "Shigeru Miyamoto"], answer: 0, explain: "Trip Hawkins founded Electronic Arts in 1982." },
    { q: "When was the EA SPORTS label introduced?", options: ["1982", "1991", "2005", "2023"], answer: 1, explain: "EA SPORTS was introduced as a label in 1991." },
    { q: "Which slogan is tied to EA SPORTS?", options: ["Just do it", "It's in the game", "Play beyond", "Feel the game"], answer: 1, explain: "“It's in the game” debuted in 1993." },
    { q: "What did the FIFA series become in 2023?", options: ["EA SPORTS FIFA+", "Madden FC", "EA SPORTS FC", "Ultimate Soccer"], answer: 2, explain: "The FIFA series was renamed EA SPORTS FC in 2023." },
  ];

  const TOUR = [
    { href: "#timeline", title: "Timeline", text: "From the founding of EA to EA SPORTS FC — the key moments in order." },
    { href: "#franchises", title: "Franchises", text: "The major series, the sports they cover and what they simulate." },
    { href: "#quiz", title: "Quiz", text: "Test what you have learned with four quick questions." },
    { href: "#sources", title: "Sources", text: "Every reference used on this page, so you can check the facts." },
  ];

  /* ================= HELPERS ================= */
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

  /* ================= PROGRESS / NAV / BACK-TO-TOP ================= */
  const bar = $("#progress i"), nav = $("#nav"), topBtn = $("#top"), hero = $("#hero"), heroImg = $("#heroImg");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    nav.classList.toggle("solid", y > 40);
    topBtn.classList.toggle("show", y > 600);
    if (!reduce && y < hero.offsetHeight) heroImg.style.transform = `translate3d(0,${y * 0.25}px,0) scale(1.08)`;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
  topBtn.onclick = () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  // highlight current nav link
  const links = $$("nav.top ul a");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["timeline", "franchises", "quiz", "sources"].forEach(id => spy.observe($("#" + id)));

  /* ================= HERO ================= */
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", e.clientX - r.left + "px");
    hero.style.setProperty("--my", e.clientY - r.top + "px");
  });
  if (!reduce) {
    const w = $("#word"); let i = 0;
    setInterval(() => {
      i = (i + 1) % HERO_WORDS.length;
      w.textContent = HERO_WORDS[i];
      w.classList.remove("rise"); void w.offsetWidth; w.classList.add("rise");
    }, 2200);
  }

  /* ================= FACTS (count-up) ================= */
  const factsEl = $("#facts"), counters = [];
  FACTS.forEach(f => {
    const num = el("div", { className: "n", textContent: reduce ? f.year : f.year - 60, ariaLabel: String(f.year) });
    const p = el("p", {}, f.text, cite(f.cite));
    factsEl.append(el("div", {}, num, p));
    counters.push([num, f.year]);
  });
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const to = +e.target.ariaLabel, from = to - 60, t0 = performance.now();
    if (reduce) { e.target.textContent = to; return; }
    (function tick(now) {
      const t = Math.min(1, (now - t0) / 1400), k = 1 - Math.pow(1 - t, 3);
      e.target.textContent = Math.round(from + (to - from) * k);
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: .4 });
  counters.forEach(([n]) => countIO.observe(n));

  /* ================= TICKER ================= */
  $("#ticker").append(...[...TICKER, ...TICKER].map(t => el("span", { textContent: t + " ✦" })));

  /* ================= REVEAL ================= */
  const revIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); revIO.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach(n => revIO.observe(n));

  /* ================= SLIDESHOW ================= */
  (() => {
    const stage = $("#stage"), dots = $("#dots"), root = $("#slideshow");
    let cur = 0, timer = null, paused = false;
    const slides = PHOTOS.map((p, i) => {
      const img = el("img", { src: `assets/photos/${p.file}`, alt: p.alt, loading: i ? "lazy" : "eager", draggable: false });
      const fig = el("figure", { className: "slide" + (i ? "" : " on") }, img, el("figcaption", { textContent: p.cap }));
      fig.dataset.file = `assets/photos/${p.file}`;
      img.onerror = () => { img.onerror = null; img.src = __art(p.file, p.cap); };
      stage.append(fig);
      dots.append(el("button", { ariaLabel: `Go to photo ${i + 1}`, onclick: () => go(i) }));
      return fig;
    });
    const dotEls = $$("button", dots);
    function go(n) {
      slides[cur].classList.remove("on");
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add("on");
      dotEls.forEach((d, i) => d.setAttribute("aria-current", i === cur));
      restart();
    }
    function restart() { clearInterval(timer); if (!reduce && !paused) timer = setInterval(() => go(cur + 1), 5000); }
    dotEls[0].setAttribute("aria-current", "true");
    $("#prev").onclick = () => go(cur - 1);
    $("#next").onclick = () => go(cur + 1);
    root.addEventListener("mouseenter", () => { paused = true; clearInterval(timer); });
    root.addEventListener("mouseleave", () => { paused = false; restart(); });
    root.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") go(cur - 1);
      if (e.key === "ArrowRight") go(cur + 1);
    });
    let sx = null;
    stage.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
    stage.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
    restart();
  })();

  /* ================= TIMELINE ================= */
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

  /* ================= FRANCHISES ================= */
  (() => {
    const chips = $("#chips"), cards = $("#cards");
    const sports = ["All", ...new Set(FRANCHISES.map(f => f.sport))];
    let filter = "All", open = null;
    function render() {
      $$("button", chips).forEach(b => b.setAttribute("aria-pressed", b.dataset.s === filter));
      cards.replaceChildren(...FRANCHISES.filter(f => filter === "All" || f.sport === filter).map((f, i) => {
        const isOpen = open === f.name;
        const b = el("button", { className: "fcard" },
          el("div", { className: "sp", textContent: f.sport.toUpperCase() }),
          el("div", { className: "nm" }, f.name, el("span", { className: "pl", textContent: "+", ariaHidden: "true" })),
          el("div", { className: "more" }, el("p", { textContent: f.blurb })));
        b.setAttribute("aria-expanded", isOpen);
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

  /* ================= QUIZ ================= */
  (() => {
    const box = $("#quizBox");
    let i = 0, score = 0, picked = null;
    function render() {
      if (i >= QUESTIONS.length) {
        const pct = Math.round(score / QUESTIONS.length * 100);
        box.replaceChildren(el("div", { className: "score" },
          el("div", { className: "big", textContent: `${score}/${QUESTIONS.length}` }),
          el("p", { className: "muted", style: "margin-top:.5rem", textContent: pct === 100 ? "Perfect score — you're in the game." : pct >= 50 ? "Solid. Skim the timeline to lock it in." : "Good start. Read the guide and try again." }),
          el("button", { className: "btn btn-primary", style: "margin-top:1.5rem;border:0", textContent: "TRY AGAIN", onclick: () => { i = 0; score = 0; picked = null; render(); } })));
        return;
      }
      const q = QUESTIONS[i];
      const opts = el("div", { className: "opts", role: "group", ariaLabel: "Answer options" });
      q.options.forEach((o, n) => {
        const b = el("button", { className: "opt", textContent: o, disabled: picked !== null });
        if (picked !== null) {
          if (n === q.answer) { b.classList.add("right"); b.append(el("span", { className: "sr-only", textContent: " (correct)" })); }
          else if (n === picked) { b.classList.add("wrong"); b.append(el("span", { className: "sr-only", textContent: " (incorrect)" })); }
          else b.classList.add("dim");
        }
        b.onclick = () => { picked = n; if (n === q.answer) score++; render(); };
        opts.append(b);
      });
      const fb = el("div", { className: "fb" });
      fb.setAttribute("aria-live", "polite");
      if (picked !== null) fb.append(el("p", { textContent: q.explain }),
        el("button", { className: "btn btn-primary", style: "border:0;padding:.5rem 1.25rem;font-size:1rem", textContent: i + 1 >= QUESTIONS.length ? "SEE RESULT" : "NEXT →", onclick: () => { i++; picked = null; render(); } }));
      const done = i + (picked !== null ? 1 : 0);
      box.replaceChildren(
        el("div", { className: "meta" }, el("span", { textContent: `Question ${i + 1} of ${QUESTIONS.length}` }), el("span", { textContent: `Score: ${score}` })),
        el("div", { className: "bar" }, el("i", { style: `width:${done / QUESTIONS.length * 100}%` })),
        el("h3", { textContent: q.q }), opts, fb);
    }
    render();
  })();

  /* ================= TOUR CARDS (tilt) ================= */
  (() => {
    const tour = $("#tour");
    TOUR.forEach((t, i) => {
      const a = el("a", { href: t.href }, el("div", { className: "no", textContent: "0" + (i + 1) }), el("h3", { textContent: t.title + " →" }), el("p", { textContent: t.text }));
      const wrap = el("div", { className: "tilt reveal" }, a);
      wrap.style.transitionDelay = i * 90 + "ms";
      tour.append(wrap);
      revIO.observe(wrap);
      if (reduce || matchMedia("(pointer: coarse)").matches) return;
      wrap.addEventListener("pointermove", e => {
        const r = a.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        a.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      wrap.addEventListener("pointerleave", () => a.style.transform = "");
    });
  })();

  /* ================= SOURCES ================= */
  $("#srcList").append(...SOURCES.map(s => el("li", { id: `src-${s.n}` }, el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", textContent: s.title }))));
})();
});
