/* ============================================================================
   GitHub backup for archive.org cards (runtime only)
   ----------------------------------------------------------------------------
   Order of attempts for a card's audio:
     1) Cloudflare archive proxy        (js/54-archive-proxy.js)
     2) original archive.org link       (54's own fallback)
     3) this file: the card's GitHub backup copy on Radio-media, tried once
     4) the site's normal behaviour     (error handling / next link)

   The table below is one file per card. Files <=20 MB are served by jsDelivr,
   bigger ones by raw.githubusercontent. Nothing here touches links that are not
   archive.org/download, and no card outside the table is affected.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__radioBackupInstalled) return;
  window.__radioBackupInstalled = true;

  var BASE = {
    jsdelivr: 'https://cdn.jsdelivr.net/gh/magziko/Radio-media@main/',
    raw: 'https://raw.githubusercontent.com/magziko/Radio-media/main/'
  };

  // card id (data-arch) -> backup file inside magziko/Radio-media
  var CARDS = {
    'adhkar/allahumma-salli-wa-sallim-ala-nabiyyina-muhammad': { p: 'backup/adhkar/allahumma-salli-wa-sallim-ala-nabiyyina-muhammad.mp3', h: 'jsdelivr' },
    'adhkar/salawat-2': { p: 'backup/adhkar/salawat-2.mp3', h: 'jsdelivr' },
    'adhkar/alayhi-as-salatu-wa-as-salam': { p: 'backup/adhkar/alayhi-as-salatu-wa-as-salam.mp3', h: 'jsdelivr' },
    'adhkar/allahumma-salli-ala-muhammad-wa-ala-aal-muhammad-kama-sallay': { p: 'backup/adhkar/kama-sallay-ibrahimiyya.mp3', h: 'jsdelivr' },
    'adhkar/salla-allahu-alayhi-wa-aalihi-wa-sallam': { p: 'backup/adhkar/salla-allahu-alayhi-wa-aalihi-wa-sallam.mp3', h: 'jsdelivr' },
    'adhkar/salawat-radio': { p: 'backup/adhkar/salawat-radio.mp3', h: 'jsdelivr' },
    'adhkar/prayer-upon-the-prophet-reminder': { p: 'backup/adhkar/prayer-reminder.mp3', h: 'jsdelivr' },
    'adhkar/salawat-allahumma-salli-ala-muhammad': { p: 'salawat/cuts/allahumma-salli-ala-muhammad-315.mp3', h: 'jsdelivr' },
    'adhkar/salawat-amjad-azwajuhu-wa-dhurriyyatuhu': { p: 'salawat/cuts/azwajuhu-wa-dhurriyyatuhu-214.mp3', h: 'jsdelivr' },
    'quran-radio-stations-extra/verse-of-salawat-on-the-prophet': { p: 'backup/quran-extra/verse-of-salawat-on-the-prophet.mp3', h: 'jsdelivr' },
    'sira/salat-ala-nabi-broadcast': { p: 'backup/sira/salat-ala-nabi-broadcast-18m41s.mp3', h: 'raw' },
    'reciters/sheikh-mohamed-hamed-gazya-mp3': { p: 'backup/reciters/sheikh-mohamed-hamed-gazya-mp3/001-fatiha.mp3', h: 'jsdelivr' }
  };

  // cards with no data-arch (main radio list): exact archive link -> card id
  var URLMAP = {
    'https://archive.org/download/salawat-radio-combined/Salawat_Radio_combined.mp3': 'sira/salat-ala-nabi-broadcast'
  };

  var state = { tried: 0, applied: 0, last: null, table: CARDS };
  window.__radioBackup = state;

  function urlFor(entry) { return (BASE[entry.h] || BASE.jsdelivr) + entry.p; }

  function failingUrl(el) {
    try { if (el.__apOrig) return String(el.__apOrig); } catch (e) {}
    try { var a = el.getAttribute && el.getAttribute('src'); if (a) return a; } catch (e) {}
    try { return String(el.currentSrc || el.src || ''); } catch (e) { return ''; }
  }

  function cardFor(url) {
    if (URLMAP[url]) return URLMAP[url];
    try {
      var playing = document.querySelector('[data-arch].playing') || document.querySelector('.playing[data-arch]');
      if (playing) {
        var pid = playing.getAttribute('data-arch');
        if (pid && CARDS[pid]) return pid;
      }
    } catch (e) {}
    try {
      var btns = document.querySelectorAll('[data-arch]');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i], id = b.getAttribute('data-arch');
        if (!id || !CARDS[id]) continue;
        var raw = b.getAttribute('data-urls');
        if (raw && raw.indexOf(url) !== -1) return id;
        if (b.getAttribute('data-url') === url) return id;
      }
    } catch (e) {}
    return null;
  }

  function apply(el, cardId, url) {
    var entry = CARDS[cardId];
    if (!entry) return;
    var backupUrl = urlFor(entry);
    var wantPlay = el.__apWantPlay || !el.paused;
    el.__bkTried = true;
    el.__bkUrl = url;
    state.tried++;
    state.applied++;
    state.last = { card: cardId, from: url, to: backupUrl, at: Date.now() };
    try { el.src = backupUrl; } catch (e) { try { el.setAttribute('src', backupUrl); } catch (e2) {} }
    try { el.load(); } catch (e) {}
    if (wantPlay) { try { var p = el.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  }

  // Capture phase on document runs before the player's own element listeners,
  // so a failing archive link never jumps to the next card before the backup
  // copy gets its one chance.
  document.addEventListener('error', function (ev) {
    var el = ev && ev.target;
    if (!el || (el.tagName !== 'AUDIO' && el.tagName !== 'VIDEO')) return;
    if (el.__apMode === 'proxy') return;          // 54 still has the archive link to try
    var url = failingUrl(el);
    if (!url) return;
    if (url.indexOf('Radio-media') !== -1) return; // the backup itself failed: give up
    if (el.__bkTried && el.__bkUrl === url) return;
    var cardId = cardFor(url);
    if (!cardId) return;
    try { ev.stopImmediatePropagation(); } catch (e) {}
    try { ev.preventDefault(); } catch (e) {}
    apply(el, cardId, url);
  }, true);
})();
