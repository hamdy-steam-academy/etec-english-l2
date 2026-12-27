/* Activities: flashcards, matching, ordering, quick checks.
   They read the guides and the question bank, and write mastery through window.APP. */
(function () {
  "use strict";
  var A = function () { return window.APP; };

  function termsOf(code) {
    var g = (window.GUIDES || {})[code];
    return g && g.terms ? g.terms : [];
  }
  function allTerms() {
    var out = [];
    Object.keys(window.GUIDES || {}).forEach(function (code) {
      termsOf(code).forEach(function (t) { out.push({ code: code, t: t.t, d: t.d }); });
    });
    return out;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* ---------- flashcards ---------- */
  var deck = [], di = 0, deckCode = null;

  function cardsHTML(code) {
    deckCode = code;
    deck = code === "all" ? shuffle(allTerms()) : shuffle(termsOf(code).map(function (t) { return { code: code, t: t.t, d: t.d }; }));
    di = 0;
    if (!deck.length) return '<div class="card pad"><p>No terms for this standard yet.</p></div>';
    var p = A().loadP();
    var known = (p.skills && p.skills.cards && p.skills.cards[code]) || 0;
    return '<div class="act-wrap" id="cardAct">' +
      '<div class="act-head"><div><b>' + deck.length + ' cards</b><span>' + (known ? known + ' marked known before' : 'new deck') + '</span></div>' +
      '<div class="act-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Deck progress"><i id="cardMeter" style="width:0%"></i></div></div>' +
      '<div class="flash" id="flash" data-flipped="0" tabindex="0" role="button" aria-label="Flashcard, activate to flip">' +
      '<div class="flash-inner"><div class="flash-face front"><span class="flash-tag">term</span><b id="cardTerm"></b>' +
      '<button class="speak" type="button" id="speakBtn" aria-label="Say the term">sound</button></div>' +
      '<div class="flash-face back"><span class="flash-tag">meaning</span><span id="cardDef"></span></div></div></div>' +
      '<div class="act-row"><button class="btn ghost sm" type="button" id="againBtn">Again</button>' +
      '<button class="btn sm" type="button" id="knowBtn">I know this</button></div>' +
      '<p class="hint" id="cardCount"></p></div>';
  }

  function paintCard() {
    var el = document.getElementById("flash");
    if (!el || !deck.length) return;
    var c = deck[di % deck.length];
    el.dataset.flipped = "0";
    document.getElementById("cardTerm").textContent = c.t;
    document.getElementById("cardDef").textContent = c.d;
    document.getElementById("cardCount").textContent = "Card " + ((di % deck.length) + 1) + " of " + deck.length;
    document.getElementById("cardMeter").style.width = Math.round((di / deck.length) * 100) + "%";
  }

  function nextCard(known) {
    var c = deck[di % deck.length];
    if (known) A().cardKnown(deckCode, c.t);
    di++;
    if (di >= deck.length) {
      A().finishDeck(deckCode, deck.length);
      paintCard();
      A().toast("Deck finished · +40 points");
      return;
    }
    paintCard();
  }

  function bindCards() {
    var el = document.getElementById("flash");
    if (!el) return;
    paintCard();
    var flip = function () { el.dataset.flipped = el.dataset.flipped === "1" ? "0" : "1"; };
    el.addEventListener("click", function (e) { if (e.target.id !== "speakBtn") flip(); });
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    var sp = document.getElementById("speakBtn");
    if (sp) sp.addEventListener("click", function (e) {
      e.stopPropagation();
      var c = deck[di % deck.length];
      if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(c.t); u.rate = .9; speechSynthesis.speak(u); }
    });
    document.getElementById("knowBtn").addEventListener("click", function () { nextCard(true); });
    document.getElementById("againBtn").addEventListener("click", function () { nextCard(false); });
  }

  /* ---------- matching ---------- */
  var mSel = null, mLeft = [], mDone = 0, mTries = 0;

  function matchHTML(code) {
    var pool = code === "all" ? allTerms() : termsOf(code).map(function (t) { return { code: code, t: t.t, d: t.d }; });
    if (pool.length < 4) return '<div class="card pad"><p>Not enough terms for a matching set.</p></div>';
    var pick = shuffle(pool).slice(0, Math.min(5, pool.length));
    mLeft = pick; mDone = 0; mTries = 0; mSel = null;
    return '<div class="act-wrap" id="matchAct" data-code="' + code + '">' +
      '<div class="act-head"><div><b>Match each term to its meaning</b><span>tap a term, then its definition</span></div>' +
      '<div class="act-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Matching progress"><i id="matchMeter" style="width:0%"></i></div></div>' +
      '<div class="match-grid"><div class="mcol">' +
      pick.map(function (x, i) { return '<button class="mitem" type="button" data-term="' + esc(x.t) + '" data-i="' + i + '">' + esc(x.t) + '</button>'; }).join("") +
      '</div><div class="mcol">' +
      shuffle(pick).map(function (x) { return '<button class="mitem def" type="button" data-def="' + esc(x.t) + '">' + esc(x.d) + '</button>'; }).join("") +
      '</div></div><p class="hint" id="matchMsg">Pick a term on the left.</p></div>';
  }

  function bindMatch() {
    var root = document.getElementById("matchAct");
    if (!root) return;
    root.addEventListener("click", function (e) {
      var b = e.target.closest(".mitem");
      if (!b || b.classList.contains("ok")) return;
      if (b.dataset.term) {
        $$("#matchAct [data-term]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel"); mSel = b.dataset.term;
        document.getElementById("matchMsg").textContent = 'Now find the meaning of "' + mSel + '".';
        return;
      }
      if (b.dataset.def) {
        if (!mSel) { document.getElementById("matchMsg").textContent = "Pick a term on the left first."; return; }
        mTries++;
        if (b.dataset.def === mSel) {
          b.classList.add("ok");
          $$("#matchAct [data-term]").forEach(function (x) { if (x.dataset.term === mSel) x.classList.add("ok"); });
          mDone++; mSel = null;
          document.getElementById("matchMeter").style.width = Math.round((mDone / mLeft.length) * 100) + "%";
          document.getElementById("matchMsg").textContent = mDone === mLeft.length ? "All matched in " + mTries + " tries." : "Correct. " + mDone + " of " + mLeft.length + ".";
          if (mDone === mLeft.length) A().finishMatch(root.dataset.code, mTries, mLeft.length);
        } else {
          b.classList.add("bad");
          setTimeout(function () { b.classList.remove("bad"); }, 500);
          document.getElementById("matchMsg").textContent = "Not that one. Try again.";
        }
      }
    });
  }

  /* ---------- ordering ---------- */
  var ORDERS = {
    "6.9.1": { title: "A skills lesson, in order", items: ["Lead in to the topic", "Pre-teach the key vocabulary", "First listening for gist", "Second listening for detail", "Post-task discussion using the new language"] },
    "6.9.2": { title: "Writing a lesson plan, in order", items: ["Set the aim of the lesson", "Choose the stages that reach it", "Decide the interaction for each stage", "Write the procedure with timings", "Plan how you will check learning"] },
    "6.9.3": { title: "Building a test, in order", items: ["Decide the purpose: formative or summative", "Write items against the objective", "Trial the items before use", "Mark against a rubric", "Feed the result back into teaching"] },
    "6.9.4": { title: "The methods, oldest first", items: ["Grammar-Translation", "The Direct Method", "Audiolingualism", "Communicative Language Teaching", "Task-based learning"] },
    "6.9.5": { title: "Choosing materials, in order", items: ["Analyse the learners and the aim", "Choose authentic or created material", "Adapt the level of the text", "Add support and a task", "Evaluate it after the lesson"] },
    "6.9.6": { title: "Planning for a mixed class, in order", items: ["Identify the range of levels", "Keep one objective for the class", "Plan the support for the weakest", "Plan the stretch for the fastest", "Assess everyone against the same objective"] },
    "6.9.7": { title: "Running a group task, in order", items: ["Give instructions and demonstrate", "Set the grouping and the time", "Monitor without interrupting", "Note language to work on later", "Give feedback after the task"] },
    "6.9.8": { title: "An error, from the theory side", items: ["A learner says 'goed'", "The error shows rule construction", "The teacher recasts the correct form", "The learner notices the gap", "The form appears correctly later"] },
    "6.9.9": { title: "From situation to decision, in order", items: ["Read the classroom situation", "Name the theory at work", "Choose the practice that theory implies", "Check it against this class", "Decide what to do next lesson"] },
    "6.9.10": { title: "From smallest unit to largest", items: ["Phoneme", "Morpheme", "Word", "Phrase", "Sentence"] },
    "6.9.11": { title: "Teaching a new structure, in order", items: ["Establish the meaning in context", "Highlight the form", "Work on the pronunciation", "Controlled practice", "Free production"] }
  };

  var oState = null;

  function orderHTML(code) {
    var set = ORDERS[code] || ORDERS["6.9.2"];
    oState = { code: code, correct: set.items.slice(), items: shuffle(set.items) };
    return '<div class="act-wrap" id="orderAct"><div class="act-head"><div><b>' + esc(set.title) + '</b>' +
      '<span>drag, or use the arrows, then check</span></div></div>' +
      '<ul class="order-list" id="orderList">' + oState.items.map(function (it, i) {
        return '<li class="oitem" draggable="true" data-i="' + i + '"><span class="drag">::</span><span class="olabel">' + esc(it) + '</span>' +
          '<span class="oarrows"><button type="button" data-up="' + i + '" aria-label="Move up">up</button>' +
          '<button type="button" data-down="' + i + '" aria-label="Move down">down</button></span></li>';
      }).join("") + '</ul>' +
      '<div class="act-row"><button class="btn sm" type="button" id="orderCheck">Check the order</button>' +
      '<button class="btn ghost sm" type="button" id="orderReset">Shuffle again</button></div>' +
      '<p class="hint" id="orderMsg"></p></div>';
  }

  function paintOrder() {
    var list = document.getElementById("orderList");
    if (!list) return;
    list.innerHTML = oState.items.map(function (it, i) {
      return '<li class="oitem" draggable="true" data-i="' + i + '"><span class="drag">::</span><span class="olabel">' + esc(it) + '</span>' +
        '<span class="oarrows"><button type="button" data-up="' + i + '" aria-label="Move up">up</button>' +
        '<button type="button" data-down="' + i + '" aria-label="Move down">down</button></span></li>';
    }).join("");
  }

  function bindOrder() {
    var root = document.getElementById("orderAct");
    if (!root || !oState) return;
    root.addEventListener("click", function (e) {
      var up = e.target.closest("[data-up]"), down = e.target.closest("[data-down]");
      if (up) { var i = +up.dataset.up; if (i > 0) { var a = oState.items[i - 1]; oState.items[i - 1] = oState.items[i]; oState.items[i] = a; paintOrder(); } return; }
      if (down) { var j = +down.dataset.down; if (j < oState.items.length - 1) { var b = oState.items[j + 1]; oState.items[j + 1] = oState.items[j]; oState.items[j] = b; paintOrder(); } return; }
      if (e.target.id === "orderReset") { oState.items = shuffle(oState.correct); paintOrder(); document.getElementById("orderMsg").textContent = ""; return; }
      if (e.target.id === "orderCheck") {
        var ok = oState.items.every(function (v, k) { return v === oState.correct[k]; });
        var msg = document.getElementById("orderMsg");
        msg.textContent = ok ? "In the right order. +30 points." : "Not yet. The green marks show what is already in place.";
        msg.className = "hint " + (ok ? "good" : "bad");
        $$("#orderList .oitem").forEach(function (li, k) { li.classList.toggle("ok", oState.items[k] === oState.correct[k]); });
        if (ok) A().finishOrder(oState.code);
      }
    });
    var dragSrc = null;
    root.addEventListener("dragstart", function (e) {
      var li = e.target.closest(".oitem"); if (!li) return;
      dragSrc = +li.dataset.i; li.classList.add("dragging");
      if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
    });
    root.addEventListener("dragend", function (e) {
      var li = e.target.closest(".oitem"); if (li) li.classList.remove("dragging");
    });
    root.addEventListener("dragover", function (e) {
      var li = e.target.closest(".oitem"); if (!li) return;
      e.preventDefault(); li.classList.add("over");
    });
    root.addEventListener("dragleave", function (e) {
      var li = e.target.closest(".oitem"); if (li) li.classList.remove("over");
    });
    root.addEventListener("drop", function (e) {
      var li = e.target.closest(".oitem"); if (!li || dragSrc == null) return;
      e.preventDefault();
      var to = +li.dataset.i;
      var moved = oState.items.splice(dragSrc, 1)[0];
      oState.items.splice(to, 0, moved);
      dragSrc = null;
      paintOrder();
    });
  }

  /* ---------- quick check ---------- */
  function quickCheckHTML(code) {
    var qs = (window.QB || []).filter(function (q) { return q.s === code; });
    if (qs.length < 3) return "";
    var pick = shuffle(qs).slice(0, 3);
    return '<section class="g-sec quickcheck" id="quickcheck"><h2><span class="g-num">?</span>Check yourself</h2>' +
      '<p class="qc-lead">Three questions on this standard. Answer, and the reason follows immediately.</p>' +
      pick.map(function (q, i) {
        return '<div class="qc" data-qid="' + q.id + '"><p class="qstem">' + (i + 1) + ". " + esc(q.q) + "</p>" +
          '<div class="options" role="radiogroup" aria-label="Question ' + (i + 1) + '">' +
          q.o.map(function (o, j) {
            return '<button class="opt" type="button" role="radio" aria-checked="false" data-oi="' + j + '">' +
              '<span class="key" aria-hidden="true">' + "ABCD"[j] + '</span><span class="txt">' + esc(o) + '</span></button>';
          }).join("") + '</div><div class="qc-fb" role="status" aria-live="polite"></div></div>';
      }).join("") + '</section>';
  }

  function bindQuickCheck() {
    var root = document.getElementById("quickcheck");
    if (!root) return;
    var state = {};
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-oi]");
      if (!b) return;
      var card = b.closest(".qc");
      var q = (window.QB || []).filter(function (x) { return x.id === card.dataset.qid; })[0];
      if (!q || state[card.dataset.qid]) return;
      state[card.dataset.qid] = true;
      var pick = +b.dataset.oi;
      card.querySelectorAll("[data-oi]").forEach(function (o) {
        var j = +o.dataset.oi;
        o.setAttribute("aria-checked", j === pick ? "true" : "false");
        o.classList.add(j === q.a ? "correct" : j === pick ? "wrong" : "dim");
        o.disabled = true;
      });
      var fb = card.querySelector(".qc-fb");
      fb.innerHTML = '<b class="verdict ' + (pick === q.a ? "ok" : "no") + '">' +
        (pick === q.a ? "Correct" : "The answer is " + "ABCD"[q.a]) + "</b>" + esc(q.e);
      A().quickAnswer(q.id, pick === q.a);
    });
  }

  window.ACT = {
    cardsHTML: cardsHTML, bindCards: bindCards,
    matchHTML: matchHTML, bindMatch: bindMatch,
    orderHTML: orderHTML, bindOrder: bindOrder,
    quickCheckHTML: quickCheckHTML, bindQuickCheck: bindQuickCheck,
    ORDERS: ORDERS
  };
})();
