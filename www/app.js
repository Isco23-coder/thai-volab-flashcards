(function () {
  'use strict';
  var W = window.WORDS, CATS = window.CATEGORIES;
  var TONES = {
    M: { n: 'Mid', c: '#60a5fa', p: 'M4 14 L36 14', e: [36, 14], ex: 'ดี', exr: 'dii' },
    L: { n: 'Low', c: '#34d399', p: 'M4 17 Q20 18 36 23', e: [36, 23], ex: 'ไก่', exr: 'gài' },
    F: { n: 'Falling', c: '#f87171', p: 'M4 4 Q22 6 36 24', e: [36, 24], ex: 'ไม่', exr: 'mâi' },
    H: { n: 'High', c: '#fbbf24', p: 'M4 11 Q20 12 36 5', e: [36, 5], ex: 'ม้า', exr: 'máa' },
    R: { n: 'Rising', c: '#c084fc', p: 'M4 16 Q14 24 36 4', e: [36, 4], ex: 'หมา', exr: 'mǎa' }
  };
  var CAP = window.Capacitor;
  var NATIVE = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
  function plug(name) {
    if (!NATIVE) return null;
    // Plugin objects are created by @capacitor/core (www/capacitor.js); the native bridge only lists them.
    if (CAP.registerPlugin) { try { return CAP.registerPlugin(name); } catch (e) {} }
    if (CAP.Plugins && CAP.Plugins[name]) return CAP.Plugins[name];
    return new Proxy({}, { get: function (t, m) { return function (o) { return CAP.nativePromise(name, m, o || {}); }; } });
  }
  var DAY = 86400000, STEPS = [0, 1, 2, 4, 8, 16, 32, 64];
  var $ = function (id) { return document.getElementById(id); };

  // ---------- state ----------
  var KEY = 'thaiVocab.v1';
  var S = { box: {}, due: {}, streak: 0, last: '', topic: -1, auto: true, rate: 0.8, lastCheck: 0 };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function today() { return new Date().toISOString().slice(0, 10); }
  function touchStreak() {
    var t = today();
    if (S.last === t) return;
    var y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    S.streak = S.last === y ? S.streak + 1 : 1;
    S.last = t; save(); renderHeader();
  }
  function liveStreak() {
    var y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    return (S.last === today() || S.last === y) ? S.streak : 0;
  }

  // ---------- helpers ----------
  function svg(t, w) {
    var T = TONES[t];
    return '<svg viewBox="0 0 40 28" fill="none"><path d="' + T.p + '" stroke="' + T.c + '" stroke-width="3.2" stroke-linecap="round"/><circle cx="' + T.e[0] + '" cy="' + T.e[1] + '" r="3" fill="' + T.c + '"/></svg>';
  }
  function romHtml(w) {
    var s = w.rm.split('-');
    return s.map(function (x, i) { return '<span class="t-' + w.t[i] + '">' + x + '</span>'; }).join('<span class="sep">-</span>');
  }
  function thSize(w) { var n = w.th.length; return n <= 3 ? 84 : n <= 6 ? 62 : n <= 10 ? 44 : 32; }
  function toast(m) { var t = $('toast'); if (!/Tap here/.test(m)) t.onclick = null; t.textContent = m; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, 3200); }

  // ---------- speech ----------
  var voice = null, hasTTS = 'speechSynthesis' in window;
  function pickVoice() {
    if (!hasTTS) return;
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return /^th/i.test(v.lang.replace('_', '-')); })[0] || null;
  }
  if (hasTTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  var warned = false;
  var NTTS = plug('TextToSpeech');
  var seq = 0;
  function installHint(msg) {
    var t = $('toast'); t.onclick = function () { t.hidden = true; try { NTTS.openInstall(); } catch (e) {} };
    toast(msg + ' Tap here to install.');
  }
  function errText(e) { return (e && (e.message || e.errorMessage)) || String(e); }
  // Android's speech engine starts in the background, so early calls can fail with
  // "Not yet initialized": wait and retry instead of giving up.
  async function nativeSpeak(text, lang, rate) {
    var mine = ++seq;
    for (var attempt = 0; attempt < 12; attempt++) {
      try {
        await NTTS.speak({ text: text, lang: lang, rate: rate || S.rate, pitch: 1.0, volume: 1.0, category: 'ambient', queueStrategy: 0 });
        return;
      } catch (e) {
        if (mine !== seq) return;
        var m = errText(e);
        if (/initiali[sz]ed/i.test(m) && attempt < 11) { await new Promise(function (r) { setTimeout(r, 500); }); if (mine !== seq) return; continue; }
        if (!warned) {
          warned = true;
          if (/language/i.test(m)) installHint('No Thai voice on this phone.');
          else if (/initiali[sz]ed/i.test(m)) installHint('Text-to-speech engine did not start.');
          else installHint('Could not play sound (' + m + ').');
        }
        return;
      }
    }
  }
  function speak(text, lang, rate) {
    lang = lang || 'th-TH';
    if (NTTS) return nativeSpeak(text, lang, rate);
    return new Promise(function (res) {
      if (!hasTTS) { if (!warned) { toast('No speech engine found (' + (NATIVE ? 'app' : 'browser') + ' mode). Open Topics > Test sound.'); warned = true; } return res(); }
      var th = lang !== 'en-US';
      if (th && !voice) pickVoice();
      if (th && !voice && !warned) { toast('No Thai voice found on this device.'); warned = true; }
      try { speechSynthesis.cancel(); } catch (e) {}
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang; if (th && voice) u.voice = voice;
      u.rate = rate || S.rate;
      var done = false, fin = function () { if (!done) { done = true; res(); } };
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, 7000);
      speechSynthesis.speak(u);
    });
  }

  // ---------- queue ----------
  var queue = [], total = 0;
  function pool() {
    var out = [];
    for (var i = 0; i < W.length; i++) if (S.topic < 0 || W[i].c === S.topic) out.push(i);
    return out;
  }
  function buildQueue(all) {
    var now = Date.now(), due = [], fresh = [], p = pool();
    p.forEach(function (i) {
      if (all) { due.push(i); return; }
      if (S.box[i] === undefined) fresh.push(i);
      else if ((S.due[i] || 0) <= now) due.push(i);
    });
    due.sort(function (a, b) { return (S.due[a] || 0) - (S.due[b] || 0); });
    queue = due.concat(fresh); total = queue.length;
  }
  function answer(id, know) {
    var b = S.box[id] === undefined ? 0 : S.box[id];
    if (know) { b = Math.min(b + 1, STEPS.length - 1); S.due[id] = Date.now() + STEPS[b] * DAY; }
    else { b = 0; S.due[id] = Date.now(); }
    S.box[id] = b; save(); touchStreak();
    queue.shift();
    if (!know) queue.splice(Math.min(4, queue.length), 0, id);
  }

  // ---------- swipe view ----------
  function cardInner(w, withStamps) {
    var tones = w.t.split('').map(function (t) { return '<div class="tn t-' + t + '">' + svg(t) + TONES[t].n + '</div>'; }).join('');
    return (withStamps ? '<div class="stamp s-know">GOT IT</div><div class="stamp s-learn">AGAIN</div>' : '') +
      '<div class="big th" style="font-size:' + thSize(w) + 'px">' + w.th + '</div>' +
      '<div class="rom">' + romHtml(w) + '</div>' +
      '<div class="mean">' + w.en + '</div>' +
      '<div class="tones">' + tones + '</div>' +
      '<button class="spk" data-say="1" aria-label="Play sound">🔊</button>' +
      '<div class="cat">' + CATS[w.c] + '</div>';
  }
  function renderSwipe() {
    var st = $('stack');
    $('topicLabel').textContent = S.topic < 0 ? 'All topics' : CATS[S.topic];
    if (!queue.length) {
      var anyNew = pool().length;
      st.innerHTML = '<div class="empty"><b>All caught up 🎉</b>No cards are due in this topic right now.<br>' +
        '<button id="again">Review everything anyway</button></div>';
      $('again').onclick = function () { buildQueue(true); renderSwipe(); };
      $('count').textContent = anyNew + ' words in this topic';
      return;
    }
    var w = W[queue[0]];
    st.innerHTML = '<div class="c b2"></div><div class="c b1"></div><div class="c top" id="top">' + cardInner(w, true) + '</div>';
    var top = $('top'); top.style.borderColor = w.t.length === 1 ? TONES[w.t].c : '#a78bfa';
    wire(top);
    $('count').textContent = queue.length + ' to go in this session · v' + window.APP_VERSION;
    if (S.auto) speak(w.th, 'th-TH');
  }
  function fling(dir) {
    var top = $('top'); if (!top) return;
    var id = queue[0];
    top.classList.add('fly');
    top.style.transform = 'translateX(' + dir * 520 + 'px) rotate(' + dir * 24 + 'deg)'; top.style.opacity = 0;
    setTimeout(function () { answer(id, dir > 0); renderSwipe(); }, 200);
  }
  function wire(el) {
    var x0 = 0, dx = 0, drag = false, moved = false;
    var know = el.querySelector('.s-know'), learn = el.querySelector('.s-learn');
    el.addEventListener('pointerdown', function (e) {
      if (e.target.closest('[data-say]')) return;
      drag = true; moved = false; x0 = e.clientX; dx = 0; el.setPointerCapture(e.pointerId);
      el.classList.remove('back', 'fly');
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag) return;
      dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true;
      el.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 18 + 'deg)';
      var a = Math.min(Math.abs(dx) / 90, 1);
      know.style.opacity = dx > 0 ? a : 0; learn.style.opacity = dx < 0 ? a : 0;
    });
    function up() {
      if (!drag) return; drag = false;
      if (dx > 90) return fling(1);
      if (dx < -90) return fling(-1);
      el.classList.add('back'); el.style.transform = ''; know.style.opacity = learn.style.opacity = 0;
      if (!moved) speak(W[queue[0]].th, 'th-TH');
    }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  $('stack').addEventListener('click', function (e) {
    if (e.target.closest('[data-say]') && queue.length) speak(W[queue[0]].th, 'th-TH');
  });
  $('btnKnow').onclick = function () { fling(1); };
  $('btnLearn').onclick = function () { fling(-1); };

  // ---------- header ----------
  function renderHeader() {
    $('streak').textContent = '🔥 ' + liveStreak();
    $('autoBtn').classList.toggle('off', !S.auto);
  }
  $('autoBtn').onclick = function () { S.auto = !S.auto; save(); renderHeader(); toast(S.auto ? 'Auto-play on' : 'Auto-play off'); };

  // ---------- listen view ----------
  var L = { list: [], i: 0, playing: false, token: 0 };
  function listBuild() {
    L.list = pool();
    if ($('lShuffle').checked) L.list.sort(function () { return Math.random() - 0.5; });
    if (L.i >= L.list.length) L.i = 0;
  }
  function renderListen() {
    if (!L.list.length) listBuild();
    var w = W[L.list[L.i]];
    $('listenCard').innerHTML = '<div class="big th" style="font-size:' + thSize(w) + 'px">' + w.th + '</div><div class="rom">' + romHtml(w) +
      '</div><div class="mean">' + w.en + '</div><div class="tones">' +
      w.t.split('').map(function (t) { return '<div class="tn t-' + t + '">' + svg(t) + TONES[t].n + '</div>'; }).join('') + '</div>';
    $('lCount').textContent = (L.i + 1) + ' / ' + L.list.length + ' · ' + (S.topic < 0 ? 'All topics' : CATS[S.topic]);
    $('lPlay').textContent = L.playing ? '⏸' : '▶';
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function listenLoop() {
    var my = ++L.token; L.playing = true; renderListen();
    var rate = parseFloat($('lRate').value);
    while (L.playing && my === L.token) {
      var w = W[L.list[L.i]];
      await speak(w.th, 'th-TH', rate); if (my !== L.token) return;
      await sleep(700);
      await speak(w.th, 'th-TH', rate); if (my !== L.token) return;
      if ($('lMeaning').checked) { await sleep(400); await speak(w.en, 'en-US', 1); if (my !== L.token) return; }
      await sleep(900); if (my !== L.token) return;
      L.i = (L.i + 1) % L.list.length; renderListen();
    }
  }
  function listenStop() { L.playing = false; L.token++; try { seq++; if (NTTS) NTTS.stop(); else speechSynthesis.cancel(); } catch (e) {} }
  $('lPlay').onclick = function () { if (L.playing) { listenStop(); renderListen(); } else listenLoop(); };
  function step(d) {
    var was = L.playing; listenStop();
    L.i = (L.i + d + L.list.length) % L.list.length; renderListen();
    if (was) listenLoop(); else speak(W[L.list[L.i]].th, 'th-TH');
  }
  $('lNext').onclick = function () { step(1); }; $('lPrev').onclick = function () { step(-1); };
  $('lShuffle').onchange = function () { listenStop(); L.i = 0; listBuild(); renderListen(); };

  // ---------- topics view ----------
  function counts() {
    var c = CATS.map(function () { return { n: 0, k: 0 }; });
    W.forEach(function (w, i) { c[w.c].n++; if ((S.box[i] || 0) >= 2) c[w.c].k++; });
    return c;
  }
  function renderTopics() {
    var c = counts(), known = 0; c.forEach(function (x) { known += x.k; });
    var guide = '<div class="tg"><h4>THE 5 THAI TONES · tap to hear an example</h4><div class="row">' +
      Object.keys(TONES).map(function (t) {
        var T = TONES[t];
        return '<button data-tone="' + t + '" class="t-' + t + '">' + svg(t) + T.n + '<span class="ex th">' + T.ex + '</span><span style="color:var(--mute);font-weight:500">' + T.exr + '</span></button>';
      }).join('') + '</div></div>';
    var rows = '<div class="cr' + (S.topic < 0 ? ' sel' : '') + '"><div class="t">All topics <small>' + known + ' / ' + W.length + ' learned</small></div>' +
      '<div class="bar"><i style="width:' + (known / W.length * 100) + '%"></i></div><div class="b"><button class="p" data-study="-1">Study</button><button data-browse="-1">Browse</button></div></div>';
    CATS.forEach(function (name, i) {
      rows += '<div class="cr' + (S.topic === i ? ' sel' : '') + '"><div class="t">' + name + ' <small>' + c[i].k + ' / ' + c[i].n + '</small></div>' +
        '<div class="bar"><i style="width:' + (c[i].k / c[i].n * 100) + '%"></i></div><div class="b"><button class="p" data-study="' + i + '">Study</button><button data-browse="' + i + '">Browse</button></div></div>';
    });
    var about = '<div class="about"><h4>ABOUT THIS APP</h4><div class="v">Thai Vocab v' + (info ? info.versionName : window.APP_VERSION + (NATIVE ? '' : ' (web)')) + '</div><div class="b"><button id="chkUpd">Check for updates</button><button id="tstSnd">Test sound</button></div></div>';
    $('topicsBody').innerHTML = about + guide + '<div class="cats">' + rows + '</div>';
    $('chkUpd').onclick = function () { checkUpdate(true); };
    $('tstSnd').onclick = soundTest;
  }
  $('topicsBody').addEventListener('click', function (e) {
    var t = e.target.closest('[data-tone]'), s = e.target.closest('[data-study]'), b = e.target.closest('[data-browse]');
    if (t) speak(TONES[t.dataset.tone].ex, 'th-TH', 0.7);
    if (s) { S.topic = +s.dataset.study; save(); listenStop(); L.list = []; L.i = 0; buildQueue(false); show('swipe'); }
    if (b) openBrowse(+b.dataset.browse, '');
  });
  $('search').addEventListener('input', function () {
    var q = this.value.trim(); if (q) { openBrowse(-1, q); this.value = ''; }
  });

  // ---------- browse ----------
  var bCat = -1;
  function norm(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function renderBrowse() {
    var q = norm($('bSearch').value.trim()), html = '', n = 0;
    for (var i = 0; i < W.length && n < 400; i++) {
      var w = W[i];
      if (bCat >= 0 && w.c !== bCat) continue;
      if (q && (w.th + ' ' + norm(w.rm) + ' ' + w.en.toLowerCase()).indexOf(q) < 0) continue;
      n++;
      html += '<div class="w"><div class="l"><div class="a th">' + w.th + '</div><div class="r">' + romHtml(w) + '</div><div class="e">' + w.en + '</div></div><button class="s" data-i="' + i + '">🔊</button></div>';
    }
    $('bList').innerHTML = html || '<div class="empty">Nothing found</div>';
  }
  function openBrowse(cat, q) {
    bCat = cat; $('bTitle').textContent = cat < 0 ? (q ? 'Search' : 'All words') : CATS[cat];
    $('bSearch').value = q; renderBrowse(); $('browse').hidden = false;
  }
  $('bBack').onclick = function () { $('browse').hidden = true; };
  $('bSearch').addEventListener('input', renderBrowse);
  $('bList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-i]'); if (b) speak(W[+b.dataset.i].th, 'th-TH');
  });

  // ---------- sentences (pattern builder) ----------
  var PATS = window.PATTERNS || [], WMAP = {};
  W.forEach(function (w) { if (!WMAP[w.th]) WMAP[w.th] = w; });
  if (!S.sel) S.sel = {};
  function selOf(pi) { return S.sel[pi] || (S.sel[pi] = {}); }
  function slotOpts(p, name, sel) {
    var s = p.slots[name];
    if (!s.by) return s.opts;
    var parent = slotOpts(p, s.by, sel)[sel[s.by] || 0];
    return (parent && s.opts[parent[0]]) || [];
  }
  function slotLabel(p, name, sel) {
    var s = p.slots[name];
    if (!s.by) return s.label;
    var parent = slotOpts(p, s.by, sel)[sel[s.by] || 0];
    return (s.labels && parent && s.labels[parent[0]]) || 'CHOOSE';
  }
  function pick(p, name, sel) { var o = slotOpts(p, name, sel); return o[Math.min(sel[name] || 0, o.length - 1)]; }
  function sentTokens() {
    var p = PATS[S.pat || 0], sel = selOf(S.pat || 0), out = [];
    p.parts.forEach(function (part) {
      if (part === '@S') out.push({ th: S.gender === 'f' ? 'ฉัน' : 'ผม' });
      else if (part === '@P') {
        var prev = out.length ? out[out.length - 1].th : '';
        out.push({ th: S.gender === 'f' ? ((p.q || prev === 'นะ') ? 'คะ' : 'ค่ะ') : 'ครับ' });
      } else if (typeof part === 'string') part.split(' ').forEach(function (x) { out.push({ th: x }); });
      else pick(p, part.s, sel)[0].split(' ').forEach(function (x) { if (x) out.push({ th: x, slot: true }); });
    });
    return out;
  }
  function sentEnglish() {
    var p = PATS[S.pat || 0], sel = selOf(S.pat || 0);
    var e = p.en.replace(/\{(\w+)\}/g, function (m, k) { return pick(p, k, sel)[1]; });
    return e.charAt(0).toUpperCase() + e.slice(1);
  }
  function sentThai() { return sentTokens().map(function (t) { return t.th; }).join(''); }
  function cap(t) { return t.charAt(0) + t.slice(1).toLowerCase(); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  // Situations: groups of pattern indices, in picker order. Patterns not named in a group go in "More".
  var GROUPS = [], GROUP_OF = {}, ORDER = [];
  (window.PAT_GROUPS || []).forEach(function (g) {
    var idx = g.chips.map(function (c) { return PATS.findIndex(function (x) { return x.chip === c; }); }).filter(function (i) { return i >= 0 && !(i in GROUP_OF); });
    idx.forEach(function (i) { GROUP_OF[i] = GROUPS.length; });
    if (idx.length) GROUPS.push({ name: g.name, icon: g.icon, idx: idx });
  });
  var rest = PATS.map(function (x, i) { return i; }).filter(function (i) { return !(i in GROUP_OF); });
  if (rest.length) { rest.forEach(function (i) { GROUP_OF[i] = GROUPS.length; }); GROUPS.push({ name: 'More', icon: '✨', idx: rest }); }
  GROUPS.forEach(function (g) { ORDER = ORDER.concat(g.idx); });
  function patText(i) {
    var p = PATS[i], t = [p.chip, p.en, GROUPS[GROUP_OF[i]].name];
    Object.keys(p.slots).forEach(function (k) {
      var s = p.slots[k], lists = s.by ? Object.keys(s.opts).map(function (j) { return s.opts[j]; }) : [s.opts];
      lists.forEach(function (l) { l.forEach(function (o) { t.push(o[1], o[0]); }); });
    });
    return t.join(' ').toLowerCase();
  }
  function choosePat(i) {
    S.pat = i; save(); renderSent(); $('sbody').scrollTop = 0;
    if (S.auto) speak(sentThai(), 'th-TH');
  }
  function openPicker() {
    var pi = S.pat || 0;
    sheet('<div class="grab"></div><h3>Choose a pattern</h3>' +
      '<input id="pSearch" class="psearch" type="search" placeholder="Search: taxi, coffee, price…" autocomplete="off">' +
      '<div id="pList"></div>', function (el) {
        el.classList.add('picker');
        var list = $('pList');
        function draw() {
          var q = $('pSearch').value.trim().toLowerCase(), html = '';
          GROUPS.forEach(function (g) {
            var hits = g.idx.filter(function (i) { return !q || patText(i).indexOf(q) >= 0; });
            if (!hits.length) return;
            html += '<div class="pgrp">' + g.icon + ' ' + esc(g.name) + '</div><div class="pchips">' + hits.map(function (i) {
              return '<button data-pick="' + i + '"' + (i === pi ? ' class="on"' : '') + '>' + esc(PATS[i].chip) + '</button>';
            }).join('') + '</div>';
          });
          list.innerHTML = html || '<p class="pnone">No pattern matches that. Try a simpler word, like “eat” or “where”.</p>';
        }
        draw();
        $('pSearch').addEventListener('input', draw);
        list.addEventListener('click', function (e) {
          var b = e.target.closest('[data-pick]'); if (!b) return;
          closeSheet(); choosePat(+b.dataset.pick);
        });
        var on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'center' });
      });
  }
  function renderSent() {
    if (!PATS.length) return;
    if ((S.pat || 0) >= PATS.length) S.pat = 0;
    var pi = S.pat || 0, p = PATS[pi], sel = selOf(pi);
    var gi = GROUP_OF[pi], g = GROUPS[gi];
    $('pats').innerHTML = '<button class="pnav" data-step="-1" aria-label="Previous pattern">‹</button>' +
      '<button class="pick" id="pPick" aria-label="Choose a pattern"><span><b>' + esc(p.chip) + '</b><small>' + g.icon + ' ' + esc(g.name) + ' · ' + (g.idx.indexOf(pi) + 1) + ' of ' + g.idx.length + '</small></span><i>▾</i></button>' +
      '<button class="pnav" data-step="1" aria-label="Next pattern">›</button>';
    var words = sentTokens().map(function (t) {
      var w = WMAP[t.th];
      return '<span class="sw' + (t.slot ? ' slot' : '') + '" data-word="' + t.th + '"><span class="t th">' + t.th + '</span><span class="r">' + (w ? romHtml(w) : '') + '</span></span>';
    }).join('');
    var card = '<div class="sent">' + words + '<div class="sen">' + sentEnglish() + '</div>' +
      '<div class="srow"><div class="who"><button data-g="m"' + (S.gender !== 'f' ? ' class="on"' : '') + '>♂ ครับ</button><button data-g="f"' + (S.gender === 'f' ? ' class="on"' : '') + '>♀ ค่ะ</button></div>' +
      '<button class="splay" id="sPlay" aria-label="Play sentence">▶</button></div></div>';
    var slots = Object.keys(p.slots).map(function (name) {
      var opts = slotOpts(p, name, sel), cur = Math.min(sel[name] || 0, opts.length - 1);
      return '<div class="slbl">' + cap(slotLabel(p, name, sel)) + '</div><div class="sopts">' + opts.map(function (o, i) {
        var rom = o[0] ? o[0].split(' ').map(function (x) { var w = WMAP[x]; return w ? romHtml(w) : ''; }).join(' ') : '';
        return '<button data-slot="' + name + '" data-opt="' + i + '" class="' + (i === cur ? 'sel' : '') + (((o[0] || '').replace(/ /g, '').length > 9 || (o[0] || '').split(' ').map(function (x) { return WMAP[x] ? WMAP[x].rm : ''; }).join(' ').length > 9) ? ' wide' : '') + '"><span class="th">' + (o[0] ? o[0].replace(/ /g, '') : '—') + '</span><small>' + (rom || '&nbsp;') + '</small><em>' + o[1] + '</em></button>';
      }).join('') + '</div>';
    }).join('');
    $('sbody').innerHTML = card + slots;
  }
  function sentChanged() { save(); renderSent(); if (S.auto) speak(sentThai(), 'th-TH'); }
  $('view-sent').addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-step]'))) {
      var k = ORDER.indexOf(S.pat || 0) + +b.dataset.step;
      return choosePat(ORDER[(k + ORDER.length) % ORDER.length]);
    }
    if (e.target.closest('#pPick')) return openPicker();
    if ((b = e.target.closest('[data-slot]'))) {
      var p = PATS[S.pat || 0], sel = selOf(S.pat || 0), name = b.dataset.slot;
      sel[name] = +b.dataset.opt;
      Object.keys(p.slots).forEach(function (k) { if (p.slots[k].by === name) sel[k] = 0; });
      return sentChanged();
    }
    if ((b = e.target.closest('[data-g]'))) { S.gender = b.dataset.g; return sentChanged(); }
    if (e.target.closest('#sPlay')) return speak(sentThai(), 'th-TH');
    if ((b = e.target.closest('[data-word]'))) return speak(b.dataset.word, 'th-TH');
  });

  // ---------- tabs ----------
  var cur = 'swipe';
  function show(tab) {
    if (cur === 'listen' && tab !== 'listen') listenStop();
    cur = tab;
    ['swipe', 'sent', 'listen', 'topics'].forEach(function (t) { $('view-' + t).hidden = t !== tab; });
    document.querySelectorAll('.tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
    if (tab === 'swipe') { if (!queue.length) buildQueue(false); renderSwipe(); }
    if (tab === 'listen') { L.list = []; listBuild(); renderListen(); $('topicLabel').textContent = S.topic < 0 ? 'All topics' : CATS[S.topic]; }
    if (tab === 'sent') { renderSent(); $('topicLabel').textContent = 'Build a sentence'; }
    if (tab === 'topics') { renderTopics(); $('topicLabel').textContent = 'Topics'; }
  }
  document.querySelector('.tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) show(b.dataset.tab);
  });

  // ---------- updates & diagnostics ----------
  var UPD = plug('AppUpdate'), info = null, remote = null;
  var BASE = 'https://raw.githubusercontent.com/isco23-coder/thai-volab-flashcards/claude/affectionate-franklin-jn313o/releases/';
  function sheet(html, wire) {
    $('panel').className = 'panel'; $('panel').innerHTML = html; $('sheet').hidden = false;
    if (wire) wire($('panel'));
  }
  function closeSheet() { $('sheet').hidden = true; }
  $('sheet').addEventListener('click', function (e) {
    if (e.target === $('sheet') && $('panel').classList.contains('picker')) closeSheet();
  });
  async function loadInfo() {
    if (UPD) { try { info = await UPD.getInfo(); } catch (e) {} }
    return info;
  }
  async function checkUpdate(manual) {
    await loadInfo();
    if (!UPD || !info) { if (manual) toast('Updates work inside the Android app only'); return; }
    try {
      var r = await fetch(BASE + 'version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) throw new Error('status ' + r.status);
      remote = await r.json();
    } catch (e) { if (manual) toast('Could not reach the update server. Check your internet.'); return; }
    S.lastCheck = Date.now(); save();
    if (remote.versionCode > info.versionCode) {
      updChip();
      if (manual) offerUpdate(); else toast('Update available: v' + remote.versionName + '. Tap the green button at the top.');
    } else {
      updChip();
      if (manual) toast("You're up to date (v" + info.versionName + ")");
    }
  }
  function offerUpdate(msg) {
    sheet('<h3>Update to v' + remote.versionName + '</h3><p>' + (msg || (remote.notes || 'A new version is ready.') + '\nYou have v' + info.versionName + '. Your progress is kept.') + '</p>' +
      '<div class="btns"><button id="uLater">Later</button><button id="uGo" class="p">Update now</button></div>', function () {
      $('uLater').onclick = closeSheet; $('uGo').onclick = startUpdate;
    });
  }
  async function startUpdate() {
    await loadInfo();
    if (!info.canInstall) {
      sheet('<h3>One-time permission</h3><p>Android needs your OK before this app can install its own updates.\nTap "Open settings", switch on "Allow from this source", press Back, then tap Update now again.</p>' +
        '<div class="btns"><button id="uLater">Cancel</button><button id="uSet" class="p">Open settings</button></div>', function () {
        $('uLater').onclick = closeSheet;
        $('uSet').onclick = function () { UPD.openInstallSettings(); offerUpdate('After allowing it in settings, tap Update now.'); };
      });
      return;
    }
    sheet('<h3>Downloading v' + remote.versionName + '...</h3><div class="bar"><i id="uBar" style="width:0%"></i></div><p id="uTxt">Starting</p>');
    var h = null;
    try {
      // progress bar is optional: never let it block the download
      try {
        var hp = UPD.addListener && UPD.addListener('progress', function (e) { var b = $('uBar'); if (b) { b.style.width = e.percent + '%'; $('uTxt').textContent = e.percent + '%'; } });
        if (hp && hp.then) hp.then(function (x) { h = x; }, function () {});
      } catch (e) {}
      await UPD.downloadAndInstall({ url: BASE + 'thai-vocab.apk?t=' + Date.now() });
      sheet('<h3>Almost done</h3><p>Android is asking you to install the update. Tap "Install" in the Android window. The app will restart.</p><div class="btns"><button id="uLater">Close</button></div>', function () { $('uLater').onclick = closeSheet; });
    } catch (e) {
      var m = (e && e.message) || String(e);
      if (m === 'install_not_allowed') return startUpdate();
      sheet('<h3>Update failed</h3><p>' + m + '</p><div class="btns"><button id="uLater">Close</button><button id="uGo" class="p">Try again</button></div>', function () { $('uLater').onclick = closeSheet; $('uGo').onclick = startUpdate; });
    } finally { if (h && h.remove) h.remove(); }
  }
  function updChip() {
    var b = $('updBtn'), cur = info ? info.versionName : window.APP_VERSION;
    var newer = remote && info && remote.versionCode > info.versionCode;
    b.textContent = newer ? '⬆ Update' : 'v' + cur;
    b.classList.toggle('upd', !!newer);
  }
  $('updBtn').onclick = function () {
    if (remote && info && remote.versionCode > info.versionCode) offerUpdate(); else checkUpdate(true);
  };

  async function soundTest() {
    var out = [];
    out.push('Engine: ' + (NTTS ? 'Android native' : hasTTS ? 'browser' : 'none'));
    if (NTTS) {
      try {
        var l = await NTTS.getSupportedLanguages();
        var th = (l.languages || []).filter(function (x) { return /^th/i.test(x); });
        out.push('Thai voice: ' + (th.length ? 'installed (' + th.join(', ') + ')' : 'NOT installed'));
      } catch (e) { out.push('Voice list error: ' + ((e && e.message) || e)); }
      try {
        await NTTS.speak({ text: 'สวัสดี', lang: 'th-TH', rate: 0.8, pitch: 1.0, volume: 1.0, category: 'ambient', queueStrategy: 0 });
        out.push('Playback: finished (you should have heard "sawatdee")');
      } catch (e) { out.push('Playback error: ' + ((e && e.message) || e)); }
    } else if (hasTTS) {
      pickVoice(); out.push('Thai browser voice: ' + (voice ? voice.name : 'none'));
    }
    sheet('<h3>Sound test</h3><p>' + out.join('\n') + '\n\nIf Thai is not installed: Settings > Text-to-speech > Google Speech Services > Install voice data > Thai.</p>' +
      '<div class="btns"><button id="uLater">Close</button>' + (NTTS ? '<button id="uGo" class="p">Install Thai voice</button>' : '') + '</div>', function () {
      $('uLater').onclick = closeSheet; if ($('uGo')) $('uGo').onclick = function () { try { NTTS.openInstall(); } catch (e) {} };
    });
  }

  // ---------- go ----------
  renderHeader(); buildQueue(false); show('swipe');
  updChip();
  loadInfo().then(function () { updChip(); if (UPD) checkUpdate(false); });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && UPD && Date.now() - (S.lastCheck || 0) > 60 * 1000) checkUpdate(false);
  });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
