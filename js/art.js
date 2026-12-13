/* ------------------------------------------------------------------
   Original SVG illustration kit.
   Characters are assembled from parts (heads, bodies, limbs, props) so
   every scene shares one style. Outfit colours are CSS variables, set
   per scene, so the same parts can be re-dressed.

   Public API:  INVITE_ART.svg("hero", "css-class")  ->  <svg> markup
                INVITE_ART.mount()                    ->  fills [data-art]
------------------------------------------------------------------- */
(function () {
  "use strict";

  var INK = "#6a3427", SKIN = "#dba67c", SKIN_D = "#c48a62", HAIR = "#2a1a17", GOLD = "#e0bd68";
  var VB = {}; // scene id -> viewBox

  /* ---------- tiny helpers ---------- */
  function pl(pts) { return pts.map(function (p) { return p[0] + "," + p[1]; }).join(" "); }
  function g(tr, inner, extra) { return '<g transform="' + tr + '"' + (extra ? " " + extra : "") + ">" + inner + "</g>"; }
  function at(x, y, inner, s, r) {
    if (inner.indexOf("a-head") > -1) inner = '<g class="a-body" style="animation-delay:' + (-(x % 7) * 0.45).toFixed(2) + 's">' + inner + "</g>";
    return g("translate(" + x + " " + y + ")" + (r ? " rotate(" + r + ")" : "") + (s ? " scale(" + s + ")" : ""), inner);
  }
  function limb(pts, w, color) {
    return '<polyline points="' + pl(pts) + '" fill="none" stroke="' + INK + '" stroke-opacity=".32" stroke-width="' + (w + 2.2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="' + pl(pts) + '" fill="none" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" style="stroke:' + color + '"/>';
  }
  function hand(p, r) {
    return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 7) + '" fill="' + SKIN + '" stroke="' + INK + '" stroke-opacity=".32" stroke-width="1"/>';
  }
  function outline() { return ' stroke="' + INK + '" stroke-opacity=".34" stroke-width="1.2" stroke-linejoin="round"'; }
  function shadow(rx) { return '<ellipse cx="0" cy="351" rx="' + (rx || 44) + '" ry="6.5" fill="#5a1a2c" opacity=".10"/>'; }

  /* ---------- heads ---------- */
  var OPEN = ["smile", "look", "pout", "smirk", "shock", "tease", "wink", "grin"];
  function eyesFor(mood, y, kind) {
    y = y || 103; var st = ' fill="none" stroke="' + HAIR + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
    var arcUp = function (x) { return "M" + (x - 6) + " " + y + " q6 -8 12 0"; };
    var arcDn = function (x) { return "M" + (x - 5.5) + " " + (y - 1) + " q5.5 6 11 0"; };
    var eye = function (x, dx, dy, r) {
      r = r || 4.4;
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r + 1.2) + '" ry="' + (r + 1.6) + '" fill="#fff" stroke="' + INK + '" stroke-opacity=".35" stroke-width="1"/>' +
        '<circle cx="' + (x + (dx || 0)) + '" cy="' + (y + (dy || 0)) + '" r="' + (r - 0.6) + '" fill="' + HAIR + '"/><circle cx="' + (x + (dx || 0) + 1.4) + '" cy="' + (y + (dy || 0) - 1.6) + '" r="1.3" fill="#fff"/>';
    };
    var out;
    if (mood === "laugh") out = '<path d="' + arcUp(-10) + " " + arcUp(10) + '"' + st + "/>";
    else if (mood === "shy") out = '<path d="' + arcDn(-10) + " " + arcDn(10) + '"' + st + "/>";
    else if (mood === "wink") out = eye(-10, 0.5, 0.4) + '<path d="' + arcUp(10) + '"' + st + "/>";
    else if (mood === "tease") out = '<path d="' + arcUp(-10) + '"' + st + "/>" + eye(10, 0.8, -0.4);
    else if (mood === "shock") out = eye(-10, 0, 0, 5.4) + eye(10, 0, 0, 5.4);
    else if (mood === "look") out = eye(-10, 2, 1) + eye(10, 2, 1);
    else if (mood === "smirk") out = eye(-10, 1.4, 0.4) + eye(10, 1.4, 0.4);
    else out = eye(-10, 0, 0.2) + eye(10, 0, 0.2);
    return '<g class="a-eyes">' + out + "</g>";
  }
  function brows(mood, y, col) {
    var st = ' fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"';
    var h = {
      pout: "M-17 " + (y - 3) + " L-5 " + (y - 7) + " M5 " + (y - 7) + " L17 " + (y - 3),
      shock: "M-17 " + (y - 10) + " q6 -6 12 -1 M5 " + (y - 11) + " q6 -5 12 1",
      laugh: "M-17 " + (y - 8) + " q6 -6 12 -1 M5 " + (y - 9) + " q6 -5 12 1",
      tease: "M-17 " + (y - 6) + " q6 -5 12 0 M5 " + (y - 8) + " q6 -7 12 0",
      smirk: "M-17 " + (y - 5) + " q6 -3 12 -1 M5 " + (y - 8) + " q6 -6 12 0",
      wink: "M-17 " + (y - 6) + " q6 -4 12 0 M5 " + (y - 5) + " q6 -3 12 1"
    }[mood] || ("M-17 " + (y - 6) + " q6 -4 12 -1 M5 " + (y - 7) + " q6 -3 12 1");
    return '<path class="a-brow" d="' + h + '"' + st + "/>";
  }
  function mouthFor(mood, y, lip) {
    y = y || 113; lip = lip || "#7a3b2e";
    var st = ' fill="none" stroke="' + lip + '" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"';
    if (mood === "laugh") return '<g class="a-laugh"><path d="M-13 ' + (y - 2) + ' Q0 ' + (y + 24) + ' 13 ' + (y - 2) + ' Q0 ' + (y + 3) + ' -13 ' + (y - 2) + 'Z" fill="#8a2f35" stroke="' + lip + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M-10 ' + (y - 1) + ' Q0 ' + (y + 3) + ' 10 ' + (y - 1) + ' L9 ' + (y + 3) + ' Q0 ' + (y + 6.5) + ' -9 ' + (y + 3) + 'Z" fill="#fff"/><ellipse cx="0" cy="' + (y + 12) + '" rx="6.5" ry="3.8" fill="#e9777f"/></g>';
    if (mood === "grin") return '<path d="M-12 ' + (y - 2) + ' Q0 ' + (y + 14) + ' 12 ' + (y - 2) + ' Q0 ' + (y + 2) + ' -12 ' + (y - 2) + 'Z" fill="#8a2f35" stroke="' + lip + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M-9 ' + (y - 1) + ' Q0 ' + (y + 2.5) + ' 9 ' + (y - 1) + ' L8 ' + (y + 2.5) + ' Q0 ' + (y + 5) + ' -8 ' + (y + 2.5) + 'Z" fill="#fff"/>';
    if (mood === "tease") return '<path d="M-9 ' + y + ' Q0 ' + (y + 7) + ' 9 ' + (y - 1) + '"' + st + '/><path d="M1 ' + (y + 3) + ' q1 11 8 8 q5 -4 1 -10Z" fill="#e9777f" stroke="' + lip + '" stroke-width="1.3" stroke-linejoin="round"/><path d="M6 ' + (y + 4) + ' v5" stroke="#c4525e" stroke-width="1.2"/>';
    if (mood === "shock") return '<ellipse cx="0" cy="' + (y + 4) + '" rx="5" ry="6.5" fill="#8a2f35" stroke="' + lip + '" stroke-width="1.6"/>';
    if (mood === "smirk") return '<path d="M-7 ' + (y + 2) + ' Q2 ' + (y + 5) + ' 10 ' + (y - 3) + '"' + st + '/>';
    if (mood === "pout") return '<path d="M-6 ' + (y + 4) + ' Q0 ' + (y - 2) + ' 6 ' + (y + 4) + '"' + st + "/>";
    if (mood === "shy") return '<path d="M-6 ' + y + ' Q0 ' + (y + 6) + ' 6 ' + y + '"' + st + "/>";
    return '<path d="M-9 ' + (y - 1) + ' Q0 ' + (y + 10) + ' 9 ' + (y - 1) + '"' + st + "/>";
  }

  // Groom head, face centre (0,100)
  function groomHead(mood, o) {
    o = o || {};
    var s = '<rect x="-8" y="118" width="16" height="18" rx="6" fill="' + SKIN_D + '"/>';
    s += '<circle cx="-25" cy="102" r="4.8" fill="' + SKIN + '"' + outline() + '/><circle cx="25" cy="102" r="4.8" fill="' + SKIN + '"' + outline() + "/>";
    s += '<circle cx="0" cy="100" r="25" fill="' + SKIN + '"' + outline() + "/>";
    s += '<path d="M-17 118 Q0 130 17 118 Q0 124 -17 118Z" fill="' + SKIN_D + '" opacity=".35"/>';
    // hair
    s += '<path d="M-26 98 Q-28 72 -8 68 Q4 62 16 68 Q30 72 26 98 Q22 82 0 82 Q-22 82 -26 98 Z" fill="' + HAIR + '"/>';
    s += '<g fill="' + HAIR + '"><circle cx="-15" cy="71" r="8.5"/><circle cx="-2" cy="66" r="9.5"/><circle cx="13" cy="68" r="9"/><circle cx="23" cy="78" r="6.5"/><circle cx="-24" cy="80" r="6"/></g>';
    s += '<path d="M-9 66 q6 -5 14 -2 M8 70 q5 -3 10 0" fill="none" stroke="#6a4a40" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>';
    if (o.cap) {
      s += '<path d="M-26 86 Q-24 58 0 56 Q24 58 26 86 Q0 79 -26 86Z" fill="#fffdf6"' + outline() + "/>";
      s += '<path d="M-26 86 Q0 79 26 86 L26 91 Q0 84 -26 91Z" fill="#eadfc6"/>';
      s += '<g fill="#c9a24b"><circle cx="-12" cy="72" r="1.6"/><circle cx="0" cy="68" r="1.6"/><circle cx="12" cy="72" r="1.6"/><circle cx="0" cy="76" r="1.6"/></g>';
    }
    s += brows(mood, 98, HAIR);
    s += eyesFor(mood, 103);
    if (o.glasses !== false) {
      s += '<g fill="#fff" fill-opacity=".22" stroke="#4a2e26" stroke-width="1.9"><circle cx="-9" cy="103" r="8.6"/><circle cx="9" cy="103" r="8.6"/></g>';
      s += '<path d="M-0.4 102 q0.4 -1.6 0.8 0 M-17.5 101 L-24.5 99 M17.5 101 L24.5 99" fill="none" stroke="#4a2e26" stroke-width="1.7" stroke-linecap="round"/>';
    }
    s += '<path d="M0 106 q-3 6 1.5 7.5" fill="none" stroke="' + SKIN_D + '" stroke-width="1.6" stroke-linecap="round"/>';
    s += mouthFor(mood, 115);
    s += '<circle cx="-16" cy="112" r="4" fill="#e58a8a" opacity=".42"/><circle cx="16" cy="112" r="4" fill="#e58a8a" opacity=".42"/>';
    if (o.smudge) s += '<circle cx="-17" cy="111" r="4.6" fill="#f2b800" opacity=".88"/><circle cx="-12" cy="116" r="2.4" fill="#f2b800" opacity=".8"/>';
    return s;
  }

  // Bride head, face centre (0,102)
  function brideHead(mood, o) {
    o = o || {};
    var s = '<circle cx="22" cy="83" r="13.5" fill="' + HAIR + '"/>';
    if (o.braid) s = '<path d="M16 120 Q30 150 24 190 Q20 196 16 190 Q20 150 8 122Z" fill="' + HAIR + '"/>';
    s += '<rect x="-8" y="120" width="16" height="18" rx="6" fill="' + SKIN_D + '"/>';
    s += '<circle cx="0" cy="102" r="24" fill="' + SKIN + '"' + outline() + "/>";
    s += '<path d="M-16 120 Q0 132 16 120 Q0 126 -16 120Z" fill="' + SKIN_D + '" opacity=".35"/>';
    s += '<path d="M-25 104 Q-26 75 0 75 Q26 77 25 104 Q17 88 0 88 Q-17 88 -25 104 Z" fill="' + HAIR + '"/>';
    s += '<path d="M0 76 L0 88" stroke="#6a4a40" stroke-width="1.3" opacity=".6"/>';
    if (!o.noFlowers) {
      s += '<g><circle cx="14" cy="73" r="4" fill="#fff6e8"/><circle cx="27" cy="77" r="4" fill="#f6a9b8"/><circle cx="34" cy="88" r="4" fill="#fff6e8"/><circle cx="28" cy="96" r="4" fill="#f6a9b8"/>' +
        '<g fill="' + GOLD + '"><circle cx="14" cy="73" r="1.3"/><circle cx="27" cy="77" r="1.3"/><circle cx="34" cy="88" r="1.3"/><circle cx="28" cy="96" r="1.3"/></g></g>';
    }
    s += '<path d="M0 85 q3.6 5 0 8.5 q-3.6 -3.5 0 -8.5Z" fill="' + GOLD + '"/>';
    s += '<g fill="' + GOLD + '"><circle cx="-25" cy="114" r="3.2"/><circle cx="25" cy="114" r="3.2"/><circle cx="-25" cy="120" r="1.8"/><circle cx="25" cy="120" r="1.8"/></g>';
    s += brows(mood, 100, HAIR);
    s += eyesFor(mood, 105);
    if (OPEN.indexOf(mood) > -1 && mood !== "shock") s += '<path d="M-16 102 q6 -5 12 0 M4 102 q6 -5 12 0" fill="none" stroke="' + HAIR + '" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M0 108 q-2.6 5 1.2 6" fill="none" stroke="' + SKIN_D + '" stroke-width="1.5" stroke-linecap="round"/>';
    s += mouthFor(mood, 116, "#a02a40");
    s += '<circle cx="-15" cy="113" r="4" fill="#e58a8a" opacity=".5"/><circle cx="15" cy="113" r="4" fill="#e58a8a" opacity=".5"/>';
    return s;
  }

  function head(kind, mood, o, x, y, tilt) {
    var inner = kind === "g" ? groomHead(mood, o) : brideHead(mood, o);
    var cy = kind === "g" ? 100 : 102;
    var cls = "a-head" + (mood === "laugh" ? " a-shake" : "");
    return '<g class="' + cls + '" style="animation-delay:' + (-((x || 0) % 5) * 0.7).toFixed(2) + 's">' + g("translate(" + (x || 0) + " " + (y || 0) + ") rotate(" + (tilt || 0) + " 0 " + (cy + 28) + ") translate(0 " + (cy + 28) + ") scale(1.22) translate(0 " + -(cy + 28) + ")", inner) + "</g>";
  }

  /* ---------- standing bodies ---------- */
  function armsOf(list, kind) {
    var s = "";
    list.forEach(function (a) {
      if (kind === "g") {
        s += limb(a, 17, "var(--g-top,#f3dfb9)") + hand(a[a.length - 1], 7.5);
      } else {
        s += limb([a[0], a[1]], 14, "var(--b-blouse,#7e1530)") + limb([a[1], a[2]], 10, SKIN) + hand(a[2], 6.4) +
          '<circle cx="' + a[2][0] + '" cy="' + a[2][1] + '" r="6.8" fill="none" stroke="' + GOLD + '" stroke-width="1.8" stroke-dasharray="2.6 2.4" transform="translate(' + (a[1][0] - a[2][0]) * 0.16 + " " + (a[1][1] - a[2][1]) * 0.16 + ')"/>';
      }
    });
    return s;
  }

  function groomStanding(o) {
    o = o || {};
    var arms = o.arms || [[[-26, 150], [-44, 200], [-50, 238]], [[26, 150], [44, 200], [50, 238]]];
    var s = shadow(42);
    s += '<path d="M-22 262 L-26 346 L-4 346 L0 292 L4 346 L26 346 L22 262 Z" style="fill:var(--g-pants,#fffaf0)"' + outline() + "/>";
    s += '<ellipse cx="-15" cy="349" rx="14" ry="5" fill="#3a1d1f"/><ellipse cx="15" cy="349" rx="14" ry="5" fill="#3a1d1f"/>';
    s += '<path d="M-28 142 Q0 128 28 142 L38 272 Q0 284 -38 272 Z" style="fill:var(--g-top,#f3dfb9)"' + outline() + "/>";
    s += '<path d="M-38 262 Q0 274 38 262 L38 272 Q0 284 -38 272Z" fill="#000" opacity=".07"/>';
    s += '<path d="M0 140 V236" stroke="#000" opacity=".13" stroke-width="1.4"/>';
    s += '<g fill="' + GOLD + '"><circle cx="0" cy="166" r="2.2"/><circle cx="0" cy="188" r="2.2"/><circle cx="0" cy="210" r="2.2"/></g>';
    s += '<path d="M-12 138 L0 158 L12 138" fill="none" stroke="' + GOLD + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
    s += '<path d="M-36 262 Q0 273 36 262" fill="none" style="stroke:var(--g-trim,#c9a24b)" stroke-width="2" stroke-dasharray="4 3"/>';
    s += armsOf(arms, "g");
    if (o.shawl !== false) {
      s += '<path d="M-30 146 Q0 124 30 146 L34 160 Q0 142 -34 162 Z" style="fill:var(--g-shawl,#9c2a45)"/>';
      s += '<path d="M-34 156 L-42 262 L-20 266 L-16 168 Z" style="fill:var(--g-shawl,#9c2a45)"' + outline() + "/>";
      s += '<path d="M-41 248 L-21 252 M-42 256 L-22 260" stroke="#e0bd68" stroke-width="2.4" fill="none"/>';
    }
    s += head("g", o.mood || "smile", o.head, 0, 0, o.tilt);
    return s;
  }

  function brideStanding(o) {
    o = o || {};
    var arms = o.arms || [[[-24, 152], [-40, 196], [-46, 236]], [[24, 152], [40, 196], [46, 236]]];
    var s = shadow(56);
    s += '<path d="M-30 156 Q0 144 30 156 L56 346 Q0 360 -56 346 Z" style="fill:var(--b-saree,#b3202f)"' + outline() + "/>";
    s += '<path d="M-14 236 L-26 342 M0 238 L0 352 M14 236 L26 342" stroke="#000" opacity=".11" stroke-width="1.6" fill="none"/>';
    s += '<path d="M-55 334 Q0 348 55 334 L56 346 Q0 360 -56 346 Z" style="fill:var(--b-trim,#c9a24b)"/>';
    s += '<path d="M-52 322 Q0 336 53 322" fill="none" stroke-width="2" stroke-dasharray="4 5" style="stroke:var(--b-trim,#c9a24b)"/>';
    s += '<path d="M-26 146 Q0 138 26 146 L28 190 Q0 198 -28 190 Z" style="fill:var(--b-blouse,#7e1530)"' + outline() + "/>";
    s += '<path d="M-24 142 L-2 146 L48 262 L22 274 L-14 190 Z" style="fill:var(--b-pallu,#c9344a)"' + outline() + "/>";
    s += '<path d="M22 274 L48 262" stroke="#e0bd68" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M-9 150 L38 258" stroke="#e0bd68" stroke-width="1.5" stroke-dasharray="3 4" opacity=".85"/>';
    s += armsOf(arms, "b");
    s += '<path d="M-14 136 Q0 156 14 136" fill="none" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="149" r="3" fill="' + GOLD + '"/>';
    s += head("b", o.mood || "smile", o.head, 0, 0, o.tilt);
    return s;
  }

  /* ---------- seated bodies (cross-legged) ---------- */
  function groomSeated(o) {
    o = o || {};
    var arms = o.arms || [[[-26, 180], [-46, 226], [-34, 262]], [[26, 180], [46, 226], [34, 262]]];
    var s = '<path d="M-60 284 Q-34 258 0 270 Q34 258 60 284 Q68 312 32 318 L-32 318 Q-68 312 -60 284 Z" style="fill:var(--g-pants,#fffaf0)"' + outline() + "/>";
    s += '<path d="M-20 298 Q0 288 20 298" fill="none" stroke="#000" opacity=".1" stroke-width="1.5"/>';
    s += '<ellipse cx="-20" cy="312" rx="12" ry="6" fill="' + SKIN + '"/><ellipse cx="20" cy="312" rx="12" ry="6" fill="' + SKIN + '"/>';
    s += '<path d="M-28 172 Q0 158 28 172 L40 288 Q0 300 -40 288 Z" style="fill:var(--g-top,#f3dfb9)"' + outline() + "/>";
    s += '<path d="M0 168 V262" stroke="#000" opacity=".12" stroke-width="1.4"/>';
    s += '<g fill="' + GOLD + '"><circle cx="0" cy="192" r="2.2"/><circle cx="0" cy="214" r="2.2"/><circle cx="0" cy="236" r="2.2"/></g>';
    s += '<path d="M-12 166 L0 186 L12 166" fill="none" stroke="' + GOLD + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
    s += armsOf(arms, "g");
    if (o.shawl !== false) {
      s += '<path d="M-30 174 Q0 152 30 174 L34 188 Q0 170 -34 190 Z" style="fill:var(--g-shawl,#9c2a45)"/>';
      s += '<path d="M-34 184 L-40 274 L-20 278 L-16 196 Z" style="fill:var(--g-shawl,#9c2a45)"' + outline() + "/>";
    }
    s += head("g", o.mood || "smile", o.head, 0, 28, o.tilt);
    return s;
  }

  function brideSeated(o) {
    o = o || {};
    var arms = o.arms || [[[-24, 182], [-42, 224], [-34, 262]], [[24, 182], [42, 224], [34, 262]]];
    var s = '<path d="M-32 180 Q0 168 32 180 L42 274 Q76 292 70 316 Q0 332 -70 316 Q-76 292 -42 274 Z" style="fill:var(--b-saree,#b3202f)"' + outline() + "/>";
    s += '<path d="M-64 306 Q0 322 64 306 L70 316 Q0 332 -70 316Z" style="fill:var(--b-trim,#c9a24b)"/>';
    s += '<path d="M-26 174 Q0 166 26 174 L28 214 Q0 222 -28 214 Z" style="fill:var(--b-blouse,#7e1530)"' + outline() + "/>";
    s += '<path d="M-24 170 L-2 174 L46 280 L20 290 L-14 214 Z" style="fill:var(--b-pallu,#c9344a)"' + outline() + "/>";
    s += '<path d="M20 290 L46 280" stroke="#e0bd68" stroke-width="4" stroke-linecap="round"/>';
    s += armsOf(arms, "b");
    s += '<path d="M-14 164 Q0 184 14 164" fill="none" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="177" r="3" fill="' + GOLD + '"/>';
    s += head("b", o.mood || "smile", o.head, 0, 28, o.tilt);
    return s;
  }

  // sitting on a bench: torso + lower legs hanging
  function benchGroom(o) {
    o = o || {};
    var arms = o.arms || [[[-26, 152], [-44, 200], [-30, 232]], [[26, 152], [44, 200], [30, 232]]];
    var s = '<path d="M-18 270 L-20 338 L-3 338 L-2 270Z M2 270 L3 338 L20 338 L18 270Z" style="fill:var(--g-pants,#4f6f95)"' + outline() + "/>";
    s += '<path d="M-24 336 Q-10 330 -2 338 L-2 348 L-26 348Z M2 338 Q10 330 24 336 L26 348 L2 348Z" fill="#f4efe6"' + outline() + "/>";
    s += '<path d="M-28 144 Q0 130 28 144 L32 272 Q0 280 -32 272 Z" style="fill:var(--g-top,#f3dfb9)"' + outline() + "/>";
    s += '<path d="M-10 138 L0 156 L10 138" fill="#fff" fill-opacity=".5" stroke="#000" stroke-opacity=".15"/>';
    s += '<path d="M0 156 V262" stroke="#000" opacity=".12" stroke-width="1.3"/>';
    s += armsOf(arms, "g");
    s += head("g", o.mood || "smile", o.head, 0, 0, o.tilt);
    return s;
  }
  function benchBride(o) {
    o = o || {};
    var arms = o.arms || [[[-24, 154], [-40, 200], [-26, 232]], [[24, 154], [40, 200], [26, 232]]];
    var s2 = '<path d="M-17 270 L-18 338 L-3 338 L-2 270Z M2 270 L3 338 L18 338 L17 270Z" fill="#f0dcc0"' + outline() + "/>";
    s2 += '<path d="M-22 336 Q-10 330 -3 338 L-3 348 L-24 348Z M3 338 Q10 330 22 336 L24 348 L3 348Z" fill="#c9a24b"' + outline() + "/>";
    s2 += '<path d="M-26 148 Q0 138 26 148 L34 274 Q0 284 -34 274 Z" style="fill:var(--b-saree,#b3202f)"' + outline() + "/>";
    s2 += '<path d="M-34 266 Q0 276 34 266" fill="none" stroke="' + GOLD + '" stroke-width="2.4" stroke-dasharray="4 4"/>';
    s2 += '<path d="M-22 146 L0 150 L30 252 L12 262 L-14 196Z" style="fill:var(--b-pallu,#f0dcc0)"' + outline() + "/>";
    s2 += armsOf(arms, "b");
    s2 += head("b", o.mood || "smile", Object.assign({ braid: true }, o.head), 0, 0, o.tilt);
    return s2;
  }

  /* ---------- props ---------- */
  function bowl(x, y, paste) {
    return '<path d="M' + (x - 17) + " " + (y - 2) + " Q" + x + " " + (y + 24) + " " + (x + 17) + " " + (y - 2) + ' Z" fill="#d9a93a"' + outline() + "/>" +
      '<ellipse cx="' + x + '" cy="' + (y - 2) + '" rx="17" ry="5.5" fill="#b8841f"/><ellipse cx="' + x + '" cy="' + (y - 3.4) + '" rx="14" ry="4" fill="' + (paste || "#f2b800") + '"/>';
  }
  function petals(list) {
    return list.map(function (p, i) {
      return '<ellipse class="a-petal" style="animation-delay:' + (-i * 0.55).toFixed(2) + 's" cx="' + p[0] + '" cy="' + p[1] + '" rx="4.4" ry="3" fill="' + (p[2] || "#f08a1c") + '" transform="rotate(' + (p[3] || 0) + " " + p[0] + " " + p[1] + ')"/>';
    }).join("");
  }
  function basket(x, y, w, h) {
    var s = '<path d="M' + (x - w) + " " + y + " L" + (x - w + 5) + " " + (y + h) + " L" + (x + w - 5) + " " + (y + h) + " L" + (x + w) + " " + y + ' Z" fill="#c98a3c"' + outline() + "/>";
    s += '<path d="M' + (x - w + 2) + " " + (y + h * 0.35) + " H" + (x + w - 2) + " M" + (x - w + 3) + " " + (y + h * 0.7) + " H" + (x + w - 3) + '" stroke="#8d5a1e" stroke-width="1.4" opacity=".7"/>';
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="5" fill="#b3202f"' + outline() + "/>";
    s += '<path d="M' + x + " " + (y - 5) + " V" + (y + h) + '" stroke="' + GOLD + '" stroke-width="3"/>';
    return s;
  }

  /* ---------- scenes ---------- */
  var SC = {};

  // 1) hero: couple holding hands
  SC.hero = [VB.hero = "0 0 320 380",
    '<g style="--g-top:#f3dfb9;--g-shawl:#9c2a45;--b-saree:#b3202f;--b-pallu:#c9344a;--b-blouse:#7e1530;--b-trim:#c9a24b">' +
    at(108, 0, groomStanding({ arms: [[[-26, 150], [-44, 200], [-50, 238]], [[26, 150], [48, 198], [63, 226]]], mood: "grin" })) +
    at(214, 0, brideStanding({ arms: [[[-24, 152], [-40, 188], [-43, 226]], [[24, 152], [40, 196], [46, 236]]], mood: "wink" })) +
    hand([171, 226], 9) + "</g>"];

  // 2) countdown: waiting couple
  SC.wait = [VB.wait = "0 0 320 380",
    '<g style="--g-top:#f3dfb9;--g-shawl:#9c2a45;--b-saree:#b3202f;--b-pallu:#c9344a;--b-blouse:#7e1530;--b-trim:#c9a24b">' +
    at(84, 0, groomStanding({ arms: [[[-26, 150], [-44, 200], [-50, 238]], [[26, 150], [56, 192], [18, 178]]], mood: "shock", tilt: 4 })) +
    '<circle cx="104" cy="178" r="5.2" fill="' + GOLD + '" stroke="' + INK + '" stroke-opacity=".4"/><path d="M104 175 V178 H106.5" stroke="' + INK + '" stroke-width="1" fill="none"/>' +
    at(236, 0, brideStanding({ arms: [[[-24, 154], [-36, 194], [14, 188]], [[24, 154], [38, 194], [-18, 182]]], mood: "smirk", tilt: -3 })) +
    '<path d="M268 344 q10 -4 14 -12 M276 349 q12 -5 17 -15" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>' +
    '<g fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" opacity=".45"><path d="M150 92 l6 -8 M160 100 l9 -5 M148 106 l-8 -2"/></g></g>'];

  // 3) gaye holud
  SC.holud = [VB.holud = "0 0 320 380",
    '<g style="--g-top:#f4c63d;--g-shawl:#e8901c;--g-pants:#fffaf0;--b-saree:#f2b705;--b-pallu:#f7d04a;--b-blouse:#2f7d4f;--b-trim:#2f7d4f">' +
    petals([[40, 352, "#f08a1c", 20], [64, 358, "#f2b800", -30], [150, 356, "#f08a1c", 10], [176, 351, "#f2b800", 40], [262, 355, "#f08a1c", -10], [286, 349, "#f2b800", 25], [120, 360, "#f08a1c", 60]]) +
    at(224, 0, groomStanding({ mood: "shock", tilt: -4, head: { smudge: true, glasses: true } })) +
    at(98, 0, brideStanding({ arms: [[[-24, 152], [-48, 192], [-36, 214]], [[24, 152], [58, 150], [102, 114]]], mood: "laugh", tilt: 3 })) +
    bowl(62, 218) + hand([62, 214], 5.6) + "</g>"];

  // 4) mehedi
  SC.mehedi = [VB.mehedi = "0 0 320 380",
    '<g style="--g-top:#6f8f4a;--g-shawl:#f3dfb9;--g-pants:#fffaf0;--b-saree:#7a8f3a;--b-pallu:#e9c35a;--b-blouse:#5f6f2c;--b-trim:#d8b45a">' +
    '<ellipse cx="160" cy="322" rx="146" ry="28" fill="#d9b886"' + outline() + "/>" +
    '<ellipse cx="160" cy="322" rx="120" ry="21" fill="none" stroke="#a9792f" stroke-width="2" stroke-dasharray="6 5"/><ellipse cx="160" cy="322" rx="90" ry="15" fill="none" stroke="#a9792f" stroke-width="1.4" opacity=".7"/>' +
    at(88, 4, brideSeated({ arms: [[[-24, 182], [-48, 214], [-32, 182]], [[24, 182], [54, 196], [80, 182]]], mood: "tease" })) +
    at(240, 4, groomSeated({ arms: [[[-26, 180], [-52, 200], [-76, 184]], [[26, 180], [46, 226], [34, 262]]], mood: "laugh" })) +
    // henna: dots on palms and a cone
    '<g fill="#7a2a1c"><circle cx="64" cy="184" r="1.7"/><circle cx="69" cy="188" r="1.7"/><circle cx="60" cy="189" r="1.7"/><circle cx="176" cy="184" r="1.7"/><circle cx="181" cy="188" r="1.7"/><circle cx="172" cy="189" r="1.7"/></g>' +
    '<path d="M158 186 L138 178 L162 176 Z" fill="#7a8f3a"' + outline() + "/>" + hand([163, 184], 5) +
    "</g>"];

  // 5) aqd
  SC.aqd = [VB.aqd = "0 0 320 380",
    '<g style="--g-top:#f3dfb9;--g-shawl:#9c2a45;--b-saree:#a8213a;--b-pallu:#c9344a;--b-blouse:#6e1228;--b-trim:#d8b45a">' +
    at(94, 40, brideSeated({ arms: [[[-24, 182], [-40, 224], [-34, 262]], [[24, 182], [44, 206], [12, 168]]], mood: "grin", tilt: -3 })) +
    at(238, 40, groomSeated({ arms: [[[-26, 180], [-48, 222], [-84, 250]], [[26, 180], [46, 226], [34, 262]]], mood: "shy", head: { cap: true }, tilt: 4 })) +
    // table
    '<rect x="26" y="262" width="268" height="14" rx="3" fill="#8b5a34"' + outline() + "/><rect x=\"34\" y=\"276\" width=\"252\" height=\"8\" fill=\"#6e4526\"/>" +
    '<rect x="40" y="284" width="12" height="62" fill="#6e4526"/><rect x="268" y="284" width="12" height="62" fill="#6e4526"/>' +
    // register book
    '<path d="M108 262 L128 232 L246 232 L226 262 Z" fill="#fffaf0"' + outline() + "/>" +
    '<path d="M118 258 L134 238 M130 258 L146 238 M142 258 L158 238" stroke="#cdbfa0" stroke-width="1.2"/><path d="M170 244 H236 M164 250 H228 M158 256 H220" stroke="#b9ab8a" stroke-width="1.2"/>' +
    '<path d="M236 232 L240 262" stroke="#a8213a" stroke-width="3"/>' +
    '<path d="M150 252 L164 248" stroke="#2a1a17" stroke-width="2.4" stroke-linecap="round"/>' + hand([156, 250], 6) +
    // sweets bowl
    '<ellipse cx="160" cy="262" rx="16" ry="4.6" fill="#d9a93a"/><g fill="#f2b800"><circle cx="154" cy="258" r="4.6"/><circle cx="164" cy="257" r="4.6"/><circle cx="159" cy="253" r="4.6"/></g>' +
    "</g>"];

  // 6) reception: carrying gifts
  SC.reception = [VB.reception = "0 0 320 380",
    '<g style="--g-top:#f1dcb4;--g-shawl:#c9a24b;--b-saree:#b8294a;--b-pallu:#d6405f;--b-blouse:#6e1228;--b-trim:#e0bd68">' +
    g("translate(14 38) scale(.9)",
      at(98, 0, groomStanding({ arms: [[[-26, 150], [-54, 112], [-40, 66]], [[26, 150], [54, 112], [40, 66]]], mood: "shock", tilt: -3 })) +
      basket(98, 40, 46, 28) + basket(98, 12, 38, 26) + basket(98, -14, 30, 24) +
      '<ellipse cx="98" cy="-24" rx="16" ry="12" fill="#b3202f"' + outline() + '/><path d="M82 -26 Q98 -40 114 -26" fill="none" stroke="' + GOLD + '" stroke-width="3"/>' +
      hand([58, 66], 7.5) + hand([138, 66], 7.5) +
      at(232, 0, brideStanding({ arms: [[[-24, 152], [-40, 196], [-46, 236]], [[24, 152], [50, 140], [76, 122]]], mood: "laugh", tilt: 2 }))) +
    "</g>"];

  // 7) bou bhat: serving food
  SC.boubhat = [VB.boubhat = "0 0 320 380",
    '<g style="--g-top:#f3dfb9;--g-shawl:#c0392b;--g-pants:#fffaf0;--b-saree:#d4601e;--b-pallu:#e8863a;--b-blouse:#8a2c12;--b-trim:#f0d68a">' +
    '<ellipse cx="118" cy="332" rx="104" ry="22" fill="#d9b886"' + outline() + "/><path d=\"M30 332 Q118 346 206 332\" fill=\"none\" stroke=\"#a9792f\" stroke-width=\"1.6\" stroke-dasharray=\"6 5\"/>" +
    at(104, 0, groomSeated({ arms: [[[-26, 180], [-50, 226], [-34, 286]], [[26, 180], [48, 200], [18, 154]]], mood: "tease", tilt: -3 })) +
    '<ellipse cx="104" cy="306" rx="50" ry="14" fill="#fff"' + outline() + "/><ellipse cx=\"104\" cy=\"304\" rx=\"38\" ry=\"9\" fill=\"#f2c24a\"/><path d=\"M80 300 Q104 284 128 300 Q104 312 80 300Z\" fill=\"#f6d36a\"/><g fill=\"#9c3b1a\"><circle cx=\"92\" cy=\"302\" r=\"3\"/><circle cx=\"112\" cy=\"298\" r=\"3\"/><circle cx=\"118\" cy=\"306\" r=\"3\"/></g>" +
    '<path d="M124 158 L136 148" stroke="#b9ab8a" stroke-width="3" stroke-linecap="round"/><ellipse cx="122" cy="160" rx="6" ry="3.4" fill="#d9a93a" transform="rotate(-35 122 160)"/>' +
    at(244, 0, brideStanding({ arms: [[[-24, 152], [-42, 196], [-16, 216]], [[24, 152], [42, 196], [16, 216]]], mood: "laugh", tilt: -3 })) +
    bowl(244, 222, "#f2c24a") + hand([228, 216], 6) + hand([260, 216], 6) +
    "</g>"];

  // 8) our story: bench + tea
  SC.story = [VB.story = "0 0 340 380",
    '<g style="--g-top:#f3ead6;--g-pants:#4f6f95;--b-saree:#8e1f33;--b-pallu:#f0dcc0">' +
    '<rect x="52" y="168" width="236" height="12" rx="3" fill="#a06a3c"' + outline() + "/><rect x=\"52\" y=\"192\" width=\"236\" height=\"12\" rx=\"3\" fill=\"#a06a3c\"" + outline() + "/>" +
    '<rect x="58" y="168" width="10" height="100" fill="#8b5a34"/><rect x="272" y="168" width="10" height="100" fill="#8b5a34"/>' +
    at(128, 0, benchGroom({ arms: [[[-26, 152], [-46, 198], [-30, 232]], [[26, 152], [46, 196], [18, 206]]], mood: "laugh", tilt: 4 })) +
    at(214, 0, benchBride({ arms: [[[-24, 154], [-42, 198], [-18, 208]], [[24, 154], [40, 198], [28, 232]]], mood: "wink", tilt: -4 })) +
    '<rect x="46" y="262" width="248" height="14" rx="3" fill="#b27a46"' + outline() + "/><rect x=\"46\" y=\"276\" width=\"248\" height=\"6\" fill=\"#8b5a34\"/>" +
    '<rect x="56" y="282" width="12" height="64" fill="#8b5a34"/><rect x="272" y="282" width="12" height="64" fill="#8b5a34"/>' +
    // cups
    '<path d="M138 200 h18 v8 q0 8 -9 8 q-9 0 -9 -8z" fill="#fff"' + outline() + "/><path d=\"M194 202 h18 v8 q0 8 -9 8 q-9 0 -9 -8z\" fill=\"#fff\"" + outline() + "/>" +
    hand([146, 206], 5.6) + hand([204, 208], 5.6) +
    // stove + kettle
    '<path d="M300 346 L306 306 L328 306 L334 346 Z" fill="#e0701c"' + outline() + "/><rect x=\"304\" y=\"300\" width=\"26\" height=\"8\" rx=\"2\" fill=\"#5a3a2a\"/>" +
    '<path d="M302 300 Q302 268 317 268 Q332 268 332 300 Z" fill="#3a3a44"' + outline() + "/><path d=\"M302 282 Q292 276 290 264\" fill=\"none\" stroke=\"#3a3a44\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M308 268 Q317 252 326 268\" fill=\"none\" stroke=\"#3a3a44\" stroke-width=\"4\"/><circle cx=\"317\" cy=\"266\" r=\"3\" fill=\"#3a3a44\"/>" +
    '<path d="M296 252 q-6 -10 2 -18 q8 -8 0 -18 M308 248 q-6 -10 2 -18" fill="none" stroke="#c9b8aa" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>' +
    "</g>"];

  // 9) golden frame
  SC.frame = [VB.frame = "0 0 320 380",
    '<g style="--g-top:#efd9ad;--g-shawl:#9c2a45;--b-saree:#a8213a;--b-pallu:#c9344a;--b-blouse:#6e1228;--b-trim:#d8b45a">' +
    at(206, 0, groomStanding({ arms: [[[-26, 150], [-44, 200], [-50, 238]], [[26, 152], [46, 170], [48, 118]]], mood: "grin", tilt: 3 })) +
    at(112, 0, brideStanding({ arms: [[[-24, 152], [-46, 172], [-48, 118]], [[24, 152], [40, 196], [46, 236]]], mood: "wink", tilt: -3 })) +
    '<rect x="58" y="44" width="200" height="118" rx="8" fill="none" stroke="#d9a93a" stroke-width="10"/><rect x="64" y="50" width="188" height="106" rx="5" fill="none" stroke="#a8761a" stroke-width="2"/>' +
    '<g fill="#d9a93a" stroke="#a8761a" stroke-width="1.4"><circle cx="58" cy="44" r="8"/><circle cx="258" cy="44" r="8"/><circle cx="58" cy="162" r="8"/><circle cx="258" cy="162" r="8"/><circle cx="158" cy="42" r="10"/></g>' +
    hand([64, 120], 7) + hand([254, 120], 7.5) + "</g>"];

  // 10) post box
  SC.post = [VB.post = "0 0 340 380",
    '<g style="--g-top:#f1dcb4;--g-shawl:#9c2a45;--b-saree:#b3202f;--b-pallu:#c9344a;--b-blouse:#7e1530;--b-trim:#c9a24b">' +
    '<path d="M244 346 L244 150 Q244 108 276 108 Q308 108 308 150 L308 346 Z" fill="#c93a2b"' + outline() + "/>" +
    '<ellipse cx="276" cy="108" rx="32" ry="9" fill="#e25a46"/><rect x="238" y="330" width="76" height="16" rx="3" fill="#8f2417"/>' +
    '<rect x="256" y="140" width="40" height="8" rx="4" fill="#3a0e0a"/><rect x="244" y="186" width="64" height="30" fill="#fff6e8" opacity=".95"/>' +
    '<text x="276" y="207" text-anchor="middle" font-size="17" fill="#8f2417" font-family="Tiro Bangla, serif">ডাক</text>' +
    '<path d="M252 120 q0 -8 6 -8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' +
    at(70, 0, groomStanding({ arms: [[[-26, 150], [-44, 200], [-50, 238]], [[26, 150], [50, 196], [64, 222]]], mood: "tease", tilt: 4 })) +
    '<g transform="rotate(-10 88 222)"><rect x="80" y="214" width="26" height="18" rx="2" fill="#fff6e8"' + outline() + '/><path d="M80 214 L93 224 L106 214" fill="none" stroke="#c9a24b" stroke-width="1.2"/></g>' + hand([80, 224], 6.4) +
    at(156, 0, brideStanding({ arms: [[[-24, 152], [-40, 196], [-46, 236]], [[24, 152], [62, 142], [92, 148]]], mood: "laugh", tilt: 3 })) +
    '<g transform="rotate(-4 252 142)"><rect x="238" y="132" width="26" height="18" rx="2" fill="#fff6e8"' + outline() + '/><path d="M238 132 L251 142 L264 132" fill="none" stroke="#c9a24b" stroke-width="1.2"/></g>' +
    '<path d="M226 176 l6 -6 l6 6 l8 -3" fill="none" stroke="#c25a73" stroke-width="2" stroke-linecap="round" opacity="0"/>' +
    "</g>"];

  // 11) rickshaw
  var spokes = function (cx, cy, r, n) {
    var d = "";
    for (var i = 0; i < n; i++) { var a = (Math.PI * 2 * i) / n; d += "M" + cx + " " + cy + " L" + (cx + Math.cos(a) * r).toFixed(1) + " " + (cy + Math.sin(a) * r).toFixed(1) + " "; }
    return d;
  };
  SC.rickshaw = [VB.rickshaw = "0 0 400 300",
    '<g style="--g-top:#f1dcb4;--g-shawl:#9c2a45;--b-saree:#b3202f;--b-pallu:#c9344a;--b-blouse:#7e1530;--b-trim:#c9a24b">' +
    '<ellipse cx="200" cy="272" rx="176" ry="8" fill="#5a1a2c" opacity=".10"/>' +
    '<g fill="none" stroke="#3a2a2a" stroke-width="3.2"><circle cx="100" cy="236" r="36"/><circle cx="324" cy="236" r="36"/></g>' +
    '<path d="' + spokes(100, 236, 35, 16) + spokes(324, 236, 35, 16) + '" stroke="#7a6a64" stroke-width="1"/>' +
    '<circle cx="100" cy="236" r="4.5" fill="#3a2a2a"/><circle cx="324" cy="236" r="4.5" fill="#3a2a2a"/>' +
    // carriage body
    '<rect x="40" y="198" width="176" height="14" rx="3" fill="#8b5a34"' + outline() + "/><path d=\"M56 212 L56 236 M200 212 L200 236\" stroke=\"#6e4526\" stroke-width=\"6\"/>" +
    '<path d="M46 198 Q40 60 130 56 Q208 58 216 176 L216 198 Z" fill="#b3202f"' + outline() + "/>" +
    '<path d="M60 198 Q56 78 130 72 Q196 74 204 176" fill="none" stroke="#e0bd68" stroke-width="3" stroke-dasharray="7 4"/>' +
    '<path d="M70 194 Q68 100 130 94 Q186 96 192 194 Z" fill="#fff0da"/>' +
    '<g fill="#e0bd68"><circle cx="50" cy="180" r="3.2"/><circle cx="46" cy="160" r="3.2"/><circle cx="46" cy="140" r="3.2"/><circle cx="50" cy="120" r="3.2"/><circle cx="58" cy="100" r="3.2"/><circle cx="72" cy="84" r="3.2"/></g>' +
    // bride
    '<path d="M92 198 Q96 150 132 146 Q168 150 172 198 Z" style="fill:var(--b-saree)"' + outline() + "/>" +
    '<path d="M104 164 Q132 154 160 164 L158 188 Q132 194 106 188Z" style="fill:var(--b-blouse)"/>' +
    '<path d="M108 156 L128 160 L170 198 L146 198 L112 176Z" style="fill:var(--b-pallu)"/>' +
    limb([[158, 166], [186, 142], [194, 112]], 12, "var(--b-blouse)") + hand([194, 109], 6.5) +
    limb([[106, 168], [100, 188], [124, 196]], 11, "var(--b-blouse)") +
    at(132, 62, head("b", "laugh", {}, 0, 0, 0), 0.9) +
    '<g><circle cx="116" cy="190" r="7" fill="#f6a9b8"/><circle cx="126" cy="184" r="6" fill="#fff6e8"/><circle cx="108" cy="182" r="6" fill="#e0bd68"/><path d="M116 196 L113 206" stroke="#4f7a3a" stroke-width="3"/></g>' +
    // bike frame
    '<path d="M216 206 L246 204 M246 204 L300 150 M300 150 L324 236 M246 204 L262 244 M262 244 L324 236" fill="none" stroke="#7a3a2a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M296 146 L308 142 M290 150 L304 148" stroke="#3a2a2a" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="240" cy="200" rx="14" ry="5" fill="#3a2a2a"/>' +
    '<circle cx="262" cy="244" r="11" fill="none" stroke="#3a2a2a" stroke-width="3"/>' +
    // groom legs
    '<path d="M244 204 L272 216 L266 246" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M244 204 L254 232 L252 252" fill="none" stroke="#f3e7d0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<ellipse cx="272" cy="252" rx="10" ry="4.4" fill="#3a1d1f"/><ellipse cx="256" cy="258" rx="10" ry="4.4" fill="#3a1d1f"/>' +
    // groom torso
    '<path d="M248 136 Q276 126 292 140 L286 200 L240 206 Z" style="fill:var(--g-top)"' + outline() + "/>" +
    '<path d="M254 136 Q272 150 288 140" fill="none" stroke="#e0bd68" stroke-width="2.4"/>' +
    limb([[284, 148], [304, 166], [312, 148]], 13, "var(--g-top)") + hand([312, 146], 6.2) +
    '<path d="M254 138 Q230 120 206 140 Q222 134 232 152 Q214 146 202 160 Q232 154 252 156Z" style="fill:var(--g-shawl)"/>' +
    at(272, 30, head("g", "laugh", {}, 0, 0, 6), 0.86) +
    "</g>"];

  // peek heads for the envelope gate
  SC.peek = [VB.peek = "0 0 300 130",
    '<g style="--g-top:#f3dfb9;--g-shawl:#9c2a45;--b-blouse:#7e1530">' +
    '<path d="M32 130 Q40 100 92 96 Q146 100 152 130Z" style="fill:#b3202f"' + outline() + "/><path d=\"M44 122 Q92 108 142 122\" fill=\"none\" stroke=\"" + GOLD + "\" stroke-width=\"3\"/>" +
    '<path d="M158 130 Q164 100 216 96 Q268 100 272 130Z" style="fill:#f3dfb9"' + outline() + "/><path d=\"M170 104 Q216 90 262 104 L266 118 Q216 102 168 120Z\" style=\"fill:#9c2a45\"/>" +
    at(92, -34, head("b", "shy", {}, 0, 0, -3)) + at(216, -32, head("g", "laugh", {}, 0, 0, 3)) +
    '<path d="M104 92 L110 78" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/><circle cx="110" cy="76" r="4" fill="' + SKIN + '"/>' +
    hand([194, 66], 6) + "</g>"];

  /* ---------- sprite + API ---------- */
  var defs = "";
  Object.keys(SC).forEach(function (k) { VB[k] = SC[k][0]; defs += '<g id="art-' + k + '">' + SC[k][1] + "</g>"; });

  window.INVITE_ART = {
    vb: VB,
    svg: function (name, cls, label) {
      return '<svg class="' + (cls || "") + '" viewBox="' + VB[name] + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '><use href="#art-' + name + '"/></svg>';
    },
    mount: function (root) {
      Array.prototype.forEach.call((root || document).querySelectorAll("[data-art]"), function (el) {
        var n = el.getAttribute("data-art");
        if (VB[n]) el.innerHTML = window.INVITE_ART.svg(n, "art art-" + n, el.getAttribute("data-label"));
      });
    }
  };

  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' + defs + "</defs><style>.a-body{transform-box:fill-box;transform-origin:50% 100%;animation:a-breathe 3.4s ease-in-out infinite}.a-head{transform-box:fill-box;transform-origin:50% 92%;animation:a-nod 4.6s ease-in-out infinite}.a-eyes{transform-box:fill-box;transform-origin:50% 50%;animation:a-blink 4.2s infinite}.a-petal{transform-box:fill-box;transform-origin:50% 50%;animation:a-petal 2.8s ease-in-out infinite}.a-laugh{transform-box:fill-box;transform-origin:50% 0;animation:a-mouth .5s ease-in-out infinite}.a-shake{animation-name:a-nod,a-giggle;animation-duration:4.6s,.7s;animation-iteration-count:infinite}.a-brow{transform-box:fill-box;transform-origin:50% 50%;animation:a-brow 5s ease-in-out infinite}@keyframes a-mouth{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.55)}}@keyframes a-giggle{0%,100%{translate:0 0}50%{translate:0 -2px}}@keyframes a-brow{0%,86%,100%{transform:translateY(0)}92%{transform:translateY(-2.5px)}}@keyframes a-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.008,1.018)}}@keyframes a-nod{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.8deg) translateY(1px)}}@keyframes a-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}@keyframes a-petal{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(3px,-5px) rotate(40deg)}}@media (prefers-reduced-motion:reduce){.a-body,.a-head,.a-eyes,.a-petal{animation:none}}</style></svg>";
  document.body.insertAdjacentHTML("afterbegin", sprite);
})();
