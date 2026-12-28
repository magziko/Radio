/* فلتر «نافع» (وكذلك أي فلتر قارئ): ترتيب + تجميع.
   - الترتيب: ورش كله الأول، بعده قالون، وجوه كل رواية نفس ترتيب قايمة «القراء».
   - التجميع: كارت واحد لكل شيخ، والكروت المرقّمة («… 2») بتختفي لكن لينكاتها
     بتفضل موجودة جوه زر «كروت القراء» على الكارت الأصلي — مفيش لينك بيتشال. */
(function () {
  "use strict";
  if (window.__nafiOrderInit) return;
  window.__nafiOrderInit = true;

  var SVG = '<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" focusable="false">' +
    '<rect x="1" y="1" width="46" height="46" rx="13" stroke-width="1.5"></rect>' +
    '<circle cx="24" cy="28" r="3.2" fill="currentColor"></circle>' +
    '<path d="M17.8 21.6a8.8 8.8 0 0 0 0 12.8M30.2 21.6a8.8 8.8 0 0 1 0 12.8M14 17.8a13.6 13.6 0 0 0 0 20.4M34 17.8a13.6 13.6 0 0 1 0 20.4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"></path>' +
    '</svg>';

  function style() {
    if (document.getElementById("rsStyle2")) return;
    var st = document.createElement("style");
    st.id = "rsStyle2";
    st.textContent =
      ".rs-hidden2{display:none !important}" +
      ".rs-btn2{position:absolute;left:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;z-index:3;cursor:pointer;border-radius:13px;line-height:0;color:var(--theme-c2,#1565C0)}" +
      ".rs-btn2 svg rect{fill:rgba(var(--theme-c1-rgb,30,144,255),.12);stroke:rgba(var(--theme-c2-rgb,21,101,192),.22)}" +
      ".rs-btn2.rs-on{box-shadow:0 0 0 2px var(--theme-c1,#1E90FF)}" +
      ".rs-panel2{display:flex;flex-wrap:wrap;gap:7px;margin:6px 2px 12px;padding:9px 10px;border-radius:16px;" +
      "background:rgba(var(--theme-c1-rgb,30,144,255),.10);border:1px solid rgba(var(--theme-c1-rgb,30,144,255),.22)}" +
      ".rs-chip2{border:none;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;" +
      "background:#fff;color:#16324A;border:1px solid rgba(var(--theme-c1-rgb,30,144,255),.25)}" +
      ".rs-chip2.rs-active{background:linear-gradient(135deg,var(--theme-c1,#1E90FF),var(--theme-c2,#1565C0));color:#fff}";
    document.head.appendChild(st);
  }

  function norm(s) {
    s = (s || "").replace(/\s+/g, " ").trim();
    s = s.replace(/^إذاعة\s+/, "").replace(/^الشيخ\s+/, "").replace(/^الشيخ\s+/, "");
    s = s.replace(/\s*\d+\s*$/, "");
    s = s.replace(/[ىي]/g, "ي").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
    return s.trim();
  }
  function host(u) { try { return new URL(u).hostname } catch (e) { return "" } }
  function label(u) {
    var h = host(u);
    if (/^backup\.qurango\.net$/.test(h)) return "الإذاعة الرسمية";
    if (/qurango\.net$/.test(h)) return "qurango.net";
    if (/quran-uni\.com$/.test(h)) return "quran-uni";
    if (/zeno\.fm$/.test(h)) return "zeno";
    if (/archive\.org$/.test(h)) return "أرشيف";
    if (/mp3quran\.net$/.test(h)) return "mp3quran";
    if (/mp3islam\.com$/.test(h)) return "mp3islam";
    if (/xecod\.com$/.test(h)) return "OmniRadio";
    var p = h.replace(/^www\./, "").split(".");
    if (p.length > 2 && /^(radio|stream|stream-\d+|backup|serverkw|listen|live|cdn|audio)$/.test(p[0])) p = p.slice(1);
    return p[0] || h;
  }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d] }) }

  function inRewayat() {
    var q = document.querySelector(".qurankarim-sub-btn.active");
    if (q && q.getAttribute("data-sub") === "rewayat") return true;
    // أو لو شريط فلاتر القراء العشرة ظاهر — ده نفس معنى إننا في «قراءات»
    var s = document.getElementById("rewaya-subfilter");
    return !!(s && getComputedStyle(s).display !== "none");
  }
  function cards() {
    return [].slice.call(document.querySelectorAll('.button[data-category="rewayat"], .button[data-category="reciters"][data-rewaya]'));
  }
  function rewayatCards() { return [].slice.call(document.querySelectorAll('.button[data-category="rewayat"]')) }
  function rank(c) {
    var r = c.getAttribute("data-rewaya") || "";
    return r === "rewaya-warsh" ? 0 : (r === "rewaya-qalun" ? 1 : 2);
  }
  function reciterOrder() {
    var m = {};
    [].slice.call(document.querySelectorAll('.button[data-category="reciters"]')).forEach(function (c, i) {
      var k = norm(c.getAttribute("data-station"));
      if (k && !(k in m)) m[k] = i;
    });
    return m;
  }

  var movedBack = [];
  function restoreMoved() {
    for (var i = movedBack.length - 1; i >= 0; i--) {
      var m = movedBack[i];
      try {
        if (m.home && m.home.parentNode) {
          var before = (m.home.next && m.home.next.parentNode === m.home.parentNode) ? m.home.next : null;
          m.home.parentNode.insertBefore(m.el, before);
        }
      } catch (e) {}
    }
    movedBack = [];
  }
  function order() {
    var anchors = rewayatCards();
    if (!anchors.length) return;
    var box = anchors[0].parentNode;
    if (!box) return;
    // كل الكروت في النطاق (قراءات + محطات القراء اللي لها رواية) — الكارت اللي اسمه
    // من غير رواية بيدخل مع روايته الأساسية (ورش/قالون) زي أي كارت تاني.
    var list = cards().filter(function (c) { return !c.classList.contains("rs-hidden2") });
    var ord = reciterOrder();
    var idx = list.map(function (c, i) { return { c: c, i: i }; });
    idx.sort(function (a, b) {
      var ra = rank(a.c), rb = rank(b.c);
      if (ra !== rb) return ra - rb;
      var ka = norm(a.c.getAttribute("data-station")), kb = norm(b.c.getAttribute("data-station"));
      var ia = (ka in ord) ? ord[ka] : 9999, ib = (kb in ord) ? ord[kb] : 9999;
      if (ia !== ib) return ia - ib;
      return a.i - b.i;
    });
    var sorted = idx.map(function (x) { return x.c; });
    // نلزقهم كلهم بالترتيب في آخر الكونتينر — كده مفيش كارت بيفضل في مكانه القديم
    // (كان بيحصل مع كروت محطات القراء اللي ملهاش رواية في الاسم فتفضل آخر القايمة).
    sorted.forEach(function (c) {
      if (c.parentNode !== box) {
        movedBack.push({ el: c, home: { parentNode: c.parentNode, next: c.nextSibling } });
      }
      box.appendChild(c);
    });
  }

  function stationsOf(group) {
    var raw = group.map(function (c) {
      return { card: c, url: c.getAttribute("data-url") || "", label: label(c.getAttribute("data-url") || "") };
    }).filter(function (s) { return !!s.url });
    var counts = {};
    raw.forEach(function (s) { counts[s.label] = (counts[s.label] || 0) + 1 });
    var seq = {};
    raw.forEach(function (s) {
      if (counts[s.label] > 1) { seq[s.label] = (seq[s.label] || 0) + 1; s.label = s.label + " " + arNum(seq[s.label]) }
    });
    return raw;
  }

  function play(url, card) {
    var name = card.getAttribute("data-ar") || card.getAttribute("data-station") || "";
    var en = card.getAttribute("data-en") || name;
    try { if (typeof window.playNewAudio === "function") { window.playNewAudio(url, name, en, true); return } } catch (e) {}
    try { if (typeof window.toggleRadio === "function") { card.setAttribute("data-url", url); window.toggleRadio(card) } } catch (e) {}
  }

  function togglePanel(card, group, btn) {
    var old = card.parentNode.querySelector(".rs-panel2");
    var on = btn.classList.contains("rs-on");
    if (old) old.remove();
    [].slice.call(document.querySelectorAll(".rs-btn2.rs-on")).forEach(function (b) { b.classList.remove("rs-on") });
    if (on) return;
    btn.classList.add("rs-on");
    var panel = document.createElement("div");
    panel.className = "rs-panel2";
    stationsOf(group).forEach(function (st) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "rs-chip2";
      chip.textContent = st.label;
      chip.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        [].slice.call(panel.querySelectorAll(".rs-chip2")).forEach(function (x) { x.classList.remove("rs-active") });
        chip.classList.add("rs-active");
        play(st.url, card);
      });
      panel.appendChild(chip);
    });
    card.parentNode.insertBefore(panel, card.nextSibling);
  }

  function decorate(card, group) {
    if (card.querySelector(".rs-btn2") || card.querySelector(".rs-btn")) return;
    [].slice.call(card.querySelectorAll(".rs-btn2")).forEach(function (x) { x.remove() });
    if (getComputedStyle(card).position === "static") card.style.position = "relative";
    var b = document.createElement("span");
    b.className = "rs-btn2";
    b.setAttribute("role", "button");
    b.tabIndex = 0;
    b.innerHTML = SVG;
    b.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      togglePanel(card, group, b);
    });
    card.appendChild(b);
  }

  // مجموعة = نفس الفئة + نفس الرواية + نفس الاسم بعد شيل الرقم في الآخر بس.
  // كده أي كارت اسمه مختلف (زي «(ورش)» و«(قالون)») أو اسمه مش نسخة مرقّمة مش بيتخفي.
  function baseName(c) {
    var n = (c.getAttribute("data-station") || "").replace(/\s+/g, " ").trim();
    return n.replace(/\s+\d{1,2}$/, "");
  }
  function exactName(c) {
    return (c.getAttribute("data-station") || "").replace(/\s+/g, " ").trim();
  }
  function restoreAll() {
    try { restoreMoved(); } catch (e) {}
    [].slice.call(document.querySelectorAll(".rs-hidden2")).forEach(function (c) { c.classList.remove("rs-hidden2") });
    [].slice.call(document.querySelectorAll(".rs-btn2")).forEach(function (b) { b.remove() });
    [].slice.call(document.querySelectorAll(".rs-panel2")).forEach(function (p) { p.remove() });
  }
  function merge() {
    var list = cards();
    if (!list.length) return;
    var groups = {}, orderKeys = [];
    list.forEach(function (c) {
      // نفس الفئة + نفس الاسم بعد شيل الرقم الأخير: بيغطي «… 2» وكمان النسخ المتطابقة
      // (اللي اسمها بالظبط زي الأصل) لأن الاتنين ليهم نفس الاسم الأساسي.
      var k = (c.getAttribute("data-category") || "") + "|" + baseName(c);
      if (!groups[k]) { groups[k] = []; orderKeys.push(k) }
      groups[k].push(c);
    });
    // الأصل (اسمه من غير رقم) يبقى الأول في المجموعة
    orderKeys.forEach(function (k) {
      groups[k].sort(function (a, b) {
        var an = /\s\d{1,2}$/.test((a.getAttribute("data-station") || "")) ? 1 : 0;
        var bn = /\s\d{1,2}$/.test((b.getAttribute("data-station") || "")) ? 1 : 0;
        return an - bn;
      });
    });
    orderKeys.forEach(function (k) {
      var g = groups[k];
      if (g.length < 2) {
        g.forEach(function (c) { c.classList.remove("rs-hidden2") });
        return;
      }
      g.forEach(function (c, i) {
        if (i === 0) { c.classList.remove("rs-hidden2"); decorate(c, g) }
        else { c.classList.add("rs-hidden2") }
      });
    });
  }

  function placeButtons() {
    // الزر بيتحط جوّه حدود الشاشة: بعض الكروت بتطلع حافتها الشمال بره الشاشة،
    // فكان الزر بيتقص. بنحسب إزاحته من موضع الكارت الفعلي.
    [].slice.call(document.querySelectorAll(".rs-btn2, .rs-btn")).forEach(function (b) {
      var card = b.parentElement;
      if (!card) return;
      // الكارت لازم يكون positioned، وإلا الزر بيتعلّق على الكونتينر ويطلع على حرف الشاشة
      if (getComputedStyle(card).position === "static") card.style.position = "relative";
      var cr = card.getBoundingClientRect();
      var left = 8;
      if (cr.left < 6) left = Math.round(8 - cr.left);
      b.style.left = left + "px";
    });
  }
  function dedupeButtons() {
    // لو js/58 حط زر «محطات الشيخ» على نفس الكارت، منسيبش زر تاني فوقه
    [].slice.call(document.querySelectorAll(".rs-btn2")).forEach(function (b) {
      var card = b.parentElement;
      if (card && card.querySelector(".rs-btn")) b.remove();
    });
    [].slice.call(document.querySelectorAll("button[data-station]")).forEach(function (c) {
      var bs = c.querySelectorAll(".rs-btn2");
      for (var i = 1; i < bs.length; i++) bs[i].remove();
    });
  }
  function run() {
    if (!inRewayat()) { restoreAll(); return; }
    style();
    try { order(); } catch (e) {}
    try { merge(); } catch (e) {}
    try { dedupeButtons(); } catch (e) {}
    try { placeButtons(); } catch (e) {}
  }

  setInterval(run, 350);
  document.addEventListener("click", function () { setTimeout(run, 60); setTimeout(run, 500); }, true);
})();
