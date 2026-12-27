/* Illustrations and diagrams for the ETEC English Level 2 site.
   Everything is inline SVG so it stays sharp, animates with CSS, and costs no requests. */
(function () {
  "use strict";

  function svg(vb, cls, body, extra) {
    return '<svg class="' + cls + '" viewBox="' + vb + '" role="img" aria-hidden="true" ' + (extra || "") + '>' + body + '</svg>';
  }

  /* ---------- standard glyphs (48 x 48, stroke = currentColor) ---------- */
  var G = {
    "6.9.1": '<path d="M10 34V16a3 3 0 0 1 3-3h6a5 5 0 0 1 5 5v18"/><path d="M38 34V16a3 3 0 0 0-3-3h-6a5 5 0 0 0-5 5v18"/><path d="M8 38h32"/>',
    "6.9.2": '<rect x="9" y="7" width="30" height="34" rx="4"/><path d="M15 15h10M15 22h18M15 29h18M15 36h11"/><path d="M31 13l3 3 5-6"/>',
    "6.9.3": '<rect x="11" y="8" width="26" height="32" rx="4"/><path d="M18 8V6h12v2"/><path d="M17 20h14M17 27h9"/><circle cx="33" cy="33" r="7"/><path d="M30 33l2 2 4-4"/>',
    "6.9.4": '<circle cx="24" cy="24" r="15"/><path d="M24 9v15l11 7"/><circle cx="24" cy="24" r="2.5"/>',
    "6.9.5": '<path d="M12 16l12-6 12 6-12 6z"/><path d="M12 24l12 6 12-6"/><path d="M12 32l12 6 12-6"/>',
    "6.9.6": '<circle cx="15" cy="16" r="4"/><path d="M9 38v-8a6 6 0 0 1 12 0v8"/><circle cx="33" cy="13" r="5"/><path d="M25 38V26a8 8 0 0 1 16 0v12"/>',
    "6.9.7": '<rect x="7" y="9" width="34" height="20" rx="3"/><path d="M13 35h6M29 35h6M16 29v6M32 29v6"/><path d="M13 17h8M13 23h14M25 17h10"/>',
    "6.9.8": '<path d="M18 14a6 6 0 1 1 9 5v3h-4v-3a6 6 0 0 1-5-5z"/><path d="M23 22v4"/><circle cx="14" cy="32" r="3"/><circle cx="24" cy="37" r="3"/><circle cx="34" cy="32" r="3"/><path d="M23 26v8M17 32h14"/>',
    "6.9.9": '<circle cx="19" cy="19" r="7"/><circle cx="19" cy="19" r="2"/><path d="M19 8v3M19 27v3M8 19h3M27 19h3M11 11l2 2M25 25l2 2M27 11l-2 2M13 25l-2 2"/><path d="M30 32h10M36 27l5 5-5 5"/>',
    "6.9.10": '<path d="M7 24h3l3-9 4 18 4-22 4 26 4-20 3 11 2-4h5"/>',
    "6.9.11": '<path d="M10 12h28M10 24h18M10 36h24"/><circle cx="36" cy="24" r="3"/><path d="M33 34l3-3 3 3"/>'
  };

  function glyph(code, size) {
    var s = size || 24;
    return '<span class="glyph" style="--gs:' + s + 'px">' +
      svg("0 0 48 48", "glyph-svg", G[code] || G["6.9.1"]) + "</span>";
  }

  /* ---------- home hero scene ---------- */
  function heroScene() {
    var opts = ["A", "B", "C", "D"].map(function (l, i) {
      var y = 186 + i * 34;
      var on = i === 1;
      return '<g class="opt-row" style="--i:' + i + '">' +
        '<rect x="82" y="' + y + '" width="196" height="26" rx="8" fill="' + (on ? "#0a5c4c" : "#f1f5f2") + '" stroke="' + (on ? "#0a5c4c" : "#e2ddd1") + '"/>' +
        '<circle cx="96" cy="' + (y + 13) + '" r="7.5" fill="' + (on ? "#e3c98a" : "#dfe8e3") + '"/>' +
        '<text x="96" y="' + (y + 17) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="' + (on ? "#0a4a3e" : "#8b958f") + '">' + l + '</text>' +
        '<rect x="112" y="' + (y + 9) + '" width="' + [120, 138, 104, 128][i] + '" height="8" rx="4" fill="' + (on ? "rgba(255,255,255,.55)" : "#dfe8e3") + '"/>' +
        '</g>';
    }).join("");

    return '<div class="hero-art">' +
      svg("0 0 360 360", "hero-svg",
        '<defs>' +
        '<linearGradient id="pg" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef4f0"/></linearGradient>' +
        '<linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ecd2"/><stop offset="1" stop-color="#e3c98a"/></linearGradient>' +
        '<filter id="sh" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#04231d" flood-opacity=".35"/></filter>' +
        '</defs>' +
        '<circle cx="180" cy="180" r="150" fill="none" stroke="rgba(255,255,255,.10)" stroke-dasharray="3 9" class="orbit"/>' +
        /* back sheets */
        '<rect x="86" y="66" width="200" height="248" rx="18" fill="rgba(255,255,255,.10)" transform="rotate(-8 186 190)"/>' +
        '<rect x="80" y="60" width="200" height="248" rx="18" fill="rgba(255,255,255,.16)" transform="rotate(-4 180 184)"/>' +
        /* front paper */
        '<g filter="url(#sh)" transform="rotate(1 176 176)">' +
        '<rect x="70" y="52" width="212" height="252" rx="18" fill="url(#pg)"/>' +
        '<rect x="86" y="70" width="74" height="16" rx="8" fill="#0a5c4c"/>' +
        '<text x="123" y="81" text-anchor="middle" font-size="7.6" letter-spacing=".7" font-weight="700" fill="#fff">QUESTION 41</text>' +
        '<rect x="86" y="98" width="176" height="9" rx="4.5" fill="#0a5c4c" opacity=".8"/>' +
        '<rect x="86" y="114" width="140" height="9" rx="4.5" fill="#0a5c4c" opacity=".45"/>' +
        '<rect x="86" y="130" width="158" height="9" rx="4.5" fill="#0a5c4c" opacity=".28"/>' +
        opts +
        '<rect x="82" y="322" width="0" height="0"/>' +
        '</g>' +
        /* timer */
        '<g class="timer-ring" transform="translate(302 78)">' +
        '<circle r="40" fill="#0a4a3e" stroke="rgba(255,255,255,.18)" stroke-width="2"/>' +
        '<circle r="34" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="6"/>' +
        '<circle r="34" fill="none" stroke="url(#tg)" stroke-width="6" stroke-linecap="round" stroke-dasharray="214" stroke-dashoffset="62" transform="rotate(-90)"/>' +
        '<text y="-1" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="#fff">120</text>' +
        '<text y="12" text-anchor="middle" font-family="Helvetica,Arial" font-size="7" letter-spacing="1.4" fill="rgba(255,255,255,.7)">MIN</text>' +
        '</g>' +
        /* chips */
        '<g class="chip-f f1"><rect x="6" y="8" width="84" height="28" rx="14" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.34)"/>' +
        '<text x="22" y="27" font-family="Helvetica,Arial" font-size="10.5" fill="#fff">88 items</text></g>' +
        '<g class="chip-f f2"><rect x="186" y="326" width="118" height="28" rx="14" fill="rgba(227,201,138,.2)" stroke="rgba(227,201,138,.5)"/>' +
        '<text x="202" y="345" font-family="Helvetica,Arial" font-size="10.5" fill="#f6ecd2">50% to pass</text></g>' +
        '<g class="chip-f f3"><rect x="6" y="326" width="104" height="28" rx="14" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.34)"/>' +
        '<text x="22" y="345" font-family="Helvetica,Arial" font-size="10.5" fill="#fff">11 standards</text></g>'
      ) + "</div>";
  }

  window.VIS = { glyph: glyph, heroScene: heroScene, G: G };
})();
