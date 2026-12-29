/* زر «محطات الشيخ» + التايتل — في فلتر «قراء» فقط.
   كل قارئ ليه أكتر من محطة (بأسماء زي «الشيخ X»، «الشيخ X 2»، «إذاعة الشيخ X») بيتجمع في كارت واحد
   وعليه زر بيفتح تايتل بمحطاته. القارئ اللي ليه محطة واحدة بيفضل زي ما هو بالظبط.
   مفيش أي تغيير على أي فلتر أو تبويب تاني. */
(function(){
  "use strict";
  if(window.__reciterStationsInit)return;
  window.__reciterStationsInit=true;

  var OPEN_CAT="reciters";             // الزر والتايتل في فلتر «قراء» بس
  var stripEl=null, stripOwner=null, hideTimer=null, selfPlay=false, markedCard=null, markedKey=null, isPlaying=false, hookedAudio=null;var stripArrow=null;
  var BTN_SVG='<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" focusable="false">'+
    '<rect x="1" y="1" width="46" height="46" rx="13" stroke-width="1.5"></rect>'+
    '<circle cx="24" cy="28" r="3.2" fill="currentColor"></circle>'+
    '<path d="M17.8 21.6a8.8 8.8 0 0 0 0 12.8M30.2 21.6a8.8 8.8 0 0 1 0 12.8M14 17.8a13.6 13.6 0 0 0 0 20.4M34 17.8a13.6 13.6 0 0 1 0 20.4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"></path>'+
    '</svg>';

  function dark(){return document.body.classList.contains("dark-mode")}
  function hostName(u){try{return new URL(u).hostname}catch(e){return ""}}
  function lastSeg(u){try{var p=new URL(u).pathname.replace(/\/+$/,"").split("/");return decodeURIComponent(p[p.length-1]||"")}catch(e){return ""}}
  function uiLang(){
    try{ if(typeof isArabic!=="undefined") return isArabic?"ar":"en" }catch(e){}
    try{ var l=localStorage.getItem("siteLang"); if(l==="en"||l==="ar") return l }catch(e){}
    return (document.documentElement.lang==="en")?"en":"ar";
  }
  function t(key,n){
    var en=uiLang()==="en";
    if(key==="btn")return en?"Sheikh stations":"محطات الشيخ";
    if(key==="station")return en?("Station "+n):("المحطة "+n);
    if(key==="official")return en?"Official station":"الإذاعة الرسمية";
    return "";
  }
  function sourceLabel(u){
    var h=hostName(u);
    if(/^backup\.qurango\.net$/.test(h))return t("official");
    if(/qurango\.net$/.test(h))return "qurango.net";
    if(/quran-uni\.com$/.test(h))return "quran-uni";
    if(/zeno\.fm$/.test(h))return "zeno";
    if(/archive\.org$/.test(h))return "أرشيف";
    if(/mp3quran\.net$/.test(h))return "mp3quran";
    if(/mp3islam\.com$/.test(h))return "mp3islam";
    if(/xecod\.com$/.test(h))return "OmniRadio";
    var parts=h.replace(/^www\./,"").split(".");
    if(parts.length>2&&/^(radio|stream|stream-\d+|backup|serverkw|listen|live|cdn|audio)$/.test(parts[0]))parts=parts.slice(1);
    return parts[0]||h;
  }
  function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
  function normName(s){
    s=(s||"").replace(/\s+/g," ").trim();
    s=s.replace(/^إذاعة\s+/,"").replace(/^الشيخ\s+/,"");
    s=s.replace(/^الشيخ\s+/,"");
    s=s.replace(/\s*\d+\s*$/,"");
    s=s.replace(/[ىي]/g,"ي").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه");
    return s.trim();
  }
  var scopeSub=null;
  function hasMultiUrl(b){
    try{
      var u=JSON.parse(b.getAttribute("data-urls")||"[]");
      if(!u||!u.length)return false;
      var uniq=[];u.forEach(function(x){if(x&&uniq.indexOf(x)<0)uniq.push(x)});
      return uniq.length>1;
    }catch(e){return false}
  }
  function reciterCards(){
    var list=[].slice.call(document.querySelectorAll('.button[data-category="reciters"]')).filter(function(b){
      if((b.getAttribute("data-reciter-type")||"")!=="radio")return false;
      if(scopeSub&&b.getAttribute("data-rewaya")!==scopeSub)return false;
      return true;
    });
    // أي كارت في أي فئة عنده أكتر من مصدر: ياخد زر المحطات والبانل برضه
    [].slice.call(document.querySelectorAll('.button[data-urls]')).forEach(function(b){
      if(b.getAttribute("data-category")==="reciters")return;
      if(!hasMultiUrl(b))return;
      if(list.indexOf(b)<0)list.push(b);
    });
    [].slice.call(document.querySelectorAll('.button[data-category="rewayat-mushaf"][data-arch]')).forEach(function(b){
      if(list.indexOf(b)<0)list.push(b);
    });
    return list;
  }
  function groups(){
    var map={},order=[];
    reciterCards().forEach(function(b){
      var k=normName(b.getAttribute("data-station")||"");
      if(!k)return;
      if(!map[k]){map[k]={key:k,cards:[]};order.push(map[k])}
      map[k].cards.push(b);
    });
    return order;
  }
  function groupOf(card){
    var gs=groups();
    for(var i=0;i<gs.length;i++){if(gs[i].cards.indexOf(card)>=0)return gs[i]}
    return null;
  }
  function urlsOf(card){
    var out=[];
    try{out=JSON.parse(card.getAttribute("data-urls")||"[]")||[]}catch(e){out=[]}
    if(!out.length){var u=card.getAttribute("data-url")||"";if(u)out=[u]}
    return out;
  }
  function stationsOf(group){
    var raw=[];
    group.cards.forEach(function(c){
      urlsOf(c).forEach(function(u){
        raw.push({card:c,url:u,label:sourceLabel(u)});
      });
    });
    raw=raw.filter(function(s){return !!s.url});
    var qSeen=false;
    raw.forEach(function(s){
      if(/qurango\.net$/.test(hostName(s.url))){
        if(!qSeen){qSeen=true;s.label=t("official")}
        else s.label="qurango.net";
      }
    });
    var counts={};
    raw.forEach(function(s){counts[s.label]=(counts[s.label]||0)+1});
    var seq={};
    raw.forEach(function(s){
      if(counts[s.label]>1){
        seq[s.label]=(seq[s.label]||0)+1;
        s.label=s.label+" "+arNum(seq[s.label]);
      }
    });
    return raw;
  }
  function activeIdx(card){return parseInt(card.getAttribute("data-rs-active")||"0",10)||0}
  function keyOf(card){return normName(card&&card.getAttribute("data-station")||"")}
  function eqOf(c){return c?c.querySelector(".equalizer"):null}
  function clearIndicator(c){if(!c)return;c.classList.remove("playing","selected");var e=eqOf(c);if(e)e.style.display="none"}
  function clearMark(){isPlaying=false;if(markedCard){markedCard.classList.remove("playing");var e=eqOf(markedCard);if(e)e.style.display="none";markedCard=null}}
  function applyIndicator(){
    // الكارت الشغال ممكن يكون من «قراءات» (مش في reciterCards) — نستخدم المرجع المحفوظ مباشرة
    try{
      if(markedCard && markedCard.isConnected && !reciterCards().some(function(c){return c===markedCard})){
        markedCard.classList.add("selected");
        var em=eqOf(markedCard);
        if(isPlaying){markedCard.classList.add("playing");if(em)em.style.display="inline-block"}
        return;
      }
    }catch(e){}
    if(!markedKey)return;
    reciterCards().forEach(function(c){if(keyOf(c)!==markedKey)clearIndicator(c)});
    var gs=groups(),g=null;
    for(var i=0;i<gs.length;i++){if(gs[i].key===markedKey){g=gs[i];break}}
    if(g&&g.cards[0]){
      markedCard=g.cards[0];
      markedCard.classList.add("selected");
      var e=eqOf(markedCard);
      if(isPlaying){markedCard.classList.add("playing");if(e)e.style.display="inline-block"}
      else if(e)e.style.display="none";
    }
  }
  function markPlaying(card){
    markedKey=keyOf(card);markedCard=card||null;isPlaying=true;
    applyIndicator();
    hookAudio();
    [200,600,1200,2200].forEach(function(ms){
      setTimeout(function(){try{if(isPlaying)applyIndicator()}catch(e){}},ms);
    });
  }
  function hookAudio(){
    var a=window.mainAudio||window.audio||window.customAudioPlayer;
    if(!a||typeof a.addEventListener!=="function"||a===hookedAudio)return;
    hookedAudio=a;
    a.addEventListener("pause",clearMark);
    a.addEventListener("ended",clearMark);
    a.addEventListener("playing",function(){try{if(isPlaying)applyIndicator()}catch(e){}});
  }
  function syncChips(idx){
    if(!stripEl)return;
    [].slice.call(stripEl.querySelectorAll(".rs-chip")).forEach(function(c,i){
      if(i===idx)c.classList.add("rs-active");else c.classList.remove("rs-active");
    });
  }
  function playStation(st,group,idx){
    try{
      var card=group.cards[0];
      var name=card.getAttribute("data-ar")||card.getAttribute("data-station")||"";
      var nameEn=card.getAttribute("data-en")||name;
      card.setAttribute("data-rs-active",String(idx||0));
      // نزامن خصائص الكارت مع المصدر الشغال عشان أي مقارنة (إكولايزر/تشغيل) تلاقي تطابق
      card.setAttribute("data-current-index",String(idx||0));
      try{ if(st&&st.url) card.setAttribute("data-url",st.url); }catch(e){}
      markPlaying(card);
      // المؤشر على الكارت يظهر طول ما أي مصدر من مصادر الكارت شغال (مش المحطة ١ بس)
      try{
        [].slice.call(document.querySelectorAll(".button.playing")).forEach(function(b){
          if(b===card)return;
          b.classList.remove("playing");
          var e0=b.querySelector(".equalizer"); if(e0)e0.style.display="none";
        });
        card.classList.add("playing");
        var eq=card.querySelector(".equalizer"); if(eq)eq.style.display="inline-block";
      }catch(e){}
      syncChips(activeIdx(card));
      if(typeof window.playNewAudio==="function"){
        selfPlay=true;
        try{window.playNewAudio(st.url,name,nameEn,true)}catch(e){console.warn("rs play:",e&&e.message)}finally{selfPlay=false}
      }
    }catch(e){console.warn("rs play:",e&&e.message)}
  }

  function injectStyle(){
    if(document.getElementById("rsStyle"))return;
    var st=document.createElement("style");st.id="rsStyle";
    st.textContent=
      ".rs-hidden{display:none !important}"+
      ".rs-btn{position:absolute;left:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;"+
      "width:26px;height:26px;z-index:3;cursor:pointer;border-radius:13px;line-height:0}"+
      ".rs-btn{color:var(--theme-c2,#1565C0)}"+
      ".rs-btn svg rect{fill:rgba(var(--theme-c1-rgb,30,144,255),.12);stroke:rgba(var(--theme-c2-rgb,21,101,192),.22)}"+
      ".rs-btn:focus-visible{outline:2px solid var(--theme-c1,#1E90FF);outline-offset:1px}"+
      ".rs-btn.rs-on{box-shadow:0 0 0 2px var(--theme-c1,#1E90FF)}"+
      ".rs-strip{position:fixed;z-index:99999;box-sizing:border-box;display:grid;gap:8px;align-items:stretch;padding:8px;border-radius:16px;direction:rtl}"+
      ".rs-strip[data-theme=light]{background:linear-gradient(180deg,rgba(var(--theme-c1-rgb,30,144,255),.10),rgba(var(--theme-c1-rgb,30,144,255),.03)),#fff;"+
      "border:1px solid rgba(var(--theme-c1-rgb,30,144,255),.22);box-shadow:0 10px 30px rgba(20,40,80,.20)}"+
      ".rs-strip[data-theme=dark]{background:linear-gradient(180deg,rgba(var(--theme-c1-rgb,30,144,255),.20),rgba(var(--theme-c1-rgb,30,144,255),.06)),#1A2535;"+
      "border:1px solid rgba(255,255,255,.22);box-shadow:0 10px 30px rgba(0,0,0,.5)}"+
      ".rs-chip{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 4px;"+
      "border-radius:12px;cursor:pointer;font-family:inherit;background:none}"+
      ".rs-strip.rs-five .rs-chip{grid-column:span 2}"+
      ".rs-strip.rs-five .rs-chip:nth-child(4),.rs-strip.rs-five .rs-chip:nth-child(5){grid-column:span 3}"+
      ".rs-chip b{font-size:13.5px;font-weight:800;line-height:1.15;white-space:nowrap}"+
      ".rs-chip i{font-style:normal;font-size:10px;font-weight:600;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}"+
      ".rs-strip[data-theme=light] .rs-chip{color:#16324A;background:rgba(255,255,255,.88);border:1px solid rgba(var(--theme-c1-rgb,30,144,255),.18)}"+
      ".rs-strip[data-theme=dark] .rs-chip{color:#D8E6F2;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18)}"+
      ".rs-strip[data-theme=light] .rs-chip i{color:rgba(var(--theme-c2-rgb,21,101,192),.85)}"+
      ".rs-strip[data-theme=dark] .rs-chip i{color:rgba(255,255,255,.66)}"+
      ".rs-strip .rs-chip.rs-active{color:#fff !important;background:linear-gradient(135deg,var(--theme-c1,#1E90FF),var(--theme-c2,#1565C0)) !important;"+
      "box-shadow:0 4px 12px rgba(var(--theme-c1-rgb,30,144,255),.38);border:1px solid transparent !important}"+
      ".rs-strip .rs-chip.rs-active i{color:rgba(255,255,255,.88) !important}"+
      ".rs-arrow{position:absolute;top:-9px;width:18px;height:9px;line-height:0}"+
      ".rs-strip[data-theme=light] .rs-arrow path{fill:#fff;stroke:rgba(var(--theme-c1-rgb,30,144,255),.22)}"+
      ".rs-strip[data-theme=dark] .rs-arrow path{fill:#1A2535;stroke:rgba(255,255,255,.22)}"+
      "@media (hover:hover) and (pointer:fine){.rs-strip{pointer-events:auto}}";
    document.head.appendChild(st);
  }
  function isTouchUi(){
    try{
      if(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches)return true;
      if("ontouchstart" in window&&navigator.maxTouchPoints>0)return true;
    }catch(e){}
    return false;
  }
  var openTime=0;
  function outsideClose(ev){
    if(!stripEl)return;
    if(Date.now()-openTime<350)return;
    var t=ev&&ev.target;
    if(t&&stripEl.contains(t))return;
    if(t&&stripOwner&&stripOwner.contains(t))return;
    closeStrip();
  }
  ["pointerdown","touchstart","click"].forEach(function(t){document.addEventListener(t,outsideClose,true)});
  function detachOutside(){}
  function closeStrip(){
    detachOutside();
    if(stripEl){stripEl.remove();stripEl=null}
    if(stripOwner){var b=stripOwner.querySelector(".rs-btn");if(b)b.classList.remove("rs-on");stripOwner=null}
    clearTimeout(hideTimer);
  }
  function buildStrip(card,opt){
    injectStyle();
    var group=groupOf(card);
    if(!group){ if(opt&&opt.list&&opt.list.length) group={cards:[card]}; else return; }
    closeStrip();
    var list=(opt&&opt.list&&opt.list.length)?opt.list:stationsOf(group);
    if(list.length<((opt&&opt.list)?1:2))return;
    var cur=activeIdx(card);
    if(cur>=list.length||cur<0)cur=0;
    var strip=document.createElement("div");
    strip.className="rs-strip";strip.setAttribute("data-theme",dark()?"dark":"light");strip.setAttribute("role","menu");strip.setAttribute("data-count",String(list.length));
    if(list.length<=4)strip.style.gridTemplateColumns="repeat("+list.length+",1fr)";
    else if(list.length===5){strip.style.gridTemplateColumns="repeat(6,1fr)";strip.classList.add("rs-five")}
    else strip.style.gridTemplateColumns="repeat("+Math.ceil(list.length/2)+",1fr)";
    list.forEach(function(st,i){
      var chip=document.createElement("button");
      chip.type="button";chip.className="rs-chip"+(i===cur?" rs-active":"");chip.setAttribute("role","menuitem");
      var n=document.createElement("b");n.textContent=t("station",uiLang()==="en"?String(i+1):arNum(i+1));
      var s=document.createElement("i");s.textContent=st.label;
      chip.appendChild(n);chip.appendChild(s);
      chip.addEventListener("click",function(ev){
        ev.preventDefault();ev.stopPropagation();
        // Ctrl/Cmd + ضغط على شريحة = فتح لينك المحطة دي لوحده في تاب جديد (من غير تشغيل)
        if(ev&&(ev.ctrlKey||ev.metaKey)){
          try{ if(st&&st.url) window.open(st.url,"_blank","noopener") }catch(e){}
          return;
        }
        playStation(st,group,i);
        try{syncChips(activeIdx(card))}catch(e){}
      });
      strip.appendChild(chip);
    });
    var arrow=document.createElement("div");arrow.className="rs-arrow";
    arrow.innerHTML='<svg width="18" height="9" viewBox="0 0 18 9"><path d="M0 9 L9 0 L18 9" stroke-width="1" stroke-linejoin="round"/></svg>';
    strip.appendChild(arrow);
    document.body.appendChild(strip);
    positionStrip(strip,card,arrow);
    stripEl=strip;stripOwner=card;stripArrow=arrow;openTime=Date.now();
    var b=card.querySelector(".rs-btn");if(b)b.classList.add("rs-on");
    if(!isTouchUi()){
      strip.addEventListener("mouseenter",function(){clearTimeout(hideTimer)});
      strip.addEventListener("mouseleave",scheduleHide);
    }else{
      // لمس: البانل يفضل مفتوح لحد ما المستخدم يدوس بره (أو يختار محطة)
      openTime=Date.now();
    }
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
    b.setAttribute("aria-label",t("btn"));b.setAttribute("title",t("btn"));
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
      // على اللمس مفيش فتح بالهوفر (اللمس بيولّد pointerenter بمؤشر «mouse»)
      if(isTouchUi())return;
      clearTimeout(hideTimer);
      // لو البانل مفتوح على كارت تاني، نبنيه للكارت ده (وإلا كان بيقفل وما بيفتحش)
      if(!stripEl||stripOwner!==card)buildStrip(card);
    });
    card.addEventListener("pointerleave",function(ev){
      if(!ev||ev.pointerType!=="mouse")return;
      scheduleHide();
    });
    var prev=card.onclick;
    card.onclick=function(ev){
      if(activeIdx(card)>0){
        var g=groupOf(card);
        if(g){var list=stationsOf(g);if(list[0]){playStation(list[0],g,0);return}}
      }
      if(typeof prev==="function")return prev.call(this,ev);
    };
  }
  function undecorate(card){
    var b=card.querySelector(".rs-btn");if(b)b.remove();
    if(card.getAttribute("data-rs-pad")){card.style.removeProperty("padding-inline-end");card.removeAttribute("data-rs-pad")}
    card.style.removeProperty("position");
    if(stripOwner===card)closeStrip();
  }
  var applyRetry=null, applyTries=0;
  function retryApply(){
    if(applyRetry)return;
    applyTries=0;
    applyRetry=setInterval(function(){
      applyTries++;
      if(reciterCards().length){clearInterval(applyRetry);applyRetry=null;try{apply()}catch(e){};return}
      if(applyTries>=33){clearInterval(applyRetry);applyRetry=null}
    },300);
  }
  function apply(){
    var allCards=reciterCards();
    if(!allCards.length){retryApply();return}
    var inOpen=(window._lastActiveCategory===OPEN_CAT);
    var inRew=(window._lastActiveCategory==="rewayat");
    var actSub=document.querySelector(".quransciences-sub-btn.active");
    var sub=actSub?String(actSub.getAttribute("data-sub")||""):"";
    var notReciters=(window._lastActiveCategory!=="reciters");
    scopeSub=(notReciters&&sub.indexOf("rewaya-")===0)?sub:null;
    if(scopeSub){allCards.forEach(function(c){c.classList.remove("rs-hidden")})}
    var cards=reciterCards();
    var merge=(inOpen||!!scopeSub);
    function multiCard(g){
      if(g.cards.length>1)return true;
      if(g.cards.length!==1)return false;
      return urlsOf(g.cards[0]).length>1;
    }
    groups().forEach(function(g){
      var soloMulti=(g.cards.length===1 && urlsOf(g.cards[0]).length>1);
      if((!merge&&!soloMulti)||!multiCard(g)){
        g.cards.forEach(function(c){c.classList.remove("rs-hidden");undecorate(c)});
        return;
      }
      g.cards.forEach(function(c,i){
        if(i===0){c.classList.remove("rs-hidden");decorate(c)}
        else{c.classList.add("rs-hidden");undecorate(c)}
      });
    });
    // التلميح يتبع لغة الواجهة حتى لو اتغيرت من غير إعادة تحميل
    try{
      var lbl=t("btn");
      [].slice.call(document.querySelectorAll(".rs-btn")).forEach(function(bb){
        if(bb.getAttribute("title")!==lbl)bb.setAttribute("title",lbl);
        if(bb.getAttribute("aria-label")!==lbl)bb.setAttribute("aria-label",lbl);
      });
    }catch(e){}
    try{applyIndicator()}catch(e){}
    if(!merge){
      // البانل يقفل بس لو الكارت صاحبه بقى مخفي؛ غير كده يفضل مفتوح
      if(stripOwner && stripOwner.classList && stripOwner.classList.contains("rs-hidden")) closeStrip();
      return;
    }
    if(stripEl&&stripOwner&&stripOwner.classList.contains("rs-hidden"))closeStrip();
  }
  window.__reciterStationsApply=apply;

  var origPlay=window.playNewAudio;
  if(typeof origPlay==="function"){
    window.playNewAudio=function(src){
      var out;
      try{
        if(!selfPlay){
          var mine=false;
          groups().forEach(function(g){
            var c=g.cards[0];
            var i=activeIdx(c);
            if(i>0){
              var l=stationsOf(g);
              if(!l[i]||l[i].url!==src)c.setAttribute("data-rs-active","0");
              else mine=true;
            }
            if(i===0&&c.getAttribute("data-url")===src)mine=true;
          });
          var hit=null;
          reciterCards().forEach(function(c){if(c.getAttribute("data-url")===src)hit=c});
          if(hit){markedKey=keyOf(hit);isPlaying=true;applyIndicator()}
          else{markedKey=null;clearMark();reciterCards().forEach(clearIndicator)}
        }
      }catch(e){}
      out=origPlay.apply(this,arguments);
      try{setTimeout(apply,350)}catch(e){}
      return out;
    };
  }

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

  try{hookAudio()}catch(e){}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(apply,300)});
  else setTimeout(apply,300);

  // واجهة للاستخدام من بره: نفس البانل بالحرف، الفرق البيانات بس.
  window.__rsStrip = function (card, list, opts) {
    buildStrip(card, { list: list, stayOpen: !!(opts && opts.stayOpen) });
  };
  window.__rsStripClose = closeStrip;
  window.__rsStripOpenFor = function (card) { return !!(stripEl && stripOwner === card); };
  // البانل مثبت بإحداثيات الشاشة — مع أي scroll نعيد تموضعه جنب كارتـه بدل ما يقفل
  window.addEventListener("scroll", function () {
    if (stripEl && stripOwner) { try { positionStrip(stripEl, stripOwner, stripArrow) } catch (e) {} }
  }, { passive: true });

  // لغة الواجهة: تلميح زرار المحطات وعناوين البانل يتبعوا التغيير من غير إعادة تحميل
  function relabelLive(){
    try{
      var lbl=t("btn");
      [].slice.call(document.querySelectorAll(".rs-btn")).forEach(function(bb){
        if(bb.getAttribute("title")!==lbl)bb.setAttribute("title",lbl);
        if(bb.getAttribute("aria-label")!==lbl)bb.setAttribute("aria-label",lbl);
      });
    }catch(e){}
    try{
      if(stripEl && stripOwner){ var owner=stripOwner; closeStrip(); buildStrip(owner); }
    }catch(e){}
  }
  window.__rsRelabel = relabelLive;
  (function hookLangLive(){
    try{
      if(window.__rsLangHooked) return;
      window.__rsLangHooked = true;
      var origToggle = window.toggleLanguage;
      if(typeof origToggle === "function"){
        window.toggleLanguage = function(){ var r = origToggle.apply(this, arguments); try{ relabelLive() }catch(e){} return r; };
      }
      var origApply = window.__siteLangApply;
      if(typeof origApply === "function"){
        window.__siteLangApply = function(){ var r = origApply.apply(this, arguments); try{ relabelLive() }catch(e){} return r; };
      }
    }catch(e){}
  })();

})();
