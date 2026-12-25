/* ============================================================================
   Friday reminder card — compact row on wide desktop screens
   ----------------------------------------------------------------------------
   From 1200px up the buttons sit in one row: the two text buttons get a short
   label, and the video buttons become icon-only (video/phone glyph + platform
   glyph). Below 1200px nothing changes: the original labels and the wrapping
   rows stay exactly as they were.

   The full label is kept in title/aria-label, and the short labels follow the
   site language (data-ar-short / data-en-short).

   The compact state is kept through any interaction. Other site code rewrites
   the card text (js/34-core-20.js re-applies data-ar on a 60s timer, the
   language switcher re-renders the labels), so this script watches the card and
   puts the compact markup back whenever something replaces it.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__fridayCompactInstalled) return;
  window.__fridayCompactInstalled = true;

  var MQ = window.matchMedia ? window.matchMedia('(min-width: 1200px)') : null;
  var SVG = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    beads: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="20" cy="13" r="2"/><circle cx="16" cy="19" r="2"/><circle cx="9" cy="20" r="2"/><circle cx="4" cy="15" r="2"/><circle cx="5" cy="8" r="2"/><circle cx="12" cy="12" r="1.6"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 3.5V7l-4 3.5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.5 2h-7A2.5 2.5 0 0 0 6 4.5v15A2.5 2.5 0 0 0 8.5 22h7a2.5 2.5 0 0 0 2.5-2.5v-15A2.5 2.5 0 0 0 15.5 2zm-2.6 15.3V6.7l4.9 5.3-4.9 5.3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>'
  };

  function isAr() {
    try { return typeof isArabic !== 'undefined' ? !!isArabic : (document.documentElement.lang || '').indexOf('ar') === 0; } catch (e) { return true; }
  }

  // The full label is captured the first time a button is compacted and the
  // data-ar/data-en attributes are then removed, so the site's language code
  // (which rewrites every [data-ar] in the card on a 60s timer) no longer
  // touches these buttons at all. expand() puts the attributes back.
  function capture(btn) {
    if (btn.__fcAr === undefined) btn.__fcAr = btn.getAttribute('data-ar') || btn.textContent || '';
    if (btn.__fcEn === undefined) btn.__fcEn = btn.getAttribute('data-en') || btn.__fcAr || '';
  }

  function fullLabel(btn) {
    capture(btn);
    return isAr() ? (btn.__fcAr || '') : (btn.__fcEn || btn.__fcAr || '');
  }

  function shortLabel(btn) {
    var ar = btn.getAttribute('data-ar-short');
    var en = btn.getAttribute('data-en-short');
    if (isAr()) return ar || fullLabel(btn);
    return en || ar || fullLabel(btn);
  }

  var TEXT_ICON = { 'fc-play': SVG.play, 'fc-tasbih': SVG.beads };
  var ICON_ONLY = {
    'fc-vid': [SVG.video, SVG.youtube],
    'fc-fb': [SVG.video, SVG.facebook],
    'fc-short': [SVG.phone, SVG.youtube],
    'fc-fb-short': [SVG.phone, SVG.facebook]
  };

  function compactHtml(btn) {
    var cls = btn.className || '';
    var k;
    for (k in ICON_ONLY) {
      if (cls.indexOf(k) !== -1) {
        return '<span class="fc-ico2" aria-hidden="true">' + ICON_ONLY[k][0] + ICON_ONLY[k][1] + '</span>';
      }
    }
    // Below 1200px every button is a symbol only (44px touch size, one row, no labels).
    if (!wide()) {
      for (k in TEXT_ICON) {
        if (cls.indexOf(k) !== -1) {
          return '<span class="fc-ico2" aria-hidden="true">' + TEXT_ICON[k] + '</span>';
        }
      }
    }
    for (k in TEXT_ICON) {
      if (cls.indexOf(k) !== -1) {
        return '<span class="fc-ico" aria-hidden="true">' + TEXT_ICON[k] + '</span>' +
               '<span class="fc-short-txt">' + shortLabel(btn) + '</span>';
      }
    }
    return '<span class="fc-short-txt">' + shortLabel(btn) + '</span>';
  }

  function isCompactDom(btn) {
    return !!(btn.querySelector('.fc-ico2') || btn.querySelector('.fc-short-txt'));
  }

  function compact(btn) {
    var card = document.getElementById('fridayCard');
    if (card) card.classList.toggle('fc-icons', !wide());
    var full = fullLabel(btn).trim();
    btn.setAttribute('title', full);
    btn.setAttribute('aria-label', full);
    btn.removeAttribute('data-ar');
    btn.removeAttribute('data-en');
    if (isCompactDom(btn)) {
      var txt = btn.querySelector('.fc-short-txt');
      var want = shortLabel(btn);
      if (txt && txt.textContent !== want) txt.textContent = want;
      return;
    }
    btn.innerHTML = compactHtml(btn);
  }

  function expand(btn) {
    if (!isCompactDom(btn)) return;
    if (btn.__fcAr !== undefined) btn.setAttribute('data-ar', btn.__fcAr);
    if (btn.__fcEn !== undefined) btn.setAttribute('data-en', btn.__fcEn);
    btn.textContent = fullLabel(btn);
  }

  function wide() {
    return MQ ? MQ.matches : window.innerWidth >= 1200;
  }

  function apply() {
    var card = document.getElementById('fridayCard');
    if (!card) return;
    var btns = card.querySelectorAll('.fc-btn');
    for (var i = 0; i < btns.length; i++) {
      compact(btns[i]);
    }
  }

  // Is the card still showing what it should? Cheap check, so the observer can
  // stay silent while nothing has touched the card.
  function needsWork() {
    var card = document.getElementById('fridayCard');
    if (!card) return false;
    var btns = card.querySelectorAll('.fc-btn');
    var w = wide();
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var cd = isCompactDom(b);
      if (!cd) return true;
      var txt = b.querySelector('.fc-short-txt');
      if (w) {
        if (txt && txt.textContent !== shortLabel(b)) return true;
      } else if (txt) {
        return true;
      }
    }
    return false;
  }

  var timer = null;
  function schedule(delay) {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      if (needsWork()) apply();
    }, delay || 40);
  }

  function start() {
    apply();
    if (MQ) {
      var rerender = function () {
        var card = document.getElementById('fridayCard');
        if (card) {
          var btns = card.querySelectorAll('.fc-btn');
          for (var i = 0; i < btns.length; i++) {
            btns[i].innerHTML = '';
          }
        }
        apply();
      };
      if (MQ.addEventListener) MQ.addEventListener('change', rerender);
      else if (MQ.addListener) MQ.addListener(rerender);
    }
    // the card text is rewritten by other site code: language switch,
    // js/34-core-20.js's 60s tick, and the card being rebuilt
    if (window.MutationObserver) {
      new MutationObserver(function () { schedule(40); })
        .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }
    // a click handler can rewrite the labels after our observer has settled
    document.addEventListener('click', function () {
      schedule(60);
      setTimeout(function () { if (needsWork()) apply(); }, 420);
    }, true);
    document.addEventListener('visibilitychange', function () { schedule(80); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
