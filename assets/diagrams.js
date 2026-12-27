/* Diagrams that carry the idea of each standard. Inline SVG, no images to load. */
(function () {
  "use strict";
  function s(vb, body, cls) {
    return '<svg class="diag-svg ' + (cls || "") + '" viewBox="' + vb + '" role="img" aria-hidden="true">' + body + '</svg>';
  }
  function t(x, y, txt, size, fill, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" font-family="Helvetica,Arial,sans-serif" font-size="' + (size || 11) +
      '" fill="' + (fill || "#3a4742") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") +
      (weight ? ' font-weight="' + weight + '"' : "") + ">" + txt + "</text>";
  }

  /* 6.9.1 — the four skills, and where they meet */
  function skills() {
    var seg = function (d, label, sub, i, cls) {
      return '<g class="wheel-seg" data-seg="' + i + '" tabindex="0" role="button" aria-label="' + label + '">' +
        '<path d="' + d + '" class="' + cls + '"/>' +
        '<text class="seg-t" x="' + (i < 2 ? 360 : 360) + '" y="' + (i === 0 ? 62 : i === 1 ? 186 : i === 2 ? 62 : 186) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#0a5c4c">' + label + "</text>" +
        '<text x="360" y="' + (i === 0 ? 78 : i === 1 ? 202 : i === 2 ? 78 : 202) + '" text-anchor="middle" font-size="9.5" fill="#6d7873">' + sub + "</text></g>";
    };
    return '<div class="diag diag-skills">' + s("0 0 720 240",
      '<rect x="150" y="14" width="420" height="212" rx="18" fill="#fbfaf6" stroke="#e2ddd1"/>' +
      '<g class="wheel">' +
      '<circle cx="360" cy="120" r="86" fill="none" stroke="#eeeae0" stroke-width="1"/>' +
      '<path class="seg-a" d="M360 34a86 86 0 0 1 86 86h-86z"/>' +
      '<path class="seg-b" d="M446 120a86 86 0 0 1-86 86v-86z"/>' +
      '<path class="seg-c" d="M360 206a86 86 0 0 1-86-86h86z"/>' +
      '<path class="seg-d" d="M274 120a86 86 0 0 1 86-86v86z"/>' +
      '<circle cx="360" cy="120" r="34" fill="#0a5c4c"/>' +
      t(360, 116, "INTEGRATION", 7.5, "#fff", "middle", 700) + t(360, 128, "all four", 8.5, "rgba(255,255,255,.75)", "middle") +
      "</g>" +
      '<g class="wheel-labels">' +
      '<g data-seg="0" class="wheel-seg"><rect x="470" y="46" width="112" height="30" rx="9" fill="#e4efe9"/><text x="482" y="65" font-size="11.5" font-weight="700" fill="#07473b">Listening</text></g>' +
      '<g data-seg="1" class="wheel-seg"><rect x="470" y="164" width="112" height="30" rx="9" fill="#e4efe9"/><text x="482" y="183" font-size="11.5" font-weight="700" fill="#07473b">Speaking</text></g>' +
      '<g data-seg="2" class="wheel-seg"><rect x="140" y="164" width="112" height="30" rx="9" fill="#f7efdc"/><text x="152" y="183" font-size="11.5" font-weight="700" fill="#7a5c1d">Writing</text></g>' +
      '<g data-seg="3" class="wheel-seg"><rect x="140" y="46" width="112" height="30" rx="9" fill="#f7efdc"/><text x="152" y="65" font-size="11.5" font-weight="700" fill="#7a5c1d">Reading</text></g>' +
      "</g>" +
      t(360, 220, "receptive on the left, productive on the right", 9.5, "#9aa39e", "middle")
    ) + '<p class="diag-note" id="skillsNote">Tap a skill to see what the exam asks of it.</p></div>';
  }

  /* 6.9.2 — lesson stages */
  function stages() {
    var st = [["Lead-in", "5", "interest, schema"], ["Presentation", "10", "meaning, form, sound"], ["Practice", "15", "controlled"], ["Production", "15", "free use"], ["Review", "5", "retrieval"]];
    var x = 26, out = "";
    st.forEach(function (v, i) {
      out += '<g class="stage" data-stage="' + i + '"><rect x="' + x + '" y="78" width="118" height="66" rx="12" fill="' + (i === 3 ? "#0a5c4c" : "#fbfaf6") + '" stroke="' + (i === 3 ? "#0a5c4c" : "#e2ddd1") + '"/>' +
        '<text x="' + (x + 12) + '" y="102" font-size="11.5" font-weight="700" fill="' + (i === 3 ? "#fff" : "#111a17") + '">' + v[0] + "</text>" +
        '<text x="' + (x + 12) + '" y="118" font-size="9.5" fill="' + (i === 3 ? "rgba(255,255,255,.75)" : "#6d7873") + '">' + v[2] + "</text>" +
        '<text x="' + (x + 12) + '" y="134" font-size="10" fill="' + (i === 3 ? "#e3c98a" : "#9a7628") + '">' + v[1] + " min</text></g>";
      if (i < st.length - 1) out += '<path d="M' + (x + 122) + ' 111h10" stroke="#bcd7cd" stroke-width="1.5" marker-end="url(#ar)"/>';
      x += 136;
    });
    return '<div class="diag">' + s("0 0 720 190",
      '<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#bcd7cd"/></marker></defs>' +
      t(26, 30, "One lesson, five stages", 14, "#111a17", null, 700) +
      t(26, 50, "A plan is judged by whether the stages follow each other and whether the time matches the aim.", 10.5, "#6d7873") +
      out + t(26, 172, "Practice is controlled accuracy; production is free use. The order is not decorative.", 9.5, "#9aa39e")
    ) + "</div>";
  }

  /* 6.9.3 — the assessment matrix */
  function assessment() {
    var cell = function (x, y, head, sub, ex) {
      return '<rect x="' + x + '" y="' + y + '" width="196" height="76" rx="12" fill="#fbfaf6" stroke="#e2ddd1"/>' +
        '<text x="' + (x + 14) + '" y="' + (y + 24) + '" font-size="11.5" font-weight="700" fill="#0a5c4c">' + head + "</text>" +
        '<text x="' + (x + 14) + '" y="' + (y + 41) + '" font-size="9.5" fill="#6d7873">' + sub + "</text>" +
        '<text x="' + (x + 14) + '" y="' + (y + 61) + '" font-size="10" fill="#9a7628">' + ex + "</text>";
    };
    return '<div class="diag">' + s("0 0 720 240",
      t(96, 24, "Formative", 11, "#6d7873", "middle", 700) + t(316, 24, "Summative", 11, "#6d7873", "middle", 700) +
      t(34, 96, "Formal", 11, "#6d7873", "middle", 700) + t(34, 176, "Informal", 11, "#6d7873", "middle", 700) +
      cell(96, 34, "Placement test", "decides the level, before teaching", "high reliability, not learning") +
      cell(316, 34, "End-of-course exam", "measures achievement, after", "washback matters here") +
      cell(96, 116, "Exit ticket", "one question at the door", "formative in a formal wrapper") +
      cell(316, 116, "Observation", "notes during pair work", "valid, low reliability") +
      t(540, 60, "Validity:", 10, "#111a17", null, 700) + t(540, 76, "tests what it claims", 9.5, "#6d7873") +
      t(540, 108, "Reliability:", 10, "#111a17", null, 700) + t(540, 124, "same result twice", 9.5, "#6d7873") +
      t(540, 156, "Washback:", 10, "#111a17", null, 700) + t(540, 172, "the effect on teaching", 9.5, "#6d7873")
    ) + "</div>";
  }

  /* 6.9.4 — the methods timeline */
  function methods() {
    var m = [["Grammar-Translation", "1840s", "rules, translation"], ["Direct Method", "1890s", "no L1, oral first"],
      ["Audiolingualism", "1950s", "drills, habit"], ["CLT", "1970s", "meaning, function"], ["Task-based / CLIL", "1990s", "task, content"]];
    var x = 60, out = '<line x1="40" y1="130" x2="690" y2="130" stroke="#e2ddd1" stroke-width="2"/>';
    m.forEach(function (v, i) {
      var up = i % 2 === 0;
      out += '<circle cx="' + x + '" cy="130" r="7" fill="' + (up ? "#0a5c4c" : "#9a7628") + '"/>' +
        '<line x1="' + x + '" y1="' + (up ? 123 : 137) + '" x2="' + x + '" y2="' + (up ? 86 : 174) + '" stroke="#d9d3c4" stroke-width="1"/>' +
        '<text x="' + x + '" y="' + (up ? 74 : 192) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111a17">' + v[0] + "</text>" +
        '<text x="' + x + '" y="' + (up ? 60 : 206) + '" text-anchor="middle" font-size="9" fill="#9a7628">' + v[1] + "</text>" +
        '<text x="' + x + '" y="' + (up ? 44 : 220) + '" text-anchor="middle" font-size="9" fill="#6d7873">' + v[2] + "</text>";
      x += 156;
    });
    return '<div class="diag">' + s("0 0 720 240", out + t(40, 126, "", 1, "#fff")) + "</div>";
  }

  /* 6.9.5 — materials */
  function materials() {
    return '<div class="diag">' + s("0 0 720 220",
      '<rect x="24" y="34" width="200" height="150" rx="14" fill="#fbfaf6" stroke="#e2ddd1"/>' +
      t(44, 60, "Authentic", 12, "#0a5c4c", null, 700) + t(44, 78, "made for real use", 9.5, "#6d7873") +
      t(44, 106, "menu, timetable", 10, "#3a4742") + t(44, 124, "podcast, review", 10, "#3a4742") + t(44, 142, "exam paper", 10, "#3a4742") +
      t(44, 168, "high validity, hard level", 9, "#9a7628") +
      '<rect x="496" y="34" width="200" height="150" rx="14" fill="#fbfaf6" stroke="#e2ddd1"/>' +
      t(516, 60, "Created", 12, "#9a7628", null, 700) + t(516, 78, "written for the lesson", 9.5, "#6d7873") +
      t(516, 106, "graded text", 10, "#3a4742") + t(516, 124, "gap-fill, drill", 10, "#3a4742") + t(516, 142, "model answer", 10, "#3a4742") +
      t(516, 168, "controlled, can be sterile", 9, "#9a7628") +
      '<path d="M232 109h248" stroke="#bcd7cd" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#ar2)"/>' +
      '<defs><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#bcd7cd"/></marker></defs>' +
      '<rect x="292" y="82" width="128" height="54" rx="12" fill="#0a5c4c"/>' +
      t(356, 104, "ADAPT", 11, "#fff", "middle", 700) + t(356, 120, "simplify, add, cut", 8.5, "rgba(255,255,255,.78)", "middle")
    ) + "</div>";
  }

  /* 6.9.6 — one objective, three tiers */
  function differentiation() {
    var rows = [["Support", "same objective, more help", "model, frame, word bank, pair"], ["Core", "the task as planned", "the coursebook activity"], ["Stretch", "same objective, more demand", "evaluate, create, teach a peer"]];
    var out = "";
    rows.forEach(function (r, i) {
      var w = 470 + i * 0, x = 30, y = 44 + i * 56;
      out += '<g class="tier"><rect x="' + x + '" y="' + y + '" width="' + (w - i * 60) + '" height="46" rx="12" fill="' + (i === 1 ? "#0a5c4c" : "#fbfaf6") + '" stroke="' + (i === 1 ? "#0a5c4c" : "#e2ddd1") + '"/>' +
        '<text x="' + (x + 16) + '" y="' + (y + 20) + '" font-size="11.5" font-weight="700" fill="' + (i === 1 ? "#fff" : "#111a17") + '">' + r[0] + "</text>" +
        '<text x="' + (x + 16) + '" y="' + (y + 36) + '" font-size="9.5" fill="' + (i === 1 ? "rgba(255,255,255,.8)" : "#6d7873") + '">' + r[1] + "</text>" +
        '<text x="' + (x + 240) + '" y="' + (y + 28) + '" font-size="10" fill="' + (i === 1 ? "#e3c98a" : "#9a7628") + '">' + r[2] + "</text></g>";
    });
    return '<div class="diag">' + s("0 0 720 230",
      t(30, 26, "Differentiation is not three different lessons", 13, "#111a17", null, 700) +
      out +
      '<path d="M520 62v14M520 118v14" stroke="#bcd7cd" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      t(560, 74, "the objective", 10, "#0a5c4c", null, 700) + t(560, 90, "stays the same", 9.5, "#6d7873") +
      t(560, 132, "only the support", 10, "#0a5c4c", null, 700) + t(560, 148, "changes", 9.5, "#6d7873")
    ) + "</div>";
  }

  /* 6.9.7 — interaction map */
  function interaction() {
    return '<div class="diag">' + s("0 0 720 230",
      '<rect x="30" y="30" width="660" height="170" rx="16" fill="#fbfaf6" stroke="#e2ddd1"/>' +
      '<circle cx="120" cy="115" r="34" fill="#0a5c4c"/>' + t(120, 112, "T", 16, "#fff", "middle", 700) + t(120, 128, "monitor", 8, "rgba(255,255,255,.8)", "middle") +
      '<circle cx="330" cy="72" r="24" fill="#e4efe9" stroke="#bcd7cd"/>' + t(330, 77, "S", 13, "#0a5c4c", "middle", 700) +
      '<circle cx="330" cy="158" r="24" fill="#e4efe9" stroke="#bcd7cd"/>' + t(330, 163, "S", 13, "#0a5c4c", "middle", 700) +
      '<path d="M330 96v38" stroke="#0a5c4c" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<circle cx="540" cy="72" r="20" fill="#f7efdc" stroke="#e3c98a"/>' + t(540, 77, "S", 12, "#7a5c1d", "middle", 700) +
      '<circle cx="600" cy="115" r="20" fill="#f7efdc" stroke="#e3c98a"/>' + t(600, 120, "S", 12, "#7a5c1d", "middle", 700) +
      '<circle cx="540" cy="158" r="20" fill="#f7efdc" stroke="#e3c98a"/>' + t(540, 163, "S", 12, "#7a5c1d", "middle", 700) +
      '<path d="M560 72l20 43-20 43M520 72l-60 8M580 115h-230" stroke="#d9d3c4" stroke-width="1.2"/>' +
      t(176, 104, "instruct", 9.5, "#6d7873") + t(360, 112, "pair", 9.5, "#0a5c4c", null, 700) + t(440, 106, "group", 9.5, "#9a7628") +
      t(60, 200, "The exam asks what the teacher does while learners work: monitor, note, then feed back.", 10, "#6d7873")
    ) + "</div>";
  }

  /* 6.9.8 — theory map */
  function theory() {
    var nodes = [["Krashen", "input"], ["Long", "interaction"], ["Swain", "output"], ["Schmidt", "noticing"], ["Vygotsky", "ZPD"], ["Selinker", "interlanguage"], ["Chomsky", "innatism"], ["Behaviourism", "habit"]];
    var out = "";
    nodes.forEach(function (n, i) {
      var a = (Math.PI * 2 * i) / 8 - Math.PI / 2;
      var cx = 360 + Math.cos(a) * 118, cy = 120 + Math.sin(a) * 88;
      out += '<g class="node"><rect x="' + (cx - 52) + '" y="' + (cy - 19) + '" width="104" height="38" rx="10" fill="#fbfaf6" stroke="#e2ddd1"/>' +
        '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0a5c4c">' + n[0] + "</text>" +
        '<text x="' + cx + '" y="' + (cy + 10) + '" text-anchor="middle" font-size="9" fill="#6d7873">' + n[1] + "</text>" +
        '<line x1="' + cx + '" y1="' + cy + '" x2="360" y2="120" stroke="#eeeae0" stroke-width="1"/></g>';
    });
    return '<div class="diag">' + s("0 0 720 240", out +
      '<circle cx="360" cy="120" r="46" fill="#0a5c4c"/>' + t(360, 116, "SLA", 15, "#fff", "middle", 700) + t(360, 132, "one claim each", 8, "rgba(255,255,255,.75)", "middle")
    ) + "</div>";
  }

  /* 6.9.9 — the zone of proximal development */
  function zpd() {
    return '<div class="diag">' + s("0 0 720 230",
      '<circle cx="300" cy="115" r="96" fill="#fbfaf6" stroke="#e2ddd1"/>' +
      '<circle cx="300" cy="115" r="64" fill="#f7efdc" stroke="#e3c98a"/>' +
      '<circle cx="300" cy="115" r="32" fill="#0a5c4c"/>' +
      t(300, 112, "alone", 10.5, "#fff", "middle", 700) + t(300, 126, "now", 8.5, "rgba(255,255,255,.8)", "middle") +
      t(300, 78, "with support", 10, "#7a5c1d", "middle", 700) + t(300, 174, "not yet", 10, "#6d7873", "middle", 700) +
      t(430, 70, "ZPD", 12, "#111a17", null, 700) + t(430, 88, "the gap between what a learner", 9.5, "#6d7873") +
      t(430, 102, "can do alone and what they can", 9.5, "#6d7873") + t(430, 116, "do with help. Teaching lives", 9.5, "#6d7873") +
      t(430, 130, "in the middle ring, and the", 9.5, "#6d7873") + t(430, 144, "help is withdrawn as it fills.", 9.5, "#6d7873") +
      t(430, 172, "Scaffold, then remove it.", 10, "#0a5c4c", null, 700)
    ) + "</div>";
  }

  /* 6.9.10 — phoneme chart, voiced / voiceless */
  function phonemes() {
    var places = ["Bilabial", "Labiodental", "Dental", "Alveolar", "Palatal", "Velar", "Glottal"];
    var rows = [
      ["Plosive", ["p", "b"], ["", ""], ["", ""], ["t", "d"], ["", ""], ["k", "g"], ["", ""]],
      ["Fricative", ["", ""], ["f", "v"], ["θ", "ð"], ["s", "z"], ["ʃ", "ʒ"], ["", ""], ["h", ""]],
      ["Affricate", ["", ""], ["", ""], ["", ""], ["", ""], ["tʃ", "dʒ"], ["", ""], ["", ""]],
      ["Nasal", ["m", ""], ["", ""], ["", ""], ["n", ""], ["", ""], ["ŋ", ""], ["", ""]],
      ["Approximant", ["w", ""], ["", ""], ["", ""], ["l", "r"], ["j", ""], ["", ""], ["", ""]]
    ];
    var out = "";
    places.forEach(function (p, i) { out += t(120 + i * 76, 40, p, 9, "#6d7873", "middle"); });
    rows.forEach(function (r, ri) {
      var y = 58 + ri * 30;
      out += t(96, y + 12, r[0], 9, "#6d7873", "end");
      for (var c = 1; c < r.length; c++) {
        var v = r[c];
        if (!v[0]) continue;
        out += '<g class="ph" data-voiced="' + (v[1] ? "pair" : "voiceless") + '">' +
          '<rect x="' + (120 + (c - 1) * 76 - 26) + '" y="' + y + '" width="52" height="24" rx="7" fill="#e4efe9" stroke="#bcd7cd"/>' +
          '<text x="' + (120 + (c - 1) * 76) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="11" fill="#07473b">' +
          v[0] + (v[1] ? " " + v[1] : "") + "</text></g>";
      }
    });
    return '<div class="diag diag-phon">' +
      '<div class="diag-toolbar"><button class="seg sm on" type="button" data-phon="all">All consonants</button>' +
      '<button class="seg sm" type="button" data-phon="pairs">Voiced pairs only</button>' +
      '<span class="diag-hint">place of articulation across, manner down</span></div>' +
      s("0 0 720 240", out) + "</div>";
  }

  /* 6.9.11 — the tense timeline */
  function tense() {
    return '<div class="diag diag-tense">' +
      s("0 0 720 240",
        '<defs><linearGradient id="tl" x1="0" x2="1"><stop offset="0" stop-color="#e3c98a"/><stop offset=".5" stop-color="#0a5c4c"/><stop offset="1" stop-color="#bcd7cd"/></linearGradient></defs>' +
        '<line x1="40" y1="150" x2="680" y2="150" stroke="url(#tl)" stroke-width="3"/>' +
        '<circle cx="360" cy="150" r="9" fill="#0a5c4c"/><text x="360" y="176" text-anchor="middle" font-size="10" fill="#0a5c4c" font-weight="700">now</text>' +
        '<text x="70" y="176" font-size="10" fill="#9a7628">past</text><text x="650" y="176" font-size="10" fill="#6d7873">future</text>' +
        '<rect x="120" y="112" width="180" height="10" rx="5" fill="#e3c98a" opacity=".9"/>' + t(120, 100, "past simple: finished", 9.5, "#7a5c1d") +
        '<rect x="250" y="76" width="220" height="10" rx="5" fill="#0a5c4c" opacity=".55"/>' + t(250, 66, "present perfect: past with a link to now", 9.5, "#07473b") +
        '<rect x="360" y="40" width="200" height="10" rx="5" fill="#9a7628" opacity=".45"/>' + t(360, 30, "future forms: will, going to, present continuous", 9.5, "#7a5c1d") +
        '<g class="marker" id="tenseMarker"><line x1="360" y1="150" x2="360" y2="196" stroke="#0a5c4c" stroke-width="2"/><circle cx="360" cy="196" r="5" fill="#0a5c4c"/></g>'
      ) +
      '<div class="tense-ui"><input type="range" id="tenseRange" min="0" max="100" value="50" aria-label="Move along the timeline"><span id="tenseOut">now</span></div>' +
      '<p class="diag-note">Tense is position on the line; aspect is how the action is seen: finished, in progress, or relevant now.</p></div>';
  }

  window.DIAG = {
    skills: skills, stages: stages, assessment: assessment, methods: methods, materials: materials,
    differentiation: differentiation, interaction: interaction, theory: theory, zpd: zpd,
    phonemes: phonemes, tense: tense
  };
})();
