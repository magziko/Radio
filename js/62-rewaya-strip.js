/* فلاتر الروايات بقت تحت «قراءات» في تبويب «القرآن الكريم»:
   الشريط الأساسي زي ما هو، ولما يتفعّل «قراءات» ينزل شريط تاني فيه فلاتر الروايات الـ12.
   الفلترة نفسها زي الأول (filterQuranSciencesSub)، بس من غير ما تغيّر التبويب المظلّل. */
(function () {
  "use strict";
  if (window.__rewayaStripInit) return;
  window.__rewayaStripInit = true;

  function chips() {
    return [].slice.call(document.querySelectorAll(".quransciences-sub-btn"))
      .filter(function (b) { return (b.getAttribute("data-sub") || "").indexOf("rewaya-") === 0; });
  }

  function build() {
    var wrap = document.getElementById("qurankarim-subfilter");
    if (!wrap || document.getElementById("rewaya-subfilter")) return false;
    var list = chips();
    if (!list.length) return false;
    var outer = document.createElement("div");
    outer.id = "rewaya-subfilter";
    outer.className = "subfilter-scroll-wrap";
    outer.style.display = "none";
    outer.style.flexWrap = "wrap";
    var strip = document.createElement("div");
    strip.className = "subfilter-scroll-strip";
    strip.style.flexWrap = "wrap";
    strip.style.rowGap = "6px";
    list.forEach(function (b) {
      b.style.flex = "0 0 auto";
      b.addEventListener("click", function () {
        setTimeout(function () {
          try { if (typeof _highlightParentFilter === "function") _highlightParentFilter("QuranKarim"); } catch (e) {}
          var qk = [].slice.call(document.querySelectorAll(".qurankarim-sub-btn"))
            .filter(function (x) { return x.getAttribute("data-sub") === "rewayat"; })[0];
          if (qk && !qk.classList.contains("active")) qk.classList.add("active");
        }, 0);
      });
      strip.appendChild(b);
    });
    outer.appendChild(strip);
    wrap.parentNode.insertBefore(outer, wrap.nextSibling);

    var orig = window.filterQuranKarimSub;
    if (typeof orig === "function" && !orig.__rewayaStrip) {
      var wrapped = function (sub, btn) {
        var out = orig.apply(this, arguments);
        outer.style.display = sub === "rewayat" ? "block" : "none";
        if (sub !== "rewayat") {
          [].slice.call(document.querySelectorAll('button[data-category="rewayat"]')).forEach(function (c) {
            c.style.display = "block";
          });
          [].slice.call(document.querySelectorAll(".quransciences-sub-btn")).forEach(function (c) {
            c.classList.remove("active");
          });
        }
        return out;
      };
      wrapped.__rewayaStrip = true;
      window.filterQuranKarimSub = wrapped;
    }
    return true;
  }

  // الشريط بيتبني أول ما تبويب «القرآن الكريم» يفتح، فبنحاول مع كل فتح تبويب
  // ومع فحص خفيف مستمر (رخيص: بيقف أول ما الشريط يتبني).
  var timer = setInterval(function () {
    if (build()) clearInterval(timer);
  }, 400);
  var origFilter = window.filterStations;
  if (typeof origFilter === "function" && !origFilter.__rewayaStrip) {
    var wrappedFilter = function () {
      var out = origFilter.apply(this, arguments);
      setTimeout(build, 0);
      setTimeout(build, 120);
      return out;
    };
    wrappedFilter.__rewayaStrip = true;
    window.filterStations = wrappedFilter;
  }
})();
