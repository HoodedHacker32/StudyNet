/* Non-stop algebra: a hidden Maths course, unlocked by the cheat code "^^" in the student's name (SN.secretUnlocked(p, 'algebra')).
   Each part opens with its lesson (the notes), then one skill at a time until 3 in a row are right, with a pause between skills.
   Mixed practice (all skills, weakest most often) is optional. Uses the same generators and mastery record (sn_maths_mastery) as the Skills tabs. */
(function () {
  if (!window.SN || !window.MX || !window.SubjectApp) return;
  if (!SN.secretUnlocked(null, 'algebra')) { // locked: a link to the course looks like a missing page
    if (/[#&]t=nonstop(&|$)/.test(location.hash)) location.replace('404.html');
    return;
  }
  var PATH = [
    { id: 'basics', label: 'Back to basics', skills: ['negatives', 'likeTerms', 'expand1', 'subst', 'linear', 'factorPair'] },
    { id: 'factorising', label: 'Expanding and factorising', skills: ['expand', 'hcf', 'factHcf', 'group', 'quad1', 'quad2', 'dots', 'fully'] },
    { id: 'quadratics', label: 'Quadratic equations and surds', skills: ['solveFact', 'formula', 'surd', 'formulaSurd', 'fromRoots'] },
    { id: 'simultaneous', label: 'Simultaneous equations', skills: ['simul', 'simulWord'] },
    { id: 'longdiv', label: 'Long division', skills: ['longDiv'] },
    { id: 'fractions', label: 'Equations with fractions', skills: ['fracEq'] },
    { id: 'algfrac', label: 'Algebraic fractions', skills: ['algSimp', 'algMulDiv', 'algAdd'] },
    { id: 'inequalities', label: 'Inequalities', skills: ['ineq', 'ineqDouble', 'ineqSet'] },
    { id: 'subject', label: 'Changing the subject', skills: ['subject'] },
    { id: 'word', label: 'Word problems', skills: ['wordProb'] }
  ];
  var NOTES = { basics: ['basics'], factorising: ['factorising', 'fully'], quadratics: ['quadratics', 'formula', 'fromRoots'], simultaneous: ['simultaneous'],
    longdiv: ['longDiv'], fractions: ['fracEq'], algfrac: ['algfrac'], inequalities: ['inequalities'], subject: ['subject'], word: ['wordProblems'] };
  function passed(id) { var m = MX.mastery(id), r = ((SN.readJSON('sn_maths_mastery', {})[id] || {}).r || ''); return m.stage >= 2 || /ccc$/.test(r); }
  var ORDER = [], STAGE_OF = {};
  PATH.forEach(function (p) { p.skills.forEach(function (s) { if (MX.skills[s]) { ORDER.push(s); STAGE_OF[s] = p; } }); });

  var STORE = 'sn_maths_mastery', PREFS = 'sn_my_algebra';
  var PRAISE = ['Correct!', 'Correct, nice work.', 'Correct. Keep going.', 'That’s right.', 'Spot on.'];

  // Add the course as the first topic on this page only.
  var Y = SN_DATA.maths.years['2'];
  Y.topics.unshift({ id: 'nonstop', label: 'Non-stop algebra', icon: 'target',
    desc: 'Everything in Higher-level algebra, in order, one question after another. Weak skills come back until they stick.',
    nonstop: ORDER.slice() });

  function prefs() { var p = SN.readJSON(PREFS, {}); return p && typeof p === 'object' ? p : {}; }
  function setPrefs(o) { var p = prefs(); for (var k in o) p[k] = o[k]; SN.writeJSON(PREFS, p); }
  function rec() { var o = SN.readJSON(STORE, {}); return o && typeof o === 'object' ? o : {}; }
  function save(id, res) {
    var all = rec(), o = all[id] || { r: '', n: 0 };
    o.r = (o.r + res).slice(-20); o.n++; o.at = Date.now(); all[id] = o; SN.writeJSON(STORE, all);
    setPrefs({ total: (prefs().total || 0) + 1 });
  }
  function weakness(id) { var m = MX.mastery(id); return m.stage < 0 ? 5 : m.review ? 3 : 4 - m.stage; } // 5 new … 1 mastered
  function frontier() {
    for (var i = 0; i < ORDER.length; i++) if (!passed(ORDER[i])) return i;
    return -1;
  }
  function weighted(ids) {
    var w = ids.map(function (id) { var x = weakness(id); return x * x; }), sum = w.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * sum;
    for (var i = 0; i < ids.length; i++) { r -= w[i]; if (r <= 0) return ids[i]; }
    return ids[ids.length - 1];
  }

  SubjectApp.addMode({
    id: 'nonstop', label: 'Non-stop', icon: 'target', key: 'nonstop', src: 'skills', at: 0,
    count: function (t) { return t.nonstop.length + ' skills'; },
    init: function (el, api) {
      var ic = api.ic, esc = api.esc, cur = null, q = null, hinted = false, nearMiss = false, answered = false;
      var seed = Date.now() % 1e9, retry = null, last = [], sess = { n: 0, c: 0, streak: 0, best: 0, t0: Date.now() };

      function pickNext() {
        var p = prefs();
        if (p.focus && MX.skills[p.focus]) return p.focus;
        if (retry) { var r = retry; retry = null; return r; }
        var f = frontier(), pick;
        if (p.mode === 'mixed' || f < 0) pick = weighted(ORDER);
        else pick = ORDER[f]; // the learning path: one skill at a time, nothing else mixed in
        // Don't ask the same review skill three times running (the frontier skill may repeat).
        if (last.length >= 2 && last[0] === pick && last[1] === pick && pick !== ORDER[f]) pick = weighted(ORDER.filter(function (s) { return s !== pick; }));
        return pick;
      }
      function readiness() {
        var c = ORDER.filter(passed).length;
        return { c: c, t: ORDER.length, pct: Math.round(100 * c / ORDER.length) };
      }
      function pathHtml() {
        var f = frontier();
        return '<details class="skill-work"' + (prefs().pathOpen ? ' open' : '') + ' id="ns-path"><summary>See the whole course</summary>' +
          PATH.map(function (p, i) {
            return '<p class="skill-d" style="margin-top:.6rem"><b>' + (i + 1) + '. ' + esc(p.label) + '</b> · <button type="button" class="link" data-notes="' + p.id + '">notes</button></p>' +
              '<div class="pills skill-pills" role="group" aria-label="' + esc(p.label) + '">' + p.skills.filter(function (s) { return MX.skills[s]; }).map(function (s) {
                var m = MX.mastery(s), here = f >= 0 && ORDER[f] === s;
                return '<button type="button" class="pill" data-focus="' + s + '" aria-pressed="' + (prefs().focus === s) + '" title="Practise only this skill">' +
                  (here ? ic('arrow-right') + ' ' : '') + esc(MX.skills[s].label) + ' ' + MX.ladder(m) + '<span class="sr-only">, ' + m.label + '</span></button>';
              }).join('') + '</div>';
          }).join('') +
          '<div class="pills" role="group" aria-label="How to choose questions" style="margin-top:.75rem">' +
          '<button type="button" class="pill" data-mode="path" aria-pressed="' + (!prefs().focus && prefs().mode !== 'mixed') + '">One skill at a time</button>' +
          '<button type="button" class="pill" data-mode="mixed" aria-pressed="' + (!prefs().focus && prefs().mode === 'mixed') + '">Mixed practice (for later)</button></div>' +
          '<p class="skill-legend" style="margin-top:.6rem">A skill is done after 3 right in a row (no hints). The arrow marks where you are. Tap a skill to practise only that one; tap it again to go back to the full course.</p></details>';
      }
      function run(id) { var r = ((SN.readJSON('sn_maths_mastery', {})[id] || {}).r || '').match(/c*$/)[0].length; return Math.min(r, 3); }
      function topHtml() {
        var r = readiness(), p = prefs(), f = frontier(), where;
        if (p.focus) where = 'Practising only: <b>' + esc(MX.skills[p.focus].label) + '</b>';
        else if (p.mode === 'mixed') where = '<b>Mixed practice</b> from every part';
        else if (f < 0) where = '<b>You’ve finished every part.</b> Try mixed practice to keep it fresh.';
        else { var st = STAGE_OF[ORDER[f]], i = PATH.indexOf(st), k = st.skills.indexOf(ORDER[f]);
          where = 'Part ' + (i + 1) + ' of ' + PATH.length + ': <b>' + esc(st.label) + '</b> · skill ' + (k + 1) + ' of ' + st.skills.length; }
        return '<p class="skill-d">' + where + '</p>' +
          '<div class="progress" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + r.pct + '" style="margin:.5rem 0 0"><i style="width:' + r.pct + '%"></i></div>';
      }
      function lesson(st, again) {
        var i = PATH.indexOf(st), notes = (NOTES[st.id] || []).map(api.notesHtml).join('');
        el.innerHTML = '<div class="skill"><div class="skill-top" id="ns-top">' + topHtml() + '</div>' +
          '<p class="skill-d">Part ' + (i + 1) + ' of ' + PATH.length + '</p><h2 class="skill-t">Lesson: ' + esc(st.label) + '</h2>' +
          '<p class="skill-goal">Read this through (press the step buttons on the worked examples), then practise. Questions keep coming until each skill is right 3 times in a row.</p>' +
          '<div class="notes">' + notes + '</div>' +
          '<div class="skill-btns" style="margin-top:1rem"><button type="button" class="btn primary" id="ns-go">' + (again ? 'Back to the questions' : 'I’ve read it, start practising') + ' ' + ic('arrow-right') + '</button></div></div>';
        api.mountWidgets(el); window.scrollTo(0, 0);
      }
      var lastF = null, paused = false;
      function pause(doneId, f) {
        var nx = ORDER[f], newPart = STAGE_OF[nx] !== STAGE_OF[doneId];
        el.innerHTML = '<div class="skill"><div class="skill-top" id="ns-top">' + topHtml() + '</div>' +
          '<h2 class="skill-t">' + ic('check') + ' ' + esc(MX.skills[doneId].label) + ': done</h2>' +
          '<p class="skill-goal">' + (newPart ? 'That’s the end of <b>' + esc(STAGE_OF[doneId].label) + '</b>. Good place for a short break. Next part: <b>' + esc(STAGE_OF[nx].label) + '</b>, starting with its lesson.'
            : 'Next skill: <b>' + esc(MX.skills[nx].label) + '</b>. Take a breath, then carry on when you’re ready.') + '</p>' +
          '<div class="skill-btns" style="margin-top:1rem"><button type="button" class="btn primary" id="ns-go">Carry on ' + ic('arrow-right') + '</button></div></div>';
        document.getElementById('ns-go').focus();
      }
      function render() {
        var p0 = prefs(), f0 = frontier();
        if (!p0.focus && p0.mode !== 'mixed' && f0 >= 0 && lastF != null && f0 !== lastF && !paused) { var done = ORDER[lastF]; lastF = f0; paused = true; pause(done, f0); return; }
        paused = false; if (!p0.focus && p0.mode !== 'mixed') lastF = f0;
        if (!p0.focus && p0.mode !== 'mixed' && !retry && f0 >= 0 && !(p0.seen || {})[STAGE_OF[ORDER[f0]].id]) {
          var st0 = STAGE_OF[ORDER[f0]], seen = p0.seen || {}; seen[st0.id] = 1; setPrefs({ seen: seen }); lesson(st0); return;
        }
        cur = pickNext(); last.unshift(cur); last.length = Math.min(last.length, 3);
        q = MX.skills[cur].gen(MX.rng(seed++)); hinted = false; nearMiss = false; answered = false;
        var m = MX.mastery(cur), st = STAGE_OF[cur], ex = m.stage < 0 ? MX.skills[cur].gen(MX.rng(seed + 7777)) : null;
        el.innerHTML = '<div class="skill"><div class="skill-top" id="ns-top">' + topHtml() + '</div>' + pathHtml() +
          '<div class="skill-head" style="margin-top:.5rem"><div><p class="skill-d">' + esc(st.label) + (m.review ? ' · review' : '') + ' &middot; <button type="button" class="link" id="ns-lesson">lesson</button></p><h3 class="skill-t">' + esc(MX.skills[cur].label) + '</h3></div>' +
          '<div class="mastery"><div class="mastery-top"><b>' + run(cur) + ' of 3</b>&nbsp;in a row</div><span class="mastery-sub">3 in a row finishes this skill</span></div></div>' +
          (ex ? '<div class="skill-example"><h3>New skill: watch one being done first</h3>' + api.stepsHtml(ex.steps, ex.q) + '<p class="skill-foot">Then try the question below. Stuck? Press <b>Show me how</b>.</p></div>' : '') +
          '<div class="skill-q">' + (ex ? '<span class="skill-try">Your turn: </span>' : '') + q.q + '</div>' +
          '<form class="skill-form" id="ns-form" novalidate>' + MX.inputHtml('ns-in', 'Your answer', '', { placeholder: q.placeholder || 'Type your answer', keys: q.keys }) +
          '<details class="skill-work"><summary>Show your working (optional)</summary><textarea id="ns-w" class="ex-ta" rows="3" aria-label="Your working" placeholder="One step per line"></textarea>' +
          '<p class="skill-foot">If your answer is wrong but your method is right, it counts half, like method marks.</p></details>' +
          '<div class="skill-btns"><button type="submit" class="btn primary">' + ic('check') + ' Submit</button>' +
          '<button type="button" class="btn" id="ns-hint">' + ic('bulb') + ' Hint</button>' +
          '<button type="button" class="btn" id="ns-how">Show me how</button>' +
          '<button type="button" class="btn" id="ns-skip">Skip</button></div></form>' +
          '<div id="ns-fb" class="skill-fb" role="status" aria-live="polite"></div></div>';
        var inp = document.getElementById('ns-in'); if (inp) inp.focus({ preventScroll: true });
      }
      function submit() {
        if (answered) { render(); return; }
        var inp = document.getElementById('ns-in'), fb = document.getElementById('ns-fb'), w = document.getElementById('ns-w');
        var r = MX.check(q.spec, inp.value);
        if (r.empty) { fb.innerHTML = '<p class="skill-msg">Type an answer first.</p>'; inp.focus(); return; }
        if (!r.ok && r.msg && !nearMiss) {
          nearMiss = true;
          fb.innerHTML = '<p class="skill-msg warn">' + ic('info') + ' <span>' + esc(r.msg) + ' Try again.</span></p>';
          inp.focus(); return;
        }
        answered = true; SN.markStudied();
        var meth = !r.ok ? MX.method(q, w ? w.value : '', inp.value) : null;
        var res = r.ok ? (hinted ? 'h' : 'c') : (meth && meth.band === 'hi' ? 'm' : 'w');
        var before = MX.mastery(cur).stage; save(cur, res); var after = MX.mastery(cur);
        sess.n++; if (r.ok) { sess.c++; sess.streak++; sess.best = Math.max(sess.best, sess.streak); } else { sess.streak = 0; retry = cur; }
        if (!r.ok || hinted) retry = cur;
        document.querySelectorAll('#ns-form input, #ns-form button, #ns-form textarea').forEach(function (x) { x.disabled = true; });
        document.getElementById('ns-top').innerHTML = topHtml();
        var up = after.stage > before && after.stage >= 0 ? ' You’ve reached <b>' + after.label + '</b>.' : '';
        var moved = r.ok && !hinted && run(cur) < 3 && !prefs().focus ? ' That’s ' + run(cur) + ' of 3 in a row.' : r.ok && !hinted ? ' That skill is done.' : '';
        if (r.ok) {
          fb.innerHTML = '<p class="skill-msg good">' + ic('check') + ' <span>' + (hinted ? 'Correct. You used help, so another one like it is next.' : PRAISE[Math.floor(Math.random() * PRAISE.length)]) + up + moved + '</span></p>' +
            '<button type="button" class="btn primary" id="ns-next">Next question ' + ic('arrow-right') + '</button>';
        } else {
          fb.innerHTML = '<p class="skill-msg bad">Not quite' + (r.msg ? ': ' + esc(r.msg) : '.') + ' You answered <b>' + esc(inp.value.trim()) + '</b>. The answer is ' + q.show + '.</p>' +
            (meth ? '<p class="skill-msg">' + ic('check') + ' <span>Method marks: ' + esc(meth.why) + '.' + (meth.band === 'hi' ? ' That counts half. Check the arithmetic in your last steps.' : '') + '</span></p>' : '') +
            '<div class="skill-learn"><h3>Let’s go through your question</h3>' + api.stepsHtml(q.steps, q.q) +
            '<p class="skill-foot">Compare each step with what you did. The first step that’s different is where it went wrong. Another one like it comes next.</p></div>' +
            '<button type="button" class="btn primary" id="ns-next">Got it, try another ' + ic('arrow-right') + '</button>';
        }
        var nb = (!r.ok && fb.querySelector('[data-step="next"]')) || document.getElementById('ns-next'); nb.focus();
      }
      el.onclick = function (e) {
        var t = e.target;
        if (t.closest('#ns-next') || t.closest('#ns-skip') || t.closest('#ns-go')) { render(); return; }
        if (t.closest('#ns-lesson')) { lesson(STAGE_OF[cur], true); return; }
        var md = t.closest('[data-mode]');
        if (md) { setPrefs({ mode: md.dataset.mode, focus: null }); retry = null; render(); return; }
        var fc = t.closest('[data-focus]');
        if (fc) { setPrefs({ focus: prefs().focus === fc.dataset.focus ? null : fc.dataset.focus, pathOpen: true }); retry = null; render(); return; }
        var nt = t.closest('[data-notes]');
        if (nt) { lesson(PATH.filter(function (p) { return p.id === nt.dataset.notes; })[0], true); return; }
        if (t.closest('#ns-how')) {
          hinted = true;
          document.getElementById('ns-fb').innerHTML = '<div class="skill-learn"><h3>How to do this one</h3>' + api.stepsHtml(q.steps) +
            '<p class="skill-foot">Go through the steps, then type the answer yourself. Another one like it comes next so you can do it on your own.</p></div>';
          var b = document.querySelector('#ns-fb [data-step="next"]'); if (b) b.focus();
          return;
        }
        if (t.closest('#ns-hint')) {
          hinted = true;
          document.getElementById('ns-fb').innerHTML = '<div class="skill-msg">' + ic('bulb') + ' <span>' + q.hint + ' <button type="button" class="link" id="ns-step1">Show the first step</button></span></div>';
          return;
        }
        if (t.closest('#ns-step1')) {
          var s1 = q.steps[0];
          t.closest('.skill-msg').insertAdjacentHTML('afterend', '<p class="skill-msg">' + (s1.h ? '<b>' + s1.h + '</b> ' : '') + (s1.t || s1) + '</p>');
          t.remove();
        }
      };
      el.addEventListener('toggle', function (e) { if (e.target.id === 'ns-path') setPrefs({ pathOpen: e.target.open }); }, true);
      el.onsubmit = function (e) { e.preventDefault(); submit(); };
      el.onkeydown = function (e) { if (e.key === 'Enter' && answered && e.target.tagName !== 'TEXTAREA' && !e.target.closest('button')) { e.preventDefault(); render(); } };
      render();
    }
  });
})();
