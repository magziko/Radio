/* المسبحة: صوت المنبه + التناوب بين الأذكار المفضّلة.
   ملف مستقل: بيبني اختيار «صوت المنبه» من أصوات الأذكار الموجودة + الخمسة
   بتوع الصلاة على النبي، وبيخلّي النجوم (المفضلة) تشتغل كتناوب بالترتيب.
   مفيش أي حاجة قديمة بتتغيّر: الافتراضي «صوت الذكر المختار» = السلوك القديم. */
(function () {
  'use strict';
  var PREFS_KEY = 'al_alarm_prefs';
  var FAV_KEY = 'spFavDhikr';
  var ROTATE_DELAY_MS = 700;

  function $(id) { return document.getElementById(id); }
  function dhikrSel() { return $('sp-athkar-sel'); }
  function soundSel() { return $('sp-alarm-sound-sel'); }
  function ar() { try { return typeof isArabic !== 'undefined' ? isArabic : true; } catch (e) { return true; } }
  function t(arTxt, enTxt) { return ar() ? arTxt : enTxt; }

  /* ---------- صوت المنبه ---------- */
  function readPrefs() {
    try { var r = localStorage.getItem(PREFS_KEY); return r ? JSON.parse(r) : {}; } catch (e) { return {}; }
  }
  function writePrefs(patch) {
    try {
      var p = readPrefs() || {};
      for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) p[k] = patch[k];
      localStorage.setItem(PREFS_KEY, JSON.stringify(p));
    } catch (e) {}
  }

  function buildDhikrSoundGroup() {
    var sel = soundSel(), dsel = dhikrSel();
    if (!sel || !dsel || !window.ALARM_SOUNDS) return;
    if (sel.querySelector('optgroup[data-spm="dhikr"]')) return;
    var map = window.ALARM_SOUNDS;
    var SKIP = { ts9: 1 };   // ts9 ملفه 0.09 ثانية (فاضي) — مفيش صوت فعلي
    var g = document.createElement('optgroup');
    g.setAttribute('data-spm', 'dhikr');
    g.label = t('─── أصوات أذكار المسبحة ───', '─── Tasbih dhikr sounds ───');
    Array.prototype.forEach.call(dsel.querySelectorAll('option'), function (o) {
      if (!Object.prototype.hasOwnProperty.call(map, o.value)) return;
      if (SKIP[o.value]) return;
      var opt = document.createElement('option');
      opt.value = o.value;
      opt.setAttribute('data-ar', o.getAttribute('data-ar') || o.textContent);
      opt.setAttribute('data-en', o.getAttribute('data-en') || o.textContent);
      opt.textContent = t(opt.getAttribute('data-ar'), opt.getAttribute('data-en'));
      g.appendChild(opt);
    });
    var first = sel.querySelector('optgroup');
    if (first && first.parentNode === sel) sel.insertBefore(g, first); else sel.appendChild(g);
  }

  function applySoundLang() {
    var sel = soundSel(); if (!sel) return;
    Array.prototype.forEach.call(sel.querySelectorAll('option'), function (o) {
      var v = ar() ? o.getAttribute('data-ar') : o.getAttribute('data-en');
      if (v) o.textContent = v;
    });
    Array.prototype.forEach.call(sel.querySelectorAll('optgroup'), function (g) {
      if (g.getAttribute('data-spm') === 'dhikr') g.label = t('─── أصوات أذكار المسبحة ───', '─── Tasbih dhikr sounds ───');
      else g.label = t('─── أصوات الصلاة على النبي ───', '─── Blessings-upon-the-Prophet sounds ───');
    });
    var lbl = $('sp-alarm-sound-label');
    if (lbl) { var lt = ar() ? lbl.getAttribute('data-ar') : lbl.getAttribute('data-en'); if (lt) lbl.textContent = lt; }
  }

  function restoreSound() {
    var sel = soundSel(); if (!sel) return;
    var v = readPrefs().sound;
    if (typeof v === 'string' && sel.querySelector('option[value="' + v.replace(/"/g, '') + '"]')) sel.value = v;
  }

  /* ---------- أكتر من صوت منبه + التناوب ---------- */
  function soundsList() {
    var p = readPrefs() || {};
    var a = p.sounds;
    return Array.isArray(a) ? a.map(String) : [];
  }
  function orderedSounds() {
    var sel = soundSel(); if (!sel) return soundsList();
    var set = {}, out = [];
    soundsList().forEach(function (v) { set[v] = 1; });
    Array.prototype.forEach.call(sel.querySelectorAll('option'), function (o) { if (set[o.value]) out.push(o.value); });
    return out;
  }
  function toggleSound(v) {
    v = String(v);
    var list = soundsList(), i = list.indexOf(v);
    if (i === -1) list.push(v); else list.splice(i, 1);
    writePrefs({ sounds: list });
    var sel = soundSel();
    if (sel) {
      if (list.length) {
        if (list.indexOf(sel.value) === -1) { sel.value = list[0]; sel.dispatchEvent(new Event('change')); }
      }
    }
    refreshSoundMarks();
  }
  function refreshSoundMarks() {
    var pan = document.getElementById('sp-alarm-sound-panel'); if (!pan) return;
    var list = soundsList();
    Array.prototype.forEach.call(pan.querySelectorAll('.sp-as-item'), function (it) {
      var on = list.indexOf(it.getAttribute('data-value')) !== -1;
      it.classList.toggle('sp-as-multi', on);
      var box = it.querySelector('.sp-as-chk');
      if (box) box.textContent = on ? '✓' : '';
    });
  }
  window._spNextAlarmSound = function () {
    var list = orderedSounds();
    if (list.length < 2) return;                    // صوت واحد = زي دلوقتي بالحرف
    var p = readPrefs() || {};
    var idx = parseInt(p.soundIdx, 10); if (!(idx >= 0)) idx = -1;
    var next = list[(idx + 1) % list.length];
    writePrefs({ soundIdx: list.indexOf(next), sound: next });
    var sel = soundSel();
    if (sel) { sel.value = next; sel.dispatchEvent(new Event('change')); }
  };

  /* ---------- قايمة صوت المنبه: منسدلة بعرض الكومبو نفسه ---------- */
  function buildSoundDd() {
    var sel = soundSel();
    if (!sel || document.getElementById('sp-alarm-sound-btn')) return;
    sel.style.display = 'none';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'sp-alarm-sound-btn';
    btn.className = 'sp-alarm-sound-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    var panel = document.createElement('div');
    panel.id = 'sp-alarm-sound-panel';
    panel.className = 'sp-alarm-sound-panel';
    panel.setAttribute('role', 'listbox');
    panel.style.display = 'none';
    sel.parentNode.insertBefore(btn, sel);
    document.body.appendChild(panel);

    function label() {
      var o = sel.options[sel.selectedIndex];
      return o ? o.textContent : '';
    }
    function syncBtn() { btn.textContent = label() + ' ▾'; }
    function addItem(o) {
      var it = document.createElement('button');
      it.type = 'button';
      it.className = 'sp-as-item' + (o.selected ? ' sp-as-on' : '');
      it.setAttribute('data-value', o.value);
      it.textContent = o.textContent;
      var chk = document.createElement('span');
      chk.className = 'sp-as-chk';
      chk.setAttribute('role', 'button');
      chk.setAttribute('tabindex', '0');
      chk.setAttribute('data-value', o.value);
      chk.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        toggleSound(o.value);
      });
      it.appendChild(chk);
      it.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        sel.value = o.value;
        sel.dispatchEvent(new Event('change'));
        syncBtn(); close();
      });
      panel.appendChild(it);
    }
    function rebuild() {
      panel.innerHTML = '';
      Array.prototype.forEach.call(sel.children, function (child) {
        if (child.tagName === 'OPTGROUP') {
          var h = document.createElement('div');
          h.className = 'sp-as-group';
          h.textContent = child.label;
          panel.appendChild(h);
          Array.prototype.forEach.call(child.children, function (o) { if (o.tagName === 'OPTION') addItem(o); });
        } else if (child.tagName === 'OPTION') {
          addItem(child);
        }
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      var vh = window.innerHeight || 800, vw = window.innerWidth || 400;
      var mobile = vw < 700;
      /* عرض أكبر: على الموبايل ~٩٠٪ من الشاشة، وعلى الكمبيوتر لوحة أوسع */
      var want = mobile ? Math.round(vw * 0.9) : Math.min(560, Math.round(vw * 0.5));
      var w = Math.min(vw - 16, Math.max(r.width, want));
      panel.style.width = Math.round(w) + 'px';
      var below = vh - r.bottom - 10;
      var above = r.top - 10;
      var openBelow = below >= 200 || below >= above;
      var space = openBelow ? below : above;
      var maxH = Math.min(Math.round(vh * (mobile ? 0.72 : 0.6)), Math.max(160, space));
      panel.style.maxHeight = Math.round(maxH) + 'px';
      var top = openBelow ? (r.bottom + 4) : Math.max(8, r.top - Math.min(maxH, above) - 4);
      var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), Math.max(8, vw - w - 8));
      panel.style.left = Math.round(left) + 'px';
      panel.style.top = Math.round(top) + 'px';
    }

    function open() {
      rebuild(); place(); refreshSoundMarks();
      panel.style.display = 'block';
      btn.setAttribute('aria-expanded', 'true');
      var on = panel.querySelector('.sp-as-on');
      if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    }
    function close() { panel.style.display = 'none'; btn.setAttribute('aria-expanded', 'false'); }
    function toggle() { if (panel.style.display === 'none') open(); else close(); }
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    document.addEventListener('click', function (e) {
      if (panel.style.display === 'none') return;
      if (panel.contains(e.target) || btn.contains(e.target)) return;
      close();
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (panel.style.display !== 'none') place(); });
    sel.addEventListener('change', syncBtn);
    syncBtn();
    window.spAlarmSoundDd = { open: open, close: close, place: place };
  }

  /* ---------- اختيار أكتر من ذكر (✓) + التناوب ---------- */
  var MULTI_KEY = 'spMultiDhikr';
  function readMulti() {
    try { var a = JSON.parse(localStorage.getItem(MULTI_KEY) || '[]'); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; }
  }
  function writeMulti(list) { try { localStorage.setItem(MULTI_KEY, JSON.stringify(list)); } catch (e) {} }
  function orderedMulti() {
    var s = dhikrSel(); if (!s) return readMulti();
    var set = {}, out = [];
    readMulti().forEach(function (v) { set[v] = 1; });
    Array.prototype.forEach.call(s.querySelectorAll('option'), function (o) { if (set[o.value]) out.push(o.value); });
    return out;
  }
  function toggleMulti(v) {
    v = String(v);
    var list = readMulti(), i = list.indexOf(v);
    if (i === -1) list.push(v); else list.splice(i, 1);
    writeMulti(orderedMulti.call ? list : list);
    writeMulti(list);
    paintMulti();
  }
  var _painting = false;
  function paintMulti() {
    var box = document.getElementById('sp-custom-dd-items'); if (!box) return;
    _painting = true;
    try {
    var list = readMulti();
    Array.prototype.forEach.call(box.querySelectorAll('.sp-custom-dd-item[data-value]'), function (it) {
      var chk = it.querySelector('.spm-chk'); if (!chk) return;
      var on = list.indexOf(it.getAttribute('data-value')) !== -1;
      chk.textContent = on ? '✓' : '';
      chk.classList.toggle('spm-on', on);
      chk.setAttribute('aria-pressed', on ? 'true' : 'false');
      chk.title = on ? 'مختار للتناوب — اضغط للإلغاء' : 'اختَر للمناوب';
    });
    } finally { _painting = false; }
  }
  function decorateMulti() {
    var box = document.getElementById('sp-custom-dd-items'); if (!box) return;
    Array.prototype.forEach.call(box.querySelectorAll('.sp-custom-dd-item[data-value]'), function (it) {
      if (it.querySelector('.spm-chk')) return;
      var chk = document.createElement('span');
      chk.className = 'spm-chk';
      chk.setAttribute('role', 'button');
      chk.setAttribute('tabindex', '0');
      chk.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggleMulti(it.getAttribute('data-value')); }, true);
      chk.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleMulti(it.getAttribute('data-value')); } });
      var star = it.querySelector('.sp-dd-star');
      if (star && star.parentNode === it) it.insertBefore(chk, star); else it.appendChild(chk);
    });
    paintMulti();
  }

  /* ---------- التناوب بين النجوم ---------- */
  function readFavs() {
    try { var a = JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; }
  }
  function orderedFavs() {
    var s = dhikrSel(); if (!s) return readFavs();
    var favs = readFavs(), set = {};
    favs.forEach(function (v) { set[v] = 1; });
    var out = [];
    Array.prototype.forEach.call(s.querySelectorAll('option'), function (o) { if (set[o.value]) out.push(o.value); });
    return out;
  }
  function autoNextOn() {
    try {
      if (localStorage.getItem('spAutoNextDhikr') === '0') return false;
      var s = dhikrSel(); if (!s || s.selectedIndex < 0) return false;
      var opt = s.options[s.selectedIndex];
      var grp = opt && opt.parentElement;
      if (!grp || grp.tagName !== 'OPTGROUP') return false;
      return /الصباح|morning|المساء|evening|بعد الصلاة|after.*prayer|post.?prayer|النوم|sleep|dream|الاستيقاظ|الإستيقاظ|waking|wake|المسجد|mosque/i.test(grp.getAttribute('label') || '');
    } catch (e) { return false; }
  }
  function rotate() {
    var s = dhikrSel(); if (!s) return;
    var list = orderedMulti();
    if (list.length < 2) return;                 // ذكر واحد = السلوك القديم بالحرف
    if (autoNextOn()) return;                    // التنقل التلقائي القديم شغّال في مجموعته
    var cur = s.value, i = list.indexOf(cur);
    if (i === -1) return;                        // الذكر الحالي مش من الاختيار — مانلمسش
    var next = list[(i + 1) % list.length];
    if (next === cur) return;
    setTimeout(function () {
      try {
        s.value = next;
        s.dispatchEvent(new Event('change'));
        if (typeof window.spSyncCustomDd === 'function') window.spSyncCustomDd();
      } catch (e) {}
    }, ROTATE_DELAY_MS);
  }


  /* ---------- سحب شريط تصنيفات المسبحة ---------- */
  function enableTabsDrag() {
    var bar = document.getElementById('sp-dd-tabs');
    if (!bar || bar._spmDrag) return;
    bar._spmDrag = true;
    try {
      bar.style.touchAction = 'pan-y';        // نسحب أفقيًا بإيدينا، ونسيب السكرول الرأسي للصفحة
      bar.style.webkitUserSelect = 'none';
      bar.style.userSelect = 'none';
      bar.style.cursor = 'grab';
    } catch (e) {}

    var dragging = false, startX = 0, startScroll = 0, moved = 0, pid = null, rtl = false;

    function maxScroll() { return Math.max(0, bar.scrollWidth - bar.clientWidth); }
    /* اتجاه السحب: بنكشفه من المتصفح نفسه بدل ما نفترض. RTL في كروم/فايرفوكس
       scrollLeft من 0 لـ−max، وفي متصفحات تانية من 0 لـ+max. */
    var _negRtl = null;
    function negGoingRtl() {
      if (_negRtl !== null) return _negRtl;
      var save = bar.scrollLeft;
      try {
        bar.scrollLeft = -1;
        _negRtl = bar.scrollLeft < 0;
      } catch (e) { _negRtl = true; }
      bar.scrollLeft = save;
      return _negRtl;
    }
    function dirFactor() {
      var isRtl = false;
      try { isRtl = getComputedStyle(bar).direction === 'rtl'; } catch (e) {}
      if (!isRtl) return -1;                    // LTR: سحب لليسار = تقدّم
      return negGoingRtl() ? 1 : -1;            // RTL: سحب لليمين = رجوع للبداية
    }
    function setScroll(v) {
      var m = maxScroll();
      var lo = rtl ? -m : 0, hi = rtl ? 0 : m;
      if (v < lo) v = lo;
      if (v > hi) v = hi;
      bar.scrollLeft = v;
    }
    function onMove(e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = 1;
      if (moved) {
        setScroll(startScroll + dirFactor() * dx);
        if (e.cancelable) e.preventDefault();
      }
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      bar.style.cursor = 'grab';
      window.removeEventListener('pointermove', onMove, true);
      window.removeEventListener('pointerup', onUp, true);
      window.removeEventListener('pointercancel', onUp, true);
      pid = null;
    }
    bar.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; moved = 0; startX = e.clientX; startScroll = bar.scrollLeft; pid = e.pointerId;
      try { rtl = getComputedStyle(bar).direction === 'rtl'; } catch (x) { rtl = false; }
      bar.style.cursor = 'grabbing';
      window.addEventListener('pointermove', onMove, { passive: false, capture: true });
      window.addEventListener('pointerup', onUp, true);
      window.addEventListener('pointercancel', onUp, true);
    }, true);
    bar.addEventListener('dragstart', function (e) { e.preventDefault(); });
    bar.addEventListener('click', function (e) {
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = 0; }
    }, true);
    bar.addEventListener('wheel', function (e) {
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      setScroll(bar.scrollLeft - dirFactor() * d);
      e.preventDefault();
    }, { passive: false });
  }

  function boot() {
    buildDhikrSoundGroup();
    applySoundLang();
    restoreSound();
    enableTabsDrag();
    buildSoundDd();
    decorateMulti();
    var dbox = document.getElementById('sp-custom-dd-items');
    if (dbox && typeof MutationObserver !== 'undefined' && !dbox._spmObs) {
      dbox._spmObs = true;
      try { new MutationObserver(function () { if (_painting) return; decorateMulti(); }).observe(dbox, { childList: true }); } catch (e) {}
    }
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && (t.closest('#sp-custom-dd-btn') || t.closest('#sp-athkar-sel'))) setTimeout(decorateMulti, 80);
    }, true);
    var sel = soundSel();
    if (sel && !sel._spmBound) {
      sel._spmBound = true;
      sel.addEventListener('change', function () { writePrefs({ sound: sel.value }); });
    }
    var orig = window.spOnDhikrCompleted;
    window.spOnDhikrCompleted = function () {
      try { if (typeof orig === 'function') orig.apply(this, arguments); } catch (e) {}
      try { rotate(); } catch (e) {}
    };
    ['langchange', 'langChanged'].forEach(function (ev) {
      document.addEventListener(ev, function () { buildDhikrSoundGroup(); applySoundLang(); });
      window.addEventListener(ev, function () { buildDhikrSoundGroup(); applySoundLang(); });
    });
    var n = 0, iv = setInterval(function () { buildDhikrSoundGroup(); applySoundLang(); enableTabsDrag(); buildSoundDd(); decorateMulti(); if (++n > 8) clearInterval(iv); }, 800);
  }

  window.spTasbihMulti = { rotate: rotate, favs: orderedFavs, multi: orderedMulti, toggleMulti: toggleMulti, tabsDrag: enableTabsDrag };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
