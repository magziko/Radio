/* إصلاح: بعض الفلاتر الفرعية (زي «مجوّد») كروتها بتترسم مع مجموعة «قراء» الكسولة،
   فلو المستخدم ضغط الشريحة قبل ما يفتح «قراء» كان الفلتر بيطلع فاضي.
   الحل: قبل تطبيق أي فلتر فرعي في «القرآن الكريم»، لو مفيش كروت للفئة دي في الصفحة،
   نحمّل مجموعة «قراء» الأول وبعدها نطبّق الفلتر. */
(function () {
  "use strict";
  if (window.__lazyFilterFix) return;
  window.__lazyFilterFix = true;

  function count(cat) {
    return document.querySelectorAll('button[data-category="' + cat + '"]').length;
  }

  function patch(name) {
    var orig = window[name];
    if (typeof orig !== "function" || orig.__lazyFix) return;
    var wrapped = function (sub, btn) {
      try {
        var self = this;
        var args = arguments;
        if (sub && !count(sub) && typeof window.__loadStations === "function"
            && !(window.__STATIONS_LAZY && window.__STATIONS_LAZY.reciters)) {
          window.__loadStations(["reciters"]).then(function () {
            orig.apply(self, args);
          });
          return;
        }
      } catch (e) {}
      return orig.apply(this, arguments);
    };
    wrapped.__lazyFix = true;
    window[name] = wrapped;
  }

  patch("filterQuranKarimSub");
  patch("filterQuranSciencesSub");
})();
