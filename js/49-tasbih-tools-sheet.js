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

  var head = document.getElementById('sp-collapse-head');
  if (head) {
    head.addEventListener('click', function () {
      var sec = document.getElementById('salah-pip-section');
      if (sec && sec.classList.contains('sp-collapsed')) window.spToggleToolsSheet(false);
    });
  }
})();
