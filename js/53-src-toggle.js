(function(){
"use strict";
if(window.__srcToggleInit)return;window.__srcToggleInit=1;
var KEY="srcIdxByStation",WIN=2000,TOAST_ID="src-toggle-toast",NOTE_ID="hls-backup-note";
var VERIFY_MS=5000,TICK=200,TOAST_MS=2000,TOAST_LONG_MS=3500;
var cur=0,busy=false,pausedAt=0,restoreLock="",restored=false;
function isAr(){return typeof isArabic==="undefined"||isArabic}
function store(){try{var o=JSON.parse(localStorage.getItem(KEY)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function setIdx(i){var m=store();m[key]=i;save(m)}
var key="";
function btnKey(b){return b?(b.getAttribute("data-ar")||b.getAttribute("data-station")||""):""}
function urlsOf(b){try{var a=JSON.parse(b.getAttribute("data-urls")||"[]");return a&&a.length?a:[]}catch(e){return[]}}
function playingBtn(){return document.querySelector(".button.playing[data-urls]")}
function audioEl(){return document.getElementById("currentAudio")}
function isCairo(b){if(!b)return false;
  var t=(b.getAttribute("data-ar")||"")+" "+(b.getAttribute("data-en")||"")+" "+(b.getAttribute("data-station")||"");
  return /القاهرة|cairo/i.test(t)}
function toast(t,ms){try{
  var o=document.getElementById(TOAST_ID);if(o&&o.parentNode)o.parentNode.removeChild(o);
  var d=document.createElement("div");d.id=TOAST_ID;d.textContent=t;
  d.setAttribute("dir",isAr()?"rtl":"ltr");d.setAttribute("lang",isAr()?"ar":"en");
  var sb=document.getElementById("scrollToTopBtn");
  var bt=(sb&&sb.offsetParent!==null&&sb.offsetHeight>0)?64:12;
  d.style.cssText="position:fixed;left:50%;bottom:"+bt+"px;transform:translateX(-50%);z-index:2147483000;background:rgba(18,22,30,.92);color:#fff;font:600 12px/1.4 system-ui,-apple-system,Arial,sans-serif;padding:6px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.22);box-shadow:0 4px 14px rgba(0,0,0,.35);pointer-events:none;max-width:92vw;text-align:center";
  (document.body||document.documentElement).appendChild(d);
  setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},ms||TOAST_MS)}catch(e){}}
function holdFor(ms){window.__srcTglHold=Date.now()+ms}
function purgeNote(){var n=document.getElementById("hls-backup-note");if(n&&n.parentNode)n.parentNode.removeChild(n)}
function guardMsg(){try{if(window.__srcTglMsgGuard)return;window.__srcTglMsgGuard=1;
  var isHold=function(){return window.__srcTglHold&&Date.now()<window.__srcTglHold};
  var t=window.showToast;
  if(typeof t==="function")window.showToast=function(m){if(isHold()&&/احتياط/.test(String(m)))return;return t.apply(this,arguments)};
  var st=window._stationStatus;
  if(typeof st==="function")window._stationStatus=function(a,e){if(isHold()&&/احتياط/.test(String(a)))return;return st.apply(this,arguments)};
}catch(e){}}
function playUrl(b,u,idx){
  try{
    if(typeof playNewAudio==="function")playNewAudio(u,b.getAttribute("data-ar")||"",b.getAttribute("data-en")||"",true);
    else{var a=audioEl();if(a){a.src=u;a.play().catch(function(){})}}
  }catch(e){}
  try{b.setAttribute("data-current-index",String((idx+1)%urlsOf(b).length))}catch(e){}}
/* try one source and report success only when audio really advances */
function trySource(b,idx,done){
  var urls=urlsOf(b),u=urls[idx];
  if(!u)return done(false);
  busy=true;holdFor(VERIFY_MS+1500);guardMsg();purgeNote();
  playUrl(b,u,idx);
  var t0=Date.now(),ok=false,errs=0;
  var iv=setInterval(function(){
    if(Date.now()<window.__srcTglHold)purgeNote();
    var a=audioEl();
    if(a){
      if(a.error)errs++;
      if(!a.paused&&a.readyState>=2&&a.currentTime>0.2)ok=true;
    }
    if(ok||Date.now()-t0>VERIFY_MS){
      clearInterval(iv);busy=false;
      if(ok){cur=idx;setIdx(idx)}
      done(ok);
    }
  },TICK)}
function nameOf(i){return i===0?(isAr()?"المصدر الأساسي":"Primary source"):(isAr()?"المصدر الاحتياطي":"Backup source")}
function msgOk(i){return nameOf(i)+(isAr()?" يعمل الآن":" is working now")}
function msgFail(i){return nameOf(i)+(isAr()?" غير متاح — تم الرجوع إلى ":" is unavailable - back to ")+nameOf(i===0?1:0)}
function msgNone(){return isAr()?"المصدران غير متاحين حاليًا":"Neither source is available now"}
function cycle(){
  var b=playingBtn();if(!b||busy)return false;
  if(!isCairo(b))return false;
  var urls=urlsOf(b);if(urls.length<2)return false;
  key=btnKey(b);
  var target=cur===0?1:0;
  trySource(b,target,function(ok){
    if(ok){toast(msgOk(target));return}
    var other=target===0?1:0;
    trySource(b,other,function(ok2){
      if(ok2)toast(msgFail(target),TOAST_LONG_MS);
      else toast(msgNone(),TOAST_LONG_MS);
    });
  });
  return true}
/* restore a previously chosen backup once per page load, silently */
function restore(){
  if(restored)return;
  var b=playingBtn();if(!b||!isCairo(b))return;
  var urls=urlsOf(b);if(urls.length<2)return;
  var k=btnKey(b);if(store()[k]!==1)return;
  if(restoreLock===k)return;
  restoreLock=k;restored=true;cur=1;
  trySource(b,1,function(ok){if(!ok)cur=0})}
function bindAudio(){
  var a=audioEl();if(!a||a.__srcTglBound)return;
  a.__srcTglBound=true;
  a.addEventListener("pause",function(){if(!busy&&!a.ended)pausedAt=Date.now()});
  a.addEventListener("playing",function(){
    if(!busy&&pausedAt&&Date.now()-pausedAt<WIN){pausedAt=0;cycle();return}
    pausedAt=0;
    if(!busy)restore()})}
document.addEventListener("click",function(ev){
  var t=ev.target,b=t&&t.closest?t.closest(".button[data-urls]"):null;
  if(!b)return;
  if(isCairo(b)){key=btnKey(b);cur=0;setIdx(0)}
  setTimeout(bindAudio,400)},true);
guardMsg();setTimeout(guardMsg,1200);setTimeout(guardMsg,3000);
if(document.readyState!=="loading")bindAudio();else document.addEventListener("DOMContentLoaded",bindAudio);
setTimeout(bindAudio,1500);setTimeout(bindAudio,4000);
})();
