/* ============================================================================
   Friday reminder card — compact row on wide desktop screens
   ----------------------------------------------------------------------------
   From 1200px up the six buttons sit in one row: the two text buttons get a
   short label, and the four video buttons become icon-only (video/phone glyph +
   platform glyph). Below 1200px nothing changes: the original labels and the
   wrapping rows stay exactly as they were.
   The full label is kept in title/aria-label, and the short labels follow the
   site language (data-ar-short / data-en-short).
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

  function fullLabel(btn) {
    return isAr() ? (btn.getAttribute('data-ar') || btn.textContent || '') : (btn.getAttribute('data-en') || btn.textContent || '');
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

  function compact(btn) {
    if (btn.getAttribute('data-fc-compact') === '1') return;
    var cls = btn.className || '';
    var full = fullLabel(btn).replace(/^[^\p{L}\p{N}]+/u, '').trim() || fullLabel(btn);
    btn.setAttribute('title', fullLabel(btn).trim());
    btn.setAttribute('aria-label', fullLabel(btn).trim());
    var html = null;
    for (var k in ICON_ONLY) {
      if (cls.indexOf(k) !== -1) {
        html = '<span class="fc-ico2" aria-hidden="true">' + ICON_ONLY[k][0] + ICON_ONLY[k][1] + '</span>';
        btn.classList.add('fc-ico-btn');
        break;
      }
    }
    if (html === null) {
      for (var t in TEXT_ICON) {
        if (cls.indexOf(t) !== -1) {
          html = '<span class="fc-ico" aria-hidden="true">' + TEXT_ICON[t] + '</span><span class="fc-short-txt">' + shortLabel(btn) + '</span>';
          break;
        }
      }
    }
    if (html === null) return;
    btn.setAttribute('data-fc-compact', '1');
    btn.innerHTML = html;
  }

  function expand(btn) {
    if (btn.getAttribute('data-fc-compact') !== '1') return;
    btn.removeAttribute('data-fc-compact');
    btn.classList.remove('fc-ico-btn');
    btn.textContent = fullLabel(btn);
  }

  function apply() {
    var card = document.getElementById('fridayCard');
    if (!card) return;
    var btns = card.querySelectorAll('.fc-btn');
    var wide = MQ ? MQ.matches : window.innerWidth >= 1200;
    for (var i = 0; i < btns.length; i++) {
      if (wide) compact(btns[i]); else expand(btns[i]);
    }
  }

  function start() {
    apply();
    if (MQ) {
      if (MQ.addEventListener) MQ.addEventListener('change', apply);
      else if (MQ.addListener) MQ.addListener(apply);
    }
    // the site's language switcher rewrites button text; re-apply after it
    var card = document.getElementById('fridayCard');
    if (card && window.MutationObserver) {
      var guard = false;
      var mo = new MutationObserver(function () {
        if (guard) return;
        guard = true;
        setTimeout(function () { guard = false; apply(); }, 30);
      });
      mo.observe(card, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
