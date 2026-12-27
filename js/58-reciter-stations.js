/* زر «محطات الشيخ» + التايتل — تجربة على كروت الشيخ عبدالباسط في فلتر «قراء» فقط.
   المجموعة الواحدة = كروت نفس الشيخ بمصادر مختلفة. مفيش أي تغيير على أي كارت أو فلتر تاني. */
(function(){
  "use strict";
  if(window.__reciterStationsInit)return;
  window.__reciterStationsInit=true;

  var TRIAL_KEYS=["عبدالباسط"];        // مفاتيح المجموعات المفعّلة في التجربة
  var OPEN_CAT="reciters";             // الزر والتايتل في فلتر «قراء» بس
  var stripEl=null, stripOwner=null, hideTimer=null;
  var BTN_SVG='<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" focusable="false">'+
    '<rect x="1" y="1" width="46" height="46" rx="13" fill="#E8F1FB" stroke="rgba(21,101,192,.22)" stroke-width="1.5"></rect>'+
    '<circle cx="24" cy="28" r="3.2" fill="#1565C0"></circle>'+
    '<path d="M17.8 21.6a8.8 8.8 0 0 0 0 12.8M30.2 21.6a8.8 8.8 0 0 1 0 12.8M14 17.8a13.6 13.6 0 0 0 0 20.4M34 17.8a13.6 13.6 0 0 1 0 20.4" fill="none" stroke="#1565C0" stroke-width="2.8" stroke-linecap="round"></path>'+
    '</svg>';

  function dark(){return document.body.classList.contains("dark-mode")}
  function hostName(u){try{return new URL(u).hostname}catch(e){return ""}}
  function sourceLabel(u){
    var h=hostName(u);
    if(/qurango\.net$/.test(h))return "الإذاعة الرسمية";
    if(/quran-uni\.com$/.test(h))return "quran-uni";
    if(/zeno\.fm$/.test(h))return "zeno";
    if(/archive\.org$/.test(h))return "أرشيف";
    if(/mp3quran\.net$/.test(h))return "mp3quran";
    return h.replace(/^www\./,"").split(".")[0];
  }
  function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
  function isTrialCard(b){
    if(!b||b.getAttribute("data-category")!=="reciters")return false;
    if((b.getAttribute("data-reciter-type")||"")!=="radio")return false;
    var n=b.getAttribute("data-station")||"";
    for(var i=0;i<TRIAL_KEYS.length;i++){if(n.indexOf(TRIAL_KEYS[i])>=0)return true}
    return false;
  }
  function groupCards(){
    return [].slice.call(document.querySelectorAll('.button[data-category="reciters"]')).filter(isTrialCard);
  }
  function injectStyle(){
    if(document.getElementById("rsStyle"))return;
    var st=document.createElement("style");st.id="rsStyle";
    st.textContent=
      ".rs-hidden{display:none !important}"+
      ".rs-btn{position:absolute;left:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;"+
      "width:26px;height:26px;z-index:3;cursor:pointer;border-radius:13px;line-height:0}"+
      ".rs-btn:focus-visible{outline:2px solid #1E90FF;outline-offset:1px}"+
      ".rs-btn.rs-on{box-shadow:0 0 0 2px #1E90FF}"+
      ".rs-strip{position:fixed;z-index:99999;box-sizing:border-box;display:flex;gap:8px;align-items:stretch;padding:8px;border-radius:16px;direction:rtl}"+
      ".rs-strip[data-theme=light]{background:rgba(255,255,255,.97);border:1px solid rgba(15,30,60,.18);box-shadow:0 10px 30px rgba(20,40,80,.20)}"+
      ".rs-strip[data-theme=dark]{background:rgba(26,37,53,.97);border:1px solid rgba(255,255,255,.22);box-shadow:0 10px 30px rgba(0,0,0,.5)}"+
      ".rs-chip{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 4px;"+
      "border-radius:12px;cursor:pointer;font-family:inherit;background:none}"+
      ".rs-chip b{font-size:13.5px;font-weight:800;line-height:1.15;white-space:nowrap}"+
      ".rs-chip i{font-style:normal;font-size:10px;font-weight:600;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}"+
      ".rs-strip[data-theme=light] .rs-chip{color:#16324A;background:rgba(255,255,255,.85);border:1px solid rgba(15,30,60,.16)}"+
      ".rs-strip[data-theme=dark] .rs-chip{color:#D8E6F2;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18)}"+
      ".rs-strip[data-theme=light] .rs-chip i{color:#5C7793}"+
      ".rs-strip[data-theme=dark] .rs-chip i{color:#93A9BF}"+
      ".rs-strip .rs-chip.rs-active{color:#fff !important;background:linear-gradient(135deg,#1E90FF,#1565C0) !important;box-shadow:0 4px 12px rgba(21,101,192,.35);border:1px solid transparent !important}"+
      ".rs-strip .rs-chip.rs-active i{color:rgba(255,255,255,.85) !important}"+
      ".rs-arrow{position:absolute;top:-9px;width:18px;height:9px;line-height:0}"+
      "@media (hover:hover) and (pointer:fine){.rs-strip{pointer-events:auto}}";
    document.head.appendChild(st);
  }
  function closeStrip(){
    if(stripEl){stripEl.remove();stripEl=null}
    if(stripOwner){var b=stripOwner.querySelector(".rs-btn");if(b)b.classList.remove("rs-on");stripOwner=null}
    clearTimeout(hideTimer);
  }
  function stationsOf(card){
    var g=groupCards();
    return g.map(function(c){
      var u=c.getAttribute("data-url")||"";
      return {card:c,url:u,label:sourceLabel(u)};
    }).filter(function(s){return !!s.url});
  }
  function playStation(st,card,idx){
    try{
      var name=card.getAttribute("data-ar")||card.getAttribute("data-station")||"";
      var nameEn=card.getAttribute("data-en")||name;
      if(typeof window.playNewAudio==="function"){window.playNewAudio(st.url,name,nameEn,true)}
      card.classList.add("playing");
      card.setAttribute("data-rs-active",String(idx||0));
    }catch(e){console.warn("rs play:",e&&e.message)}
  }
  function buildStrip(card){
    injectStyle();
    closeStrip();
    var list=stationsOf(card);
    if(list.length<2)return;
    var strip=document.createElement("div");
    strip.className="rs-strip";strip.setAttribute("data-theme",dark()?"dark":"light");strip.setAttribute("role","menu");
    list.forEach(function(st,i){
      var chip=document.createElement("button");
      chip.type="button";chip.className="rs-chip"+(i===0?" rs-active":"");chip.setAttribute("role","menuitem");
      var n=document.createElement("b");n.textContent="المحطة "+arNum(i+1);
      var s=document.createElement("i");s.textContent=st.label;
      chip.appendChild(n);chip.appendChild(s);
      chip.addEventListener("click",function(ev){
        ev.preventDefault();ev.stopPropagation();
        [].slice.call(strip.querySelectorAll(".rs-chip")).forEach(function(c){c.classList.remove("rs-active")});
        chip.classList.add("rs-active");
        playStation(st,card,i);
        closeStrip();
      });
      strip.appendChild(chip);
    });
    var arrow=document.createElement("div");arrow.className="rs-arrow";
    var col=dark()?"rgba(26,37,53,.97)":"rgba(255,255,255,.97)";
    var bd=dark()?"rgba(255,255,255,.22)":"rgba(15,30,60,.18)";
    arrow.innerHTML='<svg width="18" height="9" viewBox="0 0 18 9"><path d="M0 9 L9 0 L18 9" fill="'+col+'" stroke="'+bd+'" stroke-width="1" stroke-linejoin="round"/></svg>';
    strip.appendChild(arrow);
    document.body.appendChild(strip);
    positionStrip(strip,card,arrow);
    stripEl=strip;stripOwner=card;
    var b=card.querySelector(".rs-btn");if(b)b.classList.add("rs-on");
    strip.addEventListener("mouseenter",function(){clearTimeout(hideTimer)});
    strip.addEventListener("mouseleave",scheduleHide);
  }
  function positionStrip(strip,card,arrow){
    var r=card.getBoundingClientRect();
    var w=Math.max(320,Math.round(r.width));
    strip.style.width=w+"px";
    var left=Math.round(r.left+r.width/2-w/2);
    if(left<8)left=8;
    if(left+w>window.innerWidth-8)left=window.innerWidth-8-w;
    strip.style.left=left+"px";
    strip.style.top=Math.round(r.bottom+12)+"px";
    var btn=card.querySelector(".rs-btn");
    var bc=btn?btn.getBoundingClientRect():r;
    var ax=Math.round(bc.left+bc.width/2)-left-9;
    ax=Math.max(10,Math.min(w-28,ax));
    arrow.style.left=ax+"px";
  }
  function scheduleHide(){clearTimeout(hideTimer);hideTimer=setTimeout(closeStrip,140)}
  function decorate(card){
    if(card.querySelector(".rs-btn"))return;
    injectStyle();
    card.style.position="relative";
    if(!card.getAttribute("data-rs-pad")){card.setAttribute("data-rs-pad","1");card.style.paddingInlineEnd="42px"}
    var b=document.createElement("span");
    b.className="rs-btn";b.setAttribute("role","button");b.tabIndex=0;
    b.setAttribute("aria-label","محطات الشيخ");b.setAttribute("title","محطات الشيخ");
    b.innerHTML=BTN_SVG;
    b.addEventListener("click",function(ev){
      ev.preventDefault();ev.stopPropagation();
      if(stripEl&&stripOwner===card){closeStrip();return}
      buildStrip(card);
    });
    b.addEventListener("keydown",function(ev){
      if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();ev.stopPropagation();
        if(stripEl&&stripOwner===card){closeStrip()}else{buildStrip(card)}}
    });
    card.appendChild(b);
    card.addEventListener("pointerenter",function(ev){
      if(!ev||ev.pointerType!=="mouse")return;
      clearTimeout(hideTimer);
      if(!stripEl)buildStrip(card);
    });
    card.addEventListener("pointerleave",function(ev){
      if(!ev||ev.pointerType!=="mouse")return;
      scheduleHide();
    });
    var prev=card.onclick;
    card.onclick=function(ev){
      var act=parseInt(card.getAttribute("data-rs-active")||"0",10);
      if(act>0){var list=stationsOf(card);if(list[0]){playStation(list[0],card,0);return}}
      if(typeof prev==="function")return prev.call(this,ev);
    };
  }
  function undecorate(card){
    var b=card.querySelector(".rs-btn");if(b)b.remove();
    if(card.getAttribute("data-rs-pad")){card.style.removeProperty("padding-inline-end");card.removeAttribute("data-rs-pad")}
    card.style.removeProperty("position");
    if(stripOwner===card)closeStrip();
  }
  function apply(){
    var cards=groupCards();
    if(!cards.length)return;
    var cat=window._lastActiveCategory;
    var inOpen=(cat===OPEN_CAT);
    if(!inOpen){
      cards.forEach(function(c){c.classList.remove("rs-hidden");undecorate(c)});
      closeStrip();
      return;
    }
    var primary=cards[0];
    cards.forEach(function(c,i){
      if(i===0){c.classList.remove("rs-hidden");decorate(c)}
      else{c.classList.add("rs-hidden");undecorate(c)}
    });
    if(stripEl&&stripOwner&&stripOwner!==primary)closeStrip();
  }
  window.__reciterStationsApply=apply;

  var orig=window.filterStations;
  if(typeof orig==="function"){
    window.filterStations=function(cat){
      var r=orig.apply(this,arguments);
      try{apply()}catch(e){console.warn("rs apply:",e&&e.message)}
      return r;
    };
  }
  document.addEventListener("click",function(ev){
    if(!stripEl)return;
    if(stripEl.contains(ev.target))return;
    if(stripOwner&&stripOwner.contains(ev.target))return;
    closeStrip();
  },true);
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape")closeStrip()});
  window.addEventListener("scroll",function(){if(stripEl&&stripOwner)positionStrip(stripEl,stripOwner,stripEl.querySelector(".rs-arrow"))},{passive:true});
  window.addEventListener("resize",function(){if(stripEl&&stripOwner)positionStrip(stripEl,stripOwner,stripEl.querySelector(".rs-arrow"))});

  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(apply,300)});
  else setTimeout(apply,300);
})();
