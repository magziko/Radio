/* station flags — small SVG flag on country station cards, sprite is inline in index.html */
(function(){
  'use strict';
  var MAP = {"إذاعة القرآن الكريم القاهرة FM 98.2":"eg","إذاعة القرآن الكريم المنصورة":"eg","إذاعة القرآن الكريم نابلس ❤️ فــلــســطــيــن":"ps","إذاعة الغد قرآن كريم رام الله ❤️ فــلــســطــيــن":"ps","اذاعة القران الكريم مكة":"sa","اذاعة القران الكريم الرياض":"sa","اذاعة القرآن الكريم الحرم المكي":"sa","إذاعة القرآن الكريم - ترتيل، السعودية":"sa","إذاعة القرآن الكريم - قطر (الدوحة 103.4)":"qa","إذاعة القرآن الكريم 2 - قطر (106 FM)":"qa","إذاعة القرآن الكريم عمان":"om","إذاعة القرآن الكريم البحرين":"bh","إذاعة القرآن الكريم الكويت":"kw","إذاعة القرآن الكريم الشارقة":"ae","إذاعة القران الكريم الفجيرة":"ae","إذاعة القرآن الكريم دبي":"ae","القرآن الكريم الأردنية":"jo","إذاعة القرآن الكريم 93.3 بيروت":"lb","إذاعة القرآن الكريم الجزائر":"dz","زوارة القرآن 103.7 FM ليبيا":"ly","إذاعة القرآن الكريم - المنير، ليبيا":"ly","إذاعة القرآن الكريم من تونس":"tn","Adwaa FM 2 Quran Morocco":"ma","Radio Al Firdaus Quran South Africa":"za","Sauti Ya Quran FM Tanzania":"tz","Quran Heerenveen 24/7 - Netherlands":"nl","Kur'an-ı Kerim Radyo - Türkiye (106.4)":"tr","Al-Quran FM 89.1 Brunei":"bn","إذاعة القرآن الكريم - إندونيسيا (إنداه سيار)":"id","Quran for the Heart San Francisco CA, US":"us","صوت القرآن 93.4 ایف ایم - پاکستان":"pk","Quran.uz radio Uzbekistan":"uz","إذاعة القرآن الكريم – قطر":"qa","River Nile Radio":"eg","إذاعة القرآن الكريم - الحسنى (جنوب أفريقيا)":"za","إذاعة القرآن الكريم - الصومال":"so","إذاعة القرآن الكريم - السنغال":"sn","إذاعة القرآن الكريم - تركيا (ديانت)":"tr","কুরআন রেডিও - বাংলাদেশ (বাংলা অনুবাদ)":"bd","إذاعة القرآن الكريم - بنغلاديش":"bd","radio-muslim-am-1467":"id","إذاعة القرآن الكريم - أوّاب (القاهرة)":"eg"};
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

/* translation cards: the same slot as the flag, but the language's two letters (EN, FR, DE…) */
(function(){
  'use strict';
  var MAP = {
    'ترجمة معاني القرآن باللغة الأوردية - المنشاوي':'UR',
    'القرآن باللغة الأوردية - عبدالرحمن و سعود الشريم':'UR',
    'ترجمة معاني القرآن باللغة الفرنسية - على الحذيفى':'FR',
    'المختصر في تفسير القرآن الكريم باللغة الفرنسية':'FR',
    'ترجمة معاني القرآن باللغة البرتغالية - على الحذيفى':'PT',
    'ترجمة معاني القرآن باللغة المجرية على الحذيفى':'HU',
    'ترجمة معاني القرآن باللغة التركية - سعد الغامدى':'TR',
    'ترجمة معاني القرآن باللغة الكردية - سعد الغامدى':'KU',
    'ترجمة معاني القرآن باللغة الأسبانية':'ES',
    'ترجمة معاني القرآن باللغة الفارسية - سعد الغامدى':'FA',
    'ترجمه معانی قرآن به زبان فارسی - اهل قرآن':'FA',
    'ترجمة معاني القرآن باللغة الإنجليزية - عبدالله بصفر':'EN',
    'Përkthimi i kuptimeve të Kur\'anit në gjuhën shqipe – Abdullah Basfar':'SQ',
    'Μετάφραση των σημασιών του Κορανίου στα ελληνικά – Τζιχάντ Χαλίλ':'EL',
    'Asuqel n inumak n Leqran ɣer tutlayt tamaziɣt – Jihadi Al-Hussein':'BER',
    'Übersetzung der Bedeutungen des Korans ins Deutsche':'DE',
    'Перевод смыслов Корана на русский язык':'RU',
    '将《古兰经》的含义翻译成中文':'ZH',
    'Koran-Übersetzung Radio - Deutsch':'DE',
    'Kur\'an-ı Kerim Radyo - Türkçe':'TR',
    'المختصر في تفسير القرآن الكريم باللغة القيرقيزية':'KY',
    'المختصر في تفسير القرآن الكريم باللغة الهوساوية':'HA',
    'صوت القرآن 93.4 ایف ایم - پاکستان':'UR','Kur\'an-ı Kerim Radyo - Türkiye (106.4)':'TR','কুরআন রেডিও - বাংলাদেশ (বাংলা অনুবাদ)':'BN'
  };
  var KEYS = [
    ['أوردي|اردو|urdu','UR'],['فرنسي|français|francais','FR'],['برتغالي|português|portugues','PT'],
    ['مجري|macar','HU'],['تركي|türkçe|turkce','TR'],['كردي|kurd','KU'],['أسباني|اسباني|español|espanol','ES'],
    ['فارسي|farsi|persian','FA'],['إنجليزي|انجليزي|english','EN'],['ألباني|shqipe|alban','SQ'],
    ['يوناني|ελληνικά','EL'],['أمازيغي|tamaziɣt|tamazight|berber','BER'],['ألماني|deutsch|german','DE'],
    ['روسي|русский|russian','RU'],['صيني|中文|chinese','ZH'],['قيرقيزي|kyrgyz','KY'],['هوساوي|hausa','HA'],
    ['بنغالي|bengali','BN'],['سواحيلي|swahili','SW'],['هندي|hindi','HI'],['تاميلي|tamil','TA'],
    ['أمهر|amharic','AM'],['ياباني|japanese','JA'],['كوري|korean','KO'],['تايلاند|thai','TH'],
    ['سندي|sindhi','SD'],['ملايو|malay','MS'],['إندونيسي|اندونيسي|indones','ID'],['تتاري|tatar','TT'],
    ['هولندي|dutch','NL'],['إيطالي|italian','IT'],['بوسني|bosnian','BS'],['أذري|azer','AZ'],['كازاخ|kazakh','KK']
  ];
  function codeFor(name){
    if (MAP[name]) return MAP[name];
    for (var i = 0; i < KEYS.length; i++) {
      if (new RegExp(KEYS[i][0], 'i').test(name)) return KEYS[i][1];
    }
    return null;
  }
  var FLAG = {EN:'us',UR:'pk',BS:'ba',FR:'fr',PT:'pt',HU:'hu',TR:'tr',ES:'es',FA:'ir',SQ:'al',DE:'de',RU:'ru',ZH:'cn',KY:'kg',BN:'bd',EL:'el'};
  var SVGNS = 'http://www.w3.org/2000/svg';
  function inject(){
    var cards = document.querySelectorAll('button[data-category="Translation"]');
    for (var i = 0; i < cards.length; i++) {
      var b = cards[i];
      if (b.querySelector('.station-lang-col')) continue;
      var name = b.getAttribute('data-station') || '';
      var code = codeFor(name);
      if (!code) continue;
      var plain = b.querySelector('.station-flag');
      if (plain) plain.parentNode.removeChild(plain);
      var col = document.createElement('span');
      col.className = 'station-lang-col';
      var cc = FLAG[code];
      if (cc) {
        var svg = document.createElementNS(SVGNS, 'svg');
        svg.setAttribute('class', 'station-flag');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        var use = document.createElementNS(SVGNS, 'use');
        use.setAttribute('href', '#sf-' + cc);
        use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#sf-' + cc);
        svg.appendChild(use);
        col.appendChild(svg);
      }
      var sp = document.createElement('span');
      sp.className = 'station-lang';
      sp.textContent = code;
      col.appendChild(sp);
      b.appendChild(col);
      b.classList.add('has-lang');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
  window.addEventListener('load', inject);
  try {
    var obs = new MutationObserver(function(muts){
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) { inject(); return; }
      }
    });
    document.addEventListener('DOMContentLoaded', function(){ obs.observe(document.body, { childList: true, subtree: true }); });
  } catch (e) {}
})();
