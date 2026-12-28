/* فلاتر الروايات تحت «قراءات» في تبويب «القرآن الكريم»:
   الشريط الأساسي زي ما هو، ولما تكون شريحة «قراءات» مختارة يظهر تحته شريط تاني
   (صف واحد بالسحب الأفقي) فيه فلاتر الروايات الـ12. أي تبويب أو شريحة تانية = مخفي تمامًا. */
(function () {
  "use strict";
  if (window.__rewayaStripInit) return;
  window.__rewayaStripInit = true;

  var outer = null;

  function chips() {
    return [].slice.call(document.querySelectorAll(".quransciences-sub-btn"))
      .filter(function (b) { return (b.getAttribute("data-sub") || "").indexOf("rewaya-") === 0; });
  }

  function visible(el) {
    if (!el) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    return el.getBoundingClientRect().height > 0;
  }

  function rewayatPicked() {
    var qk = [].slice.call(document.querySelectorAll(".qurankarim-sub-btn"))
      .filter(function (b) { return b.getAttribute("data-sub") === "rewayat"; })[0];
    return !!(qk && qk.classList.contains("active"));
  }

  function sync() {
    if (!outer) return;
    var strip = document.getElementById("qurankarim-subfilter");
    var show = visible(strip) && rewayatPicked();
    outer.style.display = show ? "block" : "none";
  }

  function build() {
    if (outer && document.getElementById("rewaya-subfilter")) return true;
    var wrap = document.getElementById("qurankarim-subfilter");
    if (!wrap) return false;
    var list = chips();
    if (!list.length) return false;
    outer = document.createElement("div");
    outer.id = "rewaya-subfilter";
    outer.className = "subfilter-scroll-wrap";
    outer.style.display = "none";
    var strip = document.createElement("div");
    strip.className = "subfilter-scroll-strip";
    list.forEach(function (b) {
      b.addEventListener("click", function () {
        setTimeout(function () {
          try { if (typeof _highlightParentFilter === "function") _highlightParentFilter("QuranKarim"); } catch (e) {}
          var qk = [].slice.call(document.querySelectorAll(".qurankarim-sub-btn"))
            .filter(function (x) { return x.getAttribute("data-sub") === "rewayat"; })[0];
          if (qk && !qk.classList.contains("active")) qk.classList.add("active");
          sync();
        }, 0);
      });
      strip.appendChild(b);
    });
    outer.appendChild(strip);
    wrap.parentNode.insertBefore(outer, wrap.nextSibling);
    sync();
    return true;
  }

  setInterval(function () {
    if (build()) sync();
  }, 350);
  document.addEventListener("click", function () { setTimeout(sync, 0); setTimeout(sync, 120); }, true);
  window.addEventListener("resize", sync);
})();
