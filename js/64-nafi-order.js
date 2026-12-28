/* «قراءات» ← «نافع» فقط: تجميع كروت الشيخ الواحد + ترتيب ورش ثم قالون.
   قرار العميل (28 ديسمبر): كارت qurango بتاع الشيخ يندمج جوه كارت «(ورش)» الموجود
   لنفس الشيخ، ولينكه يبقى جوّه زر «كروت القراء» على الكارت الأصلي — مفيش لينك بيتشال
   ومفيش اسم بيتغيّر.

   نطاق العمل: «قراءات» + شريحة «نافع» بس (أو الشاشة اللي كل كروتها ورش/قالون).
   بره النطاق ده بنرجّع كل حاجة لأصلها (ترتيب + إخفاء + أزرار + بانل) عشان قايمة
   «قراء» متتغيّرش.

   الكليك: delegation واحد على الـwindow في مرحلة الـcapture — بيسبق onclick بتاع
   الكارت (toggleRadio)، بيعمل stopPropagation + preventDefault، وبيشتغل على
   touchend كمان عشان WebView التطبيق. البانل بيتحفظ بره إعادة الترتيب. */
(function () {
  "use strict";
  if (window.__nafiOrderInit) return;
  window.__nafiOrderInit = true;

  var WARSH = "rewaya-warsh", QALUN = "rewaya-qalun";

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
      ".rs-btn2{position:absolute;left:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;z-index:3;cursor:pointer;border-radius:13px;line-height:0;color:var(--theme-c2,#1565C0);touch-action:manipulation}" +
      ".rs-btn2 svg{pointer-events:none}" +
      ".rs-btn2 svg rect{fill:rgba(var(--theme-c1-rgb,30,144,255),.12);stroke:rgba(var(--theme-c2-rgb,21,101,192),.22)}" +
      ".rs-btn2.rs-on{box-shadow:0 0 0 2px var(--theme-c1,#1E90FF)}" +
      ".rs-strip-title{display:inline-block;margin:0 4px 4px;padding:2px 8px;border-radius:8px;background:rgba(255,255,255,.92);color:#16324A;font-size:11px;font-weight:800;box-shadow:0 1px 2px rgba(0,0,0,.08)}" +
      ".rs-strip-inline{position:relative !important;z-index:5 !important;margin:8px 2px 12px;width:auto !important}" +
      ".rs-strip-inline .rs-arrow{left:28px}";
    document.head.appendChild(st);
  }

  function host(u) { try { return new URL(u).hostname } catch (e) { return "" } }
  function label(u) {
    var h = host(u);
    if (/^backup\.qurango\.net$/.test(h)) return "الرسمية";
    if (/qurango\.net$/.test(h)) return "qurango";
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

  function visible(el) {
    if (!el) return false;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
    var r = el.getBoundingClientRect();
    return r.height > 0 && r.width > 0;
  }

  // «قراءات» فعليًا: التبويب الفرعي المختار rewayat وظاهر (مش مجرد كلاس active
  // على تبويب مخفي — ده اللي كان بيخلي السكربت يشتغل في «قراء» ويلخبط ترتيبها).
  function inRewayat() {
    var q = document.querySelector(".qurankarim-sub-btn.active");
    if (!q || q.getAttribute("data-sub") !== "rewayat") return false;
    if (!visible(q)) return false;
    var strip = document.getElementById("rewaya-subfilter");
    if (strip && getComputedStyle(strip).display === "none") return false;
    return true;
  }

  function cards() {
    return [].slice.call(document.querySelectorAll('.button[data-category="rewayat"], .button[data-category="reciters"]'));
  }
  function rewayatCards() { return [].slice.call(document.querySelectorAll('.button[data-category="rewayat"]')) }
  // النطاق الحالي: نافع (ورش+قالون، بترتيب) ثم عاصم (حفص، من غير ترتيب).
  var SCOPE = {
    "rewaya-g-nafi": { ids: [WARSH, QALUN], order: true },
    "rewaya-g-asim": { ids: ["rewaya-hafs"], order: false }
  };
  function activeScope() {
    if (!inRewayat()) return null;
    var chip = document.querySelector("#rewaya-subfilter .quransciences-sub-btn.active");
    if (chip) return SCOPE[chip.getAttribute("data-sub")] || null;
    var vis = rewayatCards().filter(visible);
    if (!vis.length) return null;
    var only = vis.every(function (c) {
      var r = c.getAttribute("data-rewaya");
      return r === WARSH || r === QALUN;
    });
    return only ? SCOPE["rewaya-g-nafi"] : null;
  }
  function scopeCards() {
    var s = activeScope();
    if (!s) return [];
    return cards().filter(function (c) { return s.ids.indexOf(c.getAttribute("data-rewaya")) !== -1 });
  }

  // اسم الشيخ للمطابقة: شيل «إذاعة/الشيخ»، الرقم الأخير، وعلامة الرواية «(ورش)/(قالون)»،
  // وتوحيد الهمزات/الياء/التاء. أي قوس تاني (زي «ورش - طريق الأصبهاني») بيفضل جزء من الاسم.
  function sheikhKey(c) {
    var n = (c.getAttribute("data-station") || "").replace(/\s+/g, " ").trim();
    n = n.replace(/\s+\d{1,2}$/, "");
    n = n.replace(/^إذاعة\s+/, "").replace(/^الشيخ\s+/, "");
    n = n.replace(/\(\s*(?:ورش|قالون)\s*\)/g, "");
    n = n.replace(/[ىي]/g, "ي").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
    return n.replace(/\s+/g, " ").trim();
  }
  function groupKey(c) { return (c.getAttribute("data-rewaya") || "") + "|" + sheikhKey(c) }
  function rank(c) { return (c.getAttribute("data-rewaya") === WARSH) ? 0 : 1 }
  function hasRewayaLabel(c) {
    return /\(\s*(?:ورش|قالون)\s*\)/.test(c.getAttribute("data-station") || "");
  }

  // ترتيب الكروت الأصلي بيتصوّر قبل أي تحريك، والرجوع بيعيده بالظبط.
  var snapBox = null, snapList = null;
  function snapshot(box) {
    if (snapBox === box && snapList) return;
    snapBox = box; snapList = [].slice.call(box.children);
  }
  function restoreOrder() {
    if (!snapBox || !snapList || !snapBox.isConnected) return;
    var box = snapBox;
    var present = snapList.filter(function (n) { return n.parentNode === box });
    if (!present.length) return;
    var extra = [].slice.call(box.children).filter(function (n) { return snapList.indexOf(n) === -1 });
    present.forEach(function (n) { box.appendChild(n) });
    extra.forEach(function (n) { box.appendChild(n) });
  }

  function orderNafi() {
    var anchors = rewayatCards().filter(visible);
    if (!anchors.length) return;
    var box = anchors[0].parentNode;
    if (!box) return;
    snapshot(box);
    var list = scopeCards().filter(function (c) {
      return c.parentNode === box && visible(c);
    });
    if (list.length < 2) return;
    // ترتيب القرّاء الأصلي من كروت «قراء»
    var ord = {};
    [].slice.call(document.querySelectorAll('.button[data-category="reciters"]')).forEach(function (c, i) {
      var k = sheikhKey(c);
      if (k && !(k in ord)) ord[k] = i;
    });
    var idx = list.map(function (c, i) { return { c: c, i: i } });
    idx.sort(function (a, b) {
      var ra = rank(a.c), rb = rank(b.c);
      if (ra !== rb) return ra - rb;
      var ka = sheikhKey(a.c), kb = sheikhKey(b.c);
      var ia = (ka in ord) ? ord[ka] : 9999, ib = (kb in ord) ? ord[kb] : 9999;
      if (ia !== ib) return ia - ib;
      return a.i - b.i;
    });
    var sorted = idx.map(function (x) { return x.c });
    var cur = [].slice.call(box.children).filter(function (n) { return list.indexOf(n) !== -1 });
    var same = cur.length === sorted.length && cur.every(function (n, i) { return n === sorted[i] });
    if (same) return;
    sorted.forEach(function (c) { box.appendChild(c) });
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

  // حالة البانل مستقلة عن الـDOM: عشان يتعاد بناؤه بعد أي إعادة رسم للقايمة.
  var panelState = { open: false, key: "", idx: -1 };
  function cardKey(card) {
    return (card.getAttribute("data-station") || "") + "|" + (card.getAttribute("data-category") || "");
  }
  function findCard(key) {
    return cards().filter(function (c) {
      return cardKey(c) === key && c.parentNode && visible(c) && !c.classList.contains("rs-hidden2");
    })[0] || null;
  }
  function paintPanel() {
    var panel = document.querySelector(".rs-strip-inline");
    if (!panel) return;
    [].slice.call(panel.querySelectorAll(".rs-chip")).forEach(function (x, i) {
      if (i === panelState.idx) x.classList.add("rs-active");
      else x.classList.remove("rs-active");
    });
  }
  function closePanel() {
    [].slice.call(document.querySelectorAll(".rs-strip-inline")).forEach(function (p) { p.remove() });
    [].slice.call(document.querySelectorAll(".rs-strip-title")).forEach(function (t) { t.remove() });
    [].slice.call(document.querySelectorAll(".rs-btn2.rs-on")).forEach(function (b) { b.classList.remove("rs-on") });
    panelState.open = false;
    panelState.key = "";
    panelState.idx = -1;
  }
  function isDark() { return document.body.classList.contains("dark-mode"); }
  function sourceLabel(u, seen) {
    var h = host(u);
    if (/qurango\.net$/.test(h)) {
      if (!seen.q) { seen.q = true; return "الإذاعة الرسمية"; }
      return "qurango.net";
    }
    if (/quran-uni\.com$/.test(h)) return "quran-uni";
    if (/zeno\.fm$/.test(h)) return "zeno";
    if (/mp3islam\.com$/.test(h)) return "mp3islam";
    if (/xecod\.com$/.test(h)) return "OmniRadio";
    if (/mp3quran\.net$/.test(h)) return "mp3quran";
    if (/archive\.org$/.test(h)) return "أرشيف";
    return h.replace(/^www\./, "");
  }
  function stripStations(group) {
    var seen = {};
    return group.map(function (c) {
      var u = c.getAttribute("data-url") || "";
      return { url: u, label: u ? sourceLabel(u, seen) : "" };
    }).filter(function (s) { return !!s.url });
  }
  function buildPanel(card, group) {
    var list = stripStations(group);
    var strip = document.createElement("div");
    strip.className = "rs-strip rs-strip-inline";
    strip.setAttribute("data-theme", isDark() ? "dark" : "light");
    strip.setAttribute("role", "menu");
    strip.setAttribute("data-count", String(list.length));
    if (list.length <= 4) strip.style.gridTemplateColumns = "repeat(" + list.length + ",1fr)";
    else if (list.length === 5) { strip.style.gridTemplateColumns = "repeat(6,1fr)"; strip.classList.add("rs-five"); }
    else strip.style.gridTemplateColumns = "repeat(" + Math.ceil(list.length / 2) + ",1fr)";
    list.forEach(function (st, idx) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "rs-chip" + (idx === panelState.idx ? " rs-active" : "");
      chip.setAttribute("role", "menuitem");
      var b = document.createElement("b");
      b.textContent = "المحطة " + arNum(idx + 1);
      var i = document.createElement("i");
      i.textContent = st.label;
      chip.appendChild(b);
      chip.appendChild(i);
      chip.__play = function () {
        panelState.idx = idx;
        paintPanel();
        play(st.url, card);
      };
      strip.appendChild(chip);
    });
    var arrow = document.createElement("div");
    arrow.className = "rs-arrow";
    arrow.innerHTML = '<svg width="18" height="9" viewBox="0 0 18 9"><path d="M0 9 L9 0 L18 9" stroke-width="1" stroke-linejoin="round"/></svg>';
    strip.appendChild(arrow);
    strip.__owner = card;
    return strip;
  }

  // يتأكد إن البانل موجود وملزوق بصاحب كارتّه، ويعيد بناءه لو القايمة اتعيد رسمها
  function ensurePanel() {
    if (!panelState.open) return;
    var card = findCard(panelState.key);
    if (!card) { closePanel(); return; }
    var btn = card.querySelector(".rs-btn2");
    var cur = document.querySelector(".rs-strip-inline");
    var title = document.querySelector(".rs-strip-title");
    if (cur && cur.__owner === card && cur.parentNode) {
      if (cur.previousSibling !== card) card.parentNode.insertBefore(cur, card.nextSibling);
      if (!title) {
        title = document.createElement("div");
        title.className = "rs-strip-title";
        title.textContent = "محطات الشيخ";
        card.parentNode.insertBefore(title, cur);
      } else if (title.nextSibling !== cur) {
        card.parentNode.insertBefore(title, cur);
      }
      paintPanel();
      if (btn) btn.classList.add("rs-on");
      return;
    }
    if (cur) cur.remove();
    if (title) title.remove();
    var panel = buildPanel(card, groupFor(card));
    var t = document.createElement("div");
    t.className = "rs-strip-title";
    t.textContent = "محطات الشيخ";
    if (card.parentNode) {
      card.parentNode.insertBefore(panel, card.nextSibling);
      card.parentNode.insertBefore(t, panel);
    }
    if (btn) btn.classList.add("rs-on");
  }

  function groupFor(card) {
    var k = groupKey(card);
    var g = scopeCards().filter(function (c) {
      return c.parentNode === card.parentNode && groupKey(c) === k;
    });
    return g.length ? g : [card];
  }

  function decorate(card) {
    if (card.querySelector(".rs-btn2") || card.querySelector(".rs-btn")) return;
    if (getComputedStyle(card).position === "static") card.style.position = "relative";
    var b = document.createElement("span");
    b.className = "rs-btn2";
    b.setAttribute("role", "button");
    b.tabIndex = 0;
    b.innerHTML = SVG;
    card.appendChild(b);
  }

  function restoreAll() {
    [].slice.call(document.querySelectorAll(".rs-strip-inline")).forEach(function (p) { p.remove() });
    [].slice.call(document.querySelectorAll(".rs-strip-title")).forEach(function (t) { t.remove() });
    panelState.open = false; panelState.key = ""; panelState.idx = -1;
    [].slice.call(document.querySelectorAll(".rs-btn2")).forEach(function (b) { b.remove() });
    [].slice.call(document.querySelectorAll(".rs-hidden2")).forEach(function (c) { c.classList.remove("rs-hidden2") });
    try { restoreOrder() } catch (e) {}
  }

  function mergeNafi() {
    var list = scopeCards();
    if (!list.length) return;
    var groups = {}, keys = [];
    list.forEach(function (c) {
      var k = groupKey(c);
      if (!groups[k]) { groups[k] = []; keys.push(k) }
      groups[k].push(c);
    });
    keys.forEach(function (k) {
      var g = groups[k];
      if (g.length < 2) {
        g.forEach(function (c) { c.classList.remove("rs-hidden2") });
        return;
      }
      // صاحب الكارت = الكارت اللي اسمه فيه الرواية «(ورش)/(قالون)»، وإلا كارت الروايات، وإلا الأول
      var owner = g.filter(function (c) { return hasRewayaLabel(c) && c.getAttribute("data-category") === "rewayat" })[0]
        || g.filter(function (c) { return hasRewayaLabel(c) })[0]
        || g.filter(function (c) { return c.getAttribute("data-category") === "rewayat" })[0]
        || g[0];
      var ordered = [owner].concat(g.filter(function (c) { return c !== owner }));
      ordered.forEach(function (c, i) {
        if (i === 0) { c.classList.remove("rs-hidden2"); decorate(c) }
        else { c.classList.add("rs-hidden2") }
      });
    });
  }

  function placeButtons() {
    [].slice.call(document.querySelectorAll(".rs-btn2, .rs-btn")).forEach(function (b) {
      var card = b.parentElement;
      if (!card) return;
      if (getComputedStyle(card).position === "static") card.style.position = "relative";
      var cr = card.getBoundingClientRect();
      var left = 8;
      if (cr.left < 6) left = Math.round(8 - cr.left);
      b.style.left = left + "px";
    });
  }
  function dedupeButtons() {
    [].slice.call(document.querySelectorAll(".rs-btn2")).forEach(function (b) {
      var card = b.parentElement;
      if (card && card.querySelector(".rs-btn")) b.remove();
    });
    [].slice.call(document.querySelectorAll("button[data-station]")).forEach(function (c) {
      var bs = c.querySelectorAll(".rs-btn2");
      for (var i = 1; i < bs.length; i++) bs[i].remove();
    });
  }

  // ---- معالج واحد: delegation على الـwindow في مرحلة الـcapture ----
  var lastAct = 0;
  function actBtn(b) {
    var now = Date.now();
    if (now - lastAct < 600) return;
    lastAct = now;
    var card = b.parentElement;
    if (!card) return;
    var key = cardKey(card);
    if (panelState.open && panelState.key === key) { closePanel(); return; }
    panelState.open = true;
    panelState.key = key;
    panelState.idx = -1;
    ensurePanel();
  }
  function actChip(chip) {
    var now = Date.now();
    if (now - lastAct < 600) return;
    lastAct = now;
    if (chip.__play) chip.__play();
  }
  ["pointerdown", "mousedown", "touchstart", "touchend", "click"].forEach(function (type) {
    window.addEventListener(type, function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var b = t.closest(".rs-btn2");
      if (b) {
        ev.stopPropagation();
        if (type === "touchend" || type === "click") { ev.preventDefault(); actBtn(b); }
        return;
      }
      var ch = t.closest(".rs-chip");
      if (ch) {
        ev.stopPropagation();
        if (type === "touchend" || type === "click") { ev.preventDefault(); actChip(ch); }
      }
    }, true);
  });

  var lastScopeKey = null;
  function run() {
    var anchors = rewayatCards();
    if (anchors.length && anchors[0].parentNode) snapshot(anchors[0].parentNode);
    var sc = activeScope();
    var key = sc ? sc.ids.join(",") : "";
    if (key !== lastScopeKey) { restoreAll(); lastScopeKey = key; }
    if (!sc) return;
    style();
    if (sc.order) { try { orderNafi() } catch (e) {} }
    try { mergeNafi() } catch (e) {}
    try { dedupeButtons() } catch (e) {}
    try { placeButtons() } catch (e) {}
    try { ensurePanel() } catch (e) {}
  }

  setInterval(run, 350);
  document.addEventListener("click", function () { setTimeout(run, 60); setTimeout(run, 500); }, true);
  window.addEventListener("resize", function () { setTimeout(run, 60) });
})();
