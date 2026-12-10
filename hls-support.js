(function(){"use strict";var HLS_URL="https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js";var proto=HTMLMediaElement.prototype;var srcDesc=Object.getOwnPropertyDescriptor(proto,"src");if(!srcDesc||!srcDesc.set)return;var nativeSet=srcDesc.set,nativeGet=srcDesc.get;var nativeLoad=proto.load,nativePlay=proto.play;var ua=navigator.userAgent||"";var isApple=/iPhone|iPad|iPod/i.test(ua)||/Safari/i.test(ua)&&!/Chrome|Chromium|CriOS|FxiOS|Android|Edg/i.test(ua)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;var hasMse=!!(window.MediaSource||window.ManagedMediaSource);var nativeHls=isApple||!hasMse;function isW2Q(u){return/^https?:\/\/([^\/]*\.)?way2quran\.com\//i.test(u||"")}var refTimer=null;function noReferrerBriefly(){var m=document.querySelector('meta[name="referrer"][data-w2q]');if(!m){m=document.createElement("meta");m.name="referrer";m.content="no-referrer";m.setAttribute("data-w2q","1");document.head.appendChild(m)}clearTimeout(refTimer);refTimer=setTimeout(function(){if(m.parentNode)m.parentNode.removeChild(m)},8e3)}function isHlsUrl(u){if(!u||typeof u!=="string")return false;if(/^(blob|data):/i.test(u))return false;if(isW2Q(u))return false;if(/\.m3u8(\?|#|$)/i.test(u))return true;return false}var loader=null;function loadHls(){if(window.Hls)return Promise.resolve(window.Hls);if(loader)return loader;loader=new Promise(function(res,rej){var s=document.createElement("script");s.src=HLS_URL;s.onload=function(){window.Hls?res(window.Hls):rej(new Error("Hls missing"))};s.onerror=function(){loader=null;rej(new Error("hls.js failed to load"))};document.head.appendChild(s)});return loader}function destroy(el){var h=el.__hls;el.__hls=null;el.__hlsUrl=null;el.__hlsToken=(el.__hlsToken||0)+1;if(h){try{h.destroy()}catch(e){}}}function fireError(el){try{el.dispatchEvent(new Event("error"))}catch(e){}}function attach(el,url){destroy(el);var token=el.__hlsToken;el.__hlsUrl=url;el.__hlsPending=true;loadHls().then(function(Hls){if(el.__hlsToken!==token)return;el.__hlsPending=false;if(!Hls.isSupported()){fallbackNative(el,url,token);return}var hls=new Hls({lowLatencyMode:false,maxBufferLength:30,enableWorker:true});el.__hls=hls;var recovered=0;hls.on(Hls.Events.MANIFEST_PARSED,function(){if(el.__wantPlay||el.autoplay)nativePlay.call(el).catch(function(){})});hls.on(Hls.Events.ERROR,function(ev,data){if(!data||!data.fatal)return;if(data.type===Hls.ErrorTypes.NETWORK_ERROR&&data.details===Hls.ErrorDetails.MANIFEST_PARSING_ERROR){fallbackNative(el,url,token);return}if(data.type===Hls.ErrorTypes.NETWORK_ERROR&&recovered<3){recovered++;hls.startLoad();return}if(data.type===Hls.ErrorTypes.MEDIA_ERROR&&recovered<3){recovered++;hls.recoverMediaError();return}if(data.details===Hls.ErrorDetails.MANIFEST_PARSING_ERROR||data.details===Hls.ErrorDetails.MANIFEST_LOAD_ERROR){fallbackNative(el,url,token);return}console.warn("[hls-support] fatal",data.type,data.details);destroy(el);fireError(el)});hls.loadSource(url);hls.attachMedia(el)}).catch(function(e){console.warn("[hls-support]",e&&e.message);if(el.__hlsToken===token)fallbackNative(el,url,token)})}function fallbackNative(el,url,token){if(el.__hlsToken!==token)return;destroy(el);el.__hlsPending=false;el.__hlsFallback=url;nativeSet.call(el,url);nativeLoad.call(el);if(el.__wantPlay||el.autoplay)nativePlay.call(el).catch(function(){})}function setSrc(el,v){var url=v==null?"":String(v);if(/^blob:/i.test(url)){nativeSet.call(el,url);return}if(!nativeHls&&isHlsUrl(url)&&el.__hlsFallback!==url){attach(el,url);return}if(isW2Q(url))noReferrerBriefly();el.__hlsFallback=null;var had=el.__hls||el.__hlsPending;destroy(el);el.__hlsPending=false;if(had&&!url)nativeLoad.call(el);nativeSet.call(el,url)}Object.defineProperty(proto,"src",{configurable:true,enumerable:srcDesc.enumerable,get:function(){return(this.__hls||this.__hlsPending)&&this.__hlsUrl?this.__hlsUrl:nativeGet.call(this)},set:function(v){setSrc(this,v)}});proto.load=function(){if(this.__hls||this.__hlsPending)return;return nativeLoad.call(this)};var nativePause=proto.pause;proto.pause=function(){this.__wantPlay=false;return nativePause.apply(this,arguments)};proto.play=function(){if(!nativeHls&&!this.__hls&&!this.__hlsPending){var a=this.getAttribute("src");if(a&&isHlsUrl(a)&&this.__hlsFallback!==a){this.removeAttribute("src");attach(this,a)}}this.__wantPlay=true;var cur=this.getAttribute("src");if(cur&&isW2Q(cur))noReferrerBriefly();if(this.__hlsPending)return Promise.resolve();return nativePlay.apply(this,arguments)}})();(function(){"use strict";
var PRIMARY="https://service.webvideocore.net/CL1olYogIrDWvwqiIKK7eCxOS4PStqG9DuEjAr2ZjZQtvS3d4y9r0cvRhvS17SGN/a_7a4vuubc6mo8.m3u8";
var CHAIN=["https://n0c.radiojar.com/8s5u5tpdtwzuv","https://n04.radiojar.com/8s5u5tpdtwzuv"];
var TEXTS={ar:"جارٍ التشغيل من مصدر احتياطي",en:"Playing from a backup source"};
var WAIT=7000,NOTE_ID="hls-backup-note";
function uiLang(){try{var v=localStorage.getItem("siteLang");return v?String(v).toLowerCase():"ar"}catch(e){return "ar"}}
function text(){var l=uiLang();return l==="ar"?TEXTS.ar:TEXTS.en}
function hideNote(){var n=document.getElementById(NOTE_ID);if(n&&n.parentNode)n.parentNode.removeChild(n)}
function showNote(){if(document.getElementById(NOTE_ID))return;var l=uiLang();var n=document.createElement("div");n.id=NOTE_ID;n.textContent=text();n.setAttribute("dir",l==="ar"?"rtl":"ltr");n.setAttribute("lang",l==="ar"?"ar":"en");n.style.cssText="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483000;background:rgba(18,22,30,.92);color:#fff;font:600 12px/1.4 system-ui,-apple-system,Arial,sans-serif;padding:6px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.22);box-shadow:0 4px 14px rgba(0,0,0,.35);pointer-events:none;max-width:92vw;text-align:center";(document.body||document.documentElement).appendChild(n)}
function watching(el,idx){
  var stop=false,t0=Date.now();
  function finish(ok){if(stop)return;stop=true;clearInterval(iv);if(ok)el.removeEventListener("error",onErr)}
  function next(){
    finish(true);
    var n=idx+1;
    if(n<CHAIN.length){showNote();el.src=CHAIN[n];var p=el.play();if(p&&p.catch)p.catch(function(){});watching(el,n)}
    else{hideNote();try{el.dispatchEvent(new Event("error"))}catch(e){}}
  }
  function onErr(){next()}
  var iv=setInterval(function(){
    if(stop)return;
    if(!el.paused&&el.readyState>=2&&el.currentTime>0.3){finish(true);return}
    if(Date.now()-t0>WAIT)next();
  },400);
  el.addEventListener("error",onErr);
}
var d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,"src");
if(d&&d.set){
  var prevSet=d.set,prevGet=d.get;
  Object.defineProperty(HTMLMediaElement.prototype,"src",{configurable:true,enumerable:d.enumerable,
    get:function(){return prevGet.call(this)},
    set:function(v){
      var s=v==null?"":String(v);
      if(s!==PRIMARY&&CHAIN.indexOf(s)===-1)hideNote();
      prevSet.call(this,v);
    }});
}
var pp=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){
  var self=this,cur="";
  try{cur=self.src||""}catch(e){}
  var r=pp.apply(this,arguments);
  if(cur===PRIMARY){hideNote();watching(self,-1)}
  return r;
};
})();
