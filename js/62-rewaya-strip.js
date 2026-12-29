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
    { k: "nafi",     ar: "نافع",       rw: "ورش - قالون", en: "Nafi",          rwEn: "Warsh · Qalun", ids: ["rewaya-warsh", "rewaya-qalun"] },
    { k: "ibnkathir",ar: "ابن كثير",   rw: "البزي - قنبل", en: "Ibn Kathir",   rwEn: "Al-Bazzi · Qunbul", ids: ["rewaya-bazzi"] },
    { k: "abuamr",   ar: "أبو عمرو",   rw: "الدوري - السوسي", en: "Abu Amr",    rwEn: "Al-Duri · Al-Susi", ids: ["rewaya-duri-amr", "rewaya-susi"] },
    { k: "ibnamir",  ar: "ابن عامر",   rw: "ابن ذكوان - هشام", en: "Ibn Amir",  rwEn: "Ibn Dhakwan · Hisham", ids: ["rewaya-ibndhakwan", "rewaya-hisham"] },
    { k: "asim",     ar: "عاصم",       rw: "حفص - شعبة", en: "Asim",          rwEn: "Hafs · Shubah", ids: ["rewaya-hafs", "rewaya-shubah"] },
    { k: "hamza",    ar: "حمزة",       rw: "خلف - خلاد", en: "Hamza",         rwEn: "Khalaf · Khallad", ids: ["rewaya-khalaf", "rewaya-khallad"] },
    { k: "kisai",    ar: "الكسائي",    rw: "أبو الحارث - الدوري", en: "Al-Kisai", rwEn: "Abu al-Harith · Al-Duri", ids: ["rewaya-duri-kis", "rewaya-abuharith"] },
    { k: "abujafar", ar: "أبو جعفر",   rw: "ابن وردان - ابن جماز", en: "Abu Jafar", rwEn: "Ibn Wardan · Ibn Jammaz", ids: ["rewaya-ibnjammaz", "rewaya-ibnwardan"] },
    { k: "yaqub",    ar: "يعقوب",      rw: "رويس - روح", en: "Yaqub",         rwEn: "Ruways · Rawh", ids: ["rewaya-yaqub", "rewaya-ruh"] },
    { k: "khalaf10", ar: "خلف العاشر", rw: "إسحاق - إدريس", en: "Khalaf al-Ashir", rwEn: "Ishaq · Idris", ids: ["rewaya-khalaf10"] }
  ];

  /* اللغة: نفس قاعدة الموقع — العربي عربي، وأي لغة تانية إنجليزي (مفيش عربي في الوضع الإنجليزي) */
  function langIsArabic() {
    try { if (typeof isArabic !== "undefined" && isArabic !== null) return !!isArabic; } catch (e) {}
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l) return l.indexOf("ar") === 0;
    try { var s = localStorage.getItem("siteLang"); if (s) return s === "ar"; } catch (e) {}
    return true;
  }

  var outer = null;
  var recitersLoaded = false;

  function visible(el) {
    if (!el) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    return el.getBoundingClientRect().height > 0;
  }

  function rewayatPicked() {
    // لو شريط فلاتر «ترجمات معاني القرآن» ظاهر، إحنا مش في «قراءات» → الشريط يتخفي
    var qs = document.getElementById("quransciences-subfilter");
    if (qs && visible(qs)) return false;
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
      var ar = langIsArabic();
      var lbl = b.querySelector(".filter-label-text");
      if (lbl && lbl.textContent !== (ar ? g.ar : g.en)) lbl.textContent = ar ? g.ar : g.en;
      var rw = b.querySelector(".rw-line");
      if (rw && rw.textContent !== (ar ? g.rw : g.rwEn)) rw.textContent = ar ? g.rw : g.rwEn;
    });
  }

  function applyGroup(g, btn) {
    // نفس منطق فلاتر «ترجمات معاني القرآن» في إخفاء/إظهار الكروت،
    // لكن من غير ما نغيّر التبويب المختار (نفضل في «القرآن الكريم» ← «قراءات»).
    // قاعدة عامة: أي كارت مش من روايات المجموعة المختارة يتخفي (بدل قايمة أنواع محددة)
    document.querySelectorAll(".buttons-container .button").forEach(function (b) {
      if (b.hasAttribute("data-more-secret") || b.hasAttribute("data-hidden-sub") || b.classList.contains("rs-hidden")) return;
      var cat = b.getAttribute("data-category") || "";
      var rew = b.getAttribute("data-rewaya") || "";
      var show = (cat === "rewayat" || cat === "reciters") && g.ids.indexOf(rew) !== -1;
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
    b.setAttribute("data-en", g.en);
    b.setAttribute("data-count", String(countFor(g)));
    var sp = document.createElement("span");
    sp.className = "filter-label-text";
    sp.setAttribute("data-filter-default-label", g.ar);
    sp.textContent = langIsArabic() ? g.ar : g.en;
    b.appendChild(sp);
    var sp2 = document.createElement("span");
    sp2.className = "rw-line";
    sp2.setAttribute("data-ar", g.rw);
    sp2.setAttribute("data-en", g.rwEn);
    sp2.textContent = langIsArabic() ? g.rw : g.rwEn;
    b.appendChild(sp2);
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
