/* كارت «ذكر الآن» في شاشة «أحسنت» بعد إتمام الأذكار.
   ذكر واحد عشوائي من «أذكار عامة»: القايمة بتتخلط مرة واحدة وبتلف كلها قبل أي تكرار (الترتيب
   المخلوط محفوظ في التخزين المحلي)، ولما تخلص بتتخلط من جديد — وما بيكررش نفس الذكر ورا
   بعضه. ومعاه عدّاد بهدف الذكر وزرّين: «التفاصيل» يفتح الذكر في تبويب الأذكار، و«ذكر آخر»
   يبدّل لواحد عشوائي تاني. سطر الفضل بيتكتب بس للأذكار اللي ليها فضل ثابت في الصحيحين. */
(function () {
  "use strict";
  if (window.__dhikrNowInit) return;
  window.__dhikrNowInit = true;

  var KEY = "dhikrNowBag";
  var FALLBACK_KEY = "dhikrNowSeen";
  // الأذكار الـ14 الفعلية في «أذكار عامة» (غير كروت الصلاة على النبي والإذاعات).
  var GENERAL14 = [
    "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "أستغفر الله وأتوب إليه...",
    "سبحان الله وبحمده...",
    "سبحان الله...",
    "الحمد لله...",
    "الله أكبر...",
    "سُبْحانَ اللهِ الْعَظِيمِ وَبِحَمْدِهِ",
    "سُبْحانَ اللهِ وَبِحَمْدِهِ سُبْحانَ اللهِ الْعَظِيمِ",
    "سُـبْحانَ اللهِ، والحَمْـدُ لله، واللهُ أكْـبَر",
    "سُبْحانَ اللهِ، والحَمْدُ لله، ولا إلهَ إلا الله، واللهُ أكبر، ولا حَوْلَ ولا قُوَّةَ إلا بالله",
    "لا حول ولا قوة إلا بالله",
    "لا إله إلا الله",
    "أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، وَأَتُوبُ إِلَيْهِ",
    "يَا رَبِّ لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ"
  ];

  // سطر الفضل + التخريج (البخاري/مسلم وأبو داود ١٥١٧). الذكر ٧ مستني قرار العميل،
  // والذكر ١٤ مفيش له فضل ثابت صحيح — فالاتنين من غير سطر فضل.
  var VIRTUES = {
    "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ": {
      v: "عدل عشر رقاب، ومائة حسنة، ومحو مائة سيئة، وحرز من الشيطان يومه",
      s: "البخاري ٣٢٩٣ · مسلم ٢٦٩١"
    },
    "أستغفر الله وأتوب إليه...": {
      v: "كان ﷺ يستغفر ويتوب في اليوم أكثر من سبعين مرة",
      s: "البخاري ٦٣٠٧ · مسلم ٢٧٠٢"
    },
    "سبحان الله وبحمده...": {
      v: "حُطَّت خطاياه وإن كانت مثل زبد البحر",
      s: "البخاري ٦٤٠٥ · مسلم ٢٦٩١"
    },
    "سبحان الله...": {
      v: "أحبُّ الكلام إلى الله أربع",
      s: "مسلم ٢١٣٧"
    },
    "الحمد لله...": {
      v: "والحمد لله تملأ الميزان",
      s: "مسلم ٢٢٣"
    },
    "الله أكبر...": {
      v: "أحبُّ الكلام إلى الله أربع",
      s: "مسلم ٢١٣٧"
    },
    "سُبْحانَ اللهِ وَبِحَمْدِهِ سُبْحانَ اللهِ الْعَظِيمِ": {
      v: "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن",
      s: "البخاري ٦٦٨٢ · مسلم ٢٦٩٤"
    },
    "سُـبْحانَ اللهِ، والحَمْـدُ لله، واللهُ أكْـبَر": {
      v: "غُفرت خطاياه وإن كانت مثل زبد البحر",
      s: "مسلم ٥٩٧"
    },
    "سُبْحانَ اللهِ، والحَمْدُ لله، ولا إلهَ إلا الله، واللهُ أكبر، ولا حَوْلَ ولا قُوَّةَ إلا بالله": {
      v: "أحبُّ إليَّ مما طلعت عليه الشمس",
      s: "مسلم ٢٦٩٥"
    },
    "لا حول ولا قوة إلا بالله": {
      v: "كنز من كنوز الجنة",
      s: "البخاري ٦٣٨٤ · مسلم ٢٧٠٤"
    },
    "لا إله إلا الله": {
      v: "من مات وهو يعلم أن لا إله إلا الله دخل الجنة",
      s: "مسلم ٢٦"
    },
    "أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، وَأَتُوبُ إِلَيْهِ": {
      v: "غُفر له وإن كان فرَّ من الزحف",
      s: "أبو داود ١٥١٧ — صححه الألباني"
    }
  };

  // الفضل بترتيب الأذكار الـ14 بالظبط. الموضع 7 (سبحان الله العظيم وبحمده) مستني قرار
  // العميل في سطر الفضل، والموضع 14 (يا رب لك الحمد...) مفيش له فضل ثابت صحيح → null.
  var VIRTUE_LIST = [
    { v: "عدل عشر رقاب، ومائة حسنة، ومحو مائة سيئة، وحرز من الشيطان يومه", s: "البخاري ٣٢٩٣ · مسلم ٢٦٩١" },
    { v: "كان ﷺ يستغفر ويتوب في اليوم أكثر من سبعين مرة", s: "البخاري ٦٣٠٧ · مسلم ٢٧٠٢" },
    { v: "حُطَّت خطاياه وإن كانت مثل زبد البحر", s: "البخاري ٦٤٠٥ · مسلم ٢٦٩١" },
    { v: "أحبُّ الكلام إلى الله أربع", s: "مسلم ٢١٣٧" },
    { v: "والحمد لله تملأ الميزان", s: "مسلم ٢٢٣" },
    { v: "أحبُّ الكلام إلى الله أربع", s: "مسلم ٢١٣٧" },
    { v: "غُرست له نخلة في الجنة", s: "الترمذي ٣٤٦٤ — صححه الألباني وضعّفه دار السلام" },
    { v: "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن", s: "البخاري ٦٦٨٢ · مسلم ٢٦٩٤" },
    { v: "غُفرت خطاياه وإن كانت مثل زبد البحر", s: "مسلم ٥٩٧" },
    { v: "أحبُّ إليَّ مما طلعت عليه الشمس", s: "مسلم ٢٦٩٥" },
    { v: "كنز من كنوز الجنة", s: "البخاري ٦٣٨٤ · مسلم ٢٧٠٤" },
    { v: "من مات وهو يعلم أن لا إله إلا الله دخل الجنة", s: "مسلم ٢٦" },
    { v: "غُفر له وإن كان فرَّ من الزحف", s: "أبو داود ١٥١٧ — صححه الألباني" },
    null
  ];

  // الصلاة الإبراهيمية: الذكر الـ15 في اللف. صيغتها المختصرة متخزنة هنا
  // ومش بتتعرض لحد ما العميل يختار شكل عرضها.
  var IBRAHIMIYYA = {
    name: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    short: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
    virtue: { v: "من صلّى عليّ صلاةً صلّى الله عليه بها عشرًا", s: "مسلم ٤٠٨ — ولفظها ما علّمه النبي ﷺ (البخاري ٣٣٧٠ و٦٣٥٧ · مسلم ٤٠٦)" },
    target: 0
  };

  // اللف = الـ14 ذكر + الصلاة الإبراهيمية الكاملة + المختصرة = 16
  function rotation() {
    var items = generalCards().map(function (c) {
      return { name: c.getAttribute("data-station") || "", target: targetOf(c), card: c };
    });
    items.push({ name: IBRAHIMIYYA.name, target: IBRAHIMIYYA.target, virtue: IBRAHIMIYYA.virtue, card: null });
    items.push({ name: IBRAHIMIYYA.short, target: 0, virtue: IBRAHIMIYYA.virtue, card: null });
    return items;
  }

  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }

  // أول 14 كارت في «أذكار عامة» هي الأذكار الفعلية (اللي بعدهم كروت صلاة/إذاعات) —
  // الفلترة بالموضع عشان الأسماء بتتغيّر مع اللغة والتشكيل.
  function generalCards() {
    return [].slice.call(document.querySelectorAll('.button[data-category="Adhkar"][data-adhkar-general]')).slice(0, 14);
  }

  function targetOf(card) {
    var box = card.querySelector(".tasbih-box");
    var text = box ? (box.textContent || "") : "";
    var m = text.match(/\/\s*([0-9٠-٩]+)/) || text.match(/([0-9٠-٩]{1,4})/);
    if (!m) return 0;
    return parseInt(m[1].replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }), 10) || 0;
  }

  // ترتيب مخلوط محفوظ: q = الذكور اللي لسه ما ظهرتش في اللفة الحالية، last = آخر واحد ظهر.
  function readBag() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { o = null; }
    return {
      q: o && o.q && typeof o.q.length === "number" ? o.q : [],
      last: o && typeof o.last === "number" ? o.last : -1
    };
  }

  function saveBag(bag) {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {}
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function allIdx(len) {
    var a = [];
    for (var i = 0; i < len; i++) a.push(i);
    return a;
  }

  // اختيار عشوائي: بنمشي على ترتيب مخلوط لحد ما يخلص، بعدها بنخلط من جديد.
  // ولو أول واحد في اللفة الجديدة هو نفسه آخر واحد ظهر، بنقدّمه وناخد اللي بعده.
  function pickRandom(len) {
    if (len < 1) return 0;
    var bag = readBag();
    var last = bag.last;
    var q = [];
    for (var i = 0; i < bag.q.length; i++) {
      var v = bag.q[i];
      if (typeof v === "number" && v >= 0 && v < len && q.indexOf(v) < 0) q.push(v);
    }
    if (!q.length) q = shuffle(allIdx(len));
    if (len > 1 && q[0] === last && q.length > 1) {
      var t = q[0]; q[0] = q[1]; q[1] = t;
    }
    var idx = q.shift();
    if (len > 1 && idx === last) {
      q = shuffle(allIdx(len));
      for (var j = 0; j < q.length; j++) {
        if (q[j] === last) { var u = q[j]; q[j] = q[q.length - 1]; q[q.length - 1] = u; break; }
      }
      idx = q.shift();
    }
    saveBag({ q: q, last: idx });
    return idx;
  }

  function cardHtml(item, idx, len) {
    var name = item.name;
    var target = item.target;
    var virtue = item.virtue || VIRTUE_LIST[idx] || null;
    var box = document.createElement("div");
    box.id = "dhikr-now-card";
    box.style.cssText = "margin:6px 0 18px;padding:13px 14px 11px;border-radius:18px;background:#fff;" +
      "border:1px solid rgba(var(--theme-c1-rgb),0.25);box-shadow:0 6px 20px rgba(var(--theme-c1-rgb),0.12);" +
      "text-align:right;direction:rtl;font-family:Cairo,Arial,sans-serif";
    var head = document.createElement("div");
    head.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:9px";
    var label = document.createElement("span");
    label.style.cssText = "font-size:12px;font-weight:800;color:var(--theme-c2)";
    label.textContent = "ذكر الآن";
    var pos = document.createElement("span");
    pos.style.cssText = "font-size:10.5px;font-weight:700;color:#5b7f96;background:rgba(var(--theme-c1-rgb),0.10);" +
      "padding:3px 9px;border-radius:999px";
    pos.textContent = arNum(idx + 1) + " من " + arNum(len);
    head.appendChild(label);
    head.appendChild(pos);
    var text = document.createElement("div");
    text.style.cssText = "font-size:15px;line-height:1.9;color:#16324A;font-weight:600;margin-bottom:8px";
    text.textContent = name;
    box.appendChild(head);
    box.appendChild(text);
    if (virtue) {
      var vir = document.createElement("div");
      vir.style.cssText = "margin-bottom:10px;padding-right:9px;border-right:2px solid rgba(var(--theme-c1-rgb),0.35)";
      var vt = document.createElement("div");
      vt.style.cssText = "font-size:11.5px;line-height:1.7;color:#5b7f96";
      vt.textContent = virtue.v;
      var vs = document.createElement("div");
      vs.style.cssText = "font-size:9.5px;line-height:1.6;color:#87a2b3;margin-top:2px";
      vs.textContent = virtue.s;
      vir.appendChild(vt);
      vir.appendChild(vs);
      box.appendChild(vir);
    }
    var foot = document.createElement("div");
    foot.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap";
    var counter = document.createElement("button");
    counter.type = "button";
    counter.style.cssText = "display:inline-flex;align-items:center;justify-content:center;gap:5px;font-size:12px;font-weight:800;" +
      "color:var(--theme-c2);background:rgba(var(--theme-c1-rgb),0.10);border:1px solid rgba(var(--theme-c1-rgb),0.20);" +
      "border-radius:999px;padding:6px 13px;min-width:74px;white-space:nowrap;flex:0 0 auto;line-height:1.5;" +
      "font-family:inherit;cursor:pointer";
    counter.textContent = target > 0 ? "٠ / " + arNum(target) : "٠";
    foot.appendChild(counter);
    var btns = document.createElement("span");
    btns.style.cssText = "display:inline-flex;gap:7px";
    var details = document.createElement("button");
    details.type = "button";
    details.textContent = "التفاصيل";
    details.style.cssText = "border:1.5px solid rgba(var(--theme-c1-rgb),0.45);background:#fff;color:#16324A;" +
      "border-radius:12px;padding:7px 12px;font-size:12.5px;font-weight:800;font-family:inherit;cursor:pointer";
    details.onclick = function (ev) { ev.preventDefault(); ev.stopPropagation(); openDetails(name); };
    var again = document.createElement("button");
    again.type = "button";
    again.textContent = "ذكر آخر";
    again.style.cssText = "border:none;background:linear-gradient(135deg,var(--theme-c1),var(--theme-c2));color:#fff;" +
      "border-radius:12px;padding:8px 14px;font-size:12.5px;font-weight:800;font-family:inherit;cursor:pointer;" +
      "box-shadow:0 4px 14px rgba(var(--theme-c1-rgb),0.30)";
    again.onclick = function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var list = rotation();
      if (!list.length) return;
      var next = pickRandom(list.length);
      var old = document.getElementById("dhikr-now-card");
      if (old && old.parentNode) old.parentNode.replaceChild(cardHtml(list[next], next, list.length), old);
    };
    btns.appendChild(details);
    btns.appendChild(again);
    foot.appendChild(btns);
    box.appendChild(foot);
    return box;
  }

  function openDetails(name) {
    var modal = document.getElementById("adhkar-done-modal");
    if (modal) modal.remove();
    try { filterStations("Adhkar"); } catch (e) {}
    setTimeout(function () {
      var sub = document.querySelector('.adhkar-sub-btn[data-sub="general"]');
      if (sub) { try { sub.click(); } catch (e) {} }
      setTimeout(function () {
        var list = generalCards();
        for (var i = 0; i < list.length; i++) {
          if (list[i].getAttribute("data-station") === name) {
            list[i].scrollIntoView({ block: "center" });
            try { list[i].click(); } catch (e) {}
            return;
          }
        }
      }, 350);
    }, 300);
  }

  function attach() {
    var modal = document.getElementById("adhkar-done-modal");
    if (!modal || document.getElementById("dhikr-now-card")) return;
    var list = rotation();
    if (!list.length) return;
    var box = modal.firstElementChild;
    if (!box) return;
    var idx = pickRandom(list.length);
    var card = cardHtml(list[idx], idx, list.length);
    var btns = [].slice.call(box.querySelectorAll("button"));
    var last = btns[btns.length - 1];
    if (last && last.parentNode === box) box.insertBefore(card, last);
    else box.appendChild(card);
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    attach();
    if (tries > 60) clearInterval(timer);
  }, 250);

  var orig = window.showAdhkarDoneModal;
  if (typeof orig === "function" && !orig.__dhikrNow) {
    var wrapped = function () {
      var out = orig.apply(this, arguments);
      setTimeout(attach, 0);
      setTimeout(attach, 60);
      return out;
    };
    wrapped.__dhikrNow = true;
    window.showAdhkarDoneModal = wrapped;
  }
})();
