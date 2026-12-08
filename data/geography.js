/* StudyNet — Geography data (2nd Year). Loaded by geography.html. */
window.SN_DATA = window.SN_DATA || {};
(function () {
  'use strict';
  function cards(pairs) { return pairs.map(function (p) { return { front: p[0], back: p[1] }; }); }
  function pairs(list) { return list.map(function (p) { return { left: p[0], right: p[1] }; }); }
  /* ── Diagrams: original drawings in the style of the class textbook (cross-sections and block diagrams,
     natural rock / ice / water colours, thin outlines, leader-line labels). Drawn on a light "page" in both themes. ── */
  var INK = '#26292c', SUB = '#4d5257';
  function fig(id, h, title, caption, body) {
    return '<figure class="geo-figure"><svg class="geo-diagram" viewBox="0 0 600 ' + h + '" role="img" aria-labelledby="gf-' + id + '"><title id="gf-' + id + '">' + title + '</title>' +
      '<defs>' + defs(id) + '</defs><rect width="600" height="' + h + '" fill="#fbfaf6"/>' + body + '</svg><figcaption>' + caption + '</figcaption></figure>';
  }
  function grad(id, n, a, b, x2) { return '<linearGradient id="' + id + '-' + n + '" x1="0" y1="0" x2="' + (x2 ? 1 : 0) + '" y2="' + (x2 ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  function defs(id) {
    return '<marker id="' + id + '-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="' + INK + '"/></marker>' +
      '<marker id="' + id + '-ab" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#24618f"/></marker>' +
      grad(id, 'mantle', '#f1b98a', '#d9774a') + grad(id, 'magma', '#f5793e', '#c42b1c') + grad(id, 'sea', '#b4dbf1', '#5c9fcf') + grad(id, 'ice', '#f6fcff', '#c6e5f5') +
      grad(id, 'rock', '#cfc8bd', '#958b7f') + grad(id, 'cont', '#cdaa82', '#9c7651') + grad(id, 'ocean', '#97a3ab', '#67747e') + grad(id, 'sky', '#eef5fa', '#fbfaf6') +
      grad(id, 'grass', '#d6e2a6', '#b3c47f') + grad(id, 'soil', '#b8946b', '#8d6b49') + grad(id, 'side', '#9c7a55', '#735638') +
      '<pattern id="' + id + '-grav" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#d8bb82"/><circle cx="2" cy="2" r="1.3" fill="#9c7f4c"/><circle cx="6" cy="5.5" r="1" fill="#b39463"/></pattern>';
  }
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 15) + '" fill="' + (o.fill || INK) + '" text-anchor="' + (o.a || 'start') + '"' +
      (o.w ? ' font-weight="' + o.w + '"' : '') + (o.it ? ' font-style="italic"' : '') + '>' + s + '</text>';
  }
  function L(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + INK + '" stroke-width="1.1" fill="none"/><circle cx="' + x2 + '" cy="' + y2 + '" r="2" fill="' + INK + '"/>'; }
  function A(id, d, w, blue) { return '<path d="' + d + '" fill="none" stroke="' + (blue ? '#24618f' : INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" marker-end="url(#' + id + (blue ? '-ab' : '-ah') + ')"/>'; }
  function P(d, fill, stroke, extra) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="1.2" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function u(id, n) { return 'url(#' + id + '-' + n + ')'; }

  function boundaryFigure() {
    var id = 'gb', b = '';
    // three cross-sections side by side
    [['Constructive', 'plates move apart', 0], ['Transform (sliding)', 'plates slide past', 205], ['Destructive', 'plates move together', 410]].forEach(function (p) {
      b += T(p[2] + 95, 26, p[0], { a: 'middle', w: 700, size: 16 }) + T(p[2] + 95, 45, p[1], { a: 'middle', size: 13, fill: SUB });
    });
    b += '<path d="M200 60V282M405 60V282" stroke="#d8d3c8" stroke-width="1"/>';
    // constructive: sea, two oceanic plates, magma rising at a ridge
    var x = 5;
    b += P('M' + x + ' 150h190v112h-190z', u(id, 'mantle'), 'none') + P('M' + x + ' 96h190v54h-190z', u(id, 'sea'), 'none') +
      P('M' + x + ' 150H' + (x + 80) + 'Q' + (x + 87) + ' 141 ' + (x + 90) + ' 140V176H' + x + 'Z', u(id, 'ocean')) +
      P('M' + (x + 190) + ' 150H' + (x + 110) + 'Q' + (x + 103) + ' 141 ' + (x + 100) + ' 140V176H' + (x + 190) + 'Z', u(id, 'ocean')) +
      P('M' + (x + 90) + ' 262V140Q' + (x + 95) + ' 132 ' + (x + 100) + ' 140V262Z', u(id, 'magma'), '#9a2416') +
      A(id, 'M' + (x + 72) + ' 118H' + (x + 22)) + A(id, 'M' + (x + 118) + ' 118H' + (x + 168)) +
      '<path d="M' + (x + 95) + ' 250C' + (x + 92) + ' 205 ' + (x + 70) + ' 196 ' + (x + 30) + ' 200M' + (x + 95) + ' 250C' + (x + 98) + ' 205 ' + (x + 120) + ' 196 ' + (x + 160) + ' 200" fill="none" stroke="#8f3a1d" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      T(x + 8, 92, 'sea', { size: 13, fill: '#24618f' }) + T(x + 8, 252, 'mantle', { size: 13 }) + L(x + 150, 75, x + 97, 136) + T(x + 152, 72, 'ridge', { size: 13 }) +
      T(x + 95, 290, 'new crust is made', { a: 'middle', size: 13, fill: SUB });
    // passive: seen from above, two plates slide past along a fault
    x = 210;
    b += P('M' + x + ' 96h190v76h-190z', u(id, 'cont')) + P('M' + x + ' 172h190v76h-190z', u(id, 'rock')) +
      '<path d="M' + x + ' 172l24 3 22-4 26 5 24-4 30 4 28-3 36 2" fill="none" stroke="#b3261e" stroke-width="2.4"/>' +
      A(id, 'M' + (x + 150) + ' 134H' + (x + 40)) + A(id, 'M' + (x + 40) + ' 210H' + (x + 150)) +
      L(x + 120, 72, x + 118, 174) + T(x + 104, 68, 'fault line', { size: 13 }) + T(x + 95, 266, 'seen from above', { a: 'middle', size: 13, it: true, fill: SUB }) +
      T(x + 95, 290, 'no crust made or destroyed', { a: 'middle', size: 13, fill: SUB });
    // destructive: oceanic plate sinks under a continental plate; volcano above
    x = 415;
    b += P('M' + x + ' 150h185v112h-185z', u(id, 'mantle'), 'none') + P('M' + x + ' 96H' + (x + 106) + 'V156L' + (x + 100) + ' 160 ' + (x + 90) + ' 150H' + x + 'Z', u(id, 'sea'), 'none') +
      P('M' + x + ' 150H' + (x + 86) + 'Q' + (x + 100) + ' 152 ' + (x + 108) + ' 164L' + (x + 160) + ' 250 ' + (x + 142) + ' 260 ' + (x + 96) + ' 184Q' + (x + 88) + ' 176 ' + (x + 78) + ' 176H' + x + 'Z', u(id, 'ocean')) +
      P('M' + (x + 106) + ' 156Q' + (x + 116) + ' 132 ' + (x + 134) + ' 124H' + (x + 185) + 'V182H' + (x + 150) + 'L' + (x + 122) + ' 172Z', u(id, 'cont')) +
      P('M' + (x + 130) + ' 125 ' + (x + 152) + ' 98h12l20 27z', '#8a6a52') +
      '<path d="M' + (x + 148) + ' 236C' + (x + 152) + ' 200 ' + (x + 160) + ' 160 ' + (x + 158) + ' 102" fill="none" stroke="#c42b1c" stroke-width="3" stroke-dasharray="5 4"/>' +
      A(id, 'M' + (x + 20) + ' 76H' + (x + 70)) + A(id, 'M' + (x + 180) + ' 76H' + (x + 130)) +
      T(x + 6, 170, 'oceanic', { size: 12, fill: '#fff' }) + T(x + 140, 160, 'continental', { size: 12, fill: '#fff', a: 'middle' }) +
      L(x + 60, 212, x + 104, 160) + T(x + 6, 226, 'trench', { size: 13 }) + T(x + 92, 290, 'crust is destroyed', { a: 'middle', size: 13, fill: SUB });
    return fig(id, 300, 'Three types of plate boundary in cross-section and plan', 'Constructive: plates move apart and magma makes new crust at a ridge. Transform (sliding, also called passive): plates slide past each other along a fault. Destructive: plates collide and the oceanic plate sinks into the mantle.', b);
  }

  function subductionFigure() {
    var id = 'gs', b = '';
    b += P('M0 0h600v112H0z', u(id, 'sky'), 'none') + P('M0 150h600v170H0z', u(id, 'mantle'), 'none') +
      P('M0 104H292V156L282 162 276 168Q262 152 240 150H0Z', u(id, 'sea'), 'none') +
      P('M0 150H240Q262 152 276 168L440 320H402L256 184Q246 177 232 177H0Z', u(id, 'ocean')) +
      P('M280 162 302 138 332 112H600V206H384L300 176Z', u(id, 'cont')) +
      P('M418 112 454 70h14l2 6 2-6h6l34 42z', '#8a6a52') +
      '<ellipse cx="466" cy="164" rx="26" ry="12" fill="' + u(id, 'magma') + '" stroke="#9a2416" stroke-width="1.2"/>' + P('M462 152V76h8v76z', u(id, 'magma'), '#9a2416') +
      '<g fill="#e0582e" stroke="#9a2416" stroke-width="1">' + [[424, 268, 9], [432, 238, 6], [441, 212, 5], [452, 188, 4]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('') + '</g>' +
      '<g fill="#a9a29a" opacity=".85">' + [[462, 52, 10], [478, 40, 13], [494, 26, 11], [456, 30, 9]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('') + '</g>' +
      A(id, 'M70 128H190') + A(id, 'M590 98H532') +
      T(20, 128, 'sea', { size: 14, fill: '#24618f' }) + T(16, 168, 'oceanic crust (heavier)', { size: 13, fill: '#fff' }) + T(340, 140, 'continental crust (lighter)', { size: 13, fill: '#fff' }) +
      T(20, 300, 'mantle', { size: 14 }) + L(250, 92, 276, 164) + T(196, 88, 'trench', { size: 14 }) +
      L(250, 244, 330, 226) + T(60, 248, 'oceanic plate sinks (subduction)', { size: 14 }) +
      L(520, 300, 430, 276) + T(500, 312, 'plate melts', { size: 14 }) + L(472, 244, 440, 236) + T(476, 248, 'magma rises', { size: 14 }) +
      L(530, 178, 490, 166) + T(532, 182, 'magma', { size: 14 }) + T(532, 198, 'chamber', { size: 14 }) + L(540, 66, 486, 80) + T(526, 60, 'volcano', { size: 14 });
    return fig(id, 320, 'Cross-section of a volcano at a destructive plate boundary', 'The heavier oceanic plate is forced down under the continental plate (subduction). It melts in the hot mantle, and the magma rises to a magma chamber and erupts as a volcano.', b);
  }

  function volcanoPartsFigure() {
    var id = 'gv', b = '', k, layers = '';
    for (k = 0; k < 7; k++) { var o = k * 20; layers += P('M' + (120 + o) + ' 270 300 ' + Math.round(270 - (180 - o) / 0.8765) + ' ' + (480 - o) + ' 270Z', k % 2 ? '#c8b9a4' : '#8f6a58', 'none'); }
    b += P('M0 0h600v270H0z', u(id, 'sky'), 'none') + P('M0 270h600v60H0z', u(id, 'rock'), 'none') + '<path d="M0 270H600" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<clipPath id="gv-cone"><path d="M120 270 262 108 280 122h40l18-14 142 162z"/></clipPath><g clip-path="url(#gv-cone)">' + layers + '</g>' +
      P('M120 270 262 108 280 122h40l18-14 142 162z', 'none') +
      P('M292 296V120h16v176z', u(id, 'magma'), '#9a2416') + P('M304 226 382 158 390 166 312 236z', u(id, 'magma'), '#9a2416') +
      '<ellipse cx="300" cy="303" rx="74" ry="20" fill="' + u(id, 'magma') + '" stroke="#9a2416" stroke-width="1.2"/>' +
      P('M264 110 250 126 214 168 176 212 168 222 178 218 222 172 258 130 272 116z', '#d84a2a', '#9a2416') +
      '<g fill="#a9a29a" opacity=".9">' + [[300, 92, 14], [284, 70, 16], [312, 56, 18], [292, 38, 14], [326, 30, 15], [270, 46, 12]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('') + '</g>' +
      L(120, 46, 272, 52) + T(20, 50, 'ash cloud', { size: 14 }) + L(120, 108, 296, 118) + T(20, 112, 'crater', { size: 14 }) + L(120, 196, 196, 200) + T(20, 200, 'lava flow', { size: 14 }) +
      L(120, 246, 232, 236) + T(20, 242, 'layers of', { size: 14 }) + T(20, 258, 'lava and ash', { size: 14 }) +
      L(470, 132, 306, 160) + T(474, 136, 'main vent', { size: 14 }) + L(470, 176, 386, 164) + T(474, 172, 'secondary', { size: 14 }) + T(474, 188, 'vent', { size: 14 }) +
      L(470, 226, 410, 230) + T(474, 230, 'cone', { size: 14 }) + L(470, 316, 370, 304) + T(474, 320, 'magma chamber', { size: 14 });
    return fig(id, 330, 'Cross-section showing the parts of a volcano', 'Magma rises from the magma chamber through the main vent and erupts at the crater. Each eruption adds a layer of lava or ash, building up the cone.', b);
  }

  function earthquakeFigure() {
    var id = 'ge', b = '';
    var top = 'M110 150H410L500 90H200Z', front = 'M110 150H410V300H110Z', side = 'M410 150 500 90V240L410 300Z';
    b += '<clipPath id="ge-front"><path d="' + front + '"/></clipPath><clipPath id="ge-top"><path d="' + top + '"/></clipPath>' +
      P(top, u(id, 'grass')) + P(front, u(id, 'soil')) + P(side, u(id, 'side')) +
      '<g clip-path="url(#ge-front)"><path d="M110 196H410M110 244H410" stroke="#6e5238" stroke-width="1" opacity=".6"/>' +
      [24, 46, 70, 96].map(function (r) { return '<circle cx="250" cy="258" r="' + r + '" fill="none" stroke="#b3261e" stroke-width="1.4" opacity=".75"/>'; }).join('') + '</g>' +
      '<g clip-path="url(#ge-top)">' + [[34, 10], [64, 19], [96, 29]].map(function (e) { return '<ellipse cx="262" cy="150" rx="' + e[0] + '" ry="' + e[1] + '" fill="none" stroke="#b3261e" stroke-width="1.4" opacity=".75"/>'; }).join('') + '</g>' +
      '<path d="M262 150 350 90M262 150 254 196 266 236 250 300" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M252 258V150" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<path d="M252 248l3 7 8 .5-6 5 2 8-7-4.5-7 4.5 2-8-6-5 8-.5z" fill="#d1261b" stroke="#7d140c" stroke-width="1"/><circle cx="256" cy="150" r="4" fill="#d1261b" stroke="#7d140c"/>' +
      A(id, 'M196 132 236 106', 2.6) + A(id, 'M436 108 396 134', 2.6) +
      L(98, 140, 252, 150) + T(14, 144, 'epicentre', { size: 14 }) + L(98, 222, 176, 222) + T(14, 218, 'seismic', { size: 14 }) + T(14, 234, 'waves', { size: 14 }) +
      L(98, 266, 244, 258) + T(14, 270, 'focus', { size: 14 }) + L(512, 64, 340, 96) + T(470, 58, 'fault line', { size: 14 }) +
      T(300, 326, 'Plates move in opposite directions, stick, then suddenly slip.', { a: 'middle', size: 13, fill: SUB });
    return fig(id, 336, 'Block diagram of an earthquake: focus, epicentre and seismic waves', 'The focus is where the rocks slip underground. The epicentre is the point on the surface directly above it, where the shaking is strongest. Seismic waves spread out from the focus.', b);
  }

  function foldFigure() {
    var id = 'gf', b = '', cols = ['#d6b98d', '#a98663', '#c9c0b2', '#8f7a64', '#d2a978'];
    function curve(base, back) {
      var pts = [], x;
      for (x = 80; x <= 520; x += 10) pts.push([x, base - 42 * Math.cos(2 * Math.PI * (x - 80) / 220)]);
      if (back) pts.reverse();
      return pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0] + ' ' + p[1].toFixed(1); }).join('');
    }
    for (var k = 0; k < 5; k++) {
      var top = curve(150 + k * 20, false), bot = curve(170 + k * 20, true).replace(/^M/, 'L');
      b += P(top + bot + 'Z', cols[k], '#5c4a38');
    }
    b += P('M80 258h440v32H80z', u(id, 'rock'), '#5c4a38') +
      '<path d="M78 120v160M522 120v160" stroke="#5c4a38" stroke-width="1.2"/>' +
      A(id, 'M14 190H64', 5) + A(id, 'M586 190H536', 5) + T(40, 222, 'plate', { a: 'middle', size: 13 }) + T(40, 238, 'pushes', { a: 'middle', size: 13 }) + T(560, 222, 'plate', { a: 'middle', size: 13 }) + T(560, 238, 'pushes', { a: 'middle', size: 13 }) +
      L(300, 56, 300, 108) + T(300, 48, 'anticline (upfold)', { a: 'middle', size: 14 }) + L(190, 288, 190, 236) + T(190, 304, 'syncline (downfold)', { a: 'middle', size: 14 }) +
      L(440, 300, 432, 250) + T(440, 316, 'layers of sedimentary rock', { size: 14, a: 'middle' }) +
      T(80, 34, 'Fold mountains', { size: 15, w: 700 });
    return fig(id, 324, 'Cross-section of rock layers folded into fold mountains', 'Two plates push together and squeeze the layers of sedimentary rock between them. The layers buckle into upfolds (anticlines) and downfolds (synclines), pushed up over millions of years into mountains.', b);
  }

  function cirqueProfile(dx) {
    return 'M' + (dx + 10) + ' 280V84C' + (dx + 26) + ' 44 ' + (dx + 40) + ' 32 ' + (dx + 52) + ' 30C' + (dx + 66) + ' 60 ' + (dx + 78) + ' 120 ' + (dx + 92) + ' 168C' +
      (dx + 104) + ' 198 ' + (dx + 140) + ' 210 ' + (dx + 170) + ' 196C' + (dx + 186) + ' 188 ' + (dx + 196) + ' 176 ' + (dx + 204) + ' 172C' + (dx + 214) + ' 176 ' + (dx + 240) + ' 200 ' + (dx + 285) + ' 222V280Z';
  }
  function cirqueFigure() {
    var id = 'gc', b = '', d2 = 310;
    b += T(147, 24, 'During the ice age', { a: 'middle', w: 700, size: 15 }) + T(d2 + 147, 24, 'After the ice melts', { a: 'middle', w: 700, size: 15 }) +
      '<path d="M300 40V282" stroke="#d8d3c8"/>' +
      P(cirqueProfile(0), u(id, 'rock')) +
      P('M70 100C80 130 86 150 92 168C104 198 140 210 170 196C186 188 196 176 204 172C180 148 122 116 70 100Z', u(id, 'ice'), '#7fb0cf', ' opacity=".95"') +
      P('M200 166C225 178 245 192 262 204L262 211C240 197 222 185 204 175Z', u(id, 'ice'), '#7fb0cf') +
      '<path d="M162 140A26 22 0 1 1 116 178" fill="none" stroke="#24618f" stroke-width="2.4" marker-end="url(#gc-ab)"/>' +
      '<path d="M74 112l-6 6M80 132l-7 5M85 150l-7 4" stroke="' + INK + '" stroke-width="1.4"/>' +
      L(100, 64, 78, 116) + T(102, 62, 'plucking: steep back wall', { size: 13 }) +
      L(118, 246, 126, 204) + T(40, 262, 'abrasion deepens the floor', { size: 13 }) +
      L(226, 112, 156, 150) + T(196, 104, 'rotational', { size: 13 }) + T(196, 118, 'movement', { size: 13 }) + L(238, 164, 206, 172) + T(240, 168, 'rock lip', { size: 13 }) +
      P(cirqueProfile(d2), u(id, 'rock')) +
      P('M' + (d2 + 96) + ' 176C' + (d2 + 106) + ' 200 ' + (d2 + 140) + ' 210 ' + (d2 + 170) + ' 196C' + (d2 + 186) + ' 188 ' + (d2 + 196) + ' 180 ' + (d2 + 201) + ' 176Z', u(id, 'sea'), '#24618f') +
      L(d2 + 112, 238, d2 + 146, 186) + T(d2 + 80, 254, 'tarn (lake)', { size: 13 }) + L(d2 + 98, 96, d2 + 76, 122) + T(d2 + 100, 94, 'steep back wall', { size: 13 }) +
      L(d2 + 226, 152, d2 + 206, 172) + T(d2 + 228, 150, 'rock lip', { size: 13 }) + L(d2 + 82, 40, d2 + 56, 32) + T(d2 + 84, 46, 'arête if two cirques meet', { size: 12, fill: SUB });
    return fig(id, 290, 'Cross-section of a cirque during and after glaciation', 'Snow collects in a north-facing hollow and becomes ice. Plucking steepens the back wall, abrasion deepens the floor and the ice moves with a rotational movement. When the ice melts, a tarn is left behind the rock lip (e.g. Coumshingaun, Co. Waterford).', b);
  }

  function eskerFigure() {
    var id = 'gk', b = '';
    b += P('M60 200H420L540 110H180Z', u(id, 'grass')) + P('M60 200H420V290H60Z', u(id, 'soil')) + P('M420 200 540 110V200L420 290Z', u(id, 'side')) +
      '<path d="M60 232H420M60 262H420" stroke="#6e5238" stroke-width="1" opacity=".5"/>' +
      // the esker: a winding ridge of sorted sand and gravel
      '<path d="M310 146C298 160 332 168 300 179C266 190 250 186 230 201" fill="none" stroke="#8f7343" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M310 146C298 160 332 168 300 179C266 190 250 186 230 201" fill="none" stroke="url(#gk-grav)" stroke-width="17" stroke-linecap="round"/>' +
      P('M212 201C214 188 246 188 248 201Z', 'url(#gk-grav)', '#8f7343') + '<path d="M215 197H245" stroke="#8f7343" stroke-width="1" stroke-dasharray="2 2"/>' +
      // the retreating glacier at the back, translucent
      P('M134 144H494L540 110V40L494 74H134Z', u(id, 'ice'), '#7fb0cf', ' opacity=".82"') +
      P('M134 74H494L540 40H180Z', '#f6fcff', '#7fb0cf', ' opacity=".9"') +
      '<path d="M134 144c20-6 34 4 52-2s30 5 50-1 34 4 52-1 36 4 56-2 40 5 60 0 34 3 50 0" fill="none" stroke="#7fb0cf" stroke-width="1.2"/>' +
      P('M298 144C298 132 322 132 322 144Z', '#3f7fae', '#24618f') +
      '<path d="M310 132C322 116 340 106 360 96" fill="none" stroke="#24618f" stroke-width="2" stroke-dasharray="5 4"/>' +
      L(150, 52, 220, 70) + T(14, 46, 'retreating glacier', { size: 14 }) +
      L(150, 104, 300, 138) + T(14, 98, 'meltwater stream in', { size: 14 }) + T(14, 114, 'a tunnel under the ice', { size: 14 }) +
      L(420, 318, 268, 190) + T(330, 334, 'esker: ridge of sorted sand and gravel', { size: 14, a: 'middle' }) +
      L(198, 230, 226, 198) + T(110, 246, 'gravel at the bottom,', { size: 12, fill: '#fff' }) + T(110, 260, 'sand on top', { size: 12, fill: '#fff' });
    return fig(id, 344, 'Block diagram of an esker forming at a retreating glacier', 'Meltwater flows in a tunnel under the glacier and deposits sand and gravel, the heavier gravel first. When the glacier retreats, the deposit is left as a long, winding ridge: an esker (e.g. the Esker Riada).', b);
  }

  function reliefFigure() {
    var id = 'gr', b = '';
    b += P('M0 0h600v236H0z', u(id, 'sky'), 'none') + P('M0 230h176v70H0z', u(id, 'sea'), 'none') +
      P('M170 230C214 214 266 120 330 70C384 104 470 196 600 236V300H170Z', u(id, 'grass')) +
      '<path d="M170 230C214 214 266 120 330 70" fill="none" stroke="#7b8a50" stroke-width="1"/>' +
      '<g fill="#9aa3a9">' + [[244, 104, 20], [266, 92, 24], [292, 98, 20], [226, 118, 14], [282, 112, 16]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('') + '</g>' +
      '<g stroke="#3f7fae" stroke-width="1.6" stroke-linecap="round">' + [[226, 132], [240, 136], [254, 130], [268, 136], [282, 130]].map(function (p) { return '<path d="M' + p[0] + ' ' + p[1] + 'l-6 26"/>'; }).join('') + '</g>' +
      A(id, 'M24 210H156', 2.8, true) + A(id, 'M166 206C206 192 236 150 268 66', 2.8, true) + A(id, 'M300 40C350 48 400 92 440 136', 2.8, true) +
      T(18, 198, 'moist air from the sea', { size: 14 }) + L(140, 52, 236, 82) + T(14, 46, 'air rises and cools;', { size: 14 }) + T(14, 62, 'clouds form', { size: 14 }) +
      L(140, 168, 228, 152) + T(40, 172, 'relief rain', { size: 14 }) + T(446, 128, 'air sinks', { size: 14 }) + T(446, 144, 'and warms', { size: 14 }) +
      L(470, 262, 476, 214) + T(420, 282, 'rain shadow (dry)', { size: 14 }) + T(232, 270, 'windward side', { size: 13, fill: '#fff' }) + T(360, 270, 'leeward side', { size: 13, fill: '#fff' });
    return fig(id, 300, 'Cross-section showing relief rainfall and a rain shadow', 'Moist air from the sea is forced up over high ground. It cools, the water vapour condenses into clouds and it rains on the windward side. The air sinks and warms on the leeward side, which stays dry: the rain shadow.', b);
  }

  var y2 = {
    blurb: 'Geography — November assessment revision',
    exam: '<b>November assessment:</b> Ch 1 Dynamic Earth, Ch 2 Volcanic activity, Ch 3 Earthquakes, Ch 4 Fold mountains, Ch 12 Glaciation and Ch 13 Measuring and forecasting weather. For glaciation, know plucking and abrasion, recognise landforms in a diagram, and be able to explain <b>one</b> erosion or deposition feature.',
    store: 'sn_geography_y2',
    score: 'geography_y2',
    /* Exam bank: Junior Cycle style questions with marking schemes. */
    examq: [
      { id: 'ge-earth-3', topic: 'earth', src: 'Exam style', type: 'group', q: 'Plates and boundaries.', parts: [
        { type: 'mcq', q: 'Ireland sits on which plate?', ans: 'Eurasian plate', opts: ['North American plate', 'African plate', 'Pacific plate'], marks: 2 },
        { type: 'short', q: 'Name the outer layer of the Earth.', ans: ['crust', 'the crust'], marks: 2 },
        { type: 'short', q: 'Name the underwater mountain range where the Eurasian and North American plates move apart.', ans: ['Mid-Atlantic Ridge', 'the Mid-Atlantic Ridge', 'Mid Atlantic Ridge'], marks: 2 },
        { type: 'mcq', q: 'At that ridge, the plates are…', ans: 'Separating', opts: ['Colliding', 'Sliding past each other'], marks: 2 }] },
      { id: 'ge-earth-4', topic: 'earth', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Explain what happens at a constructive (separating) plate boundary. Name an example.',
        scheme: ['Plates move apart, driven by convection currents (2 marks)', 'Magma rises to fill the gap and cools to form new crust / volcanoes / ridges (2 marks)', 'Named example, e.g. Mid-Atlantic Ridge / Iceland (2 marks)'],
        model: 'Convection currents pull two plates apart. Magma rises into the gap, cools and forms new crust, building an underwater ridge such as the Mid-Atlantic Ridge.' },
      { id: 'ge-vol-2', topic: 'volcanoes', src: 'Exam style', type: 'written', marks: 8, lines: 5,
        q: 'Name a volcano you have studied. Explain one economic and one social impact of volcanic activity.',
        scheme: ['Named volcano, e.g. Eyjafjallajökull (E15 case study), Iceland, 2010 (2 marks)', 'Economic impact, e.g. flights grounded / lost air-freight income / tourism or geothermal energy (3 marks)', 'Social impact, e.g. people evacuated / breathing problems from ash / disruption to daily life (3 marks)'],
        model: 'Eyjafjallajökull (E15), Iceland, 2010. Its ash cloud grounded flights across Europe and disrupted businesses that depended on air transport. Farmers and their families near the volcano were evacuated, and ash caused breathing problems for some residents.' },
      { id: 'ge-vol-3', topic: 'volcanoes', src: 'Exam style', type: 'group', q: 'Volcanoes.', parts: [
        { type: 'short', q: 'Name the pipe that magma travels up through.', ans: ['vent', 'the vent', 'main vent'], marks: 2 },
        { type: 'short', q: 'Name the opening at the top of a volcano.', ans: ['crater', 'the crater'], marks: 2 },
        { type: 'mcq', q: 'A volcano that hasn’t erupted for a long time but could erupt again is…', ans: 'Dormant', opts: ['Active', 'Extinct'], marks: 2 },
        { type: 'written', q: 'Explain one way scientists try to predict volcanic eruptions.', marks: 3, lines: 2,
          scheme: ['A method, e.g. seismometers detect small earthquakes / tiltmeters measure the ground swelling / measuring gas given off / satellites measure heat (3 marks)'],
          model: 'Seismometers pick up the small earthquakes that happen as magma rises inside the volcano.' }] },
      { id: 'ge-eq-2', topic: 'earthquakes', src: 'Exam style', type: 'written', marks: 6, lines: 5,
        q: 'Explain how an earthquake happens. You may use a labelled diagram.',
        scheme: ['Plates move and get stuck along a fault; pressure builds up (2 marks)', 'The rocks suddenly slip, releasing energy (2 marks)', 'Seismic waves spread out from the focus; the shaking is strongest at the epicentre (2 marks)'],
        model: 'Two plates try to move past each other but get stuck, so pressure builds up. When the rocks suddenly slip, energy is released as seismic waves that spread out from the focus. The shaking is strongest at the epicentre on the surface above.' },
      { id: 'ge-eq-3', topic: 'earthquakes', src: 'Exam style', type: 'group', q: 'Measuring earthquakes.', parts: [
        { type: 'short', q: 'What are the smaller tremors after the main earthquake called?', ans: ['aftershocks', 'aftershock'], marks: 2 },
        { type: 'short', q: 'Name one scale used to measure earthquakes.', ans: ['Richter scale', 'Richter', 'Mercalli scale', 'Mercalli', 'moment magnitude scale'], marks: 2 },
        { type: 'mcq', q: 'At the San Andreas Fault, the plates are…', ans: 'Sliding past each other', opts: ['Separating', 'Colliding'], marks: 2 },
        { type: 'written', q: 'Briefly explain the term epicentre.', marks: 2, lines: 2,
          scheme: ['The point on the Earth’s surface directly above the focus (2 marks)'],
          model: 'The epicentre is the point on the surface directly above the focus, where the shaking is strongest.' }] },
      { id: 'ge-eq-4', topic: 'earthquakes', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Describe one short-term and one long-term way people respond to earthquakes.',
        scheme: ['Short-term, e.g. search and rescue teams / emergency shelters, food and water / medical aid (3 marks)', 'Long-term, e.g. earthquake-proof buildings / drills and education / tsunami walls and warning systems (3 marks)'],
        model: 'Short-term: rescue teams search the rubble for survivors and people are given tents, food and water. Long-term: buildings are designed with deep foundations and shock absorbers so they don’t collapse.' },
      { id: 'ge-fold-3', topic: 'fold', src: 'Exam style', type: 'group', q: 'Folding periods.', parts: [
        { type: 'mcq', q: 'The Wicklow Mountains were formed in which folding period?', ans: 'Caledonian', opts: ['Armorican', 'Alpine'], marks: 2 },
        { type: 'mcq', q: 'Which is the youngest folding period, which formed the Alps and Himalayas?', ans: 'Alpine', opts: ['Caledonian', 'Armorican'], marks: 2 },
        { type: 'written', q: 'Explain why fold mountains are usually found near the edges of plates.', marks: 4, lines: 3,
          scheme: ['Fold mountains form where plates collide (destructive boundaries) (2 marks)', 'The colliding plates squeeze and buckle the rock layers between them, pushing them up (2 marks)'],
          model: 'They form at destructive boundaries, where two plates push into each other and the rock layers between them are squeezed, buckled and forced upwards.' }] },
      { id: 'ge-fold-2', topic: 'fold', src: 'Exam style', type: 'group', q: 'Fold mountains.', parts: [
        { type: 'short', q: 'What is an upfold called?', ans: ['anticline', 'an anticline'], marks: 2 },
        { type: 'short', q: 'What is a downfold called?', ans: ['syncline', 'a syncline'], marks: 2 },
        { type: 'mcq', q: 'Which Irish mountains were formed in the Armorican folding period?', ans: 'MacGillycuddy’s Reeks', opts: ['Wicklow Mountains', 'The Alps', 'The Himalayas'], marks: 2 },
        { type: 'written', q: 'Describe one way people use fold mountain areas.', marks: 3, lines: 2,
          scheme: ['A use, e.g. tourism and skiing / forestry / hydroelectric power / sheep farming (3 marks)'],
          model: 'They attract tourists for hill-walking and skiing, which brings money and jobs to the area.' }] },
      { id: 'ge-gl-3', topic: 'glaciation', src: 'Exam style', type: 'group', q: 'Glacial features.', parts: [
        { type: 'short', q: 'What is the lake in a corrie called?', ans: ['tarn', 'a tarn'], marks: 2 },
        { type: 'short', q: 'Name the knife-edged ridge between two corries.', ans: ['arête', 'arete', 'an arête'], marks: 2 },
        { type: 'short', q: 'Name the egg-shaped hill of boulder clay.', ans: ['drumlin', 'a drumlin'], marks: 2 },
        { type: 'mcq', q: 'Which of these is a feature of glacial <b>deposition</b>?', ans: 'Esker', opts: ['Corrie', 'Arête', 'Pyramidal peak'], marks: 2 }] },
      { id: 'ge-gl-4', topic: 'glaciation', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Glaciers around the world are melting quickly. Explain one cause and one effect of this.',
        scheme: ['Cause: global warming / climate change caused by greenhouse gases from burning fossil fuels (3 marks)', 'Effect, e.g. sea levels rise and coasts flood / loss of fresh water supply / habitats lost (3 marks)'],
        model: 'Burning fossil fuels releases greenhouse gases that warm the planet, so glaciers melt faster than snow can replace them. The meltwater raises sea levels, which floods low-lying coasts.' },
      { id: 'ge-we-2', topic: 'weather', src: 'Exam style', type: 'group', q: 'Reading a weather chart.', parts: [
        { type: 'mcq', q: 'An area of high pressure is called…', ans: 'An anticyclone', opts: ['A depression', 'A front', 'An isobar'], marks: 2 },
        { type: 'short', q: 'In what unit is atmospheric pressure measured on a weather chart?', ans: ['hectopascals', 'hPa', 'millibars', 'mb'], marks: 2 },
        { type: 'mcq', q: 'Rainfall is measured in…', ans: 'Millimetres (mm)', opts: ['Hectopascals (hPa)', 'Degrees Celsius (°C)', 'Kilometres per hour'], marks: 2 },
        { type: 'written', q: 'Contrast the weather you would expect under high pressure with the weather under low pressure.', marks: 4, lines: 3,
          scheme: ['High pressure: dry, settled, clear skies (warm in summer, cold and frosty in winter) (2 marks)', 'Low pressure: cloudy, wet and windy, unsettled (2 marks)'],
          model: 'High pressure brings dry, calm weather with clear skies. Low pressure brings cloud, rain and strong winds.' }] },
      { id: 'ge-we-3', topic: 'weather', src: 'Exam style', type: 'group', q: 'Ireland’s climate.', parts: [
        { type: 'short', q: 'Name Ireland’s climate.', ans: ['cool temperate oceanic', 'temperate oceanic', 'cool temperate maritime', 'temperate maritime', 'maritime', 'oceanic'], marks: 2 },
        { type: 'written', q: 'Explain why places further north in Europe are usually colder.', marks: 3, lines: 2,
          scheme: ['Latitude: the sun’s rays hit at a lower angle, spreading heat over a larger area / passing through more atmosphere (3 marks)'],
          model: 'Further north the sun is lower in the sky, so its rays are spread over a bigger area and give less heat.' },
        { type: 'written', q: 'Explain how the North Atlantic Drift affects Ireland’s climate.', marks: 3, lines: 2,
          scheme: ['Warm ocean current from the Gulf of Mexico keeps winters mild / ports ice-free / westerly winds bring mild, moist air (3 marks)'],
          model: 'This warm ocean current keeps Ireland’s winters mild, so it rarely gets very cold for our latitude.' }] },
      { id: 'ge-we-4', topic: 'weather', src: 'Exam style', type: 'written', marks: 8, lines: 6,
        q: 'Name a significant weather event you have studied (e.g. a storm or hurricane) and a place it affected. Explain how it formed.',
        scheme: ['Named event (2 marks)', 'Named place affected (2 marks)', 'Formation, e.g. warm moist air rises over warm sea / low pressure forms / air spirals in / strong winds and heavy rain (4 marks)'],
        model: 'Storm Ophelia, 2017, hit Cork and the south coast. It formed over warm Atlantic water: warm, moist air rose quickly, creating very low pressure, and air rushed in and spiralled, causing violent winds and heavy rain.' },
      { id: 'ge-map-1', topic: 'maps', src: 'Exam style', type: 'group', q: 'Ordnance Survey map skills.', parts: [
        { type: 'short', q: 'In a grid reference, which comes first: the easting or the northing?', ans: ['easting', 'the easting'], marks: 2 },
        { type: 'mcq', q: 'A six-figure grid reference gives a position to the nearest…', ans: '100 metres', opts: ['1 kilometre', '10 metres', '1 metre'], marks: 2 },
        { type: 'short', q: 'On a 1:50 000 map, how many kilometres do 2 cm represent?', ans: ['1', '1 km', 'one kilometre', '1km'], marks: 2 },
        { type: 'written', q: 'Name two ways height (relief) is shown on an Ordnance Survey map.', marks: 4, lines: 2,
          scheme: ['Any two: contour lines / spot heights / triangulation pillars / colour layering (2 marks each)'],
          model: 'Contour lines and spot heights.' }] },
      { id: 'ge-map-2', topic: 'maps', src: 'Exam style', type: 'group', q: 'Scale and direction.', parts: [
        { type: 'short', q: 'On a 1:50 000 map, how many metres does 1 cm represent?', ans: ['500', '500 m', '500 metres', '500m'], marks: 2 },
        { type: 'mcq', q: 'On an Ordnance Survey map, which direction is towards the right-hand edge?', ans: 'East', opts: ['West', 'North', 'South'], marks: 2 },
        { type: 'short', q: 'On a 1:50 000 map, each grid square covers how many square kilometres?', ans: ['1', '1 km²', '1 square kilometre', 'one'], marks: 2 }] },
      { id: 'ge-map-3', topic: 'maps', src: 'Exam style', type: 'group', q: 'Settlement on maps.', parts: [
        { type: 'mcq', q: 'Houses built in a line along a road form which settlement pattern?', ans: 'Linear', opts: ['Nucleated', 'Dispersed', 'Isolated'], marks: 2 },
        { type: 'written', q: 'Explain briefly why linear settlement patterns develop.', marks: 3, lines: 2,
          scheme: ['Houses are built along roads, rivers or the coast for easy access / services such as water and electricity run along the road (3 marks)'],
          model: 'People build along roads because it gives easy access to transport, and electricity and water pipes already run along the road.' }] },
      { id: 'ge-earth-1', topic: 'earth', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Name the three layers of the Earth and describe one of them.',
        scheme: ['Crust (1 mark)', 'Mantle (1 mark)', 'Core (1 mark)', 'A correct description, e.g. the mantle is molten rock (magma) with convection currents (3 marks)'],
        model: 'The crust, the mantle and the core. The mantle is made of hot, semi-molten rock (magma) where convection currents move the plates.' },
      { id: 'ge-earth-2', topic: 'earth', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Explain what happens at a destructive (converging) plate boundary.',
        scheme: ['Plates move towards each other (2 marks)', 'The heavier oceanic plate is subducted / sinks under the other plate (2 marks)', 'It melts, causing volcanoes / earthquakes / fold mountains (2 marks)'],
        model: 'Two plates move towards each other. The denser oceanic plate sinks (is subducted) beneath the other and melts in the mantle, which causes earthquakes and volcanoes.' },
      { id: 'ge-vol-1', topic: 'volcanoes', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Explain how a volcano forms.',
        scheme: ['Magma rises from the mantle through a crack/weakness in the crust (2 marks)', 'It erupts through the vent as lava, ash and gases (2 marks)', 'Layers of lava/ash build up to form a cone (2 marks)'],
        model: 'Magma rises from the mantle through cracks in the crust and erupts through the vent as lava, ash and gas. Over time the layers build up to form a cone.' },
      { id: 'ge-eq-1', topic: 'earthquakes', src: 'Exam style', type: 'group', q: 'Earthquakes.', parts: [
        { type: 'short', q: 'What is the point inside the Earth where an earthquake starts called?', ans: ['the focus', 'focus'], marks: 2 },
        { type: 'short', q: 'What is the point on the surface directly above it called?', ans: ['the epicentre', 'epicentre', 'epicenter'], marks: 2 },
        { type: 'short', q: 'Name the instrument used to measure earthquakes.', ans: ['seismometer', 'a seismometer', 'seismograph', 'a seismograph'], marks: 2 },
        { type: 'written', q: 'Describe two effects of an earthquake you have studied. Name the earthquake.', marks: 6, lines: 4,
          scheme: ['Named example (place and/or year) (2 marks)', 'First effect, e.g. buildings collapsed / deaths (2 marks)', 'Second effect, e.g. tsunami, fires, damage to roads or water supply (2 marks)'],
          model: 'Japan, 2011: buildings collapsed and thousands died; a huge tsunami flooded the coast and damaged the Fukushima nuclear plant.' }] },
      { id: 'ge-fold-1', topic: 'fold', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Explain how fold mountains are formed. Name an example.',
        scheme: ['Two plates collide / push together (2 marks)', 'Layers of rock are squeezed and folded up into upfolds and downfolds (2 marks)', 'Named example, e.g. the Alps, Himalayas, Rockies, or the Macgillycuddy’s Reeks in Ireland (2 marks)'],
        model: 'When two plates collide, the layers of sedimentary rock between them are squeezed and buckled into folds (anticlines and synclines). Example: the Alps.' },
      { id: 'ge-gl-1', topic: 'glaciation', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Explain the difference between plucking and abrasion.',
        scheme: ['Plucking: ice freezes onto loose rock and pulls it away as the glacier moves (3 marks)', 'Abrasion: rocks carried in the ice scrape and smooth the rock below, like sandpaper (3 marks)'],
        model: 'Plucking is when meltwater freezes onto loose rocks and the moving glacier pulls them away. Abrasion is when rocks frozen into the base of the glacier scrape and polish the rock beneath.' },
      { id: 'ge-gl-2', topic: 'glaciation', src: 'Exam style', type: 'written', marks: 6, lines: 4,
        q: 'Explain how a corrie (cirque) is formed.',
        scheme: ['Snow collects in a hollow and turns to ice (2 marks)', 'Plucking steepens the back wall; abrasion deepens the floor (2 marks)', 'When the ice melts, a lake (tarn) may form behind a lip (2 marks)'],
        model: 'Snow builds up in a hollow on a mountain and turns to ice. Plucking makes the back wall steep and abrasion deepens the hollow. When the ice melts, a lake called a tarn may fill it, held in by the lip.' },
      { id: 'ge-we-1', topic: 'weather', src: 'Exam style', type: 'group', q: 'Measuring weather.', parts: [
        { type: 'short', q: 'Which instrument measures air pressure?', ans: ['barometer', 'a barometer'], marks: 2 },
        { type: 'short', q: 'Which instrument measures wind speed?', ans: ['anemometer', 'an anemometer'], marks: 2 },
        { type: 'short', q: 'Which instrument measures rainfall?', ans: ['rain gauge', 'a rain gauge'], marks: 2 },
        { type: 'written', q: 'Explain why a Stevenson screen is painted white and has slatted sides.', marks: 4, lines: 3,
          scheme: ['White reflects the sun’s heat, so readings are not too high (2 marks)', 'Slats let air flow freely through it (2 marks)'],
          model: 'It is white to reflect sunlight so the thermometers aren’t heated directly, and the slatted sides let air circulate freely so the readings show the true air temperature.' }] }
    ],
    /* The November exam run-through (course.js), from the Geography team posts of 20 Oct (chapters) and 3 Nov (glaciation: plucking, abrasion, landforms, one feature). */
    courses: {
     "nov": {
      "label": "November exam run-through",
      "intro": "Every chapter on the November exam (Ch 1, 2, 3, 4, 12 and 13). Type your answer to each question and it’s checked; any you miss come back at the end. Then do the quick check.",
      "sections": [
       {
        "id": "ch1",
        "h": "Chapter 1: Dynamic Earth",
        "p": "Layers, plates and plate boundaries.",
        "drills": [
         {
          "id": "ch1",
          "label": "Key questions",
          "topic": "earth",
          "items": [
           {
            "need": 4,
            "keys": [
             [
              "crust"
             ],
             [
              "mantle",
              "mantel"
             ],
             [
              "outer core",
              "outer"
             ],
             [
              "inner core",
              "inner"
             ]
            ],
            "q": "Name the four layers of the Earth.",
            "a": "The <b>crust</b>, the <b>mantle</b>, the <b>outer core</b> and the <b>inner core</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "magma",
              "molten",
              "semi molten",
              "liquid rock"
             ]
            ],
            "q": "What is the mantle made of?",
            "a": "<b>Semi-molten rock</b> called <b>magma</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "convection",
              "currents"
             ]
            ],
            "q": "What makes the plates move?",
            "a": "<b>Convection currents</b> in the mantle, a few centimetres a year."
           },
           {
            "need": 1,
            "keys": [
             [
              "supercontinent",
              "one continent",
              "single continent",
              "all the land",
              "joined",
              "one big continent",
              "super continent",
              "land mass",
              "landmass",
              "giant continent",
              "giant land"
             ]
            ],
            "q": "What was Pangaea?",
            "a": "One <b>supercontinent</b> about 200 million years ago, when all the land was joined together."
           },
           {
            "need": 1,
            "keys": [
             [
              "wegener"
             ]
            ],
            "q": "Who came up with the idea of continental drift?",
            "a": "<b>Alfred Wegener</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "apart",
              "separate",
              "separating",
              "away from each other",
              "diverge"
             ],
             [
              "magma",
              "new crust",
              "crust",
              "lava"
             ],
             [
              "mid atlantic",
              "atlantic",
              "iceland"
             ]
            ],
            "q": "What happens at a constructive (separating) plate boundary? Give an example.",
            "a": "The plates <b>move apart</b> and <b>magma rises to form new crust</b>, e.g. the <b>Mid-Atlantic Ridge</b> and Iceland."
           },
           {
            "need": 2,
            "pointLabels": [
             "The plates move towards each other (collide)",
             "The denser oceanic plate sinks beneath the other (subduction)",
             "An effect or example, such as volcanoes, earthquakes, fold mountains or the Andes"
            ],
            "keys": [
             [
              "collide",
              "colliding",
              "towards",
              "together",
              "crash",
              "converge"
             ],
             [
              "subduction",
              "sinks",
              "sink",
              "melts",
              "oceanic",
              "goes under",
              "under"
             ],
             [
              "andes",
              "volcanoes",
              "volcano",
              "fold mountains",
              "earthquakes",
              "earthquake"
             ]
            ],
            "q": "What happens at a destructive (colliding) plate boundary?",
            "a": "The plates <b>collide</b>; the denser <b>oceanic plate sinks</b> under the other (<b>subduction</b>) and melts. This causes volcanoes, earthquakes and fold mountains, e.g. the <b>Andes</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "slide",
              "sliding",
              "past",
              "side by side",
              "rub"
             ],
             [
              "san andreas",
              "california",
              "earthquakes",
              "earthquake"
             ]
            ],
            "q": "What happens at a transform (conservative/sliding) plate boundary? Give an example.",
            "a": "The plates <b>slide horizontally past each other</b>; crust is neither made nor destroyed, but friction can cause <b>earthquakes</b>, e.g. the <b>San Andreas Fault</b>, California. The standard term is <b>transform</b> (also called <b>conservative</b>). Some class notes call this a passive boundary."
           }
          ]
         }
        ],
        "checks": [
         {
          "id": "earthQ",
          "label": "Dynamic Earth: quick check",
          "quiz": "earth",
          "topic": "earth"
         }
        ]
       },
       {
        "id": "ch2",
        "h": "Chapter 2: Volcanic activity",
        "p": "Parts, types, how a volcano forms and its effects.",
        "drills": [
         {
          "id": "ch2",
          "label": "Key questions",
          "topic": "volcanoes",
          "items": [
           {
            "need": 1,
            "keys": [
             [
              "magma ~ underground",
              "magma ~ under",
              "magma ~ below",
              "magma ~ beneath",
              "magma ~ inside",
              "magma ~ mantle",
              "lava ~ surface",
              "lava ~ reached",
              "lava ~ erupted",
              "lava ~ outside",
              "lava ~ above",
              "lava ~ comes out"
             ]
            ],
            "q": "What is the difference between magma and lava?",
            "a": "<b>Magma</b> is molten rock <b>underground</b>; <b>lava</b> is magma that has reached the <b>surface</b>."
           },
           {
            "need": 3,
            "keys": [
             [
              "magma chamber",
              "chamber"
             ],
             [
              "vent"
             ],
             [
              "crater"
             ],
             [
              "cone"
             ]
            ],
            "q": "Name three parts of a volcano.",
            "a": "Any three: <b>magma chamber</b>, <b>vent</b>, <b>crater</b>, <b>cone</b>."
           },
           {
            "need": 3,
            "keys": [
             [
              "active"
             ],
             [
              "dormant"
             ],
             [
              "extinct"
             ]
            ],
            "q": "Name the three types of volcano, with an example of each if you can.",
            "a": "<b>Active</b> (Mount Etna, Italy), <b>dormant</b> (Mount Kilimanjaro, Tanzania), <b>extinct</b> (Slemish, Co. Antrim)."
           },
           {
            "need": 3,
            "keys": [
             [
              "boundary",
              "boundaries",
              "plates",
              "plate"
             ],
             [
              "magma",
              "molten"
             ],
             [
              "vent",
              "cracks",
              "crack",
              "forced up",
              "rises",
              "pushed up"
             ],
             [
              "erupts",
              "eruption",
              "erupt",
              "lava",
              "ash"
             ],
             [
              "layers",
              "cone",
              "builds up",
              "cools",
              "mountain"
             ]
            ],
            "q": "Explain how a volcano forms.",
            "a": "At a <b>plate boundary</b>, <b>magma</b> is forced up from the mantle through <b>cracks</b> in the crust. It <b>erupts</b> through the vent as lava, ash and gases. <b>Layers</b> of lava and ash cool and build up into a <b>cone</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "fertile",
              "soil"
             ],
             [
              "tourism",
              "tourists"
             ],
             [
              "geothermal",
              "electricity",
              "heating"
             ],
             [
              "new land",
              "islands",
              "new islands"
             ]
            ],
            "q": "Give two positive effects of volcanoes.",
            "a": "Any two: <b>fertile soil</b>, <b>tourism</b>, <b>geothermal energy</b>, <b>new land</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "death",
              "deaths",
              "die",
              "killed",
              "loss of life",
              "lives"
             ],
             [
              "homes",
              "houses",
              "buildings",
              "destroyed",
              "towns"
             ],
             [
              "crops",
              "farm",
              "farmland"
             ],
             [
              "ash",
              "flights",
              "planes",
              "air travel"
             ]
            ],
            "q": "Give two negative effects of volcanoes.",
            "a": "Any two: <b>loss of life</b>, <b>homes destroyed</b>, <b>crops destroyed</b>, <b>ash clouds</b> that stop flights (Eyjafjallajökull, Iceland, 2010)."
           },
           {
            "need": 1,
            "keys": [
             [
              "antrim",
              "giants causeway",
              "causeway"
             ]
            ],
            "q": "Name an Irish example of a lava plateau.",
            "a": "The <b>Antrim Plateau</b>, with the <b>Giant’s Causeway</b>."
           }
          ]
         }
        ],
        "checks": [
         {
          "id": "volQ",
          "label": "Volcanic activity: quick check",
          "quiz": "volcanoes",
          "topic": "volcanoes"
         }
        ]
       },
       {
        "id": "ch3",
        "h": "Chapter 3: Earthquakes",
        "p": "Focus and epicentre, measuring, a case study, reducing damage.",
        "drills": [
         {
          "id": "ch3",
          "label": "Key questions",
          "topic": "earthquakes",
          "items": [
           {
            "need": 2,
            "keys": [
             [
              "shaking",
              "shake",
              "shakes",
              "vibration",
              "vibrations",
              "tremor",
              "trembling"
             ],
             [
              "plates",
              "plate",
              "crust",
              "slip",
              "move",
              "movement"
             ]
            ],
            "q": "What is an earthquake?",
            "a": "A sudden <b>shaking</b> of the Earth’s crust when <b>plates slip</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "focus ~ underground",
              "focus ~ under",
              "focus ~ below",
              "focus ~ starts",
              "focus ~ start",
              "focus ~ origin",
              "focus ~ begins",
              "focus ~ inside"
             ],
             [
              "epicentre ~ surface",
              "epicentre ~ above",
              "epicenter ~ surface",
              "epicenter ~ above",
              "epicentre ~ top",
              "epicenter ~ top"
             ]
            ],
            "q": "What is the difference between the focus and the epicentre?",
            "a": "The <b>focus</b> is the point <b>underground</b> where the earthquake starts; the <b>epicentre</b> is the point on the <b>surface directly above</b> it."
           },
           {
            "need": 1,
            "keys": [
             [
              "seismograph",
              "seismometer"
             ]
            ],
            "q": "What instrument records earthquakes?",
            "a": "A <b>seismograph</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "magnitude",
              "strength",
              "strong",
              "power",
              "energy",
              "intensity",
              "powerful",
              "how strong",
              "size"
             ]
            ],
            "q": "What does the Richter scale measure?",
            "a": "The <b>magnitude</b> (strength) of an earthquake. Each step up the scale is a much bigger earthquake (about 10 times more ground shaking)."
           },
           {
            "need": 1,
            "keys": [
             [
              "damage",
              "effects",
              "destruction",
              "effect"
             ]
            ],
            "q": "What does the Mercalli scale measure?",
            "a": "The <b>damage</b> an earthquake causes (I to XII)."
           },
           {
            "need": 2,
            "keys": [
             [
              "wave",
              "waves"
             ],
             [
              "sea",
              "ocean",
              "underwater",
              "under the sea",
              "water"
             ]
            ],
            "q": "What is a tsunami?",
            "a": "A huge <b>sea wave</b> caused by an earthquake <b>under the sea</b>."
           },
           {
            "need": 3,
            "keys": [
             [
              "nepal",
              "japan",
              "chile",
              "haiti",
              "turkey",
              "kathmandu"
             ],
             [
              "2015",
              "2011",
              "2010",
              "2023"
             ],
             [
              "7 8",
              "9 0",
              "8 8",
              "magnitude",
              "richter"
             ],
             [
              "died",
              "deaths",
              "killed",
              "tsunami",
              "avalanche",
              "avalanches",
              "fukushima",
              "destroyed",
              "homeless"
             ]
            ],
            "q": "Give one earthquake case study: where, when, how strong and what happened.",
            "a": "E.g. <b>Nepal 2015</b>, magnitude <b>7.8</b>: about 9,000 died, avalanches on Everest. Or <b>Japan 2011</b>, 9.0: a tsunami and the Fukushima nuclear accident. Or <b>Chile 2010</b>, 8.8."
           },
           {
            "need": 2,
            "keys": [
             [
              "earthquake proof",
              "foundations",
              "steel",
              "rubber",
              "shock absorbers",
              "buildings",
              "building"
             ],
             [
              "drills",
              "drill",
              "kits",
              "kit",
              "emergency",
              "practice"
             ],
             [
              "monitoring",
              "warning",
              "warnings",
              "predict",
              "prediction"
             ]
            ],
            "q": "Give two ways to reduce earthquake damage.",
            "a": "Any two: <b>earthquake-proof buildings</b> (deep foundations, steel frames, rubber shock absorbers), <b>drills</b> and emergency kits, <b>monitoring</b> and tsunami <b>warning</b> systems."
           }
          ]
         }
        ],
        "checks": [
         {
          "id": "eqQ",
          "label": "Earthquakes: quick check",
          "quiz": "earthquakes",
          "topic": "earthquakes"
         }
        ]
       },
       {
        "id": "ch4",
        "h": "Chapter 4: Fold mountains",
        "p": "How they form, folding periods and how people use them.",
        "drills": [
         {
          "id": "ch4",
          "label": "Key questions",
          "topic": "fold",
          "items": [
           {
            "need": 3,
            "keys": [
             [
              "plates",
              "collide",
              "colliding",
              "towards",
              "together"
             ],
             [
              "sedimentary",
              "layers",
              "rock",
              "rocks"
             ],
             [
              "squeezed",
              "crumpled",
              "buckle",
              "buckled",
              "folded",
              "fold",
              "compressed",
              "pushed up"
             ],
             [
              "anticline",
              "anticlines",
              "upfold",
              "syncline",
              "synclines",
              "downfold"
             ]
            ],
            "q": "Explain how fold mountains form.",
            "a": "Two <b>plates move towards each other</b>. Layers of <b>sedimentary rock</b> between them are <b>squeezed and crumpled</b> into upfolds (<b>anticlines</b>) and downfolds (<b>synclines</b>), and over millions of years are pushed up into mountains."
           },
           {
            "need": 2,
            "keys": [
             [
              "anticline ~ upfold",
              "anticline ~ up fold",
              "anticline ~ up",
              "anticline ~ upwards",
              "anticline ~ arch",
              "anticline ~ peak",
              "anticline ~ crest"
             ],
             [
              "syncline ~ downfold",
              "syncline ~ down fold",
              "syncline ~ down",
              "syncline ~ downwards",
              "syncline ~ dip",
              "syncline ~ trough"
             ]
            ],
            "q": "What is an anticline, and what is a syncline?",
            "a": "An <b>anticline</b> is an <b>upfold</b>; a <b>syncline</b> is a <b>downfold</b>."
           },
           {
            "need": 3,
            "keys": [
             [
              "caledonian"
             ],
             [
              "armorican"
             ],
             [
              "alpine"
             ]
            ],
            "q": "Name the three periods of folding.",
            "a": "<b>Caledonian</b> (about 400 million years ago), <b>Armorican</b> (about 250 million years ago), <b>Alpine</b> (about 30 million years ago)."
           },
           {
            "need": 1,
            "keys": [
             [
              "macgillycuddy",
              "macgillycuddys",
              "reeks",
              "galtees",
              "galtee",
              "munster",
              "carrauntoohil"
             ]
            ],
            "q": "Give an Irish example of Armorican fold mountains.",
            "a": "The Munster ridges, e.g. <b>MacGillycuddy’s Reeks</b> or the <b>Galtees</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "donegal",
              "mayo",
              "wicklow",
              "derryveagh",
              "nephin"
             ]
            ],
            "q": "Give an Irish example of Caledonian fold mountains.",
            "a": "The mountains of <b>Donegal</b>, <b>Mayo</b> or <b>Wicklow</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "tourism",
              "skiing",
              "hiking",
              "tourists",
              "ski"
             ],
             [
              "farming",
              "sheep",
              "grazing",
              "cattle",
              "farm"
             ],
             [
              "hydroelectric",
              "hep",
              "electricity",
              "power",
              "dams"
             ],
             [
              "forestry",
              "mining",
              "trees",
              "mines"
             ]
            ],
            "q": "Give two ways people use fold mountains.",
            "a": "Any two: <b>tourism</b> (skiing, hiking), <b>farming</b> (grazing sheep and cattle), <b>hydroelectric power</b>, <b>forestry and mining</b>."
           }
          ]
         }
        ],
        "checks": [
         {
          "id": "foldQ",
          "label": "Fold mountains: quick check",
          "quiz": "fold",
          "topic": "fold"
         }
        ]
       },
       {
        "id": "ch12",
        "h": "Chapter 12: Glaciation",
        "p": "Plucking and abrasion, the landforms, and writing out one feature (cirque or esker).",
        "drills": [
         {
          "id": "ch12",
          "label": "Key questions",
          "topic": "glaciation",
          "items": [
           {
            "need": 3,
            "keys": [
             [
              "meltwater",
              "water",
              "freezes",
              "frozen",
              "freeze",
              "ice"
             ],
             [
              "rock",
              "rocks"
             ],
             [
              "pulls",
              "pulled",
              "plucked",
              "plucks",
              "tears",
              "torn",
              "away",
              "loose",
              "rips"
             ]
            ],
            "q": "Explain plucking.",
            "a": "<b>Meltwater freezes</b> onto rock at the base and sides of the glacier. As the glacier moves, it <b>pulls (plucks) loose rock away</b>, leaving a jagged surface."
           },
           {
            "need": 2,
            "keys": [
             [
              "rocks",
              "stones",
              "debris",
              "boulders"
             ],
             [
              "scrape",
              "scraping",
              "scrapes",
              "grind",
              "grinding",
              "sandpaper",
              "rub",
              "rubs",
              "scratch",
              "scratches",
              "wears"
             ],
             [
              "smooth",
              "striations",
              "scratches",
              "polished"
             ]
            ],
            "q": "Explain abrasion.",
            "a": "<b>Rocks frozen into the bottom</b> of the glacier <b>scrape and grind</b> the land like sandpaper, leaving it smooth with scratches called <b>striations</b>."
           },
           {
            "need": 3,
            "keys": [
             [
              "cirque",
              "corrie",
              "cwm"
             ],
             [
              "arete"
             ],
             [
              "pyramidal peak",
              "pyramidal"
             ],
             [
              "u shaped valley",
              "u shaped",
              "u valley"
             ],
             [
              "hanging valley",
              "hanging"
             ],
             [
              "ribbon lake",
              "ribbon"
             ],
             [
              "truncated spur",
              "truncated"
             ],
             [
              "tarn"
             ]
            ],
            "q": "Name three features (landforms) of glacial erosion.",
            "a": "Any three: <b>cirque (corrie)</b>, <b>arête</b>, <b>pyramidal peak</b>, <b>U-shaped valley</b>, <b>hanging valley</b>, <b>ribbon lake</b>, <b>truncated spur</b>."
           },
           {
            "need": 3,
            "keys": [
             [
              "moraine",
              "moraines"
             ],
             [
              "drumlin",
              "drumlins"
             ],
             [
              "esker",
              "eskers"
             ],
             [
              "erratic",
              "erratics"
             ],
             [
              "boulder clay",
              "till"
             ],
             [
              "outwash plain",
              "outwash"
             ]
            ],
            "q": "Name three features (landforms) of glacial deposition.",
            "a": "Any three: <b>moraine</b> (lateral, medial, terminal), <b>drumlin</b>, <b>esker</b>, <b>erratic</b>, <b>boulder clay</b>, <b>outwash plain</b>."
           }
          ]
         },
         {
          "id": "feature",
          "label": "Explain one feature: cirque or esker",
          "topic": "glaciation",
          "items": [
           {
            "need": 4,
            "keys": [
             [
              "north facing",
              "north",
              "shaded",
              "hollow"
             ],
             [
              "neve",
              "ice",
              "compressed",
              "snow"
             ],
             [
              "plucking",
              "plucked"
             ],
             [
              "abrasion"
             ],
             [
              "rotational",
              "rotation",
              "circular",
              "rotating"
             ],
             [
              "lip",
              "tarn",
              "lake"
             ],
             [
              "coumshingaun",
              "comeragh",
              "waterford",
              "devils punchbowl",
              "kerry"
             ]
            ],
            "q": "<b>Exam question:</b> name a feature of glacial erosion and explain how it formed. (Use the cirque.)",
            "a": "A <b>cirque</b> (corrie), e.g. <b>Coumshingaun</b>, Co. Waterford. Snow gathered in a <b>hollow on a north-facing slope</b> and was compressed into névé and <b>ice</b>. <b>Plucking</b> tore rock from the back wall, making it steep. <b>Abrasion</b> deepened the floor. The ice moved with a <b>rotational</b> movement. A rock <b>lip</b> formed at the front. When the ice melted, a lake called a <b>tarn</b> filled the hollow."
           },
           {
            "need": 4,
            "keys": [
             [
              "melt",
              "melted",
              "melting",
              "meltwater",
              "retreat",
              "retreated"
             ],
             [
              "tunnel",
              "tunnels",
              "under the glacier",
              "beneath",
              "underneath"
             ],
             [
              "sand",
              "gravel"
             ],
             [
              "deposited",
              "deposit",
              "dropped",
              "deposits",
              "dropping"
             ],
             [
              "sorted",
              "heavier",
              "finer",
              "layers"
             ],
             [
              "ridge",
              "winding",
              "long",
              "snake"
             ],
             [
              "esker riada",
              "riada"
             ]
            ],
            "q": "<b>Exam question:</b> name a feature of glacial deposition and explain how it formed. (Use the esker.)",
            "a": "An <b>esker</b>, e.g. the <b>Esker Riada</b> across the midlands. As the glacier <b>melted</b>, <b>meltwater streams</b> flowed in <b>tunnels under the glacier</b> carrying <b>sand and gravel</b>. They <b>deposited</b> it on the tunnel beds, <b>sorted</b> (heavier gravel first, finer sand further). When the glacier retreated, a long <b>winding ridge</b> was left."
           }
          ]
         }
        ],
        "checks": [
         {
          "id": "glacQ",
          "label": "Glaciation: quick check",
          "quiz": "glaciation",
          "topic": "glaciation"
         }
        ]
       },
       {
        "id": "ch13",
        "h": "Chapter 13: Measuring and forecasting weather",
        "p": "Instruments, pressure, isobars and forecasting.",
        "drills": [
         {
          "id": "ch13",
          "label": "Key questions",
          "topic": "weather",
          "items": [
           {
            "need": 1,
            "keys": [
             [
              "barometer",
              "barograph"
             ]
            ],
            "q": "Which instrument measures air pressure?",
            "a": "A <b>barometer</b> (in hectopascals or millibars)."
           },
           {
            "need": 1,
            "keys": [
             [
              "anemometer"
             ]
            ],
            "q": "Which instrument measures wind speed?",
            "a": "An <b>anemometer</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "wind vane",
              "weather vane",
              "vane",
              "windsock",
              "windvane"
             ]
            ],
            "q": "Which instrument shows wind direction?",
            "a": "A <b>wind vane</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "rain gauge",
              "gauge",
              "raingauge",
              "rain guage",
              "guage"
             ]
            ],
            "q": "Which instrument measures rainfall?",
            "a": "A <b>rain gauge</b> (in mm)."
           },
           {
            "need": 1,
            "keys": [
             [
              "=hygrometer"
             ]
            ],
            "q": "Which instrument measures humidity?",
            "a": "A <b>hygrometer</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "thermometer"
             ]
            ],
            "q": "Which instrument measures temperature, and which records the highest and lowest?",
            "a": "A <b>thermometer</b>; a <b>maximum–minimum thermometer</b> records the highest and lowest."
           },
           {
            "need": 2,
            "keys": [
             [
              "box"
             ],
             [
              "shade",
              "shaded",
              "thermometers",
              "thermometer",
              "sun"
             ],
             [
              "white",
              "slatted",
              "slats",
              "legs",
              "wooden"
             ]
            ],
            "q": "What is a Stevenson screen?",
            "a": "A <b>white wooden box</b> on legs with <b>slatted sides</b> that holds <b>thermometers in the shade</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "high"
             ],
             [
              "dry",
              "settled",
              "sunny",
              "calm",
              "clear",
              "fine",
              "frosty",
              "good",
              "nice",
              "warm"
             ]
            ],
            "q": "What weather does an anticyclone bring?",
            "a": "<b>High pressure</b>: <b>dry, settled</b> weather (warm in summer, cold and frosty in winter).",
            "alts": [
             {
              "keys": [
               [
                "dry",
                "settled",
                "sunny",
                "calm",
                "clear",
                "fine",
                "frosty",
                "good",
                "nice",
                "warm"
               ]
              ],
              "need": 1
             }
            ]
           },
           {
            "need": 2,
            "keys": [
             [
              "low"
             ],
             [
              "wet",
              "rain",
              "rainy",
              "windy",
              "wind",
              "cloudy",
              "unsettled",
              "stormy",
              "bad"
             ]
            ],
            "q": "What weather does a depression bring?",
            "a": "<b>Low pressure</b>: <b>cloudy, wet and windy</b> weather.",
            "alts": [
             {
              "keys": [
               [
                "wet",
                "rain",
                "rainy",
                "windy",
                "cloudy",
                "unsettled",
                "stormy"
               ]
              ],
              "need": 1
             }
            ]
           },
           {
            "need": 3,
            "keys": [
             [
              "pressure"
             ],
             [
              "equal",
              "same",
              "join",
              "joining",
              "joins",
              "connect"
             ],
             [
              "strong",
              "windy",
              "wind",
              "stormy"
             ]
            ],
            "q": "What are isobars, and what do close isobars mean?",
            "a": "Lines on a weather map joining places of <b>equal pressure</b>. Close isobars mean <b>strong wind</b>."
           },
           {
            "need": 2,
            "keys": [
             [
              "satellite",
              "satellites"
             ],
             [
              "weather stations",
              "stations",
              "station"
             ],
             [
              "balloons",
              "balloon"
             ],
             [
              "radar"
             ],
             [
              "computer",
              "computers",
              "models"
             ]
            ],
            "q": "Name two ways Met Éireann gathers information to forecast the weather.",
            "a": "Any two: <b>weather stations</b>, <b>satellites</b>, <b>weather balloons</b>, <b>radar</b>, <b>computer models</b>."
           },
           {
            "need": 1,
            "keys": [
             [
              "cumulonimbus",
              "cumulo nimbus"
             ]
            ],
            "q": "What kind of cloud brings thunder, lightning and heavy rain?",
            "a": "<b>Cumulonimbus</b>: tall, dark storm clouds."
           }
          ]
         }
        ],
        "checks": [
         {
          "id": "wxQ",
          "label": "Measuring and forecasting weather: quick check",
          "quiz": "weather",
          "topic": "weather"
         }
        ]
       }
      ]
     }
    },
    topics: [
      { id: 'exam', info: true, label: 'The November exam', icon: 'target', desc: 'What’s on it, and a run-through of every chapter', course: ['nov'], notes: ['examGeo'] },
      { id: 'earth', label: 'Dynamic Earth', icon: 'globe', desc: 'Ch 1: the Earth’s layers, plates and plate boundaries',
        notes: ['earth'], fc: ['earth'], quiz: ['earth'], match: ['earth'], prac: ['earth'] },
      { id: 'volcanoes', label: 'Volcanic activity', icon: 'volcano', desc: 'Ch 2: how volcanoes form, their parts and effects',
        notes: ['volcanoes'], fc: ['volcanoes'], quiz: ['volcanoes'], match: ['volcanoes'], prac: ['volcanoes'] },
      { id: 'earthquakes', label: 'Earthquakes', icon: 'activity', desc: 'Ch 3: focus, epicentre, measuring and case studies',
        notes: ['earthquakes'], fc: ['earthquakes'], quiz: ['earthquakes'], match: ['earthquakes'], prac: ['earthquakes'] },
      { id: 'fold', label: 'Fold mountains', icon: 'mountain', desc: 'Ch 4: how they form, folding periods, people and mountains',
        notes: ['fold'], fc: ['fold'], quiz: ['fold'], match: ['fold'], prac: ['fold'] },
      { id: 'glaciation', label: 'Glaciation', icon: 'snow', desc: 'Ch 12: plucking, abrasion, erosion and deposition landforms',
        notes: ['glacProcesses', 'cirque', 'esker'], fc: ['glaciation'], quiz: ['glaciation'], match: ['glacErosion', 'glacDeposition'], prac: ['cirque', 'glaciation'] },
      { id: 'weather', label: 'Weather', icon: 'thermometer', desc: 'Ch 13: instruments, measuring and forecasting',
        notes: ['weather'], fc: ['weather'], quiz: ['weather'], match: ['weather'], prac: ['weather'] },
      { id: 'maps', label: 'OS map skills', icon: 'map', desc: 'Four-figure grid references', notes: ['maps'], quiz: ['maps'] }
    ],

    notes: {
      examGeo: { label: 'What’s on the exam', sections: [
        { h: 'Six chapters', list: ['Chapter 1: Dynamic Earth', 'Chapter 2: Volcanic Activity', 'Chapter 3: Earthquakes', 'Chapter 4: Fold Mountains', 'Chapter 12: Glaciation', 'Chapter 13: Measuring and Forecasting Weather'] },
        { h: 'Glaciation: what your teacher said', list: ['Know the processes of glacial erosion: <b>plucking</b> and <b>abrasion</b>.', 'Know the landforms of glacial erosion and deposition, and be able to <b>recognise them in a diagram</b>.',
          'You will be asked to write out <b>one</b> feature of glacial erosion <b>or</b> deposition: learn the <b>cirque</b> or the <b>esker</b>.'],
          tip: 'For the feature: name it, give an Irish example, draw a labelled diagram, and explain how it formed in 4–5 points.' }
      ] },
      earth: { label: 'Dynamic Earth', sections: [
        { h: 'Structure of the Earth', kv: [['Crust', 'The thin, solid outer layer. <b>Continental</b> crust is thicker and lighter; <b>oceanic</b> crust is thinner and denser.'],
          ['Mantle', 'The thickest layer, made of semi-molten rock called <b>magma</b>.'], ['Outer core', 'Liquid iron and nickel.'],
          ['Inner core', 'Solid iron and nickel; the hottest part (about 5,500°C).']] },
        { h: 'Plates and plate tectonics', list: ['The crust is broken into huge pieces called <b>plates</b> (e.g. Eurasian, North American, Pacific, African).',
          '<b>Convection currents</b> in the mantle move the plates a few centimetres a year.',
          'About 200 million years ago all the land was one supercontinent, <b>Pangaea</b>. Alfred Wegener called the movement <b>continental drift</b>.'] },
        { h: 'Plate boundaries', kv: [['Constructive (separating)', 'Plates move apart; magma rises to form new crust, e.g. the <b>Mid-Atlantic Ridge</b> and Iceland.'],
          ['Destructive (colliding)', 'Plates collide; the denser oceanic plate sinks (<b>subduction</b>) and melts, causing volcanoes, earthquakes and fold mountains, e.g. the Andes.'],
          ['Transform (conservative/sliding)', 'Plates slide past each other; crust is neither made nor destroyed, but earthquakes can occur, e.g. the <b>San Andreas Fault</b>, California. Some class notes use “passive”; <b>transform</b> or <b>conservative</b> is clearer terminology here.']],
          html: boundaryFigure() }
      ] },
      volcanoes: { label: 'Volcanic activity', sections: [
        { h: 'Key words', kv: [['Magma', 'Molten rock under the surface.'], ['Lava', 'Magma that has reached the surface.'], ['Magma chamber', 'Store of magma below the volcano.'],
          ['Vent', 'The pipe magma travels up.'], ['Crater', 'The opening at the top.'], ['Cone', 'The mountain built from layers of lava and ash.']] },
        { h: 'Types', kv: [['Active', 'Has erupted recently and may erupt again, e.g. Mount Etna (Italy).'], ['Dormant', 'Has not erupted for a long time but could, e.g. Mount Kilimanjaro (Tanzania).'],
          ['Extinct', 'Will not erupt again, e.g. Slemish (Co. Antrim).']] },
        { h: 'How a volcano forms at a destructive boundary', p: ['This is the destructive-boundary diagram assigned in class: an oceanic plate is forced beneath a continental plate. Rock melts above the sinking plate; magma rises and can erupt to build a volcano.'],
          ol: ['The denser oceanic plate moves towards and sinks beneath the continental plate (subduction).', 'Rock melts above the sinking plate and magma rises through cracks in the crust.',
            'Magma erupts through the vent as lava, ash and gases.', 'Repeated eruptions leave layers of lava and ash that build a volcanic cone.'],
          html: subductionFigure() },
        { h: 'Parts of a volcano', html: volcanoPartsFigure() },
        { h: 'Other volcanic landforms', list: ['<b>Lava plateau</b>: runny basalt lava spreads over a wide area, e.g. the <b>Antrim Plateau</b> and the Giant’s Causeway.',
          '<b>Geysers</b> and <b>hot springs</b>: water heated by magma, e.g. in Iceland.'] },
        { h: 'Case study: Eyjafjallajökull (E15), Iceland, April 2010', p: ['The eruption caused a large ash cloud and disrupted air travel across Europe. Use specific social and economic effects in an answer.'],
          kv: [['Positive effects', 'Geothermal energy provides heat and hot water; volcanic soils can be fertile; tourism can bring visitors, jobs and income.'],
            ['Negative social effects', 'Local residents and farmers were evacuated; ash caused breathing difficulties and disrupted daily life.'],
            ['Negative economic effects', 'Airspace closures grounded flights, disrupted businesses and spoiled some air-freighted produce.']] }
      ] },
      earthquakes: { label: 'Earthquakes', sections: [
        { h: 'Key words', kv: [['Earthquake', 'A sudden shaking of the crust when plates slip.'], ['Focus', 'The point underground where the earthquake starts.'],
          ['Epicentre', 'The point on the surface directly above the focus, where it is strongest.'], ['Seismic waves', 'Shock waves that spread out from the focus.'],
          ['Aftershocks', 'Smaller tremors after the main earthquake.'], ['Tsunami', 'A huge sea wave caused by an earthquake under the sea.']] },
        { h: 'How an earthquake starts', p: ['At a transform boundary such as the San Andreas Fault, plates can stick along a fault while they keep moving. Stress builds until the rocks suddenly slip.'],
          html: earthquakeFigure() },
        { h: 'Measuring earthquakes', kv: [['Seismograph', 'The instrument that records earthquakes.'], ['Richter scale', 'Measures the <b>magnitude</b> (strength). Each step is 10 times stronger.'],
          ['Mercalli scale', 'Measures the damage caused (I to XII).']] },
        { h: 'Case studies', kv: [['Nepal, 2015', 'Magnitude 7.8 where the Indian and Eurasian plates collide. About 9,000 people died; avalanches on Everest.'],
          ['Japan, 2011', 'Magnitude 9.0 under the sea caused a tsunami and the Fukushima nuclear accident.'],
          ['Chile, 2010', 'Magnitude 8.8 at a destructive boundary; strict building codes reduced deaths.']] },
        { h: 'Reducing damage', list: ['Earthquake-proof buildings (deep foundations, steel frames, rubber shock absorbers).', 'Earthquake drills and emergency kits.', 'Monitoring and tsunami warning systems.'] }
      ] },
      fold: { label: 'Fold mountains', sections: [
        { h: 'How fold mountains form', ol: ['Two plates move towards each other (a destructive boundary). In the Form 1 diagram, the denser oceanic crust sinks beneath the continental crust.', 'The moving plates and mantle convection currents push layers of sedimentary rock together; the layers are squeezed and crumpled.',
          'The rocks buckle into upfolds called <b>anticlines</b> and downfolds called <b>synclines</b>.', 'Over millions of years they are pushed up to form fold mountains.'],
          tip: 'Draw and label a diagram: plates, arrows showing compression, anticline, syncline.',
          html: foldFigure() },
        { h: 'Folding periods', kv: [['Caledonian (about 400 million years ago)', 'Donegal, Mayo and Wicklow mountains.'],
          ['Armorican (about 250 million years ago)', 'Munster ridges, e.g. MacGillycuddy’s Reeks and the Galtees.'],
          ['Alpine (about 30 million years ago)', 'The Alps, Himalayas, Andes and Rockies.']] },
        { h: 'People and fold mountains', list: ['<b>Tourism</b>: skiing and hiking (e.g. the Alps).', '<b>Farming</b>: grazing sheep and cattle on lower slopes.',
          '<b>Hydroelectric power</b> from fast mountain rivers.', '<b>Forestry</b> and <b>mining</b>.'] }
      ] },
      glacProcesses: { label: 'Glaciation: processes', sections: [
        { h: 'Key words', kv: [['Glacier', 'A slow-moving river of ice.'], ['Ice age', 'A long cold period when ice sheets covered much of the land; the last one in Ireland ended about 10,000 years ago.'],
          ['Névé (firn)', 'Compressed snow on its way to becoming glacier ice.']] },
        { h: 'Processes of glacial erosion', kv: [['Plucking', 'Meltwater freezes onto rock at the base and sides of the glacier. As the glacier moves it pulls (plucks) loose pieces of rock away, leaving a jagged surface.'],
          ['Abrasion', 'Rocks frozen into the bottom of the glacier scrape and grind the land like sandpaper, leaving it smooth with scratches called <b>striations</b>.']] },
        { h: 'Landforms to recognise', kv: [['Erosion', 'Cirque (corrie), arête, pyramidal peak, U-shaped valley, hanging valley, ribbon lake, truncated spur.'],
          ['Deposition', 'Moraine (lateral, medial, terminal), drumlin, esker, erratic, boulder clay, outwash plain.']] }
      ] },
      cirque: { label: 'Cirque (erosion)', sections: [
        { h: 'Cirque (corrie): a feature of glacial erosion', p: ['A cirque is an armchair-shaped hollow with a steep back wall, found high on a mountain side. Example: <b>Coumshingaun</b>, Comeragh Mountains, Co. Waterford.'],
          ol: ['Snow gathered in a hollow on a north-facing slope, where it was shaded from the sun.', 'Over time the snow was compressed into <b>névé</b> and then glacier ice.',
            '<b>Plucking</b> tore rock from the back wall, making it steep and jagged.', '<b>Abrasion</b> by rocks in the base of the glacier deepened the floor of the hollow.',
            'The ice moved with a rotational (circular) movement, deepening the hollow further.', 'A rock lip formed at the front where erosion was less.',
            'When the ice melted, water filled the hollow to form a lake called a <b>tarn</b>, e.g. Coumshingaun Lough.'],
          html: cirqueFigure(),
          tip: 'Exam answer: name the feature, give an Irish example, draw a labelled diagram, and explain the formation in 4–5 points using plucking and abrasion.' }
      ] },
      esker: { label: 'Esker (deposition)', sections: [
        { h: 'Esker: a feature of glacial deposition', p: ['An esker is a long, narrow, winding ridge of <b>sorted</b> sand and gravel. Example: the <b>Esker Riada</b>, which runs across the midlands from Dublin to Galway; sections can be seen near <b>Tullamore, Co. Offaly</b>.'],
          ol: ['As the ice age ended, the glacier began to melt.', 'Meltwater streams flowed in tunnels under the glacier, carrying sand and gravel.',
            'The streams deposited this material on the beds of the tunnels.', 'The material was sorted: heavier gravel dropped first and finer sand was carried further.',
            'When the glacier retreated, the deposits were left behind as a long winding ridge.'],
          html: eskerFigure(),
          tip: 'Eskers are used for sand and gravel quarries and were used as routeways (the Esker Riada was an ancient road).' }
      ] },
      weather: { label: 'Weather', sections: [
        { h: 'Weather instruments', kv: [['Thermometer', 'Temperature (°C). A maximum–minimum thermometer records the highest and lowest temperatures.'],
          ['Barometer', 'Air pressure (hectopascals / millibars).'], ['Anemometer', 'Wind speed (km/h or knots).'], ['Wind vane', 'Wind direction.'],
          ['Rain gauge', 'Rainfall (mm).'], ['Hygrometer', 'Humidity (moisture in the air).'], ['Sunshine recorder', 'Hours of sunshine (Campbell–Stokes recorder).'],
          ['Stevenson screen', 'A white wooden box on legs with slatted sides that holds thermometers in the shade.']] },
        { h: 'Pressure and forecasting', kv: [['Anticyclone (high pressure)', 'Dry, settled weather: warm in summer, cold and frosty in winter.'],
          ['Depression (low pressure)', 'Cloudy, wet and windy weather.'], ['Isobars', 'Lines on a weather map joining places of equal pressure. Close isobars mean strong wind.'],
          ['Forecasting', 'Met Éireann uses weather stations, satellites, weather balloons, radar and computer models.']] },
        { h: 'Lines on a weather map', kv: [['Isobars', 'Join places with equal atmospheric pressure. Close spacing means stronger winds.'],
          ['Isotherms', 'Join places with equal temperature.'], ['Isohyets (also written “isoyets” in some notes)', 'Join places with equal precipitation over a period.'],
          ['Isohels', 'Join places with equal sunshine duration.']] },
        { h: 'Relief rain', p: ['Warm, moist air from the sea is forced up over a mountain. It cools, condenses and brings rain to the windward side; descending air warms and creates a drier rain shadow on the leeward side.'],
          html: reliefFigure() },
        { h: 'Clouds', kv: [['Cumulus', 'Fluffy, heaped clouds; fair weather.'], ['Stratus', 'Grey layer clouds; dull, drizzly weather.'],
          ['Cirrus', 'High, wispy clouds made of ice crystals.'], ['Cumulonimbus', 'Tall, dark storm clouds: thunder, lightning and heavy rain.']] }
      ] },
      maps: { label: 'OS map skills', sections: [
        { h: 'Four-figure grid reference', ol: ['Find the square the feature is in.', 'Read the <b>easting</b> first: the number of the line on the <b>left</b> side of the square (along the bottom).',
          'Then the <b>northing</b>: the number of the line along the <b>bottom</b> of the square (up the side).', 'Write the sub-zone letter, then the easting, then the northing, e.g. <b>T 05 12</b>.'],
          tip: 'Remember: “along the corridor, then up the stairs”.' }
      ] }
    },

    decks: {
      earth: { label: 'Dynamic Earth', cards: cards([['Crust', 'Thin solid outer layer'], ['Mantle', 'Thickest layer of semi-molten rock (magma)'],
        ['Outer core', 'Liquid iron and nickel'], ['Inner core', 'Solid iron and nickel, the hottest part'], ['Plate', 'A large piece of the Earth’s crust'],
        ['Convection currents', 'Currents in the mantle that move the plates'], ['Pangaea', 'The supercontinent that existed about 200 million years ago'],
        ['Continental drift', 'Wegener’s idea that continents move'], ['Constructive boundary', 'Plates separate; new crust forms (Mid-Atlantic Ridge)'],
        ['Transform (conservative) boundary', 'Plates slide past each other; crust is neither made nor destroyed (San Andreas Fault)'], ['Destructive boundary', 'Plates collide; crust is destroyed (subduction)'],
        ['Subduction', 'The denser plate sinks beneath the other and melts']]) },
      volcanoes: { label: 'Volcanoes', cards: cards([['Magma', 'Molten rock below the surface'], ['Lava', 'Magma that reaches the surface'], ['Vent', 'The pipe magma rises through'],
        ['Crater', 'The opening at the top of a volcano'], ['Magma chamber', 'Store of magma under a volcano'], ['Active volcano', 'Erupted recently, e.g. Etna'],
        ['Dormant volcano', 'Not erupted for a long time, e.g. Kilimanjaro'], ['Extinct volcano', 'Will not erupt again, e.g. Slemish'],
        ['Lava plateau', 'Flat area of basalt lava, e.g. Antrim Plateau'], ['Geyser', 'Hot water and steam shooting out of the ground']]) },
      earthquakes: { label: 'Earthquakes', cards: cards([['Focus', 'Point underground where an earthquake starts'], ['Epicentre', 'Point on the surface above the focus'],
        ['Seismic waves', 'Shock waves from the focus'], ['Seismograph', 'Instrument that records earthquakes'], ['Richter scale', 'Measures magnitude (strength)'],
        ['Mercalli scale', 'Measures the damage caused'], ['Aftershock', 'Smaller tremor after an earthquake'], ['Tsunami', 'Huge wave caused by an undersea earthquake'],
        ['Nepal 2015', 'Magnitude 7.8; about 9,000 deaths'], ['Japan 2011', 'Magnitude 9.0; tsunami and Fukushima']]) },
      fold: { label: 'Fold mountains', cards: cards([['Fold mountains', 'Mountains formed when plates collide and rock layers buckle'], ['Anticline', 'An upfold'], ['Syncline', 'A downfold'],
        ['Caledonian folding', 'About 400 million years ago: Donegal, Mayo, Wicklow'], ['Armorican folding', 'About 250 million years ago: Munster ridges, e.g. MacGillycuddy’s Reeks'],
        ['Alpine folding', 'About 30 million years ago: Alps, Himalayas, Andes, Rockies'], ['Compression', 'Squeezing of rock layers by colliding plates']]) },
      glaciation: { label: 'Glaciation', cards: cards([['Plucking', 'Meltwater freezes onto rock and the moving ice pulls pieces away'],
        ['Abrasion', 'Rocks in the ice scrape and smooth the land like sandpaper'], ['Striations', 'Scratches on rock caused by abrasion'],
        ['Cirque (corrie)', 'Armchair-shaped hollow with a steep back wall, e.g. Coumshingaun'], ['Tarn', 'Lake in a cirque'],
        ['Arête', 'Knife-edge ridge between two cirques'], ['Pyramidal peak', 'Pointed peak formed by three or more cirques, e.g. Carrauntoohil'],
        ['U-shaped valley', 'Steep-sided, flat-floored valley carved by a glacier, e.g. Glendalough'], ['Hanging valley', 'Small valley left high above a U-shaped valley'],
        ['Ribbon lake', 'Long narrow lake on the floor of a U-shaped valley'], ['Moraine', 'Material deposited by a glacier'], ['Drumlin', 'Egg-shaped hill of boulder clay, e.g. Clew Bay'],
        ['Esker', 'Long winding ridge of sorted sand and gravel, e.g. Esker Riada'], ['Erratic', 'A large boulder carried by ice and dropped far from where it came from'],
        ['Boulder clay', 'Unsorted mix of clay, sand and rocks dropped by ice'], ['Outwash plain', 'Flat area of sorted sand and gravel spread by meltwater']]) },
      weather: { label: 'Weather', cards: cards([['Thermometer', 'Measures temperature (°C)'], ['Barometer', 'Measures air pressure (hPa)'], ['Anemometer', 'Measures wind speed'],
        ['Wind vane', 'Shows wind direction'], ['Rain gauge', 'Measures rainfall (mm)'], ['Hygrometer', 'Measures humidity'], ['Stevenson screen', 'White slatted box that shades thermometers'],
        ['Anticyclone', 'High pressure: dry, settled weather'], ['Depression', 'Low pressure: wet, windy weather'], ['Isobars', 'Lines joining places of equal pressure'],
        ['Cumulonimbus', 'Tall storm cloud'], ['Cirrus', 'High wispy ice-crystal cloud']]) }
    },

    quizzes: {
      earth: { label: 'Dynamic Earth', questions: [
        { q: 'Which is the thickest layer of the Earth?', ans: ['The mantle'], opts: ['The crust', 'The inner core', 'The outer core'] },
        { q: 'What is the inner core made of?', ans: ['Solid iron and nickel'], opts: ['Liquid iron and nickel', 'Semi-molten rock', 'Granite'] },
        { q: 'What moves the Earth’s plates?', ans: ['Convection currents in the mantle'], opts: ['The moon’s gravity', 'Ocean tides', 'Wind'] },
        { q: 'What was Pangaea?', ans: ['A supercontinent'], opts: ['A volcano', 'A plate boundary', 'An ocean'] },
        { q: 'At which boundary do plates move apart?', ans: ['Constructive'], opts: ['Destructive', 'Passive', 'Subduction'] },
        { q: 'The San Andreas Fault is an example of which boundary?', ans: ['Transform (conservative)', 'Transform', 'Conservative', 'Passive'], opts: ['Constructive', 'Destructive', 'Transform (conservative)'] },
        { q: 'What is subduction?', ans: ['A denser plate sinking beneath another'], opts: ['Plates sliding past each other', 'New crust forming', 'Lava cooling'] },
        { q: 'The Mid-Atlantic Ridge is at which type of boundary?', ans: ['Constructive'], opts: ['Destructive', 'Passive', 'Fold'] }
      ] },
      volcanoes: { label: 'Volcanic activity', questions: [
        { q: 'What is magma called once it reaches the surface?', ans: ['Lava'], opts: ['Ash', 'Basalt', 'Pumice'] },
        { q: 'A volcano that has not erupted for a long time but could is…', ans: ['Dormant'], opts: ['Active', 'Extinct', 'Passive'] },
        { q: 'Which is an Irish example of a lava plateau?', ans: ['The Antrim Plateau'], opts: ['The Burren', 'Coumshingaun', 'The Galtees'] },
        { q: 'Where is magma stored under a volcano?', ans: ['The magma chamber'], opts: ['The crater', 'The vent', 'The cone'] },
        { q: 'Which is a positive effect of volcanoes?', ans: ['Fertile soil'], opts: ['Ash clouds', 'Loss of life', 'Destroyed crops'] },
        { q: 'Which volcano stopped flights across Europe in 2010?', ans: ['Eyjafjallajökull'], opts: ['Vesuvius', 'Etna', 'Mount St Helens'] }
      ] },
      earthquakes: { label: 'Earthquakes', questions: [
        { q: 'Where does an earthquake start underground?', ans: ['The focus'], opts: ['The epicentre', 'The fault line', 'The crater'] },
        { q: 'What is the point on the surface directly above the focus?', ans: ['The epicentre'], opts: ['The focus', 'The magma chamber', 'The aftershock'] },
        { q: 'Which instrument records earthquakes?', ans: ['A seismograph'], opts: ['A barometer', 'An anemometer', 'A hygrometer'] },
        { q: 'Which scale measures the strength (magnitude) of an earthquake?', ans: ['The Richter scale'], opts: ['The Mercalli scale', 'The Beaufort scale', 'The Celsius scale'] },
        { q: 'What can an earthquake under the sea cause?', ans: ['A tsunami'], opts: ['A drumlin', 'A geyser', 'An esker'] },
        { q: 'What magnitude was the 2015 Nepal earthquake?', ans: ['7.8'], opts: ['5.2', '9.5', '6.1'] },
        { q: 'Which is a way to reduce earthquake damage?', ans: ['Earthquake-proof buildings'], opts: ['Building on soft sand', 'Taller chimneys', 'Glass-fronted buildings'] }
      ] },
      fold: { label: 'Fold mountains', questions: [
        { q: 'An upfold in rock is called…', ans: ['An anticline'], opts: ['A syncline', 'A fault', 'A ridge'] },
        { q: 'A downfold in rock is called…', ans: ['A syncline'], opts: ['An anticline', 'A cirque', 'A plateau'] },
        { q: 'Which folding period formed the Munster ridges?', ans: ['Armorican'], opts: ['Caledonian', 'Alpine', 'Atlantic'] },
        { q: 'Which folding period formed the Alps and Himalayas?', ans: ['Alpine'], opts: ['Armorican', 'Caledonian', 'Andean'] },
        { q: 'Which folding period formed the Donegal and Wicklow mountains?', ans: ['Caledonian'], opts: ['Alpine', 'Armorican', 'Pacific'] },
        { q: 'At what kind of boundary do fold mountains form?', ans: ['Destructive (colliding plates)'], opts: ['Constructive', 'Passive', 'Anywhere in the middle of a plate'] },
        { q: 'Which is a way humans use fold mountains?', ans: ['Hydroelectric power'], opts: ['Rice growing', 'Building airports', 'Deep-sea fishing'] }
      ] },
      glaciation: { label: 'Glaciation', questions: [
        { q: 'Which process happens when meltwater freezes onto rock and the ice pulls it away?', ans: ['Plucking'], opts: ['Abrasion', 'Deposition', 'Weathering'] },
        { q: 'Which process scrapes and smooths rock like sandpaper?', ans: ['Abrasion'], opts: ['Plucking', 'Freeze-thaw', 'Subduction'] },
        { q: 'What is the lake in a cirque called?', ans: ['A tarn'], opts: ['A ribbon lake', 'An oxbow lake', 'A lagoon'] },
        { q: 'Which is an Irish example of a cirque?', ans: ['Coumshingaun'], opts: ['Esker Riada', 'Clew Bay', 'Glendalough'] },
        { q: 'A knife-edge ridge between two cirques is…', ans: ['An arête'], opts: ['A drumlin', 'An esker', 'A moraine'] },
        { q: 'Which is a feature of glacial deposition?', ans: ['A drumlin'], opts: ['A cirque', 'An arête', 'A pyramidal peak'] },
        { q: 'An esker is made of…', ans: ['Sorted sand and gravel'], opts: ['Unsorted boulder clay', 'Solid granite', 'Volcanic ash'] },
        { q: 'Where is the Esker Riada?', ans: ['Across the midlands from Dublin to Galway'], opts: ['In Clew Bay', 'In the Comeragh Mountains', 'On the Antrim coast'] },
        { q: 'What shape is a valley carved by a glacier?', ans: ['U-shaped'], opts: ['V-shaped', 'W-shaped', 'S-shaped'] },
        { q: 'Which side of a mountain do cirques usually form on in Ireland?', ans: ['North-facing'], opts: ['South-facing', 'West-facing', 'Any side equally'] }
      ] },
      weather: { label: 'Weather', questions: [
        { q: 'Which instrument measures air pressure?', ans: ['A barometer'], opts: ['An anemometer', 'A hygrometer', 'A rain gauge'] },
        { q: 'Which instrument measures wind speed?', ans: ['An anemometer'], opts: ['A wind vane', 'A barometer', 'A thermometer'] },
        { q: 'What does a hygrometer measure?', ans: ['Humidity'], opts: ['Rainfall', 'Wind direction', 'Sunshine'] },
        { q: 'What is a Stevenson screen for?', ans: ['Keeping thermometers in the shade'], opts: ['Catching rain', 'Measuring wind', 'Recording sunshine'] },
        { q: 'High pressure is also called…', ans: ['An anticyclone'], opts: ['A depression', 'A front', 'An isobar'] },
        { q: 'What weather does a depression bring?', ans: ['Wet and windy'], opts: ['Dry and settled', 'Frosty and clear', 'Calm and sunny'] },
        { q: 'Lines joining places of equal pressure are…', ans: ['Isobars'], opts: ['Isotherms', 'Contours', 'Eastings'] },
        { q: 'Which cloud brings thunderstorms?', ans: ['Cumulonimbus'], opts: ['Cirrus', 'Stratus', 'Cumulus'] }
      ] },
      maps: { label: 'Grid references', questions: [
        { q: 'In a grid reference, which number do you read first?', ans: ['The easting'], opts: ['The northing', 'The height', 'Either one'] },
        { q: 'Eastings are the lines that run…', ans: ['Up and down (read along the bottom)'], opts: ['Across (read up the side)', 'Diagonally', 'Along rivers'] },
        { q: 'What does a four-figure grid reference identify?', ans: ['A whole grid square'], opts: ['An exact point', 'A height', 'A direction'] },
        { q: 'Which comes first in an Irish grid reference?', ans: ['The sub-zone letter'], opts: ['The northing', 'The scale', 'The legend'] },
        { q: 'A memory trick for grid references is…', ans: ['Along the corridor, then up the stairs'], opts: ['Up the stairs, then along the corridor', 'North before east', 'Right then left'] }
      ] }
    },

    matches: {
      earth: { label: 'Layers & boundaries', colL: 'Term', colR: 'Meaning', pairs: pairs([['Crust', 'Thin outer layer'], ['Mantle', 'Semi-molten rock'], ['Inner core', 'Solid iron and nickel'],
        ['Constructive', 'Plates move apart'], ['Destructive', 'Plates collide'], ['Transform (conservative)', 'Plates slide past'], ['Pangaea', 'Ancient supercontinent']]) },
      volcanoes: { label: 'Volcanoes', colL: 'Term', colR: 'Meaning', pairs: pairs([['Magma', 'Molten rock underground'], ['Lava', 'Molten rock on the surface'], ['Vent', 'Pipe magma rises through'],
        ['Crater', 'Opening at the top'], ['Dormant', 'Could erupt again'], ['Extinct', 'Will not erupt again']]) },
      earthquakes: { label: 'Earthquakes', colL: 'Term', colR: 'Meaning', pairs: pairs([['Focus', 'Where it starts underground'], ['Epicentre', 'Surface point above the focus'],
        ['Seismograph', 'Records earthquakes'], ['Richter scale', 'Measures magnitude'], ['Mercalli scale', 'Measures damage'], ['Tsunami', 'Giant sea wave']]) },
      fold: { label: 'Folding periods', colL: 'Period', colR: 'Example', pairs: pairs([['Caledonian', 'Wicklow Mountains'], ['Armorican', 'MacGillycuddy’s Reeks'],
        ['Alpine', 'The Himalayas'], ['Anticline', 'Upfold'], ['Syncline', 'Downfold']]) },
      glacErosion: { label: 'Erosion features', colL: 'Feature', colR: 'Description', pairs: pairs([['Cirque', 'Armchair-shaped hollow'], ['Arête', 'Knife-edge ridge'],
        ['Pyramidal peak', 'Pointed mountain top'], ['U-shaped valley', 'Steep sides, flat floor'], ['Hanging valley', 'Small valley high above the main one'], ['Ribbon lake', 'Long narrow lake']]) },
      glacDeposition: { label: 'Deposition features', colL: 'Feature', colR: 'Description', pairs: pairs([['Drumlin', 'Egg-shaped hill of boulder clay'], ['Esker', 'Winding ridge of sand and gravel'],
        ['Erratic', 'Boulder carried far from home'], ['Moraine', 'Material dropped by a glacier'], ['Outwash plain', 'Sorted material spread by meltwater'], ['Boulder clay', 'Unsorted mix dropped by ice']]) },
      weather: { label: 'Instruments', colL: 'Instrument', colR: 'Measures', pairs: pairs([['Thermometer', 'Temperature'], ['Barometer', 'Air pressure'], ['Anemometer', 'Wind speed'],
        ['Wind vane', 'Wind direction'], ['Rain gauge', 'Rainfall'], ['Hygrometer', 'Humidity']]) }
    },

    practice: {
      earth: { label: 'Dynamic Earth', type: 'lines', intro: 'Fill in the blanks.', items: [
        { q: 'The outer layer of the Earth is the ___.', ans: ['crust'] }, { q: 'The thickest layer is the ___.', ans: ['mantle'] },
        { q: '___ currents in the mantle move the plates.', ans: ['Convection'] }, { q: 'The ancient supercontinent was called ___.', ans: ['Pangaea'] },
        { q: 'At a ___ boundary plates move apart.', ans: ['constructive'] }, { q: 'When one plate sinks under another it is called ___.', ans: ['subduction'] }] },
      volcanoes: { label: 'Volcanoes', type: 'lines', intro: 'Fill in the blanks.', items: [
        { q: 'Molten rock under the ground is called ___.', ans: ['magma'] }, { q: 'Magma that reaches the surface is called ___.', ans: ['lava'] },
        { q: 'A volcano that will never erupt again is ___.', ans: ['extinct'] }, { q: 'The Antrim ___ is an Irish lava plateau.', ans: ['Plateau'] },
        { q: 'Magma rises up through the ___.', ans: ['vent'] }] },
      earthquakes: { label: 'Earthquakes', type: 'lines', intro: 'Fill in the blanks.', items: [
        { q: 'An earthquake starts at the ___.', ans: ['focus'] }, { q: 'The point on the surface above it is the ___.', ans: ['epicentre', 'epicenter'] },
        { q: 'A ___ records earthquakes.', ans: ['seismograph'] }, { q: 'The ___ scale measures magnitude.', ans: ['Richter'] },
        { q: 'A huge wave caused by an undersea earthquake is a ___.', ans: ['tsunami'] }] },
      fold: { label: 'Fold mountains', type: 'lines', intro: 'Fill in the blanks.', items: [
        { q: 'An upfold is called an ___.', ans: ['anticline'] }, { q: 'A downfold is called a ___.', ans: ['syncline'] },
        { q: 'The Munster ridges were formed in the ___ folding period.', ans: ['Armorican'] }, { q: 'The Alps were formed in the ___ folding period.', ans: ['Alpine'] },
        { q: 'Fold mountains form at ___ plate boundaries.', ans: ['destructive', 'colliding'] }] },
      cirque: { label: 'Explain a cirque', type: 'lines', intro: 'Complete the explanation of how a cirque forms.', items: [
        { q: 'Snow gathered in a hollow on a ___-facing slope.', ans: ['north'] }, { q: 'The snow was compressed into ___ and then ice.', ans: ['névé', 'neve', 'firn'] },
        { q: '___ made the back wall steep and jagged.', ans: ['Plucking'] }, { q: '___ deepened the floor of the hollow.', ans: ['Abrasion'] },
        { q: 'The ice moved with a ___ movement.', ans: ['rotational', 'circular'] }, { q: 'When the ice melted, a lake called a ___ formed.', ans: ['tarn'] },
        { q: 'An Irish example is ___ in Co. Waterford.', ans: ['Coumshingaun'] }] },
      glaciation: { label: 'Glaciation terms', type: 'lines', intro: 'Fill in the blanks.', items: [
        { q: 'A long winding ridge of sorted sand and gravel is an ___.', ans: ['esker'] }, { q: 'An egg-shaped hill of boulder clay is a ___.', ans: ['drumlin'] },
        { q: 'A knife-edge ridge is an ___.', ans: ['arête', 'arete'] }, { q: 'Scratches left on rock by abrasion are called ___.', ans: ['striations'] },
        { q: 'A boulder carried far by ice is an ___.', ans: ['erratic'] }] },
      weather: { label: 'Weather', type: 'lines', intro: 'Fill in the blanks.', items: [
        { q: 'A ___ measures air pressure.', ans: ['barometer'] }, { q: 'An ___ measures wind speed.', ans: ['anemometer'] },
        { q: 'A rain gauge measures rainfall in ___.', ans: ['mm', 'millimetres', 'millimeters'] }, { q: 'High pressure is called an ___.', ans: ['anticyclone'] },
        { q: 'Lines of equal pressure are called ___.', ans: ['isobars'] }] }
    }
  };

  window.SN_DATA.geography = { id: 'geography', title: 'Geography', subtitle: 'Geography', marking: { spelling: 'lenient', note: 'Geography: accept any correctly explained point; a named example (place) earns marks where the scheme asks for one.' }, years: { '2': y2 } };
})();
