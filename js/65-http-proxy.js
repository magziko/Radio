/* ============================================================================
   http:// audio → Cloudflare host-allowlist proxy (runtime only)
   ----------------------------------------------------------------------------
   Some stations only publish a plain-http stream, which an https page cannot
   play (mixed content). Every http:// media URL is played through
     https://stream-proxy-1fu.pages.dev/?u=<encoded http url>
   which only forwards hosts on its own allowlist. The stored links are
   unchanged; nothing else (https, archive.org, m3u8, YouTube) is touched.
   If the proxy fails the element goes back to the original http URL.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__httpProxyInstalled) return;
  window.__httpProxyInstalled = true;

  var PROXY = 'https://stream-proxy-1fu.pages.dev/?u=';
  var HTTP = /^http:\/\//i;
  var SKIP = /^http:\/\/(www\.)?archive\.org\//i;
  var META_TIMEOUT = 15000;

  var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
  var srcDesc = proto && Object.getOwnPropertyDescriptor(proto, 'src');
  var nativeSetAttribute = Element.prototype.setAttribute;
  var state = { proxied: 0, fallbacks: 0 };

  function proxyFor(url) {
    var s = String(url == null ? '' : url);
    if (!HTTP.test(s) || SKIP.test(s)) return null;
    // bare IPv4/IPv6 hosts cannot be proxied (Cloudflare refuses direct IP access)
    if (/^http:\/\/(\d{1,3}\.){3}\d{1,3}([:\/]|$)/i.test(s) || /^http:\/\/[^\/]*\[/i.test(s)) return null;
    return PROXY + encodeURIComponent(s);
  }

  function bind(el) {
    if (el.__hpBound) return;
    el.__hpBound = true;
    el.addEventListener('error', function (ev) {
      if (el.__hpMode !== 'proxy') return;
      try { if (ev && ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch (e) {}
      el.__hpMode = 'orig';
      state.fallbacks++;
      var orig = el.__hpOrig;
      if (!orig) return;
      el.__hpFallback = true;
      try {
        if (srcDesc && srcDesc.set) srcDesc.set.call(el, orig);
        else nativeSetAttribute.call(el, 'src', orig);
      } catch (e) { try { nativeSetAttribute.call(el, 'src', orig); } catch (e2) {} }
      el.__hpFallback = false;
    });
  }

  function remember(el, original, proxied) {
    el.__hpOrig = original;
    el.__hpMode = 'proxy';
    state.proxied++;
    bind(el);
  }

  if (srcDesc && srcDesc.set && srcDesc.get) {
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: srcDesc.enumerable,
      get: function () {
        if (this.__hpOrig) return this.__hpOrig;
        return srcDesc.get.call(this);
      },
      set: function (value) {
        try {
          if (!this.__hpFallback) {
            var p = proxyFor(value);
            if (p) {
              remember(this, String(value), p);
              return srcDesc.set.call(this, p);
            }
          }
        } catch (e) {}
        this.__hpMode = null;
        this.__hpOrig = null;
        return srcDesc.set.call(this, value);
      }
    });
  }

  Element.prototype.setAttribute = function (name, value) {
    try {
      var tag = this && this.tagName;
      if ((tag === 'AUDIO' || tag === 'VIDEO') && String(name).toLowerCase() === 'src' && !this.__hpFallback) {
        var p = proxyFor(value);
        if (p) {
          remember(this, String(value), p);
          return nativeSetAttribute.call(this, name, p);
        }
      }
    } catch (e) {}
    return nativeSetAttribute.apply(this, arguments);
  };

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

  function scan(root) {
    try {
      var list = (root || document).querySelectorAll('audio[src],video[src]');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (el.__hpMode) continue;
        var p = proxyFor(el.getAttribute('src'));
        if (p) { remember(el, el.getAttribute('src'), p); nativeSetAttribute.call(el, 'src', p); }
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { scan(document); });
  } else { scan(document); }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n && n.nodeType === 1) scan(n);
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  window.__httpProxy = state;
})();
