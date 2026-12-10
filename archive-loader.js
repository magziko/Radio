/* ============================================================
   archive-loader.js — تحميل روابط الأرشيف عند الحاجة
   روابط كل كارت كبير (أكتر من رابط) بقت في ملف لوحده جوه archives/.
   الكارت في stations.js بقى فيه arch: "<id>" و urlCount بدل urls.
   هنا: بنجيب ملف الكارت وقت أول استخدام، بنحطه في كاش الذاكرة،
   وبنملا به data-urls على أزرار الكارت عشان باقي الكود يشتغل زي ما هو.
   لو التحميل فشل: رسالة صغيرة + زر إعادة محاولة، من غير كارت مكسور.
   ============================================================ */
(function () {
  'use strict';
  if (window.Archives) return;

  var BASE = 'archives/';
  var cache = Object.create(null);      // id -> urls
  var inflight = Object.create(null);   // id -> Promise
  var sources = Object.create(null);    // id -> [station object, ...]
  var retryCb = Object.create(null);    // id -> آخر دالة كانت مستنية التحميل

  function isAr() {
    try { return (typeof isArabic === 'undefined') ? true : !!isArabic; } catch (e) { return true; }
  }
  function T(ar, en) { return isAr() ? ar : (en || ar); }

  /* ── ملء الأزرار والكائنات بعد وصول الروابط ── */
  function apply(id, urls) {
    cache[id] = urls;
    var objs = sources[id] || [];
    for (var i = 0; i < objs.length; i++) {
      try { objs[i].urls = urls; } catch (e) {}
    }
    try { if (window.__resetSurahMap) window.__resetSurahMap(); } catch (e) {}
    var btns = document.querySelectorAll('[data-arch]');
    var json = null;
    for (var k = 0; k < btns.length; k++) {
      var b = btns[k];
      if (b.getAttribute('data-arch') !== id) continue;
      if (json === null) json = JSON.stringify(urls);
      b.setAttribute('data-urls', json);
      if (!b.hasAttribute('data-current-index')) b.setAttribute('data-current-index', '0');
      if (!b.hasAttribute('data-url') && urls.length) b.setAttribute('data-url', urls[0]);
    }
  }

  /* ── تحميل ملف كارت (مرة واحدة، والطلبات المتزامنة بتستنى نفس الـPromise) ── */
  function load(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    if (inflight[id]) return inflight[id];
    var p = fetch(BASE + id + '.json', { credentials: 'same-origin' })
      .then(function (res) {
        if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : '0'));
        return res.json();
      })
      .then(function (urls) {
        if (!Array.isArray(urls) || !urls.length) throw new Error('empty');
        apply(id, urls);
        return urls;
      });
    inflight[id] = p;
    p.then(function () { delete inflight[id]; }, function () { delete inflight[id]; });
    return p;
  }

  /* ── مؤشر صغير: بيظهر بس لو التحميل اتأخر (مش بيأثر على أي زر) ── */
  var busyEl = null, busyTimer = null, busyCount = 0;
  function busyShow() {
    busyCount++;
    if (busyTimer) return;
    busyTimer = setTimeout(function () {
      busyTimer = null;
      if (busyCount <= 0) return;
      if (!busyEl) {
        busyEl = document.createElement('div');
        busyEl.id = 'arch-busy';
        busyEl.style.cssText = 'position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:99998;' +
          'background:rgba(20,20,24,.88);color:#fff;font-family:Cairo,Arial,sans-serif;font-size:14px;' +
          'padding:9px 16px;border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.28);pointer-events:none;direction:rtl';
        document.body.appendChild(busyEl);
      }
      busyEl.textContent = T('⏳ جارٍ تحميل الروابط…', '⏳ Loading links…');
      busyEl.style.display = 'block';
    }, 350);
  }
  function busyHide() {
    busyCount--;
    if (busyCount > 0) return;
    busyCount = 0;
    if (busyTimer) { clearTimeout(busyTimer); busyTimer = null; }
    if (busyEl) busyEl.style.display = 'none';
  }

  /* ── رسالة الفشل + إعادة المحاولة ── */
  var errEl = null, errTimer = null, errId = null;
  function errShow(id) {
    errId = id;
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.id = 'arch-err';
      errEl.style.cssText = 'position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:99999;' +
        'display:none;align-items:center;gap:10px;background:#fff;color:#22313f;font-family:Cairo,Arial,sans-serif;' +
        'font-size:14px;font-weight:700;padding:10px 12px 10px 16px;border-radius:16px;direction:rtl;' +
        'box-shadow:0 8px 26px rgba(0,0,0,.22);border:1px solid rgba(0,0,0,.08);max-width:92vw';
      var txt = document.createElement('span');
      txt.className = 'arch-err-txt';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arch-err-retry';
      btn.style.cssText = 'border:none;border-radius:12px;padding:9px 14px;min-height:38px;cursor:pointer;' +
        'font-family:inherit;font-size:14px;font-weight:700;color:#fff;background:linear-gradient(135deg,#2f7d5c,#1f5e45)';
      btn.addEventListener('click', function (ev) {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        var id2 = errId;
        hideErr();
        if (!id2) return;
        var cb = retryCb[id2];
        delete cache[id2];
        load(id2).then(function () {
          if (cb) { delete retryCb[id2]; try { cb(true); } catch (e) {} }
        }, function () { errShow(id2); });
      });
      errEl.appendChild(txt);
      errEl.appendChild(btn);
      document.body.appendChild(errEl);
    }
    errEl.querySelector('.arch-err-txt').textContent = T('تعذّر تحميل روابط المحطة', 'Could not load station links');
    errEl.querySelector('.arch-err-retry').textContent = T('جرّب تاني', 'Retry');
    errEl.style.display = 'flex';
    if (errTimer) clearTimeout(errTimer);
    errTimer = setTimeout(hideErr, 7000);
  }
  function hideErr() {
    if (errTimer) { clearTimeout(errTimer); errTimer = null; }
    if (errEl) errEl.style.display = 'none';
  }

  /* ── الواجهة العامة ──
     ensure(btn, cb): لو الروابط متاحة بينفّذ cb فورًا (متزامن) ويرجّع true،
     غير كده بيجيب الملف وبعدين ينفّذ cb ويرجّع false. */
  function ensure(btn, cb) {
    var id = btn && btn.getAttribute ? btn.getAttribute('data-arch') : '';
    if (!id) { if (cb) cb(false); return true; }
    if (cache[id]) {
      if (!btn.hasAttribute('data-urls')) apply(id, cache[id]);
      if (cb) cb(true);
      return true;
    }
    if (cb) retryCb[id] = cb;
    busyShow();
    load(id).then(function () {
      busyHide();
      var f = retryCb[id];
      delete retryCb[id];
      if (f) { try { f(true); } catch (e) {} }
    }, function () {
      busyHide();
      errShow(id);
    });
    return false;
  }

  /* تحميل مسبق صامت (عند لمس/مرور المؤشر على الكارت) عشان الضغطة تبقى فورية */
  function prefetch(btn) {
    var id = btn && btn.getAttribute ? btn.getAttribute('data-arch') : '';
    if (!id || cache[id] || inflight[id]) return;
    load(id).catch(function () {});
  }

  window.Archives = {
    load: load,
    ensure: ensure,
    prefetch: prefetch,
    get: function (id) { return cache[id] || null; },
    /* بيسجّل كائن المحطة عشان urls يترجعله بعد التحميل (زي playStation وغيره) */
    register: function (id, obj) {
      if (!id || !obj) return;
      (sources[id] = sources[id] || []).push(obj);
      if (cache[id] && !obj.urls) { try { obj.urls = cache[id]; } catch (e) {} }
    }
  };

  /* تحميل مسبق عند أول إشارة إن المستخدم رايح للكارت (مش شرط لأي حاجة) */
  ['pointerover', 'pointerdown', 'touchstart', 'focusin'].forEach(function (evName) {
    document.addEventListener(evName, function (e) {
      var t = e.target;
      var el = (t && t.closest) ? t.closest('[data-arch]') : null;
      if (el) prefetch(el);
    }, { passive: true, capture: true });
  });
})();
