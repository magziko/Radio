/* ترتيب أزواج ورش — في تبويب «روايات» › ورش بس.
   كل كارت قديم («إذاعة الشيخ …») بيتحط بعد كارت الروايات الجديد بتاع نفس الشيخ.
   أي فلتر/تبويب تاني ما بيتأثرش: الكروت بترجع لمكانها الأصلي في الحاوية بتاعتها. */
(function(){
  "use strict";
  if(window.__rsWarshOrderInit)return;
  window.__rsWarshOrderInit=true;

  var PAIRS=[
    ["إذاعة الشيخ ابراهيم الدوسري (ورش)","إذاعة الشيخ إبراهيم الدوسري"],
    ["إذاعة الشيخ عمر القزابري (ورش)","إذاعة الشيخ عمر القزابري"]
  ];
  var moved=[];

  function sel(cat,name){
    return '.button[data-category="'+cat+'"][data-station="'+String(name).replace(/"/g,'\\"')+'"]';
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

  var curSub=null;
  function sync(){ if(curSub==="rewaya-warsh"){applyWarsh()}else{restore()} }
  window.__rsWarshOrder=function(sub){curSub=sub||null;sync()};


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
    curSub=(sub==="rewaya-warsh"&&vis)?"rewaya-warsh":null;
    if(sub&&sub.indexOf("rewaya-")===0)ensureReciters();
    sync();
  }
  document.addEventListener("click",function(){setTimeout(tick,80)},true);
  document.addEventListener("keyup",function(){setTimeout(tick,80)},true);

  var oSub=window.filterQuranSciencesSub;
  if(typeof oSub==="function"){
    window.filterQuranSciencesSub=function(sub){
      var r=oSub.apply(this,arguments);
      try{window.__rsWarshOrder(sub)}catch(e){}
      return r;
    };
  }
  var oFilter=window.filterStations;
  if(typeof oFilter==="function"){
    window.filterStations=function(cat){
      if(cat!=="rewayat"){curSub=null;try{restore()}catch(e){}}
      var r=oFilter.apply(this,arguments);
      try{if(cat==="rewayat"&&curSub==="rewaya-warsh")sync()}catch(e){}
      return r;
    };
  }
})();
