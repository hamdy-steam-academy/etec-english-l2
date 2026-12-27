/* ETEC English Level 2 — practice app */
(function () {
  "use strict";

  var QB = (window.QB || []).slice();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- exam structure ---------- */
  var DOMAINS = [
    { id: "ped", en: "Language Pedagogy", ar: "التربية اللغوية", w: 45, codes: ["6.9.1", "6.9.2", "6.9.3", "6.9.4"] },
    { id: "des", en: "Instructional Design", ar: "التصميم التعليمي", w: 19, codes: ["6.9.5", "6.9.6", "6.9.7"] },
    { id: "the", en: "Theoretical Knowledge and Application", ar: "المعرفة النظرية وتطبيقها", w: 15, codes: ["6.9.8", "6.9.9"] },
    { id: "lin", en: "Linguistic Knowledge", ar: "المعرفة اللغوية", w: 21, codes: ["6.9.10", "6.9.11"] }
  ];

  var STD = [
    { code: "6.9.1", w: 21, en: "Teaching and integrating the four skills, vocabulary and grammar", ar: "تدريس المهارات الأربع والمفردات والقواعد ودمجها" },
    { code: "6.9.2", w: 7, en: "Lesson planning and sequencing", ar: "تخطيط الدرس وتسلسله" },
    { code: "6.9.3", w: 8, en: "Assessment and feedback", ar: "التقويم والتغذية الراجعة" },
    { code: "6.9.4", w: 9, en: "Teaching methods and approaches", ar: "طرق التدريس والمداخل" },
    { code: "6.9.5", w: 7, en: "Designing instruction and materials", ar: "تصميم التعليم والمواد" },
    { code: "6.9.6", w: 8, en: "Adapting to learners and differentiation", ar: "التكيّف مع المتعلمين والتمييز التعليمي" },
    { code: "6.9.7", w: 4, en: "Classroom management and interaction", ar: "إدارة الصف والتفاعل" },
    { code: "6.9.8", w: 8, en: "Second language acquisition theories", ar: "نظريات اكتساب اللغة الثانية" },
    { code: "6.9.9", w: 7, en: "Applying theory to classroom situations", ar: "تطبيق النظرية في مواقف الصف" },
    { code: "6.9.10", w: 7, en: "Phonetics, phonology, morphology, syntax, semantics, pragmatics", ar: "الصوتيات والفونولوجيا والصرف والنحو والدلالة والتداولية" },
    { code: "6.9.11", w: 14, en: "English language knowledge and usage", ar: "معرفة اللغة الإنجليزية واستخدامها" }
  ];

  var STD_MAP = {};
  STD.forEach(function (s) { STD_MAP[s.code] = s; });

  function questionsFor(code) {
    return QB.filter(function (q) { return q.s === code; });
  }

  /* ---------- language ---------- */
  var T = {
    en: {
      skip: "Skip to content", brandTitle: "ETEC English · Level 2", brandSub: "Professional licence practice",
      navHome: "Home", navDiag: "Diagnostic", navPractice: "Practice", navMock: "Mock exam", navReview: "Mistakes", navProgress: "Progress",
      footNote: "Practice material written for the ETEC professional licence, English specialisation Level 2. Progress is stored only in this browser.",
      heroEyebrow: "Professional licence · ETEC",
      heroTitle: "Pass the ETEC English licence exam with a plan, not guesswork.",
      heroLede: "Level 2 is for intermediate and secondary English teachers: 88 multiple-choice questions in 120 minutes, drawn from eleven standards. Train each standard, then rehearse the whole paper under the clock.",
      factQ: "Questions", factMin: "Minutes", factPass: "Pass mark", factStd: "Standards",
      ctaMock: "Start a full mock", ctaDiag: "Take the diagnostic", ctaPractice: "Drill a standard",
      examEyebrow: "The paper", examTitle: "What the exam asks",
      examBody: "Every question has four options and one correct answer. The paper mixes academic knowledge with realistic classroom situations, so the questions test what you would actually do as well as what you know.",
      domTitle: "Domains and their weight",
      domSub: "The share of the 88 questions that comes from each domain.",
      stdTitle: "The eleven standards",
      stdSub: "Pick any standard to drill it on its own.",
      qs: "questions",
      modesEyebrow: "Four ways in", modesTitle: "Choose how you train",
      modeDiagTag: "Diagnose", modeDiagTitle: "40-question diagnostic",
      modeDiagDesc: "A short paper sampled across all eleven standards. Finish it and see your accuracy standard by standard, so you know where to spend the next hour.",
      modePracticeTag: "Drill", modePracticeTitle: "Practice by standard",
      modePracticeDesc: "One standard at a time, with instant feedback on every question: why the key is right, and why each distractor is not.",
      modeMockTag: "Rehearse", modeMockTitle: "Full mock exam",
      modeMockDesc: "88 questions, 120 minutes, a navigator and flags. Exactly the shape of the real paper, scored against the 50% pass mark.",
      modeTime40: "40 minutes", modeTime120: "120 minutes", modeInstant: "Instant feedback",
      start: "Start", next: "Next", prev: "Previous", finish: "Finish and score", submit: "Submit paper",
      question: "Question", of: "of", answered: "answered", flagged: "Flagged",
      flag: "Flag for review", unflag: "Remove flag", navigator: "Navigator",
      timeLeft: "Time left", timeUp: "Time is up. Your paper has been submitted.",
      correct: "Correct", incorrect: "Not quite", correctAnswer: "Correct answer",
      explanation: "Why", noteAr: "Note",
      practiceTitle: "Practice by standard", practiceSub: "Every question gives feedback straight away.",
      diagnosticTitle: "Diagnostic paper", diagnosticSub: "40 questions sampled across the eleven standards · 40 minutes.",
      diagBody: "Answer all 40 questions. The score is broken down by standard at the end, which is the fastest way to find your weak spots. No feedback until you submit.",
      mockTitle: "Full mock exam", mockSub: "88 questions · 120 minutes · pass mark 50%.",
      mockBody: "The paper follows the real weighting: Language Pedagogy 45%, Instructional Design 19%, Theoretical Knowledge 15%, Linguistic Knowledge 21%. The timer starts when you begin.",
      begin: "Begin", resume: "Resume attempt", resumeNote: "You have an unfinished attempt saved in this browser.", discard: "Start a new paper",
      submitQ: "Submit this paper?", submitBody: "Unanswered questions are marked wrong. You can review the paper before submitting.",
      cancel: "Cancel", confirm: "Submit",
      resultsTitle: "Result", score: "Score", passMark: "Pass mark", timeUsed: "Time used",
      passed: "Pass", notPassed: "Below pass", breakdown: "Breakdown by standard",
      standard: "Standard", questions: "Questions", correctN: "Correct", acc: "Accuracy",
      reviewMistakes: "Review my mistakes", retry: "Try another paper", home: "Back to home",
      reviewTitle: "Review mistakes", reviewSub: "Every question you have answered wrongly, with the explanation. Clear one by drilling it correctly.",
      reviewEmpty: "Nothing to review yet.", reviewEmptyBody: "Wrong answers collect here automatically once you start practising.",
      drill: "Drill these", drillOne: "Drill this one", cleared: "Cleared",
      progressTitle: "Progress", progressSub: "Saved in this browser only.",
      attempts: "Attempts", bestMock: "Best mock", weakest: "Weakest standard", questionsDone: "Questions answered",
      noAttempts: "No attempts yet.", noAttemptsBody: "Your diagnostic, practice and mock results appear here.",
      perStd: "Accuracy by standard", reset: "Reset all progress", resetQ: "Reset all progress?",
      resetBody: "This clears every attempt, score and mistake stored in this browser. It cannot be undone.",
      mockShort: "Mock", diagShort: "Diagnostic", practiceShort: "Practice",
      backToPractice: "All standards", startPractice: "Start practice",
      yourAnswer: "Your answer", notAnswered: "Not answered",
      noQuestions: "No questions in this standard yet.",
      resumeToast: "Attempt restored", savedToast: "Saved",
      overall: "Overall", total: "Total", outOf: "out of",
      language: "Language", close: "Close"
    },
    ar: {
      skip: "تخطَّ إلى المحتوى", brandTitle: "إنجليزي · المستوى الثاني", brandSub: "تدريب على الرخصة المهنية",
      navHome: "الرئيسية", navDiag: "التشخيص", navPractice: "التدريب", navMock: "اختبار كامل", navReview: "الأخطاء", navProgress: "التقدّم",
      footNote: "مادة تدريبية للرخصة المهنية، تخصص اللغة الإنجليزية المستوى الثاني. يُحفظ تقدّمك في هذا المتصفح فقط.",
      heroEyebrow: "هيئة تقويم التعليم والتدريب · الرخصة المهنية",
      heroTitle: "اجتز اختبار الرخصة المهنية للإنجليزية بخطة، لا بالتخمين.",
      heroLede: "المستوى الثاني للمعلمين في المرحلتين المتوسطة والثانوية: ٨٨ سؤال اختيار من متعدد في ١٢٠ دقيقة، موزعة على أحد عشر معيارًا. تدرّب على كل معيار، ثم خُض الورقة كاملة بزمن حقيقي.",
      factQ: "سؤالًا", factMin: "دقيقة", factPass: "درجة النجاح", factStd: "معيارًا",
      ctaMock: "ابدأ اختبارًا كاملًا", ctaDiag: "الاختبار التشخيصي", ctaPractice: "تدرّب على معيار",
      examEyebrow: "الورقة", examTitle: "ماذا يقيس الاختبار",
      examBody: "كل سؤال له أربعة خيارات وإجابة صحيحة واحدة. تخلط الورقة بين المعرفة الأكاديمية ومواقف الصف الواقعية، فتختبر ما تعرفه وما تفعله فعلًا.",
      domTitle: "المجالات وأوزانها",
      domSub: "نصيب كل مجال من أسئلة الورقة الثمانية والثمانين.",
      stdTitle: "المعايير الأحد عشر",
      stdSub: "اختر أي معيار لتتدرب عليه وحده.",
      qs: "سؤالًا",
      modesEyebrow: "أربعة مداخل", modesTitle: "اختر طريقة التدريب",
      modeDiagTag: "تشخيص", modeDiagTitle: "اختبار تشخيصي من ٤٠ سؤالًا",
      modeDiagDesc: "ورقة قصيرة موزعة على المعايير الأحد عشر. أنهها لترى دقتك معيارًا بمعيار، فتعرف أين تصرف الساعة القادمة.",
      modePracticeTag: "تدريب", modePracticeTitle: "التدريب حسب المعيار",
      modePracticeDesc: "معيار واحد في كل مرة، مع تغذية راجعة فورية: لماذا الإجابة الصحيحة صحيحة، ولماذا كل مشتِّت خاطئ.",
      modeMockTag: "محاكاة", modeMockTitle: "اختبار كامل",
      modeMockDesc: "٨٨ سؤالًا في ١٢٠ دقيقة، مع خريطة تنقّل وعلامات مراجعة. بنفس شكل الورقة الحقيقية، وتصحيح مقابل درجة النجاح ٥٠٪.",
      modeTime40: "٤٠ دقيقة", modeTime120: "١٢٠ دقيقة", modeInstant: "تغذية راجعة فورية",
      start: "ابدأ", next: "التالي", prev: "السابق", finish: "أنهِ واحسب", submit: "سلّم الورقة",
      question: "سؤال", of: "من", answered: "مُجاب", flagged: "معلَّم",
      flag: "علّم للمراجعة", unflag: "إزالة العلامة", navigator: "خريطة الأسئلة",
      timeLeft: "الوقت المتبقي", timeUp: "انتهى الوقت. تم تسليم ورقتك.",
      correct: "إجابة صحيحة", incorrect: "ليست الصحيحة", correctAnswer: "الإجابة الصحيحة",
      explanation: "التفسير", noteAr: "ملاحظة",
      practiceTitle: "التدريب حسب المعيار", practiceSub: "كل سؤال يعطيك التغذية الراجعة فورًا.",
      diagnosticTitle: "الورقة التشخيصية", diagnosticSub: "٤٠ سؤالًا موزعة على المعايير الأحد عشر · ٤٠ دقيقة.",
      diagBody: "أجب عن الأسئلة الأربعين. تُحلَّل النتيجة حسب المعيار في النهاية، وهي أسرع طريق لمعرفة نقاط ضعفك. لا تغذية راجعة قبل التسليم.",
      mockTitle: "اختبار كامل", mockSub: "٨٨ سؤالًا · ١٢٠ دقيقة · درجة النجاح ٥٠٪.",
      mockBody: "تتبع الورقة الأوزان الحقيقية: التربية اللغوية ٤٥٪، التصميم التعليمي ١٩٪، المعرفة النظرية ١٥٪، المعرفة اللغوية ٢١٪. يبدأ المؤقت عند البدء.",
      begin: "ابدأ", resume: "استكمل المحاولة", resumeNote: "لديك محاولة غير مكتملة محفوظة في هذا المتصفح.", discard: "ابدأ ورقة جديدة",
      submitQ: "تسليم الورقة؟", submitBody: "الأسئلة غير المُجابة تُحسب خاطئة. يمكنك مراجعة الورقة قبل التسليم.",
      cancel: "إلغاء", confirm: "تسليم",
      resultsTitle: "النتيجة", score: "الدرجة", passMark: "درجة النجاح", timeUsed: "الوقت المستغرق",
      passed: "ناجح", notPassed: "دون درجة النجاح", breakdown: "التحليل حسب المعيار",
      standard: "المعيار", questions: "الأسئلة", correctN: "الصحيحة", acc: "الدقة",
      reviewMistakes: "راجع أخطائي", retry: "ورقة أخرى", home: "إلى الرئيسية",
      reviewTitle: "مراجعة الأخطاء", reviewSub: "كل سؤال أخطأت فيه مع تفسيره. يُمسح السؤال عندما تتدرب عليه وتجيبه صحيحًا.",
      reviewEmpty: "لا شيء للمراجعة بعد.", reviewEmptyBody: "تُجمع الإجابات الخاطئة هنا تلقائيًا بمجرد أن تبدأ التدريب.",
      drill: "تدرّب على هذه", drillOne: "تدرّب على هذا", cleared: "تم",
      progressTitle: "التقدّم", progressSub: "محفوظ في هذا المتصفح فقط.",
      attempts: "المحاولات", bestMock: "أفضل اختبار كامل", weakest: "أضعف معيار", questionsDone: "أسئلة تمت الإجابة عنها",
      noAttempts: "لا محاولات بعد.", noAttemptsBody: "تظهر هنا نتائج التشخيص والتدريب والاختبارات الكاملة.",
      perStd: "الدقة حسب المعيار", reset: "مسح كل التقدّم", resetQ: "مسح كل التقدّم؟",
      resetBody: "سيمسح هذا كل محاولة ودرجة وخطأ محفوظ في هذا المتصفح. لا يمكن التراجع.",
      mockShort: "اختبار كامل", diagShort: "تشخيص", practiceShort: "تدريب",
      backToPractice: "كل المعايير", startPractice: "ابدأ التدريب",
      yourAnswer: "إجابتك", notAnswered: "لم تُجب",
      noQuestions: "لا أسئلة في هذا المعيار بعد.",
      resumeToast: "تم استرجاع المحاولة", savedToast: "محفوظ",
      overall: "الإجمالي", total: "المجموع", outOf: "من",
      language: "اللغة", close: "إغلاق"
    }
  };

  var T2 = {
    en: { navLearn: "Learn", navPlan: "Study plan", learnTitle: "The eleven standards, taught", planTitle: "Your 21-day plan" },
    ar: { navLearn: "الشرح", navPlan: "خطة المذاكرة", learnTitle: "المعايير الأحد عشر مشروحة", planTitle: "خطتك في ٢١ يومًا" }
  };
  var lang = "en";
  function t(k) { return (T[lang] && T[lang][k]) || (T2[lang] && T2[lang][k]) || T.en[k] || T2.en[k] || k; }
  function isAr() { return lang === "ar"; }
  function L(en, ar) { return isAr() ? ar : en; }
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

  /* ---------- storage ---------- */
  var PKEY = "etec.progress.v1", SKEY = "etec.session.v1", LKEY = "etec.lang.v1";

  function blank() { return { attempts: [], wrong: {}, practice: {}, guides: {}, plan: {} }; }
  function loadP() {
    try {
      var raw = localStorage.getItem(PKEY);
      if (!raw) return blank();
      var o = JSON.parse(raw);
      o.attempts = o.attempts || []; o.wrong = o.wrong || {}; o.practice = o.practice || {};
      o.guides = o.guides || {}; o.plan = o.plan || {};
      return o;
    } catch (e) { return blank(); }
  }
  function saveP(p) { try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {} }

  function loadS() {
    try {
      var raw = localStorage.getItem(SKEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function saveS(s) { try { localStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) {} }
  function clearS() { try { localStorage.removeItem(SKEY); } catch (e) {} }

  /* ---------- sampling ---------- */
  function allocate(count, pool) {
    var totalW = STD.reduce(function (a, s) { return a + s.w; }, 0);
    var exact = STD.map(function (s) {
      return { code: s.code, n: (count * s.w) / totalW, base: 0 };
    });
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

  function buildPaper(count) {
    var pool = {}, out = [];
    STD.forEach(function (s) { pool[s.code] = shuffle(questionsFor(s.code)); });
    allocate(count, pool).forEach(function (a) {
      out = out.concat(pool[a.code].slice(0, a.base));
    });
    // top up if a standard was short
    if (out.length < count) {
      var used = {};
      out.forEach(function (q) { used[q.id] = 1; });
      var rest = shuffle(QB.filter(function (q) { return !used[q.id]; }));
      out = out.concat(rest.slice(0, count - out.length));
    }
    return shuffle(out).slice(0, count);
  }

  /* ---------- router ---------- */
  var route = { name: "home", param: null };
  function go(hash) { location.hash = hash; }
  function parse() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (!parts.length) return { name: "home", param: null };
    return { name: parts[0], param: parts[1] || null };
  }

  /* ---------- chrome ---------- */
  function applyLang() {
    document.documentElement.lang = isAr() ? "ar" : "en";
    document.documentElement.dir = isAr() ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = t(k);
      if (v) el.textContent = v;
    });
  }
  function setActiveNav(name) {
    var map = { home: "home", diagnostic: "diagnostic", practice: "practice", mock: "mock", review: "review", progress: "progress", learn: "learn", plan: "plan" };
    var key = map[name] || "";
    $$("#nav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-route") === key);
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
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function headHeight() {
    var h = document.getElementById("siteHead");
    if (h) document.documentElement.style.setProperty("--headH", h.offsetHeight + "px");
  }
  window.addEventListener("resize", headHeight);

  /* ---------- home visuals ---------- */
  var DOM_COLOR = { ped: "#7fe0c3", des: "#4bb79a", the: "#e3c98a", lin: "#f0dfae" };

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
      '<div class="donut-mid"><b>88</b><span>' + L("questions", "سؤالًا") + '</span></div></div>';
  }

  function domOf(code) {
    var n = parseFloat(code.split(".")[2] || "1");
    if (n <= 4) return "ped";
    if (n <= 7) return "des";
    if (n <= 9) return "the";
    return "lin";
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
      '<div class="lic-copy"><p class="eyebrow">' + L("The paper this trains for", "الورقة التي يدرّب عليها") + '</p>' +
      '<h2>' + L("ETEC Professional Licence · English specialization · Level 2", "الرخصة المهنية · تخصص اللغة الإنجليزية · المستوى الثاني") + '</h2>' +
      '<p>' + L("One exam, not general English teaching: the specialized paper for intermediate and secondary English teachers. Everything here follows its own shape — the eleven standards, their exact weights, 88 four-option questions in 120 minutes, and the 50% pass mark.",
        "اختبار واحد لا تدريس إنجليزي عام: الورقة التخصصية لمعلمي اللغة الإنجليزية في المرحلتين المتوسطة والثانوية. كل شيء هنا يتبع شكلها: المعايير الأحد عشر بأوزانها، و٨٨ سؤالًا بأربعة خيارات في ١٢٠ دقيقة، ودرجة النجاح ٥٠٪.") + '</p>' +
      '<div class="lic-chips"><span>' + L("88 questions", "٨٨ سؤالًا") + '</span><span>' + L("120 minutes", "١٢٠ دقيقة") + '</span><span>' + L("50% pass", "النجاح ٥٠٪") + '</span><span>' + L("11 standards", "١١ معيارًا") + '</span></div>' +
      '</div>' +
      '<div class="lic-levels"><b>' + L("The three licence ranks", "رتب الرخصة الثلاث") + '</b>' +
      '<div class="lvl"><span>1</span><div><b>' + L("Practitioner", "ممارس") + '</b><small>' + L("the first rank", "الرتبة الأولى") + '</small></div></div>' +
      '<div class="lvl"><span>2</span><div><b>' + L("Advanced", "متقدم") + '</b><small>' + L("upgrade after meeting the conditions", "ترقية بعد استيفاء الشروط") + '</small></div></div>' +
      '<div class="lvl"><span>3</span><div><b>' + L("Expert", "خبير") + '</b><small>' + L("the highest rank", "أعلى رتبة") + '</small></div></div>' +
      '<p class="lic-note">' + L("ETEC sets the cut score for each rank, and the rank is decided on both the general educational test and this specialized paper, together with experience. A score here is a readiness check for the specialized paper, not a licence rank.", "الهيئة تحدد درجة القطع لكل رتبة، وتُحدَّد الرتبة على أساس الاختبار التربوي العام وهذا الاختبار التخصصي مع الخبرة. فالدرجة هنا مؤشر جاهزية للورقة التخصصية، وليست رتبة رخصة.") + '</p>' +
      '<a class="lic-link" href="https://etec.gov.sa/ar/individual" target="_blank" rel="noopener">' + L("ETEC licence services", "خدمات الرخصة في هيئة تقويم التعليم") + ' ↗</a>' +
      '</div></div></section>';
  }

  function viewHome() {
    var p = loadP();
    var totalQ = QB.length;

    var legend = DOMAINS.map(function (d) {
      return '<div class="leg-row"><span class="dot" style="background:' + DOM_COLOR[d.id] + '"></span>' +
        '<span class="leg-name">' + esc(L(d.en, d.ar)) + '</span>' +
        '<span class="leg-pct">' + d.w + '%</span></div>';
    }).join("");

    var stdHtml = STD.map(function (s, i) {
      var n = questionsFor(s.code).length;
      var pr = p.practice[s.code] || { seen: [], correct: 0 };
      var seen = pr.seen ? pr.seen.length : 0;
      var pc = seen ? pct(pr.correct || 0, seen) : null;
      var read = (p.guides || {})[s.code];
      return '<button class="std" data-std="' + s.code + '" type="button" style="--dom:' + DOM_COLOR[domOf(s.code)] + '">' +
        '<span class="std-top"><span class="std-code">' + s.code + '</span>' +
        '<span class="std-count">' + n + " " + t("qs") + '</span></span>' +
        '<h4>' + esc(L(s.en, s.ar)) + '</h4>' +
        '<span class="std-foot"><small>' + s.w + '% ' + L("of the paper", "من الورقة") + '</small>' +
        (read ? '<span class="std-read">✓ ' + L("guide read", "دليل مقروء") + '</span>' : '') +
        stdRing(pc) + '</span></button>';
    }).join("");

    var steps = [
      { n: "01", t: L("Diagnose", "شخّص"), d: L("40 questions, no feedback until the end, broken down per standard.", "٤٠ سؤالًا بلا تغذية راجعة حتى النهاية، بتحليل لكل معيار."), h: "#/diagnostic" },
      { n: "02", t: L("Learn", "تعلّم"), d: L("The guide for your weakest standard: concepts, examples, traps.", "دليل أضعف معيار لديك: المفاهيم والأمثلة والمصائد."), h: "#/learn" },
      { n: "03", t: L("Drill", "تدرّب"), d: L("Questions on that standard with an explanation for every answer.", "أسئلة على المعيار مع شرح لكل إجابة."), h: "#/practice" },
      { n: "04", t: L("Rehearse", "حاكِ"), d: L("88 questions, 120 minutes, then read every explanation.", "٨٨ سؤالًا في ١٢٠ دقيقة، ثم اقرأ كل شرح."), h: "#/mock" }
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
      '<p class="eyebrow light">' + t("heroEyebrow") + '</p>' +
      '<h1>' + t("heroTitle") + '</h1>' +
      '<p class="lede light">' + t("heroLede") + '</p>' +
      '<div class="hero-actions">' +
      '<a class="btn light" href="#/mock">' + t("ctaMock") + '</a>' +
      '<a class="btn outline-light" href="#/learn">' + L("Study the standards", "المعايير مشروحة") + '</a>' +
      '<a class="btn text-light" href="#/diagnostic">' + t("ctaDiag") + ' →</a>' +
      '</div>' +
      '<div class="hp-facts">' +
      '<div><b data-count="88">88</b><span>' + t("factQ") + '</span></div>' +
      '<div><b data-count="120">120</b><span>' + t("factMin") + '</span></div>' +
      '<div><b>50%</b><span>' + t("factPass") + '</span></div>' +
      '<div><b data-count="11">11</b><span>' + t("factStd") + '</span></div>' +
      '</div></div>' +
      '<div class="hp-visual"><div class="hp-visual-label">' + L("The paper, by domain", "الورقة حسب المجالات") + '</div>' +
      donutChart() + '<div class="legend-dark">' + legend + '</div></div>' +
      '</div></section>' +

      licenceBand() +
      '<section class="section rv"><div class="section-head"><div><p class="eyebrow">' + L("The route", "المسار") + '</p>' +
      '<h2>' + L("Four moves, in this order", "أربع خطوات بهذا الترتيب") + '</h2></div>' +
      '<p>' + L("Diagnose first, then study what is weak, then drill, then rehearse the whole paper.", "شخّص أولًا، ثم ذاكر ما هو ضعيف، ثم تدرّب، ثم حاكِ الورقة كاملة.") + '</p></div>' +
      '<div class="steps">' + stepsHtml + '</div></section>' +

      '<section class="section rv"><div class="section-head"><div><p class="eyebrow">' + t("modesEyebrow") + '</p><h2>' + t("modesTitle") + '</h2></div>' +
      (p.attempts.length ? '<p class="hint">' + L("Last attempt", "آخر محاولة") + ": " + p.attempts[p.attempts.length - 1].correct + "/" + p.attempts[p.attempts.length - 1].total + '</p>' : "") +
      '</div>' +
      '<div class="modes">' +
      '<a class="mode lead-mode" href="#/learn"><span class="mode-tag">' + L("Study", "الشرح") + '</span><h3>' + L("Learn the eleven standards", "تعلّم المعايير الأحد عشر") + '</h3><p>' + L("A full teaching guide for each standard: the concepts, worked examples, the traps the exam sets, and a term list. Read the guide, then drill it the same day.", "دليل تعليمي كامل لكل معيار: المفاهيم، أمثلة محلولة، المصائد التي يضعها الاختبار، وقائمة مصطلحات. اقرأ ثم تدرّب في اليوم نفسه.") + '</p>' +
      '<div class="mode-meta"><span>11 ' + L("guides", "دليلًا") + '</span><span>' + L("Exam-focused", "موجّه للاختبار") + '</span></div></a>' +
      '<a class="mode" href="#/diagnostic"><span class="mode-tag">' + t("modeDiagTag") + '</span><h3>' + t("modeDiagTitle") + '</h3><p>' + t("modeDiagDesc") + '</p>' +
      '<div class="mode-meta"><span>40 ' + t("factQ") + '</span><span>' + t("modeTime40") + '</span></div></a>' +
      '<a class="mode" href="#/practice"><span class="mode-tag">' + t("modePracticeTag") + '</span><h3>' + t("modePracticeTitle") + '</h3><p>' + t("modePracticeDesc") + '</p>' +
      '<div class="mode-meta"><span>11 ' + t("factStd") + '</span><span>' + t("modeInstant") + '</span></div></a>' +
      '<a class="mode" href="#/mock"><span class="mode-tag">' + t("modeMockTag") + '</span><h3>' + t("modeMockTitle") + '</h3><p>' + t("modeMockDesc") + '</p>' +
      '<div class="mode-meta"><span>88 ' + t("factQ") + '</span><span>' + t("modeTime120") + '</span></div></a>' +
      '</div></section>' +

      '<section class="section rv"><div class="section-head"><div><p class="eyebrow">' + t("examEyebrow") + '</p><h2>' + t("domTitle") + '</h2></div><p>' + t("domSub") + '</p></div>' +
      '<div class="stackbar">' + DOMAINS.map(function (d) {
        return '<i style="width:' + d.w + '%;background:' + DOM_COLOR[d.id] + '" title="' + esc(L(d.en, d.ar)) + ' ' + d.w + '%"></i>';
      }).join("") + '</div>' +
      '<div class="domains">' + DOMAINS.map(function (d) {
        return '<div class="domain-row"><div class="domain-name"><b>' + esc(L(d.en, d.ar)) + '</b><small>' + d.codes.join(" · ") + '</small></div>' +
          '<div class="bar"><i data-w="' + d.w + '" style="background:linear-gradient(90deg,' + DOM_COLOR[d.id] + ',rgba(255,255,255,.55))"></i></div>' +
          '<div class="domain-pct">' + d.w + '%</div></div>';
      }).join("") + '</div></section>' +

      '<section class="section rv"><div class="section-head"><div><h2>' + t("stdTitle") + '</h2></div><p>' + t("stdSub") + '</p></div>' +
      '<div class="stds">' + stdHtml + '</div></section>' +

      '<p class="hint" style="margin-top:26px">' + L(totalQ + " questions in the bank · all written for this site.", totalQ + " سؤالًا في البنك، مكتوبة خصيصًا لهذا الموقع.") + '</p>' +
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
        '<span class="std-count">' + n + " " + t("qs") + '</span></span>' +
        '<h4>' + esc(L(s.en, s.ar)) + '</h4>' +
        '<small>' + L("Seen", "شوهد") + ": " + seen + " · " + t("acc") + ": " + accTxt + '</small></button>' +
        '<a class="std-link" href="#/learn/' + s.code + '">' + L("Read the guide", "اقرأ الدليل") + ' →</a></div>';
    }).join("");
    return '<div class="view"><p class="eyebrow">' + t("modePracticeTag") + '</p>' +
      '<h1 class="title">' + t("practiceTitle") + '</h1>' +
      '<p class="lede">' + t("practiceSub") + '</p>' +
      '<div class="section"><div class="stds">' + cards + '</div></div></div>';
  }

  /* ---------- runner ---------- */
  var run = null, tick = null;

  function startRun(opts) {
    var qs;
    if (opts.ids) {
      var map = {};
      QB.forEach(function (q) { map[q.id] = q; });
      qs = opts.ids.map(function (id) { return map[id]; }).filter(Boolean);
    } else if (opts.std) {
      qs = shuffle(questionsFor(opts.std));
    } else {
      qs = buildPaper(opts.count);
    }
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

    var timerHtml = isTest
      ? '<span class="timer" id="timer">' + (tl != null ? fmtTime(tl) : "") + '</span>'
      : '<span class="run-count">' + answered + " " + t("answered") + '</span>';

    var head =
      '<div class="run-bar">' +
      '<div class="run-progress"><div class="bar"><i id="runBar" style="width:' + pct(run.idx + (isTest ? 0 : 1), total) + '%"></i></div></div>' +
      '<span class="run-count">' + (run.idx + 1) + " " + t("of") + " " + total + '</span>' +
      timerHtml + '</div>';

    var answeredNow = run.answers[q.id] != null;
    var opts = q.o.map(function (txt, i) {
      var cls = "opt";
      if (isTest) {
        if (answeredNow && run.answers[q.id] === i) cls += " selected";
      } else if (answeredNow) {
        if (i === q.a) cls += " correct";
        else if (i === run.answers[q.id]) cls += " wrong";
        else cls += " dim";
      }
      return '<button class="' + cls + '" type="button" data-opt="' + i + '"' + (answeredNow && !isTest ? " disabled" : "") + '>' +
        '<span class="key">' + "ABCD"[i] + '</span><span class="txt">' + esc(txt) + '</span></button>';
    }).join("");

    var feedback = "";
    if (!isTest && answeredNow) {
      var ok = run.answers[q.id] === q.a;
      feedback = '<div class="explain">' +
        '<b class="verdict ' + (ok ? "ok" : "no") + '">' + (ok ? t("correct") : t("incorrect") + " · " + t("correctAnswer") + " " + "ABCD"[q.a]) + '</b>' +
        esc(q.e) +
        (isAr() && q.ar ? '<span class="ar">' + esc(q.ar) + '</span>' : "") +
        '<a class="g-link" href="#/learn/' + q.s + '">' + L("Read the guide for this standard", "اقرأ دليل هذا المعيار") + ' →</a>' +
        '</div>';
    }

    var navHtml = "";
    if (isTest) {
      var cells = run.qs.map(function (qq, i) {
        var c = "navcell";
        if (run.answers[qq.id] != null) c += " done";
        if (run.flags[qq.id]) c += " flag";
        if (i === run.idx) c += " current";
        return '<button class="' + c + '" type="button" data-jump="' + i + '">' + (i + 1) + '</button>';
      }).join("");
      navHtml = '<div class="section"><div class="section-head"><h2 style="font-size:16px">' + t("navigator") + '</h2></div>' +
        '<div class="navgrid">' + cells + '</div>' +
        '<div class="legend"><span><i style="background:var(--accent-soft);border-color:var(--accent-line)"></i>' + t("answered") + '</span>' +
        '<span><i style="background:#fff"></i>' + L("Unanswered", "غير مُجاب") + '</span>' +
        '<span><i style="background:var(--warn);border-color:var(--warn)"></i>' + t("flagged") + '</span></div></div>';
    }

    var flagBtn = isTest
      ? '<button class="btn ghost sm" type="button" id="flagBtn">' + (run.flags[q.id] ? t("unflag") : t("flag")) + '</button>'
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
      '<span class="chip plain">' + esc(L(STD_MAP[q.s].en, STD_MAP[q.s].ar).split(",")[0]) + '</span>' +
      (isTest ? '<span class="chip plain">' + (answered ? answered + "/" + total + " " + t("answered") : L("Not started", "لم يبدأ")) + '</span>' : "") +
      '</div>' +
      '<p class="qstem"><span class="qnum">' + (run.idx + 1) + '.</span>' + esc(q.q) + '</p>' +
      '<div class="options">' + opts + '</div>' +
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
      if (p.wrong[q.id]) {
        p.wrong[q.id].fixed = (p.wrong[q.id].fixed || 0) + 1;
        if (p.wrong[q.id].fixed >= 1) delete p.wrong[q.id];
      }
    } else {
      var w = p.wrong[q.id] || { n: 0, ts: 0, fixed: 0 };
      w.n++; w.ts = Date.now(); w.fixed = 0;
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
    dlg.innerHTML = '<div class="sheet-body"><h3>' + t("submitQ") + '</h3>' +
      '<p>' + t("submitBody") + (un ? ' <b>' + un + " " + L("still unanswered.", "بلا إجابة.") + '</b>' : "") + '</p>' +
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
    if (run.mode === "test") {
      run.qs.forEach(function (q) {
        if (run.answers[q.id] != null && run.answers[q.id] !== q.a) {
          var w = p.wrong[q.id] || { n: 0, ts: 0, fixed: 0 };
          w.n++; w.ts = Date.now(); w.fixed = 0;
          p.wrong[q.id] = w;
        }
      });
      var id = "a" + Date.now();
      var secs = Math.round((Date.now() - run.startedAt) / 1000);
      p.attempts.push({
        id: id, type: run.type, std: run.std || null, at: Date.now(),
        total: run.qs.length, correct: correct, perStd: perStd, secs: secs
      });
      saveP(p);
      clearS();
      run = null;
      go("#/results/" + id);
    } else {
      // practice: keep summary in memory for the finish screen
      var summary = { type: "practice", std: run.std, total: run.qs.length, correct: correct, perStd: perStd, at: Date.now(), secs: Math.round((Date.now() - run.startedAt) / 1000) };
      window.__lastPractice = summary;
      run = null;
      go("#/summary");
    }
  }

  function ring(pc) {
    var r = 62, c = 2 * Math.PI * r, off = c * (1 - pc / 100);
    var col = pc >= 50 ? "var(--accent)" : "var(--bad)";
    return '<div class="score-ring"><svg viewBox="0 0 150 150" aria-hidden="true">' +
      '<circle cx="75" cy="75" r="' + r + '" fill="none" stroke="var(--line-2)" stroke-width="10"/>' +
      '<circle cx="75" cy="75" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" ' +
      'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div class="val">' + pc + '%<small>' + t("score") + '</small></div></div>';
  }

  function breakdownTable(perStd) {
    var rows = STD.filter(function (s) { return perStd[s.code]; }).map(function (s) {
      var d = perStd[s.code], pc = pct(d.c, d.t);
      var cls = pc < 50 ? "low" : pc < 75 ? "mid" : "";
      return '<tr><td><div class="std-cell"><span class="std-code">' + s.code + '</span>' +
        '<span>' + esc(L(s.en, s.ar)) + '</span></div></td>' +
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
    return '<div class="weak-guides"><b>' + L("Study what you missed", "ذاكر ما أخطأت فيه") + '</b>' +
      '<div class="row">' + weak.map(function (s) {
        return '<a class="gchip" href="#/learn/' + s.code + '"><span>' + s.code + '</span>' + esc(L(s.en, s.ar).split(",")[0]) + ' →</a>';
      }).join("") + '</div></div>';
  }

  function viewResults(id) {
    var p = loadP();
    var a = null;
    for (var i = p.attempts.length - 1; i >= 0; i--) if (p.attempts[i].id === id) { a = p.attempts[i]; break; }
    if (!a) {
      if (p.attempts.length) a = p.attempts[p.attempts.length - 1];
      else return '<div class="view"><div class="empty"><h3>' + t("noAttempts") + '</h3><p>' + t("noAttemptsBody") + '</p>' +
        '<p style="margin-top:18px"><a class="btn" href="#/mock">' + t("ctaMock") + '</a></p></div></div>';
    }
    var pc = pct(a.correct, a.total);
    var pass = pc >= 50;
    var typeLabel = a.type === "mock" ? t("mockShort") : a.type === "diag" ? t("diagShort") : t("practiceShort");
    var mins = Math.floor((a.secs || 0) / 60), secs = (a.secs || 0) % 60;
    return '<div class="view">' +
      '<p class="eyebrow">' + t("resultsTitle") + ' · ' + typeLabel + (a.std ? " · " + a.std : "") + '</p>' +
      '<h1 class="title">' + a.correct + " " + t("outOf") + " " + a.total + '</h1>' +
      '<div class="section"><div class="card result-hero">' + ring(pc) +
      '<div><span class="badge ' + (pass ? "pass" : "fail") + '">' + (pass ? t("passed") : t("notPassed")) + '</span>' +
      '<div class="result-stats">' +
      '<div><b>' + a.correct + "/" + a.total + '</b><span>' + t("score") + '</span></div>' +
      '<div><b>' + pc + '%</b><span>' + t("passMark") + ' 50%</span></div>' +
      '<div><b>' + L("Specialized", "تخصصي") + '</b><span>' + L("paper type", "نوع الورقة") + '</span></div>' +
      '<div><b>' + mins + ":" + (secs < 10 ? "0" : "") + secs + '</b><span>' + t("timeUsed") + '</span></div>' +
      '</div></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>' + t("breakdown") + '</h2></div>' +
      '<div class="card pad">' + breakdownTable(a.perStd || {}) + '</div>' +
      weakGuides(a.perStd || {}) + '</div>' +
      '<div class="row" style="margin-top:24px">' +
      '<a class="btn" href="#/review">' + t("reviewMistakes") + '</a>' +
      '<a class="btn ghost" href="#/' + (a.type === "mock" ? "mock" : a.type === "diag" ? "diagnostic" : "practice") + '">' + t("retry") + '</a>' +
      '<a class="btn quiet" href="#/">' + t("home") + '</a></div></div>';
  }

  function viewSummary() {
    var s = window.__lastPractice;
    if (!s) return '<div class="view"><div class="empty"><h3>' + t("noAttempts") + '</h3><p>' + t("noAttemptsBody") + '</p></div></div>';
    var pc = pct(s.correct, s.total);
    return '<div class="view"><p class="eyebrow">' + t("resultsTitle") + ' · ' + t("practiceShort") + '</p>' +
      '<h1 class="title">' + s.correct + " " + t("outOf") + " " + s.total + '</h1>' +
      '<div class="section"><div class="card result-hero">' + ring(pc) +
      '<div><span class="badge ' + (pc >= 50 ? "pass" : "fail") + '">' + (pc >= 50 ? t("passed") : t("notPassed")) + '</span>' +
      '<div class="result-stats"><div><b>' + s.correct + "/" + s.total + '</b><span>' + t("score") + '</span></div>' +
      '<div><b>' + pc + '%</b><span>' + t("acc") + '</span></div></div></div></div></div>' +
      '<div class="row" style="margin-top:24px"><a class="btn" href="#/practice">' + t("backToPractice") + '</a>' +
      '<a class="btn ghost" href="#/review">' + t("reviewMistakes") + '</a></div></div>';
  }

  function viewReview() {
    var p = loadP();
    var ids = Object.keys(p.wrong);
    if (!ids.length) {
      return '<div class="view"><p class="eyebrow">' + t("navReview") + '</p><h1 class="title">' + t("reviewTitle") + '</h1>' +
        '<div class="section"><div class="card empty"><h3>' + t("reviewEmpty") + '</h3><p>' + t("reviewEmptyBody") + '</p>' +
        '<p style="margin-top:18px"><a class="btn" href="#/practice">' + t("ctaPractice") + '</a></p></div></div></div>';
    }
    var map = {};
    QB.forEach(function (q) { map[q.id] = q; });
    var items = ids.map(function (id) { return map[id]; }).filter(Boolean);
    var cards = items.map(function (q, i) {
      var opts = q.o.map(function (txt, j) {
        var cls = j === q.a ? "opt correct" : "opt dim";
        return '<div class="' + cls + '"><span class="key">' + "ABCD"[j] + '</span><span class="txt">' + esc(txt) + '</span></div>';
      }).join("");
      return '<div class="card pad" style="margin-bottom:12px">' +
        '<div class="qmeta"><span class="chip">' + q.s + '</span>' +
        '<span class="chip plain">' + L("missed", "خطأ") + " ×" + (p.wrong[q.id].n || 1) + '</span></div>' +
        '<p class="qstem" style="font-size:16.5px">' + esc(q.q) + '</p>' +
        '<div class="options" style="margin-top:14px">' + opts + '</div>' +
        '<div class="explain"><b class="verdict ok">' + t("explanation") + '</b>' + esc(q.e) +
        (isAr() && q.ar ? '<span class="ar">' + esc(q.ar) + '</span>' : "") + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn ghost sm" type="button" data-drill="' + q.id + '">' + t("drillOne") + '</button></div>' +
        '</div>';
    }).join("");
    return '<div class="view"><p class="eyebrow">' + t("navReview") + '</p>' +
      '<h1 class="title">' + t("reviewTitle") + '</h1><p class="lede">' + t("reviewSub") + '</p>' +
      '<div class="section"><div class="row" style="margin-bottom:16px"><button class="btn" type="button" id="drillAll">' + t("drill") + ' (' + items.length + ')</button></div>' +
      cards + '</div></div>';
  }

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
      if (!d) return '<tr><td><div class="std-cell"><span class="std-code">' + s.code + '</span><span>' + esc(L(s.en, s.ar)) + '</span></div></td><td class="num">—</td><td></td><td class="num">—</td></tr>';
      var pc = pct(d.c, d.t);
      var cls = pc < 50 ? "low" : pc < 75 ? "mid" : "";
      return '<tr><td><div class="std-cell"><span class="std-code">' + s.code + '</span><span>' + esc(L(s.en, s.ar)) + '</span></div></td>' +
        '<td class="num">' + d.c + "/" + d.t + '</td>' +
        '<td style="width:34%"><div class="mini-bar ' + cls + '"><i style="width:' + pc + '%"></i></div></td>' +
        '<td class="num">' + pc + '%</td></tr>';
    }).join("");

    var attempts = p.attempts.slice().reverse().slice(0, 12).map(function (a) {
      var d = new Date(a.at);
      var label = a.type === "mock" ? t("mockShort") : a.type === "diag" ? t("diagShort") : t("practiceShort") + (a.std ? " · " + a.std : "");
      var date = d.toLocaleDateString(isAr() ? "ar-SA" : "en-GB", { day: "2-digit", month: "short" });
      return '<div class="attempt"><div><b>' + label + '</b><small>' + date + " · " + fmtTime(a.secs || 0) + '</small></div>' +
        '<span class="score">' + pct(a.correct, a.total) + '%</span>' +
        '<a class="btn quiet sm" href="#/results/' + a.id + '">' + t("score") + '</a></div>';
    }).join("");

    return '<div class="view"><p class="eyebrow">' + t("navProgress") + '</p>' +
      '<h1 class="title">' + t("progressTitle") + '</h1><p class="lede">' + t("progressSub") + '</p>' +
      '<div class="section"><div class="card pad"><div class="result-stats">' +
      '<div><b>' + p.attempts.length + '</b><span>' + t("attempts") + '</span></div>' +
      '<div><b>' + (best == null ? "—" : best + "%") + '</b><span>' + t("bestMock") + '</span></div>' +
      '<div><b>' + (weak ? weak.code : "—") + '</b><span>' + t("weakest") + '</span></div>' +
      '<div><b>' + answeredQ + '</b><span>' + t("questionsDone") + '</span></div>' +
      '<div><b>' + Object.keys(p.guides || {}).length + '/11</b><span>' + L("guides read", "دليلًا مقروءًا") + '</span></div>' +
      '</div></div></div>' +
      '<div class="section"><div class="section-head"><h2>' + t("perStd") + '</h2></div>' +
      '<div class="card pad"><div class="tablewrap"><table class="breakdown"><thead><tr><th>' + t("standard") + '</th><th>' + t("correctN") + '</th><th></th><th>' + t("acc") + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>' + t("attempts") + '</h2></div>' +
      (attempts ? '<div class="progress-list">' + attempts + '</div>' : '<div class="card empty"><h3>' + t("noAttempts") + '</h3><p>' + t("noAttemptsBody") + '</p></div>') +
      '</div>' +
      '<div class="section"><button class="btn ghost sm" type="button" id="resetBtn">' + t("reset") + '</button></div></div>';
  }

  /* ---------- test intros ---------- */
  function introView(kind) {
    var isMock = kind === "mock";
    var s = loadS();
    var want = kind === "mock" ? "mock" : "diag";
    var canResume = s && s.type === want && s.ids && s.ids.length;
    var title = isMock ? t("mockTitle") : t("diagnosticTitle");
    var sub = isMock ? t("mockSub") : t("diagnosticSub");
    var body = isMock ? t("mockBody") : t("diagBody");
    var weightRows = isMock ? DOMAINS.map(function (d) {
      return '<div class="domain-row"><div class="domain-name"><b>' + esc(L(d.en, d.ar)) + '</b><small>' +
        Math.round(88 * d.w / 100) + " " + L("questions", "سؤالًا") + '</small></div>' +
        '<div class="bar"><i style="width:' + d.w + '%"></i></div><div class="domain-pct">' + d.w + '%</div></div>';
    }).join("") : "";
    return '<div class="view"><p class="eyebrow">' + (isMock ? t("modeMockTag") : t("modeDiagTag")) + '</p>' +
      '<h1 class="title">' + title + '</h1><p class="lede">' + sub + '</p>' +
      '<div class="section"><div class="card pad"><p style="color:var(--ink-2);font-size:15px">' + body + '</p>' +
      (canResume ? '<div class="note warn" style="margin-top:16px">' + t("resumeNote") + '</div>' : "") +
      '<div class="row" style="margin-top:20px">' +
      (canResume ? '<button class="btn" type="button" id="resumeBtn">' + t("resume") + '</button><button class="btn ghost" type="button" id="freshBtn">' + t("discard") + '</button>'
        : '<button class="btn" type="button" id="beginBtn">' + t("begin") + '</button>') +
      '</div></div></div>' +
      (isMock ? '<div class="section"><div class="section-head"><h2>' + t("domTitle") + '</h2></div><div class="domains">' + weightRows + '</div></div>' : "") +
      '</div>';
  }


  /* ---------- learn: guides, plan ---------- */
  function guideRead() { var p = loadP(); return p.guides || {}; }
  function markGuide(code) {
    var p = loadP(); p.guides = p.guides || {};
    if (!p.guides[code]) { p.guides[code] = Date.now(); saveP(p); }
  }

  function viewLearn() {
    var read = guideRead();
    var total = STD.length, done = 0;
    var cards = STD.map(function (s) {
      var g = (window.GUIDES || {})[s.code];
      var isRead = !!read[s.code];
      if (isRead) done++;
      var n = questionsFor(s.code).length;
      var sum = g ? (isAr() && g.arLead ? g.arLead : g.lead) : "";
      return '<a class="lcard' + (isRead ? " read" : "") + '" href="#/learn/' + s.code + '">' +
        '<span class="lcard-top"><span class="std-code">' + s.code + '</span>' +
        '<span class="lcard-w">' + s.w + '%</span></span>' +
        '<h3>' + esc(L(s.en, s.ar)) + '</h3>' +
        '<p>' + esc(sum) + '</p>' +
        '<span class="lcard-foot">' + (g ? g.sections.length + " " + L("sections", "أقسام") + " · " : "") +
        n + " " + t("qs") + " · " + (isRead ? "✓ " + L("read", "تمت القراءة") : L("not read yet", "لم تُقرأ بعد")) + '</span></a>';
    }).join("");
    var pctRead = pct(done, total);
    return '<div class="view"><p class="eyebrow">' + t("navLearn") + '</p>' +
      '<h1 class="title">' + t("learnTitle") + '</h1>' +
      '<p class="lede">' + L("Every standard on the paper, taught in full: what it covers, how the exam tests it, worked examples, the traps, and the terms you must know. Each guide ends with a drill on that standard, so reading and practice happen the same day.",
        "كل معيار في الورقة مشروح بالكامل: ماذا يغطي، وكيف يختبره الاختبار، وأمثلة محلولة، والمصائد، والمصطلحات التي يجب معرفتها. وينتهي كل دليل بتدريب على المعيار نفسه.") + '</p>' +
      '<div class="section"><div class="card pad learn-meter"><div><b>' + done + " / " + total + '</b><span>' + L("guides read", "دليلًا مقروءًا") + '</span></div>' +
      '<div class="meter"><i style="width:' + pctRead + '%"></i></div>' +
      '<a class="btn ghost sm" href="#/plan">' + t("navPlan") + '</a></div></div>' +
      '<div class="section"><div class="lcards">' + cards + '</div></div></div>';
  }

  function viewGuide(code) {
    var s = STD_MAP[code], g = (window.GUIDES || {})[code];
    if (!s) return viewLearn();
    if (!g) return '<div class="view"><h1 class="title">' + esc(code) + '</h1><p class="lede">' + L("Guide coming soon.", "الدليل قريبًا.") + '</p></div>';
    var read = guideRead();
    var isRead = !!read[code];
    var idx = STD.map(function (x) { return x.code; }).indexOf(code);
    var prev = STD[idx - 1], next = STD[idx + 1];
    var n = questionsFor(code).length;

    var toc = g.sections.map(function (sec, i) {
      return '<a href="#sec-' + (i + 1) + '" data-toc="' + (i + 1) + '">' + esc(sec.h) + '</a>';
    }).join("");

    var secs = g.sections.map(function (sec, i) {
      var body = (sec.body || []).map(function (t1) { return '<p>' + esc(t1) + '</p>'; }).join("");
      var list = sec.list ? '<ul class="g-list">' + sec.list.map(function (li) { return '<li>' + esc(li) + '</li>'; }).join("") + '</ul>' : "";
      var table = sec.table ? '<div class="tablewrap"><table class="g-table"><thead><tr>' +
        sec.table.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") + '</tr></thead><tbody>' +
        sec.table.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") +
        '</tbody></table></div>' : "";
      var ex = sec.example ? '<div class="g-example"><span class="g-ex-label">' + L("Exam-style example", "مثال على نمط الاختبار") + '</span>' +
        '<p class="g-ex-q">' + esc(sec.example.q) + '</p>' +
        '<p class="g-ex-a"><span class="g-tick">✓</span>' + esc(sec.example.a) + '</p>' +
        '<p class="g-ex-why">' + esc(sec.example.why) + '</p></div>' : "";
      var arNote = sec.ar ? '<p class="g-ar" dir="rtl">' + esc(sec.ar) + '</p>' : "";
      return '<section class="g-sec" id="sec-' + (i + 1) + '"><h2><span class="g-num">' + (i + 1) + '</span>' + esc(sec.h) + '</h2>' +
        body + list + table + ex + arNote + '</section>';
    }).join("");

    var traps = g.traps && g.traps.length ? '<section class="g-sec g-traps"><h2><span class="g-num">!</span>' + L("Traps the exam sets", "مصائد يضعها الاختبار") + '</h2>' +
      '<ul class="g-list">' + g.traps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></section>' : "";

    var terms = g.terms && g.terms.length ? '<section class="g-sec g-terms"><h2><span class="g-num">≡</span>' + L("Terms you must know", "مصطلحات يجب معرفتها") + '</h2>' +
      '<div class="terms">' + g.terms.map(function (x) {
        return '<div class="term"><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></div>';
      }).join("") + '</div></section>' : "";

    var words = (g.lead + " " + g.sections.map(function (x) {
      return (x.body || []).join(" ") + " " + (x.list || []).join(" ");
    }).join(" ")).split(/\s+/).length;
    var mins = Math.max(3, Math.round(words / 190));

    return '<div class="g-progress"><i id="gBar"></i></div>' +
      '<div class="view guide">' +
      '<div class="g-hero"><span class="g-hero-code">' + code + '</span>' +
      '<p class="eyebrow"><a href="#/learn">' + t("navLearn") + '</a> · ' + code + ' · ' + s.w + '% ' + L("of the paper", "من الورقة") + '</p>' +
      '<h1 class="g-title">' + esc(L(s.en, s.ar)) + '</h1>' +
      '<p class="lede">' + esc(isAr() && g.arLead ? g.arLead : g.lead) + '</p>' +
      '<div class="g-meta"><span>' + g.sections.length + " " + L("sections", "أقسام") + '</span><span>' + mins + " " + L("min read", "دقيقة قراءة") + '</span><span>' + n + " " + t("qs") + '</span>' +
      '<span>' + (isRead ? "✓ " + L("read", "تمت القراءة") : L("not marked as read", "لم تُعلَّم كمقروءة")) + '</span>' +
      '<button class="btn quiet sm" type="button" id="printGuide">' + L("Print", "طباعة") + '</button></div></div>' +
      '<div class="g-layout"><aside class="g-toc"><b>' + L("Contents", "المحتويات") + '</b>' + toc +
      '<a href="#/practice/' + code + '" class="g-toc-cta">' + t("startPractice") + '</a></aside>' +
      '<article class="g-body">' + secs + traps + terms +
      '<div class="g-cta"><div><b>' + L("Now drill this standard", "تدرّب على هذا المعيار الآن") + '</b>' +
      '<span>' + n + " " + L("questions with an explanation for every answer.", "سؤالًا مع شرح لكل إجابة.") + '</span></div>' +
      '<a class="btn" href="#/practice/' + code + '">' + t("startPractice") + '</a></div>' +
      '<div class="g-nav">' + (prev ? '<a class="btn quiet sm" href="#/learn/' + prev.code + '">← ' + prev.code + '</a>' : '<span></span>') +
      (next ? '<a class="btn quiet sm" href="#/learn/' + next.code + '">' + next.code + ' →</a>' : '<span></span>') + '</div>' +
      '</article></div></div>';
  }

  function viewPlan() {
    var P = window.PLAN || { phases: [] };
    var p = loadP();
    p.plan = p.plan || {};
    var allDays = 0, doneDays = 0;
    var phases = (P.phases || []).map(function (ph) {
      var days = ph.days.map(function (d) {
        var key = ph.id + "-" + d.d;
        allDays++;
        var done = !!p.plan[key];
        if (done) doneDays++;
        return '<div class="daycard' + (done ? " done" : "") + '">' +
          '<div class="day-head"><span class="day-n">' + d.d + '</span>' +
          '<div><b>' + esc(isAr() ? d.ar : d.title) + '</b></div>' +
          '<button class="daycheck" type="button" data-day="' + key + '" aria-label="toggle">' + (done ? "✓" : "") + '</button></div>' +
          '<ul class="day-tasks">' + d.tasks.map(function (tk) {
            return '<li><a href="' + tk.href + '">' + esc(tk.label) + '</a></li>';
          }).join("") + '</ul></div>';
      }).join("");
      return '<section class="phase"><div class="phase-head"><h2>' + esc(isAr() ? ph.ar : ph.title) + '</h2>' +
        '<p>' + esc(isAr() ? ph.arNote : ph.note) + '</p></div><div class="days">' + days + '</div></section>';
    }).join("");

    var pb = P.playbook || { items: [] };
    var pbHtml = (pb.items || []).map(function (it) {
      return '<div class="pb-item"><h3>' + esc(isAr() ? it.ar : it.h) + '</h3>' +
        '<p>' + esc(it.body) + '</p>' +
        (it.bullets ? '<ul class="g-list">' + it.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join("") + '</ul>' : "") + '</div>';
    }).join("");

    return '<div class="view"><p class="eyebrow">' + t("navPlan") + '</p>' +
      '<h1 class="title">' + t("planTitle") + '</h1>' +
      '<p class="lede">' + esc(isAr() ? P.arIntro : P.intro) + '</p>' +
      '<div class="section"><div class="card pad learn-meter"><div><b>' + doneDays + " / " + allDays + '</b><span>' + L("days done", "يومًا مكتملًا") + '</span></div>' +
      '<div class="meter"><i style="width:' + pct(doneDays, allDays) + '%"></i></div>' +
      '<a class="btn ghost sm" href="#/learn">' + t("navLearn") + '</a></div></div>' +
      phases +
      '<section class="section playbook"><div class="section-head"><div><p class="eyebrow">' + L("Before the exam", "قبل الاختبار") + '</p><h2>' + esc(isAr() ? pb.arTitle : pb.title) + '</h2></div></div>' +
      '<div class="pb-grid">' + pbHtml + '</div></section></div>';
  }

  /* ---------- render ---------- */
  function render() {
    $$("dialog.sheet").forEach(function (d) { try { if (d.open) d.close(); d.remove(); } catch (e) {} });
    var r = parse();
    var app = $("#app");
    if (!(r.name === "practice" && r.param) && r.name !== "summary") {
      if (run && run.mode === "test") persistSession();
      stopTick();
      run = null;
    }
    setActiveNav(r.name);
    if (r.name === "home") { app.innerHTML = viewHome(); }
    else if (r.name === "practice") {
      if (r.param && STD_MAP[r.param]) {
        startRun({ mode: "practice", type: "practice", std: r.param });
        return;
      }
      app.innerHTML = viewPractice();
    }
    else if (r.name === "mock" || r.name === "diagnostic") { app.innerHTML = introView(r.name); }
    else if (r.name === "results") { app.innerHTML = viewResults(r.param); }
    else if (r.name === "summary") { app.innerHTML = viewSummary(); }
    else if (r.name === "review") { app.innerHTML = viewReview(); }
    else if (r.name === "progress") { app.innerHTML = viewProgress(); }
    else if (r.name === "learn") {
      if (r.param && STD_MAP[r.param]) app.innerHTML = viewGuide(r.param);
      else app.innerHTML = viewLearn();
    }
    else if (r.name === "plan") { app.innerHTML = viewPlan(); }
    else { app.innerHTML = viewHome(); }

    // entrance animation for bars, reveal, counters
    requestAnimationFrame(function () {
      $$("#app .bar i[data-w]").forEach(function (el) { el.style.width = el.getAttribute("data-w") + "%"; });
      revealOn();
      countUp();
    });
    headHeight();
    bindView();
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

  function countUp() {
    $$("#app [data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (!target) return;
      var t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 900);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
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
      if (s && resumeRun(s)) toast(t("resumeToast")); else go("#/" + kind);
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
      if (ids.length) startRun({ mode: "practice", type: "practice", ids: ids, std: null });
    });
    $$("#app [data-drill]").forEach(function (b) {
      b.addEventListener("click", function () {
        startRun({ mode: "practice", type: "practice", ids: [b.getAttribute("data-drill")], std: null });
      });
    });
    var printG = $("#printGuide");
    if (printG) printG.addEventListener("click", function () { window.print(); });
    $$("#app [data-day]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = loadP(); p.plan = p.plan || {};
        var k = b.getAttribute("data-day");
        if (p.plan[k]) delete p.plan[k]; else p.plan[k] = Date.now();
        saveP(p); render();
      });
    });
    var gb = $("#gBar");
    if (gb) {
      var art = $("#app .guide");
      var onScroll = function () {
        if (!art) return;
        var top = art.getBoundingClientRect().top + window.scrollY - 80;
        var h = art.offsetHeight;
        var seen = Math.min(1, Math.max(0, (window.scrollY - top) / Math.max(1, h - 200)));
        gb.style.width = Math.round(seen * 100) + "%";
        if (seen > 0.85) markGuide(parse().param);
      };
      window.removeEventListener("scroll", window.__gScroll || function () {});
      window.__gScroll = onScroll;
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    var reset = $("#resetBtn");
    if (reset) reset.addEventListener("click", function () {
      if (document.querySelector("dialog.sheet[open]")) return;
      var dlg = document.createElement("dialog");
      dlg.className = "sheet";
      dlg.innerHTML = '<div class="sheet-body"><h3>' + t("resetQ") + '</h3><p>' + t("resetBody") + '</p>' +
        '<div class="sheet-actions"><button class="btn ghost" value="cancel" type="button">' + t("cancel") + '</button>' +
        '<button class="btn danger" value="ok" type="button">' + t("reset") + '</button></div></div>';
      document.body.appendChild(dlg);
      dlg.showModal();
      dlg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.value === "ok") { saveP(blank()); clearS(); dlg.close(); render(); toast(t("savedToast")); }
        else dlg.close();
      });
      dlg.addEventListener("close", function () { dlg.remove(); });
    });
  }

  /* ---------- boot ---------- */
  function init() {
    try { var saved = localStorage.getItem(LKEY); if (saved === "ar" || saved === "en") lang = saved; } catch (e) {}
    applyLang();
    headHeight();
    $("#langBtn").addEventListener("click", function () {
      lang = isAr() ? "en" : "ar";
      try { localStorage.setItem(LKEY, lang); } catch (e) {}
      applyLang();
      if (run) renderRun(); else render();
    });
    window.addEventListener("hashchange", render);
    document.addEventListener("keydown", function (e) {
      if (!run || e.target.matches("input,textarea,select")) return;
      var k = e.key;
      if (["1", "2", "3", "4"].indexOf(k) !== -1) {
        answer(parseInt(k, 10) - 1);
      } else if (k === "ArrowRight" && !isAr()) { if (run.idx < run.qs.length - 1) { run.idx++; persistSession(); renderRun(); } }
      else if (k === "ArrowLeft" && !isAr()) { if (run.idx > 0) { run.idx--; persistSession(); renderRun(); } }
      else if (k === "ArrowLeft" && isAr()) { if (run.idx < run.qs.length - 1) { run.idx++; persistSession(); renderRun(); } }
      else if (k === "ArrowRight" && isAr()) { if (run.idx > 0) { run.idx--; persistSession(); renderRun(); } }
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
