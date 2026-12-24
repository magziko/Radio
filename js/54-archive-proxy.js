/* ============================================================================
   archive.org → Cloudflare proxy (runtime only)
   ----------------------------------------------------------------------------
   archive.org is DNS-blocked in Egypt, and most of the site's audio lives there.
   Every archive.org/download/<item>/<file> media URL is played through
     https://archive-proxy-9un.pages.dev/a/<item>/<file>
   which answers Range requests (206), sends CORS headers and streams the same
   bytes. Nothing is copied: stations.js and archives/* keep the original links.

   If the proxy fails (network error, or no metadata within META_TIMEOUT ms) the
   element switches back to the original archive.org URL and continues from
   where it was. After FAIL_LIMIT proxy failures in a row the proxy is skipped
   for COOLDOWN ms so a dead proxy never costs a delay on every play.

   Links that are not archive.org/download (mp3quran, radiojar, live streams,
   YouTube, the proxy itself) are never touched.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__archiveProxyInstalled) return;
  window.__archiveProxyInstalled = true;

  var PROXY = 'https://archive-proxy-9un.pages.dev';
  var ARCH = /^https?:\/\/archive\.org\/download\/([^?#]+)(\?[^#]*)?(#[\s\S]*)?$/i;
  var META_TIMEOUT = 12000;
  var FAIL_LIMIT = 3;
  var COOLDOWN = 5 * 60 * 1000;

  var state = {
    installed: true, proxied: 0, fallbacks: 0, fails: 0,
    disabledUntil: 0, lastProxy: null, lastOriginal: null, lastFallback: null
  };
  window.__archiveProxy = state;

  function active() { return Date.now() >= state.disabledUntil; }
  function proxyFor(url) {
    var m = ARCH.exec(String(url == null ? '' : url));
    if (!m) return null;
    return PROXY + '/a/' + m[1] + (m[2] || '') + (m[3] || '');
  }
  function noteFail(why, url) {
    state.fails++;
    state.lastFallback = { url: url, why: why, at: Date.now() };
    if (state.fails >= FAIL_LIMIT) state.disabledUntil = Date.now() + COOLDOWN;
  }

  var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
  var srcDesc = proto && Object.getOwnPropertyDescriptor(proto, 'src');
  var nativeSetAttribute = Element.prototype.setAttribute;

  function remember(el, original, proxied) {
    el.__apOrig = original;
    el.__apProxy = proxied;
    el.__apMode = 'proxy';
    el.__apOk = false;
    bind(el);
    state.proxied++;
    state.lastOriginal = original;
    state.lastProxy = proxied;
  }

  function toOriginal(el, why) {
    var original = el.__apOrig;
    if (!original || el.__apMode === 'orig') return;
    el.__apMode = 'orig';
    clearTimeout(el.__apTimer);
    el.__apTimer = null;
    state.fallbacks++;
    noteFail(why, original);

    var wantPlay = el.__apWantPlay || !el.paused;
    var at = 0;
    try { at = el.currentTime || 0; } catch (e) { at = 0; }

    el.__apFallback = true;
    try {
      if (srcDesc && srcDesc.set) srcDesc.set.call(el, original);
      else nativeSetAttribute.call(el, 'src', original);
    } catch (e) {
      try { nativeSetAttribute.call(el, 'src', original); } catch (e2) {}
    }
    el.__apFallback = false;

    try { el.load(); } catch (e) {}
    if (at > 0) {
      try {
        el.addEventListener('loadedmetadata', function once() {
          el.removeEventListener('loadedmetadata', once);
          try { el.currentTime = at; } catch (e) {}
        });
      } catch (e) {}
    }
    if (wantPlay) {
      try { var p = el.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    }
  }

  function bind(el) {
    if (el.__apBound) return;
    el.__apBound = true;

    el.addEventListener('play', function () { el.__apWantPlay = true; });
    el.addEventListener('pause', function () { if (!el.__apFallback) el.__apWantPlay = false; });

    el.addEventListener('loadstart', function () {
      if (el.__apMode !== 'proxy') return;
      clearTimeout(el.__apTimer);
      el.__apTimer = setTimeout(function () {
        if (el.__apMode !== 'proxy' || el.__apOk) return;
        if (el.readyState >= 1) return;
        toOriginal(el, 'timeout');
      }, META_TIMEOUT);
    });

    ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough', 'playing', 'progress'].forEach(function (ev) {
      el.addEventListener(ev, function () {
        if (el.__apMode !== 'proxy') return;
        el.__apOk = true;
        state.fails = 0;
        clearTimeout(el.__apTimer);
        el.__apTimer = null;
      });
    });

    // A proxy that dies mid-file falls back too, resuming at the same second.
    el.addEventListener('error', function (ev) {
      if (el.__apMode !== 'proxy') return;
      // Keep the site's own error handler out of this one: it would treat the
      // proxy failure as a dead link and jump to the next one, while we are
      // already retrying the same file on archive.org.
      try { if (ev && ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch (e) {}
      toOriginal(el, 'error');
    });
  }

  // 1) element.src = url
  if (srcDesc && srcDesc.set && srcDesc.get) {
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: srcDesc.enumerable,
      get: function () {
        // Report the original link so the site's own comparisons keep working;
        // currentSrc/currentTime stay the truth about what is really loaded.
        if (this.__apOrig) return this.__apOrig;
        return srcDesc.get.call(this);
      },
      set: function (value) {
        try {
          if (!this.__apFallback && active()) {
            var p = proxyFor(value);
            if (p) {
              remember(this, String(value), p);
              return srcDesc.set.call(this, p);
            }
          }
        } catch (e) {}
        this.__apMode = null;
        this.__apOrig = null;
        this.__apProxy = null;
        this.__apOk = false;
        clearTimeout(this.__apTimer);
        return srcDesc.set.call(this, value);
      }
    });
  }

  // 2) el.setAttribute('src', url)
  Element.prototype.setAttribute = function (name, value) {
    try {
      var tag = this && this.tagName;
      if ((tag === 'AUDIO' || tag === 'VIDEO') && String(name).toLowerCase() === 'src' &&
          !this.__apFallback && active()) {
        var p = proxyFor(value);
        if (p) {
          remember(this, String(value), p);
          return nativeSetAttribute.call(this, name, p);
        }
      }
    } catch (e) {}
    return nativeSetAttribute.apply(this, arguments);
  };

  // 3) new Audio(url)
  var NativeAudio = window.Audio;
  if (typeof NativeAudio === 'function') {
    var WrappedAudio = function Audio(src) {
      var el = new NativeAudio();
      if (src !== undefined && src !== null && src !== '') {
        try { el.src = src; } catch (e) {}
      }
      return el;
    };
    WrappedAudio.prototype = NativeAudio.prototype;
    try { Object.setPrototypeOf(WrappedAudio, NativeAudio); } catch (e) {}
    window.Audio = WrappedAudio;
  }

  // 4) <audio src="..."> already in the markup
  function scan(root) {
    try {
      var els = (root || document).querySelectorAll('audio[src], video[src]');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var raw = el.getAttribute('src');
        if (raw && proxyFor(raw) && el.__apMode !== 'proxy') el.src = el.src;
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { scan(document); }, { once: true });
  else scan(document);
})();
