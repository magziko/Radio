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
