/* ترتيب أزواج ورش + تحميل كروت القراء عند الحاجة في تبويب «روايات».
   التجميع وعرض كارت واحد لكل شيخ بيحصل في js/58-reciter-stations.js نفسه (نفس كود تبويب قراء). */
(function(){
  "use strict";
  if(window.__rsWarshOrderInit)return;
  window.__rsWarshOrderInit=true;

  var PAIRS=[
    ["إذاعة الشيخ ابراهيم الدوسري (ورش)","إذاعة الشيخ إبراهيم الدوسري"],
    ["إذاعة الشيخ عمر القزابري (ورش)","إذاعة الشيخ عمر القزابري"]
  ];
  var moved=[];

  function sel(cat,name){return '.button[data-category="'+cat+'"][data-station="'+String(name).replace(/"/g,'\\"')+'"]'}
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
          [150,500,1000,1800].forEach(function(ms){
            setTimeout(function(){try{if(typeof window.__reciterStationsApply==="function")window.__reciterStationsApply()}catch(e){}},ms);
          });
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
    if(curSub&&typeof window.__reciterStationsApply==="function"){try{window.__reciterStationsApply()}catch(e){}}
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
      if(cat!=="rewayat"){curSub=null;try{restore()}catch(e){}}
      var r=oFilter.apply(this,arguments);
      try{if(cat==="rewayat")setTimeout(tick,60)}catch(e){}
      return r;
    };
  }
})();
