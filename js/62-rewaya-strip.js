/* فلاتر الروايات تحت «قراءات» في تبويب «القرآن الكريم»:
   الشريط الأساسي زي ما هو، ولما تكون شريحة «قراءات» مختارة يظهر تحته شريط تاني
   (صف واحد بالسحب الأفقي) فيه فلاتر القراء العشرة، كل فلتر بيجمع رواياته:
     نافع = ورش + قالون | ابن كثير = البزي وقنبل | أبو عمرو = الدوري + السوسي
     ابن عامر = ابن ذكوان | عاصم = حفص | حمزة = خلف | الكسائي = الدوري + أبو الحارث
     أبو جعفر = ابن جماز | يعقوب = يعقوب | خلف العاشر = (مفيش محطات → الفلتر مش بيظهر)
   أي تبويب أو شريحة تانية = الشريط مخفي تمامًا. أسماء الكروت نفسها ما بتتغيّرش. */
(function () {
  "use strict";
  if (window.__rewayaStripInit) return;
  window.__rewayaStripInit = true;

  var GROUPS = [
    { k: "nafi",     ar: "نافع",       ids: ["rewaya-warsh", "rewaya-qalun"] },
    { k: "ibnkathir",ar: "ابن كثير",   ids: ["rewaya-bazzi"] },
    { k: "abuamr",   ar: "أبو عمرو",   ids: ["rewaya-duri-amr", "rewaya-susi"] },
    { k: "ibnamir",  ar: "ابن عامر",   ids: ["rewaya-ibndhakwan", "rewaya-hisham"] },
    { k: "asim",     ar: "عاصم",       ids: ["rewaya-hafs", "rewaya-shubah"] },
    { k: "hamza",    ar: "حمزة",       ids: ["rewaya-khalaf", "rewaya-khallad"] },
    { k: "kisai",    ar: "الكسائي",    ids: ["rewaya-duri-kis", "rewaya-abuharith"] },
    { k: "abujafar", ar: "أبو جعفر",   ids: ["rewaya-ibnjammaz", "rewaya-ibnwardan"] },
    { k: "yaqub",    ar: "يعقوب",      ids: ["rewaya-yaqub", "rewaya-ruh"] },
    { k: "khalaf10", ar: "خلف العاشر", ids: ["rewaya-khalaf10"] }
  ];

  var outer = null;
  var recitersLoaded = false;

  function visible(el) {
    if (!el) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    return el.getBoundingClientRect().height > 0;
  }

  function rewayatPicked() {
    // التبويب الحالي لازم يكون «القرآن الكريم» — غير كده شريط الروايات ميظهرش
    // (زي تبويب «ترجمات معاني القرآن» اللي بيستخدم نفس حاوية الشرائح).
    if (window._lastActiveCategory && window._lastActiveCategory !== "QuranKarim") return false;
    var qk = [].slice.call(document.querySelectorAll(".qurankarim-sub-btn"))
      .filter(function (b) { return b.getAttribute("data-sub") === "rewayat"; })[0];
    return !!(qk && qk.classList.contains("active"));
  }

  function cards() {
    return [].slice.call(document.querySelectorAll(
      'button[data-category="rewayat"], button[data-category="reciters"][data-rewaya]'));
  }

  function countFor(g) {
    var n = 0;
    cards().forEach(function (b) {
      if (g.ids.indexOf(b.getAttribute("data-rewaya")) !== -1) n++;
    });
    return n;
  }

  function sync() {
    if (!outer) return;
    var strip = document.getElementById("qurankarim-subfilter");
    var show = visible(strip) && rewayatPicked();
    outer.style.display = show ? "block" : "none";
    if (!show) return;
    refresh();
    // كروت «حفص» (عاصم) بتترسم مع مجموعة «قراء» الكسولة — نحمّلها مرة واحدة
    // عشان فلتر «عاصم» يعرف عدده ويظهر، من غير ما نغيّر الكروت الظاهرة في «قراءات».
    if (!recitersLoaded && typeof window.__loadStations === "function") {
      recitersLoaded = true;
      try {
        window.__loadStations(["reciters"]).then(function () { refresh(); });
      } catch (e) {}
    }
  }

  function refresh() {
    if (!outer) return;
    [].slice.call(outer.querySelectorAll(".quransciences-sub-btn")).forEach(function (b) {
      var g = GROUPS.filter(function (x) { return "rewaya-g-" + x.k === b.getAttribute("data-sub"); })[0];
      if (!g) return;
      var n = countFor(g);
      b.style.display = n ? "" : "none";
      b.setAttribute("data-count", String(n));
    });
  }

  function applyGroup(g, btn) {
    // نفس منطق فلاتر «ترجمات معاني القرآن» في إخفاء/إظهار الكروت،
    // لكن من غير ما نغيّر التبويب المختار (نفضل في «القرآن الكريم» ← «قراءات»).
    ["Translation", "tafsir", "tajweed"].forEach(function (cat) {
      document.querySelectorAll('button[data-category="' + cat + '"]').forEach(function (b) {
        b.style.display = "none";
        var w = b.parentElement;
        if (w && w.classList.contains("pl-check-wrap")) w.style.display = "none";
      });
    });
    document.querySelectorAll('button[data-category="rewayat"], button[data-category="reciters"][data-rewaya]').forEach(function (b) {
      var show = g.ids.indexOf(b.getAttribute("data-rewaya")) !== -1;
      b.style.display = show ? "block" : "none";
      var w = b.parentElement;
      if (w && w.classList.contains("pl-check-wrap")) w.style.display = show ? "inline-block" : "none";
    });
    if (typeof updateButtonIndices === "function") { try { updateButtonIndices(); } catch (e) {} }

    [].slice.call(outer.querySelectorAll(".quransciences-sub-btn")).forEach(function (b) {
      b.classList.remove("active");
    });
    if (btn) btn.classList.add("active");

    var target = null;
    document.querySelectorAll('button[data-category="rewayat"]').forEach(function (b) {
      if (!target && b.style.display !== "none") target = b;
    });
    if (typeof smartScrollToStations === "function") { try { smartScrollToStations(target, 80); } catch (e) {} }
  }

  function makeChip(g) {
    var b = document.createElement("button");
    b.className = "quransciences-sub-btn";
    b.setAttribute("data-sub", "rewaya-g-" + g.k);
    b.setAttribute("data-ar", g.ar);
    b.setAttribute("data-en", g.ar);
    b.setAttribute("data-count", String(countFor(g)));
    var sp = document.createElement("span");
    sp.className = "filter-label-text";
    sp.setAttribute("data-filter-default-label", g.ar);
    sp.textContent = g.ar;
    b.appendChild(sp);
    b.addEventListener("click", function (ev) {
      if (ev) { ev.preventDefault(); ev.stopPropagation(); }
      applyGroup(g, b);
      refresh();
    });
    return b;
  }

  function build() {
    if (outer && document.getElementById("rewaya-subfilter")) return true;
    var wrap = document.getElementById("qurankarim-subfilter");
    if (!wrap) return false;
    if (!cards().length) return false;
    outer = document.createElement("div");
    outer.id = "rewaya-subfilter";
    outer.className = "subfilter-scroll-wrap";
    outer.style.display = "none";
    var strip = document.createElement("div");
    strip.className = "subfilter-scroll-strip";
    GROUPS.forEach(function (g) { strip.appendChild(makeChip(g)); });
    outer.appendChild(strip);
    wrap.parentNode.insertBefore(outer, wrap.nextSibling);
    sync();
    return true;
  }

  setInterval(function () { if (build()) sync(); }, 350);
  document.addEventListener("click", function () { setTimeout(sync, 0); setTimeout(sync, 150); }, true);
  window.addEventListener("resize", sync);
})();
