/* ETEC English Level 2 — practice app (v2, English only) */
(function () {
  "use strict";

  var QB = (window.QB || []).slice();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- exam structure ---------- */
  var DOMAINS = [
    { id: "ped", en: "Language Pedagogy", w: 45, codes: ["6.9.1", "6.9.2", "6.9.3", "6.9.4"] },
    { id: "des", en: "Instructional Design", w: 19, codes: ["6.9.5", "6.9.6", "6.9.7"] },
    { id: "the", en: "Theoretical Knowledge and Application", w: 15, codes: ["6.9.8", "6.9.9"] },
    { id: "lin", en: "Linguistic Knowledge", w: 21, codes: ["6.9.10", "6.9.11"] }
  ];

  var STD = [
    { code: "6.9.1", w: 21, en: "Teaching and integrating the four skills, vocabulary and grammar" },
    { code: "6.9.2", w: 7, en: "Lesson planning and sequencing" },
    { code: "6.9.3", w: 8, en: "Assessment and feedback" },
    { code: "6.9.4", w: 9, en: "Teaching methods and approaches" },
    { code: "6.9.5", w: 7, en: "Designing instruction and materials" },
    { code: "6.9.6", w: 8, en: "Adapting to learners and differentiation" },
    { code: "6.9.7", w: 4, en: "Classroom management and interaction" },
    { code: "6.9.8", w: 8, en: "Second language acquisition theories" },
    { code: "6.9.9", w: 7, en: "Applying theory to classroom situations" },
    { code: "6.9.10", w: 7, en: "Phonetics, phonology, morphology, syntax, semantics, pragmatics" },
    { code: "6.9.11", w: 14, en: "English language knowledge and usage" }
  ];
  var STD_MAP = {};
  STD.forEach(function (s) { STD_MAP[s.code] = s; });
  var HEAVY = ["6.9.1", "6.9.11", "6.9.4", "6.9.3"];

  function questionsFor(code) {
    return QB.filter(function (q) { return q.s === code; });
  }
  function stdName(code) { return (STD_MAP[code] || {}).en || ""; }

  /* ---------- text ---------- */
  var T = {
    navHome: "Home", navLearn: "Learn", navDiag: "Diagnostic", navPractice: "Practice",
    navMock: "Mock exam", navReview: "Mistakes", navProgress: "Progress", navPlan: "Study plan",
    navTimed: "Timed drill", more: "More", menu: "All pages",
    start: "Start", next: "Next", prev: "Previous", finish: "Finish and score", submit: "Submit paper",
    question: "Question", of: "of", answered: "answered", flagged: "Flagged",
    flag: "Flag for review", unflag: "Remove flag", navigator: "Question navigator",
    timeLeft: "Time left", timeUp: "Time is up. Your paper has been submitted.",
    correct: "Correct", incorrect: "Not quite", correctAnswer: "Correct answer",
    explanation: "Why", yourAnswer: "Your answer", notAnswered: "Not answered",
    practiceTitle: "Practice by standard", practiceSub: "Every question gives feedback straight away.",
    diagnosticTitle: "Diagnostic paper", diagnosticSub: "40 questions sampled across the eleven standards · 40 minutes.",
    mockTitle: "Full mock exam", mockSub: "88 questions · 120 minutes · pass mark 50%.",
    begin: "Begin", resume: "Resume attempt", resumeNote: "You have an unfinished attempt saved in this browser.",
    discard: "Start a new paper", cancel: "Cancel", confirm: "Submit",
    resultsTitle: "Result", score: "Score", passMark: "Pass mark", timeUsed: "Time used",
    passed: "Pass", notPassed: "Below pass", breakdown: "Breakdown by standard",
    standard: "Standard", questions: "Questions", correctN: "Correct", acc: "Accuracy",
    reviewMistakes: "Review my mistakes", retry: "Try another paper", home: "Back to home",
    reviewTitle: "Review mistakes", reviewEmpty: "Nothing to review yet.",
    drill: "Drill these", drillOne: "Drill this one",
    progressTitle: "Progress", progressSub: "Saved in this browser only.",
    attempts: "Attempts", bestMock: "Best mock", weakest: "Weakest standard", questionsDone: "Questions answered",
    noAttempts: "No attempts yet.", perStd: "Accuracy by standard", reset: "Reset all progress",
    backToPractice: "All standards", startPractice: "Start practice",
    noQuestions: "No questions in this standard yet.", overall: "Overall", total: "Total", outOf: "out of",
    close: "Close", savedToast: "Saved"
  };
  function t(k) { return T[k] || k; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function mastery(code, p) {
    var g = (p.guides || {})[code] ? 25 : 0;
    var pr = (p.practice || {})[code];
    var accPart = pr && pr.seen && pr.seen.length ? Math.round(pct(pr.correct || 0, pr.seen.length) * 0.35) : 0;
    var drill = (p.runs || []).some(function (r) { return r.std === code; }) ? 15 : 0;
    var cards = Math.min(15, ((p.skills || {}).cards || {})[code] || 0);
    var match = ((p.skills || {}).matches || {})[code] ? 10 : 0;
    return Math.min(100, g + accPart + drill + cards + match);
  }

  function touchStreak(p) {
    var today = todayISO();
    var st = p.streak || (p.streak = { last: null, count: 0 });
    if (st.last === today) return st.count;
    st.count = st.last === addDays(today, -1) ? (st.count || 0) + 1 : 1;
    st.last = today;
    return st.count;
  }

  function award(pts, label) {
    var p = loadP();
    p.xp = (p.xp || 0) + pts;
    touchStreak(p);
    saveP(p);
    if (label) toast(label + " · +" + pts + " points");
  }

  function minsTxt(m) {
    if (m < 60) return m + " min";
    var h = Math.floor(m / 60), r = m % 60;
    return h + "h" + (r ? " " + r + "m" : "");
  }
  function isoDate(d) {
    var x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return x.toISOString().slice(0, 10);
  }
  function parseISO(s) {
    var p = String(s || "").split("-");
    return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1);
  }
  function todayISO() { return isoDate(new Date()); }
  function daysBetween(a, b) {
    var A = parseISO(a), B = parseISO(b);
    return Math.round((B - A) / 86400000);
  }
  function addDays(iso, n) {
    var d = parseISO(iso); d.setDate(d.getDate() + n); return isoDate(d);
  }
  function longDate(iso) {
    return parseISO(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }

  /* ---------- storage ---------- */
  var PKEY = "etec.progress.v1", SKEY = "etec.session.v1";

  function blank() {
    return {
      attempts: [], wrong: {}, practice: {}, guides: {}, runs: [],
      skills: { cards: {}, decks: {}, matches: {}, orders: {} },
      xp: 0, streak: { last: null, count: 0 },
      plan: { start: null, exam: null, ticks: {} }
    };
  }
  function loadP() {
    try {
      var raw = localStorage.getItem(PKEY);
      if (!raw) return blank();
      var o = JSON.parse(raw);
      o.attempts = o.attempts || []; o.wrong = o.wrong || {}; o.practice = o.practice || {};
      o.guides = o.guides || {}; o.runs = o.runs || [];
      o.skills = o.skills || { cards: {}, decks: {}, matches: {}, orders: {} };
      o.skills.cards = o.skills.cards || {}; o.skills.decks = o.skills.decks || {};
      o.skills.matches = o.skills.matches || {}; o.skills.orders = o.skills.orders || {};
      o.xp = o.xp || 0; o.streak = o.streak || { last: null, count: 0 };
      o.plan = o.plan || {}; o.plan.ticks = o.plan.ticks || {};
      return o;
    } catch (e) { return blank(); }
  }
  function saveP(p) { try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {} }

  function loadS() {
    try { var raw = localStorage.getItem(SKEY); return raw ? JSON.parse(raw) : null; }
    catch (e) { return null; }
  }
  function saveS(s) { try { localStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) {} }
  function clearS() { try { localStorage.removeItem(SKEY); } catch (e) {} }

  /* ---------- sampling ---------- */
  function allocate(count, pool) {
    var totalW = STD.reduce(function (a, s) { return a + s.w; }, 0);
    var exact = STD.map(function (s) { return { code: s.code, n: (count * s.w) / totalW, base: 0 }; });
    var used = 0;
    exact.forEach(function (e) { e.base = Math.floor(e.n); used += e.base; });
    var rem = count - used;
    exact.slice().sort(function (a, b) { return (b.n - b.base) - (a.n - a.base); })
      .forEach(function (e) {
        if (rem <= 0) return;
        var cap = pool[e.code] ? pool[e.code].length : 0;
        var target = exact.filter(function (x) { return x.code === e.code; })[0];
        if (target.base < cap) { target.base++; rem--; }
      });
    return exact;
  }

  function buildPaper(count, codes) {
    var list = codes && codes.length ? STD.filter(function (s) { return codes.indexOf(s.code) !== -1; }) : STD;
    var pool = {}, out = [];
    var totalW = list.reduce(function (a, s) { return a + s.w; }, 0);
    list.forEach(function (s) { pool[s.code] = shuffle(questionsFor(s.code)); });
    list.forEach(function (s) {
      var n = Math.round((count * s.w) / totalW);
      out = out.concat(pool[s.code].slice(0, n));
    });
    if (out.length < count) {
      var used = {};
      out.forEach(function (q) { used[q.id] = 1; });
      var rest = shuffle(QB.filter(function (q) { return !used[q.id] && (!codes || codes.indexOf(q.s) !== -1); }));
      out = out.concat(rest.slice(0, count - out.length));
    }
    return shuffle(out).slice(0, count);
  }

  function sampleStd(code, n) {
    var pool = shuffle(questionsFor(code));
    return pool.slice(0, Math.min(n, pool.length));
  }

  /* ---------- router ---------- */
  function parse() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (!parts.length) return { name: "home", p: [] };
    return { name: parts[0], p: parts.slice(1) };
  }
  function go(hash) { location.hash = hash; }

  /* ---------- chrome ---------- */
  var NAV = [
    { route: "home", href: "#/", label: "Home", icon: "M3 11 12 4l9 7v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
    { route: "learn", href: "#/learn", label: "Learn", icon: "M4 5h7v15H4zM13 5h7v15h-7z" },
    { route: "practice", href: "#/practice", label: "Practice", icon: "M4 7h16M4 12h10M4 17h13" },
    { route: "mock", href: "#/mock", label: "Mock", icon: "M12 3v18M3 12h18" },
    { route: "plan", href: "#/plan", label: "Plan", icon: "M5 4h14v17l-7-4-7 4z" }
  ];
  var MORE = [
    { route: "diagnostic", href: "#/diagnostic", label: "Diagnostic paper" },
    { route: "timed", href: "#/timed", label: "Timed drill" },
    { route: "review", href: "#/review", label: "Review mistakes" },
    { route: "progress", href: "#/progress", label: "Progress" }
  ];

  function buildBottomNav() {
    if ($("#bottomNav")) return;
    var bar = document.createElement("nav");
    bar.id = "bottomNav";
    bar.className = "bottom-nav";
    bar.setAttribute("aria-label", "Main");
    bar.innerHTML = NAV.map(function (n) {
      return '<a href="' + n.href + '" data-route="' + n.route + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + n.icon + '"/></svg>' +
        '<span>' + n.label + '</span></a>';
    }).join("") +
      '<button type="button" id="moreBtn" aria-expanded="false" aria-controls="moreSheet">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>' +
      '<span>More</span></button>';
    document.body.appendChild(bar);
    $("#moreBtn").addEventListener("click", openMore);
  }

  function openMore() {
    var dlg = document.createElement("dialog");
    dlg.className = "sheet";
    dlg.id = "moreSheet";
    dlg.innerHTML = '<div class="sheet-body"><h3>' + t("menu") + '</h3><div class="more-list">' +
      MORE.map(function (m) { return '<a href="' + m.href + '">' + m.label + '</a>'; }).join("") +
      '</div><div class="sheet-actions"><button class="btn ghost" type="button" id="moreClose">' + t("close") + '</button></div></div>';
    document.body.appendChild(dlg);
    dlg.showModal();
    $("#moreBtn").setAttribute("aria-expanded", "true");
    dlg.addEventListener("click", function (e) {
      if (e.target.closest("a") || e.target.id === "moreClose") { dlg.close(); }
    });
    dlg.addEventListener("close", function () {
      dlg.remove();
      $("#moreBtn").setAttribute("aria-expanded", "false");
    });
  }

  function setActiveNav(name) {
    $$("#nav a, #bottomNav a").forEach(function (a) {
      var on = a.getAttribute("data-route") === name;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(function () { el.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }
  function headHeight() {
    var h = document.getElementById("siteHead");
    if (h) document.documentElement.style.setProperty("--headH", h.offsetHeight + "px");
  }
  window.addEventListener("resize", headHeight);

  var DIAG_OF = {
    "6.9.1": "skills", "6.9.2": "stages", "6.9.3": "assessment", "6.9.4": "methods",
    "6.9.5": "materials", "6.9.6": "differentiation", "6.9.7": "interaction",
    "6.9.8": "theory", "6.9.9": "zpd", "6.9.10": "phonemes", "6.9.11": "tense"
  };

  function nextStep(p) {
    var diag = p.attempts.filter(function (a) { return a.type === "diag"; }).slice(-1)[0];
    if (!diag) return { label: "Start with the diagnostic", note: "40 questions, and it tells you where to spend the next hour.", href: "#/diagnostic", cta: "Take the diagnostic" };
    var agg = {};
    Object.keys(diag.perStd || {}).forEach(function (c) {
      var d = diag.perStd[c];
      agg[c] = pct(d.c, d.t);
    });
    var weakest = null;
    Object.keys(agg).forEach(function (c) { if (!weakest || agg[c] < agg[weakest]) weakest = c; });
    if (weakest && !(p.guides || {})[weakest]) {
      return { label: "Your weakest standard is " + weakest, note: "Read its guide, then drill it the same day: that is the whole method.", href: "#/learn/" + weakest, cta: "Open the guide" };
    }
    if (weakest && mastery(weakest, p) < 70) {
      return { label: "Push " + weakest + " higher", note: "A 20-question drill with instant feedback, then the cards for its terms.", href: "#/drill/" + weakest + "/20", cta: "Drill 20 questions" };
    }
    var mocks = p.attempts.filter(function (a) { return a.type === "mock"; });
    if (!mocks.length) return { label: "Time for a full mock", note: "88 questions in 120 minutes, then read every explanation.", href: "#/mock", cta: "Start a mock" };
    return { label: "Keep the streak alive", note: "A timed drill of 20 questions keeps the pace you built.", href: "#/timed", cta: "Open the timed drill" };
  }

  function nextStepHTML(p) {
    var n = nextStep(p);
    return '<section class="section next-step"><div class="ns-inner">' +
      '<div><p class="eyebrow">Next step</p><b>' + esc(n.label) + '</b><span>' + esc(n.note) + '</span></div>' +
      '<a class="btn" href="' + n.href + '">' + esc(n.cta) + '</a></div></section>';
  }

  /* ---------- home ---------- */
  var DOM_COLOR = { ped: "#7fe0c3", des: "#4bb79a", the: "#e3c98a", lin: "#f0dfae" };

  function domOf(code) {
    var n = parseFloat(code.split(".")[2] || "1");
    if (n <= 4) return "ped";
    if (n <= 7) return "des";
    if (n <= 9) return "the";
    return "lin";
  }

  function donutChart() {
    var R = 54, C = 2 * Math.PI * R, acc = 0;
    var segs = DOMAINS.map(function (d, i) {
      var len = C * d.w / 100;
      var off = -acc; acc += len;
      return '<circle class="seg" cx="70" cy="70" r="' + R + '" fill="none" stroke="' + DOM_COLOR[d.id] +
        '" stroke-width="15" stroke-dasharray="' + (len - 3).toFixed(1) + ' 999" stroke-dashoffset="' + off.toFixed(1) +
        '" transform="rotate(-90 70 70)" style="--len:' + (len - 3).toFixed(1) + ';--d:' + (0.1 + i * 0.13).toFixed(2) + 's"></circle>';
    }).join("");
    return '<div class="donut"><svg viewBox="0 0 140 140" aria-hidden="true">' +
      '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="15"/>' + segs + '</svg>' +
      '<div class="donut-mid"><b>88</b><span>questions</span></div></div>';
  }

  function stdRing(pc) {
    var r = 13, c = 2 * Math.PI * r;
    if (pc == null) return '<span class="ring empty" aria-hidden="true"></span>';
    var off = c * (1 - pc / 100);
    return '<span class="ring" aria-hidden="true"><svg viewBox="0 0 32 32">' +
      '<circle cx="16" cy="16" r="' + r + '" fill="none" stroke="var(--line-2)" stroke-width="3"/>' +
      '<circle cx="16" cy="16" r="' + r + '" fill="none" stroke="' + (pc >= 75 ? "var(--accent)" : pc >= 50 ? "var(--gold)" : "var(--bad)") +
      '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) +
      '" transform="rotate(-90 16 16)"/></svg><i>' + pc + '</i></span>';
  }

  function licenceBand() {
    return '<section class="section licence rv"><div class="lic-inner">' +
      '<div class="lic-copy"><p class="eyebrow">The paper this trains for</p>' +
      '<h2>ETEC Professional Licence · English specialization · Level 2</h2>' +
      '<p>One exam, not general English teaching: the specialized paper for intermediate and secondary English teachers. Everything here follows its own shape, the eleven standards, their exact weights, 88 four-option questions in 120 minutes, and the 50% pass mark.</p>' +
      '<div class="lic-chips"><span>88 questions</span><span>120 minutes</span><span>50% pass</span><span>11 standards</span></div>' +
      '</div>' +
      '<div class="lic-levels"><b>The three licence ranks</b>' +
      '<div class="lvl"><span>1</span><div><b>Practitioner</b><small>the first rank</small></div></div>' +
      '<div class="lvl"><span>2</span><div><b>Advanced</b><small>upgrade after meeting the conditions</small></div></div>' +
      '<div class="lvl"><span>3</span><div><b>Expert</b><small>the highest rank</small></div></div>' +
      '<p class="lic-note">ETEC sets the cut score for each rank, and the rank is decided on both the general educational test and this specialized paper, together with experience. A score here is a readiness check for the specialized paper, not a licence rank.</p>' +
      '<a class="lic-link" href="https://etec.gov.sa/en/eservices-catalogue/individual/p-0a5c5c09-d3a3-45d4-b98b-47895752ec60" target="_blank" rel="noopener">ETEC licence services ↗</a>' +
      '</div></div></section>';
  }

  function viewHome() {
    var p = loadP();

    var legend = DOMAINS.map(function (d) {
      return '<div class="leg-row"><span class="dot" style="background:' + DOM_COLOR[d.id] + '"></span>' +
        '<span class="leg-name">' + esc(d.en) + '</span>' +
        '<span class="leg-pct">' + d.w + '%</span></div>';
    }).join("");

    var stdHtml = STD.map(function (s) {
      var n = questionsFor(s.code).length;
      var pr = p.practice[s.code] || { seen: [], correct: 0 };
      var seen = pr.seen ? pr.seen.length : 0;
      var pc = seen ? pct(pr.correct || 0, seen) : null;
      var read = (p.guides || {})[s.code];
      var ms = mastery(s.code, p);
      return '<button class="std" data-std="' + s.code + '" type="button" style="--dom:' + DOM_COLOR[domOf(s.code)] + '">' +
        '<span class="std-top">' + (window.VIS ? window.VIS.glyph(s.code, 26) : "") +
        '<span class="std-code">' + s.code + '</span>' +
        '<span class="std-count">' + n + ' questions</span></span>' +
        '<h4>' + esc(s.en) + '</h4>' +
        '<span class="mastery"><i style="width:' + ms + '%"></i></span>' +
        '<span class="std-foot"><small>' + s.w + '% of the paper · ' + ms + '% mastered</small>' +
        (read ? '<span class="std-read">✓ guide read</span>' : '') +
        stdRing(pc) + '</span></button>';
    }).join("");

    var steps = [
      { n: "01", t: "Diagnose", d: "40 questions, no feedback until the end, broken down per standard.", h: "#/diagnostic" },
      { n: "02", t: "Learn", d: "The guide for your weakest standard: concepts, examples, traps.", h: "#/learn" },
      { n: "03", t: "Drill", d: "Questions on that standard with an explanation for every answer.", h: "#/practice" },
      { n: "04", t: "Rehearse", d: "88 questions, 120 minutes, then read every explanation.", h: "#/mock" }
    ];
    var stepsHtml = steps.map(function (st) {
      return '<a class="step" href="' + st.h + '"><span class="step-n">' + st.n + '</span>' +
        '<b>' + st.t + '</b><span>' + st.d + '</span></a>';
    }).join("");

    return '<div class="view view-home">' +
      '<section class="hero-panel">' +
      '<div class="hp-grain"></div><div class="hp-glow g1"></div><div class="hp-glow g2"></div>' +
      '<div class="hp-inner">' +
      '<div class="hp-copy">' +
      '<p class="eyebrow light">Professional licence · ETEC</p>' +
      '<h1>Pass the ETEC English licence exam with a plan, not guesswork.</h1>' +
      '<p class="lede light">Level 2 is for intermediate and secondary English teachers: 88 multiple-choice questions in 120 minutes, drawn from eleven standards. Train each standard, then rehearse the whole paper under the clock.</p>' +
      '<div class="hero-actions">' +
      '<a class="btn light" href="#/mock">Start a full mock</a>' +
      '<a class="btn outline-light" href="#/learn">Study the standards</a>' +
      '<a class="btn text-light" href="#/diagnostic">Take the diagnostic →</a>' +
      '</div>' +
      '<div class="hp-facts">' +
      '<div><b>88</b><span>Questions</span></div>' +
      '<div><b>120</b><span>Minutes</span></div>' +
      '<div><b>50%</b><span>Pass mark</span></div>' +
      '<div><b>11</b><span>Standards</span></div>' +
      '</div></div>' +
      '<div class="hp-visual">' + (window.VIS ? window.VIS.heroScene() : "") +
      '<div class="legend-dark">' + legend + '</div></div>' +
      '</div></section>' +

      '<div class="streak-strip">' +
      '<div class="ss-item"><b>' + (p.streak && p.streak.count ? p.streak.count : 0) + '</b><span>day streak</span></div>' +
      '<div class="ss-item"><b>' + (p.xp || 0) + '</b><span>points</span></div>' +
      '<div class="ss-item"><b>' + Object.keys(p.guides || {}).length + '/11</b><span>guides read</span></div>' +
      '<div class="ss-item"><b>' + Math.round(STD.reduce(function (a, s2) { return a + mastery(s2.code, p); }, 0) / 11) + '%</b><span>overall mastery</span></div>' +
      '</div>' +
      licenceBand() +
      '<section class="section rv"><div class="section-head"><div><p class="eyebrow">The route</p>' +
      '<h2>Four moves, in this order</h2></div>' +
      '<p>Diagnose first, then study what is weak, then drill, then rehearse the whole paper.</p></div>' +
      '<div class="steps">' + stepsHtml + '</div></section>' +

      '<section class="section rv"><div class="section-head"><div><p class="eyebrow">Four ways in</p><h2>Choose how you train</h2></div>' +
      (p.attempts.length ? '<p class="hint">Last attempt: ' + p.attempts[p.attempts.length - 1].correct + "/" + p.attempts[p.attempts.length - 1].total + '</p>' : "") +
      '</div>' +
      '<div class="modes">' +
      '<a class="mode lead-mode" href="#/learn"><span class="mode-tag">Study</span><h3>Learn the eleven standards</h3><p>A full teaching guide for each standard: the concepts, worked examples, the traps the exam sets, and a term list. Read the guide, then drill it the same day.</p>' +
      '<div class="mode-meta"><span>11 guides</span><span>Exam-focused</span></div></a>' +
      '<a class="mode" href="#/diagnostic"><span class="mode-tag">Diagnose</span><h3>40-question diagnostic</h3><p>A short paper sampled across all eleven standards. Finish it and see your accuracy standard by standard, so you know where to spend the next hour.</p>' +
      '<div class="mode-meta"><span>40 questions</span><span>40 minutes</span></div></a>' +
      '<a class="mode" href="#/practice"><span class="mode-tag">Drill</span><h3>Practice by standard</h3><p>One standard at a time, with instant feedback on every question: why the key is right, and why each distractor is not.</p>' +
      '<div class="mode-meta"><span>11 standards</span><span>Instant feedback</span></div></a>' +
      '<a class="mode" href="#/mock"><span class="mode-tag">Rehearse</span><h3>Full mock exam</h3><p>88 questions, 120 minutes, a navigator and flags. Exactly the shape of the real paper, scored against the 50% pass mark.</p>' +
      '<div class="mode-meta"><span>88 questions</span><span>120 minutes</span></div></a>' +
      '</div></section>' +

      '<section class="section rv"><div class="section-head"><div><p class="eyebrow">The paper</p><h2>Domains and their weight</h2></div><p>The share of the 88 questions that comes from each domain.</p></div>' +
      '<div class="stackbar">' + DOMAINS.map(function (d) {
        return '<i style="width:' + d.w + '%;background:' + DOM_COLOR[d.id] + '" title="' + esc(d.en) + ' ' + d.w + '%"></i>';
      }).join("") + '</div>' +
      '<div class="domains">' + DOMAINS.map(function (d) {
        return '<div class="domain-row"><div class="domain-name"><b>' + esc(d.en) + '</b><small>' + d.codes.join(" · ") + '</small></div>' +
          '<div class="bar"><i data-w="' + d.w + '" style="background:linear-gradient(90deg,' + DOM_COLOR[d.id] + ',rgba(255,255,255,.55))"></i></div>' +
          '<div class="domain-pct">' + d.w + '%</div></div>';
      }).join("") + '</div></section>' +

      '<section class="section rv"><div class="section-head"><div><h2>The eleven standards</h2></div><p>Pick any standard to drill it on its own.</p></div>' +
      '<div class="stds">' + stdHtml + '</div></section>' +

      '<p class="hint" style="margin-top:26px">' + QB.length + ' questions in the bank · all written for this site.</p>' +
      nextStepHTML(p) +
      '</div>';
  }

  function viewPractice() {
    var p = loadP();
    var cards = STD.map(function (s) {
      var n = questionsFor(s.code).length;
      var pr = p.practice[s.code] || { seen: [], correct: 0 };
      var seen = pr.seen ? pr.seen.length : 0;
      var accTxt = seen ? pct(pr.correct || 0, seen) + "%" : "—";
      return '<div class="std-wrap">' +
        '<button class="std" data-std="' + s.code + '" type="button">' +
        '<span class="std-top"><span class="std-code">' + s.code + '</span>' +
        '<span class="std-count">' + n + ' questions</span></span>' +
        '<h4>' + esc(s.en) + '</h4>' +
        '<small>Seen ' + seen + ' · accuracy ' + accTxt + '</small></button>' +
        '<a class="std-link" href="#/learn/' + s.code + '">Read the guide →</a></div>';
    }).join("");
    var acts = '<div class="act-strip big">' +
      '<a class="act-tile" href="#/cards/all"><span class="at-k">Flashcards</span><span class="at-v">every term, all 11 standards</span></a>' +
      '<a class="act-tile" href="#/match/all"><span class="at-k">Matching</span><span class="at-v">term to meaning, five at a time</span></a>' +
      '<a class="act-tile" href="#/order/6.9.2"><span class="at-k">Ordering</span><span class="at-v">stages, methods, sequences</span></a>' +
      '<a class="act-tile" href="#/timed"><span class="at-k">Timed drill</span><span class="at-v">any number, against a clock</span></a>' +
      '</div>';
    return '<div class="view"><p class="eyebrow">Drill</p>' +
      '<h1 class="title">' + t("practiceTitle") + '</h1>' +
      '<p class="lede">' + t("practiceSub") + ' A standard opens its whole bank; the timed drill on the <a class="inline-link" href="#/timed">timed drill page</a> takes any number of questions against a clock.</p>' +
      '<div class="section">' + acts + '</div>' +
      '<div class="section"><div class="section-head"><div><h2>One standard at a time</h2></div><p>Instant feedback on every answer, and the whole bank for that standard.</p></div>' +
      '<div class="stds">' + cards + '</div></div></div>';
  }

  /* ---------- runner ---------- */
  var run = null, tick = null;

  function startRun(opts) {
    var qs;
    if (opts.ids) {
      var map = {};
      QB.forEach(function (q) { map[q.id] = q; });
      qs = opts.ids.map(function (id) { return map[id]; }).filter(Boolean);
    } else if (opts.mix) {
      qs = mixQuestions(opts.count || 10);
    } else if (opts.std) {
      qs = opts.count ? sampleStd(opts.std, opts.count) : shuffle(questionsFor(opts.std));
    } else {
      qs = buildPaper(opts.count);
    }
    if (!qs.length) { toast(t("noQuestions")); return; }
    run = {
      mode: opts.mode || "practice",
      type: opts.type || "practice",
      std: opts.std || null,
      label: opts.label || "",
      qs: qs,
      answers: {},
      flags: {},
      idx: 0,
      startedAt: Date.now(),
      dur: opts.minutes ? opts.minutes * 60 : 0
    };
    if (run.mode === "test") persistSession();
    renderRun();
  }

  function mixQuestions(n) {
    var p = loadP();
    var touched = STD.filter(function (s) { return p.guides[s.code] || p.practice[s.code]; })
      .map(function (s) { return s.code; });
    var codes = touched.length >= 4 ? touched : null;
    return buildPaper(n, codes);
  }

  function persistSession() {
    if (!run || run.mode !== "test") return;
    saveS({
      type: run.type, std: run.std, label: run.label,
      ids: run.qs.map(function (q) { return q.id; }),
      answers: run.answers, flags: run.flags, idx: run.idx,
      startedAt: run.startedAt, dur: run.dur
    });
  }

  function resumeRun(s) {
    var map = {};
    QB.forEach(function (q) { map[q.id] = q; });
    var qs = (s.ids || []).map(function (id) { return map[id]; }).filter(Boolean);
    if (!qs.length) return false;
    run = {
      mode: "test", type: s.type || "mock", std: s.std || null, label: s.label || "",
      qs: qs, answers: s.answers || {}, flags: s.flags || {}, idx: s.idx || 0,
      startedAt: s.startedAt || Date.now(), dur: s.dur || 0
    };
    renderRun();
    return true;
  }

  function timeLeft() {
    if (!run || !run.dur) return null;
    return Math.max(0, Math.round(run.dur - (Date.now() - run.startedAt) / 1000));
  }

  function renderRun() {
    if (!run) { go("#/"); return; }
    var q = run.qs[run.idx];
    if (!q) { finishRun(); return; }
    var total = run.qs.length;
    var answered = Object.keys(run.answers).length;
    var isTest = run.mode === "test";
    var tl = timeLeft();
    var answeredNow = run.answers[q.id] != null;

    var timerHtml = isTest
      ? '<span class="timer" id="timer" role="timer" aria-live="off">' + (tl != null ? fmtTime(tl) : "") + '</span>'
      : '<span class="run-count">' + answered + " answered</span>";

    var head =
      '<div class="run-bar">' +
      '<div class="run-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      pct(run.idx + 1, total) + '" aria-label="Question progress"><div class="bar"><i id="runBar" style="width:' +
      pct(run.idx + 1, total) + '%"></i></div></div>' +
      '<span class="run-count">Question ' + (run.idx + 1) + " of " + total + '</span>' +
      timerHtml + '</div>';

    var opts = q.o.map(function (txt, i) {
      var cls = "opt", state = "";
      if (isTest) {
        if (answeredNow && run.answers[q.id] === i) { cls += " selected"; state = "true"; }
        else state = "false";
      } else if (answeredNow) {
        state = i === q.a ? "true" : "false";
        if (i === q.a) cls += " correct";
        else if (i === run.answers[q.id]) cls += " wrong";
        else cls += " dim";
      } else state = "false";
      return '<button class="' + cls + '" type="button" role="radio" aria-checked="' + state + '" data-opt="' + i + '"' +
        (answeredNow && !isTest ? " disabled" : "") + '>' +
        '<span class="key" aria-hidden="true">' + "ABCD"[i] + '</span><span class="txt">' + esc(txt) + '</span></button>';
    }).join("");

    var feedback = "";
    if (!isTest && answeredNow) {
      var ok = run.answers[q.id] === q.a;
      feedback = '<div class="explain" role="status" aria-live="polite">' +
        '<b class="verdict ' + (ok ? "ok" : "no") + '">' + (ok ? t("correct") : t("incorrect") + " · correct answer " + "ABCD"[q.a]) + '</b>' +
        esc(q.e) +
        '<a class="g-link" href="#/learn/' + q.s + '">Read the guide for this standard →</a>' +
        '</div>';
    } else if (!isTest) {
      feedback = '<div class="sr-live" role="status" aria-live="polite"></div>';
    }

    var navHtml = "";
    if (isTest) {
      var cells = run.qs.map(function (qq, i) {
        var c = "navcell";
        var st = [];
        if (run.answers[qq.id] != null) { c += " done"; st.push("answered"); } else st.push("not answered");
        if (run.flags[qq.id]) { c += " flag"; st.push("flagged"); }
        if (i === run.idx) c += " current";
        return '<button class="' + c + '" type="button" data-jump="' + i + '" aria-label="Question ' + (i + 1) + ", " + st.join(", ") +
          (i === run.idx ? ", current" : "") + '"' + (i === run.idx ? ' aria-current="true"' : "") + '>' + (i + 1) + '</button>';
      }).join("");
      navHtml = '<div class="section"><div class="section-head"><h2 style="font-size:16px">' + t("navigator") + '</h2></div>' +
        '<div class="navgrid">' + cells + '</div>' +
        '<div class="legend"><span><i style="background:var(--accent-soft);border-color:var(--accent-line)"></i>answered</span>' +
        '<span><i style="background:#fff"></i>not answered</span>' +
        '<span><i style="background:var(--warn);border-color:var(--warn)"></i>flagged</span></div></div>';
    }

    var flagBtn = isTest
      ? '<button class="btn ghost sm" type="button" id="flagBtn" aria-pressed="' + (run.flags[q.id] ? "true" : "false") + '">' +
        (run.flags[q.id] ? t("unflag") : t("flag")) + '</button>'
      : "";

    var foot =
      '<div class="qfoot">' +
      '<button class="btn ghost sm" type="button" id="prevBtn"' + (run.idx === 0 ? " disabled" : "") + '>' + t("prev") + '</button>' +
      flagBtn +
      '<span class="spacer"></span>' +
      (run.idx === total - 1
        ? '<button class="btn" type="button" id="nextBtn">' + (isTest ? t("submit") : t("finish")) + '</button>'
        : '<button class="btn" type="button" id="nextBtn">' + t("next") + '</button>') +
      '</div>';

    $("#app").innerHTML = '<div class="view runner">' + head +
      '<div class="qcard">' +
      '<div class="qmeta"><span class="chip">' + q.s + '</span>' +
      '<span class="chip plain">' + esc(stdName(q.s).split(",")[0]) + '</span>' +
      (isTest ? '<span class="chip plain">' + (answered ? answered + "/" + total + " answered" : "Not started") + '</span>' : "") +
      '</div>' +
      '<p class="qstem" id="qstem"><span class="qnum">' + (run.idx + 1) + '.</span>' + esc(q.q) + '</p>' +
      '<div class="options" role="radiogroup" aria-labelledby="qstem">' + opts + '</div>' +
      feedback +
      foot +
      '</div>' + navHtml + '</div>';

    headHeight();
    bindRun();
    if (isTest) startTick(); else stopTick();
  }

  function startTick() {
    stopTick();
    updateTimer();
    tick = setInterval(updateTimer, 1000);
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

  function updateTimer() {
    var el = document.getElementById("timer");
    if (!el || !run) return;
    var tl = timeLeft();
    if (tl == null) return;
    el.textContent = fmtTime(tl);
    el.classList.toggle("warn", tl <= 600 && tl > 120);
    el.classList.toggle("danger", tl <= 120);
    if (tl <= 0) {
      stopTick();
      toast(t("timeUp"));
      finishRun(true);
    }
  }

  function bindRun() {
    $$("#app [data-opt]").forEach(function (b) {
      b.addEventListener("click", function () { answer(parseInt(b.getAttribute("data-opt"), 10)); });
    });
    $$("#app [data-jump]").forEach(function (b) {
      b.addEventListener("click", function () { run.idx = parseInt(b.getAttribute("data-jump"), 10); persistSession(); renderRun(); });
    });
    var prev = $("#prevBtn"), next = $("#nextBtn"), flag = $("#flagBtn");
    if (prev) prev.addEventListener("click", function () {
      if (run.idx > 0) { run.idx--; persistSession(); renderRun(); }
    });
    if (next) next.addEventListener("click", function () {
      if (run.idx < run.qs.length - 1) { run.idx++; persistSession(); renderRun(); }
      else if (run.mode === "test") confirmSubmit();
      else finishRun();
    });
    if (flag) flag.addEventListener("click", function () {
      var q = run.qs[run.idx];
      if (run.flags[q.id]) delete run.flags[q.id]; else run.flags[q.id] = 1;
      persistSession(); renderRun();
    });
  }

  function answer(i) {
    var q = run.qs[run.idx];
    if (run.answers[q.id] != null && run.mode !== "test") return;
    run.answers[q.id] = i;
    if (run.mode === "practice") recordPractice(q, i);
    persistSession();
    renderRun();
  }

  function recordPractice(q, i) {
    var p = loadP();
    var pr = p.practice[q.s] || { seen: [], correct: 0 };
    if (pr.seen.indexOf(q.id) === -1) pr.seen.push(q.id);
    if (i === q.a) {
      pr.correct = (pr.correct || 0) + 1;
      if (p.wrong[q.id]) { delete p.wrong[q.id]; p.fixed = (p.fixed || 0) + 1; }
    } else {
      var w = p.wrong[q.id] || { n: 0, ts: 0 };
      w.n++; w.ts = Date.now();
      p.wrong[q.id] = w;
    }
    p.practice[q.s] = pr;
    saveP(p);
  }

  function confirmSubmit() {
    if (document.querySelector("dialog.sheet[open]")) return;
    var dlg = document.createElement("dialog");
    dlg.className = "sheet";
    var un = run.qs.length - Object.keys(run.answers).length;
    dlg.innerHTML = '<div class="sheet-body"><h3>Submit this paper?</h3>' +
      '<p>Unanswered questions are marked wrong. You can review the paper before submitting.' +
      (un ? ' <b>' + un + ' still unanswered.</b>' : '') + '</p>' +
      '<div class="sheet-actions"><button class="btn ghost" value="cancel" type="button">' + t("cancel") + '</button>' +
      '<button class="btn" value="ok" type="button">' + t("confirm") + '</button></div></div>';
    document.body.appendChild(dlg);
    dlg.showModal();
    dlg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.value === "ok") { dlg.close(); finishRun(); }
      else if (b.value === "cancel") dlg.close();
    });
    dlg.addEventListener("close", function () { dlg.remove(); });
  }

  function pushRun(p, entry) {
    p.runs = p.runs || [];
    p.runs.push(entry);
    if (p.runs.length > 80) p.runs = p.runs.slice(-80);
  }

  function finishRun(auto) {
    if (!run) { go("#/"); return; }
    stopTick();
    var perStd = {}, correct = 0;
    run.qs.forEach(function (q) {
      var st = perStd[q.s] || (perStd[q.s] = { t: 0, c: 0 });
      st.t++;
      if (run.answers[q.id] === q.a) { st.c++; correct++; }
    });
    var p = loadP();
    var secs = Math.round((Date.now() - run.startedAt) / 1000);

    if (run.mode === "test") {
      run.qs.forEach(function (q) {
        if (run.answers[q.id] != null && run.answers[q.id] !== q.a) {
          var w = p.wrong[q.id] || { n: 0, ts: 0 };
          w.n++; w.ts = Date.now();
          p.wrong[q.id] = w;
        }
      });
      var id = "a" + Date.now();
      var answers = {};
      run.qs.forEach(function (q) { if (run.answers[q.id] != null) answers[q.id] = run.answers[q.id]; });
      p.attempts.push({
        id: id, type: run.type, std: run.std || null, at: Date.now(),
        total: run.qs.length, correct: correct, perStd: perStd, secs: secs,
        ids: run.qs.map(function (q) { return q.id; }), answers: answers
      });
      pushRun(p, { type: run.type, std: run.std || null, total: run.qs.length, correct: correct, at: Date.now() });
      saveP(p);
      clearS();
      run = null;
      go("#/results/" + id);
    } else {
      pushRun(p, { type: run.type || "practice", std: run.std || (run.type === "drill" ? "mix" : null), total: run.qs.length, correct: correct, at: Date.now() });
      saveP(p);
      var summary = { type: "practice", std: run.std, total: run.qs.length, correct: correct, perStd: perStd, at: Date.now(), secs: secs };
      window.__lastPractice = summary;
      run = null;
      go("#/summary");
    }
  }

  /* ---------- results ---------- */
  var resFilter = "all";

  function ring(pc) {
    var r = 62, c = 2 * Math.PI * r, off = c * (1 - pc / 100);
    var col = pc >= 50 ? "var(--accent)" : "var(--bad)";
    return '<div class="score-ring"><svg viewBox="0 0 150 150" aria-hidden="true">' +
      '<circle cx="75" cy="75" r="' + r + '" fill="none" stroke="var(--line-2)" stroke-width="10"/>' +
      '<circle class="ring-anim" cx="75" cy="75" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" ' +
      'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" style="--c:' + c.toFixed(1) + ';--off:' + off.toFixed(1) + '"/></svg>' +
      '<div class="val">' + pc + '%<small>' + t("score") + '</small></div></div>';
  }

  function breakdownTable(perStd) {
    var rows = STD.filter(function (s) { return perStd[s.code]; }).map(function (s) {
      var d = perStd[s.code], pc = pct(d.c, d.t);
      var cls = pc < 50 ? "low" : pc < 75 ? "mid" : "";
      return '<tr><td><div class="std-cell"><span class="std-code">' + s.code + '</span>' +
        '<span>' + esc(s.en) + '</span></div></td>' +
        '<td class="num">' + d.c + "/" + d.t + '</td>' +
        '<td style="width:38%"><div class="mini-bar ' + cls + '"><i style="width:' + pc + '%"></i></div></td>' +
        '<td class="num">' + pc + '%</td></tr>';
    }).join("");
    return '<div class="tablewrap"><table class="breakdown"><thead><tr>' +
      '<th>' + t("standard") + '</th><th>' + t("correctN") + '</th><th></th><th>' + t("acc") + '</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function weakGuides(perStd) {
    var weak = STD.filter(function (s) {
      var d = perStd[s.code];
      return d && pct(d.c, d.t) < 75;
    }).slice(0, 4);
    if (!weak.length) return "";
    return '<div class="weak-guides"><b>Study what you missed</b>' +
      '<div class="row">' + weak.map(function (s) {
        return '<a class="gchip" href="#/learn/' + s.code + '"><span>' + s.code + '</span>' + esc(s.en.split(",")[0]) + ' →</a>';
      }).join("") + '</div></div>';
  }

  function paperReview(a) {
    if (!a.ids || !a.ids.length) {
      return '<div class="card pad"><p class="hint">This attempt was saved before the paper review existed, so its questions cannot be listed. Sit a new paper to review every item.</p></div>';
    }
    var map = {};
    QB.forEach(function (q) { map[q.id] = q; });
    var items = a.ids.map(function (id) { return map[id]; }).filter(Boolean);
    var wrongOnly = resFilter === "wrong";
    var shown = items.filter(function (q) { return !wrongOnly || a.answers[q.id] !== q.a; });
    var wrongCount = items.filter(function (q) { return a.answers[q.id] !== q.a; }).length;

    var cards = shown.map(function (q) {
      var given = a.answers[q.id];
      var opts = q.o.map(function (txt, j) {
        var cls = "opt";
        var tag = "";
        if (j === q.a) { cls += " correct"; tag = "answer"; }
        else if (j === given) { cls += " wrong"; tag = "yours"; }
        else cls += " dim";
        return '<div class="' + cls + '"><span class="key" aria-hidden="true">' + "ABCD"[j] + '</span>' +
          '<span class="txt">' + esc(txt) + '</span>' +
          (tag ? '<span class="opt-tag">' + tag + '</span>' : '') + '</div>';
      }).join("");
      return '<div class="card pad review-item">' +
        '<div class="qmeta"><span class="chip">' + q.s + '</span>' +
        '<span class="chip plain">Q' + (a.ids.indexOf(q.id) + 1) + '</span>' +
        '<span class="chip ' + (given === q.a ? "good" : given == null ? "plain" : "bad") + '">' +
        (given == null ? t("notAnswered") : given === q.a ? t("correct") : t("incorrect")) + '</span></div>' +
        '<p class="qstem" style="font-size:17px">' + esc(q.q) + '</p>' +
        '<div class="options">' + opts + '</div>' +
        '<div class="explain"><b class="verdict ok">' + t("explanation") + '</b>' + esc(q.e) + '</div>' +
        '<a class="g-link" href="#/learn/' + q.s + '">Read the guide for this standard →</a>' +
        '</div>';
    }).join("");

    return '<div class="review-head"><div class="row">' +
      '<button class="seg' + (wrongOnly ? "" : " on") + '" type="button" data-res-filter="all" aria-pressed="' + (!wrongOnly) + '">All ' + items.length + ' questions</button>' +
      '<button class="seg' + (wrongOnly ? " on" : "") + '" type="button" data-res-filter="wrong" aria-pressed="' + wrongOnly + '">Wrong only (' + wrongCount + ')</button>' +
      '</div></div>' +
      (shown.length ? '<div class="review-list">' + cards + '</div>' :
        '<div class="card pad"><p>Nothing wrong on this paper. Every item is still in the All tab.</p></div>');
  }

  function viewResults(id) {
    var p = loadP();
    var a = null;
    for (var i = p.attempts.length - 1; i >= 0; i--) if (p.attempts[i].id === id) { a = p.attempts[i]; break; }
    if (!a) {
      if (p.attempts.length) a = p.attempts[p.attempts.length - 1];
      else return '<div class="view"><div class="empty"><h3>' + t("noAttempts") + '</h3><p>Your diagnostic, practice and mock results appear here once you finish one.</p>' +
        '<p style="margin-top:18px"><a class="btn" href="#/mock">Start a full mock</a></p></div></div>';
    }
    var pc = pct(a.correct, a.total);
    var pass = pc >= 50;
    var typeLabel = a.type === "mock" ? "Mock" : a.type === "diag" ? "Diagnostic" : a.type === "timed" ? "Timed drill" : "Practice";
    var mins = Math.floor((a.secs || 0) / 60), secs = (a.secs || 0) % 60;
    return '<div class="view">' +
      '<p class="eyebrow">' + t("resultsTitle") + ' · ' + typeLabel + (a.std ? " · " + a.std : "") + '</p>' +
      '<h1 class="title">' + a.correct + " " + t("outOf") + " " + a.total + '</h1>' +
      '<div class="section"><div class="card result-hero">' + ring(pc) +
      '<div><span class="badge ' + (pass ? "pass" : "fail") + '">' + (pass ? t("passed") : t("notPassed")) + '</span>' +
      '<div class="result-stats">' +
      '<div><b>' + a.correct + "/" + a.total + '</b><span>' + t("score") + '</span></div>' +
      '<div><b>' + pc + '%</b><span>' + t("passMark") + ' 50%</span></div>' +
      '<div><b>' + mins + ":" + (secs < 10 ? "0" : "") + secs + '</b><span>' + t("timeUsed") + '</span></div>' +
      '</div></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>' + t("breakdown") + '</h2></div>' +
      '<div class="card pad">' + breakdownTable(a.perStd || {}) + '</div>' +
      weakGuides(a.perStd || {}) + '</div>' +
      '<div class="row" style="margin-top:24px">' +
      '<a class="btn" href="#/review">' + t("reviewMistakes") + '</a>' +
      '<a class="btn ghost" href="#/' + (a.type === "mock" ? "mock" : a.type === "diag" ? "diagnostic" : a.type === "timed" ? "timed" : "practice") + '">' + t("retry") + '</a>' +
      '<a class="btn quiet" href="#/">' + t("home") + '</a></div>' +
      '<div class="section" id="paperReview"><div class="section-head"><div><p class="eyebrow">After the score</p><h2>Review the paper</h2></div>' +
      '<p>Every question, your answer, and the reason the key is the key.</p></div>' +
      paperReview(a) + '</div>' +
      '</div>';
  }

  function viewSummary() {
    var s = window.__lastPractice;
    if (!s) return '<div class="view"><div class="empty"><h3>' + t("noAttempts") + '</h3><p>Finish a drill to see its summary.</p></div></div>';
    var pc = pct(s.correct, s.total);
    return '<div class="view"><p class="eyebrow">' + t("resultsTitle") + ' · Practice</p>' +
      '<h1 class="title">' + s.correct + " " + t("outOf") + " " + s.total + '</h1>' +
      '<div class="section"><div class="card result-hero">' + ring(pc) +
      '<div><span class="badge ' + (pc >= 50 ? "pass" : "fail") + '">' + (pc >= 50 ? t("passed") : t("notPassed")) + '</span>' +
      '<div class="result-stats"><div><b>' + s.correct + "/" + s.total + '</b><span>' + t("score") + '</span></div>' +
      '<div><b>' + pc + '%</b><span>' + t("acc") + '</span></div>' +
      '<div><b>' + fmtTime(s.secs || 0) + '</b><span>' + t("timeUsed") + '</span></div></div></div></div></div>' +
      '<div class="row" style="margin-top:24px"><a class="btn" href="#/practice">' + t("backToPractice") + '</a>' +
      '<a class="btn ghost" href="#/review">' + t("reviewMistakes") + '</a></div></div>';
  }

  function viewReview() {
    var p = loadP();
    var ids = Object.keys(p.wrong);
    if (!ids.length) {
      return '<div class="view"><p class="eyebrow">' + t("navReview") + '</p><h1 class="title">' + t("reviewTitle") + '</h1>' +
        '<div class="section"><div class="card empty"><h3>' + t("reviewEmpty") + '</h3><p>Wrong answers collect here automatically once you start practising, and each one clears when you answer it correctly.</p>' +
        '<p style="margin-top:18px"><a class="btn" href="#/practice">Start practising</a></p></div></div></div>';
    }
    var map = {};
    QB.forEach(function (q) { map[q.id] = q; });
    var items = ids.map(function (id) { return map[id]; }).filter(Boolean);
    var cards = items.map(function (q) {
      var opts = q.o.map(function (txt, j) {
        var cls = j === q.a ? "opt correct" : "opt dim";
        return '<div class="' + cls + '"><span class="key" aria-hidden="true">' + "ABCD"[j] + '</span><span class="txt">' + esc(txt) + '</span></div>';
      }).join("");
      return '<div class="card pad" style="margin-bottom:12px">' +
        '<div class="qmeta"><span class="chip">' + q.s + '</span>' +
        '<span class="chip plain">missed ×' + (p.wrong[q.id].n || 1) + '</span></div>' +
        '<p class="qstem" style="font-size:16.5px">' + esc(q.q) + '</p>' +
        '<div class="options" style="margin-top:14px">' + opts + '</div>' +
        '<div class="explain"><b class="verdict ok">' + t("explanation") + '</b>' + esc(q.e) + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn ghost sm" type="button" data-drill="' + q.id + '">' + t("drillOne") + '</button></div>' +
        '</div>';
    }).join("");
    return '<div class="view"><p class="eyebrow">' + t("navReview") + '</p>' +
      '<h1 class="title">' + t("reviewTitle") + '</h1><p class="lede">Every question you have answered wrongly, with the explanation. Clear one by drilling it correctly.</p>' +
      '<div class="section"><div class="row" style="margin-bottom:16px"><button class="btn" type="button" id="drillAll">' + t("drill") + ' (' + items.length + ')</button></div>' +
      cards + '</div></div>';
  }

  /* ---------- timed drill ---------- */
  function viewTimed() {
    var p = loadP();
    var opts = STD.map(function (s) {
      var n = questionsFor(s.code).length;
      var last = (p.runs || []).filter(function (r) { return r.std === s.code && r.type === "timed"; }).slice(-1)[0];
      return '<option value="' + s.code + '">' + s.code + ' · ' + s.en.slice(0, 46) + (s.en.length > 46 ? "…" : "") + ' (' + n + " q)" +
        (last ? " · last " + pct(last.correct, last.total) + "%" : "") + '</option>';
    }).join("");
    return '<div class="view"><p class="eyebrow">Drill</p>' +
      '<h1 class="title">Timed drill</h1>' +
      '<p class="lede">Any number of questions against a clock, drawn from one standard. This is how the study plan asks for "30 questions in 35 minutes": the paper is cut to size and the timer is real, so the score means something.</p>' +
      '<div class="section"><div class="card pad">' +
      '<div class="form-grid">' +
      '<label>Standard<select id="timedStd">' + opts + '</select></label>' +
      '<label>Questions<input id="timedCount" type="number" min="5" max="63" step="5" value="20" inputmode="numeric"></label>' +
      '<label>Minutes<input id="timedMins" type="number" min="5" max="120" step="1" value="22" inputmode="numeric"></label>' +
      '</div>' +
      '<p class="hint" style="margin-top:12px">Exam pace is 82 seconds a question, so 20 questions is 27 minutes at exam speed: 22 minutes is slightly harder than the real thing.</p>' +
      '<div class="row" style="margin-top:18px"><button class="btn" type="button" id="timedGo">Start the drill</button></div>' +
      '</div></div>' +
      '<div class="section"><div class="section-head"><div><h2>Recent timed drills</h2></div></div>' +
      recentRuns(p, "timed") + '</div></div>';
  }

  function recentRuns(p, type) {
    var runs = (p.runs || []).filter(function (r) { return r.type === type; }).slice(-8).reverse();
    if (!runs.length) return '<div class="card pad"><p class="hint">No ' + type + ' runs yet.</p></div>';
    return '<div class="progress-list">' + runs.map(function (r) {
      var d = new Date(r.at);
      return '<div class="attempt"><div><b>' + (r.std || "mixed") + ' · ' + r.total + ' questions</b>' +
        '<small>' + d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) + '</small></div>' +
        '<span class="score">' + pct(r.correct, r.total) + '%</span></div>';
    }).join("") + '</div>';
  }

  /* ---------- learn ---------- */
  function guideRead() { return loadP().guides || {}; }
  function markGuide(code) {
    var p = loadP(); p.guides = p.guides || {};
    if (!p.guides[code]) { p.guides[code] = Date.now(); saveP(p); }
  }

  function viewLearn() {
    var p = loadP();
    var read = guideRead();
    var done = 0;
    var cards = STD.map(function (s) {
      var g = (window.GUIDES || {})[s.code];
      var isRead = !!read[s.code];
      if (isRead) done++;
      var n = questionsFor(s.code).length;
      var sum = g ? g.lead : "";
      var ms = mastery(s.code, read);
      return '<a class="lcard' + (isRead ? " read" : "") + '" href="#/learn/' + s.code + '">' +
        '<span class="lcard-top">' + (window.VIS ? window.VIS.glyph(s.code, 30) : "") +
        '<span class="lcard-w">' + s.w + '%</span></span>' +
        '<h3>' + esc(s.en) + '</h3>' +
        '<p>' + esc(sum) + '</p>' +
        '<span class="mastery"><i style="width:' + ms + '%"></i></span>' +
        '<span class="lcard-foot">' + (g ? g.sections.length + " sections · " : "") +
        n + ' questions · ' + ms + '% mastered</span></a>';
    }).join("");
    return '<div class="view"><p class="eyebrow">Learn</p>' +
      '<h1 class="title">The eleven standards, taught</h1>' +
      '<p class="lede">Every standard on the paper, taught in full: what it covers, how the exam tests it, worked examples, the traps, and the terms you must know. Each guide ends with a drill on that standard, so reading and practice happen the same day.</p>' +
      '<div class="section"><div class="card pad learn-meter"><div><b>' + done + " / " + STD.length + '</b><span>guides read</span></div>' +
      '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="11" aria-valuenow="' + done + '" aria-label="Guides read"><i style="width:' + pct(done, STD.length) + '%"></i></div>' +
      '<a class="btn ghost sm" href="#/plan">Open the study plan</a></div></div>' +
      '<div class="section"><div class="lcards">' + cards + '</div></div></div>';
  }

  function viewGuide(code) {
    var s = STD_MAP[code], g = (window.GUIDES || {})[code];
    if (!s) return viewLearn();
    if (!g) return '<div class="view"><h1 class="title">' + esc(code) + '</h1><p class="lede">This guide is not written yet.</p></div>';
    var read = guideRead();
    var isRead = !!read[code];
    var idx = STD.map(function (x) { return x.code; }).indexOf(code);
    var prev = STD[idx - 1], next = STD[idx + 1];
    var n = questionsFor(code).length;

    var toc = g.sections.map(function (sec, i) {
      return '<button type="button" class="toc-link" data-sec="' + (i + 1) + '">' + esc(sec.h) + '</button>';
    }).join("");

    var secs = g.sections.map(function (sec, i) {
      var body = (sec.body || []).map(function (t1) { return "<p>" + esc(t1) + "</p>"; }).join("");
      var list = sec.list ? '<ul class="g-list">' + sec.list.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") + "</ul>" : "";
      var table = sec.table ? '<div class="tablewrap"><table class="g-table"><thead><tr>' +
        sec.table.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        sec.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div>" : "";
      var ex = sec.example ? '<div class="g-example"><span class="g-ex-label">Exam-style example</span>' +
        '<p class="g-ex-q">' + esc(sec.example.q) + "</p>" +
        '<p class="g-ex-a"><span class="g-tick">✓</span>' + esc(sec.example.a) + "</p>" +
        '<p class="g-ex-why">' + esc(sec.example.why) + "</p></div>" : "";
      return '<section class="g-sec" id="sec-' + (i + 1) + '"><h2><span class="g-num">' + (i + 1) + "</span>" + esc(sec.h) + "</h2>" +
        body + list + table + ex + "</section>";
    }).join("");

    var traps = g.traps && g.traps.length ? '<section class="g-sec g-traps"><h2><span class="g-num">!</span>Traps the exam sets</h2>' +
      '<ul class="g-list">' + g.traps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>" : "";

    var terms = g.terms && g.terms.length ? '<section class="g-sec g-terms"><h2><span class="g-num">≡</span>Terms you must know</h2>' +
      '<div class="terms">' + g.terms.map(function (x) {
        return '<div class="term"><b>' + esc(x.t) + "</b><span>" + esc(x.d) + "</span></div>";
      }).join("") + "</div></section>" : "";

    var words = (g.lead + " " + g.sections.map(function (x) {
      return (x.body || []).join(" ") + " " + (x.list || []).join(" ");
    }).join(" ")).split(/\s+/).length;
    var mins = Math.max(3, Math.round(words / 190));

    return '<div class="g-progress"><i id="gBar"></i></div>' +
      '<div class="view guide">' +
      '<div class="g-hero"><span class="g-hero-code">' + code + '</span>' +
      '<p class="eyebrow"><a href="#/learn">Learn</a> · ' + code + ' · ' + s.w + '% of the paper</p>' +
      '<h1 class="g-title">' + esc(s.en) + '</h1>' +
      '<p class="lede">' + esc(g.lead) + '</p>' +
      '<div class="g-meta"><span>' + g.sections.length + ' sections</span><span>' + mins + ' min read</span><span>' + n + ' questions</span>' +
      '<span>' + (isRead ? "✓ read" : "not marked as read") + '</span>' +
      '<button class="btn quiet sm" type="button" id="printGuide">Print</button></div></div>' +
      '<div class="g-visual">' + (window.DIAG && window.DIAG[DIAG_OF[code]] ? window.DIAG[DIAG_OF[code]]() : "") + '</div>' +
      '<div class="act-strip">' +
      '<a class="act-tile" href="#/cards/' + code + '"><span class="at-k">Flashcards</span><span class="at-v">' + ((g.terms || []).length) + ' terms</span></a>' +
      '<a class="act-tile" href="#/match/' + code + '"><span class="at-k">Matching</span><span class="at-v">5 pairs</span></a>' +
      '<a class="act-tile" href="#/order/' + code + '"><span class="at-k">Ordering</span><span class="at-v">sequence</span></a>' +
      '<a class="act-tile" href="#/drill/' + code + '/15"><span class="at-k">Drill</span><span class="at-v">15 questions</span></a>' +
      '</div>' +
      '<div class="g-layout"><aside class="g-toc"><b>Contents</b>' + toc +
      '<a href="#/practice/' + code + '" class="g-toc-cta">Start practice</a></aside>' +
      '<article class="g-body">' + secs + traps + terms +
      (window.ACT ? window.ACT.quickCheckHTML(code) : "") +
      '<div class="g-cta"><div><b>Now drill this standard</b>' +
      '<span>' + n + ' questions with an explanation for every answer.</span></div>' +
      '<a class="btn" href="#/practice/' + code + '">Start practice</a></div>' +
      '<div class="g-nav">' + (prev ? '<a class="btn quiet sm" href="#/learn/' + prev.code + '">← ' + prev.code + '</a>' : "<span></span>") +
      (next ? '<a class="btn quiet sm" href="#/learn/' + next.code + '">' + next.code + ' →</a>' : "<span></span>") + '</div>' +
      '</article></div></div>';
  }

  /* ---------- test intros ---------- */
  function introView(kind) {
    var isMock = kind === "mock";
    var s = loadS();
    var want = kind === "mock" ? "mock" : "diag";
    var canResume = s && s.type === want && s.ids && s.ids.length;
    var title = isMock ? t("mockTitle") : t("diagnosticTitle");
    var sub = isMock ? t("mockSub") : t("diagnosticSub");
    var body = isMock
      ? "The paper follows the real weighting: Language Pedagogy 45%, Instructional Design 19%, Theoretical Knowledge 15%, Linguistic Knowledge 21%. The timer starts when you begin."
      : "Answer all 40 questions. The score is broken down by standard at the end, which is the fastest way to find your weak spots. No feedback until you submit.";
    var weightRows = isMock ? DOMAINS.map(function (d) {
      return '<div class="domain-row"><div class="domain-name"><b>' + esc(d.en) + '</b><small>' +
        Math.round(88 * d.w / 100) + ' questions</small></div>' +
        '<div class="bar"><i style="width:' + d.w + '%"></i></div><div class="domain-pct">' + d.w + '%</div></div>';
    }).join("") : "";
    return '<div class="view"><p class="eyebrow">' + (isMock ? "Rehearse" : "Diagnose") + '</p>' +
      '<h1 class="title">' + title + '</h1><p class="lede">' + sub + '</p>' +
      '<div class="section"><div class="card pad"><p style="color:var(--ink-2);font-size:15px">' + body + '</p>' +
      (canResume ? '<div class="note warn" style="margin-top:16px">' + t("resumeNote") + '</div>' : "") +
      '<div class="row" style="margin-top:20px">' +
      (canResume ? '<button class="btn" type="button" id="resumeBtn">' + t("resume") + '</button><button class="btn ghost" type="button" id="freshBtn">' + t("discard") + '</button>'
        : '<button class="btn" type="button" id="beginBtn">' + t("begin") + '</button>') +
      '</div></div></div>' +
      (isMock ? '<div class="section"><div class="section-head"><h2>Domains and their weight</h2></div><div class="domains">' + weightRows + '</div></div>' : "") +
      '</div>';
  }

  /* ---------- study plan ---------- */
  function diagPerStd(p) {
    var d = p.attempts.filter(function (a) { return a.type === "diag"; }).slice(-1)[0];
    return d && d.perStd ? d.perStd : null;
  }

  function personalisedSessions(p) {
    var P = window.PLAN || {};
    var list = (P.sessions || []).slice();
    var acc = diagPerStd(p);
    if (acc) {
      var first = list.filter(function (s) { return s.id === "s01"; });
      var teaching = list.filter(function (s) { return s.phase === "build" && s.id !== "s01"; });
      var rest = list.filter(function (s) { return s.phase !== "build"; });
      var score = function (s) {
        var d = s.std ? acc[s.std] : null;
        return d ? pct(d.c, d.t) : 60;
      };
      teaching.sort(function (a, b) { return score(a) - score(b); });
      // trim repeats of standards already strong in the diagnostic
      var seen = {};
      teaching = teaching.filter(function (s) {
        var d = s.std ? acc[s.std] : null;
        var strong = d && pct(d.c, d.t) >= 80;
        if (!strong) return true;
        if (seen[s.std]) return false;
        seen[s.std] = 1;
        return true;
      });
      list = first.concat(teaching, rest);
    }
    return list;
  }

  function sprintSessions(list) {
    var keep = list.filter(function (s) {
      if (s.id === "s01") return false;
      if (s.phase === "build") return HEAVY.indexOf(s.std) !== -1;
      return ["s13", "s14", "s16", "s17", "s19", "s21"].indexOf(s.id) !== -1;
    });
    return keep.length ? keep : list;
  }

  function planLayout(p) {
    var start = (p.plan && p.plan.start) || todayISO();
    var exam = p.plan && p.plan.exam;
    var days = exam ? daysBetween(start, exam) : 21;
    if (days < 1) days = 1;
    var sessions = personalisedSessions(p);
    var sprint = days < 7;
    if (sprint) sessions = sprintSessions(sessions);
    var cap = Math.max(1, Math.ceil(sessions.length / days));
    var layout = [], i = 0;
    for (var d = 0; d < days && i < sessions.length; d++) {
      var bucket = sessions.slice(i, i + cap);
      i += bucket.length;
      layout.push({ day: d + 1, date: addDays(start, d), sessions: bucket });
    }
    return { start: start, exam: exam, days: days, sprint: sprint, cap: cap, layout: layout, total: sessions.length };
  }

  function taskKey(day, si, ti) { return "d" + day + "-" + si + "-" + ti; }

  function taskState(task, p, key) {
    if (p.plan && p.plan.ticks && p.plan.ticks[key]) return { done: true, manual: true, note: "ticked by hand" };
    var a = task.auto;
    if (!a || a.mode === "any") return { done: false, note: "" };
    if (a.type === "guide") {
      var ok = !!(p.guides || {})[a.std];
      return { done: ok, auto: true, note: ok ? "guide read" : "" };
    }
    if (a.type === "diag" || a.type === "mock") {
      var at = p.attempts.filter(function (x) { return x.type === a.type; });
      var best = at.length ? Math.max.apply(null, at.map(function (x) { return pct(x.correct, x.total); })) : null;
      return { done: !!at.length, auto: true, note: best == null ? "" : "best " + best + "%" };
    }
    if (a.type === "drill" || a.type === "timed") {
      var runs = (p.runs || []).filter(function (r) {
        var sameStd = a.std === "mix" ? (!r.std || r.std === "mix") : r.std === a.std;
        if (!sameStd) return false;
        if (a.type === "timed" && r.type !== "timed") return false;
        return r.total >= a.n;
      });
      var last = runs.slice(-1)[0];
      if (!last) return { done: false, note: "" };
      var acc = pct(last.correct, last.total);
      var done = a.acc ? acc >= a.acc : true;
      return { done: done, auto: true, note: "last " + acc + "% of " + last.total };
    }
    if (a.type === "review") {
      var left = Object.keys(p.wrong || {}).length;
      var fixed = p.fixed || 0;
      return { done: left === 0 && fixed > 0, auto: true, note: left ? left + " left" : fixed ? "clear" : "" };
    }
    return { done: false, note: "" };
  }

  function dayStats(day, p) {
    var done = 0, total = 0, mins = 0;
    day.sessions.forEach(function (s, si) {
      mins += s.mins || 0;
      var tasks = s.tasks.concat(s.noReview ? [] : [window.PLAN.reviewTask]);
      tasks.forEach(function (tk, ti) {
        total++;
        if (taskState(tk, p, taskKey(day.day, si, ti)).done) done++;
      });
    });
    return { done: done, total: total, mins: mins };
  }

  function renderDay(day, p, currentDay) {
    var st = dayStats(day, p);
    var complete = st.total > 0 && st.done === st.total;
    var isToday = day.day === currentDay;
    var inner = day.sessions.map(function (s, si) {
      var tasks = s.tasks.concat(s.noReview ? [] : [window.PLAN.reviewTask]);
      var rows = tasks.map(function (tk, ti) {
        var key = taskKey(day.day, si, ti);
        var ts = taskState(tk, p, key);
        return '<li class="task' + (ts.done ? " done" : "") + '">' +
          '<button class="tick" type="button" data-tick="' + key + '"' +
          ' aria-pressed="' + (ts.done ? "true" : "false") + '"' +
          ' aria-label="Mark day ' + day.day + ', task ' + (ti + 1) + ' complete: ' + esc(tk.label) + '"' +
          (ts.auto ? ' data-auto="1"' : "") + '>' + (ts.done ? "✓" : "") + '</button>' +
          '<a class="task-label" href="' + tk.href + '">' + esc(tk.label) + '</a>' +
          (ts.note ? '<span class="task-note">' + esc(ts.note) + '</span>' : "") +
          '</li>';
      }).join("");
      return '<div class="sess">' +
        (day.sessions.length > 1 ? '<p class="sess-title">' + esc(s.title) + '</p>' : "") +
        '<ul class="tasks">' + rows + '</ul></div>';
    }).join("");
    var gcode = (day.sessions.filter(function (s) { return s.std; })[0] || {}).std;
    return '<li class="tl-item' + (complete ? " done" : "") + (isToday ? " current" : "") + '" id="day-' + day.day + '">' +
      '<div class="tl-dot" aria-hidden="true">' + (complete ? "✓" : day.day) + '</div>' +
      '<div class="daycard">' +
      '<div class="day-head">' +
      '<div class="day-title">' + (gcode && window.VIS ? '<span class="day-glyph">' + window.VIS.glyph(gcode, 20) + '</span>' : "") +
      '<span class="day-date">Day ' + day.day + ' · ' + longDate(day.date) +
      (isToday ? '<span class="today-chip">Today</span>' : "") + '</span>' +
      '<b>' + esc(day.sessions.map(function (s) { return s.title; }).join(" + ")) + '</b></div>' +
      '<div class="day-meta"><span>' + minsTxt(st.mins) + '</span><span>' + st.done + "/" + st.total + ' tasks</span></div>' +
      '</div>' + inner + '</div></li>';
  }

  function renderPlaybook() {
    var pb = (window.PLAN || {}).playbook;
    if (!pb) return "";
    var items = pb.items.map(function (it) {
      var table = it.table ? '<div class="tablewrap"><table class="g-table"><thead><tr>' +
        it.table.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        it.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div>" : "";
      var bullets = it.bullets ? '<ul class="g-list">' + it.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "";
      var note = it.note ? '<p class="pb-note">' + esc(it.note) + "</p>" : "";
      var link = it.link ? '<a class="g-link" href="' + it.link.href + '" target="_blank" rel="noopener">' + esc(it.link.label) + " ↗</a>" : "";
      return '<article class="pb-item" id="playbook-' + it.id + '"><h3>' + esc(it.h) + '</h3>' +
        "<p>" + esc(it.body) + "</p>" + table + bullets + note + link + "</article>";
    }).join("");
    return '<section class="section playbook" id="playbook"><div class="section-head"><div><p class="eyebrow">Before the exam</p><h2>' + esc(pb.title) + '</h2></div>' +
      '<p>The clock, the order you answer in, and what to do when an item will not come.</p></div>' +
      '<div class="pb-grid">' + items + '</div></section>';
  }

  function viewPlan(anchor) {
    var p = loadP();
    p.plan = p.plan || {};
    if (!p.plan.start) { p.plan.start = todayISO(); saveP(p); }
    var L = planLayout(p);
    var currentDay = daysBetween(L.start, todayISO()) + 1;
    if (currentDay < 1) currentDay = 1;
    if (currentDay > L.layout.length) currentDay = L.layout.length;

    var totalTasks = 0, doneTasks = 0, totalMins = 0;
    L.layout.forEach(function (d) {
      var st = dayStats(d, p);
      totalTasks += st.total; doneTasks += st.done; totalMins += st.mins;
    });
    var pctDone = pct(doneTasks, totalTasks);

    var examDays = L.exam ? daysBetween(todayISO(), L.exam) : null;
    var examNote = "";
    if (examDays == null) examNote = "No exam date set, so the plan runs as its 21 days.";
    else if (examDays < 0) examNote = "Your exam date has passed. Set a new one and the plan re-packs.";
    else if (examDays === 0) examNote = "Your exam is today. Read the playbook and rest.";
    else if (examDays < 7) examNote = examDays + " days to the exam: sprint mode keeps the four heaviest standards and the mocks.";
    else if (examDays < 21) examNote = examDays + " days to the exam: " + L.cap + " sessions a day, so the days are longer.";
    else examNote = examDays + " days to the exam: one session a day, with catch-up room at the end.";

    var intro = (window.PLAN || {}).intro || "";
    var rules = ((window.PLAN || {}).rules || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");

    var phases = ((window.PLAN || {}).phases || []).map(function (ph) {
      var days = L.layout.filter(function (d) {
        return d.sessions[0] && d.sessions[0].phase === ph.id;
      });
      if (!days.length) return "";
      return '<section class="phase"><div class="phase-head"><h2>' + esc(ph.title) + '</h2><p>' + esc(ph.note) + '</p></div>' +
        '<ol class="timeline">' + days.map(function (d) { return renderDay(d, p, currentDay); }).join("") + '</ol></section>';
    }).join("");

    return '<div class="view plan-view"><p class="eyebrow">Study plan</p>' +
      '<h1 class="title">Your plan to the exam</h1>' +
      '<p class="lede">' + esc(intro) + '</p>' +
      '<div class="section"><div class="plan-hero">' +
      '<div class="plan-ring"><div class="score-ring small"><svg viewBox="0 0 150 150" aria-hidden="true">' +
      '<circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="10"/>' +
      '<circle cx="75" cy="75" r="62" fill="none" stroke="#e3c98a" stroke-width="10" stroke-linecap="round" stroke-dasharray="' +
      (2 * Math.PI * 62).toFixed(1) + '" stroke-dashoffset="' + (2 * Math.PI * 62 * (1 - pctDone / 100)).toFixed(1) + '"/></svg>' +
      '<div class="val">' + pctDone + '%<small>done</small></div></div></div>' +
      '<div class="plan-facts">' +
      '<div><b>' + doneTasks + "/" + totalTasks + '</b><span>tasks done</span></div>' +
      '<div><b>' + L.layout.length + '</b><span>days</span></div>' +
      '<div><b>' + (L.sprint ? "Sprint" : L.cap + "/day") + '</b><span>load</span></div>' +
      '<div><b>' + minsTxt(Math.round(totalMins / Math.max(1, L.layout.length))) + '</b><span>average day</span></div>' +
      '</div>' +
      '<div class="plan-controls">' +
      '<label class="date-field">Exam date<input type="date" id="examDate" value="' + (L.exam || "") + '"></label>' +
      '<button class="btn light sm" type="button" id="goToday">Continue today</button>' +
      '<button class="btn outline-light sm" type="button" id="reflow">Reschedule from today</button>' +
      '</div></div>' +
      '<p class="plan-note">' + esc(examNote) + '</p>' +
      '<ul class="g-list plan-rules">' + rules + '</ul>' +
      '</div>' +
      phases +
      renderPlaybook() +
      '</div>';
  }

  /* ---------- progress ---------- */
  function viewProgress() {
    var p = loadP();
    var mocks = p.attempts.filter(function (a) { return a.type === "mock"; });
    var best = mocks.length ? Math.max.apply(null, mocks.map(function (a) { return pct(a.correct, a.total); })) : null;
    var agg = {};
    p.attempts.forEach(function (a) {
      Object.keys(a.perStd || {}).forEach(function (code) {
        var s = agg[code] || (agg[code] = { t: 0, c: 0 });
        s.t += a.perStd[code].t; s.c += a.perStd[code].c;
      });
    });
    var weak = null;
    Object.keys(agg).forEach(function (code) {
      if (agg[code].t < 3) return;
      var pc = pct(agg[code].c, agg[code].t);
      if (!weak || pc < weak.pc) weak = { code: code, pc: pc };
    });
    var answeredQ = 0;
    Object.keys(p.practice).forEach(function (k) { answeredQ += (p.practice[k].seen || []).length; });

    var rows = STD.map(function (s) {
      var d = agg[s.code];
      if (!d) return '<tr><td><div class="std-cell"><span class="std-code">' + s.code + '</span><span>' + esc(s.en) + '</span></div></td><td class="num">—</td><td></td><td class="num">—</td></tr>';
      var pc = pct(d.c, d.t);
      var cls = pc < 50 ? "low" : pc < 75 ? "mid" : "";
      return '<tr><td><div class="std-cell"><span class="std-code">' + s.code + '</span><span>' + esc(s.en) + '</span></div></td>' +
        '<td class="num">' + d.c + "/" + d.t + '</td>' +
        '<td style="width:34%"><div class="mini-bar ' + cls + '"><i style="width:' + pc + '%"></i></div></td>' +
        '<td class="num">' + pc + '%</td></tr>';
    }).join("");

    var attempts = p.attempts.slice().reverse().slice(0, 12).map(function (a) {
      var d = new Date(a.at);
      var label = a.type === "mock" ? "Mock" : a.type === "diag" ? "Diagnostic" : a.type === "timed" ? "Timed · " + (a.std || "") : "Practice" + (a.std ? " · " + a.std : "");
      var date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
      return '<div class="attempt"><div><b>' + label + '</b><small>' + date + " · " + fmtTime(a.secs || 0) + '</small></div>' +
        '<span class="score">' + pct(a.correct, a.total) + '%</span>' +
        '<a class="btn quiet sm" href="#/results/' + a.id + '">Open</a></div>';
    }).join("");

    return '<div class="view"><p class="eyebrow">Progress</p>' +
      '<h1 class="title">' + t("progressTitle") + '</h1><p class="lede">' + t("progressSub") + '</p>' +
      '<div class="section"><div class="card pad"><div class="result-stats">' +
      '<div><b>' + p.attempts.length + '</b><span>' + t("attempts") + '</span></div>' +
      '<div><b>' + (best == null ? "—" : best + "%") + '</b><span>' + t("bestMock") + '</span></div>' +
      '<div><b>' + (weak ? weak.code : "—") + '</b><span>' + t("weakest") + '</span></div>' +
      '<div><b>' + answeredQ + '</b><span>' + t("questionsDone") + '</span></div>' +
      '<div><b>' + Object.keys(p.guides || {}).length + '/11</b><span>guides read</span></div>' +
      '</div></div></div>' +
      '<div class="section"><div class="section-head"><h2>' + t("perStd") + '</h2></div>' +
      '<div class="card pad"><div class="tablewrap"><table class="breakdown"><thead><tr><th>' + t("standard") + '</th><th>' + t("correctN") + '</th><th></th><th>' + t("acc") + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>' + t("attempts") + '</h2></div>' +
      (attempts ? '<div class="progress-list">' + attempts + '</div>' : '<div class="card empty"><h3>' + t("noAttempts") + '</h3><p>Your diagnostic, drills and mocks appear here.</p></div>') +
      '</div>' +
      '<div class="section"><div class="section-head"><div><h2>Keep your progress</h2></div><p>Everything lives in this browser. Export it to move to another device, or to keep it before clearing browser data.</p></div>' +
      '<div class="card pad"><div class="row">' +
      '<button class="btn ghost sm" type="button" id="exportBtn">Export progress</button>' +
      '<button class="btn ghost sm" type="button" id="importBtn">Import progress</button>' +
      '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
      '<button class="btn quiet sm" type="button" id="resetBtn">' + t("reset") + '</button>' +
      '</div><p class="hint" style="margin-top:10px">The export is a small JSON file with your attempts, mistakes, guides and plan ticks. Nothing leaves this browser unless you save that file.</p></div></div>' +
      '</div>';
  }

  function exportProgress() {
    var p = loadP();
    var blob = new Blob([JSON.stringify(p, null, 1)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "etec-english-l2-progress-" + todayISO() + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast("Progress exported");
  }

  function importProgress(file) {
    var fr = new FileReader();
    fr.onload = function () {
      var data;
      try { data = JSON.parse(String(fr.result)); } catch (e) { toast("That file is not a progress export"); return; }
      if (!data || !Array.isArray(data.attempts)) { toast("That file is not a progress export"); return; }
      askDialog("Import this progress?", "It replaces the attempts, mistakes, guides and plan ticks stored in this browser. There is no undo.", "Import", function () {
        var p = blank();
        p.attempts = data.attempts || [];
        p.wrong = data.wrong || {};
        p.practice = data.practice || {};
        p.guides = data.guides || {};
        p.runs = data.runs || [];
        p.plan = data.plan || { start: null, exam: null, ticks: {} };
        p.plan.ticks = p.plan.ticks || {};
        saveP(p);
        render();
        toast("Progress imported");
      });
    };
    fr.readAsText(file);
  }

  function askDialog(title, body, okLabel, onOk) {
    if (document.querySelector("dialog.sheet[open]")) return;
    var dlg = document.createElement("dialog");
    dlg.className = "sheet";
    dlg.innerHTML = '<div class="sheet-body"><h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' +
      '<div class="sheet-actions"><button class="btn ghost" value="cancel" type="button">Cancel</button>' +
      '<button class="btn" value="ok" type="button">' + esc(okLabel) + '</button></div></div>';
    document.body.appendChild(dlg);
    dlg.showModal();
    dlg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.value === "ok") { dlg.close(); onOk(); } else dlg.close();
    });
    dlg.addEventListener("close", function () { dlg.remove(); });
  }

  /* ---------- 404 ---------- */
  function view404() {
    return '<div class="view"><p class="eyebrow">404</p>' +
      '<h1 class="title">That page is not here</h1>' +
      '<p class="lede">The link may be old, or a typo. Everything on the site is reachable from these:</p>' +
      '<div class="section"><div class="modes">' +
      '<a class="mode" href="#/"><span class="mode-tag">Start</span><h3>Home</h3><p>The paper, the standards, and the four ways in.</p></a>' +
      '<a class="mode" href="#/learn"><span class="mode-tag">Learn</span><h3>The eleven guides</h3><p>Every standard taught in full, with worked examples.</p></a>' +
      '<a class="mode" href="#/plan"><span class="mode-tag">Plan</span><h3>The study plan</h3><p>Sessions, exam date and the exam-day playbook.</p></a>' +
      '<a class="mode" href="#/progress"><span class="mode-tag">Progress</span><h3>Your progress</h3><p>Attempts, accuracy by standard, export and import.</p></a>' +
      '</div></div></div>';
  }

  /* ---------- render ---------- */
  function render() {
    $$("dialog.sheet").forEach(function (d) { try { if (d.open) d.close(); d.remove(); } catch (e) {} });
    var r = parse();
    var app = $("#app");
    if (!(r.name === "practice" && r.p[0]) && r.name !== "summary") {
      if (run && run.mode === "test") persistSession();
      stopTick();
      run = null;
    }
    setActiveNav(r.name);

    if (r.name === "home") { app.innerHTML = viewHome(); }
    else if (r.name === "practice") {
      if (r.p[0] && STD_MAP[r.p[0]]) { startRun({ mode: "practice", type: "practice", std: r.p[0] }); return; }
      app.innerHTML = viewPractice();
    }
    else if (r.name === "drill") {
      var code = r.p[0], n = parseInt(r.p[1] || "10", 10);
      if (code === "mix") { startRun({ mode: "practice", type: "drill", mix: true, count: n }); return; }
      if (STD_MAP[code]) { startRun({ mode: "practice", type: "drill", std: code, count: n }); return; }
      app.innerHTML = view404();
    }
    else if (r.name === "timed") {
      if (r.p[0] && STD_MAP[r.p[0]]) {
        startRun({ mode: "test", type: "timed", std: r.p[0], count: parseInt(r.p[1] || "20", 10), minutes: parseInt(r.p[2] || "22", 10) });
        return;
      }
      app.innerHTML = viewTimed();
    }
    else if (r.name === "cards") { app.innerHTML = viewCards(r.p[0] || "all"); }
    else if (r.name === "match") { app.innerHTML = viewMatch(r.p[0] || "all"); }
    else if (r.name === "order") { app.innerHTML = viewOrder(r.p[0] || "6.9.2"); }
    else if (r.name === "mock" || r.name === "diagnostic") { app.innerHTML = introView(r.name); }
    else if (r.name === "results") { app.innerHTML = viewResults(r.p[0]); }
    else if (r.name === "summary") { app.innerHTML = viewSummary(); }
    else if (r.name === "review") { app.innerHTML = viewReview(); }
    else if (r.name === "progress") { app.innerHTML = viewProgress(); }
    else if (r.name === "learn") {
      if (r.p[0] && STD_MAP[r.p[0]]) app.innerHTML = viewGuide(r.p[0]);
      else if (r.p[0]) app.innerHTML = view404();
      else app.innerHTML = viewLearn();
    }
    else if (r.name === "plan") { app.innerHTML = viewPlan(r.p[0]); }
    else { app.innerHTML = view404(); }

    requestAnimationFrame(function () {
      $$("#app .bar i[data-w]").forEach(function (el) { el.style.width = el.getAttribute("data-w") + "%"; });
      revealOn();
    });
    headHeight();
    bindView();

    if (r.name === "plan" && r.p[0]) {
      var target = document.getElementById(r.p[0] === "playbook" ? "playbook" : "playbook-" + r.p[0].replace(/^playbook-/, ""));
      if (target) setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    }
  }

  function revealOn() {
    var els = $$("#app .rv, #app .section");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (e) { if (!e.classList.contains("in")) io.observe(e); });
  }

  function bindView() {
    $$("#app .std").forEach(function (b) {
      b.addEventListener("click", function () { go("#/practice/" + b.getAttribute("data-std")); });
    });
    var begin = $("#beginBtn"), resume = $("#resumeBtn"), fresh = $("#freshBtn");
    var kind = parse().name;
    if (begin) begin.addEventListener("click", function () {
      if (kind === "mock") startRun({ mode: "test", type: "mock", count: 88, minutes: 120, label: "mock" });
      else startRun({ mode: "test", type: "diag", count: 40, minutes: 40, label: "diag" });
    });
    if (resume) resume.addEventListener("click", function () {
      var s = loadS();
      if (s && resumeRun(s)) toast("Attempt restored"); else go("#/" + kind);
    });
    if (fresh) fresh.addEventListener("click", function () {
      clearS();
      if (kind === "mock") startRun({ mode: "test", type: "mock", count: 88, minutes: 120, label: "mock" });
      else startRun({ mode: "test", type: "diag", count: 40, minutes: 40, label: "diag" });
    });
    var drillAll = $("#drillAll");
    if (drillAll) drillAll.addEventListener("click", function () {
      var p = loadP();
      var ids = Object.keys(p.wrong);
      if (ids.length) startRun({ mode: "practice", type: "practice", ids: ids });
    });
    $$("#app [data-drill]").forEach(function (b) {
      b.addEventListener("click", function () {
        startRun({ mode: "practice", type: "practice", ids: [b.getAttribute("data-drill")] });
      });
    });
    $$("#app [data-res-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        resFilter = b.getAttribute("data-res-filter");
        render();
        var pr = document.getElementById("paperReview");
        if (pr) pr.scrollIntoView({ block: "start" });
      });
    });
    var printG = $("#printGuide");
    if (printG) printG.addEventListener("click", function () { window.print(); });
    $$("#app .toc-link").forEach(function (b) {
      b.addEventListener("click", function () {
        var el = document.getElementById("sec-" + b.getAttribute("data-sec"));
        if (el) scrollToEl(el);
      });
    });
    $$("#app [data-tick]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("data-auto") === "1" && b.getAttribute("aria-pressed") === "true") {
          toast("This task ticks itself when you finish it.");
          return;
        }
        var p = loadP();
        p.plan = p.plan || {}; p.plan.ticks = p.plan.ticks || {};
        var k = b.getAttribute("data-tick");
        if (p.plan.ticks[k]) delete p.plan.ticks[k]; else p.plan.ticks[k] = Date.now();
        saveP(p);
        render();
      });
    });
    var timedGo = $("#timedGo");
    if (timedGo) timedGo.addEventListener("click", function () {
      var std = $("#timedStd").value;
      var n = Math.max(5, Math.min(63, parseInt($("#timedCount").value, 10) || 20));
      var m = Math.max(5, Math.min(120, parseInt($("#timedMins").value, 10) || 22));
      go("#/timed/" + std + "/" + n + "/" + m);
    });
    var examDate = $("#examDate");
    if (examDate) examDate.addEventListener("change", function () {
      var p = loadP();
      p.plan = p.plan || {};
      p.plan.exam = examDate.value || null;
      if (!p.plan.start) p.plan.start = todayISO();
      saveP(p);
      render();
      toast(examDate.value ? "Exam date saved" : "Exam date cleared");
    });
    var goToday = $("#goToday");
    if (goToday) goToday.addEventListener("click", function () {
      var p = loadP();
      var L = planLayout(p);
      var cd = Math.min(L.layout.length, Math.max(1, daysBetween(L.start, todayISO()) + 1));
      var el = document.getElementById("day-" + cd);
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 1600); }
    });
    var reflow = $("#reflow");
    if (reflow) reflow.addEventListener("click", function () {
      askDialog("Reschedule from today?", "The plan restarts today and re-packs the sessions you have not finished into the days left before your exam. Ticked and completed work stays recorded.", "Reschedule", function () {
        var p = loadP();
        p.plan = p.plan || {};
        p.plan.start = todayISO();
        saveP(p);
        render();
        toast("Plan rescheduled");
      });
    });
    var exportBtn = $("#exportBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportProgress);
    var importBtn = $("#importBtn"), importFile = $("#importFile");
    if (importBtn && importFile) {
      importBtn.addEventListener("click", function () { importFile.click(); });
      importFile.addEventListener("change", function () {
        if (importFile.files && importFile.files[0]) importProgress(importFile.files[0]);
      });
    }
    var reset = $("#resetBtn");
    if (reset) reset.addEventListener("click", function () {
      askDialog("Reset all progress?", "This clears every attempt, score and mistake stored in this browser. It cannot be undone.", "Reset", function () {
        saveP(blank()); clearS(); render(); toast("Progress cleared");
      });
    });
    if (window.ACT) {
      window.ACT.bindCards();
      window.ACT.bindMatch();
      window.ACT.bindOrder();
      window.ACT.bindQuickCheck();
    }
    bindVisuals();
    var gb = $("#gBar");
    if (gb) {
      var art = $("#app .guide");
      var onScroll = function () {
        if (!art) return;
        var top = art.getBoundingClientRect().top + window.scrollY - 80;
        var h = art.offsetHeight;
        var seen = Math.min(1, Math.max(0, (window.scrollY - top) / Math.max(1, h - 200)));
        gb.style.width = Math.round(seen * 100) + "%";
        if (seen > 0.85) markGuide(parse().p[0]);
      };
      if (window.__gScroll) window.removeEventListener("scroll", window.__gScroll);
      window.__gScroll = onScroll;
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------- activity views ---------- */
  function actTitle(code) {
    return code === "all" ? "All eleven standards" : code + " · " + stdName(code);
  }
  function backLink(code) {
    return code === "all" ? '<a class="btn quiet sm" href="#/practice">All activities</a>'
      : '<a class="btn quiet sm" href="#/learn/' + code + '">Back to the ' + code + ' guide</a>';
  }

  function viewCards(code) {
    var n = code === "all" ? 0 : ((window.GUIDES || {})[code] || {}).terms;
    return '<div class="view"><p class="eyebrow">Flashcards</p>' +
      '<h1 class="title">' + esc(actTitle(code)) + '</h1>' +
      '<p class="lede">Tap a card to turn it over. Say the term out loud before you turn it: retrieval is the part that makes it stick. Mark the ones you know and the deck moves on.</p>' +
      '<div class="section">' + (window.ACT ? window.ACT.cardsHTML(code) : "") + '</div>' +
      '<div class="row">' + backLink(code) +
      '<a class="btn ghost sm" href="#/match/' + code + '">Match these terms</a>' +
      '<a class="btn ghost sm" href="#/order/' + (code === "all" ? "6.9.2" : code) + '">Order a sequence</a></div>' +
      '</div>';
  }

  function viewMatch(code) {
    return '<div class="view"><p class="eyebrow">Matching</p>' +
      '<h1 class="title">' + esc(actTitle(code)) + '</h1>' +
      '<p class="lede">Five terms, five meanings, shuffled. Tap a term, then its meaning. Wrong pairs cost you a try, not a mark.</p>' +
      '<div class="section">' + (window.ACT ? window.ACT.matchHTML(code) : "") + '</div>' +
      '<div class="row">' + backLink(code) +
      '<a class="btn ghost sm" href="#/cards/' + code + '">Study the cards first</a></div>' +
      '</div>';
  }

  function viewOrder(code) {
    var sets = window.ACT ? window.ACT.ORDERS : {};
    var picker = Object.keys(sets).map(function (c) {
      return '<a class="seg' + (c === code ? " on" : "") + '" href="#/order/' + c + '">' + c + '</a>';
    }).join("");
    return '<div class="view"><p class="eyebrow">Ordering</p>' +
      '<h1 class="title">' + esc(code + " · " + stdName(code)) + '</h1>' +
      '<p class="lede">Sequencing is half of what the paper tests: lesson stages, methods in history, the steps of a test. Drag the items, or use the arrows, then check.</p>' +
      '<div class="row" style="margin-bottom:18px">' + picker + '</div>' +
      '<div class="section">' + (window.ACT ? window.ACT.orderHTML(code) : "") + '</div>' +
      '<div class="row">' + backLink(code) +
      '<a class="btn ghost sm" href="#/cards/' + code + '">Flashcards for this standard</a></div>' +
      '</div>';
  }

  /* ---------- diagram interactivity ---------- */
  var SKILL_NOTES = [
    "Listening: gist first, then detail. The exam asks which purpose a task trains, not whether it is fun.",
    "Speaking: fluency before accuracy in the task itself, correction after it. Interrupting production kills it.",
    "Writing: plan, draft, revise. The key usually names the stage the teacher is working on, not the final product.",
    "Reading: skim for gist, scan for detail, then infer. Three different items, three different instructions."
  ];

  function scrollToEl(el) {
    var y0 = window.scrollY;
    try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { el.scrollIntoView(); }
    setTimeout(function () {
      if (Math.abs(window.scrollY - y0) < 24) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 92, behavior: "auto" });
      }
    }, 320);
  }

  function bindVisuals() {
    var paths = $$("#app .diag-skills .wheel path");
    var note = document.getElementById("skillsNote");
    function pick(i) {
      if (note) note.textContent = SKILL_NOTES[i];
      $$("#app .diag-skills [data-seg]").forEach(function (el) {
        el.classList.toggle("on", el.getAttribute("data-seg") === String(i));
      });
      paths.forEach(function (p2, k) { p2.classList.toggle("on", k === i); });
    }
    $$("#app .diag-skills [data-seg]").forEach(function (el) {
      el.addEventListener("click", function () { pick(+el.getAttribute("data-seg")); });
    });
    paths.forEach(function (p2, k) { p2.addEventListener("click", function () { pick(k); }); });

    $$("#app [data-phon]").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#app [data-phon]").forEach(function (x) { x.classList.toggle("on", x === b); });
        var only = b.getAttribute("data-phon") === "pairs";
        $$("#app .diag-phon .ph").forEach(function (g) {
          g.classList.toggle("dim", only && g.getAttribute("data-voiced") !== "pair");
        });
      });
    });

    var tr = document.getElementById("tenseRange");
    if (tr) {
      var marker = document.getElementById("tenseMarker");
      var out = document.getElementById("tenseOut");
      var move = function () {
        var v = +tr.value;
        var x = 40 + (v / 100) * 640;
        if (marker) marker.innerHTML = '<line x1="' + x + '" y1="150" x2="' + x + '" y2="196" stroke="#0a5c4c" stroke-width="2"/>' +
          '<circle cx="' + x + '" cy="196" r="5" fill="#0a5c4c"/>';
        if (out) out.textContent = v < 40 ? "past" : v > 60 ? "future" : "now";
      };
      tr.addEventListener("input", move);
      move();
    }
  }

  /* ---------- bridge for the activity engine ---------- */
  window.APP = {
    loadP: loadP, saveP: saveP, toast: toast, go: go,
    cardKnown: function (code, term) {
      var p = loadP();
      p.skills = p.skills || { cards: {}, decks: {}, matches: {}, orders: {} };
      p.skills.cards[code] = (p.skills.cards[code] || 0) + 1;
      saveP(p);
    },
    finishDeck: function (code, n) {
      var p = loadP();
      p.skills = p.skills || { cards: {}, decks: {}, matches: {}, orders: {} };
      p.skills.decks[code] = { n: n, at: Date.now() };
      saveP(p);
      award(40);
    },
    finishMatch: function (code, tries, n) {
      var p = loadP();
      p.skills = p.skills || { cards: {}, decks: {}, matches: {}, orders: {} };
      p.skills.matches[code] = { tries: tries, n: n, at: Date.now() };
      saveP(p);
      award(35, "Matched in " + tries + " tries");
    },
    finishOrder: function (code) {
      var p = loadP();
      p.skills = p.skills || { cards: {}, decks: {}, matches: {}, orders: {} };
      p.skills.orders[code] = { at: Date.now() };
      saveP(p);
      award(30);
    },
    quickAnswer: function (qid, ok) {
      var p = loadP();
      var q = null;
      QB.forEach(function (x) { if (x.id === qid) q = x; });
      if (!q) return;
      if (ok) { delete p.wrong[qid]; }
      else { var w = p.wrong[qid] || { n: 0, ts: 0 }; w.n++; w.ts = Date.now(); p.wrong[qid] = w; }
      p.xp = (p.xp || 0) + (ok ? 6 : 2);
      touchStreak(p);
      saveP(p);
    }
  };

  /* ---------- boot ---------- */
  function init() {
    headHeight();
    buildBottomNav();
    window.addEventListener("hashchange", function () { window.scrollTo(0, 0); render(); });
    document.addEventListener("keydown", function (e) {
      if (!run || e.target.matches("input,textarea,select")) return;
      var k = e.key;
      if (["1", "2", "3", "4"].indexOf(k) !== -1) answer(parseInt(k, 10) - 1);
      else if (k === "ArrowRight") { if (run.idx < run.qs.length - 1) { run.idx++; persistSession(); renderRun(); } }
      else if (k === "ArrowLeft") { if (run.idx > 0) { run.idx--; persistSession(); renderRun(); } }
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
