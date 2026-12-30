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
    var g = document.createElement('optgroup');
    g.setAttribute('data-spm', 'dhikr');
    g.label = t('─── أصوات أذكار المسبحة ───', '─── Tasbih dhikr sounds ───');
    Array.prototype.forEach.call(dsel.querySelectorAll('option'), function (o) {
      if (!Object.prototype.hasOwnProperty.call(map, o.value)) return;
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
    var list = orderedFavs();
    if (list.length < 2) return;                 // نجمة واحدة = السلوك القديم بالحرف
    if (autoNextOn()) return;                    // التنقل التلقائي القديم شغّال في مجموعته
    var cur = s.value, i = list.indexOf(cur);
    if (i === -1) return;                        // الذكر الحالي مش من المفضلة — مانلمسش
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
    try { bar.style.touchAction = 'pan-x'; } catch (e) {}
    var down = false, startX = 0, startScroll = 0, moved = 0;
    bar.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = 0; startX = e.clientX; startScroll = bar.scrollLeft;
    }, true);
    bar.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) {
        moved = 1;
        var rtl = false;
        try { rtl = getComputedStyle(bar).direction === 'rtl'; } catch (e) {}
        bar.scrollLeft = startScroll + (rtl ? dx : -dx);
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      bar.addEventListener(ev, function () { down = false; }, true);
    });
    bar.addEventListener('click', function (e) {
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = 0; }
    }, true);
    bar.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { bar.scrollLeft -= e.deltaY; e.preventDefault(); }
    }, { passive: false });
  }

  function boot() {
    buildDhikrSoundGroup();
    applySoundLang();
    restoreSound();
    enableTabsDrag();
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
    var n = 0, iv = setInterval(function () { buildDhikrSoundGroup(); applySoundLang(); enableTabsDrag(); if (++n > 8) clearInterval(iv); }, 800);
  }

  window.spTasbihMulti = { rotate: rotate, favs: orderedFavs, tabsDrag: enableTabsDrag };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
