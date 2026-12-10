/* أدوات المسبحة (تصميم «المسبحة النقية») — ورقة الإعدادات + زر حجم الخط
   كل العناصر والأزرار الأصلية باقية في الصفحة بنفس الـids؛ الملف ده بيتحكم
   في إظهارهم على الموبايل بس. الديسكتوب مش متأثر. */
(function () {
  'use strict';

  function sheet() { return document.getElementById('sp-tools-sheet'); }
  function toolsBtn() { return document.getElementById('sp-tools-btn'); }

  window.spToggleToolsSheet = function (force) {
    var s = sheet();
    if (!s) return;
    var open = (typeof force === 'boolean') ? force : !s.classList.contains('sp-open');
    s.classList.toggle('sp-open', open);
    s.setAttribute('aria-hidden', open ? 'false' : 'true');
    var b = toolsBtn();
    if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('sp-tools-open', open);
    if (open && window.spApplyTasbihI18n) window.spApplyTasbihI18n();
  };

  window.spToggleFsRow = function () {
    var r = document.getElementById('sp-fs-row');
    var a = document.getElementById('sp-aa-btn');
    if (!r) return;
    var open = !r.classList.contains('sp-fs-open');
    r.classList.toggle('sp-fs-open', open);
    if (a) a.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  /* قفل الورقة: كليك برّه، Esc، أو قفل الكارت */
  document.addEventListener('click', function (e) {
    var s = sheet();
    if (!s || !s.classList.contains('sp-open')) return;
    if (s.contains(e.target)) return;
    if (e.target.closest && e.target.closest('#sp-tools-btn')) return;
    window.spToggleToolsSheet(false);
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.spToggleToolsSheet(false);
  });


  /* الورقة لازم تكون بره الكارت: الكارت عليه backdrop-filter فبيكسر position:fixed */
  var _sheetEl = document.getElementById('sp-tools-sheet');
  if (_sheetEl && _sheetEl.parentNode !== document.body) document.body.appendChild(_sheetEl);


  /* نصوص الواجهة الجديدة: تتبع لغة الموقع، والاحتياطي إنجليزي (مش عربي) زي ما محمد طلب */
  function spLang() {
    try { if (typeof welcomeDisplayLang !== 'undefined' && welcomeDisplayLang) return welcomeDisplayLang; } catch (e) {}
    try { var v = localStorage.getItem('welcomeDisplayLang'); if (v) return v; } catch (e) {}
    return 'ar';
  }
  function spT(ar, en) {
    var lang = spLang();
    if (lang === 'ar') return ar;
    if (lang === 'en') return en;
    try {
      var D = window.UI_I18N && window.UI_I18N[lang];
      if (D) {
        if (D[ar] !== undefined) return D[ar];
        if (D[en] !== undefined) return D[en];
      }
    } catch (e) {}
    return en;
  }
  function spApplyI18n() {
    var t = document.querySelector('.sp-tools-sheet-title');
    if (t) t.textContent = spT('أدوات المسبحة', 'Tasbih tools');
    var c = document.querySelector('.sp-tools-sheet-close');
    if (c) { c.setAttribute('aria-label', spT('إغلاق', 'Close')); c.title = spT('إغلاق', 'Close'); }
    var g = document.getElementById('sp-tools-btn');
    if (g) { g.setAttribute('aria-label', spT('أدوات المسبحة', 'Tasbih tools')); g.title = spT('أدوات المسبحة', 'Tasbih tools'); }
    var a = document.getElementById('sp-aa-btn');
    if (a) { a.setAttribute('aria-label', spT('حجم الخط', 'Text size')); a.title = spT('حجم الخط', 'Text size'); }
    var al = document.querySelector('.sp-alarm-label');
    if (al) { var v1 = spT('🔔 تذكير كل:', '🔔 Remind every:'); if (al.textContent !== v1) al.textContent = v1; }
    var pn = document.getElementById('sp-pip-note');
    if (pn) { var v2 = spT('افتح PiP ثم اضغط ⏭ للتسبيح من أي تاب', 'Open PiP then press ⏭ to count from any tab'); if (pn.textContent !== v2) pn.textContent = v2; }
    spFixStatus();
  }
  function spFixStatus() {
    var st = document.getElementById('sp-alarm-status');
    if (!st) return;
    var t = st.textContent || '';
    if (!t) return;
    var pfx = '⏰ Alarm on — next in: ';
    var want = spT('⏰ المنبه فعّال — الذكر القادم بعد:', pfx.slice(0, -1));
    if (want === pfx) return;
    if (t.indexOf(pfx) === 0) st.textContent = want + t.slice(pfx.length);
  }
  (function watchStatus() {
    var st = document.getElementById('sp-alarm-status');
    if (!st || typeof MutationObserver === 'undefined') return;
    try { new MutationObserver(spFixStatus).observe(st, { childList: true, characterData: true, subtree: true }); } catch (e) {}
  })();
  window.spApplyTasbihI18n = spApplyI18n;
  spApplyI18n();
  document.addEventListener('DOMContentLoaded', spApplyI18n);
  window.addEventListener('load', spApplyI18n);
  ['langchange', 'langChanged'].forEach(function (ev) { document.addEventListener(ev, spApplyI18n); window.addEventListener(ev, spApplyI18n); });
  var _li = 0;
  _li = setInterval(spApplyI18n, 400);
  setTimeout(function () { clearInterval(_li); }, 6000);

  var head = document.getElementById('sp-collapse-head');
  if (head) {
    head.addEventListener('click', function () {
      var sec = document.getElementById('salah-pip-section');
      if (sec && sec.classList.contains('sp-collapsed')) window.spToggleToolsSheet(false);
    });
  }
})();
