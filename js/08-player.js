(function(){var YT_FULL="fyJw2wBGbLA",YT_SHORT="0rOemHQsGoo";var FB_FULL="https://www.facebook.com/reel/1675269200730555",FB_SHORT="https://www.facebook.com/reel/2132470557635864";function _friMode(){try{return typeof window.wsFriMode==="function"?window.wsFriMode():null}catch(e){return null}}var YT_EXTRA="c8ebOmqYDDo",FB_EXTRA="https://www.facebook.com/share/v/1ChqFWVDzu/";var MP4_SALAH="https://cdn.jsdelivr.net/gh/magziko/Radio-media@main/salawat/videos/salawat-compilation-6-reciters.mp4";var MP4_SALAH2="https://cdn.jsdelivr.net/gh/magziko/Radio-media@main/salawat/videos/salawat-shorts-2-vertical-11s.mp4";var YT_NEW_FULL="5Z4V74FA2sQ",YT_NEW_SHORT="x0bku_mSi7s";window._salahNext=function(key,list){var i=0;try{i=parseInt(localStorage.getItem("salahSeq_"+key),10);if(!(i>=0))i=0;i=i%list.length;localStorage.setItem("salahSeq_"+key,String((i+1)%list.length))}catch(e){i=0}return list[i]};function _pickSalah(mobile,useExtra){return mobile?window._salahNext("m",[YT_NEW_SHORT,YT_EXTRA,YT_SHORT]):window._salahNext("d",[YT_NEW_FULL,YT_FULL])}function openSalahVideo(which){try{if(window.stopRadiosForMedia)window.stopRadiosForMedia()}catch(e){}var _pickFb=which==="fb"?window._salahNext("fb",["fb","mp4","mp4b"]):"fb";if(which==="fb"&&_pickFb!=="fb"){var _m=_introVideoIsMobile();var _h=document.getElementById("introVideoHolder"),_w=document.getElementById("introVideoWrap"),_b=document.getElementById("introVideoBox");if(_h&&_w&&_b){_w.style.width="min(400px,100%,calc(80vh * 9 / 16))";_b.style.aspectRatio="9/16";_h.innerHTML="";var _v=document.createElement("video");_v.src=_pickFb==="mp4b"?MP4_SALAH2:MP4_SALAH;_v.controls=true;_v.autoplay=true;_v.loop=true;_v.muted=false;_v.playsInline=true;_v.setAttribute("playsinline","");_v.setAttribute("webkit-playsinline","");_v.preload="auto";_v.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;";_h.appendChild(_v);document.getElementById("introVideoModal").style.display="flex";try{_v.play()}catch(e){}}return}if(which==="fb"&&_introVideoIsMobile()&&Math.random()<.5){window.open(FB_EXTRA,"_blank","noopener");return}var mobile=_introVideoIsMobile();var useExtra=which!=="fb"&&mobile&&Math.random()<.5;var h=document.getElementById("introVideoHolder"),wrap=document.getElementById("introVideoWrap"),box=document.getElementById("introVideoBox");if(!h||!wrap||!box)return;var vertical,src;if(which==="fb"){src="https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(mobile?FB_SHORT:FB_FULL)+"&show_text=false&autoplay=true";vertical=mobile}else{vertical=mobile||useExtra;src="https://www.youtube-nocookie.com/embed/"+_pickSalah(mobile,useExtra)+"?rel=0&autoplay=1"}if(vertical){wrap.style.width="min(400px,100%,calc(80vh * 9 / 16))";box.style.aspectRatio="9/16"}else{wrap.style.width="min(960px,100%)";box.style.aspectRatio="16/9"}h.innerHTML="";var f=document.createElement("iframe");f.src=src;f.title="Salawat on the Prophet video";f.loading="lazy";f.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen; clipboard-write";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.style.cssText="position:absolute;inset:0;width:100%;height:100%;border:0;";h.appendChild(f);document.getElementById("introVideoModal").style.display="flex"}function _friTick(){var split=document.getElementById("fridayVidBtn"),btn=document.getElementById("introVideoBtn");if(!split||!btn)return;var f=_friMode();btn.style.display=f?"none":"inline-flex";split.style.display=f?"inline-flex":"none"}var yt=document.getElementById("fridayVidYt"),fb=document.getElementById("fridayVidFb");if(yt)yt.addEventListener("click",function(){openSalahVideo("yt")});if(fb)fb.addEventListener("click",function(){openSalahVideo("fb")});_friTick();setInterval(_friTick,6e4)})();
window.openCardVideos=function(el){
  try{if(window.stopRadiosForMedia)window.stopRadiosForMedia()}catch(e){}
  var list=String((el&&el.getAttribute("data-card-videos"))||"").split("|").filter(Boolean);
  if(!list.length)return;
  var h=document.getElementById("introVideoHolder"),w=document.getElementById("introVideoWrap"),b=document.getElementById("introVideoBox"),m=document.getElementById("introVideoModal");
  if(!h||!w||!b||!m)return;
  var key="cardvid:"+list.join(",");
  var pick=window._salahNext?window._salahNext(key,list):list[0];
  var i=Math.max(0,list.indexOf(pick));
  var old=document.getElementById("cardVidNav");if(old&&old.parentNode)old.parentNode.removeChild(old);
  w.style.width="min(400px,100%,calc(80vh * 9 / 16))";b.style.aspectRatio="9/16";h.innerHTML="";
  var v=document.createElement("video");
  v.src=list[i];v.controls=true;v.autoplay=true;v.loop=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";
  v.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;";
  h.appendChild(v);
  var ext=document.createElement("a");ext.target="_blank";ext.rel="noopener";ext.style.cssText="position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:#0b1220;color:#fff;text-decoration:none;font:700 15px Cairo,Arial,sans-serif;text-align:center;padding:20px;";ext.innerHTML='<span style="font-size:34px">&#9654;</span><span>فتح الفيديو على فيسبوك</span><span style="font-size:11px;opacity:.75;font-weight:600">يفتح في تاب جديد</span>';h.appendChild(ext);
  var wide=!!(window.matchMedia&&window.matchMedia("(min-width:700px)").matches);
  var side=wide?"-50px":"10px";
  var pill="background:rgba(15,23,42,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.28);color:#fff;border-radius:999px;";
  var nav=document.createElement("div");
  nav.id="cardVidNav";
  nav.style.cssText="position:absolute;inset:0;pointer-events:none;font-family:Cairo,Arial,sans-serif;direction:rtl;";
  nav.innerHTML='<div id="cardVidCount" style="position:absolute;top:10px;left:10px;padding:4px 10px;font-size:12px;font-weight:700;letter-spacing:.04em;'+pill+'font-variant-numeric:tabular-nums;direction:ltr;">'+(i+1)+' / '+list.length+'</div>'
    +'<div style="position:absolute;top:10px;right:'+side+';padding:4px 8px;font-size:11px;font-weight:600;'+pill+'opacity:.85;white-space:nowrap;direction:ltr;">'+(wide?'UP / DOWN':'SWIPE')+'</div>'
    +'<div style="position:absolute;right:'+side+';top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:10px;pointer-events:auto;">'
    +'<button type="button" id="cardVidPrev" aria-label="الفيديو السابق" style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;'+pill+'">&#9650;</button>'
    +'<button type="button" id="cardVidNext" aria-label="الفيديو التالي" style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;'+pill+'">&#9660;</button>'
    +'</div>'
    +'<div id="cardVidHint" style="position:absolute;left:50%;bottom:-34px;transform:translateX(-50%);padding:6px 12px;font-size:12px;font-weight:600;white-space:nowrap;'+pill+'transition:opacity .4s;">'+(wide?'&#8593; / &#8595; أو الأسهم للتنقل بين فيديوهات الكارت':'اسحب لأعلى/لأسفل للتنقل بين الفيديوهات')+'</div>';
  w.appendChild(nav);
  var count=nav.querySelector("#cardVidCount"),hint=nav.querySelector("#cardVidHint");
  function alive(){return m.style.display!=="none"&&document.body.contains(nav)}
  function show(n){
    i=((n%list.length)+list.length)%list.length;
    var u=list[i]||"";
    var isFile=/\.(mp4|webm|m4v|mov|ogv)(\?|#|$)/i.test(u);
    if(isFile){v.style.display="";ext.style.display="none";v.src=u;try{v.currentTime=0;v.play()}catch(e){}}
    else{try{v.pause()}catch(e){};v.removeAttribute("src");try{v.load()}catch(e){};v.style.display="none";ext.href=u;ext.style.display="flex";}
    count.textContent=(i+1)+" / "+list.length;
  }
  nav.querySelector("#cardVidNext").addEventListener("click",function(e){e.stopPropagation();show(i+1)});
  nav.querySelector("#cardVidPrev").addEventListener("click",function(e){e.stopPropagation();show(i-1)});
  var keyHandler=function(e){
    if(!alive()){document.removeEventListener("keydown",keyHandler,true);return}
    if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault();show(i+1)}
    else if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();show(i-1)}
  };
  document.addEventListener("keydown",keyHandler,true);
  var sy=null,sx=null;
  b.addEventListener("touchstart",function(e){var t=e.touches&&e.touches[0];if(!t)return;sy=t.clientY;sx=t.clientX},{passive:true});
  b.addEventListener("touchend",function(e){if(sy===null)return;var t=e.changedTouches&&e.changedTouches[0];if(!t)return;var dy=t.clientY-sy,dx=t.clientX-sx;sy=null;if(Math.abs(dy)>40&&Math.abs(dy)>Math.abs(dx)){if(dy<0)show(i+1);else show(i-1)}},{passive:true});
  if(hint)setTimeout(function(){hint.style.opacity="0"},5000);
  m.style.display="flex";
  try{show(i)}catch(e){}
  try{v.play()}catch(e){}
};
