/* ترتيب أزواج ورش + تجميع كروت الشيخ في تبويب «روايات».
   - في تبويب روايات بس: الكروت المرقّمة (2/3/4…) بتتخفي، وبيظهر كارت واحد لكل شيخ
     وعليه زر «محطات الشيخ» بيفتح كل محطاته.
   - أي تبويب/فلتر تاني ما بيتأثرش: كل حاجة بترجع زي ما كانت. */
(function(){
  "use strict";
  if(window.__rsWarshOrderInit)return;
  window.__rsWarshOrderInit=true;

  var PAIRS=[
    ["إذاعة الشيخ ابراهيم الدوسري (ورش)","إذاعة الشيخ إبراهيم الدوسري"],
    ["إذاعة الشيخ عمر القزابري (ورش)","إذاعة الشيخ عمر القزابري"]
  ];
  var moved=[];
  var hidden=[];
  var madeButtons=[];
  var stripEl=null, stripOwner=null;

  var BTN_SVG='<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" focusable="false">'+
    '<rect x="1" y="1" width="46" height="46" rx="13" stroke-width="1.5"></rect>'+
    '<circle cx="24" cy="28" r="3.2" fill="currentColor"></circle>'+
    '<path d="M17.8 21.6a8.8 8.8 0 0 0 0 12.8M30.2 21.6a8.8 8.8 0 0 1 0 12.8M14 17.8a13.6 13.6 0 0 0 0 20.4M34 17.8a13.6 13.6 0 0 1 0 20.4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"></path>'+
    '</svg>';

  function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
  function dark(){return document.body.classList.contains("dark-mode")}
  function baseName(n){return String(n||"").replace(/\s*\d+\s*$/,"").trim()}
  function hostName(u){try{return new URL(u).hostname}catch(e){return ""}}
  function sourceLabel(u){
    var h=hostName(u);
    if(/^backup\.qurango\.net$/.test(h))return "الإذاعة الرسمية";
    if(/qurango\.net$/.test(h))return "qurango.net";
    if(/quran-uni\.com$/.test(h))return "quran-uni";
    if(/zeno\.fm$/.test(h))return "zeno";
    if(/archive\.org$/.test(h))return "أرشيف";
    if(/mp3quran\.net$/.test(h))return "mp3quran";
    if(/mp3islam\.com$/.test(h))return "mp3islam";
    if(/xecod\.com$/.test(h))return "OmniRadio";
    var parts=h.replace(/^www\./,"").split(".");
    return parts[0]||h;
  }
  function injectStyle(){
    if(document.getElementById("rsvStyle"))return;
    var st=document.createElement("style");st.id="rsvStyle";
    st.textContent=
      ".rsv-btn{position:absolute;left:8px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;gap:3px;min-width:26px;height:26px;padding:0 5px 0 3px;z-index:3;cursor:pointer;border-radius:13px;line-height:0;color:#1565C0}"+
      "body.dark-mode .rsv-btn{color:#D8E6F2}"+
      ".rsv-btn svg{width:20px;height:20px;flex:0 0 20px}"+
      ".rsv-btn svg rect{fill:rgba(30,144,255,.12);stroke:rgba(21,101,192,.22)}"+
      "body.dark-mode .rsv-btn svg rect{fill:rgba(255,255,255,.10);stroke:rgba(255,255,255,.24)}"+
      ".rsv-btn .rsv-n{display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-family:Cairo,system-ui,sans-serif;font-size:13px;font-weight:800;line-height:1;min-width:11px}"+
      ".rsv-strip{position:fixed;z-index:99999;box-sizing:border-box;display:grid;gap:8px;padding:8px;border-radius:16px;direction:rtl;min-width:280px;background:#fff;border:1px solid rgba(30,144,255,.22);box-shadow:0 10px 30px rgba(20,40,80,.20)}"+
      "body.dark-mode .rsv-strip{background:#1A2535;border:1px solid rgba(255,255,255,.22);box-shadow:0 10px 30px rgba(0,0,0,.5)}"+
      ".rsv-chip{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 6px;border-radius:12px;cursor:pointer;font-family:inherit;background:none;border:1px solid rgba(30,144,255,.18);color:#16324A}"+
      "body.dark-mode .rsv-chip{color:#D8E6F2;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18)}"+
      ".rsv-chip b{font-size:13.5px;font-weight:800;line-height:1.15;white-space:nowrap}"+
      ".rsv-chip i{font-style:normal;font-size:10px;font-weight:600;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}";
    document.head.appendChild(st);
  }
  function closeStrip(){ if(stripEl){stripEl.remove();stripEl=null} stripOwner=null }

  function stationsOf(cards){
    var raw=cards.map(function(c){return {card:c,url:c.getAttribute("data-url")||"",label:sourceLabel(c.getAttribute("data-url")||"")}}).filter(function(s){return !!s.url});
    var qSeen=false;
    raw.forEach(function(s){
      if(/qurango\.net$/.test(hostName(s.url))){ if(!qSeen){qSeen=true;s.label="الإذاعة الرسمية"} else s.label="qurango.net" }
    });
    var counts={};raw.forEach(function(s){counts[s.label]=(counts[s.label]||0)+1});
    var seq={};
    raw.forEach(function(s){ if(counts[s.label]>1){seq[s.label]=(seq[s.label]||0)+1;s.label=s.label+" "+arNum(seq[s.label])} });
    return raw;
  }
  function openStrip(card,cards,btn){
    closeStrip();
    var list=stationsOf(cards);
    if(!list.length)return;
    var s=document.createElement("div");
    s.className="rsv-strip";
    var w=Math.max(280,Math.round(card.getBoundingClientRect().width));
    s.style.width=w+"px";
    var r=card.getBoundingClientRect();
    var left=Math.round(r.left+r.width/2-w/2);
    if(left<8)left=8;
    if(left+w>window.innerWidth-8)left=window.innerWidth-8-w;
    s.style.left=left+"px";
    s.style.top=Math.round(r.bottom+10)+"px";
    list.forEach(function(st,i){
      var chip=document.createElement("button");
      chip.type="button";chip.className="rsv-chip";
      var n=document.createElement("b");n.textContent="المحطة "+arNum(i+1);
      var l=document.createElement("i");l.textContent=st.label;
      chip.appendChild(n);chip.appendChild(l);
      chip.addEventListener("click",function(ev){
        ev.preventDefault();ev.stopPropagation();
        try{
          var nm=card.getAttribute("data-ar")||card.getAttribute("data-station")||"";
          var en=card.getAttribute("data-en")||nm;
          if(typeof window.playNewAudio==="function")window.playNewAudio(st.url,nm,en,true);
        }catch(e){}
        closeStrip();
      });
      s.appendChild(chip);
    });
    document.body.appendChild(s);
    stripEl=s;stripOwner=card;
    setTimeout(function(){
      document.addEventListener("click",function onDoc(ev){
        if(stripEl&&!stripEl.contains(ev.target)&&(!btn||!btn.contains(ev.target))){closeStrip();document.removeEventListener("click",onDoc,true)}
      },true);
    },0);
  }

  function attachButton(card,cards){
    if(card.querySelector(".rsv-btn"))return;
    injectStyle();
    card.style.position="relative";
    if(!card.getAttribute("data-rsv-pad")){card.setAttribute("data-rsv-pad","1");card.style.paddingInlineEnd="56px"}
    var b=document.createElement("span");
    b.className="rsv-btn";b.setAttribute("role","button");b.tabIndex=0;
    b.setAttribute("aria-label","محطات الشيخ");b.setAttribute("title","محطات الشيخ");
    b.innerHTML=BTN_SVG+'<i class="rsv-n">'+arNum(cards.length)+'</i>';
    b.addEventListener("click",function(ev){
      ev.preventDefault();ev.stopPropagation();
      if(stripEl&&stripOwner===card){closeStrip();return}
      openStrip(card,cards,b);
    });
    card.appendChild(b);
    madeButtons.push({card:card,btn:b});
  }
  function restoreGroups(){
    hidden.forEach(function(c){c.style.display="";c.removeAttribute("data-rsv-hidden")});
    hidden=[];
    madeButtons.forEach(function(m){try{m.btn.remove()}catch(e){}try{m.card.style.paddingInlineEnd=""}catch(e){}try{m.card.removeAttribute("data-rsv-pad")}catch(e){}});
    madeButtons=[];
    closeStrip();
  }
  function groupRewayat(){
    restoreGroups();
    var act=document.querySelector(".quransciences-sub-btn.active");
    var sub=act?act.getAttribute("data-sub"):null;
    if(!sub||sub.indexOf("rewaya-")!==0)return;
    var cards=[].slice.call(document.querySelectorAll('.button[data-category="reciters"]')).filter(function(b){
      return b.getAttribute("data-rewaya")===sub && b.getBoundingClientRect().height>0;
    });
    var map={},order=[];
    cards.forEach(function(c){
      var k=baseName(c.getAttribute("data-station"));
      if(!k)return;
      if(!map[k]){map[k]=[];order.push(k)}
      map[k].push(c);
    });
    order.forEach(function(k){
      var g=map[k];
      if(g.length<2)return;
      g.slice(1).forEach(function(c){c.setAttribute("data-rsv-hidden","1");c.style.display="none";hidden.push(c)});
      attachButton(g[0],g);
    });
  }

  function restore(){
    for(var i=moved.length-1;i>=0;i--){
      var m=moved[i];
      try{
        var h=m.home;
        if(h&&h.parentNode){
          var before=(h.next&&h.next.parentNode===h.parentNode)?h.next:null;
          h.parentNode.insertBefore(m.el,before);
        }
      }catch(e){}
    }
    moved=[];
  }
  function applyWarsh(){
    restore();
    for(var i=0;i<PAIRS.length;i++){
      var n=document.querySelector(sel("rewayat",PAIRS[i][0]));
      var o=document.querySelector(sel("reciters",PAIRS[i][1]));
      if(!n||!o||!n.parentNode)continue;
      moved.push({el:o,home:{parentNode:o.parentNode,next:o.nextSibling}});
      n.parentNode.insertBefore(o,n.nextSibling);
    }
  }
  function sel(cat,name){return '.button[data-category="'+cat+'"][data-station="'+String(name).replace(/"/g,'\\"')+'"]'}

  var curSub=null;
  var loading=false;
  function ensureReciters(){
    if(loading)return;
    if(document.querySelectorAll('.button[data-category="reciters"]').length)return;
    if(typeof window.__loadStations!=="function")return;
    loading=true;
    try{
      window.__loadStations(["reciters"]).then(function(){
        setTimeout(function(){
          loading=false;
          var act=document.querySelector(".quransciences-sub-btn.active");
          if(act&&String(act.getAttribute("data-sub")||"").indexOf("rewaya-")===0){try{act.click()}catch(e){}}
        },80);
      },function(){loading=false});
    }catch(e){loading=false}
  }
  function tick(){
    var act=document.querySelector(".quransciences-sub-btn.active");
    var sub=act?act.getAttribute("data-sub"):null;
    var rw=document.querySelector('.button[data-category="rewayat"]');
    var vis=rw&&rw.getBoundingClientRect().height>0;
    curSub=(sub&&vis)?sub:null;
    if(sub&&sub.indexOf("rewaya-")===0)ensureReciters();
    if(curSub==="rewaya-warsh"){applyWarsh()}else{restore()}
    if(curSub){groupRewayat()}else{restoreGroups()}
  }
  document.addEventListener("click",function(){setTimeout(tick,90)},true);
  document.addEventListener("keyup",function(){setTimeout(tick,90)},true);

  var oSub=window.filterQuranSciencesSub;
  if(typeof oSub==="function"){
    window.filterQuranSciencesSub=function(sub){
      var r=oSub.apply(this,arguments);
      try{setTimeout(tick,60)}catch(e){}
      return r;
    };
  }
  var oFilter=window.filterStations;
  if(typeof oFilter==="function"){
    window.filterStations=function(cat){
      if(cat!=="rewayat"){curSub=null;try{restore();restoreGroups()}catch(e){}}
      var r=oFilter.apply(this,arguments);
      try{if(cat==="rewayat")setTimeout(tick,60)}catch(e){}
      return r;
    };
  }
})();
