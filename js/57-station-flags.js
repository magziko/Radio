/* station flags — small SVG flag on country station cards, sprite is inline in index.html */
(function(){
  'use strict';
  var MAP = {"إذاعة القرآن الكريم القاهرة FM 98.2":"eg","إذاعة القرآن الكريم المنصورة":"eg","إذاعة القرآن الكريم نابلس ❤️ فــلــســطــيــن":"ps","إذاعة الغد قرآن كريم رام الله ❤️ فــلــســطــيــن":"ps","اذاعة القران الكريم مكة":"sa","اذاعة القران الكريم الرياض":"sa","اذاعة القرآن الكريم الحرم المكي":"sa","إذاعة القرآن الكريم - ترتيل، السعودية":"sa","إذاعة القرآن الكريم - قطر (الدوحة 103.4)":"qa","إذاعة القرآن الكريم 2 - قطر (106 FM)":"qa","إذاعة القرآن الكريم عمان":"om","إذاعة القرآن الكريم البحرين":"bh","إذاعة القرآن الكريم الكويت":"kw","إذاعة القرآن الكريم الشارقة":"ae","إذاعة القران الكريم الفجيرة":"ae","إذاعة القرآن الكريم دبي":"ae","القرآن الكريم الأردنية":"jo","إذاعة القرآن الكريم 93.3 بيروت":"lb","إذاعة القرآن الكريم الجزائر":"dz","زوارة القرآن 103.7 FM ليبيا":"ly","إذاعة القرآن الكريم - المنير، ليبيا":"ly","إذاعة القرآن الكريم من تونس":"tn","Adwaa FM 2 Quran Morocco":"ma","Radio Al Firdaus Quran South Africa":"za","Sauti Ya Quran FM Tanzania":"tz","Quran Heerenveen 24/7 - Netherlands":"nl","إذاعة القرآن الكريم - تركيا":"tr","Al-Quran FM 89.1 Brunei":"bn","Radio Sayang Quran Indonesia":"id","إذاعة القرآن الكريم - إندونيسيا (إنداه سيار)":"id","Quran for the Heart San Francisco CA, US":"us","Saut-ul-Quran 93.4 FM Pakistan":"pk","Quran.uz radio Uzbekistan":"uz","إذاعة القرآن الكريم – قطر":"qa","River Nile Radio":"eg","إذاعة القرآن الكريم - الحسنى (جنوب أفريقيا)":"za","إذاعة القرآن الكريم - الصومال":"so","إذاعة القرآن الكريم - السنغال":"sn","إذاعة القرآن الكريم - تركيا (ديانت)":"tr","إذاعة القرآن الكريم - بنغلاديش (ترجمة بنغالية)":"bd","إذاعة القرآن الكريم - بنغلاديش":"bd","إذاعة القرآن الكريم - أوّاب (القاهرة)":"eg"};
  var NS = 'http://www.w3.org/2000/svg';
  function inject(root){
    var btns = (root || document).querySelectorAll('.button[data-station]:not([data-flag-done])');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute('data-flag-done', '1');
      var code = MAP[b.getAttribute('data-station')];
      if (!code) continue;
      if (b.querySelector('.station-flag')) continue;
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'station-flag');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      var use = document.createElementNS(NS, 'use');
      use.setAttribute('href', '#sf-' + code);
      use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#sf-' + code);
      svg.appendChild(use);
      b.appendChild(svg);
      b.classList.add('has-flag');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ inject(); });
  else inject();
  window.addEventListener('load', function(){ inject(); });
  try {
    var obs = new MutationObserver(function(muts){
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) { inject(); return; }
      }
    });
    document.addEventListener('DOMContentLoaded', function(){
      obs.observe(document.body, { childList: true, subtree: true });
    });
  } catch (e) {}
})();
