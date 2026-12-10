(function(){
"use strict";
if(window.__srcToggleInit)return;window.__srcToggleInit=1;
var KEY="srcIdxByStation",WIN=2000,TOAST_ID="src-toggle-toast",TOAST_MS=2000;
var switching=false,pausedAt=0,restoreLock="";
function isAr(){return typeof isArabic==="undefined"||isArabic}
function store(){try{var o=JSON.parse(localStorage.getItem(KEY)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function btnKey(b){return b?(b.getAttribute("data-ar")||b.getAttribute("data-station")||""):""}
function urlsOf(b){try{var a=JSON.parse(b.getAttribute("data-urls")||"[]");return a&&a.length?a:[]}catch(e){return[]}}
function playingBtn(){return document.querySelector(".button.playing[data-urls]")}
function audioEl(){return document.getElementById("currentAudio")}
function isCairo(b){if(!b)return false;
  var t=(b.getAttribute("data-ar")||"")+" "+(b.getAttribute("data-en")||"")+" "+(b.getAttribute("data-station")||"");
  return /القاهرة|cairo/i.test(t)}
function curIdx(b,urls){var a=audioEl(),src=a?(a.currentSrc||a.getAttribute("src")||""):"",i;
  for(i=0;i<urls.length;i++){if(src&&urls[i]&&src.indexOf(urls[i])!==-1)return i}
  var ni=parseInt(b.getAttribute("data-current-index"),10);
  if(!isNaN(ni))return (ni-1+urls.length)%urls.length;
  return 0}
function label(i){return i===0?(isAr()?"المصدر الأساسي":"Primary source"):(isAr()?"المصدر الاحتياطي":"Backup source")}
function toast(t){try{
  var o=document.getElementById(TOAST_ID);if(o&&o.parentNode)o.parentNode.removeChild(o);
  var d=document.createElement("div");d.id=TOAST_ID;d.textContent=t;
  d.setAttribute("dir",isAr()?"rtl":"ltr");d.setAttribute("lang",isAr()?"ar":"en");
  d.style.cssText="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483000;background:rgba(18,22,30,.92);color:#fff;font:600 12px/1.4 system-ui,-apple-system,Arial,sans-serif;padding:6px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.22);box-shadow:0 4px 14px rgba(0,0,0,.35);pointer-events:none;max-width:92vw;text-align:center";
  (document.body||document.documentElement).appendChild(d);
  setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},TOAST_MS)}catch(e){}}
function playUrl(b,urls,idx){
  var u=urls[idx];if(!u)return false;
  switching=true;
  try{
    if(typeof playNewAudio==="function")playNewAudio(u,b.getAttribute("data-ar")||"",b.getAttribute("data-en")||"",true);
    else{var a=audioEl();if(a){a.src=u;a.play().catch(function(){})}}
  }catch(e){}
  try{b.setAttribute("data-current-index",String((idx+1)%urls.length))}catch(e){}
  toast(label(idx));
  setTimeout(function(){switching=false},800);
  return true}
/* Cairo only, two states: primary (0) <-> first backup (1).
   The automatic fallback chain (n04, m3u8) stays with the app's own error path. */
function cycle(){
  var b=playingBtn();if(!b)return false;
  if(!isCairo(b))return false;
  var urls=urlsOf(b);if(urls.length<2)return false;
  var m=store(),k=btnKey(b),idx=curIdx(b,urls)===0?1:0;
  m[k]=idx;save(m);
  return playUrl(b,urls,idx)}
function restore(){
  var b=playingBtn();if(!b)return;
  if(!isCairo(b))return;
  var urls=urlsOf(b);if(urls.length<2)return;
  var k=btnKey(b),m=store(),idx=m[k];
  if(idx!==1||!urls[1])return;
  if(restoreLock===k+"|"+idx)return;
  if(curIdx(b,urls)===1)return;
  restoreLock=k+"|"+idx;
  playUrl(b,urls,idx)}
function bindAudio(){
  var a=audioEl();if(!a||a.__srcTglBound)return;
  a.__srcTglBound=true;
  a.addEventListener("pause",function(){if(!switching&&!a.ended)pausedAt=Date.now()});
  a.addEventListener("playing",function(){
    if(!switching&&pausedAt&&Date.now()-pausedAt<WIN){pausedAt=0;cycle();return}
    pausedAt=0;
    if(!switching)restore()})}
document.addEventListener("click",function(ev){
  var t=ev.target,b=t&&t.closest?t.closest(".button[data-urls]"):null;
  if(!b)return;
  restoreLock="";
  setTimeout(function(){bindAudio();if(!switching)restore()},400)},true);
if(document.readyState!=="loading")bindAudio();else document.addEventListener("DOMContentLoaded",bindAudio);
setTimeout(bindAudio,1500);setTimeout(bindAudio,4000);
})();
