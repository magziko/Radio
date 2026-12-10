/* replaces expensive :has() style rules with classes (same visual result) */
(function(){
var B=document.body;if(!B)return;
function ws(){var w=document.getElementById("welcomeScreen");if(!w){B.classList.remove("ws-closed","ws-open");return}
var hid=(w.getAttribute("style")||"").indexOf("display: none")>=0;B.classList.toggle("ws-closed",hid);B.classList.toggle("ws-open",!hid)}
function wrapHidden(w){var c=w.children;for(var i=0;i<c.length;i++){var b=c[i];if(b.tagName==="BUTTON"&&((b.getAttribute("style")||"").indexOf("display: none")>=0||b.classList.contains("hidden")))return true}return false}
function sw(w){var h=wrapHidden(w);if(h!==w.classList.contains("pl-hid"))w.classList.toggle("pl-hid",h)}
function sweep(root){if(root.classList&&root.classList.contains("pl-check-wrap"))sw(root);if(root.querySelectorAll){var l=root.querySelectorAll(".pl-check-wrap");for(var i=0;i<l.length;i++)sw(l[i])}}
function init(){ws();sweep(document);
new MutationObserver(function(ms){var doWs=false;for(var i=0;i<ms.length;i++){var m=ms[i],t=m.target;
if(m.type==="attributes"){if(t.id==="welcomeScreen")doWs=true;else if(t.tagName==="BUTTON"&&t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains("pl-check-wrap"))sw(t.parentNode)}
else{if(t.id==="welcomeScreen"||t===B||t===document.documentElement)doWs=true;for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===1){if(n.id==="welcomeScreen")doWs=true;sweep(n)}}if(t.classList&&t.classList.contains("pl-check-wrap"))sw(t)}}
if(doWs)ws()}).observe(document.body,{attributes:true,attributeFilter:["style","class"],childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init()})();

/* زر فتح الشاشة الترحيبية: شمس نهارًا وقمر ليلًا حسب الوقت الحقيقي عند المستخدم،
   مستقل عن تصميم الشاشة الترحيبية (قبل كده كان مربوط بـ html.wstyle-azkarday[data-azkar="evening"]) */
(function(){
var R=document.documentElement;
function mins(v){var p=String(v||"").split(" ")[0].split(":");var h=parseInt(p[0],10),m=parseInt(p[1],10);return isFinite(h)&&isFinite(m)?h*60+m:null}
function isNight(){
  var d=new Date(),n=d.getHours()*60+d.getMinutes();
  var fajr=270,maghrib=1080; /* افتراضي 4:30 و18:00 لو مفيش مواقيت محفوظة */
  try{var c=JSON.parse(localStorage.getItem("pwTimingsCacheV2")||"{}");
    if(c&&c.timings){var f=mins(c.timings.Fajr),g=mins(c.timings.Maghrib);if(f!=null)fajr=f;if(g!=null)maghrib=g}}catch(e){}
  return n<fajr||n>=maghrib;
}
function apply(){var v=isNight()?"night":"day";if(R.getAttribute("data-wrb-time")!==v)R.setAttribute("data-wrb-time",v)}
apply();setInterval(apply,60000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)apply()});
window.addEventListener("focus",apply);
window.addEventListener("storage",function(e){if(!e||e.key==="pwTimingsCacheV2")apply()});
})();
