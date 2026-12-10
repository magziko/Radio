// ===== بيانات المحطات والروابط (تم فصلها من index.html) =====
// ملف النواة: كل المصفوفات ما عدا scholarsStations و recitersStations (اتنقلوا لملفات منفصلة بتتحمّل عند الحاجة).
// لازم يتحمّل قبل أي كود بيستخدم أي مصفوفة منها (محمّل مبكرًا في index.html).

// مصفوفتا الشيوخ والقراء بتتحمّلان عند أول فتح لتبويبهما (أو عند البحث/عرض الكل):
// stations-scholars.js و stations-reciters.js. لحد ما يتحمّلوا القيمة null، فأي كود بيستخدمهم لازم يتحقق الأول.
var scholarsStations = null;
var recitersStations = null;

// ----- radioStations -----
var radioStations = [
    { url: 'https://backup.qurango.net/radio/tarateel', name: 'Ma إذاعة القرآن الكريم' },

{
    name: 'السيرة النبوية المشرفة',
    urls: [
        'https://backup.qurango.net/radio/almukhtasar_fi_alsiyra',
        'https://backup.qurango.net/radio/fi_zilal_alsiyra'
    ]
},
{
    name: 'إذاعة القراء والتلاوات',
    urls: [
        'https://stream.zeno.fm/awkn71iarz0vv',
        'https://stream.zeno.fm/bg2j1n5ntltuv'
    ]
},

{
    name: 'الحديث النبوى الشريف',
    urls: [
    "https://archive.org/download/salawat-radio-combined/Salawat_Radio_combined.mp3",
    "https://archive.org/download/salawat-radio-combined/Salawat-by-archive-date.mp3",
    "https://archive.org/download/salawat-radio-combined/Salawat-newest-first.mp3",
        'https://backup.qurango.net/radio/saheh-bokharee',
    'https://backup.qurango.net/radio/saheh-muslim',
    'https://s4.radio.co/s5a0c81b0f/listen',

    "https://archive.org/download/mix-92m-25s/mix_92m25s%20%28%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%29.mp3",
    "https://archive.org/download/20260108_20260108_2016/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20.mp3",
    "https://archive.org/download/mix-18m-41s/%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20mix_18m41s.mp3",
    "https://archive.org/download/mix-84m-28s-joiner/mix_84m28s%20%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%20%D9%84%D9%86%D8%A8%D9%8Ajoiner.mp3"
  ]
},

{
    name: 'إذاعة القرآن الكريم - متنوع',
    urls: [
        'https://backup.qurango.net/radio/mix',
        'https://streaming.radio.co/s596b42805/listen',
        'https://stream.radiojar.com/8s5u5tpdtwzuv',
        'https://islamicbulletin.site:8108/stream',
        'https://islamicbulletin.site:8076/stream'
    ]
},

{
    name: 'اذاعة سير الأنبياء والصحابة',
    urls: [
        'https://backup.qurango.net/radio/sahabah',
        'https://backup.qurango.net/radio/alanbiya'
    ]
},

    {
        name: 'إذاعة الشيخ',
        urls: [
            'https://stream.zeno.fm/zorvpgdqfzbuv/',
            'https://stream.zeno.fm/w7mny9qncn0vv',
            'https://stream.zeno.fm/wawdmw6pjuzvv'
        ]
    }

];

// ----- quranRadioStations -----
const quranRadioStations = [
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم القاهرة FM 98.2",
    "ar": "إذاعة القرآن الكريم - القاهرة (98.2)",
    "en": "Holy Quran Radio - Cairo (98.2)",
    "url": "https://stream.radiojar.com/8s5u5tpdtwzuv"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم المنصورة",
    "ar": "إذاعة القرآن الكريم المنصورة",
    "en": "Mansoura Quran Radio",
    "hasFlag": false,
    "urls": ["https://stream.zeno.fm/awkn71iarz0vv"],
    "url": "https://stream.zeno.fm/awkn71iarz0vv",
    "pdfUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/2"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم نابلس ❤️ فــلــســطــيــن",
    "ar": "إذاعة القرآن الكريم - نابلس (96.9) ❤️",
    "en": "Holy Quran Radio - Nablus (96.9) ❤️",
    "url": "https://islamicbulletin.site:8108/stream"
  },
{
    "category": "Radio",
    "station": "إذاعة الغد قرآن كريم رام الله ❤️ فــلــســطــيــن",
    "ar": "إذاعة القرآن الكريم - رام الله (88.4) ❤️",
    "en": "Holy Quran Radio - Ramallah (88.4) ❤️",
    "url": "https://sawtelghad.org:8888/;"
  },
{
    "category": "Radio",
    "station": "اذاعة القران الكريم مكة",
    "ar": "اذاعة القران الكريم مكة",
    "en": "Makkah Quran Radio",
    "url": "https://stream.radiojar.com/4wqre23fytzuv"
  },
{
    "category": "Radio",
    "station": "اذاعة القران الكريم الرياض",
    "ar": "إذاعة القرآن الكريم - الرياض (100.0)",
    "en": "Holy Quran Radio - Riyadh (100.0)",
    "url": "http://stream.radiojar.com/0tpy1h0kxtzuv"
  },
{
    "category": "Radio",
    "station": "اذاعة القرآن الكريم الحرم المكي",
    "ar": "اذاعة القرآن الكريم الحرم المكي",
    "en": "Makkah Quran Radio",
    "url": "https://r7.tarat.com:8004/stream?type=http&nocache=129"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم - ترتيل، السعودية",
    "ar": "إذاعة القرآن الكريم - ترتيل، السعودية",
    "en": "Holy Quran Radio - Tartil, Saudi Arabia",
    "url": "https://live.trtel.vip/live"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم - قطر (الدوحة 103.4)",
    "ar": "إذاعة القرآن الكريم - قطر (الدوحة 103.4)",
    "en": "Qatar Holy Quran Radio 1 (103.4 FM, Doha)",
    "url": "https://live.kwikmotion.com/qmcquranradiolive/quranradio/playlist.m3u8"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم 2 - قطر (106 FM)",
    "ar": "إذاعة القرآن الكريم 2 - قطر (106 FM)",
    "en": "Qatar Holy Quran Radio 2 (106 FM)",
    "url": "https://live.kwikmotion.com/qmcquranradio2live/quranradio2/playlist.m3u8"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم عمان",
    "ar": "إذاعة القرآن الكريم - سلطنة عمان (93.3)",
    "en": "Holy Quran Radio - Sultanate of Oman (93.3)",
    "url": "https://partrdo.mangomolo.com/quranrdo.mp3"
  },
{
  "category": "Radio",
  "station": "إذاعة القرآن الكريم البحرين",
  "ar": "إذاعة القرآن الكريم - البحرين (106.1)",
  "en": "Holy Quran Radio - Bahrain (106.1)",
  "url": "https://5c7b683162943.streamlock.net/live/ngrp:radio-106-1_all/playlist.m3u8"
},
{
  "category": "Radio",
  "station": "إذاعة القرآن الكريم الكويت",
  "ar": "إذاعة القرآن الكريم - الكويت (105.1)",
  "en": "Holy Quran Radio - Kuwait (105.1)",
  "url": "https://kwtkrdota.cdn.mangomolo.com/qrrdo/qrrdo.stream_aac/chunklist.m3u8"
},
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم الشارقة",
    "ar": "إذاعة القرآن الكريم - الشارقة (102.7)",
    "en": "Holy Quran Radio - Sharjah (102.7)",
    "url": "https://l3.itworkscdn.net/smcquranlive/quranradiolive/icecast.audio"
  },
{
    "category": "Radio",
    "station": "إذاعة القران الكريم الفجيرة",
    "ar": "إذاعة القران الكريم الفجيرة",
    "en": "Fujairah Quran Radio",
    "url": "https://zayedquran.gov.ae/stream.php"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم دبي",
    "ar": "إذاعة القرآن الكريم - دبي (91.4)",
    "en": "Holy Quran Radio - Dubai (91.4)",
    "url": "https://uk5.internet-radio.com/proxy/dubaiholyquran?mp=/stream;"
  },
{
  "category": "Radio",
  "station": "القرآن الكريم الأردنية",
  "ar": "إذاعة القرآن الكريم - الأردن (عمّان 93.1)",
  "en": "Holy Quran Radio - Jordan (Amman 93.1)",
  "url": "https://jrtv-live.ercdn.net/jrradio/quranradio.m3u8"
},
{
  "category": "Radio",
  "station": "إذاعة القرآن الكريم 93.3 بيروت",
  "ar": "إذاعة القرآن الكريم - بيروت (93.3)",
  "en": "Holy Quran Radio - Beirut (93.3)",
  "url": "https://audio.osina.cloud:7987/stream"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم الجزائر",
    "ar": "إذاعة القرآن الكريم - الجزائر (100.5)",
    "en": "Holy Quran Radio - Algeria (100.5)",
    "url": "https://webradio1.tda.dz:8001/Coran_64K.mp3",
    "urls": [
      "https://webradio1.tda.dz:8001/Coran_64K.mp3"
    ]
  },
{
    "category": "Radio",
    "station": "زوارة القرآن 103.7 FM ليبيا",
    "ar": "زوارة القرآن 103.7 FM إذاعة ليبيا",
    "en": "Zuwara Quran 103.7 FM Libya",
    "url": "https://stream-155.zeno.fm/snczwewpsg0uv"
  },
{
  "category": "Radio",
  "station": "إذاعة القرآن الكريم - المنير، ليبيا",
  "ar": "إذاعة القرآن الكريم - المنير (طرابلس 94.5)",
  "en": "Holy Quran Radio - Al Muneer (Tripoli 94.5)",
  "url": "https://live.munir.ly/proxy/almunirtip/stream"
},
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم من تونس",
    "ar": "إذاعة القرآن الكريم - تونس (97.7)",
    "en": "Holy Quran Radio - Tunisia (97.7)",
    "url": "https://stream.radioendirect.net/8960"
  },
{
  "category": "Radio",
  "station": "Adwaa FM 2 Quran Morocco",
  "ar": "إذاعة محمد السادس للقرآن الكريم (94.2)",
  "en": "Radio Mohammed VI of the Holy Quran (94.2)",
  "url": "https://stream.zeno.fm/vrrtqsh0x1zuv"
},
{
  "category": "Radio",
  "station": "Radio Al Firdaus Quran South Africa",
  "ar": "إذاعة الفردوس للقرآن الكريم - جنوب أفريقيا",
  "en": "Radio Al Firdaus Quran South Africa",
  "url": "https://stream.zeno.fm/r6dkcax6f2zuv"
},
{
  "category": "Radio",
  "station": "Sauti Ya Quran FM Tanzania",
  "ar": "صوت القرآن إف إم - تنزانيا",
  "en": "Sauti Ya Quran FM Tanzania",
  "url": "https://stream.zeno.fm/igtk1anecmcvv"
},
{
  "category": "Radio",
  "station": "Quran Heerenveen 24/7 - Netherlands",
  "ar": "إذاعة القرآن الكريم هيرينفين 24/7 - هولندا",
  "en": "Quran Heerenveen 24/7 Netherlands",
  "url": "https://azura.boepemans.nl/listen/quran_247/radio.mp3"
  },
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم - تركيا",
    "ar": "إذاعة القرآن الكريم - تركيا (106.4)",
    "en": "Holy Quran Radio - Turkey (106.4)",
    "url": "https://anadolu.liderhost.com.tr:8555/stream"
  },
{
  "category": "Radio",
  "station": "Al-Quran FM 89.1 Brunei",
  "ar": "إذاعة القرآن الكريم 89.1 - بروناي",
  "en": "Al-Quran FM 89.1 Brunei",
  "url": "https://play.thestreamtech.com:7067/stream"
},
{
  "category": "Radio",
  "station": "Radio Sayang Quran Indonesia",
  "ar": "إذاعة سايانغ القرآن - إندونيسيا",
  "en": "Radio Sayang Quran Indonesia",
  "url": "https://radio.sayangquran.com/listen/radiosq/radio.mp3"
},
{
    "category": "Radio",
    "station": "إذاعة القرآن الكريم - إندونيسيا (إنداه سيار)",
    "ar": "إذاعة القرآن الكريم - إندونيسيا (إنداه سيار)",
    "en": "Holy Quran Radio - Indonesia (Indah Siar)",
    "url": "https://az2.radioislam.my.id:8150/;stream.nsv"
  },
{
    "category": "Radio",
    "station": "Quran for the Heart San Francisco CA, US",
    "ar": "القرآن للقلب سان فرانسيسكو",
    "en": "Quran for the Heart San Francisco CA, US",
    "url": "https://edge.mixlr.com/channel/rwumx",
    "foreign": true
  },
{
  "category": "Radio",
  "station": "Saut-ul-Quran 93.4 FM Pakistan",
  "ar": "صوت القرآن 93.4 إف إم - باكستان",
  "en": "Saut-ul-Quran 93.4 FM Pakistan",
  "url": "https://whmsonic.radio.gov.pk:7002/stream/;"
},
{
    "category": "Radio",
    "station": "Quran.uz radio Uzbekistan",
    "ar": "Quran.uz إذاعة أوزبكستان",
    "en": "Quran.uz radio Uzbekistan",
    "url": "https://radio.islom.uz/quranuz",
    "foreign": true
  },
{
    "category": "Radio",
    "station": "radio-muslim-am-1467",
    "ar": "إذاعة مسلم AM 1467",
    "en": "Radio Muslim AM 1467",
    "url": "https://streaming.radiomuslim.com/;stream/1",
    "foreign": true
  },
{
    "category": "radio-external",
    "station": "إذاعة القرآن الكريم – قطر",
    "ar": "إذاعة القرآن الكريم – قطر",
    "en": "Qatar Quran Radio",
    "url": "https://www.quranradio.qa/",
    "external": true
  },
{
    "category": "radio-external",
    "station": "River Nile Radio",
    "ar": "❤ إذاعة نهر النيل",
    "en": "River Nile Radio",
    "url": "http://104.7.66.64:8087/stream/1/",
    "external": true,
    "modal": true,
    "audioStream": true
  }
];

// ----- foreignStations -----
const foreignStations = [
  {
    "category": "Foreign",
    "station": "muslim vanoli",
    "ar": "مسلم فنولي",
    "en": "muslim vanoli",
    "url": "https://stream.muslimvanoli.com:1035/stream"
  },
  {
    "category": "Foreign",
    "station": "Radio Islam",
    "ar": "إذاعة الإسلام",
    "en": "Radio Islam",
    "url": "https://cast1.my-control-panel.com/proxy/netmoham/radioislam.mp3"
  },
  {
    "category": "Foreign",
    "station": "Saut-ul-Quran Pakistan",
    "ar": "صوت القرآن باكستان",
    "en": "Saut-ul-Quran Pakistan",
    "url": "https://whmsonic.radio.gov.pk:7002/stream?type=http&nocache=12"
  },
  {
    "category": "Foreign",
    "station": "Voice Of MuslimThai - AM 837",
    "ar": "صوت المسلم التايلاندي - AM 837",
    "en": "Voice Of MuslimThai - AM 837",
    "url": "https://radio12.plathong.net/7234/;stream.mp3"
  },
  {
    "category": "Foreign",
    "station": "Voice of Islam 87.6 FM Australia",
    "ar": "صوت الإسلام 87.6 FM أستراليا",
    "en": "Voice of Islam 87.6 FM Australia",
    "url": "https://stream.appsunderstream.com/voiceofislam.mp3"
  },
  {
    "category": "Foreign",
    "station": "Al Bayan Live From Australia",
    "ar": "البيان مباشر من أستراليا",
    "en": "Al Bayan Live From Australia",
    "url": "https://islamicbulletin.site:8110/stream"
  },
  {
    "category": "Foreign",
    "station": "Radio Islam Live From South Africa",
    "ar": "إذاعة الإسلام مباشر من جنوب أفريقيا",
    "en": "Radio Islam Live From South Africa",
    "url": "https://islamicbulletin.site:8114/stream"
  },
  {
    "category": "Foreign",
    "station": "Motivational Series: Ahmed Deedat & Others",
    "ar": "سلسلة تحفيزية أحمد ديدات وآخرون",
    "en": "Motivational Series: Ahmed Deedat & Others",
    "url": "https://islamicbulletin.site:8078/stream"
  }
];

// ----- adhkarStations -----
const adhkarStations = [
  {
    category: "Adhkar",
    subCategory: ["ruqya"],
    station: "إذاعة الرقية الشرعية",
    stationText: "إذاعة الرقية الشرعية",
    ar: "إذاعة الرقية الشرعية",
    en: "Ruqyah Radio",
    target: null,
    url: "https://backup.qurango.net/radio/roqiah",
    urls: null,
    random: false,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["ruqya"],
    station: "الرقية الشرعية 2",
    stationText: "الرقية الشرعية 2",
    ar: "الرقية الشرعية 2",
    en: "Ruqyah 2",
    target: null,
    url: "https://qurango.net/radio/roqiah",
    urls: null,
    random: false,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["ruqya"],
    station: "الرقية الشرعية 3",
    stationText: "الرقية الشرعية 3",
    ar: "الرقية الشرعية 3",
    en: "Ruqya Healing 3",
    target: null,
    url: "https://islamicbulletin.site:8052/stream",
    urls: null,
    random: false,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "إذاعة أذكار الصباح",
    stationText: "إذاعة أذكار الصباح",
    ar: "إذاعة أذكار الصباح",
    en: "Morning Adhkar Radio",
    target: null,
    url: "https://backup.qurango.net/radio/athkar_sabah",
    urls: null,
    random: false,
    title: null,
    hasFlag: false,
    hasTasbih: false,
    hasResetAll: true,
    multiIcon: false,
    readUrl: "https://www.islambook.com/azkar/1/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1-%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD",
    readTitle: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062d"
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "إذاعة أذكار المساء",
    stationText: "إذاعة أذكار المساء",
    ar: "إذاعة أذكار المساء",
    en: "Evening Adhkar Radio",
    target: null,
    url: "https://backup.qurango.net/radio/athkar_masa",
    urls: null,
    random: false,
    title: null,
    hasFlag: false,
    hasTasbih: false,
    hasResetAll: true,
    multiIcon: false,
    readUrl: "https://www.islambook.com/azkar/2/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1",
    readTitle: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621"
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "إذاعة أذكار الصباح (متنوع)",
    stationText: "إذاعة أذكار الصباح (متنوع)",
    ar: "إذاعة أذكار الصباح (متنوع)",
    en: "Morning Adhkar Radio (Various Reciters)",
    target: null,
    url: null,
    arch: "adhkar/morning-adhkar-radio-various-reciters", urlCount: 3,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "أذكار الصباح والمساء",
    stationText: "أذكار الصباح والمساء",
    ar: "أذكار الصباح والمساء",
    en: "Morning & Evening Adhkar",
    target: null,
    url: null,
    arch: "adhkar/morning-and-evening-adhkar", urlCount: 3,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    stationText: "آية الكرسي – الله لا إله إلا هو...",
ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ<br><br>اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
en: "I seek refuge in Allah from Satan, the accursed.<br><br>Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and preserving them does not tire Him. And He is the Most High, the Most Great.",
target: 1,
    url: null,
    arch: "adhkar/i-seek-refuge-in-allah-from-satan-the-accursed-br-br-allah-t", urlCount: 5,
    random: true,
    title: `أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ
اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ [آية الكرسي - البقرة 255].

قال رسول الله ﷺ:
«من قرأها حين يصبح أُجير من الجن حتى يمسي، ومن قرأها حين يمسي أُجير منهم حتى يصبح»
رواه الحاكم وصححه الألباني`,
hasFlag: false,
    hasTasbih: true,
    <!-- hasResetAll: true, -->
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    stationText: "🌙 آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ...",
    ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ<br><br>آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
en: "I seek refuge in Allah from Satan, the accursed.<br><br>The Messenger has believed in what was revealed to him from his Lord, and so have the believers - All of them have believed in Allah and His angels and His books and His messengers - We make no distinction between any of His messengers - And they say, We hear and we obey - Your forgiveness, our Lord, and to You is the final destination. Allah does not charge a soul except with that within its capacity - It will have the consequence of what good it has gained, and it will bear the consequence of what evil it has earned. Our Lord, do not impose blame upon us if we forget or make a mistake - Our Lord, and lay not upon us a burden like that which You laid upon those before us - Our Lord, and burden us not with that which we have no ability to bear - And pardon us, forgive us, and have mercy upon us. You are our protector, so give us victory over the disbelieving people.",
target: 1,
    url: null,
    arch: "adhkar/i-seek-refuge-in-allah-from-satan-the-accursed-br-br-the-mes", urlCount: 5,
    random: true,
title: `أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ

آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ. لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۚ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ.

قال رسول الله ﷺ:
«من قرأ الآيتين من آخر سورة البقرة في ليلة كفتاه»
رواه البخاري ومسلم`,
hasFlag: false,
    hasTasbih: true,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ",
   stationText: "قُلْ هُوَ ٱللَّهُ أَحَدٌ... (×3)",

ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ<br><br>قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ (×3)",

en: "I seek refuge in Allah from Satan, the accursed.<br><br>Say, He is Allah - One - Allah, the Eternal Refuge. He neither begets nor is born - Nor is there to Him any equivalent (×3)",
target: 3,
url: null,
    arch: "adhkar/i-seek-refuge-in-allah-from-satan-the-accursed-br-br-say-he-", urlCount: 3,
    random: true,
   title: `أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ

بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.

قال رسول الله ﷺ:
«قُلْ هُوَ اللَّهُ أَحَدٌ وَالمُعَوِّذَتَيْنِ حين تُصبح وحين تمسي ثلاث مرات تكفيك من كل شيء»
رواه أبو داود والترمذي (حديث صحيح)`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّاثَاتِ فِي ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    stationText: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ... (×3)",

ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ<br><br>قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّاثَاتِ فِي ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ (×3)",

en: "I seek refuge in Allah from Satan, the accursed.<br><br>Say, I seek refuge in the Lord of daybreak - From the evil of that which He created - And from the evil of darkness when it settles - And from the evil of the blowers in knots - And from the evil of an envier when he envies (×3)",
target: 3,
url: null,
    arch: "adhkar/i-seek-refuge-in-allah-from-satan-the-accursed-br-br-say-i-s", urlCount: 3,
    random: true,
  title: `أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ

بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِن شَرِّ مَا خَلَقَ، وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.

قال رسول الله ﷺ:
كان النبي ﷺ إذا أمسى وإذا أصبح قرأ «المعوذتين» و«قل هو الله أحد» ثلاث مرات
📚 رواه أبو داود والترمذي (حديث صحيح)`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِي يُوَسْوِسُ فِي صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
    stationText: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ... (×3)",

ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ<br><br>قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِي يُوَسْوِسُ فِي صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ (×3)",
en: "I seek refuge in Allah from Satan, the accursed.<br><br>Say, I seek refuge in the Lord of mankind - The Sovereign of mankind - The God of mankind - From the evil of the retreating whisperer - Who whispers evil into the breasts of mankind - From among the jinn and mankind (×3)",
target: 3,
    url: null,
    arch: "adhkar/i-seek-refuge-in-allah-from-satan-the-accursed-br-br-say-i-s-2", urlCount: 3,
    random: true,
    title: `أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ

بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
قُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَٰهِ النَّاسِ، مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ.

قال رسول الله ﷺ:
كان النبي ﷺ إذا أمسى وإذا أصبح نفث في يديه بـ «قل هو الله أحد» و«المعوذتين» ومسح بهما ما استطاع من جسده
📚 رواه البخاري ومسلم`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
   {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    stationText: "🌅 اللهم إني أصبحت أشهدك (×4)",

ar: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ (×4)",

en: "O Allah, I have entered the morning bearing witness to You, and to the bearers of Your Throne, Your angels, and all of Your creation that You are Allah, there is no god but You alone, without partner, and that Muhammad is Your servant and Messenger (×4)",
target: 4,
    url: null,
    arch: "adhkar/o-allah-i-have-entered-the-morning-bearing-witness-to-you-an", urlCount: 2,
    random: true,
   title: `اللّهُـمَّ إِنِّـي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.

قال رسول الله ﷺ:
«من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار»
رواه أبو داود والترمذي`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "اللهم إني أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لا إِلَهَ إِلا أَنْتَ وَحْدَكَ لا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    stationText: "🌙 اللهم إني أمسيت أشهدك (×4)",

ar: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ (×4)",

en: "O Allah, I have entered the evening bearing witness to You, and to the bearers of Your Throne, Your angels, and all of Your creation that You are Allah, there is no god but You alone, without partner, and that Muhammad is Your servant and Messenger (×4)",
target: 4,
    url: null,
    arch: "adhkar/o-allah-i-have-entered-the-evening-bearing-witness-to-you-an", urlCount: 4,
  title: `اللّهُـمَّ إِنِّـي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.

قال رسول الله ﷺ:
«من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار»
رواه أبو داود والترمذي`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "أَصْـبَحْنا وَأَصْـبَحَ المُـلْكُ لله وَالحَمدُ لله ، لا إلهَ إلاّ اللّهُ وَحدَهُ لا شَريكَ لهُ، لهُ المُـلكُ ولهُ الحَمْـد، وهُوَ على كلّ شَيءٍ قدير ، رَبِّ أسْـأَلُـكَ خَـيرَ ما في هـذا اليوم وَخَـيرَ ما بَعْـدَه ، وَأَعـوذُ بِكَ مِنَ الشَـرِّ ما في هـذا اليوم وَشَرِّ ما بَعْـدَه، رَبِّ أَعـوذُبِكَ مِنَ الْكَسَـلِ وَسـوءِ الْكِـبَر ، رَبِّ أَعـوذُ بِكَ مِنْ عَـذابٍ في النّـارِ وَعَـذابٍ في القَـبْر.",
    stationText: "🌅 أصبحنا وأصبح الملك لله...",
    ar: "أَصْـبَحْنا وَأَصْـبَحَ المُـلْكُ لله وَالحَمدُ لله ، لا إلهَ إلاّ اللّهُ وَحدَهُ لا شَريكَ لهُ، لهُ المُـلكُ ولهُ الحَمْـد، وهُوَ على كلّ شَيءٍ قدير ، رَبِّ أسْـأَلُـكَ خَـيرَ ما في هـذا اليوم وَخَـيرَ ما بَعْـدَه ، وَأَعـوذُ بِكَ مِنَ الشَـرِّ ما في هـذا اليوم وَشَرِّ ما بَعْـدَه، رَبِّ أَعـوذُبِكَ مِنَ الْكَسَـلِ وَسـوءِ الْكِـبَر ، رَبِّ أَعـوذُ بِكَ مِنْ عَـذابٍ في النّـارِ وَعَـذابٍ في القَـبْر.",
    en: "I have entered the morning and the dominion belongs to Allah... (Morning remembrance supplication)",
    target: 1,
    url: null,
    arch: "adhkar/i-have-entered-the-morning-and-the-dominion-belongs-to-allah", urlCount: 1,
    random: true,
title: `أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.

قال رسول الله ﷺ:
«أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ…»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "أَمْسَيْـنا وَأَمْسـى المـلكُ لله وَالحَمدُ لله ، لا إلهَ إلاّ اللّهُ وَحدَهُ لا شَريكَ لهُ، لهُ المُـلكُ ولهُ الحَمْـد، وهُوَ على كلّ شَيءٍ قدير ، رَبِّ أسْـأَلُـكَ خَـيرَ ما في هـذهِ اللَّـيْلَةِ وَخَـيرَ ما بَعْـدَهـا ، وَأَعـوذُ بِكَ مِنْ شَـرِّ ما في هـذهِ اللَّـيْلةِ وَشَرِّ ما بَعْدَهـا ، رَبِّ أَعـوذُبِكَ مِنَ الْكَسَـلِ وَسـوءِ الْكِـبَر ، رَبِّ أَعـوذُ بِكَ مِنْ عَـذابٍ في النّـارِ وَعَـذابٍ في القَـبْر.",
    stationText: "🌙 أمسينا وأمسى الملك لله...",
    ar: "أَمْسَيْـنا وَأَمْسـى المـلكُ لله وَالحَمدُ لله ، لا إلهَ إلاّ اللّهُ وَحدَهُ لا شَريكَ لهُ، لهُ المُـلكُ ولهُ الحَمْـد، وهُوَ على كلّ شَيءٍ قدير ، رَبِّ أسْـأَلُـكَ خَـيرَ ما في هـذهِ اللَّـيْلةِ وَخَـيرُ ما بَعْدَهـا ، وَأَعـوذُ بِكَ مِنْ شَـرِّ ما في هـذهِ اللَّـيْلةِ وَشَرِّ ما بَعْدَهـا ، رَبِّ أَعـوذُبِكَ مِنَ الْكَسَـلِ وَسـوءِ الْكِـبَر ، رَبِّ أَعـوذُ بِكَ مِنْ عَـذابٍ في النّـارِ وَعَـذابٍ في القَـبْر.",
    en: "We have entered the evening and all dominion belongs to Allah, and all praise is for Allah. There is no god but Allah alone, with no partner. To Him belongs the dominion and to Him is all praise, and He is over all things capable. My Lord, I ask You for the good of this night and the good of what follows it, and I seek refuge in You from the evil of this night and the evil of what follows it. My Lord, I seek refuge in You from laziness and the evil of old age. My Lord, I seek refuge in You from the punishment of the Fire and the punishment of the grave.",
    target: 1,
    url: null,
    arch: "adhkar/we-have-entered-the-evening-and-all-dominion-belongs-to-alla", urlCount: 1,
    random: true,
title: `أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.

قال رسول الله ﷺ:
«أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ…»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
   {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "أَصْبَـحْـنا عَلَى فِطْرَةِ الإسْلاَمِ وَعَلَى كَلِمَةِ الإِخْلاَصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    stationText: "🌅 أَصْبَـحْـنا عَلَى فِطْرَةِ الإسْلاَمِ...",
    ar: "أَصْبَـحْـنا عَلَى فِطْرَةِ الإسْلاَمِ وَعَلَى كَلِمَةِ الإِخْلاَصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    en: "We have entered the morning upon the fitrah of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad ﷺ, and upon the creed of our father Ibrahim, upright and Muslim, and he was not of the polytheists",
    target: 1,
    url: null,
    arch: "adhkar/we-have-entered-the-morning-upon-the-fitrah-of-islam-upon-th", urlCount: 1,
    random: true,
title: `أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.

قال رسول الله ﷺ:
«أصبحنا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد ﷺ وعلى ملة أبينا إبراهيم حنيفًا مسلمًا وما كان من المشركين»
رواه أحمد وأبو داود (حديث صحيح)`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "أَمْسَيْنَا عَلَى فِطْرَةِ الإسْلاَمِ وَعَلَى كَلِمَةِ الإِخْلاَصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    stationText: "🌙 أَمْسَيْنَا عَلَى فِطْرَةِ الإسْلاَمِ...",
    ar: "أَمْسَيْنَا عَلَى فِطْرَةِ الإسْلاَمِ وَعَلَى كَلِمَةِ الإِخْلاَصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    en: "We have entered the evening upon the fitrah of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad ﷺ, and upon the creed of our father Ibrahim, upright and Muslim, and he was not of the polytheists",
    target: 1,
    url: null,
    arch: "adhkar/we-have-entered-the-evening-upon-the-fitrah-of-islam-upon-th", urlCount: 2,
    random: true,
title: `أَمْسَيْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.

قال رسول الله ﷺ:
«أمسينا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد ﷺ وعلى ملة أبينا إبراهيم حنيفًا مسلمًا وما كان من المشركين»
رواه أحمد وأبو داود (حديث صحيح)`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "أَصْبَـحْـنا وَأَصْبَـحْ المُـلكُ للهِ رَبِّ العـالَمـين، اللّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا اليَوْمِ فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",
    stationText: "🌅 أصبحنا وأصبح الملك لله...",
    ar: "أَصْبَـحْـنا وَأَصْبَـحْ المُـلكُ للهِ رَبِّ العـالَمـين، اللّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا اليَوْمِ فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",
    en: "We have entered the morning and the dominion belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this day, its opening, victory, light, blessing, and guidance, and I seek refuge in You from its evil and the evil that follows it",
    target: 1,
    url: null,
    arch: "adhkar/we-have-entered-the-morning-and-the-dominion-belongs-to-alla", urlCount: 2,
    random: true,
title: `أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ.

قال رسول الله ﷺ:
«إذا أصبح أحدكم فليقل: أصبحنا وأصبح الملك لله رب العالمين…»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "أَمْسَيْنا وَأَمْسَى الْمُلْكُ للهِ رَبِّ الْعَالَمَيْنِ، اللّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ فَتْحَهَا وَنَصْرَهَا وَنُورَهَا وَبَرَكَتَهَا وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا",
    stationText: "🌙 أمسينا وأمسى الملك لله...",
    ar: "أَمْسَيْنا وَأَمْسَى الْمُلْكُ للهِ رَبِّ الْعَالَمَيْنِ، اللّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ فَتْحَهَا وَنَصْرَهَا وَنُورَهَا وَبَرَكَتَهَا وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا",
    en: "We have entered the evening and the dominion belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this night, its opening, victory, light, blessing, and guidance, and I seek refuge in You from its evil and the evil that follows it",
    target: 1,
    url: null,
    arch: "adhkar/we-have-entered-the-evening-and-the-dominion-belongs-to-alla", urlCount: 1,
    random: true,
title: `أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ فَتْحَهَا وَنَصْرَهَا وَنُورَهَا وَبَرَكَتَهَا وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا.

قال رسول الله ﷺ:
«إذا أمسى أحدكم فليقل: أمسينا وأمسى الملك لله رب العالمين…»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },

  {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "اللّهُـمَّ ما أَصْبَـَحَ بي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لا شَريكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    stationText: "🌅 اللهم ما أصبح بي من نعمة...",
    ar: "اللّهُـمَّ ما أَصْبَـَحَ بي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لا شَريكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    en: "O Allah, whatever blessing I or anyone among Your creation has received in the morning is from You alone; to You belongs all praise and thanks",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-whatever-blessing-i-or-anyone-among-your-creation-ha", urlCount: 5,
    random: true,
  title: `اللّهُـمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.

قال رسول الله ﷺ:
«من قالها حين يصبح فقد أدى شكر يومه»
رواه أبو داود (حديث حسن)`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "اللّهُـمَّ ما أَمسى بي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لا شَريكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    stationText: "🌙 اللهم ما أمسى بي من نعمة...",
    ar: "اللّهُـمَّ ما أَمسى بي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لا شَريكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    en: "O Allah, whatever blessing I or anyone among Your creation has received in the evening is from You alone; to You belongs all praise and thanks",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-whatever-blessing-i-or-anyone-among-your-creation-ha-2", urlCount: 1,
    random: true,
   title: `اللّهُـمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.

قال رسول الله ﷺ:
«من قالها حين يمسي فقد أدى شكر يومه»
رواه أبو داود (حديث حسن)`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning"],
    station: "اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَيْنا وَبِكَ نَحْيا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    stationText: "🌅 اللهم بك أصبحنا وبك أمسينا...",
    ar: "اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَيْنا وَبِكَ نَحْيا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    en: "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-by-you-we-enter-the-morning-and-by-you-we-enter-the-", urlCount: 1,
    random: true,
title: `اللّهُـمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.

قال رسول الله ﷺ:
«اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور»
رواه الترمذي (حديث حسن)`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["evening"],
    station: "اللّهُـمَّ بِكَ أَمْسَـينا وَبِكَ أَصْبَحْنا وَبِكَ نَحْيا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
    stationText: "🌙 اللهم بك أمسينا وبك أصبحنا...",
    ar: "اللّهُـمَّ بِكَ أَمْسَـينا وَبِكَ أَصْبَحْنا وَبِكَ نَحْيا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
    en: "O Allah, by You we enter the evening and by You we enter the morning, by You we live and die, and to You is the final return",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-by-you-we-enter-the-evening-and-by-you-we-enter-the-", urlCount: 1,
    random: true,
title: `اللّهُـمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.

قال رسول الله ﷺ:
«اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير»
رواه الترمذي (حديث حسن صحيح)`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللّهـمَّ أَنْتَ رَبِّـي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    stationText: "اللهم أنت ربي لا إله إلا أنت...",
    ar: "اللّهـمَّ أَنْتَ رَبِّـي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    en: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I uphold Your covenant and promise as best as I can. I seek refuge in You from the evil I have done. I acknowledge Your favor upon me, and I acknowledge my sin, so forgive me, for none forgives sins except You",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-you-are-my-lord-there-is-no-god-but-you-you-created-", urlCount: 2,
    random: true,
   title: `اللّهـمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.

قال رسول الله ﷺ:
«من قالها موقنًا بها حين يمسي فمات من ليلته دخل الجنة، ومن قالها حين يصبح فمات من يومه دخل الجنة»
رواه البخاري`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللّهُـمَّ إِنِّـي أَسْأَلُكَ العَفْوَ وَالعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللّهُـمَّ إِنِّـي أَسْأَلُكَ العَفْوَ وَالعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللّهُـمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللّهُـمَّ احْفَظْنِي مِن بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِن فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِن تَحْتِي",
    stationText: "اللهم إني أسألك العفو والعافية...",
    ar: "اللّهُـمَّ إِنِّـي أَسْأَلُكَ العَفْوَ وَالعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللّهُـمَّ إِنِّـي أَسْأَلُكَ العَفْوَ وَالعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللّهُـمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللّهُـمَّ احْفَظْنِي مِن بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِن فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِن تَحْتِي",
    en: "O Allah, I ask You for pardon and well-being in this world and the Hereafter, I ask You for pardon and well-being in my religion, my worldly life, my family, and my wealth. O Allah, conceal my faults and set my fears at ease. O Allah, protect me from in front of me, from behind me, on my right, on my left, and from above me. I seek refuge in Your greatness from being destroyed from beneath me",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-i-ask-you-for-pardon-and-well-being-in-this-world-an", urlCount: 1,
    random: true,
title: `اللّهُـمَّ إِنِّي أَسْأَلُكَ العَفْوَ وَالعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللّهُـمَّ إِنِّي أَسْأَلُكَ العَفْوَ وَالعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللّهُـمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللّهُـمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.

قال رسول الله ﷺ:
«اللهم إني أسألك العفو والعافية في الدنيا والآخرة…»
رواه أبو داود وابن ماجه (حديث صحيح)`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللّهُـمَّ عالِـمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    stationText: "اللهم عالم الغيب والشهادة...",
    ar: "اللّهُـمَّ عالِـمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    en: "O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything. I bear witness that there is no god but You. I seek refuge in You from the evil of myself, from the evil of Satan and his شرك, and from committing harm against myself or bringing it upon any Muslim",
    target: 1,
    url: null,
    arch: "adhkar/o-allah-knower-of-the-unseen-and-the-seen-originator-of-the-", urlCount: 1,
    random: true,
title: `اللّهُـمَّ عالِمَ الغَيْبِ وَالشَّهَادَةِ فاطِرَ السَّماواتِ وَالأرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.

قال رسول الله ﷺ:
«اللهم عالم الغيب والشهادة فاطر السماوات والأرض… أعوذ بك من شر نفسي ومن شر الشيطان وشركه»
رواه أبو داود والترمذي`,
hasFlag: false,
    hasTasbih: true,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    stationText: "يَا حَيُّ يَا قيُّومُ بِرَحْمَتِكَ أسْتَغِيثُ...",
    ar: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    en: "O Ever-Living, O Sustainer, by Your mercy I seek help. Rectify all my affairs and do not leave me to myself even for the blink of an eye",
    target: 1,
    url: null,
    arch: "adhkar/o-ever-living-o-sustainer-by-your-mercy-i-seek-help-rectify-", urlCount: 3,
    random: true,
    title: `يَا حَيُّ يَا قيُّومُ بِرَحْمَتِكَ أسْتَغِيثُ أصْلِحْ لِي شَأنِي كُلَّهُ وَلاَ تَكِلْنِي إلَى نَفْسِي طَـرْفَةَ عَيْنٍ.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا",
  stationText: "رضيت بالله ربًا وبالإسلام دينًا... (×3)",

ar: "رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا (×3)",

en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet (×3)",
target: 3,
    url: null,
    arch: "adhkar/i-am-pleased-with-allah-as-my-lord-with-islam-as-my-religion", urlCount: 4,
    random: true,
  title: `رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا.

قال رسول الله ﷺ:
«من قال: رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا حين يصبح وحين يمسي، كان حقًا على الله أن يرضيه يوم القيامة»
رواه أبو داود والنسائي (حديث صحيح)`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: true,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
   stationText: "بسم الله الذي لا يضر (×3)...",

ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ (×3)",

en: "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, All-Knowing (×3)",
target: 3,
    url: null,
    arch: "adhkar/in-the-name-of-allah-with-whose-name-nothing-on-earth-or-in-", urlCount: 3,
    random: true,
title: `بِسْمِ اللَّهِ الَّذِي لا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.

قال رسول الله ﷺ:
«من قال: بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم، ثلاث مرات حين يصبح وحين يمسي لم يضره شيء»
رواه أبو داود والترمذي (حديث صحيح)`,

    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
   stationText: "سبحان الله وبحمده عدد خلقه... (×3)",

ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ (×3)",

en: "Glory is to Allah and praise be to Him, as much as the number of His creation, as much as pleases Him, as heavy as His Throne, and as vast as His words (×3)",
target: 3,
    url: null,
    arch: "adhkar/glory-is-to-allah-and-praise-be-to-him-as-much-as-the-number", urlCount: 2,
    random: true,
title: `سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ.

قال رسول الله ﷺ:
«لقد قلت بعدك أربع كلمات، لو وُزنت بما قلتِ لوزنتهن: سبحان الله وبحمده عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْعِي، اللّهُـمَّ عافِـني في بَصَرِي، لا إِلَٰهَ إِلَّا أَنْتَ",
   stationText: "اللّهُـمَّ عافِـني في بَدَنـي... (×3)",

ar: "اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْعِي، اللّهُـمَّ عافِـني في بَصَرِي، لا إِلَٰهَ إِلَّا أَنْتَ (×3)",

en: "O Allah, grant me well-being in my body, my hearing, and my sight. There is no god but You (×3)",
target: 3,
    url: null,
    arch: "adhkar/o-allah-grant-me-well-being-in-my-body-my-hearing-and-my-sig", urlCount: 3,
    random: true,
title: `اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري، لا إلهَ إلاّ أَنْـتَ.

قال رسول الله ﷺ:
«اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت»
رواه أبو داود وصححه الألباني`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـفْرِ، وَالْفَقْرِ، وَأَعـوذُ بِكَ مِنْ عَذَابِ القَـبْرِ، لا إلهَ إلاّ أَنْـتَ.",
 stationText: "اللهم إني أعوذ بك من الكفر والفقر... (×3)",

ar: "اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـفْرِ، وَالْفَقْرِ، وَأَعـوذُ بِكَ مِنْ عَذَابِ القَـبْرِ، لا إلهَ إلاّ أَنْـتَ. (×3)",

en: "O Allah, I seek refuge in You from disbelief, poverty, and the punishment of the grave. There is no god but You (×3)",
target: 3,
    url: null,
    arch: "adhkar/o-allah-i-seek-refuge-in-you-from-disbelief-poverty-and-the-", urlCount: 4,
    random: true,
title: `اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـفْرِ وَالْفَقْرِ، وَأَعـوذُ بِكَ مِنْ عَذَابِ القَـبْرِ، لا إلهَ إلاّ أَنْـتَ.

قال رسول الله ﷺ:
«اللهم إني أعوذ بك من الكفر والفقر، وأعوذ بك من عذاب القبر، لا إله إلا أنت»
رواه أبو داود وصححه الألباني`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ",
 stationText: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ الْهَمِّ وَالْحَزَنِ... (×3)",

ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ الْهَمِّ وَالْحَزَنِ وَأَعُوذُ بِكَ مِنْ الْعَجْزِ وَالْكَسَلِ وَأَعُوذُ بِكَ مِنْ الْجُبْنِ وَالْبُخْلِ وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ (×3)",

en: "O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from cowardice and miserliness, and from being overcome by debt and the oppression of men (×3)",
target: 3,
    url: null,
    arch: "adhkar/o-allah-i-seek-refuge-in-you-from-worry-and-grief-from-incap", urlCount: 3,
    random: true,
title: `اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَغَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ.

قال رسول الله ﷺ:
«اللهم إني أعوذ بك من الهم والحزن، وأعوذ بك من العجز والكسل، وأعوذ بك من الجبن والبخل، وأعوذ بك من غلبة الدين وقهر الرجال»
رواه البخاري`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ",
  stationText: "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ... (×3)",

ar: "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ (×3)",

en: "O Allah, we seek refuge in You from associating anything with You knowingly, and we ask Your forgiveness for what we do not know (×3)",
target: 3,
    url: null,
    arch: "adhkar/o-allah-we-seek-refuge-in-you-from-associating-anything-with", urlCount: 2,
    random: true,
    title: `اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِنْ شَرِّ مَا خَلَقَ",
 stationText: "أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ... (×3)",

ar: "أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِنْ شَرِّ مَا خَلَقَ (×3)",

en: "I seek refuge in the perfect words of Allah from the evil of what He has created (×3)",
target: 3,
    url: null,
    arch: "adhkar/i-seek-refuge-in-the-perfect-words-of-allah-from-the-evil-of", urlCount: 4,
    random: true,
title: `أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِنْ شَرِّ ما خَلَق.

قال رسول الله ﷺ:
«من قال: أعوذ بكلمات الله التامات من شر ما خلق، لم يضره شيء حتى يرتحل من منزله ذلك»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
 {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "حَسْبِـيَ اللّهُ لا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
   stationText: "حسبي الله لا إله إلا هو (×7)...",

ar: "حَسْبِـيَ اللّهُ لا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ (×7)",

en: "Allah is sufficient for me; there is no god but Him. In Him I have placed my trust, and He is the Lord of the Great Throne (×7)",
target: 7,
    url: null,
    arch: "adhkar/allah-is-sufficient-for-me-there-is-no-god-but-him-in-him-i-", urlCount: 3,
    random: true,
    title: `حَسْبِـيَ اللّهُ لا إلهَ إلاّ هُوَ عَلَـيهِ تَوَكَّـلتُ وَهُوَ رَبُّ العَرْشِ العَظـيم.
من قالها سبع مرات كفاه الله ما أهمه من أمر الدنيا والآخرة.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["morning", "evening"],
    station: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا محمدٍ",
stationText: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّد",
ar: "اللَّهُمَّ صَلِّ وَسَلِّمْ على نَبِيِّنَا مُحَمَّد",
en: "Allahumma salli wa sallim ala Nabiyyina Muhammad",
target: 10,
    url: null,
    arch: "adhkar/allahumma-salli-wa-sallim-ala-nabiyyina-muhammad", urlCount: 6,
    random: true,
title: `اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ.

قال رسول الله ﷺ:
«من صلى عليَّ صلاةً واحدةً صلى الله عليه بها عشرًا»
رواه مسلم`,
hasFlag: false,
    hasTasbih: true,
  hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },


 {
  category: "Adhkar",
  subCategory: ["morning", "evening", "general"],
  station: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",

  stationText: "لا إله إلا الله وحده... (×100)",

  ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، <br>لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ <br>وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (×100)",

  en: "There is no god but Allah alone, with no partner. To Him belongs the dominion and to Him belongs all praise, and He is over all things capable (×100)",

  target: 100,
  url: null,
  arch: "adhkar/there-is-no-god-but-allah-alone-with-no-partner-to-him-belon", urlCount: 3,

  random: true,

  title: `لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.

قال رسول الله ﷺ:
«من قال: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير في يوم مائة مرة، كانت له عدل عشر رقاب، وكُتبت له مائة حسنة، ومُحيت عنه مائة سيئة، وكانت له حرزًا من الشيطان يومه ذلك حتى يمسي»
رواه البخاري ومسلم

وقال رسول الله ﷺ:
«أفضل ما قلت أنا والنبيون من قبلي: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»
رواه الترمذي (حديث حسن)`,

  hasFlag: false,
  hasTasbih: true,
  hasResetAll: false,
  multiIcon: false,
  readUrl: null,
  readTitle: null
},

 {
  category: "Adhkar",
  subCategory: ["morning", "general"],
  station: "أستغفر الله وأتوب إليه...",

  stationText: "🌅 أستغفر الله وأتوب إليه (×100)",

  ar: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ (×100)",

  en: "Astaghfirullaha wa atubu ilayh (×100)",

  target: 100,
  url: null,
  arch: "adhkar/astaghfirullaha-wa-atubu-ilayh-100", urlCount: 4,

  random: true,

  title: `أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.

قال رسول الله ﷺ:
«والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة»
رواه البخاري

وقال رسول الله ﷺ:
«إني لأستغفر الله وأتوب إليه في اليوم أكثر من مائة مرة»
رواه مسلم

وقال رسول الله ﷺ:
«من لزم الاستغفار جعل الله له من كل همٍّ فرجًا، ومن كل ضيقٍ مخرجًا، ورزقه من حيث لا يحتسب»
رواه أبو داود (حديث حسن)`,

  hasFlag: false,
  hasTasbih: true,
  hasResetAll: false,
  multiIcon: false,
  readUrl: null,
  readTitle: null
},
{
  category: "Adhkar",
  subCategory: ["morning", "evening", "general"],
  station: "سبحان الله وبحمده...",

  stationText: "سبحان الله وبحمده (×100)",

  ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (×100)",

  en: "SubhanAllahi wa bihamdihi (×100)",

  target: 100,
  url: null,
  arch: "adhkar/subhanallahi-wa-bihamdihi-100", urlCount: 2,

  random: true,

  title: `سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.

قال رسول الله ﷺ:
«من قال سبحان الله وبحمده مائة مرة غفرت ذنوبه وإن كانت مثل زبد البحر»
رواه البخاري ومسلم`,

  hasFlag: true,
  hasTasbih: true,
  hasResetAll: false,
  multiIcon: false,
  readUrl: null,
  readTitle: null
},

  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "سُبْحانَ اللهِ الْعَظِيمِ وَبِحَمْدِهِ",
    stationText: "سُبْحانَ اللهِ الْعَظِيمِ وَبِحَمْدِهِ",
    ar: "سُبْحانَ اللهِ الْعَظِيمِ وَبِحَمْدِهِ",
    en: "SubhanAllahil Azeem wa BiHamdihi",
    target: null,
    url: null,
    arch: "adhkar/subhanallahil-azeem-wa-bihamdihi", urlCount: 5,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "سُبْحانَ اللهِ وَبِحَمْدِهِ سُبْحانَ اللهِ الْعَظِيمِ",
    stationText: "سُبْحانَ اللهِ وَبِحَمْدِهِ سُبْحانَ اللهِ الْعَظِيمِ",
    ar: "سُبْحانَ اللهِ وَبِحَمْدِهِ سُبْحانَ اللهِ الْعَظِيمِ",
    en: "SubhanAllahi wa BiHamdihi, SubhanAllahil Azeem",
    target: null,
    url: null,
    arch: "adhkar/subhanallahi-wa-bihamdihi-subhanallahil-azeem", urlCount: 2,
    random: true,
    title: null,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "سُـبْحانَ اللهِ، والحَمْـدُ لله، واللهُ أكْـبَر",
    stationText: "سُـبْحانَ اللهِ، والحَمْـدُ لله، واللهُ أكْـبَر",
    ar: "سُـبْحانَ اللهِ، والحَمْـدُ لله، واللهُ أكْـبَر",
    en: "SubhanAllah, Alhamdulillah, Allahu Akbar",
    target: 33,
    url: null,
    arch: "adhkar/subhanallah-alhamdulillah-allahu-akbar", urlCount: 2,
    random: true,
    title: null,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "سُبْحانَ اللهِ، والحَمْدُ لله، ولا إلهَ إلا الله، واللهُ أكبر، ولا حَوْلَ ولا قُوَّةَ إلا بالله",
    stationText: "سُبْحانَ اللهِ، والحَمْدُ لله، ولا إلهَ إلا الله، واللهُ أكبر...",
    ar: "سُبْحانَ اللهِ، والحَمْدُ لله، ولا إلهَ إلا الله، واللهُ أكبر، ولا حَوْلَ ولا قُوَّةَ إلا بالله",
    en: "SubhanAllah, Alhamdulillah, La ilaha illallah, Allahu Akbar, La hawla wala quwwata illa billah",
    target: null,
    url: null,
    arch: "adhkar/subhanallah-alhamdulillah-la-ilaha-illallah-allahu-akbar-la-", urlCount: 1,
    random: false,
    title: null,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "لا حول ولا قوة إلا بالله",
    stationText: "لا حول ولا قوة إلا بالله",
    ar: "لا حول ولا قوة إلا بالله",
    en: "La hawla wa la quwwata illa billah",
    target: null,
    url: null,
    arch: "adhkar/la-hawla-wa-la-quwwata-illa-billah", urlCount: 3,
    random: true,
    title: null,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "لا إله إلا الله",
    stationText: "لا إله إلا الله...",
    ar: "لا إله إلا الله",
    en: "La ilaha illallah",
    target: null,
    url: null,
    arch: "adhkar/la-ilaha-illallah", urlCount: 2,
    random: true,
    title: null,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: true,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، وَأَتُوبُ إِلَيْهِ",
    stationText: "أسْتَغْفِرُ اللهَ العَظِيمَ... (×3)",
    ar: "أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، وَأَتُوبُ إِلَيْهِ",
    en: "I seek forgiveness from Allah, the Most Great, besides whom there is no god, the Ever-Living, the Sustainer, and I repent to Him",
    target: 3,
    url: null,
    arch: "adhkar/i-seek-forgiveness-from-allah-the-most-great-besides-whom-th", urlCount: 3,
    random: true,
    title: `أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لاَ إلَهَ إلاَّ هُوَ، الحَيُّ القَيُّومُ، وَأتُوبُ إلَيهِ`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "يَا رَبِّ لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ",
    stationText: "يارب لك الحمد... (×3)",
    ar: "يَا رَبِّ لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ",
    en: "O Lord, to You belongs all praise as befits the majesty of Your face and the greatness of Your authority",
    target: 3,
    url: null,
    arch: "adhkar/o-lord-to-you-belongs-all-praise-as-befits-the-majesty-of-yo", urlCount: 2,
    random: true,
    title: `يارب لك الحمد كما ينبغي لجلال وجهك وعظيم سلطانك`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },

  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "اللهم صل على محمد وعلى آل محمد...",
    stationText: "اللهم صلِّ على محمد وآل محمد",
    ar: "اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد",
    en: "Allahumma salli ala Muhammad wa ala aal Muhammad kama sallayta ala Ibrahim",
    target: 100,
    url: null,
    arch: "adhkar/allahumma-salli-ala-muhammad-wa-ala-aal-muhammad-kama-sallay", urlCount: 7,
    random: true,
    title: `اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم. فضلها: من أفضل صيغ الصلاة على النبي ﷺ وهي الصلاة الإبراهيمية التي تقال في التشهد.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "اللهم صل وسلم على محمد وآل محمد...",
    stationText: "اللهم صل وسلم على محمد وآل محمد",
    ar: "اللهم صل وسلم على محمد وآل محمد",
    en: "Allahumma salli wa sallim 'ala Muhammad wa aal Muhammad",
    target: 1000,
    url: null,
    arch: "adhkar/allahumma-salli-wa-sallim-ala-muhammad-wa-aal-muhammad", urlCount: 6,
    random: true,
    title: `اللهم صل وسلم على محمد وآل محمد. من أفضل صيغ الصلاة على النبي ﷺ.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "اللهم صل على محمد وعلى آل محمد وسلم...",
    stationText: "اللهم صل على محمد وعلى آل محمد وسلم",
    ar: "اللهم صل على محمد وعلى آل محمد وسلم",
    en: "Allahumma salli 'ala Muhammad wa 'ala aal Muhammad wa sallim",
    target: 1000,
    url: null,
    arch: "adhkar/allahumma-salli-ala-muhammad-wa-ala-aal-muhammad-wa-sallim", urlCount: 5,
    random: true,
    title: `اللهم صل على محمد وعلى آل محمد وسلم. من أفضل صيغ الصلاة على النبي ﷺ.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "اللهم صل على محمد وعلى آله وصحبه أجمعين",
    stationText: "&nbsp;&nbsp;&nbsp;اللهم صل على محمد وآله وصحبه أجمعين",
    ar: "اللهم صل على محمد وعلى آله وصحبه أجمعين",
    en: "Allahumma salli ala Muhammad wa ala aalhe  wa sahbihi ajma'in",
    target: 10,
    url: null,
    arch: "adhkar/allahumma-salli-ala-muhammad-wa-ala-aalhe-wa-sahbihi-ajma-in", urlCount: 3,
    random: true,
    title: `اللهم صل على محمد وعلى آله وصحبه أجمعين`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "صلّى الله عليه وآله وسلم...",
    stationText: "صلّى الله عليه وآله وسلم",
    ar: "صلّى الله عليه وآله وسلم",
    en: "Salla Allahu alayhi wa aalihi wa sallam",
    target: 1000,
    url: null,
    arch: "adhkar/salla-allahu-alayhi-wa-aalihi-wa-sallam", urlCount: 4,
    random: true,
    title: `صلّى الله عليه وآله وسلم. من أعظم صيغ الصلاة على النبي ﷺ وأيسرها على اللسان.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "عليه الصلاة والسلام...",
    stationText: "عليه الصلاة والسلام",
    ar: "عليه الصلاة والسلام",
    en: "Alayhi as-salatu wa as-salam",
    target: 100,
    url: null,
   arch: "adhkar/alayhi-as-salatu-wa-as-salam", urlCount: 39,
    random: true,
    title: `عليه الصلاة والسلام. من أشهر صيغ الصلاة على النبي ﷺ المختصرة وسهلة التكرار.`,
    hasFlag: false,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "إذاعة الصلاة على النبي ﷺ",
    stationText: "إذاعة الصلاة على النبي ﷺ",
    ar: "إذاعة الصلاة على النبي ﷺ",
    en: "Salawat Radio",
    target: null,
    url: null,
    arch: "adhkar/salawat-radio", urlCount: 291,
    random: true,
    title: null,
    hasFlag: true,
  hasTasbih: true,
  target: 1000,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "صل على النبي",
    stationText: "صل على النبي",
    ar: "صل على النبي",
    en: "Salawat 2",
    target: null,
    url: null,
    arch: "adhkar/salawat-2", urlCount: 13,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: true,
    target: 1000,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "منبه الصلاة على النبى",
    stationText: "منبه الصلاة على النبى",
    ar: "منبه الصلاة على النبى",
    en: "Prayer Upon the Prophet Reminder",
    target: 1000,
     hasTasbih: true,

    url: null,
    arch: "adhkar/prayer-upon-the-prophet-reminder", urlCount: 2,
},
  {
    category: "Adhkar",
    subCategory: ["general"],
    station: "تسابيح وأذكار يومية",
    stationText: "تسابيح وأذكار يومية",
    ar: "تسابيح وأذكار يومية",
    en: "Daily Tasbeeh & Azkar",
    target: null,
    url: null,
    arch: "adhkar/daily-tasbeeh-and-azkar", urlCount: 1,
    random: true,
    title: null,
    hasFlag: true,
 hasTasbih: true,
      hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "أدعية نبوية من السنة",
    stationText: "أدعية نبوية من السنة",
    ar: "أدعية نبوية من السنة",
    en: "Prophetic Supplications from the Sunnah",
    target: null,
    url: null,
    arch: "adhkar/prophetic-supplications-from-the-sunnah", urlCount: 2,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "دعاء لأهل غزة ❤️ (فلسطين)",
    stationText: "دعاء لأهل غزة ❤️ (فلسطين)",
    ar: "دعاء لأهل غزة ❤️ (فلسطين)",
    en: "Dua for Gaza (Palestine)",
    target: null,
    url: null,
    arch: "adhkar/dua-for-gaza-palestine", urlCount: 5,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "دعاء ليلة القدر",
    stationText: "دعاء ليلة القدر",
    ar: "دعاء ليلة القدر",
    en: "Supplication of the Night of Qadr",
    target: null,
    url: null,
    arch: "adhkar/supplication-of-the-night-of-qadr", urlCount: 13,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "دعاء يوم عرفة",
    stationText: "دعاء يوم عرفة",
    ar: "دعاء يوم عرفة",
    en: "Supplication of the Day of Arafah",
    target: null,
    url: null,
    arch: "adhkar/supplication-of-the-day-of-arafah", urlCount: 3,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: true,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
  {
    category: "Adhkar",
    subCategory: [],
    station: "تكبيرات العيد",
    stationText: "تكبيرات العيد",
    ar: "تكبيرات العيد",
    en: "Takbeerat of Eid",
    target: null,
    url: null,
    arch: "adhkar/takbeerat-of-eid", urlCount: 4,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
];


// ----- rewayatStations -----
const rewayatStations = [
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "basit": true,
    "station": "الشيخ عبدالباسط عبد الصمد (ورش)",
    "ar": "الشيخ عبدالباسط عبد الصمد (ورش)",
    "en": "Sheikh Abdulbasit Abdulsamad (Warsh)",
    "url": "https://backup.qurango.net/radio/abdulbasit_abdulsamad_warsh"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "hussary": true,
    "station": "الشيخ محمود خليل الحصري (ورش)",
    "ar": "الشيخ محمود خليل الحصري (ورش)",
    "en": "Sheikh Mahmoud Khalil Al-Hussary (Warsh)",
    "url": "https://backup.qurango.net/radio/mahmoud_khalil_alhussary_warsh"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-qalun",
    "hussary": true,
    "station": "الشيخ محمود خليل الحصري (قالون)",
    "ar": "الشيخ محمود خليل الحصري (قالون)",
    "en": "Sheikh Mahmoud Khalil Al-Hussary (Qalun)",
    "url": "https://serverkw.quran-uni.com:8206/;*.mp3"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-duri-amr",
    "hussary": true,
    "station": "الشيخ محمود خليل الحصري (الدوري)",
    "ar": "الشيخ محمود خليل الحصري (الدوري)",
    "en": "Sheikh Mahmoud Khalil Al-Hussary (Al-Duri)",
    "url": "https://serverkw.quran-uni.com:8050/;*.mp3"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-qalun",
    "station": "على الحذيفى روايه قالون عن نافع",
    "ar": "على الحذيفى روايه قالون عن نافع",
    "en": "Ali Al-Hudhaifi - Qalun's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/ali_alhuthaifi_qalon"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "station": "الشيخ عبدالعزيز سحيم – رواية ورش عن نافع",
    "ar": "الشيخ عبدالعزيز سحيم – رواية ورش عن نافع",
    "en": "Sheikh Abdulaziz Suhaim – Warsh An Nafi",
    "url": "https://backup.qurango.net/radio/a_sheim"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "station": "ابراهيم الدوسري - رواية ورش عن نافع",
    "ar": "ابراهيم الدوسري - رواية ورش عن نافع",
    "en": "Ibrahim Al-Dosari - Warsh's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/ibrahim_aldosari"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "station": "العيون الكوشي - رواية ورش عن نافع",
    "ar": "العيون الكوشي - رواية ورش عن نافع",
    "en": "Al-'Uyoun Al-Kouchi - Warsh's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/aloyoon_alkoshi"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "station": "القارئ ياسين - رواية ورش عن نافع",
    "ar": "القارئ ياسين - رواية ورش عن نافع",
    "en": "Al-Qari Yasin - Warsh's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/alqaria_yassen"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "station": "عمر القزابري - رواية ورش عن نافع",
    "ar": "عمر القزابري - رواية ورش عن نافع",
    "en": "Omar Al-Qazabri - Warsh's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/omar_alqazabri"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-warsh",
    "station": "محمد عبدالكريم - رواية ورش عن نافع من طريق أبي بكر الأصبهاني",
    "ar": "محمد عبدالكريم - رواية ورش عن نافع من طريق أبي بكر الأصبهاني",
    "en": "Mohammad Abdul-Karim - Warsh's Narration on Nafi' from the way of Abi Bakr Al-Asbahani",
    "url": "https://backup.qurango.net/radio/mohammad_abdullkarem_alasbahani"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-qalun",
    "station": "أحمد الطرابلسي - رواية قالون عن نافع",
    "ar": "أحمد الطرابلسي - رواية قالون عن نافع",
    "en": "Ahmad Al-Tarabulsi - Qalun's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/ahmad_khader_altarabulsi"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-qalun",
    "station": "الدوكالي محمد العالم - رواية قالون عن نافع",
    "ar": "الدوكالي محمد العالم - رواية قالون عن نافع",
    "en": "Al-Dokali Mohammad Al-Alim - Qalun's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/addokali_mohammad_alalim"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-qalun",
    "station": "طارق دعوب - رواية قالون عن نافع",
    "ar": "طارق دعوب - رواية قالون عن نافع",
    "en": "Tareq Da'oub - Qalun's Narration on Nafi'",
    "url": "https://backup.qurango.net/radio/tareq_abdulgani_daawob"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-qalun",
    "station": "وليد النائحي - رواية قالون عن نافع من طريق أبي نشيط",
    "ar": "وليد النائحي - رواية قالون عن نافع من طريق أبي نشيط",
    "en": "Waleed Al-Naehi - Qalun's Narration on Nafi' from the way of Abi Nasheet",
    "url": "https://backup.qurango.net/radio/waleed_alnaehi"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-duri-amr",
    "station": "الفاتح محمد الزبير- رواية الدوري عن أبي عمرو",
    "ar": "الفاتح محمد الزبير- رواية الدوري عن أبي عمرو",
    "en": "Al-Fateh Muhammad Al-Zubair - Al-Duri's Narration on Abi Amr",
    "url": "https://backup.qurango.net/radio/alfateh_alzubair"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-susi",
    "station": "عبدالرشيد صوفي - رواية السوسي عن أبي عمرو",
    "ar": "عبدالرشيد صوفي - رواية السوسي عن أبي عمرو",
    "en": "Abdulrasheed Soufi - Al-Sousi's Narration on Abi Amr",
    "url": "https://backup.qurango.net/radio/abdulrasheed_soufi_assosi"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-khalaf",
    "station": "عبدالرشيد صوفي - رواية خلف عن حمزة",
    "ar": "عبدالرشيد صوفي - رواية خلف عن حمزة",
    "en": "Abdulrasheed Soufi - Khalaf's Narration on Hamza",
    "url": "https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-bazzi",
    "station": "محمد عبدالحكيم العبدالله - رواية البزي وقنبل عن ابن كثير",
    "ar": "محمد عبدالحكيم العبدالله - رواية البزي وقنبل عن ابن كثير",
    "en": "Mohammad Abdul-Hakim Al-Abdullah - Al-Bazzi's and Qunbul's Narration on Ibn Kathir",
    "url": "https://backup.qurango.net/radio/mohammad_alabdullah_albizi"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-duri-kis",
    "station": "محمد عبدالحكيم العبدالله - رواية الدوري عن الكسائي",
    "ar": "محمد عبدالحكيم العبدالله - رواية الدوري عن الكسائي",
    "en": "Mohammad Abdul-Hakim Al-Abdullah - Al-Duri's Narration on Al-Kisai",
    "url": "https://backup.qurango.net/radio/mohammad_alabdullah_aldorai"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-duri-kis",
    "station": "محمود الشيمي - رواية الدوري عن الكسائي",
    "ar": "محمود الشيمي - رواية الدوري عن الكسائي",
    "en": "Mahmoud Al-Sheimi - Al-Duri's Narration on Al-Kisai",
    "url": "https://backup.qurango.net/radio/mahmood_alsheimy"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-ibndhakwan",
    "station": "مجدي البلتاجي برواية ابن ذكوان",
    "ar": "مجدي البلتاجي برواية ابن ذكوان",
    "en": "Magdy Al-Beltagy - Ibn Dhakwan's Narration",
    "url": "https://serverkw.quran-uni.com:8174/;*.mp3"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-ibndhakwan",
    "station": "مفتاح السلطني - رواية ابن ذكوان عن ابن عامر",
    "ar": "مفتاح السلطني - رواية ابن ذكوان عن ابن عامر",
    "en": "Muftah Al-Saltani - Ibn Dhakwan's Narration on Ibn Amr",
    "url": "https://qurango.net/radio/muftah_alsaltany_ibn_thakwan_an_ibn_amr"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-duri-amr",
    "station": "مفتاح السلطني - رواية الدوري عن أبي عمرو",
    "ar": "مفتاح السلطني - رواية الدوري عن أبي عمرو",
    "en": "Muftah Al-Saltani - Al-Duri's Narration on Abi Amr",
    "url": "https://qurango.net/radio/muftah_alsaltany_aldori_an_abi_amr"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-duri-kis",
    "station": "مفتاح السلطني - رواية الدوري عن الكسائي",
    "ar": "مفتاح السلطني - رواية الدوري عن الكسائي",
    "en": "Muftah Al-Saltani - Al-Duri's Narration on Al-Kisai",
    "url": "https://qurango.net/radio/muftah_alsaltany_aldorai"
  },
  {
    "category": "rewayat",
    "rewaya": "rewaya-yaqub",
    "station": "ياسر المزروعي - قراءة يعقوب الحضرمي بروايتي رويس وروح",
    "ar": "ياسر المزروعي - قراءة يعقوب الحضرمي بروايتي رويس وروح",
    "en": "Yasser Al-Mazrooi - Yaqoub Al-Hadrami's Reading with the Narrations of Ruwais and Rawh",
    "url": "https://backup.qurango.net/radio/yasser_almazroyee"
  }
];

// ----- translationStations -----
const translationStations = [
  { station: 'القرآن باللغة الإنجليزية -عبدالباسط عبدالصمد',                       ar: 'القرآن باللغة الإنجليزية -عبدالباسط عبدالصمد',                        en: 'Translation of the meanings of the Quran in English Abdul Basit',                         url: 'https://qurango.net/radio/translation_quran_english_basit',        extraAttr: { 'data-basit': 'true' } },
  { station: 'القرآن باللغة الإنجليزية -ترجمة والك-عبدالباسط عبدالصمد',            ar: 'القرآن باللغة الإنجليزية -ترجمة والك-عبدالباسط عبدالصمد',             en: 'Quran in English - Walk Translation - Abdulbasit Abdulsamad',                             url: 'https://qurango.net/radio/translation_quran_english_walk_basit',   extraAttr: { 'data-basit': 'true' } },
  { station: 'ترجمة معاني القرآن باللغة الأوردية عبد الباسط',                      ar: 'ترجمة معاني القرآن باللغة الأوردية عبد الباسط',                       en: 'قرآن کے معانی کا اردو میں ترجمہ عبدالباسط',                                               url: 'https://backup.qurango.net/radio/translation_quran_urdu_basit',    extraAttr: { 'data-basit': 'true' } },
  { station: 'ترجمة معاني القرآن باللغة الأوردية - المنشاوي',                       ar: 'ترجمة معاني القرآن باللغة الأوردية - المنشاوي',                        en: 'قرآن کے معانی کا اردو میں ترجمہ - محمد المنشاوي',                                         url: 'https://qurango.net/radio/translation_quran_urdu_minsh' },
  { station: 'القرآن باللغة الأوردية - عبدالرحمن و سعود الشريم',                   ar: 'القرآن باللغة الأوردية - عبدالرحمن و سعود الشريم',                    en: 'اردو میں قرآن - عبدالرحمن اور سعود الشریم',                                               url: 'https://qurango.net/radio/translation_quran_urdu_sds_shur' },
  { station: 'ترجمة معاني القرآن باللغة البوسنية - الحصرى',                         ar: 'ترجمة معاني القرآن باللغة البوسنية - الحصرى',                          en: "Prevođenje značenja Kur'ana na bosanski jezik - Al Hosary",                                url: 'https://qurango.net/radio/translation_quran_bosnia',               extraAttr: { 'data-hussary': 'true' } },
  { station: 'ترجمة معاني القرآن باللغة الفرنسية - على الحذيفى',                   ar: 'ترجمة معاني القرآن باللغة الفرنسية - على الحذيفى',                    en: 'Traduire les significations du Coran en français - Ali Al-Hudhayfi',                      url: 'https://qurango.net/radio/translation_quran_french' },
  { station: 'المختصر في تفسير القرآن الكريم باللغة الفرنسية',                      ar: 'المختصر في تفسير القرآن الكريم باللغة الفرنسية',                       en: 'Interprétation abrégée du Saint Coran en français',                                        url: 'https://backup.qurango.net/radio/mokhtasr-french' },
  { station: 'ترجمة معاني القرآن باللغة البرتغالية - على الحذيفى',                  ar: 'ترجمة معاني القرآن باللغة البرتغالية - على الحذيفى',                   en: 'Traduzir os significados do Alcorão para Português - Ali Al-Hudhayfi',                    url: 'https://qurango.net/radio/translation_quran_portuguese' },
  { station: 'ترجمة معاني القرآن باللغة المجرية على الحذيفى',                       ar: 'ترجمة معاني القرآن باللغة المجرية على الحذيفى',                        en: 'Al-Hudhayfi a Korán jelentéseinek magyar fordítása',                                       url: 'https://qurango.net/radio/translation_quran_hungarian' },
  { station: 'ترجمة معاني القرآن باللغة التركية - سعد الغامدى',                     ar: 'ترجمة معاني القرآن باللغة التركية - سعد الغامدى',                      en: "Kuran'ın Anlamlarını Türkçeye Çevirmek - Saad Al-Ghamdi",                                 url: 'https://qurango.net/radio/translation_quran_turkish' },
  { station: 'ترجمة معاني القرآن باللغة الكردية - سعد الغامدى',                     ar: 'ترجمة معاني القرآن باللغة الكردية - سعد الغامدى',                      en: "Wergerandina wateyên Qur'anê bo zimanê Kurdî - Saad El-Ghamdî",                          url: 'https://qurango.net/radio/translation_quran_kurdish' },
  { station: 'ترجمة معاني القرآن باللغة الأسبانية',                                 ar: 'ترجمة معاني القرآن باللغة الأسبانية',                                  en: 'Traduciendo los significados del Corán al español - Mishari',                             url: 'https://qurango.net/radio/translation_quran_spanish_afs' },
  { station: 'ترجمة معاني القرآن باللغة الفارسية - سعد الغامدى',                   ar: 'ترجمة معاني القرآن باللغة الفارسية - سعد الغامدى',                    en: 'ترجمه معانی قرآن به فارسی - سعد الغامدی',                                                 url: 'https://qurango.net/radio/translation_quran_farsi' },
  { station: 'ترجمه معانی قرآن به زبان فارسی - اهل قرآن',                          ar: 'ترجمة معاني القرآن باللغة الفارسية - أهل القرآن',                      en: 'ترجمه معانی قرآن به زبان فارسی - اهل قرآن',                                               url: 'https://backup.qurango.net/radio/farsi-trans' },
  { station: 'ترجمة معاني القرآن باللغة الإنجليزية - عبدالله بصفر',                ar: 'ترجمة معاني القرآن باللغة الإنجليزية - عبدالله بصفر',                 en: 'Translation of the meanings of the Quran in English - Abdullah Basfar',                   url: 'https://qurango.net/radio/translation_quran_english_bsfr' },
  { station: "Përkthimi i kuptimeve të Kur'anit në gjuhën shqipe – Abdullah Basfar", ar: 'ترجمة معاني القرآن باللغة الألبانية - عبدالله بصفر',                  en: "Përkthimi i kuptimeve të Kur'anit në gjuhën shqipe – Abdullah Basfar",                   url: 'https://qurango.net/radio/translation_quran_albanian' },
  { station: 'Μετάφραση των σημασιών του Κορανίου στα ελληνικά – Τζιχάντ Χαλίλ',   ar: 'ترجمة معاني القرآن باللغة اليونانية جهاد خليل',                       en: 'Μετάφραση των σημασιών του Κορανίου στα ελληνικά – Τζιχάντ Χαλίλ',                      url: 'https://qurango.net/radio/translation_quran_greek' },
  { station: 'Asuqel n inumak n Leqran ɣer tutlayt tamaziɣt – Jihadi Al-Hussein',   ar: 'ترجمة معاني القرآن باللغة الأمازيغية جهادي الحسين',                   en: 'Asuqel n inumak n Leqran ɣer tutlayt tamaziɣt – Jihadi Al-Hussein',                      url: 'https://qurango.net/radio/translation_quran_tamazight' },
  { station: 'Übersetzung der Bedeutungen des Korans ins Deutsche',                   ar: 'ترجمة معاني القرآن باللغة الألمانية',                                  en: 'Übersetzung der Bedeutungen des Korans ins Deutsche',                                      url: 'https://qurango.net/radio/translation_quran_german' },
  { station: 'Перевод смыслов Корана на русский язык',                               ar: 'ترجمة معاني القرآن باللغة الروسية',                                    en: 'Перевод смыслов Корана на русский язык',                                                   url: 'https://backup.qurango.net/radio/translation_quran_Russia' },
  { station: '将《古兰经》的含义翻译成中文',                                          ar: 'ترجمة معاني القرآن باللغة الصينية',                                    en: '将《古兰经》的含义翻译成中文',                                                             url: 'https://qurango.net/radio/translation_quran_chinese' },
  { station: 'المختصر في تفسير القرآن الكريم باللغة القيرقيزية',                    ar: 'المختصر في تفسير القرآن الكريم باللغة القيرقيزية',                     en: 'Кыскача Курандын түшүндүрмөсү',                                                             url: 'https://backup.qurango.net/radio/mokhtasr-grgstan' },
  { station: 'المختصر في تفسير القرآن الكريم باللغة الهوساوية',                     ar: 'المختصر في تفسير القرآن الكريم باللغة الهوساوية',                      en: "Takaitaccen Tafsirin Al-Qur'an a Hausa",                                                   url: 'https://backup.qurango.net/radio/mokhtasr-husa' },
];

// ----- surahStations -----
const surahStations = [
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفاتحة",
    "ar": "سورة الفاتحة",
    "en": "Surah Al-Fatihah",
    arch: "surah/surah-al-fatihah", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/3"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البقرة",
    "ar": "سورة البقرة",
    "en": "Surah Al-Baqarah",
    arch: "surah/surah-al-baqarah", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/4"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة آل عمران",
    "ar": "سورة آل عمران",
    "en": "Surah Al-Imran",
    arch: "surah/surah-al-imran", urlCount: 34,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/52"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النساء",
    "ar": "سورة النساء",
    "en": "Surah An-Nisa",
    arch: "surah/surah-an-nisa", urlCount: 31,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/79"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المائدة",
    "ar": "سورة المائدة",
    "en": "Surah Al-Ma'idah",
    arch: "surah/surah-al-ma-idah", urlCount: 23,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/108"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأنعام",
    "ar": "سورة الأنعام",
    "en": "Surah Al-An'am",
    arch: "surah/surah-al-an-am", urlCount: 29,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/130"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأعراف",
    "ar": "سورة الأعراف",
    "en": "Surah Al-A'raf",
    arch: "surah/surah-al-a-raf", urlCount: 30,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/153"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأنفال",
    "ar": "سورة الأنفال",
    "en": "Surah Al-Anfal",
    arch: "surah/surah-al-anfal", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/179"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التوبة",
    "ar": "سورة التوبة",
    "en": "Surah At-Tawbah",
    arch: "surah/surah-at-tawbah", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/189"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة يونس",
    "ar": "سورة يونس",
    "en": "Surah Yunus",
    arch: "surah/surah-yunus", urlCount: 34,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/210"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة هود",
    "ar": "سورة هود",
    "en": "Surah Hud",
    arch: "surah/surah-hud", urlCount: 33,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/223"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة يوسف",
    "ar": "سورة يوسف",
    "en": "Surah Yusuf",
    arch: "surah/surah-yusuf", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/237"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الرعد",
    "ar": "سورة الرعد",
    "en": "Surah Ar-Ra'd",
    arch: "surah/surah-ar-ra-d", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/251"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة إبراهيم",
    "ar": "سورة إبراهيم",
    "en": "Surah Ibrahim",
    arch: "surah/surah-ibrahim", urlCount: 34,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/257"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحجر",
    "ar": "سورة الحجر",
    "en": "Surah Al-Hijr",
    arch: "surah/surah-al-hijr", urlCount: 33,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/264"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النحل",
    "ar": "سورة النحل",
    "en": "Surah An-Nahl",
    arch: "surah/surah-an-nahl", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/269"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الإسراء",
    "ar": "سورة الإسراء",
    "en": "Surah Al-Isra",
    arch: "surah/surah-al-isra", urlCount: 37,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/284"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "إذاعة سورة الكهف",
    "ar": "إذاعة سورة الكهف",
    "en": "Surah Al-Kahf Radio",
    arch: "surah/surah-al-kahf-radio", urlCount: 33,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/295"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة مريم",
    "ar": "سورة مريم",
    "en": "Surah Maryam",
    arch: "surah/surah-maryam", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/307"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة طه",
    "ar": "سورة طه",
    "en": "Surah Taha",
    arch: "surah/surah-taha", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/314"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأنبياء",
    "ar": "سورة الأنبياء",
    "en": "Surah Al-Anbiya",
    arch: "surah/surah-al-anbiya", urlCount: 37,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/324"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحج",
    "ar": "سورة الحج",
    "en": "Surah Al-Hajj",
    arch: "surah/surah-al-hajj", urlCount: 37,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/334"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المؤمنون",
    "ar": "سورة المؤمنون",
    "en": "Surah Al-Mu'minun",
    arch: "surah/surah-al-mu-minun", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/344"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النور",
    "ar": "سورة النور",
    "en": "Surah An-Nur",
    arch: "surah/surah-an-nur", urlCount: 37,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/352"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفرقان",
    "ar": "سورة الفرقان",
    "en": "Surah Al-Furqan",
    arch: "surah/surah-al-furqan", urlCount: 37,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/361"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشعراء",
    "ar": "سورة الشعراء",
    "en": "Surah Ash-Shu'ara",
    arch: "surah/surah-ash-shu-ara", urlCount: 37,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/369"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النمل",
    "ar": "سورة النمل",
    "en": "Surah An-Naml",
    arch: "surah/surah-an-naml", urlCount: 16,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/379"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القصص",
    "ar": "سورة القصص",
    "en": "Surah Al-Qasas",
    arch: "surah/surah-al-qasas", urlCount: 16,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/387"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العنكبوت",
    "ar": "سورة العنكبوت",
    "en": "Surah Al-Ankabut",
    arch: "surah/surah-al-ankabut", urlCount: 17,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/398"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الروم",
    "ar": "سورة الروم",
    "en": "Surah Ar-Rum",
    arch: "surah/surah-ar-rum", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/406"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة لقمان",
    "ar": "سورة لقمان",
    "en": "Surah Luqman",
    arch: "surah/surah-luqman", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/413"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة السجدة",
    "ar": "سورة السجدة",
    "en": "Surah As-Sajdah",
    arch: "surah/surah-as-sajdah", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/417"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأحزاب",
    "ar": "سورة الأحزاب",
    "en": "Surah Al-Ahzab",
    arch: "surah/surah-al-ahzab", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/420"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة سبأ",
    "ar": "سورة سبأ",
    "en": "Surah Saba",
    arch: "surah/surah-saba", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/430"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة فاطر",
    "ar": "سورة فاطر",
    "en": "Surah Fatir",
    arch: "surah/surah-fatir", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/436"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة يس",
    "ar": "سورة يس",
    "en": "Surah Ya-Sin",
    arch: "surah/surah-ya-sin", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/442"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الصافات",
    "ar": "سورة الصافات",
    "en": "Surah As-Saffat",
    arch: "surah/surah-as-saffat", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/448"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة ص",
    "ar": "سورة ص",
    "en": "Surah Sad",
    arch: "surah/surah-sad", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/455"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الزمر",
    "ar": "سورة الزمر",
    "en": "Surah Az-Zumar",
    arch: "surah/surah-az-zumar", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/460"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة غافر",
    "ar": "سورة غافر",
    "en": "Surah Ghafir",
    arch: "surah/surah-ghafir", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/469"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة فصلت",
    "ar": "سورة فصلت",
    "en": "Surah Fussilat",
    arch: "surah/surah-fussilat", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/479"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشورى",
    "ar": "سورة الشورى",
    "en": "Surah Ash-Shura",
    arch: "surah/surah-ash-shura", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/485"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الزخرف",
    "ar": "سورة الزخرف",
    "en": "Surah Az-Zukhruf",
    arch: "surah/surah-az-zukhruf", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/491"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الدخان",
    "ar": "سورة الدخان",
    "en": "Surah Ad-Dukhan",
    arch: "surah/surah-ad-dukhan", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/496"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الجاثية",
    "ar": "سورة الجاثية",
    "en": "Surah Al-Jathiyah",
    arch: "surah/surah-al-jathiyah", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/501"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأحقاف",
    "ar": "سورة الأحقاف",
    "en": "Surah Al-Ahqaf",
    arch: "surah/surah-al-ahqaf", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/504"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة محمد",
    "ar": "سورة محمد",
    "en": "Surah Muhammad",
   arch: "surah/surah-muhammad", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/509"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفتح",
    "ar": "سورة الفتح",
    "en": "Surah Al-Fath",
   arch: "surah/surah-al-fath", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/513"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحجرات",
    "ar": "سورة الحجرات",
    "en": "Surah Al-Hujurat",
   arch: "surah/surah-al-hujurat", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/517"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة ق",
    "ar": "سورة ق",
    "en": "Surah Qaf",
   arch: "surah/surah-qaf", urlCount: 36,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/520"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الذاريات",
    "ar": "سورة الذاريات",
    "en": "Surah Adh-Dhariyat",
   arch: "surah/surah-adh-dhariyat", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/522"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الطور",
    "ar": "سورة الطور",
    "en": "Surah At-Tur",
    arch: "surah/surah-at-tur", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/525"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النجم",
    "ar": "سورة النجم",
    "en": "Surah An-Najm",
   arch: "surah/surah-an-najm", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/528"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القمر",
    "ar": "سورة القمر",
    "en": "Surah Al-Qamar",
   arch: "surah/surah-al-qamar", urlCount: 35,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/530"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الرحمن",
    "ar": "سورة الرحمن",
    "en": "Surah Ar-Rahman",
    arch: "surah/surah-ar-rahman", urlCount: 31,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/533"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الواقعة",
    "ar": "سورة الواقعة",
    "en": "Surah Al-Waqiah",
    arch: "surah/surah-al-waqiah", urlCount: 33,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/536"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحديد",
    "ar": "سورة الحديد",
    "en": "Surah Al-Hadid",
    arch: "surah/surah-al-hadid", urlCount: 34,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/539"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المجادلة",
    "ar": "سورة المجادلة",
    "en": "Surah Al-Mujadila",
    arch: "surah/surah-al-mujadila", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/544"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحشر",
    "ar": "سورة الحشر",
    "en": "Surah Al-Hashr",
    arch: "surah/surah-al-hashr", urlCount: 19,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/547"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الممتحنة",
    "ar": "سورة الممتحنة",
    "en": "Surah Al-Mumtahanah",
    arch: "surah/surah-al-mumtahanah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/551"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الصف",
    "ar": "سورة الصف",
    "en": "Surah As-Saff",
    arch: "surah/surah-as-saff", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/553"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الجمعة",
    "ar": "سورة الجمعة",
    "en": "Surah Al-Jumuah",
    arch: "surah/surah-al-jumuah", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/555"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المنافقون",
    "ar": "سورة المنافقون",
    "en": "Surah Al-Munafiqun",
    arch: "surah/surah-al-munafiqun", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/556"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التغابن",
    "ar": "سورة التغابن",
    "en": "Surah At-Taghabun",
    arch: "surah/surah-at-taghabun", urlCount: 19,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/558"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الطلاق",
    "ar": "سورة الطلاق",
    "en": "Surah At-Talaq",
    arch: "surah/surah-at-talaq", urlCount: 19,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/560"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التحريم",
    "ar": "سورة التحريم",
    "en": "Surah At-Tahrim",
    arch: "surah/surah-at-tahrim", urlCount: 19,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/562"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "إذاعة سورة الملك",
    "ar": "إذاعة سورة الملك",
    "en": "Radio Surah Al-Mulk",
    arch: "surah/radio-surah-al-mulk", urlCount: 22,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/564"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القلم",
    "ar": "سورة القلم",
    "en": "Surah Al-Qalam",
    arch: "surah/surah-al-qalam", urlCount: 19,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/566"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحاقة",
    "ar": "سورة الحاقة",
    "en": "Surah Al-Haqqah",
    arch: "surah/surah-al-haqqah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/568"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المعارج",
    "ar": "سورة المعارج",
    "en": "Surah Al-Maarij",
    arch: "surah/surah-al-maarij", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/570"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة نوح",
    "ar": "سورة نوح",
    "en": "Surah Nuh",
    arch: "surah/surah-nuh", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/572"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الجن",
    "ar": "سورة الجن",
    "en": "Surah Al-Jinn",
    arch: "surah/surah-al-jinn", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/574"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المزمل",
    "ar": "سورة المزمل",
    "en": "Surah Al-Muzzammil",
    arch: "surah/surah-al-muzzammil", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/576"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المدثر",
    "ar": "سورة المدثر",
    "en": "Surah Al-Muddaththir",
    arch: "surah/surah-al-muddaththir", urlCount: 20,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/577"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القيامة",
    "ar": "سورة القيامة",
    "en": "Surah Al-Qiyamah",
    arch: "surah/surah-al-qiyamah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/579"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الانسان",
    "ar": "سورة الانسان",
    "en": "Surah Al-Insan",
    arch: "surah/surah-al-insan", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/580"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المرسلات",
    "ar": "سورة المرسلات",
    "en": "Surah Al-Mursalat",
    arch: "surah/surah-al-mursalat", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/582"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النبأ",
    "ar": "سورة النبأ",
    "en": "Surah An-Naba",
    arch: "surah/surah-an-naba", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/584"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النازعات",
    "ar": "سورة النازعات",
    "en": "Surah An-Nazi'at",
    arch: "surah/surah-an-nazi-at", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/585"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة عبس",
    "ar": "سورة عبس",
    "en": "Surah Abasa",
    arch: "surah/surah-abasa", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/587"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التكوير",
    "ar": "سورة التكوير",
    "en": "Surah At-Takwir",
    arch: "surah/surah-at-takwir", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/588"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الانفطار",
    "ar": "سورة الانفطار",
    "en": "Surah Al-Infitar",
    arch: "surah/surah-al-infitar", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/589"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المطففين",
    "ar": "سورة المطففين",
    "en": "Surah Al-Mutaffifin",
    arch: "surah/surah-al-mutaffifin", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/589"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الانشقاق",
    "ar": "سورة الانشقاق",
    "en": "Surah Al-Inshiqaq",
    arch: "surah/surah-al-inshiqaq", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/591"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البروج",
    "ar": "سورة البروج",
    "en": "Surah Al-Buruj",
    arch: "surah/surah-al-buruj", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/592"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الطارق",
    "ar": "سورة الطارق",
    "en": "Surah At-Tariq",
    arch: "surah/surah-at-tariq", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/593"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأعلى",
    "ar": "سورة الأعلى",
    "en": "Surah Al-A'la",
    arch: "surah/surah-al-a-la", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/593"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الغاشية",
    "ar": "سورة الغاشية",
    "en": "Surah Al-Ghashiyah",
    arch: "surah/surah-al-ghashiyah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/594"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفجر",
    "ar": "سورة الفجر",
    "en": "Surah Al-Fajr",
    arch: "surah/surah-al-fajr", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/595"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البلد",
    "ar": "سورة البلد",
    "en": "Surah Al-Balad",
    arch: "surah/surah-al-balad", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/596"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشمس",
    "ar": "سورة الشمس",
    "en": "Surah Ash-Shams",
    arch: "surah/surah-ash-shams", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/597"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الليل",
    "ar": "سورة الليل",
    "en": "Surah Al-Lail",
    arch: "surah/surah-al-lail", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/597"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الضحى",
    "ar": "سورة الضحى",
    "en": "Surah Ad-Dhuha",
    arch: "surah/surah-ad-dhuha", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/598"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشرح",
    "ar": "سورة الشرح",
    "en": "Surah Ash-Sharh",
    arch: "surah/surah-ash-sharh", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/596"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التين",
    "ar": "سورة التين",
    "en": "Surah At-Tin",
    arch: "surah/surah-at-tin", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/599"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العلق",
    "ar": "سورة العلق",
    "en": "Surah Al-Alaq",
    arch: "surah/surah-al-alaq", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/597"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القدر",
    "ar": "سورة القدر",
    "en": "Surah Al-Qadr",
    arch: "surah/surah-al-qadr", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/600"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البينة",
    "ar": "سورة البينة",
    "en": "Surah Al-Bayyinah",
    arch: "surah/surah-al-bayyinah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/600"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الزلزلة",
    "ar": "سورة الزلزلة",
    "en": "Surah Az-Zalzalah",
    arch: "surah/surah-az-zalzalah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/601"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العاديات",
    "ar": "سورة العاديات",
    "en": "Surah Al-'Adiyat",
    arch: "surah/surah-al-adiyat", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/599"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القارعة",
    "ar": "سورة القارعة",
    "en": "Surah Al-Qari'ah",
    arch: "surah/surah-al-qari-ah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/602"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التكاثر",
    "ar": "سورة التكاثر",
    "en": "Surah Al-Takathur",
    arch: "surah/surah-al-takathur", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/600"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العصر",
    "ar": "سورة العصر",
    "en": "Surah Al-'Asr",
    arch: "surah/surah-al-asr", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/603"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الهمزة",
    "ar": "سورة الهمزة",
    "en": "Surah Al-Humzah",
    arch: "surah/surah-al-humzah", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/601"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفيل",
    "ar": "سورة الفيل",
    "en": "Surah Al-Fil",
    arch: "surah/surah-al-fil", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/603"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة قريش",
    "ar": "سورة قريش",
    "en": "Surah Quraish",
    arch: "surah/surah-quraish", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/604"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الماعون",
    "ar": "سورة الماعون",
    "en": "Surah Al-Ma'un",
    arch: "surah/surah-al-ma-un", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/604"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الكوثر",
    "ar": "سورة الكوثر",
    "en": "Surah Al-Kawthar",
    arch: "surah/surah-al-kawthar", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/602"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الكافرون",
    "ar": "سورة الكافرون",
    "en": "Surah Al-Kafirun",
    arch: "surah/surah-al-kafirun", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/605"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النصر",
    "ar": "سورة النصر",
    "en": "Surah An-Nasr",
    arch: "surah/surah-an-nasr", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/605"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المسد",
    "ar": "سورة المسد",
    "en": "Surah Al-Masad",
    arch: "surah/surah-al-masad", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/603"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الإخلاص",
    "ar": "سورة الإخلاص",
    "en": "Surah Al-Ikhlas",
    arch: "surah/surah-al-ikhlas", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/606"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفلق",
    "ar": "سورة الفلق",
    "en": "Surah Al-Falaq",
    arch: "surah/surah-al-falaq", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/604"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الناس",
    "ar": "سورة الناس",
    "en": "Surah An-Nas",
    arch: "surah/surah-an-nas", urlCount: 21,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/604"
  }
];

// ----- monshawiiyatStations -----
const monshawiiyatStations = [
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الفاتحة",
    "ar": "ما تيسر من سورة الفاتحة",
    "en": "Ma Tayassar from Surat Al-Fatiha",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-fatiha", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/3"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة البقرة",
    "ar": "ما تيسر من سورة البقرة",
    "en": "Ma Tayassar from Surat Al-Baqara",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-baqara", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/4"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة آل عمران",
    "ar": "ما تيسر من سورة آل عمران",
    "en": "Ma Tayassar from Surat Aal-Imran",
    arch: "monshawiiyat/ma-tayassar-from-surat-aal-imran", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/52"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النساء",
    "ar": "ما تيسر من سورة النساء",
    "en": "Ma Tayassar from Surat An-Nisaa",
    arch: "monshawiiyat/ma-tayassar-from-surat-an-nisaa", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/79"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المائدة",
    "ar": "ما تيسر من سورة المائدة",
    "en": "Ma Tayassar from Surat Al-Ma'idah",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-ma-idah", urlCount: 5,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/108"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأنعام",
    "ar": "ما تيسر من سورة الأنعام",
    "en": "Ma Tayassar from Surat Al-An'am",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-an-am", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/130"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأعراف",
    "ar": "ما تيسر من سورة الأعراف",
    "en": "Ma Tayassar from Surat Al-A'raf",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-a-raf", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/153"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأنفال",
    "ar": "ما تيسر من سورة الأنفال",
    "en": "Ma Tayassar from Surat Al-Anfal",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-anfal", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/179"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة التوبة",
    "ar": "ما تيسر من سورة التوبة",
    "en": "Ma Tayassar from Surat At-Tawbah",
    arch: "monshawiiyat/ma-tayassar-from-surat-at-tawbah", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/189"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة يونس",
    "ar": "ما تيسر من سورة يونس",
    "en": "Ma Tayassar from Surat Yunus",
    arch: "monshawiiyat/ma-tayassar-from-surat-yunus", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/210"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة هود",
    "ar": "ما تيسر من سورة هود",
    "en": "Ma Tayassar from Surat Hud",
    arch: "monshawiiyat/ma-tayassar-from-surat-hud", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/223"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة يوسف",
    "ar": "ما تيسر من سورة يوسف",
    "en": "Ma Tayassar from Surat Yusuf",
    arch: "monshawiiyat/ma-tayassar-from-surat-yusuf", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/237"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الرعد",
    "ar": "ما تيسر من سورة الرعد",
    "en": "Ma Tayassar from Surat Ar-Ra'd",
    arch: "monshawiiyat/ma-tayassar-from-surat-ar-ra-d", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/251"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة ابراهيم",
    "ar": "ما تيسر من سورة ابراهيم",
    "en": "Ma Tayassar from Surat Ibrahim",
    arch: "monshawiiyat/ma-tayassar-from-surat-ibrahim", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/257"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحجر",
    "ar": "ما تيسر من سورة الحجر",
    "en": "Ma Tayassar from Surat Al-Hijr",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-hijr", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/264"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النحل",
    "ar": "ما تيسر من سورة النحل",
    "en": "Ma Tayassar from Surat An-Nahl",
    arch: "monshawiiyat/ma-tayassar-from-surat-an-nahl", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/269"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الإسراء",
    "ar": "ما تيسر من سورة الإسراء",
    "en": "Ma Tayassar from Surat Al-Israa",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-israa", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/284"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الكهف",
    "ar": "ما تيسر من سورة الكهف",
    "en": "Ma Tayassar from Surat Al-Kahf",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-kahf", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/295"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة مريم",
    "ar": "ما تيسر من سورة مريم",
    "en": "Ma Tayassar from Surat Maryam",
    arch: "monshawiiyat/ma-tayassar-from-surat-maryam", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/307"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة طه",
    "ar": "ما تيسر من سورة طه",
    "en": "Ma Tayassar from Surat Taha",
    arch: "monshawiiyat/ma-tayassar-from-surat-taha", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/314"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأنبياء",
    "ar": "ما تيسر من سورة الأنبياء",
    "en": "Ma Tayassar from Surat Al-Anbiya",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-anbiya", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/324"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحج",
    "ar": "ما تيسر من سورة الحج",
    "en": "Ma Tayassar from Surat Al-Hajj",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-hajj", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/334"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المؤمنون",
    "ar": "ما تيسر من سورة المؤمنون",
    "en": "Ma Tayassar from Surat Al-Mu’minoon",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-mu-minoon", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/344"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النور",
    "ar": "ما تيسر من سورة النور",
    "en": "Ma Tayassar from Surat An-Nur",
    arch: "monshawiiyat/ma-tayassar-from-surat-an-nur", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/352"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الفرقان",
    "ar": "ما تيسر من سورة الفرقان",
    "en": "Ma Tayassar from Surat Al-Furqan",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-furqan", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/361"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الشعراء",
    "ar": "ما تيسر من سورة الشعراء",
    "en": "Ma Tayassar from Surat Ash-Shu'ara",
    arch: "monshawiiyat/ma-tayassar-from-surat-ash-shu-ara", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/369"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النمل",
    "ar": "ما تيسر من سورة النمل",
    "en": "Ma Tayassar from Surat An-Naml",
    arch: "monshawiiyat/ma-tayassar-from-surat-an-naml", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/379"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القصص",
    "ar": "ما تيسر من سورة القصص",
    "en": "Ma Tayassar from Surat Al-Qasas",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-qasas", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/387"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة العنكبوت",
    "ar": "ما تيسر من سورة العنكبوت",
    "en": "Ma Tayassar from Surat Al-Ankaboot",
    arch: "monshawiiyat/ma-tayassar-from-surat-al-ankaboot", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/398"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الروم",
    "ar": "ما تيسر من سورة الروم",
    "en": "Ma Tayassar from Surat Ar-Rum",
    arch: "monshawiiyat/ma-tayassar-from-surat-ar-rum", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/406"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة لقمان",
    "ar": "ما تيسر من سورة لقمان",
    "en": "Ma Tayassar from Surah Luqman",
    arch: "monshawiiyat/ma-tayassar-from-surah-luqman", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/413"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة السجدة",
    "ar": "ما تيسر من سورة السجدة",
    "en": "Ma Tayassar from Surah As-Sajdah",
    arch: "monshawiiyat/ma-tayassar-from-surah-as-sajdah", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/417"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأحزاب",
    "ar": "ما تيسر من سورة الأحزاب",
    "en": "Ma Tayassar from Surah Al-Ahzab",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-ahzab", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/420"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة سبأ",
    "ar": "ما تيسر من سورة سبأ",
    "en": "Ma Tayassar from Surah Saba",
    arch: "monshawiiyat/ma-tayassar-from-surah-saba", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/430"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة فاطر",
    "ar": "ما تيسر من سورة فاطر",
    "en": "Ma Tayassar from Surah Fatir",
    arch: "monshawiiyat/ma-tayassar-from-surah-fatir", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/436"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة يس",
    "ar": "ما تيسر من سورة يس",
    "en": "Ma Tayassar from Surah Ya-Sin",
    arch: "monshawiiyat/ma-tayassar-from-surah-ya-sin", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/442"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الصافات",
    "ar": "ما تيسر من سورة الصافات",
    "en": "Ma Tayassar from Surah As-Saffat",
    arch: "monshawiiyat/ma-tayassar-from-surah-as-saffat", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/448"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة ص",
    "ar": "ما تيسر من سورة ص",
    "en": "Ma Tayassar from Surah Sad",
    arch: "monshawiiyat/ma-tayassar-from-surah-sad", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/455"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الزمر",
    "ar": "ما تيسر من سورة الزمر",
    "en": "Ma Tayassar from Surah Az-Zumar",
    arch: "monshawiiyat/ma-tayassar-from-surah-az-zumar", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/460"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة غافر",
    "ar": "ما تيسر من سورة غافر",
    "en": "Ma Tayassar from Surah Ghafir",
    arch: "monshawiiyat/ma-tayassar-from-surah-ghafir", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/469"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة فصلت",
    "ar": "ما تيسر من سورة فصلت",
    "en": "Ma Tayassar from Surah Fussilat",
    arch: "monshawiiyat/ma-tayassar-from-surah-fussilat", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/479"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الشورى",
    "ar": "ما تيسر من سورة الشورى",
    "en": "Ma Tayassar from Surah Ash-Shura",
    arch: "monshawiiyat/ma-tayassar-from-surah-ash-shura", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/485"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الزخرف",
    "ar": "ما تيسر من سورة الزخرف",
    "en": "Ma Tayassar from Surah Az-Zukhruf",
    arch: "monshawiiyat/ma-tayassar-from-surah-az-zukhruf", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/491"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الدخان",
    "ar": "ما تيسر من سورة الدخان",
    "en": "Ma Tayassar from Surah Ad-Dukhan",
    arch: "monshawiiyat/ma-tayassar-from-surah-ad-dukhan", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/496"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الجاثية",
    "ar": "ما تيسر من سورة الجاثية",
    "en": "Ma Tayassar from Surah Al-Jathiya",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-jathiya", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/501"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأحقاف",
    "ar": "ما تيسر من سورة الأحقاف",
    "en": "Ma Tayassar from Surah Al-Ahqaf",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-ahqaf", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/504"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة محمد",
    "ar": "ما تيسر من سورة محمد",
    "en": "Ma Tayassar from Surah Muhammad",
    arch: "monshawiiyat/ma-tayassar-from-surah-muhammad", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/509"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الفتح",
    "ar": "ما تيسر من سورة الفتح",
    "en": "Ma Tayassar from Surah Al-Fath",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-fath", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/513"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحجرات",
    "ar": "ما تيسر من سورة الحجرات",
    "en": "Ma Tayassar from Surah Al-Hujurat",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-hujurat", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/517"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة ق",
    "ar": "ما تيسر من سورة ق",
    "en": "Ma Tayassar from Surah Qaf",
    arch: "monshawiiyat/ma-tayassar-from-surah-qaf", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/520"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الذاريات",
    "ar": "ما تيسر من سورة الذاريات",
    "en": "Ma Tayassar from Surah Adh-Dhariyat",
    arch: "monshawiiyat/ma-tayassar-from-surah-adh-dhariyat", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/522"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الطور",
    "ar": "ما تيسر من سورة الطور",
    "en": "Ma Tayassar from Surah At-Tur",
    arch: "monshawiiyat/ma-tayassar-from-surah-at-tur", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/525"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النجم",
    "ar": "ما تيسر من سورة النجم",
    "en": "Ma Tayassar from Surah An-Najm",
    arch: "monshawiiyat/ma-tayassar-from-surah-an-najm", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/528"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القمر",
    "ar": "ما تيسر من سورة القمر",
    "en": "Ma Tayassar from Surah Al-Qamar",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-qamar", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/530"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الرحمن",
    "ar": "ما تيسر من سورة الرحمن",
    "en": "Ma Tayassar from Surah Ar-Rahman",
    arch: "monshawiiyat/ma-tayassar-from-surah-ar-rahman", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/533"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الواقعة",
    "ar": "ما تيسر من سورة الواقعة",
    "en": "Ma Tayassar from Surah Al-Waqi'ah",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-waqi-ah", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/536"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحديد",
    "ar": "ما تيسر من سورة الحديد",
    "en": "Ma Tayassar from Surah Al-Hadid",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-hadid", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/539"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المجادلة",
    "ar": "ما تيسر من سورة المجادلة",
    "en": "Ma Tayassar from Surah Al-Mujadila",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-mujadila", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/544"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحشر",
    "ar": "ما تيسر من سورة الحشر",
    "en": "Ma Tayassar from Surah Al-Hashr",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-hashr", urlCount: 3,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/547"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الممتحنة",
    "ar": "ما تيسر من سورة الممتحنة",
    "en": "Ma Tayassar from Surah Al-Mumtahina",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-mumtahina", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/551"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الصف",
    "ar": "ما تيسر من سورة الصف",
    "en": "Ma Tayassar from Surah As-Saff",
    arch: "monshawiiyat/ma-tayassar-from-surah-as-saff", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/553"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الجمعة",
    "ar": "ما تيسر من سورة الجمعة",
    "en": "Ma Tayassar from Surah Al-Jumu'ah",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-jumu-ah", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/555"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المنافقون",
    "ar": "ما تيسر من سورة المنافقون",
    "en": "Ma Tayassar from Surah Al-Munafiqun",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-munafiqun", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/556"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة التغابن",
    "ar": "ما تيسر من سورة التغابن",
    "en": "Ma Tayassar from Surah At-Taghabun",
    arch: "monshawiiyat/ma-tayassar-from-surah-at-taghabun", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/558"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الطلاق",
    "ar": "ما تيسر من سورة الطلاق",
    "en": "Ma Tayassar from Surah At-Talaq",
    arch: "monshawiiyat/ma-tayassar-from-surah-at-talaq", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/560"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة التحريم",
    "ar": "ما تيسر من سورة التحريم",
    "en": "Ma Tayassar from Surah At-Tahreem",
    arch: "monshawiiyat/ma-tayassar-from-surah-at-tahreem", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/562"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الملك",
    "ar": "ما تيسر من سورة الملك",
    "en": "Ma Tayassar from Surah Al-Mulk",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-mulk", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/564"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القلم",
    "ar": "ما تيسر من سورة القلم",
    "en": "Ma Tayassar from Surah Al-Qalam",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-qalam", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/566"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحاقة",
    "ar": "ما تيسر من سورة الحاقة",
    "en": "Ma Tayassar from Surah Al-Haqqah",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-haqqah", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/568"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المعارج",
    "ar": "ما تيسر من سورة المعارج",
    "en": "Ma Tayassar from Surah Al-Ma'arij",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-ma-arij", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/570"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة نوح",
    "ar": "ما تيسر من سورة نوح",
    "en": "Ma Tayassar from Surah Nuh",
    arch: "monshawiiyat/ma-tayassar-from-surah-nuh", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/572"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الجن",
    "ar": "ما تيسر من سورة الجن",
    "en": "Ma Tayassar from Surah Al-Jinn",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-jinn", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/574"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المزمل",
    "ar": "ما تيسر من سورة المزمل",
    "en": "Ma Tayassar from Surah Al-Muzzammil",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-muzzammil", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/576"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المدثر",
    "ar": "ما تيسر من سورة المدثر",
    "en": "Ma Tayassar from Surah Al-Muddathir",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-muddathir", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/577"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القيامة",
    "ar": "ما تيسر من سورة القيامة",
    "en": "Ma Tayassar from Surah Al-Qiyamah",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-qiyamah", urlCount: 1,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/579"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الإنسان",
    "ar": "ما تيسر من سورة الإنسان",
    "en": "Ma Tayassar from Surah Al-Insan",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-insan", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/580"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المرسلات",
    "ar": "ما تيسر من سورة المرسلات",
    "en": "Ma Tayassar from Surah Al-Mursalat",
    arch: "monshawiiyat/ma-tayassar-from-surah-al-mursalat", urlCount: 2,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/582"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من جزء عمّ وقصار السور",
    "ar": "ما تيسر من جزء عمّ وقصار السور",
    "en": "Ma Tayassar from Juz Amma and Short Surahs",
    arch: "monshawiiyat/ma-tayassar-from-juz-amma-and-short-surahs", urlCount: 4,
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/584"
  }
];


// ----- tafsirStations -----
const tafsirStations = [
  {
    "category": "tafsir",
    "station": "إذاعة المختصر في التفسير",
    "ar": "إذاعة المختصر في التفسير",
    "en": "Mukhtasar Tafsir Radio",
    "url": "https://backup.qurango.net/radio/mukhtasartafsir"
  },
  {
    "category": "tafsir",
    "station": "إذاعة تفسير القران الكريم (الطبرى)",
    "ar": "(الطبرى) إذاعة تفسير القران الكريم",
    "en": "Tafsir Radio (Al-Tabari)",
    "url": "https://backup.qurango.net/radio/tabri"
  },
  {
    "category": "tafsir",
    "station": "إذاعة تفسير القران الكريم 2 (الطبرى)",
    "ar": "(الطبرى) إذاعة تفسير القران الكريم 2",
    "en": "Tafsir Radio 2 (Al-Tabari)",
    "url": "https://qurango.net/radio/tafseer"
  },
  {
    "category": "tafsir",
    "station": "إذاعة تفسير القران الكريم (السعدى)",
    "ar": "(السعدى) إذاعة تفسير القران الكريم",
    "en": "Tafsir Radio (Al-Saadi)",
    "url": "https://stream-154.zeno.fm/0ermkt2htg8uv"
  },
  {
    "category": "tafsir",
    "station": "اذاعة تفسير القران الكريم",
    "ar": "اذاعة تفسير القران الكريم",
    "en": "Quran Tafsir Radio",
    "url": "https://backup.qurango.net/radio/tafseer"
  },
  {
    "category": "tafsir",
    "station": "قناة تفسير القرآن الكريم الألوكة",
    "ar": "قناة تفسير القرآن الكريم الألوكة",
    "en": "Alukah Quran Tafsir Channel",
    "url": "https://radio.alukah.net/tafsir"
  },
  {
    "category": "tafsir",
    "station": "إذاعة تفسير غريب القرآن",
    "ar": "إذاعة تفسير غريب القرآن",
    "en": "Tafsir Ghareeb Al-Quran Radio",
    "url": "https://backup.qurango.net/radio/gareeb-quran"
  },
  {
    "category": "tafsir",
    "station": "آيات القرآن الكريم (النابلسى)",
    "ar": "(النابلسى) آيات القرآن الكريم",
    "en": "Verses of the Quran (Al-Nabulsi)",
    "url": "https://stream-155.zeno.fm/vf2hfg10d48uv"
  },
  {
    "category": "tafsir",
    "station": "قناة محمد متولي الشعراوي",
    "ar": "تفسير الشيخ محمد متولى الشعراوى",
    "en": "Sheikh Muhammad Metwally Al-Sha'rawi Channel",
    "url": "https://islamicbulletin.site:8066/stream"
  }
];

// ----- siraStations -----
const siraStations = [
{
    "category": "sira",
    "station": "إذاعة المختصر في السيرة",
    "ar": "إذاعة المختصر في السيرة",
    "en": "Mukhtasar Seerah Radio",
    "url": "https://backup.qurango.net/radio/almukhtasar_fi_alsiyra",
    "sira_sub": "seerah"
  },
{
    "category": "sira",
    "station": "إذاعة في ظلال السيرة",
    "ar": "إذاعة في ظلال السيرة",
    "en": "Fi Zilal Al-Seerah Radio",
    "url": "https://backup.qurango.net/radio/fi_zilal_alsiyra",
    "sira_sub": "seerah"
  },
{
    "category": "sira",
    "station": "الارتقاء للحديث النبوي لبنان",
    "ar": "الارتقاء للحديث النبوي لبنان",
    "en": "promote for Hadith Lebanon",
    "url": "https://s4.radio.co/s5a0c81b0f/listen",
    "sira_sub": "hadith"
  },
{
    "category": "sira",
    "station": "صحيح البخاري",
    "ar": "صحيح البخاري",
    "en": "Saheeh Al-Bukhari",
    "url": "https://backup.qurango.net/radio/saheh-bokharee",
    "sira_sub": "hadith"
  },
{
    "category": "sira",
    "station": "صحيح مسلم",
    "ar": "صحيح مسلم",
    "en": "Saheeh Muslim",
    "url": "https://backup.qurango.net/radio/saheh-muslim",
    "sira_sub": "hadith"
  },
{
    "category": "sira",
    "station": "رياض الصالحين",
    "ar": "رياض الصالحين",
    "en": "Riyadh As-Salihin",
    "url": "https://backup.qurango.net/radio/riyad",
    "sira_sub": "hadith"
  },
{
    "category": "sira",
    "station": "إذاعة السنة",
    "ar": "إذاعة السنة",
    "en": "Sunnah Radio",
    "url": "https://radiosunna.radioca.st/stream",
    "sira_sub": "hadith"
  },
{
    "category": "sira",
    "station": "رحمة للعالمين Sirah",
    "ar": "رحمة للعالمين Sirah",
    "en": "Rahmat Lil-Alamin Sirah",
    "url": "https://islamicbulletin.site:8054/stream",
    "sira_sub": "seerah"
  },
{
  "category": "sira",
  "station": "أحداث السيرة",
  "ar": "أحداث السيرة",
  "en": "Events of the Seerah",
  arch: "sira/events-of-the-seerah", urlCount: 50,
  "sira_sub": "seerah"
},
{
    "category": "sira",
    "station": "إذاعة قصص الأنبياء",
    "ar": "إذاعة قصص الأنبياء",
    "en": "Prophets Stories Radio",
    "url": "https://backup.qurango.net/radio/alanbiya",
    "sira_sub": "anbiya"
  },
{
    "category": "sira",
    "station": "إذاعة سير الصحابة",
    "ar": "إذاعة سير الصحابة",
    "en": "Sahabah Radio",
    "url": "https://backup.qurango.net/radio/sahabah",
    "sira_sub": "sahabah"
  },
{
  "category": "sira",
  "station": "اذاعة الصلاة على النبي ﷺ",
  "ar": "اذاعة الصلاة على النبي ﷺ",
  "en": "Salat Ala Nabi Broadcast",
  arch: "sira/salat-ala-nabi-broadcast", urlCount: 7,
  "sira_sub": "hadith"
 },
{
  "category": "sira",
  "station": "قصة آدم عليه السلام - د. علي بشير أحمد",
  "ar": "قصة آدم عليه السلام - د. علي بشير أحمد",
  "en": "Story of Adam - Dr. Ali Basheer Ahmed",
  arch: "sira/story-of-adam-dr-ali-basheer-ahmed", urlCount: 3,
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة نوح عليه السلام - د. علي بشير أحمد",
  "ar": "قصة نوح عليه السلام - د. علي بشير أحمد",
  "en": "Story of Nuh - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/04.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة هود عليه السلام - د. علي بشير أحمد",
  "ar": "قصة هود عليه السلام - د. علي بشير أحمد",
  "en": "Story of Hud - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/05.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة صالح عليه السلام - د. علي بشير أحمد",
  "ar": "قصة صالح عليه السلام - د. علي بشير أحمد",
  "en": "Story of Salih - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/06.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة إبراهيم عليه السلام - د. علي بشير أحمد",
  "ar": "قصة إبراهيم عليه السلام - د. علي بشير أحمد",
  "en": "Story of Ibrahim - Dr. Ali Basheer Ahmed",
  arch: "sira/story-of-ibrahim-dr-ali-basheer-ahmed", urlCount: 3,
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة إسماعيل وإسحاق عليهما السلام - د. علي بشير أحمد",
  "ar": "قصة إسماعيل وإسحاق عليهما السلام - د. علي بشير أحمد",
  "en": "Story of Ismail and Ishaq - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/10.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة لوط عليه السلام - د. علي بشير أحمد",
  "ar": "قصة لوط عليه السلام - د. علي بشير أحمد",
  "en": "Story of Lut - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/11.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة يعقوب ويوسف عليهما السلام - د. علي بشير أحمد",
  "ar": "قصة يعقوب ويوسف عليهما السلام - د. علي بشير أحمد",
  "en": "Story of Yaqub and Yusuf - Dr. Ali Basheer Ahmed",
  arch: "sira/story-of-yaqub-and-yusuf-dr-ali-basheer-ahmed", urlCount: 5,
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة شعيب عليه السلام - د. علي بشير أحمد",
  "ar": "قصة شعيب عليه السلام - د. علي بشير أحمد",
  "en": "Story of Shuayb - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/17.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة أيوب عليه السلام - د. علي بشير أحمد",
  "ar": "قصة أيوب عليه السلام - د. علي بشير أحمد",
  "en": "Story of Ayyub - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/18.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة يونس عليه السلام - د. علي بشير أحمد",
  "ar": "قصة يونس عليه السلام - د. علي بشير أحمد",
  "en": "Story of Yunus - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/19.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة موسى عليه السلام - د. علي بشير أحمد",
  "ar": "قصة موسى عليه السلام - د. علي بشير أحمد",
  "en": "Story of Musa - Dr. Ali Basheer Ahmed",
  arch: "sira/story-of-musa-dr-ali-basheer-ahmed", urlCount: 8,
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة داود عليه السلام - د. علي بشير أحمد",
  "ar": "قصة داود عليه السلام - د. علي بشير أحمد",
  "en": "Story of Dawud - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/28.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة سليمان عليه السلام - د. علي بشير أحمد",
  "ar": "قصة سليمان عليه السلام - د. علي بشير أحمد",
  "en": "Story of Sulaiman - Dr. Ali Basheer Ahmed",
  arch: "sira/story-of-sulaiman-dr-ali-basheer-ahmed", urlCount: 2,
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة إلياس واليسع وذو الكفل وعزير عليهم السلام - د. علي بشير أحمد",
  "ar": "قصة إلياس واليسع وذو الكفل وعزير عليهم السلام - د. علي بشير أحمد",
  "en": "Story of Ilyas, Al-Yasa, Dhul-Kifl and Uzair - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/31.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة زكريا ويحيى عليهما السلام - د. علي بشير أحمد",
  "ar": "قصة زكريا ويحيى عليهما السلام - د. علي بشير أحمد",
  "en": "Story of Zakariya and Yahya - Dr. Ali Basheer Ahmed",
  "url": "https://archive.org/download/qasas-al-anbiya-ali-bashir/32.mp3",
  "sira_sub": "anbiya"
},
{
  "category": "sira",
  "station": "قصة عيسى عليه السلام - د. علي بشير أحمد",
  "ar": "قصة عيسى عليه السلام - د. علي بشير أحمد",
  "en": "Story of Isa - Dr. Ali Basheer Ahmed",
  arch: "sira/story-of-isa-dr-ali-basheer-ahmed", urlCount: 3,
  "sira_sub": "anbiya"
},
{
    "category": "sira",
    "station": "أبو بكر الصديق رضي الله عنه",
    "ar": "أبو بكر الصديق رضي الله عنه",
    "en": "Abu Bakr Al-Siddiq",
    arch: "sira/abu-bakr-al-siddiq", urlCount: 6,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "عمر بن الخطاب رضي الله عنه",
    "ar": "عمر بن الخطاب رضي الله عنه",
    "en": "Umar ibn Al-Khattab",
    arch: "sira/umar-ibn-al-khattab", urlCount: 8,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "عثمان بن عفان رضي الله عنه",
    "ar": "عثمان بن عفان رضي الله عنه",
    "en": "Uthman ibn Affan",
    arch: "sira/uthman-ibn-affan", urlCount: 7,
    "sira_sub": "sahabah,ashara"
  },
{
  "category": "sira",
  "station": "علي بن أبي طالب رضي الله عنه",
  "ar": "علي بن أبي طالب رضي الله عنه",
  "en": "Ali ibn Abi Talib",
  arch: "sira/ali-ibn-abi-talib", urlCount: 8,
  "sira_sub": "sahabah,ashara"
},
{
  "category": "sira",
  "station": "الحسن بن علي رضي الله عنه",
  "ar": "الحسن بن علي رضي الله عنه",
  "en": "Al-Hasan ibn Ali",
  arch: "sira/al-hasan-ibn-ali", urlCount: 7,
  "sira_sub": "sahabah"
},
{
  "category": "sira",
  "station": "الحسين بن علي رضي الله عنه",
  "ar": "الحسين بن علي رضي الله عنه",
  "en": "Al-Husayn ibn Ali",
  arch: "sira/al-husayn-ibn-ali", urlCount: 5,
  "sira_sub": "sahabah"
},
{
    "category": "sira",
    "station": "أبو عبيدة بن الجراح رضي الله عنه",
    "ar": "أبو عبيدة بن الجراح رضي الله عنه",
    "en": "Abu Ubaidah ibn al-Jarrah",
    arch: "sira/abu-ubaidah-ibn-al-jarrah", urlCount: 3,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "طلحة بن عبيدالله التيمي رضي الله عنه",
    "ar": "طلحة بن عبيدالله التيمي رضي الله عنه",
    "en": "Talhah ibn Ubaydullah Al-Taymi",
    arch: "sira/talhah-ibn-ubaydullah-al-taymi", urlCount: 4,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "الزبير بن العوام رضي الله عنه",
    "ar": "الزبير بن العوام رضي الله عنه",
    "en": "Al-Zubayr ibn Al-Awwam",
    arch: "sira/al-zubayr-ibn-al-awwam", urlCount: 4,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "سعد بن أبي وقاص رضي الله عنه",
    "ar": "سعد بن أبي وقاص رضي الله عنه",
    "en": "Saad ibn Abi Waqqas",
    arch: "sira/saad-ibn-abi-waqqas", urlCount: 3,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "سعيد بن زيد رضي الله عنه",
    "ar": "سعيد بن زيد رضي الله عنه",
    "en": "Said ibn Zayd",
    arch: "sira/said-ibn-zayd", urlCount: 3,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "عبدالرحمن بن عوف رضي الله عنه",
    "ar": "عبدالرحمن بن عوف رضي الله عنه",
    "en": "Abdulrahman ibn Awf",
    arch: "sira/abdulrahman-ibn-awf", urlCount: 3,
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "حذيفة بن اليمان رضي الله عنه",
    "ar": "حذيفة بن اليمان رضي الله عنه",
    "en": "Hudhaifah ibn al-Yaman",
    arch: "sira/hudhaifah-ibn-al-yaman", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أنس بن مالك رضي الله عنه",
    "ar": "أنس بن مالك رضي الله عنه",
    "en": "Anas bin Malik",
    "url": "https://list.qurango.net/sahabah/anas-malik.mp3",
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "خالد بن الوليد رضي الله عنه",
    "ar": "خالد بن الوليد رضي الله عنه",
    "en": "Khalid ibn al-Walid",
    arch: "sira/khalid-ibn-al-walid", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "مصعب بن عمير رضي الله عنه",
    "ar": "مصعب بن عمير رضي الله عنه",
    "en": "Musab ibn Umair",
    arch: "sira/musab-ibn-umair", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن عتيك رضي الله عنه",
    "ar": "عبدالله بن عتيك رضي الله عنه",
    "en": "Abdullah ibn Atik",
    arch: "sira/abdullah-ibn-atik", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن جحش رضي الله عنه",
    "ar": "عبدالله بن جحش رضي الله عنه",
    "en": "Abdullah ibn Jahsh",
    arch: "sira/abdullah-ibn-jahsh", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الأول",
    "ar": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الأول",
    "en": "Al-Ala ibn Al-Hadrami (Part 1) (Part 1)",
    arch: "sira/al-ala-ibn-al-hadrami-part-1-part-1", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثاني",
    "ar": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثاني",
    "en": "Al-Ala ibn Al-Hadrami (Part 2) (Part 2)",
    arch: "sira/al-ala-ibn-al-hadrami-part-2-part-2", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثالث",
    "ar": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثالث",
    "en": "Al-Ala ibn Al-Hadrami (Part 3) (Part 3)",
    arch: "sira/al-ala-ibn-al-hadrami-part-3-part-3", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "المغيرة بن شعبة رضي الله عنه",
    "ar": "المغيرة بن شعبة رضي الله عنه",
    "en": "Al-Mughirah ibn Shubah",
    arch: "sira/al-mughirah-ibn-shubah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "معاذ بن عمرو بن الجموح وأخوه معوّذ رضي الله عنهما",
    "ar": "معاذ بن عمرو بن الجموح وأخوه معوّذ رضي الله عنهما",
    "en": "Muadh ibn Amr ibn Al-Jamuh and Muawwidh",
    arch: "sira/muadh-ibn-amr-ibn-al-jamuh-and-muawwidh", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "المقداد بن عمرو رضي الله عنه",
    "ar": "المقداد بن عمرو رضي الله عنه",
    "en": "Al-Miqdad ibn Amr",
    arch: "sira/al-miqdad-ibn-amr", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمرو بن أمية الضمري رضي الله عنه",
    "ar": "عمرو بن أمية الضمري رضي الله عنه",
    "en": "Amr ibn Umayyah Al-Damri",
    arch: "sira/amr-ibn-umayyah-al-damri", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن مسعود رضي الله عنه",
    "ar": "عبدالله بن مسعود رضي الله عنه",
    "en": "Abdullah ibn Masud",
    arch: "sira/abdullah-ibn-masud", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سلمان الفارسي رضي الله عنه",
    "ar": "سلمان الفارسي رضي الله عنه",
    "en": "Salman Al-Farisi",
    arch: "sira/salman-al-farisi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عكرمة بن أبي جهل رضي الله عنه",
    "ar": "عكرمة بن أبي جهل رضي الله عنه",
    "en": "Ikrimah ibn Abi Jahl",
    "url": "https://list.qurango.net/sahabah/ekremah.mp3",
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد الخير رضي الله عنه",
    "ar": "زيد الخير رضي الله عنه",
    "en": "Zayd Al-Khayr",
    "url": "https://list.qurango.net/sahabah/zid.mp3",
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عدي بن حاتم الطائي رضي الله عنه",
    "ar": "عدي بن حاتم الطائي رضي الله عنه",
    "en": "Adi ibn Hatim Al-Tai",
    arch: "sira/adi-ibn-hatim-al-tai", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو ذر الغفاري رضي الله عنه",
    "ar": "أبو ذر الغفاري رضي الله عنه",
    "en": "Abu Dharr Al-Ghifari",
    arch: "sira/abu-dharr-al-ghifari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن أم مكتوم رضي الله عنه",
    "ar": "عبدالله بن أم مكتوم رضي الله عنه",
    "en": "Abdullah ibn Umm Maktum",
    arch: "sira/abdullah-ibn-umm-maktum", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "مجزأة بن ثور السدوسي رضي الله عنه",
    "ar": "مجزأة بن ثور السدوسي رضي الله عنه",
    "en": "Mujza'ah ibn Thawr Al-Sadusi",
    arch: "sira/mujza-ah-ibn-thawr-al-sadusi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سعيد بن عامر الجمحي رضي الله عنه",
    "ar": "سعيد بن عامر الجمحي رضي الله عنه",
    "en": "Said ibn Amir Al-Jumahi",
    arch: "sira/said-ibn-amir-al-jumahi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أسيد بن الحضير رضي الله عنه",
    "ar": "أسيد بن الحضير رضي الله عنه",
    "en": "Usayd ibn Al-Hudayr",
    arch: "sira/usayd-ibn-al-hudayr", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن عباس رضي الله عنه",
    "ar": "عبدالله بن عباس رضي الله عنه",
    "en": "Abdullah ibn Abbas",
    arch: "sira/abdullah-ibn-abbas", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "النعمان بن مقرن المزني رضي الله عنه",
    "ar": "النعمان بن مقرن المزني رضي الله عنه",
    "en": "Al-Nu'man ibn Muqarrin Al-Muzani",
    arch: "sira/al-nu-man-ibn-muqarrin-al-muzani", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "صهيب الرومي رضي الله عنه",
    "ar": "صهيب الرومي رضي الله عنه",
    "en": "Suhayb Al-Rumi",
    arch: "sira/suhayb-al-rumi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو الدرداء رضي الله عنه",
    "ar": "أبو الدرداء رضي الله عنه",
    "en": "Abu Al-Darda",
    arch: "sira/abu-al-darda", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد بن حارثة رضي الله عنه",
    "ar": "زيد بن حارثة رضي الله عنه",
    "en": "Zayd ibn Harithah",
    arch: "sira/zayd-ibn-harithah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أسامة بن زيد رضي الله عنه",
    "ar": "أسامة بن زيد رضي الله عنه",
    "en": "Usamah ibn Zayd",
    arch: "sira/usamah-ibn-zayd", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمير بن سعد رضي الله عنه — في صغره",
    "ar": "عمير بن سعد رضي الله عنه — في صغره",
    "en": "Umayr ibn Saad (In His Youth) (In His Youth)",
    arch: "sira/umayr-ibn-saad-in-his-youth-in-his-youth", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمير بن سعد رضي الله عنه — في كبرة",
    "ar": "عمير بن سعد رضي الله عنه — في كبرة",
    "en": "Umayr ibn Saad (In His Adulthood) (In His Adulthood)",
    arch: "sira/umayr-ibn-saad-in-his-adulthood-in-his-adulthood", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الطفيل بن عمرو الدوسي رضي الله عنه",
    "ar": "الطفيل بن عمرو الدوسي رضي الله عنه",
    "en": "Al-Tufayl ibn Amr Al-Dawsi",
    arch: "sira/al-tufayl-ibn-amr-al-dawsi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جعفر بن أبي طالب رضي الله عنه",
    "ar": "جعفر بن أبي طالب رضي الله عنه",
    "en": "Jafar ibn Abi Talib",
    arch: "sira/jafar-ibn-abi-talib", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو سفيان بن الحارث رضي الله عنه",
    "ar": "أبو سفيان بن الحارث رضي الله عنه",
    "en": "Abu Sufyan ibn Al-Harith",
    arch: "sira/abu-sufyan-ibn-al-harith", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عقبة بن عامر الجهني رضي الله عنه",
    "ar": "عقبة بن عامر الجهني رضي الله عنه",
    "en": "Uqbah ibn Amir Al-Juhani",
    arch: "sira/uqbah-ibn-amir-al-juhani", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "بلال بن رباح رضي الله عنه",
    "ar": "بلال بن رباح رضي الله عنه",
    "en": "Bilal ibn Rabah",
    arch: "sira/bilal-ibn-rabah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "حبيب بن زيد الأنصاري رضي الله عنه",
    "ar": "حبيب بن زيد الأنصاري رضي الله عنه",
    "en": "Habib ibn Zayd Al-Ansari",
    arch: "sira/habib-ibn-zayd-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو طلحة الأنصاري رضي الله عنه",
    "ar": "أبو طلحة الأنصاري رضي الله عنه",
    "en": "Abu Talhah Al-Ansari",
    arch: "sira/abu-talhah-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "وحشي بن حرب رضي الله عنه",
    "ar": "وحشي بن حرب رضي الله عنه",
    "en": "Wahshi ibn Harb",
    arch: "sira/wahshi-ibn-harb", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن حذافة السهمي رضي الله عنه",
    "ar": "عبدالله بن حذافة السهمي رضي الله عنه",
    "en": "Abdullah ibn Hudhafah Al-Sahmi",
    arch: "sira/abdullah-ibn-hudhafah-al-sahmi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "حكيم بن حزام رضي الله عنه",
    "ar": "حكيم بن حزام رضي الله عنه",
    "en": "Hakim ibn Hizam",
    arch: "sira/hakim-ibn-hizam", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عباد بن بشر رضي الله عنه",
    "ar": "عباد بن بشر رضي الله عنه",
    "en": "Abbad ibn Bishr",
    arch: "sira/abbad-ibn-bishr", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد بن ثابت الأنصاري رضي الله عنه",
    "ar": "زيد بن ثابت الأنصاري رضي الله عنه",
    "en": "Zayd ibn Thabit Al-Ansari",
    arch: "sira/zayd-ibn-thabit-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ربيعة بن كعب رضي الله عنه",
    "ar": "ربيعة بن كعب رضي الله عنه",
    "en": "Rabiah ibn Kaab",
    arch: "sira/rabiah-ibn-kaab", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ذو البجادين رضي الله عنه",
    "ar": "ذو البجادين رضي الله عنه",
    "en": "Dhu Al-Bijadayn",
    arch: "sira/dhu-al-bijadayn", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو العاص بن الربيع رضي الله عنه",
    "ar": "أبو العاص بن الربيع رضي الله عنه",
    "en": "Abu Al-As ibn Al-Rabi",
    arch: "sira/abu-al-as-ibn-al-rabi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عاصم بن ثابت رضي الله عنه",
    "ar": "عاصم بن ثابت رضي الله عنه",
    "en": "Asim ibn Thabit",
    arch: "sira/asim-ibn-thabit", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عتبة بن غزوان رضي الله عنه",
    "ar": "عتبة بن غزوان رضي الله عنه",
    "en": "Utbah ibn Ghazwan",
    arch: "sira/utbah-ibn-ghazwan", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "نعيم بن مسعود رضي الله عنه",
    "ar": "نعيم بن مسعود رضي الله عنه",
    "en": "Nuaym ibn Masud",
    arch: "sira/nuaym-ibn-masud", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "خباب بن الأرت رضي الله عنه",
    "ar": "خباب بن الأرت رضي الله عنه",
    "en": "Khabbab ibn Al-Aratt",
    arch: "sira/khabbab-ibn-al-aratt", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الربيع بن زياد الحارثي رضي الله عنه",
    "ar": "الربيع بن زياد الحارثي رضي الله عنه",
    "en": "Al-Rabi ibn Ziyad Al-Harithi",
    arch: "sira/al-rabi-ibn-ziyad-al-harithi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمير بن وهب رضي الله عنه",
    "ar": "عمير بن وهب رضي الله عنه",
    "en": "Umayr ibn Wahb",
    arch: "sira/umayr-ibn-wahb", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن سلام رضي الله عنه",
    "ar": "عبدالله بن سلام رضي الله عنه",
    "en": "Abdullah ibn Salam",
    arch: "sira/abdullah-ibn-salam", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "خالد بن سعيد بن العاص رضي الله عنه",
    "ar": "خالد بن سعيد بن العاص رضي الله عنه",
    "en": "Khalid ibn Said ibn Al-As",
    arch: "sira/khalid-ibn-said-ibn-al-as", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سراقة بن مالك رضي الله عنه",
    "ar": "سراقة بن مالك رضي الله عنه",
    "en": "Suraqah ibn Malik",
    arch: "sira/suraqah-ibn-malik", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "فيروز الديلمي رضي الله عنه",
    "ar": "فيروز الديلمي رضي الله عنه",
    "en": "Fayruz Al-Daylami",
    arch: "sira/fayruz-al-daylami", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ثابت بن قيس الأنصاري رضي الله عنه",
    "ar": "ثابت بن قيس الأنصاري رضي الله عنه",
    "en": "Thabit ibn Qays Al-Ansari",
    arch: "sira/thabit-ibn-qays-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو هريرة الدوسي رضي الله عنه",
    "ar": "أبو هريرة الدوسي رضي الله عنه",
    "en": "Abu Hurayrah Al-Dawsi",
    arch: "sira/abu-hurayrah-al-dawsi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سلمة بن قيس الأشجعي رضي الله عنه",
    "ar": "سلمة بن قيس الأشجعي رضي الله عنه",
    "en": "Salamah ibn Qays Al-Ashjai",
    arch: "sira/salamah-ibn-qays-al-ashjai", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "معاذ بن جبل رضي الله عنه",
    "ar": "معاذ بن جبل رضي الله عنه",
    "en": "Muadh ibn Jabal",
    arch: "sira/muadh-ibn-jabal", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "البراء بن مالك الأنصاري رضي الله عنه",
    "ar": "البراء بن مالك الأنصاري رضي الله عنه",
    "en": "Al-Bara ibn Malik Al-Ansari",
    arch: "sira/al-bara-ibn-malik-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سهيل بن عمرو رضي الله عنه",
    "ar": "سهيل بن عمرو رضي الله عنه",
    "en": "Suhayl ibn Amr",
    arch: "sira/suhayl-ibn-amr", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جابر بن عبدالله الأنصاري رضي الله عنه",
    "ar": "جابر بن عبدالله الأنصاري رضي الله عنه",
    "en": "Jabir ibn Abdullah Al-Ansari",
    arch: "sira/jabir-ibn-abdullah-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سالم مولى أبي حذيفة رضي الله عنه",
    "ar": "سالم مولى أبي حذيفة رضي الله عنه",
    "en": "Salim Mawla Abi Hudhayfah",
    arch: "sira/salim-mawla-abi-hudhayfah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمرو بن العاص رضي الله عنه",
    "ar": "عمرو بن العاص رضي الله عنه",
    "en": "Amr ibn Al-As",
    arch: "sira/amr-ibn-al-as", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو لبابة رضي الله عنه",
    "ar": "أبو لبابة رضي الله عنه",
    "en": "Abu Lubabah",
    arch: "sira/abu-lubabah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جرير بن عبدالله البجلي رضي الله عنه",
    "ar": "جرير بن عبدالله البجلي رضي الله عنه",
    "en": "Jarir ibn Abdullah Al-Bajali",
    arch: "sira/jarir-ibn-abdullah-al-bajali", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبي بن كعب الأنصاري رضي الله عنه",
    "ar": "أبي بن كعب الأنصاري رضي الله عنه",
    "en": "Ubay ibn Kaab Al-Ansari",
    arch: "sira/ubay-ibn-kaab-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ثمامة بن أثال رضي الله عنه",
    "ar": "ثمامة بن أثال رضي الله عنه",
    "en": "Thumamah ibn Uthal",
    arch: "sira/thumamah-ibn-uthal", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ميسرة بن مسروق العبسي رضي الله عنه",
    "ar": "ميسرة بن مسروق العبسي رضي الله عنه",
    "en": "Maysarah ibn Masruq Al-Absi",
    arch: "sira/maysarah-ibn-masruq-al-absi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "حمزة بن عبدالمطلب رضي الله عنه",
    "ar": "حمزة بن عبدالمطلب رضي الله عنه",
    "en": "Hamzah ibn Abdul-Muttalib",
    arch: "sira/hamzah-ibn-abdul-muttalib", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو عقيل الأنيقي رضي الله عنه",
    "ar": "أبو عقيل الأنيقي رضي الله عنه",
    "en": "Abu Aqil Al-Aniyqi",
    arch: "sira/abu-aqil-al-aniyqi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سعيد بن العاص رضي الله عنه",
    "ar": "سعيد بن العاص رضي الله عنه",
    "en": "Said ibn Al-As",
    arch: "sira/said-ibn-al-as", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جليبيب رضي الله عنه",
    "ar": "جليبيب رضي الله عنه",
    "en": "Julaybib",
    arch: "sira/julaybib", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سعد بن معاذ رضي الله عنه",
    "ar": "سعد بن معاذ رضي الله عنه",
    "en": "Saad ibn Muadh",
    arch: "sira/saad-ibn-muadh", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "شداد بن أوس الأنصاري رضي الله عنه",
    "ar": "شداد بن أوس الأنصاري رضي الله عنه",
    "en": "Shaddad ibn Aws Al-Ansari",
    arch: "sira/shaddad-ibn-aws-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن الزبير رضي الله عنه",
    "ar": "عبدالله بن الزبير رضي الله عنه",
    "en": "Abdullah ibn Al-Zubayr",
    arch: "sira/abdullah-ibn-al-zubayr", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "القعقاع بن عمرو رضي الله عنه",
    "ar": "القعقاع بن عمرو رضي الله عنه",
    "en": "Al-Qaqa ibn Amr",
    arch: "sira/al-qaqa-ibn-amr", urlCount: 4,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو أيوب الأنصاري رضي الله عنه",
    "ar": "أبو أيوب الأنصاري رضي الله عنه",
    "en": "Abu Ayyub Al-Ansari",
    arch: "sira/abu-ayyub-al-ansari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو عبيد بن مسعود الثقفي رضي الله عنه",
    "ar": "أبو عبيد بن مسعود الثقفي رضي الله عنه",
    "en": "Abu Ubayd ibn Masud Al-Thaqafi",
    arch: "sira/abu-ubayd-ibn-masud-al-thaqafi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سماك بن خرشة رضي الله عنه",
    "ar": "سماك بن خرشة رضي الله عنه",
    "en": "Simak ibn Kharshah",
    arch: "sira/simak-ibn-kharshah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "المثنى بن حارثة الشيباني رضي الله عنه",
    "ar": "المثنى بن حارثة الشيباني رضي الله عنه",
    "en": "Al-Muthanna ibn Harithah Al-Shaybani",
    arch: "sira/al-muthanna-ibn-harithah-al-shaybani", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سلمة بن الأكوع رضي الله عنه",
    "ar": "سلمة بن الأكوع رضي الله عنه",
    "en": "Salamah ibn Al-Akwa",
    arch: "sira/salamah-ibn-al-akwa", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو بصير عتبة بن أسيد رضي الله عنه",
    "ar": "أبو بصير عتبة بن أسيد رضي الله عنه",
    "en": "Abu Basir Utbah ibn Usayd",
    arch: "sira/abu-basir-utbah-ibn-usayd", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد بن سعنة رضي الله عنه",
    "ar": "زيد بن سعنة رضي الله عنه",
    "en": "Zayd ibn Sanah",
    arch: "sira/zayd-ibn-sanah", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن عمر بن الخطاب رضي الله عنه",
    "ar": "عبدالله بن عمر بن الخطاب رضي الله عنه",
    "en": "Abdullah ibn Umar ibn Al-Khattab",
    arch: "sira/abdullah-ibn-umar-ibn-al-khattab", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمرو بن الجموح رضي الله عنه",
    "ar": "عمرو بن الجموح رضي الله عنه",
    "en": "Amr ibn Al-Jamuh",
    arch: "sira/amr-ibn-al-jamuh", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "طليحة بن خويلد الأسدي رضي الله عنه",
    "ar": "طليحة بن خويلد الأسدي رضي الله عنه",
    "en": "Tulayha ibn Khuwaylid Al-Asadi",
    arch: "sira/tulayha-ibn-khuwaylid-al-asadi", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبادة بن الصامت رضي الله عنه",
    "ar": "عبادة بن الصامت رضي الله عنه",
    "en": "Ubadah ibn Al-Samit",
    arch: "sira/ubadah-ibn-al-samit", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "يزيد بن أبي سفيان رضي الله عنه",
    "ar": "يزيد بن أبي سفيان رضي الله عنه",
    "en": "Yazid ibn Abi Sufyan",
    arch: "sira/yazid-ibn-abi-sufyan", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "العباس بن عبدالمطلب رضي الله عنه",
    "ar": "العباس بن عبدالمطلب رضي الله عنه",
    "en": "Al-Abbas ibn Abdul-Muttalib",
    arch: "sira/al-abbas-ibn-abdul-muttalib", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أنس بن النضر النجاري رضي الله عنه",
    "ar": "أنس بن النضر النجاري رضي الله عنه",
    "en": "Anas ibn Al-Nadr Al-Najjari",
    arch: "sira/anas-ibn-al-nadr-al-najjari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "رافع بن عمير الطائي رضي الله عنه",
    "ar": "رافع بن عمير الطائي رضي الله عنه",
    "en": "Rafi ibn Umayr Al-Tai",
    arch: "sira/rafi-ibn-umayr-al-tai", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عثمان بن مظعون رضي الله عنه",
    "ar": "عثمان بن مظعون رضي الله عنه",
    "en": "Uthman ibn Mazun",
    arch: "sira/uthman-ibn-mazun", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "كعب بن مالك رضي الله عنه",
    "ar": "كعب بن مالك رضي الله عنه",
    "en": "Kaab ibn Malik",
    arch: "sira/kaab-ibn-malik", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "تميم الداري رضي الله عنه",
    "ar": "تميم الداري رضي الله عنه",
    "en": "Tamim Al-Dari",
    arch: "sira/tamim-al-dari", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "آل ياسر رضي الله عنهم",
    "ar": "آل ياسر رضي الله عنهم",
    "en": "The Family of Yasir",
    arch: "sira/the-family-of-yasir", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "يوم الرجيع",
    "ar": "يوم الرجيع",
    "en": "The Day of Al-Raji",
    arch: "sira/the-day-of-al-raji", urlCount: 2,
    "sira_sub": "sahabah"
  },
{
  "category": "sira",
  "station": "عبدالله بن رواحة رضي الله عنه",
  "ar": "عبدالله بن رواحة رضي الله عنه",
  "en": "Abdullah ibn Rawahah",
  "url": "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2867%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B1%D9%88%D8%A7%D8%AD%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3",
  "sira_sub": "sahabah"
},
{
  "category": "sira",
  "station": "خديجة بنت خويلد رضي الله عنها",
  "ar": "خديجة بنت خويلد رضي الله عنها",
  "en": "Khadijah bint Khuwaylid",
  arch: "sira/khadijah-bint-khuwaylid", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "سودة بنت زمعة رضي الله عنها",
  "ar": "سودة بنت زمعة رضي الله عنها",
  "en": "Sawdah bint Zam'ah",
  arch: "sira/sawdah-bint-zam-ah", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "عائشة بنت أبي بكر رضي الله عنها",
  "ar": "عائشة بنت أبي بكر رضي الله عنها",
  "en": "Aishah bint Abi Bakr",
  arch: "sira/aishah-bint-abi-bakr", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "حفصة بنت عمر بن الخطاب رضي الله عنها",
  "ar": "حفصة بنت عمر بن الخطاب رضي الله عنها",
  "en": "Hafsah bint Umar",
  arch: "sira/hafsah-bint-umar", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
    "category": "sira",
    "station": "أم سلمة رضي الله عنها",
    "ar": "أم سلمة رضي الله عنها",
    "en": "Umm Salamah",
    arch: "sira/umm-salamah", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
  "category": "sira",
  "station": "زينب بنت جحش رضي الله عنها",
  "ar": "زينب بنت جحش رضي الله عنها",
  "en": "Zaynab bint Jahsh",
  arch: "sira/zaynab-bint-jahsh", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
    "category": "sira",
    "station": "رملة بنت أبي سفيان رضي الله عنها",
    "ar": "رملة بنت أبي سفيان رضي الله عنها",
    "en": "Ramlah bint Abi Sufyan",
    arch: "sira/ramlah-bint-abi-sufyan", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
  "category": "sira",
  "station": "جويرية بنت الحارث رضي الله عنها",
  "ar": "جويرية بنت الحارث رضي الله عنها",
  "en": "Juwayriyyah bint Al-Harith",
  arch: "sira/juwayriyyah-bint-al-harith", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "صفية بنت حيي بن أخطب رضي الله عنها",
  "ar": "صفية بنت حيي بن أخطب رضي الله عنها",
  "en": "Safiyyah bint Huyayy",
  arch: "sira/safiyyah-bint-huyayy", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "زينب بنت خزيمة الهلالية رضي الله عنها",
  "ar": "زينب بنت خزيمة الهلالية رضي الله عنها",
  "en": "Zaynab bint Khuzaymah",
  arch: "sira/zaynab-bint-khuzaymah", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "ميمونة بنت الحارث الهلالية رضي الله عنها",
  "ar": "ميمونة بنت الحارث الهلالية رضي الله عنها",
  "en": "Maymunah bint Al-Harith",
  arch: "sira/maymunah-bint-al-harith", urlCount: 2,
  "sira_sub": "sahabiyat"
},
{
    "category": "sira",
    "station": "فاطمة بنت رسول الله ﷺ",
    "ar": "فاطمة بنت رسول الله ﷺ",
    "en": "Fatima bint Muhammad",
    arch: "sira/fatima-bint-muhammad", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "صفية بنت عبد المطلب رضي الله عنها",
    "ar": "صفية بنت عبد المطلب رضي الله عنها",
    "en": "Safiyyah bint Abdul-Muttalib",
    arch: "sira/safiyyah-bint-abdul-muttalib", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "حليمة السعدية رضي الله عنها",
    "ar": "حليمة السعدية رضي الله عنها",
    "en": "Halimah Al-Sadiyah",
    arch: "sira/halimah-al-sadiyah", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "نسيبة المازنية رضي الله عنها",
    "ar": "نسيبة المازنية رضي الله عنها",
    "en": "Nusaybah Al-Maziniyyah",
    arch: "sira/nusaybah-al-maziniyyah", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "أسماء بنت أبي بكر رضي الله عنها",
    "ar": "أسماء بنت أبي بكر رضي الله عنها",
    "en": "Asma bint Abi Bakr",
    arch: "sira/asma-bint-abi-bakr", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "الرميساء بنت ملحان رضي الله عنها",
    "ar": "الرميساء بنت ملحان رضي الله عنها",
    "en": "Rumaisa bint Milhan",
    arch: "sira/rumaisa-bint-milhan", urlCount: 2,
    "sira_sub": "sahabiyat"
  },
{
  "category": "sira",
  "station": "أم أيمن رضي الله عنها",
  "ar": "أم أيمن رضي الله عنها",
  "en": "Umm Ayman",
  "url": "https://archive.org/download/ra788_yopmail_01/02%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20-%20%D8%A3%D9%85%20%D8%A3%D9%8A%D9%85%D9%86.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "فاطمة بنت أسد رضي الله عنها",
  "ar": "فاطمة بنت أسد رضي الله عنها",
  "en": "Fatimah bint Asad",
  "url": "https://archive.org/download/ra788_yopmail_01/03%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20-%20%D9%81%D8%A7%D8%B7%D9%85%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%A3%D8%B3%D8%AF.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "كبشة أم سعد بن معاذ رضي الله عنها",
  "ar": "كبشة أم سعد بن معاذ رضي الله عنها",
  "en": "Kabshah, mother of Sa'd ibn Mu'adh",
  "url": "https://archive.org/download/ra788_yopmail_01/23_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D9%83%D8%A8%D8%B4%D8%A9_%D8%A3%D9%85_%D8%B3%D8%B9%D8%AF_%D8%A8%D9%86.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "سمية بنت خياط رضي الله عنها",
  "ar": "سمية بنت خياط رضي الله عنها",
  "en": "Sumayyah bint Khayyat",
  "url": "https://archive.org/download/ra788_yopmail_01/24%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%20%D8%B3%D9%85%D9%8A%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%AE%D8%A8%D8%A7%D8%B7.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "الخنساء رضي الله عنها",
  "ar": "الخنساء رضي الله عنها",
  "en": "Al-Khansa",
  "url": "https://archive.org/download/ra788_yopmail_01/25%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%D8%A7%D9%84%D8%AE%D9%86%D8%B3%D8%A7%D8%A1.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "الربيع بنت معوذ رضي الله عنها",
  "ar": "الربيع بنت معوذ رضي الله عنها",
  "en": "Ar-Rubayyi bint Mu'awwidh",
  "url": "https://archive.org/download/ra788_yopmail_01/26_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%A7%D9%84%D8%B1%D8%A8%D9%8A%D8%B9_%D8%A8%D9%86%D8%AA_%D9%85%D8%B9%D9%88%D8%B0.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم معبد الخزاعية رضي الله عنها",
  "ar": "أم معبد الخزاعية رضي الله عنها",
  "en": "Umm Ma'bad Al-Khuza'iyyah",
  "url": "https://archive.org/download/ra788_yopmail_01/27_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%A3%D9%85_%D9%85%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%AE%D8%B2%D8%A7%D8%B9%D9%8A%D8%A9.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم كلثوم بنت عقبة رضي الله عنها",
  "ar": "أم كلثوم بنت عقبة رضي الله عنها",
  "en": "Umm Kulthum bint Uqbah",
  "url": "https://archive.org/download/ra788_yopmail_01/28_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%A3%D9%85_%D9%83%D9%84%D8%AB%D9%88%D9%85_%D8%A8%D9%86%D8%AA_%D8%B9%D9%82%D8%A8%D8%A9.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أسماء بنت عميس رضي الله عنها",
  "ar": "أسماء بنت عميس رضي الله عنها",
  "en": "Asma bint Umays",
  "url": "https://archive.org/download/ra788_yopmail_01/29%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%D8%A3%D8%B3%D9%85%D8%A7%D8%A1%20%D8%A8%D9%86%D8%AA%20%D8%B9%D9%85%D9%8A%D8%B3.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم رومان رضي الله عنها",
  "ar": "أم رومان رضي الله عنها",
  "en": "Umm Ruman",
  "url": "https://archive.org/download/01.ummu-umora/02.ummu_rumon.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أمامة بنت أبي العاص رضي الله عنها",
  "ar": "أمامة بنت أبي العاص رضي الله عنها",
  "en": "Umamah bint Abi al-As",
  "url": "https://archive.org/download/01.ummu-umora/03.umoma_binti_abu_os.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم أيوب رضي الله عنها",
  "ar": "أم أيوب رضي الله عنها",
  "en": "Umm Ayyub",
  "url": "https://archive.org/download/01.ummu-umora/04.ummu_ayyub.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم ورقة رضي الله عنها",
  "ar": "أم ورقة رضي الله عنها",
  "en": "Umm Waraqah",
  "url": "https://archive.org/download/01.ummu-umora/05.ummu_varaqa.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "هند بنت عمرو رضي الله عنها",
  "ar": "هند بنت عمرو رضي الله عنها",
  "en": "Hind bint Amr",
  "url": "https://archive.org/download/01.ummu-umora/06.hind_binti_amr.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "فريعة بنت مالك رضي الله عنها",
  "ar": "فريعة بنت مالك رضي الله عنها",
  "en": "Fari'ah bint Malik",
  "url": "https://archive.org/download/01.ummu-umora/07.furaya_binti_molik.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم منذر رضي الله عنها",
  "ar": "أم منذر رضي الله عنها",
  "en": "Umm Mundhir",
  "url": "https://archive.org/download/01.ummu-umora/08.ummu_munzir.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم المبشر رضي الله عنها",
  "ar": "أم المبشر رضي الله عنها",
  "en": "Umm Mubashshir",
  "url": "https://archive.org/download/01.ummu-umora/09.ummul_mubashir.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "سهلة بنت سهيل رضي الله عنها",
  "ar": "سهلة بنت سهيل رضي الله عنها",
  "en": "Sahlah bint Suhayl",
  "url": "https://archive.org/download/01.ummu-umora/10.sahla_binti_suhayl.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "أم هشام رضي الله عنها",
  "ar": "أم هشام رضي الله عنها",
  "en": "Umm Hisham",
  "url": "https://archive.org/download/01.ummu-umora/11.ummu_hishom.mp3",
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "التابعي: أويس بن عامر القرني رضي الله عنه",
  "ar": "التابعي: أويس بن عامر القرني رضي الله عنه",
  "en": "Uways ibn Amir al-Qarani (Tabi'i)",
  "url": "https://archive.org/download/20260520_20260520_2103/%D8%A3%D9%88%D9%8A%D8%B3%20%D8%A8%D9%86%20%D8%B9%D8%A7%D9%85%D8%B1%20%D8%A7%D9%84%D9%82%D9%80%D8%B1%D9%86%D9%8A%20.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: زين العابدين علي بن الحسين رحمه الله",
  "ar": "التابعي: زين العابدين علي بن الحسين رحمه الله",
  "en": "Zayn al-Abidin Ali ibn al-Husayn (Tabi'i)",
  "url": "https://archive.org/download/20260520_20260520_2108/%D8%B2%D9%8A%D9%86%20%D8%A7%D9%84%D8%B9%D8%A7%D8%A8%D8%AF%D9%8A%D9%86%20%D8%B9%D9%84%D9%8A%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: محمد بن الحنفية رحمه الله",
  "ar": "التابعي: محمد بن الحنفية رحمه الله",
  "en": "Muhammad ibn al-Hanafiyyah (Tabi'i)",
  "url": "https://archive.org/download/20260520_20260520_2113/%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D9%86%D9%81%D9%8A%D8%A9%20%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عمر بن عبدالعزيز وابنه رحمهما الله",
  "ar": "التابعي: عمر بن عبدالعزيز وابنه رحمهما الله",
  "en": "Umar ibn Abd al-Aziz and His Son (Tabi'i)",
  "url": "https://archive.org/download/20260520_20260520_2121/%D8%B9%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D9%88%D8%A7%D8%A8%D9%86%D9%87%20%20%D8%B1%D8%AD%D9%85%D9%87%D9%85%D8%A7%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: سعيد بن المسيب رحمه الله",
  "ar": "التابعي: سعيد بن المسيب رحمه الله",
  "en": "Sa'id ibn al-Musayyib (Tabi'i)",
  "url": "https://archive.org/download/20260520_20260520_2134/%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%A8%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: محمد بن سيرين رحمه الله",
  "ar": "التابعي: محمد بن سيرين رحمه الله",
  "en": "Muhammad ibn Sirin (Tabi'i)",
  "url": "https://archive.org/download/20260520_20260520_2140/%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D9%86%20%D8%B3%D9%8A%D8%B1%D9%8A%D9%86%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
    "category": "sira",
    "station": "التابعي: عروة بن الزبير رضي الله عنه",
    "ar": "التابعي: عروة بن الزبير رضي الله عنه",
    "en": "Urwa ibn al-Zubayr (Tabi'i)",
    "url": "https://list.qurango.net/sahabah/auroh-zbir.mp3",
    "sira_sub": "tabi3een"
  },
{
  "category": "sira",
  "station": "التابعي: عطاء بن أبي رباح رحمه الله",
  "ar": "التابعي: عطاء بن أبي رباح رحمه الله",
  "en": "Ata ibn Abi Rabah (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%281%29%20%20%D8%B9%D8%B7%D8%A7%D8%A1%20%D8%A8%D9%86%20%D8%A3%D8%A8%D9%8A%20%D8%B1%D8%A8%D8%A7%D8%AD%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عامر بن عبد الله التميمي رحمه الله",
  "ar": "التابعي: عامر بن عبد الله التميمي رحمه الله",
  "en": "Amir ibn Abdullah Al-Tamimi (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%282%29%20%20%20%D8%B9%D8%A7%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D9%85%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: الربيع بن خثيم رحمه الله",
  "ar": "التابعي: الربيع بن خثيم رحمه الله",
  "en": "Al-Rabi ibn Khuthaym (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%284%29%20%20%D8%A7%D9%84%D8%B1%D8%A8%D9%8A%D8%B9%20%D8%A8%D9%86%20%D8%AE%D8%AB%D9%8A%D9%85%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: إياس بن معاوية المزني رحمه الله",
  "ar": "التابعي: إياس بن معاوية المزني رحمه الله",
  "en": "Iyas ibn Muawiyah Al-Muzani (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%285%29%20%20%D8%A5%D9%8A%D8%A7%D8%B3%20%D8%A8%D9%86%20%D9%85%D8%B9%D8%A7%D9%88%D9%8A%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%86%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: الحسن البصري رحمه الله",
  "ar": "التابعي: الحسن البصري رحمه الله",
  "en": "Al-Hasan Al-Basri (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%287%29%20%20%D8%A7%D9%84%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%A8%D8%B5%D8%B1%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: شريح القاضي رحمه الله",
  "ar": "التابعي: شريح القاضي رحمه الله",
  "en": "Shurayh Al-Qadi (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%288%29%20%20%D8%B4%D8%B1%D9%8A%D8%AD%20%D8%A7%D9%84%D9%82%D8%A7%D8%B6%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: ربيعة الرأي رحمه الله — الأول",
  "ar": "التابعي: ربيعة الرأي رحمه الله — الأول",
  "en": "Rabi'ah Al-Ra'y (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2810%29%20%20%D8%B1%D8%A8%D9%8A%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B1%D8%A3%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%201.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: ربيعة الرأي رحمه الله — الثاني",
  "ar": "التابعي: ربيعة الرأي رحمه الله — الثاني",
  "en": "Rabi'ah Al-Ra'y (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2811%29%20%20%D8%B1%D8%A8%D9%8A%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B1%D8%A3%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%202.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: رجاء بن حيوة رحمه الله",
  "ar": "التابعي: رجاء بن حيوة رحمه الله",
  "en": "Raja ibn Haywah (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2812%29%20%20%D8%B1%D8%AC%D8%A7%D8%A1%20%D8%A8%D9%86%20%D8%AD%D9%8A%D9%88%D8%A9%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عامر بن شراحبيل الشعبي رحمه الله",
  "ar": "التابعي: عامر بن شراحبيل الشعبي رحمه الله",
  "en": "Amir ibn Sharahil Al-Shabi (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2813%29%20%20%D8%B9%D8%A7%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%B4%D8%B1%D8%A7%D8%AD%D8%A8%D9%8A%D9%84%20%28%D8%A7%D9%84%D8%B4%D8%B9%D8%A8%D9%8A%29%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: سلمة بن دينار (أبو حازم) رحمه الله",
  "ar": "التابعي: سلمة بن دينار (أبو حازم) رحمه الله",
  "en": "Salamah ibn Dinar (Abu Hazim) (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2814%29%20%20%D8%B3%D9%84%D9%85%D8%A9%20%D8%A8%D9%86%20%D8%AF%D9%8A%D9%86%D8%A7%D8%B1%20%28%D8%A3%D8%A8%D9%88%20%D8%AD%D8%A7%D8%B2%D9%85%29%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: سعيد بن جبير رحمه الله",
  "ar": "التابعي: سعيد بن جبير رحمه الله",
  "en": "Said ibn Jubayr (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2816%29%20%20%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%AC%D8%A8%D9%8A%D8%B1%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: محمد بن واسع الأزدي رحمه الله — الأول",
  "ar": "التابعي: محمد بن واسع الأزدي رحمه الله — الأول",
  "en": "Muhammad ibn Wasi Al-Azdi (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2817%29%20%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D9%86%20%D9%88%D8%A7%D8%B3%D8%B9%20%D8%A7%D9%84%D8%A3%D8%B2%D8%AF%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%28%D8%AC1%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: محمد بن واسع الأزدي رحمه الله — الثاني",
  "ar": "التابعي: محمد بن واسع الأزدي رحمه الله — الثاني",
  "en": "Muhammad ibn Wasi Al-Azdi (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2818%29%20%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D9%86%20%D9%88%D8%A7%D8%B3%D8%B9%20%D8%A7%D9%84%D8%A3%D8%B2%D8%AF%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%28%D8%AC2%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عمر بن عبد العزيز رحمه الله — الأول",
  "ar": "التابعي: عمر بن عبد العزيز رحمه الله — الأول",
  "en": "Umar ibn Abd al-Aziz (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2819%29%20%20%D8%B9%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: طاووس بن كيسان رحمه الله — الأول",
  "ar": "التابعي: طاووس بن كيسان رحمه الله — الأول",
  "en": "Tawus ibn Kaysan (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2821%29%20%20%20%D8%B7%D8%A7%D9%88%D9%88%D8%B3%20%D8%A8%D9%86%20%D9%83%D9%8A%D8%B3%D8%A7%D9%86%20%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%28%D8%AC%201%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: طاووس بن كيسان رحمه الله — الثاني",
  "ar": "التابعي: طاووس بن كيسان رحمه الله — الثاني",
  "en": "Tawus ibn Kaysan (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2822%29%20%20%20%D8%B7%D8%A7%D9%88%D9%88%D8%B3%20%D8%A8%D9%86%20%D9%83%D9%8A%D8%B3%D8%A7%D9%86%20%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%28%D8%AC%202%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: القاسم بن محمد بن أبي بكر رحمه الله",
  "ar": "التابعي: القاسم بن محمد بن أبي بكر رحمه الله",
  "en": "Al-Qasim ibn Muhammad ibn Abi Bakr (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%AD%20%2823%29%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B3%D9%85%20%D8%A8%D9%86%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D9%86%20%D8%A3%D8%A8%D9%8A%20%D8%A8%D9%83%D8%B1%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: صلة بن أشيم العدوي رحمه الله",
  "ar": "التابعي: صلة بن أشيم العدوي رحمه الله",
  "en": "Silah ibn Ashim Al-Adawi (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2824%29%20%20%20%D8%B5%D9%84%D8%A9%20%D8%A8%D9%86%20%D8%A3%D8%B4%D9%8A%D9%85%20%D8%A7%D9%84%D8%B9%D8%AF%D9%88%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عمر بن عبد العزيز رحمه الله — الثاني",
  "ar": "التابعي: عمر بن عبد العزيز رحمه الله — الثاني",
  "en": "Umar ibn Abd al-Aziz (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2825%29%20%20%D8%B9%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: أبو مسلم الخولاني رحمه الله",
  "ar": "التابعي: أبو مسلم الخولاني رحمه الله",
  "en": "Abu Muslim Al-Khawlani (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2827%29%20%20%D8%A3%D8%A8%D9%88%20%D9%85%D8%B3%D9%84%D9%85%20%D8%A7%D9%84%D8%AE%D9%88%D9%84%D8%A7%D9%86%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: سالم بن عبد الله بن عمر رحمه الله — الأول",
  "ar": "التابعي: سالم بن عبد الله بن عمر رحمه الله — الأول",
  "en": "Salim ibn Abdullah ibn Umar (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%AD%20%2828%29%20%20%D8%B3%D8%A7%D9%84%D9%85%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%281%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: سالم بن عبد الله بن عمر رحمه الله — الثاني",
  "ar": "التابعي: سالم بن عبد الله بن عمر رحمه الله — الثاني",
  "en": "Salim ibn Abdullah ibn Umar (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%AD%20%2829%29%20%20%D8%B3%D8%A7%D9%84%D9%85%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%282%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عبد الرحمن الغافقي رحمه الله — الأول",
  "ar": "التابعي: عبد الرحمن الغافقي رحمه الله — الأول",
  "en": "Abd al-Rahman Al-Ghafiqi (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2830%29%20%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D8%BA%D8%A7%D9%81%D9%82%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%281%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: عبد الرحمن الغافقي رحمه الله — الثاني",
  "ar": "التابعي: عبد الرحمن الغافقي رحمه الله — الثاني",
  "en": "Abd al-Rahman Al-Ghafiqi (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2831%29%20%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D8%BA%D8%A7%D9%81%D9%82%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%282%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: النجاشي (أصحمة بن أبجر) رحمه الله",
  "ar": "التابعي: النجاشي (أصحمة بن أبجر) رحمه الله",
  "en": "Al-Najashi (Ashamah ibn Abjar) (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2832%29%20%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%B4%D9%8A%20%28%D8%A3%D8%B5%D8%AD%D9%85%D8%A9%20%D8%A8%D9%86%20%D8%A3%D8%A8%D8%AC%D8%B1%29%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: رفيع بن مهران رحمه الله",
  "ar": "التابعي: رفيع بن مهران رحمه الله",
  "en": "Rafi ibn Mihran (Tabi'i)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2833%29%20%20%D8%B1%D9%81%D9%8A%D8%B9%20%D8%A8%D9%86%20%D9%85%D9%87%D8%B1%D8%A7%D9%86%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: الأحنف بن قيس رحمه الله — الأول",
  "ar": "التابعي: الأحنف بن قيس رحمه الله — الأول",
  "en": "Al-Ahnaf ibn Qays (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2834%29%20%20%D8%A7%D9%84%D8%A3%D8%AD%D9%86%D9%81%20%D8%A8%D9%86%20%D9%82%D9%8A%D8%B3%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%281%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: الأحنف بن قيس رحمه الله — الثاني",
  "ar": "التابعي: الأحنف بن قيس رحمه الله — الثاني",
  "en": "Al-Ahnaf ibn Qays (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2835%29%20%20%D8%A7%D9%84%D8%A3%D8%AD%D9%86%D9%81%20%D8%A8%D9%86%20%D9%82%D9%8A%D8%B3%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%282%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: أبو حنيفة النعمان رحمه الله — الأول",
  "ar": "التابعي: أبو حنيفة النعمان رحمه الله — الأول",
  "en": "Abu Hanifah Al-Numan (Tabi'i) (الأول)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2836%29%20%20%D8%A3%D8%A8%D9%88%20%D8%AD%D9%86%D9%8A%D9%81%D8%A9%20%D8%A7%D9%84%D9%86%D8%B9%D9%85%D8%A7%D9%86%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%281%29.mp3",
  "sira_sub": "tabi3een"
},
{
  "category": "sira",
  "station": "التابعي: أبو حنيفة النعمان رحمه الله — الثاني",
  "ar": "التابعي: أبو حنيفة النعمان رحمه الله — الثاني",
  "en": "Abu Hanifah Al-Numan (Tabi'i) (الثاني)",
  "url": "https://archive.org/download/vtt-54cde7b3ab1947a3b055/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A7%D8%A8%D8%B9%D9%8A%D9%86%20%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%B1%D8%A3%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B4%D8%A7%20%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2837%29%20%20%D8%A3%D8%A8%D9%88%20%D8%AD%D9%86%D9%8A%D9%81%D8%A9%20%D8%A7%D9%84%D9%86%D8%B9%D9%85%D8%A7%D9%86%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%AC%20%282%29.mp3",
  "sira_sub": "tabi3een"
}
];

// ----- mixStations -----
const mixStations = [
{
    "category": "mix",
    "station": "قناة علوم القرآن الكريم الألوكة",
    "ar": "قناة علوم القرآن الكريم الألوكة",
    "en": "Alukah Quran Sciences Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/ulumalquran"
  },
{
    "category": "mix",
    "station": "قناة العقيدة والتوحيد الألوكة",
    "ar": "قناة العقيدة والتوحيد الألوكة",
    "en": "Alukah Aqidah and Tawheed Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/aqidah"
  },
{
    "category": "mix",
    "station": "قناة الحديث وعلومه الألوكة",
    "ar": "قناة الحديث وعلومه الألوكة",
    "en": "Alukah Hadith and Its Sciences Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/hadith"
  },
{
    "category": "mix",
    "station": "القناة الفقهية الألوكة",
    "ar": "القناة الفقهية الألوكة",
    "en": "Alukah Fiqh Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/fiqhiyyah"
  },
{
    "category": "mix",
    "station": "قناة السيرة النبوية وقصص القرآن والأنبياء والصحابة",
    "ar": "قناة السيرة النبوية وقصص القرآن والأنبياء والصحابة",
    "en": "Seerah Channel and Stories of the Prophets and Companions",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/sirah"
  },
{
    "category": "mix",
    "station": "قناة الفكر والدعوة",
    "ar": "قناة الفكر والدعوة",
    "en": "Al Fikr and Dawah Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/alfikr"
  },
{
    "category": "mix",
    "station": "قناة التوعية الاجتماعية",
    "ar": "قناة التوعية الاجتماعية",
    "en": "Social Awareness Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/attawiyy"
  },
{
    "category": "mix",
    "station": "قناة المرأة المسلمة",
    "ar": "قناة المرأة المسلمة",
    "en": "Muslim Woman Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/almarah"
  },
{
    "category": "mix",
    "station": "قناة السلوك والآداب والأخلاق ومحاسن الأعمال",
    "ar": "قناة السلوك والآداب والأخلاق ومحاسن الأعمال",
    "en": "Behavior, Etiquette, and Morals Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/assuluk"
  },
{
    "category": "mix",
    "station": "قناة المهارات الحياتية والعلوم التربوية",
    "ar": "قناة المهارات الحياتية والعلوم التربوية",
    "en": "Life Skills and Educational Sciences Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/maharat"
  },
{
    "category": "mix",
    "station": "قناة اللغة العربية وعلومه",
    "ar": "قناة اللغة العربية وعلومه",
    "en": "Arabic Language and Its Sciences Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/arabiyyah"
  },
{
    "category": "mix",
    "station": "قناة الأدب والتراث العربي",
    "ar": "قناة الأدب والتراث العربي",
    "en": "Arabic Literature and Heritage Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/aladab"
  },
{
    "category": "mix",
    "station": "قناة الأدعية والأذكار اليومية",
    "ar": "قناة الأدعية والأذكار اليومية",
    "en": "Daily Supplications and Adhkar Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/adiyyaha"
  },
{
    "category": "mix",
    "station": "قناة التراجم والتاريخ والسير",
    "ar": "قناة التراجم والتاريخ والسير",
    "en": "Translation, History, and Biographies Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/tarajim"
  },
{
    "category": "mix",
    "station": "الصلاة",
    "ar": "الصلاة",
    "en": "Prayer",
    "mix_sub": "pillars",
    arch: "mix/prayer", urlCount: 230
  },
{
    "category": "mix",
    "station": "الزكاة",
    "ar": "الزكاة",
    "en": "Zakat",
    "mix_sub": "pillars",
    arch: "mix/zakat", urlCount: 80
  },
{
    "category": "mix",
    "station": "قناة الحج الألوكة",
    "ar": "قناة الحج الألوكة",
    "en": "Hajj Channel",
    "mix_sub": "alukah",
    "url": "https://radio.alukah.net/hajj"
  },
{
    "category": "mix",
    "station": "قناة شهر رمضان المبارك",
    "ar": "قناة شهر رمضان المبارك",
    "en": "Ramadan Channel",
    "mix_sub": "occasions",
    "url": "https://radio.alukah.net/ramdan"
  },
{
    "category": "mix",
    "station": "شهر رمضان المبارك",
    "ar": "شهر رمضان المبارك",
    "en": "Ramadan Mubarak",
    "mix_sub": "occasions",
    "url": "https://backup.qurango.net/radio/ramadan"
  },
{
    "category": "mix",
    "station": "تكبيرات العيد المبارك",
    "ar": "تكبيرات العيد المبارك",
    "en": "Blessed Eid Takbeerat",
    "mix_sub": "occasions",
    "url": "https://backup.qurango.net/radio/eid"
  },
{
    "category": "mix",
    "station": "ستة أيام من شوال",
    "ar": "ستة أيام من شوال",
    "en": "Six Days of Shawwal",
    "mix_sub": "occasions",
    "url": "https://backup.qurango.net/radio/SixDaysOfShawwal"
  },
{
    "category": "mix",
    "station": "عشر ذي الحجة",
    "ar": "عشر ذي الحجة",
    "en": "Ten Days of Dhul Hijjah",
    "mix_sub": "occasions",
    "url": "https://backup.qurango.net/radio/ten_dhul_hijjah"
  },
{
    "category": "mix",
    "station": "يوم عاشوراء",
    "ar": "يوم عاشوراء",
    "en": "The Day of Ashoora",
    "mix_sub": "occasions",
    "url": "https://backup.qurango.net/radio/TheDayofAshoora"
  },
{
    category: "mix",
    mix_sub: "doaa",
    subCategory: [],
    station: "دعاء القائد الشهيد يحيى السنوار",
    stationText: "دعاء القائد الشهيد يحيى السنوار",
    ar: "دعاء القائد الشهيد يحيى السنوار",
    en: "Supplication Leader Martyr Yahya Al-Sinwar",
    target: null,
    url: null,
    arch: "mix/supplication-leader-martyr-yahya-al-sinwar", urlCount: 5,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "doaa",
    subCategory: [],
    station: "خطابات الشهيد أبو عبيدة",
    stationText: "خطابات الشهيد أبو عبيدة",
    ar: "خطابات الشهيد أبو عبيدة",
    en: "Speeches of the Martyr Abu Ubaida",
    target: null,
    url: null,
    arch: "mix/speeches-of-the-martyr-abu-ubaida", urlCount: 12,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "munshideen",
    subCategory: [],
    station: "المبتهل الشيخ سيد النقشبندي",
    stationText: "المبتهل الشيخ سيد النقشبندي",
    ar: "المبتهل الشيخ سيد النقشبندي",
    en: "Almubathil Sheikh Sayed Al-Naqshabandi",
    target: null,
    url: null,
    arch: "mix/almubathil-sheikh-sayed-al-naqshabandi", urlCount: 16,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "munshideen",
    subCategory: [],
    station: "المبتهل الشيخ نصر الدين طوبار",
    stationText: "المبتهل الشيخ نصر الدين طوبار",
    ar: "المبتهل الشيخ نصر الدين طوبار",
    en: "Almubathil Sheikh Nasr El-Din Tobar",
    target: null,
    url: null,
    arch: "mix/almubathil-sheikh-nasr-el-din-tobar", urlCount: 19,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "munshideen",
    subCategory: [],
    station: "المبتهل الشيخ محمد عمران",
    stationText: "المبتهل الشيخ محمد عمران",
    ar: "المبتهل الشيخ محمد عمران",
    en: "Almubathil Sheikh Mohamed Omran",
    target: null,
    url: null,
    arch: "mix/almubathil-sheikh-mohamed-omran", urlCount: 15,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "munshideen",
    subCategory: [],
    station: "المنشد رامى الرفاعى",
    stationText: "المنشد رامى الرفاعى",
    ar: "المنشد رامى الرفاعى",
    en: "Munshid Rami Al-Rifaai",
    target: null,
    url: null,
    arch: "mix/munshid-rami-al-rifaai", urlCount: 7,
    random: false,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "munshideen",
    subCategory: [],
    station: "عبدالعزيز آل تويم",
    stationText: "عبدالعزيز آل تويم",
    ar: "عبدالعزيز آل تويم",
    en: "Abdulaziz Al-Tuwaim",
    target: null,
    url: null,
    arch: "mix/abdulaziz-al-tuwaim", urlCount: 31,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
  },
{
    category: "mix",
    mix_sub: "munshideen",
    subCategory: [],
    station: "أناشيد متنوعة",
    stationText: "أناشيد متنوعة",
    ar: "أناشيد متنوعة",
    en: "Various Nasheeds",
    target: null,
    url: null,
    arch: "mix/various-nasheeds", urlCount: 5,
    random: true,
    title: null,
    hasFlag: true,
    hasTasbih: false,
    hasResetAll: false,
    multiIcon: false,
    readUrl: null,
    readTitle: null
},
{
    "category": "mix",
    "station": "إذاعة النهج الواضح",
    "ar": "إذاعة النهج الواضح",
    "en": "An-Nahj Al-Wadih Radio",
    "mix_sub": "radios",
    "url": "https://node33.obviousapproach.com:9000/stream"
  },
{
    "category": "mix",
    "station": "إذاعة حسنى الناس للناس",
    "ar": "إذاعة حسنى الناس للناس",
    "en": "Hosna Radio People for People",
    "mix_sub": "radios",
    "url": "https://s2.voscast.com:10445/stream"
  },
{
    "category": "mix",
    "station": "FM 100.3 إذاعة طريق السلف ليبيا",
    "ar": "FM 100.3 إذاعة طريق السلف ليبيا",
    "en": "The Salaf Way FM 100.3",
    "mix_sub": "radios",
    "url": "https://airtime.salafwayfm.ly/"
  },
{
    "category": "mix",
    "station": "إذاعة ذكركم جرهم اليمن",
    "ar": "إذاعة ذكركم جرهم",
    "en": "Dhikrakum Jerhum Yemen Radio",
    "mix_sub": "radios",
    "url": "https://r.fm-radio.net/quran"
  },
{
    "category": "mix",
    "station": "إذاعة كتاب الاختيارات الفقهية",
    "ar": "إذاعة كتاب الاختيارات الفقهية",
    "en": "Islamic Jurisprudence Choices Radio",
    "mix_sub": "fiqh",
    "url": "https://backup.qurango.net/radio/alaikhtiarat_alfiqhayh_bin_baz"
  },
{
    "category": "mix",
    "station": "إذاعة الفتاوى الفقهية",
    "ar": "إذاعة الفتاوى الفقهية",
    "en": "Islamic Fatwas Radio",
    "mix_sub": "fiqh",
    "url": "https://backup.qurango.net/radio/fatwa"
  }
];

// ----- tajweedStations -----
const tajweedStations = [
  {
  "category": "tajweed",
  "station": "إذاعة التجويد (غاية المريد في علم التجويد)",
  "ar": "إذاعة التجويد (غاية المريد في علم التجويد)",
  "en": "Tajweed Radio (Ghayat Al-Murid Fi Ilm Al-Tajweed)",
  "url": "https://serverkw.quran-uni.com:8248/;*.mp3"
},
{
  "category": "tajweed",
  "station": "إذاعة العميد في علم التجويد",
  "ar": "إذاعة العميد في علم التجويد",
  "en": "Tajweed Radio (Al-Ameed Fi Ilm Al-Tajweed)",
  "url": "https://serverkw.quran-uni.com:8246/;*.mp3"
},
{
  "category": "tajweed",
  "station": "إذاعة علوم القرآن (مباحث في علوم القرآن)",
  "ar": "إذاعة علوم القرآن (مباحث في علوم القرآن)",
  "en": "Quranic Sciences Radio (Studies in Quranic Sciences)",
  "url": "https://serverkw.quran-uni.com:8252/;*.mp3"
},
{
  "category": "tajweed",
  "station": "إذاعة علوم القرآن (فنون الأفنان في عجائب علوم القرآن)",
  "ar": "إذاعة علوم القرآن (فنون الأفنان في عجائب علوم القرآن)",
  "en": "Quranic Sciences Radio (Artistry of the Marvels of Quranic Sciences)",
  "url": "https://serverkw.quran-uni.com:8250/;*.mp3"
}
];

// ----- ltvStations -----
const ltvStations = [

  { category: "ltv-channels", station: "🕋 قناة مكة المكرمة قرآن كريم", ar: "🕋 قناة مكة المكرمة قرآن كريم", en: "🕋 Makkah Live Quran TV", videoId: "TR237ZoVJCU", modalTitle: "🔴 Makkah Live Tv Online 24/7 | بث مباشر || 🕋 قناة مكة المكرمة قرآن كريم" },
  { category: "ltv-channels", station: "🕋 بث مباشر الحرم المكي", ar: "🕋 بث مباشر الحرم المكي", en: "🕋 Makkah Haram Live", videoId: null, iframeSrc: "https://makkahlive.org/live/haram", modalTitle: "🔴 الحرم المكي بث مباشر | Makkah Haram Live" },
  { category: "ltv-channels", station: "🕌 بث مباشر الحرم النبوي", ar: "🕌 بث مباشر الحرم النبوي", en: "🕌 Madinah Nabawi Live", videoId: null, iframeSrc: "https://makkahlive.org/live/nabawi", modalTitle: "🔴 الحرم النبوي بث مباشر | Madinah Nabawi Live" },
  { category: "ltv-channels", station: "🕋 بث مباشر الحج - مكة المكرمة", ar: "🕋 بث مباشر الحج - مكة المكرمة", en: "🕋 Hajj Live - Makkah", videoId: null, iframeSrc: "https://makkahlive.org/live/hajj", modalTitle: "🔴 بث مباشر الحج | Hajj Live Stream" },
  { category: "ltv-channels", station: "قناة السنة النبوية المدينة المنورة", ar: "قناة السنة النبوية المدينة المنورة", en: "Sunnah Channel Madinah Live", videoId: "yq-zVNR3muo", modalTitle: "🔴 Madina Live Tv Online 24/7 | بث مباشر || قناة السنة النبوية المدينة المنورة Madinah Live Today HD" },
  { category: "ltv-channels", station: "📡 قناة القرآن الكريم - السعودية", ar: "📡 قناة القرآن الكريم - السعودية", en: "📡 Saudi Quran Channel Live", videoId: null, iframeSrc: "https://aloula.sba.sa/live/quran", modalTitle: "🔴 قناة القرآن الكريم السعودية بث مباشر | Saudi Quran Channel Live" },
  { category: "ltv-channels", station: "📡 قناة السنة النبوية - السعودية", ar: "📡 قناة السنة النبوية - السعودية", en: "📡 Saudi Sunnah Channel Live", videoId: null, iframeSrc: "https://aloula.sba.sa/live/sunna", modalTitle: "🔴 قناة السنة النبوية السعودية بث مباشر | Saudi Sunnah Channel Live" },
  { category: "ltv-channels", station: "📡 قناة مصر قرآن كريم", ar: "📡 قناة مصر قرآن كريم", en: "📡 Misr Quran Kareem Live", videoId: "wbJ4E7MxA84", modalTitle: "🔴 قناة مصر قرآن كريم بث مباشر | Misr Quran Kareem Live" },
  { category: "ltv-channels", station: "📡 قناة القرآن الكريم من الشارقة", ar: "📡 قناة القرآن الكريم من الشارقة", en: "📡 Sharjah Quran Channel Live", videoId: null, iframeSrc: "https://www.youtube.com/embed/live_stream?channel=UCn8lMRYDANs_1yAL3iuw7_g", modalTitle: "🔴 قناة القرآن الكريم من الشارقة بث مباشر | Sharjah Quran Live" },
  { category: "ltv-channels", station: "📡 قناة قطر للقرآن الكريم", ar: "📡 قناة قطر للقرآن الكريم", en: "📡 Qatar Quran TV Live", videoId: null, hlsUrl: "https://qatartv.akamaized.net/hls/live/20000612/qtvquran/master.m3u8", modalTitle: "🔴 قناة قطر للقرآن الكريم بث مباشر | Qatar Quran TV Live" },
  { category: "ltv-channels", station: "📡 قناة البحرين للقرآن الكريم", ar: "📡 قناة البحرين للقرآن الكريم", en: "📡 Bahrain Quran Channel Live", videoId: null, hlsUrl: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainquran_all/playlist.m3u8", modalTitle: "🔴 قناة البحرين للقرآن الكريم بث مباشر | Bahrain Quran Channel Live" },
  { category: "ltv-channels", station: "قناة آيات", ar: "قناة آيات", en: "Ayat TV", videoId: "QxM2NGTccwY", modalTitle: "🔴 Ayat TV Live | قناة آيات بث مباشر" },

  { category: "ltv-full", station: "القرآن الكريم كامل - الشيخ محمود خليل الحصري", ar: "القرآن الكريم كامل - الشيخ محمود خليل الحصري", en: "The Holy Quran Full - Sheikh Mahmoud Khalil Al-Husary", videoId: "LkGMu3RVcfg", extraAttr: {"data-hussary": "true"} },
  { category: "ltv-full", station: "القرآن الكريم كامل - الشيخ محمد صديق المنشاوى", ar: "القرآن الكريم كامل - الشيخ محمد صديق المنشاوى", en: "The Holy Quran Full - Sheikh Muhammad Siddiq Al-Minshawi", videoId: "AFIbHPMCRhQ" },
  { category: "ltv-full", station: "المصحف المجود كاملا - الشيخ محمد صديق المنشاوى", ar: "المصحف المجود كاملا - الشيخ محمد صديق المنشاوى", en: "The Complete Recited Quran - Sheikh Muhammad Siddiq Al-Minshawi", videoId: "OT7voRoiliU" },
  { category: "ltv-full", station: "المصحف المجود كاملا - الشيخ محمد محمود الطبلاوى", ar: "المصحف المجود كاملا - الشيخ محمد محمود الطبلاوى", en: "The Complete Recited Quran - Sheikh Muhammad Mahmoud Al-Tablawi", videoId: "CCZnDjPMRsk" },
  { category: "ltv-full", station: "المصحف المجود كاملا - الشيخ عبد الباسط عبد الصمد", ar: "المصحف المجود كاملا - الشيخ عبد الباسط عبد الصمد", en: "The Complete Recited Quran - Sheikh Abdul Basit Abdus Samad", videoId: "cJ1TPCTV61o", extraAttr: {"data-basit": "true"} },
  { category: "ltv-full", station: "القرآن الكريم كامل - الشيخ عبد الباسط عبد الصمد", ar: "القرآن الكريم كامل - الشيخ عبد الباسط عبد الصمد", en: "The Holy Quran Full - Sheikh Abdul Basit Abdul Samad", videoId: "Spyc-izypAQ", extraAttr: {"data-basit": "true"} },
  { category: "ltv-full", station: "القرآن الكريم كامل - الشيخ محمود على البنا", ar: "القرآن الكريم كامل - الشيخ محمود على البنا", en: "The Holy Quran Full Recitation by Sheikh Mahmoud Ali Al-Banna", videoId: "UzsFo00gCUc" },
  { category: "ltv-full", station: "القرآن الكريم كاملًا - الشيخ علي جابر", ar: "القرآن الكريم كاملًا - الشيخ علي جابر", en: "The Holy Quran Full - Sheikh Ali Jaber", videoId: "fcPlyBTzH4I" },
  { category: "ltv-full", station: "القرآن الكريم كاملًا - الشيخ سعد الغامدي", ar: "القرآن الكريم كاملًا - الشيخ سعد الغامدي", en: "The Holy Quran Full - Sheikh Saad Al-Ghamdi", videoId: "viC1MLxfPZI" },
  { category: "ltv-full", station: "المصحف كامل – الشيخ د.ياسر الدوسري", ar: "المصحف كامل – الشيخ د.ياسر الدوسري", en: "Complete Quran – Sheikh Dr. Yasser Al-Dosari", videoId: "PBrcXBnGBeU" },
  { category: "ltv-full", station: "المصحف المرتل كاملًا بصوت الشيخ ناصر القطامي", ar: "المصحف المرتل كاملًا بصوت الشيخ ناصر القطامي", en: "The Complete Murattal Quran - Sheikh Nasser Al-Qatami", videoId: "_uVYDpin8fs" },
  { category: "ltv-full", station: "القرآن الكريم كاملا - الشيخ بندر بليلة", ar: "القرآن الكريم كاملا - الشيخ بندر بليلة", en: "The Holy Quran Full Recitation by Sheikh Bandar Baleelah", videoId: "sMo5I5ny4vo" },
  { category: "ltv-full", station: "المصحف كامل - القارئ إسلام صبحي", ar: "المصحف كامل - القارئ إسلام صبحي", en: "The Holy Quran Full - Sheikh Islam Sobhi", videoId: "NRDSpEMoxkw" },
  { category: "ltv-full", station: "المصحف كامل - الشيخ أحمد النفيس", ar: "المصحف كامل - الشيخ أحمد النفيس", en: "The Holy Quran Full - Sheikh Ahmed Al-Nafis", videoId: "zOrZ8Dr7gio" },
  { category: "ltv-full", station: "المصحف كامل - القارئ وديع اليمني", ar: "المصحف كامل - القارئ وديع اليمني", en: "The Holy Quran Full – Reciter Wadi' Al-Yemeni", videoId: "Vk8yliqIKDc" },
  { category: "ltv-full", station: "المصحف كامل - الشيخ عبدالرحمن العوسي", ar: "المصحف كامل - الشيخ عبدالرحمن العوسي", en: "The Holy Quran Full – Sheikh Abdulrahman Al-Ausi", videoId: "GDXfhOTm1LY" },
  { category: "ltv-full", station: "القرآن الكريم كامل - الشيخ رعد الكردي", ar: "القرآن الكريم كامل - الشيخ رعد الكردي", en: "The Holy Quran Full - Sheikh Raad Al-Kurdi", videoId: "kttv8a4rXNc" },
  { category: "ltv-full", station: "القرآن الكريم كاملًا - القارئ فارس عباد", ar: "القرآن الكريم كاملًا - القارئ فارس عباد", en: "The Holy Quran Full - Sheikh Fares Abbad", videoId: "hqm9fasXauU" },
  { category: "ltv-full", station: "القرآن الكريم كامل بصوت الشيخ ماهر المعيقلي", ar: "القرآن الكريم كامل بصوت الشيخ ماهر المعيقلي", en: "The Holy Quran Full Recitation by Sheikh Maher Al-Muaiqly", videoId: "M6z0Qql4-qo" },

  { category: "ltv-best", station: "أروع تلاوات الشيخ محمد رفعت", ar: "أروع تلاوات الشيخ محمد رفعت", en: "Best Recitations Sheikh Mohammed Refat", videoId: "3V11BkLOduE" },
  { category: "ltv-best", station: "أروع تلاوات الشيخ محمود خليل الحصري HD", ar: "أروع تلاوات الشيخ محمود خليل الحصري HD", en: "Greatest Recitations - Sheikh Mahmoud Khalil Al-Husary HD", videoId: "0VIdyvM4YI0", extraAttr: {"data-hussary": "true"} },
  { category: "ltv-best", station: "أروع تلاوات الشيخ محمد صديق المنشاوي", ar: "أروع تلاوات الشيخ محمد صديق المنشاوي", en: "Best Recitations Sheikh Mohammed Siddiq Al-Minshawi", videoId: "ly17DqJnadY" },
  { category: "ltv-best", station: "أروع تلاوات الشيخ عبد الباسط عبد الصمد - باكستان", ar: "أروع تلاوات الشيخ عبد الباسط عبد الصمد - باكستان", en: "Best Recitations Sheikh Abdul Basit Abdul Samad - Pakistan", videoId: "LTI92UppNgY", extraAttr: {"data-basit": "true"} },
  { category: "ltv-best", station: "أجمل تلاوات الشيخ علي جابر رحمه الله", ar: "أجمل تلاوات الشيخ علي جابر رحمه الله", en: "Best Recitations Sheikh Ali Jaber", videoId: "JCzXuX4M-WY" },
  { category: "ltv-best", station: "أروع تلاوات الشيخ بدر التركي (فجريات)", ar: "أروع تلاوات الشيخ بدر التركي (فجريات)", en: "Best Recitations Sheikh Badr Al-Turki (Fajriyat)", videoId: "9w7_ITXrJMQ", modalTitle: "إصدار روائع الفجر!🤍 | منتقاه من أجمل فجريات الشيخ بدر التركي عام 1446هـ" },
  { category: "ltv-best", station: "أروع تلاوات الشيخ د.ياسر الدوسري", ar: "أروع تلاوات الشيخ د.ياسر الدوسري", en: "Best Recitations – Sheikh Dr. Yasser Al-Dosari", videoId: "i11iRT_iF1I" },
  { category: "ltv-best", station: "أروع تلاوات الشيخ ناصر القطامي", ar: "أروع تلاوات الشيخ ناصر القطامي", en: "Best Recitations – Sheikh Nasser Al-Qatami", videoId: "uGV7LXTYp8E" },
  { category: "ltv-best", station: "أروع تلاوات الشيخ بندر بليلة", ar: "أروع تلاوات الشيخ بندر بليلة", en: "Best Recitations – Sheikh Bander Bilelah", videoId: "1AbWLjiIJh0" },
  { category: "ltv-best", station: "أروع تلاوات القارئ محمد احمد حسن", ar: "أروع تلاوات القارئ محمد احمد حسن", en: "Best Recitations - Sheikh Mohamed Ahmed Hassan", videoId: "O1tR-e9UE0o" },
  { category: "ltv-best", station: "أروع تلاوات القارئ هزاع البلوشي", ar: "أروع تلاوات القارئ هزاع البلوشي", en: "Best Recitations – Sheikh Hazaa Al-Baloushi", videoId: "ZrUYRGvKT2w" },
  { category: "ltv-best", station: "أروع تلاوات القارئ محمد عبادة", ar: "أروع تلاوات القارئ محمد عبادة", en: "Best Recitations – Sheikh Mohamed Obada", videoId: "9El6_gcPS_4" },
  { category: "ltv-best", station: "أروع تلاوات القارئ إسلام صبحي", ar: "أروع تلاوات القارئ إسلام صبحي", en: "Best Recitations – Sheikh Islam Sobhi", videoId: "ftZSUw0zZEU" },
  { category: "ltv-best", station: "أروع تلاوات القارئ على محمد – سورة الإنسان", ar: "أروع تلاوات القارئ على محمد – سورة الإنسان", en: "Best Recitations – Ali Muhammad – Surah Al-Insan", videoId: "-GYRW7zufo8" },
  { category: "ltv-best", station: "أروع تلاوات القارئ شريف مصطفى", ar: "أروع تلاوات القارئ شريف مصطفى", en: "Best Recitations – Sheikh Sharif Mustafa", videoId: "pm3YyRc2hZE" },
  { category: "ltv-best", station: "تلاوات بث مباشر ٢٤ ساعة", ar: "تلاوات بث مباشر ٢٤ ساعة", en: "Live Recitations 24/7", videoId: "F3LwfR_g1gI", modalTitle: "تلاوات بث مباشر ٢٤ ساعة" },

  { category: "ltv-salawat", station: "الصلاة على النبي ﷺ", ar: "الصلاة على النبي ﷺ", en: "Sending Prayers upon the Prophet ﷺ", videoId: "ALy82xiXmXg" },
  { category: "ltv-salawat", station: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ", ar: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ", en: "Allahumma Salli wa Sallim ala Muhammad wa ala Aali Muhammad", videoId: "JFIk9YyD3u0" },

  { category: "ltv-lectures", station: "Lecture: Is the Qur'an the Word of Allah? - Zakir Naik", ar: "محاضرة هل القرآن كلام الله؟ كاملة - ذاكر نايك", en: "Lecture: Is the Qur'an the Word of Allah? - Zakir Naik", displayText: "Lecture: Is the Qur'an the Word of Allah? - Zakir Naik", videoId: "gRMTb1q1lrk" },
  { category: "ltv-lectures", station: "Lecture: The Goal of Life - Full - Zakir Naik", ar: "محاضرة الهدف من الحياة - كاملة - ذاكر نايك", en: "Lecture: The Goal of Life - Full - Zakir Naik", displayText: "Lecture: The Goal of Life - Full - Zakir Naik", videoId: "yOGG3GSkVxw" },
  { category: "ltv-lectures", station: "Ask Dr. Zakir Naik Part 2 - Full of Questions, Dazzling Answers and Wonderful Discussions", ar: "اسأل الدكتور ذاكر نايك الجزء الثاني - أسئلة مليئة وإجابات مبهرة ونقاشات رائعة", en: "Ask Dr. Zakir Naik Part 2 - Full of Questions, Dazzling Answers and Wonderful Discussions", displayText: "Ask Dr. Zakir Naik Part 2 - Full of Questions, Dazzling Answers and Wonderful Discussions", videoId: "Oomi3W_McbI" },
  { category: "ltv-lectures", station: "حديث : إن الله أمر يحيى بن زكريا بخمس كلمات - الشيخ أبي إسحاق الحويني", ar: "حديث : إن الله أمر يحيى بن زكريا بخمس كلمات - الشيخ أبي إسحاق الحويني", en: "Hadith: Allah commanded Yahya ibn Zakariya with five words - Sheikh Abi Ishaq Al-Huwaini", videoId: "ddWyJ9uTurc" },
  { category: "ltv-lectures", station: "الخطبة التي أبكت الملايين: أنت الجماعة ولو كنت وحدك - الشيخ الحويني", ar: "الخطبة التي أبكت الملايين: أنت الجماعة ولو كنت وحدك - الشيخ الحويني", en: "The sermon that moved millions: You are the group even if you are alone - Sheikh Al-Huwaini", videoId: "IdFZ9PXnAqA" },
  { category: "ltv-lectures", station: "جهاد النفس - الشيخ العلامة المحدث أبو إسحاق الحويني", ar: "جهاد النفس - الشيخ العلامة المحدث أبو إسحاق الحويني", en: "Jihad al-Nafs - Sheikh Abi Ishaq Al-Huwaini", videoId: "CqYJAV00T9U" },
  { category: "ltv-lectures", station: "ميمون ابن مهران لما ذهب إلى الحسن البصري - الشيخ الحويني", ar: "ميمون ابن مهران لما ذهب إلى الحسن البصري - الشيخ الحويني", en: "Maimun ibn Mehran when he went to Al-Hasan Al-Basri - Sheikh Al-Huwaini", videoId: "pahf92IZTEA" },
  { category: "ltv-lectures", station: "إلا رسول الله | خطبة مؤثرة مبكية قوية - الشيخ محمد حسان", ar: "إلا رسول الله | خطبة مؤثرة مبكية قوية - الشيخ محمد حسان", en: "Illā Rasūl Allāh | Powerful and Moving Sermon - Sheikh Muhammad Hassan", videoId: "uVRNBseXAnU" },
  { category: "ltv-lectures", station: "يا تارك الصلاة .. لماذا لا تصلي؟ - الشيخ محمد حسين يعقوب", ar: "يا تارك الصلاة .. لماذا لا تصلي؟ - الشيخ محمد حسين يعقوب", en: "O Abandoner of Prayer.. Why Don't You Pray? - Sheikh Muhammad Hussein Yacoub", videoId: "WvKko9VwQrM" },
  { category: "ltv-lectures", station: "شروط لا إله إلا الله - الشيخ جمال حامد جازية", ar: "شروط لا إله إلا الله - الشيخ جمال حامد جازية", en: "Conditions of La Ilaha Illa Allah - Sheikh Jamal Hamed Jaziya", videoId: "Wuv3PGfv-jg" },
  { category: "ltv-lectures", station: "أبصر طريقك ج1 - الشيخ سمير مصطفى", ar: "أبصر طريقك ج1 - الشيخ سمير مصطفى", en: "See Your Path Part 1 - Sheikh Samir Mustafa", videoId: "y2ZDAIyxzNM" },
  { category: "ltv-lectures", station: "الغربلة - الشيخ أمجد سمير", ar: "الغربلة - الشيخ أمجد سمير", en: "Al-Gharbalah - Sheikh Amjad Samir", videoId: "zpyyPw54i4E" },
  { category: "ltv-lectures", station: "فاهم 54 | التحرر من الغفلة - الشيخ أمجد سمير", ar: "فاهم 54 | التحرر من الغفلة - الشيخ أمجد سمير", en: "Fahm 54 | Liberation from Heedlessness - Sheikh Amjad Samir", videoId: "agFMbV32JIc" },
  { category: "ltv-lectures", station: "The Meaning Of Life", ar: "معنى الحياة", en: "The Meaning Of Life", displayText: "معنى الحياة", videoId: "WN9BNbcX7Yk" },
  { category: "ltv-lectures", station: "الصلاة من المسجد النبوي", ar: "الصلاة من المسجد النبوي", en: "Prayer from Al-Masjid An-Nabawi", videoId: null, externalUrl: "https://www.facebook.com/reel/10213455468115628" },
  { category: "ltv-lectures", station: "معاذ عليان", ar: "معاذ عليان", en: "Moaz Alian", videoId: "DuVtA_OvnnA", modalTitle: "بث مباشر قناة الندى الفضائية" },

  { category: "ltv-news", station: "قناة الجزيرة",                    ar: "قناة الجزيرة",                    en: "Al Jazeera Channel",        videoId: "bNyUyrR0PHo",                       modalTitle: "بث مباشر قناة الجزيرة" },
  { category: "ltv-news", station: "الجزيرة مباشر",                   ar: "الجزيرة مباشر",                   en: "Al Jazeera Mubasher",       videoId: "8D5QY5gw_Xk",   tripleClick: true },
  { category: "ltv-news", station: "beIN SPORTS الإخبارية",           ar: "beIN SPORTS الإخبارية",           en: "beIN SPORTS News",          videoId: "2lJZPT6OljI",   tripleClick: true },
  { category: "ltv-news", station: "الجزيرة الإنجليزية مباشر",       ar: "الجزيرة الإنجليزية مباشر",       en: "Al Jazeera English | Live", videoId: "gCNeDWCI0vo",   tripleClick: true, displayText: "Al Jazeera English | Live" },
  { category: "ltv-news", station: "CBC News",                         ar: "سي بي سي نيوز",                  en: "CBC News",                  videoId: "5vfaDsMhCF4",    tripleClick: true },
  { category: "ltv-news", station: "TalkTV",                           ar: "توك تي في",                     en: "TalkTV",                    videoId: "DFYaNjzI1aI",    tripleClick: true },
  { category: "ltv-news", station: "FRANCE 24 English – LIVE",         ar: "FRANCE 24 English – LIVE",       en: "FRANCE 24 English – LIVE",  videoId: "Ap-UM1O9RBU",    tripleClick: true },
  { category: "ltv-news", station: "DW News Livestream",               ar: "DW News Livestream",             en: "DW News Livestream",        videoId: "LuKwFajn37U",    tripleClick: true },
  { category: "ltv-news", station: "ABC News Live",                    ar: "ABC News Live",                  en: "ABC News Live",             videoId: "iipR5yUp36o",    tripleClick: true },
  { category: "ltv-news", station: "ABC News Australia",               ar: "ABC News أستراليا",              en: "ABC News Australia",        videoId: "vOTiJkg1voo",    tripleClick: true },
  { category: "ltv-news", station: "CGTN Europe News",                 ar: "CGTN Europe News",               en: "CGTN Europe News",          videoId: "_6dRRfnYJws",    tripleClick: true },
  { category: "ltv-news", station: "Euronews English Live",            ar: "Euronews English Live",          en: "Euronews English Live",     videoId: "pykpO5kQJ98",    tripleClick: true },

  {
  category: "ltv-learn",
  station: "محادثات إنجليزية للمبتدئين - بث مباشر 24/7",
  ar: "محادثات إنجليزية للمبتدئين - بث مباشر 24/7",
  en: "English Conversations LIVE 24/7 ",
  videoId: null,
  iframeSrc: "https://www.youtube.com/embed/live_stream?channel=UCNtYn3r6Ab0ada8ZN6BEbsg&autoplay=1",
  tripleClick: true
},
  { category: "ltv-learn", station: "تعلم الإنجليزية الأمريكية المستوى الثاني", ar: "تعلم الإنجليزية الأمريكية المستوى الثاني", en: "Learn American English Level 2", videoId: "EsURHmDJ86U", modalTitle: "The $2,000 Rotten Wood Lesson! | Learn English Through Story (A2-B1)", tripleClick: true }
];

// ----- quranRadioStationsExtra -----
const quranRadioStationsExtra = [
{
  "category": "Quran",
  "station": "إذاعة روائع التلاوات FM",
  "ar": "إذاعة روائع التلاوات (zeno)",
  "en": "Masterpieces of Recitations Radio (zeno)",
  "url": "https://stream.zeno.fm/bg2j1n5ntltuv"
},
{
  "category": "Quran",
  "station": "إذاعة Tarateel",
  "ar": "إذاعة تراتيل (Qurango)",
  "en": "radio Tarateel (Qurango)",
  "url": "https://backup.qurango.net/radio/tarateel"
},
{
  "category": "Quran",
  "station": "إذاعة تـراتـيـل",
  "ar": "تراتيل قصيرة (Qurango)",
  "en": "Short Tarateel (Qurango)",
  "url": "https://qurango.net/radio/tarateel"
},
{
  "category": "Quran",
  "station": "اذاعة ايات السكينة",
  "ar": "اذاعة ايات السكينة (Qurango)",
  "en": "ayat Sakeenah Radio (Qurango)",
  "url": "https://qurango.net/radio/sakeenah"
},
{
  "category": "Quran",
  "station": "إذاعة آيات السكينة 2",
  "ar": "إذاعة آيات السكينة 2 (Qurango)",
  "en": "ayat Sakeenah Radio 2 (Qurango)",
  "url": "https://backup.qurango.net/radio/sakeenah"
},
{
  "category": "Quran",
  "station": "إذاعة تلاوات خاشعة",
  "ar": "إذاعة تلاوات خاشعة (Qurango)",
  "en": "Khashi'ah Recitations Radio (Qurango)",
  "url": "https://backup.qurango.net/radio/salma"
},
{
  "category": "Quran",
  "station": "إذاعة Mix",
  "ar": "إذاعة القرآن الكريم - قراء متنوعون (Qurango)",
  "en": "Holy Quran Radio - Various Reciters (Qurango)",
  "url": "https://backup.qurango.net/radio/mix"
},
{
  "category": "Quran",
  "station": "إذاعة الألوكة القرآن الكريم",
  "ar": "إذاعة الألوكة للقرآن الكريم",
  "en": "Alukah Holy Quran Radio",
  "url": "https://radio.alukah.net/quran"
},
{
  "category": "Quran",
  "station": "الارتقاء قرآن كريم",
  "ar": "الارتقاء قرآن كريم",
  "en": "Al-Irtikaa Holy Quran",
  "url": "https://streaming.radio.co/s596b42805/listen"
},
{
  "category": "Quran",
  "station": "إذاعة قرآن كريم",
  "ar": "إذاعة راديو قرآن",
  "en": "Radio Quraan",
  "url": "https://radio.radioquraan.com:9994/stream/1/"
},
{
  "category": "Quran",
  "station": "إذاعة بلال القرآن",
  "ar": "إذاعة بلال للقرآن الكريم",
  "en": "Bilal Holy Quran Radio",
  "url": "https://stream-172.zeno.fm/a488q3w4za0uv"
},
{
  "category": "Quran",
  "station": "شروق القرآن الكريم",
  "ar": "إذاعة شروق القرآن الكريم",
  "en": "Shurooq Holy Quran Radio",
  "url": "https://stream-164.zeno.fm/7qksfg8x6bhvv"
},
{
  "category": "Quran",
  "station": "زهراء الرحمن للقرآن الكريم",
  "ar": "إذاعة زهرة الرحمن للقرآن الكريم",
  "en": "Zahrat Al-Rahman Holy Quran Radio",
  "url": "https://stream-176.zeno.fm/5nmws512ag0uv"
},
{
  "category": "Quran",
  "station": "eQuran مباشر",
  "ar": "إذاعة إي قرآن المباشرة",
  "en": "eQuran Live Radio",
  "url": "https://radio.equran.me/listen/quran_live_me/radio.mp3"
},
{
  "category": "Quran",
  "station": "إذاعة راديو القرآن (mp3islam)",
  "ar": "إذاعة راديو القرآن (mp3islam)",
  "en": "Radio Quran (mp3islam)",
  "url": "https://radio.mp3islam.com/listen/quran_radio/radio.mp3"
},
{
  "category": "Quran",
  "station": "القرآن الكريم",
  "ar": "إذاعة القرآن الكريم المباشرة (zeno)",
  "en": "Holy Quran Live Radio (zeno)",
  "url": "https://stream-176.zeno.fm/f5ve851shm8uv"
},
{
  "category": "Quran",
  "station": "قرآن إذاعة 24*7",
  "ar": "إذاعة القرآن الكريم على مدار الساعة (zeno)",
  "en": "Holy Quran Radio 24/7 (zeno)",
  "url": "https://stream-153.zeno.fm/dok66ovac9guv"
},
{
  "category": "Quran",
  "station": "إذاعة القرآن FM",
  "ar": "إذاعة القرآن FM (zeno)",
  "en": "Quran FM (zeno)",
  "url": "https://stream-175.zeno.fm/pn1b9y56h0hvv"
},
{
  "category": "Quran",
  "station": "ADQfm - اذاعة على ضفاف القران",
  "ar": "إذاعة على ضفاف القرآن (zeno)",
  "en": "On the Banks of the Quran Radio (zeno)",
  "url": "https://stream.zeno.fm/jmjcspojcxyuv"
},
{
  "category": "Quran",
  "station": "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ﷺ",
  "ar": "آية الصلاة على النبي ﷺ",
  "en": "Verse of Salawat on the Prophet ﷺ",
  arch: "quran-radio-stations-extra/verse-of-salawat-on-the-prophet", urlCount: 2
},
{
  "category": "Quran",
  "station": "آيات",
  "ar": "آيات - تلاوات مختارة",
  "en": "Ayat - Selected Recitations",
  arch: "quran-radio-stations-extra/ayat-selected-recitations", urlCount: 20
},
{
  "category": "Quran",
  "station": "آيه",
  "ar": "آية - تلاوات مختارة",
  "en": "Ayah - Selected Recitations",
  arch: "quran-radio-stations-extra/ayah-selected-recitations", urlCount: 69
},
{
  "category": "Quran",
  "station": "آيه 2",
  "ar": "آية 2 - تلاوات مختارة",
  "en": "Ayah 2 - Selected Recitations",
  arch: "quran-radio-stations-extra/ayah-2-selected-recitations", urlCount: 5
}
];

// ===== قاموس ترجمة نصوص الواجهة الثابتة (شاشة الترحيب/الإشعارات) لكل لغات الموقع غير العربية =====
var UI_I18N = {"en":{"شاهد الفيديو التعريفي · Intro video":"Watch the introductory video · Intro video","الصلاة على النبي ﷺ":"Prayers be upon the Prophet, peace and blessings be upon him","سورة الأعراف / Al-A'raf، الآية 151":"Surah Al-A'raf, verse 151","الجهاز لا يدعم تشغيل الصوت.":"The device does not support audio playback.","احصل عليه هنا":"Get it here","حفظ":"save","المفتاح محفوظ محلياً في متصفحك فقط ولا يُرسل لأي خادم.":"The key is saved locally in your browser only and is not sent to any server.","❤ إدارة المفضلة":"❤ Manage favorites","🗑 حذف الكل":"🗑 Delete all","إغلاق":"Dismiss","🌙 تذكير الجمعة":"🌙 Friday reminder","أكثِروا من الصلاة على النبي ﷺ ليلةَ الجمعة ويومَها":"Pray a lot for the Prophet, peace and blessings be upon him, on Friday night and Friday","▶ إذاعة الصلاة على النبي ﷺ":"▶ Broadcasting prayers upon the Prophet, peace and blessings be upon him","📿 عدّاد الصلاة على النبي":"📿 Counter of prayers upon the Prophet","🎬 فيديو كامل":"🎬 Full video","🎬 فيديو كامل - فيسبوك":"🎬 Full video - Facebook","📱 فيديو قصير":"📱 Short video","📱 فيديو قصير - فيسبوك":"📱 Short video - Facebook","🌙 فعّل تصميم الجمعة":"🌙 Activate Friday design","أصلي":"original","جديد":"new","ويندوز":"Windows","قرآن":"wedding","تليجرام":"Telegram","🔗 Open in Tab | فتح في تبويب":"🔗 Open in Tab | Open in tab","جارٍ تحميل المصحف…":"Loading the Qur’an...","📖 المصحف الشريف":"📖 The Holy Qur’an","📗 القرآن الكريم equran":"📗 The Holy Quran equran","📿 المسبحة · Tasbih":"📿 The Rosary · Tasbih","الحمد لله":"Thank God","اللهم صل على النبي":"O God, bless the Prophet","اللهم صلِّ على محمد":"O God, bless Muhammad","صلى الله عليه وسلم":"May God bless him and grant him peace","اللهم صلِّ وسلِّم على نبينا محمد ﷺ":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him","2- اللهم صلِّ وسلِّم على نبينا محمد ﷺ":"2- O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him","صلِّ على رسول الله ﷺ":"Blessings be upon the Messenger of God, peace and blessings be upon him","سبحان الله العظيم":"Glory be to God Almighty","سبحان الله وبحمده عدد خلقه...":"Glory be to God and praise be to Him the number of His creation...","اللهم اغفر لي وتب عليَّ":"Oh God, forgive me and accept my repentance","سيد الاستغفار":"Master of forgiveness","اللهم اغفر لي وارحمني واهدني...":"Oh God, forgive me, have mercy on me, and guide me...","رب اغفر لي":"Lord forgive me","اللهم إني ظلمت نفسي ظلمًا كثيرًا...":"Oh God, I have wronged myself greatly...","لا إله إلا أنت سبحانك... (دعاء يونس)":"There is no god but You, Glory be to You... (Supplication of Yunus)","حسبنا الله ونعم الوكيل":"God is sufficient for us, and He is the best disposer of affairs","رضيت بالله ربًا وبالإسلام دينًا...":"I am satisfied with God as my Lord and Islam as my religion...","يا حي يا قيوم برحمتك أستغيث":"O Ever-Living, O Ever-Living, by Your mercy I seek help","اللهم إني أعوذ بك من الهم والحزن...":"Oh God, I seek refuge in You from worry and sadness...","اللهم إني أسألك الجنة":"Oh God, I ask you for heaven","اللهم أعني على ذكرك وشكرك...":"Oh God, I mean to remember you and thank you...","لا إله إلا الله الملك الحق المبين":"There is no god but Allah, the King, the clear truth","تكبيرات ذي الحجة (الصيغة الأولى)":"Takbirat Dhu al-Hijjah (first form)","تكبيرات ذي الحجة (الصيغة الثالثة)":"Takbirat Dhu al-Hijjah (third form)","اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ... (الفاتحة 6-7)":"Guide us to the straight path... (Al-Fatihah 6-7)","رَبَّنَا تَقَبَّلْ مِنَّا... (البقرة 127)":"Our Lord, accept it from us... (Al-Baqarah 127)","وَتُبْ عَلَيْنَا إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ (البقرة 128)":"And turn to us. Indeed, You are the Forgiver, the Merciful. (Al-Baqarah 128)","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً... (البقرة 201)":"Our Lord, give us good in this world... (Al-Baqarah 201)","سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا... (البقرة 285)":"We have heard and obeyed. Your forgiveness, our Lord... (Al-Baqarah 285)","رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا... (البقرة 250)":"Our Lord, pour upon us patience and make our feet firm... (Al-Baqarah 250)","رَبَّنَا لاَ تُؤَاخِذْنَا إِن نَّسِينَا... (البقرة 286)":"Our Lord, do not punish us if we forget... (Al-Baqarah 286)","رَبَّنَا لاَ تُزِغْ قُلُوبَنَا... (آل عمران 8)":"Our Lord, do not let our hearts deviate... (Al Imran 8)","رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا... (آل عمران 16)":"Our Lord, we have believed, so forgive us our sins... (Al Imran 16)","رَبِّ هَبْ لِي مِن لَّدُنْكَ ذُرِّيَّةً طَيِّبَةً... (آل عمران 38)":"My Lord, grant me from Yourself good offspring... (Al Imran 38)","رَبَّنَا آمَنَّا بِمَا أَنزَلْتَ... (آل عمران 53)":"Our Lord, we believe in what You have sent down... (Al Imran 53)","رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا... (آل عمران 147)":"Our Lord, forgive us our sins and our extravagance... (Al Imran 147)","رَبَّنَا مَا خَلَقْتَ هَذا بَاطِلاً... (آل عمران 191-194)":"Our Lord, You did not create this in vain... (Al Imran 191-194)","رَبَّنَا آمَنَّا فَاكْتُبْنَا مَعَ الشَّاهِدِينَ (المائدة 83)":"Our Lord, we have believed, so record us with the witnesses (Al-Ma’idah 83)","رَبَّنَا ظَلَمْنَا أَنفُسَنَا... (الأعراف 23)":"Our Lord, we have wronged ourselves... (Al-A'raf 23)","رَبَّنَا لاَ تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ (الأعراف 47)":"Our Lord, do not place us with the wrongdoing people (Al-A’raf 47)","رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ (الأعراف 126)":"Our Lord, pour upon us patience and cause us to die submitting (Al-A’raf 126)","أَنتَ وَلِيُّنَا فَاغْفِرْ لَنَا وَارْحَمْنَا... (الأعراف 155-156)":"You are our guardian, so forgive us and have mercy on us... (Al-A’raf 155-156)","حَسْبِيَ اللّهُ لا إِلَـهَ إِلاَّ هُوَ... (التوبة 129)":"Allah suffices me, there is no god but Him... (Al-Tawbah 129)","رَبَّنَا لاَ تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ... (يونس 85-86)":"Our Lord, do not make us a test for the wrongdoing people... (Yunus 85-86)","رَبِّ إِنِّي أَعُوذُ بِكَ أَنْ أَسْأَلَكَ... (هود 47)":"My Lord, I seek refuge in You if I ask You... (Hud 47)","رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ... (يوسف 101)":"My Lord, You have given me kingdom... (Yusuf 101)","رَبِّ اجْعَلْ هَذَا الْبَلَدَ آمِنًا... (إبراهيم 35)":"Lord, make this country safe... (Ibrahim 35)","رَبِّ اجْعَلْنِي مُقِيمَ الصَّلاَةِ وَمِن ذُرِّيَّتِي... (إبراهيم 40)":"My Lord, make me an establisher of prayer and of my descendants... (Ibrahim 40)","رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ... (إبراهيم 41)":"Our Lord, forgive me and my parents... (Ibrahim 41)","رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ... (الإسراء 80)":"My Lord, let me enter an entrance of truth... (Al-Isra 80)","رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً... (الكهف 10)":"Our Lord, give us mercy from You... (Al-Kahf 10)","رَبِّ اشْرَحْ لِي صَدْرِي... (طه 25-28)":"My Lord, expand my breast for me... (Taha 25-28)","رَبِّ زِدْنِي عِلْمًا (طه 114)":"My Lord, increase me in knowledge (Taha 114)","لا إِلَهَ إِلا أَنتَ سُبْحَانَكَ... (الأنبياء 87)":"There is no god but You, Glory be to You... (Al-Anbiya’ 87)","رَبِّ لَا تَذَرْنِي فَرْدًا... (الأنبياء 89)":"My Lord, do not leave me alone... (Al-Anbiya’ 89)","رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ... (المؤمنون 97-98)":"My Lord, I seek refuge in You from the instigations of the devils... (Al-Mu’minun 97-98)","رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا... (المؤمنون 109)":"Our Lord, we have believed, so forgive us and have mercy on us... (Al-Mu’minun 109)","رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ (المؤمنون 118)":"My Lord, forgive and have mercy, and You are the Best of the Merciful. (Al-Mu’minun 118)","رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ... (الفرقان 65-66)":"Our Lord, avert from us the torment of Hell... (Al-Furqan 65-66)","رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا... (الفرقان 74)":"Our Lord, grant us from our wives... (Al-Furqan 74)","رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ... (الشعراء 83-85)":"My Lord, grant me judgment and join me with the righteous... (Al-Shu’ara’ 83-85)","وَلا تُخْزِنِي يَوْمَ يُبْعَثُونَ... (الشعراء 87-89)":"And do not disgrace me on the Day they are resurrected... (Al-Shu’ara’ 87-89)","رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ... (النمل 19)":"My Lord, enable me to be grateful for Your blessings... (An-Naml 19)","رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي (القصص 16)":"My Lord, I have wronged myself, so forgive me (Al-Qasas 16)","رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ (القصص 21)":"My Lord, save me from the wrongdoing people (Al-Qasas 21)","عَسَى رَبِّي أَن يَهْدِيَنِي سَوَاءَ السَّبِيلِ (القصص 22)":"Perhaps my Lord will guide me to the right path (Al-Qasas 22)","رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ (القصص 24)":"My Lord, for whatever good You have sent down to me, I am poor. (Al-Qasas 24)","رَبِّ انصُرْنِي عَلَى الْقَوْمِ الْمُفْسِدِينَ (العنكبوت 30)":"My Lord, help me against the corrupting people (Al-Ankabut 30)","رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ (الصافات 100)":"My Lord, grant me among the righteous. (Al-Saffat 100)","رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ... وَأَصْلِحْ لِي فِي ذُرِّيَّتِي (الأحقاف 15)":"My Lord, enable me to be grateful for Your blessings... and make my descendants prosperous for me (Al-Ahqaf 15)","رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا... (الحشر 10)":"Our Lord, forgive us and our brothers... (Al-Hashr 10)","رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا... (الممتحنة 4)":"Our Lord, in You we trust, and to You we turn... (Al-Mumtahina 4)","رَبَّنَا لا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا... (الممتحنة 5)":"Our Lord, do not make us a test for those who disbelieve... (Al-Mumtahana 5)","رَبَّنَا أَتْمِمْ لَنَا نُورَنَا... (التحريم 8)":"Our Lord, perfect for us our light... (Al-Tahrim 8)","رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ... (نوح 28)":"My Lord, forgive me and my parents... (Noah 28)","اللهم فقهني في الدين (البخاري 143)":"Oh God, make me understand the religion (Al-Bukhari 143)","اللهم حاسبني حسابا يسيرا (أحمد)":"Oh God, give me an easy account (Ahmed)","اللهم جدد الإيمان في قلبي (الحاكم)":"Oh God, renew faith in my heart (Al-Hakim)","اللهم أحسنت خَلقي فأحسن خُلقي (الترمذي 3173، عن ابن مسعود)":"Oh God, You have improved my character, so improve my character (Al-Tirmidhi 3173, on the authority of Ibn Masoud)","اللهم اغفر للمؤمنين والمؤمنات (الطبراني)":"O Allah, forgive the believing men and believing women (Al-Tabarani)","اللهم ثبتني واجعلني هاديا مهديا (البخاري 3020، مسلم 2475)":"O God, make me steadfast and make me a guide and guide (Bukhari 3020, Muslim 2475)","اللهم إنك عفو تحب العفو فاعف عني (الترمذي 3513)":"O God, You are the Pardoner and You love to pardon, so forgive me. (Al-Tirmidhi 3513)","يا مقلب القلوب ثبت قلبي على دينك (الترمذي 2140، وصححه)":"O converter of hearts, make my heart steadfast in your religion (Al-Tirmidhi 2140, authenticated by Al-Tirmidhi)","اللهم إني أسألك الفردوس أعلى الجنة (البخاري 2790)":"Oh God, I ask You for Paradise, the highest place in Paradise (Bukhari 2790)","اللهم ألهمني رشدي وأعذني من شر نفسي (الترمذي)":"Oh God, inspire me with guidance and protect me from the evil of myself (Al-Tirmidhi)","اللهم قني شح نفسي واجعلني من المفلحين":"Oh God, protect me from my stinginess and make me among the successful","اللهم أعنا على ذكرك وشكرك وحسن عبادتك (الأدب المفرد 534)":"Oh God, help us to remember You, thank You, and worship You well (Al-Adab Al-Mufrad 534)","اللهم مصرف القلوب صرف قلوبنا على طاعتك (مسلم 2654)":"Oh God, the Converter of Hearts, direct our hearts to obey You (Muslim 2654)","رب اغفر لي وتب علي إنك أنت التواب الغفور (الترمذي 3681)":"My Lord, forgive me and accept my repentance. Indeed, You are the Accepting, the Forgiving. (Al-Tirmidhi 3681)","اللهم إني أسألك الجنة وأستجير بك من النار (الترمذي)":"Oh God, I ask You for Paradise and I seek refuge in You from Hell (Al-Tirmidhi)","اللهم إني أسألك المعافاة في الدنيا والآخرة (ابن ماجه)":"Oh God, I ask you for well-being in this world and the hereafter (Ibn Majah)","اللهم أكثر مالي وولدي وبارك لي فيما أعطيتني (البخاري 1982)":"Oh God, increase my wealth and my children, and bless me with what You have given me (Al-Bukhari 1982)","اللهم إني أسألك الهدى والتقى والعفاف والغنى (مسلم 2721)":"O God, I ask You for guidance, piety, chastity, and wealth (Muslim 2721)","اللهم اغفر لي وارحمني واهدني وعافني وارزقني (مسلم 2696)":"O God, forgive me, have mercy on me, guide me, heal me, and provide for me (Muslim 2696)","اللهم اهدني وسددني (مسلم 2725)":"O Allah, guide me and guide me (Muslim 2725)","اللهم إني أعوذ بك من شر ما عملت ومن شر ما لم أعمل (مسلم 2716)":"O Allah, I seek refuge in You from the evil of what I have done and from the evil of what I have not done (Muslim 2716)","اللهم اكفني بحلالك عن حرامك... (الترمذي 3563)":"Oh God, protect me with Your lawful things from Your unlawful things... (Al-Tirmidhi 3563)","اللهم إني أسألك علما نافعا ورزقا طيبا وعملا متقبلا (ابن ماجه)":"Oh God, I ask you for useful knowledge, good livelihood, and acceptable deeds (Ibn Majah)","اللهم انفعني بما علمتني وعلمني ما ينفعني وزدني علما (ابن ماجه)":"Oh God, benefit me with what you have taught me, teach me what will benefit me, and increase my knowledge (Ibn Majah)","اللهم آتني الحكمة التي من أوتيها فقد أوتي خيرا كثيرا":"Oh God, give me the wisdom that whoever is given has been given much good","اللهم إني أسألك من فضلك ورحمتك... (الجامع)":"Oh God, I ask you for your grace and mercy... (Al-Jami’)","اللهم جنبني منكرات الأخلاق والأهواء والأعمال والأدواء (الحاكم)":"Oh God, protect me from evil morals, desires, deeds, and diseases (Al-Hakim)","اللهم ثبتني بالقول الثابت في الحياة الدنيا وفي الآخرة (متفق عليه)":"Oh God, make me firm with firm words in this life and in the hereafter (Agreed upon)","اللهم اغفر لي ذنبي ووسع لي في داري وبارك لي فيما رزقتني (الجامع 5902)":"Oh God, forgive me my sins, expand my home for me, and bless for me what You have provided for me (Al-Jami’ 5902)","اللهم إني أسألك اليقين والعفو والعافية... (الجامع)":"Oh God, I ask You for certainty, forgiveness, and well-being... (Al-Jami’)","اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة (البخاري 4522)":"O Allah, give us good in this world and good in the Hereafter (Bukhari 4522)","اللهم اغفر لي ذنبي كله دِقَّهُ وَجِلَّهُ... (مسلم 1084)":"O God, forgive me for all my sins, even if they are small and great... (Muslim 1084)","اللهم إني أعوذ بك من غلبة الدين وغلبة العدو... (النسائي)":"O Allah, I seek refuge in You from the dominance of religion and the dominance of the enemy... (Al-Nasa’i)","اللهم إني أسألك عيشة نقية وميتة سوية... (الحاكم)":"Oh God, I ask you for a pure and dead life together... (Al-Hakim)","اللهم إني أعوذ بك أن أشرك بك وأنا أعلم... (الترغيب والترهيب)":"Oh God, I seek refuge in You from associating partners with You while I know... (Enticement and intimidation)","أستغفر الله العظيم الذي لا إله إلا هو... (الترمذي)":"I ask forgiveness from God Almighty, besides whom there is no god... (Al-Tirmidhi)","اللهم قنعني بما رزقتني وبارك لي فيه... (الحاكم)":"Oh God, satisfy me with what You have provided for me and bless me with it... (Al-Hakim)","اللهم إني أعوذ بك من جار السوء في دار المقامة (الجامع)":"Oh God, I seek refuge in You from the evil neighbor in the house of residence (the mosque)","اللهم أحسن عاقبتنا في الأمور كلها... (أحمد)":"Oh God, grant us the best punishment in all matters... (Ahmed)","اللهم إني أعوذ بك من زوال نعمتك... (مسلم 6943)":"Oh God, I seek refuge in You from the disappearance of Your grace... (Muslim 6943)","اللهم إني أعوذ بك من البخل والجبن... (النسائي 5469)":"O Allah, I seek refuge in You from miserliness and cowardice... (Al-Nasa’i 5469)","اللهم إني أعوذ بك من جهد البلاء... (البخاري 6347)":"Oh God, I seek refuge in You from the hardship of affliction... (Bukhari 6347)","اللهم إني أعوذ بك من علم لا ينفع... (موارد الظمآن)":"Oh God, I seek refuge in You from knowledge that is of no benefit... (Mawarid Al-Thirst)","اللهم اغفر لي واهدني وارزقني وعافني... (النسائي)":"O God, forgive me, guide me, provide for me, and grant me well-being... (Al-Nasa’i)","اللهم اهدني لما اختلف فيه من الحق بإذنك (مسلم 770)":"O God, guide me to the truth regarding what I differ from, with Your permission (Muslim 770)","اللهم رب جبرائيل وميكائيل ورب إسرافيل... (النسائي)":"O God, Lord of Gabriel and Michael, and Lord of Israfil... (Al-Nasa’i)","اللهم إني أعوذ بك من الفقر والفاقة والقلة والذلة... (الجامع)":"Oh God, I seek refuge in You from poverty, destitution, paucity, and humiliation... (Al-Jami’)","اللهم رحمتك أرجو فلا تكلني إلى نفسي... (أبو داود)":"Oh God, I hope for your mercy, so do not leave me to myself... (Abu Dawud)","اللهم إني أسألك إيمانا لا يرتد... (أحمد، المسند 4340)":"Oh God, I ask You for faith that will not turn away... (Ahmad, Al-Musnad 4340)","اللهم متعني بسمعي وبصري... (الترمذي)":"Oh God, grant me pleasure with my hearing and sight... (Al-Tirmidhi)","اللهم إني أعوذ بك من الجوع... (النسائي)":"Oh God, I seek refuge in You from hunger... (Al-Nasa’i)","اللهم إني أعوذ بك من الهم والحزن... (البخاري 6363)":"Oh God, I seek refuge in You from worry and sadness... (Bukhari 6363)","اللهم حبب إلينا الإيمان وزينه في قلوبنا... (أحمد 18455)":"Oh God, make faith beloved to us and beautify it in our hearts... (Ahmad 18455)","اللهم زدنا ولا تنقصنا... (الترمذي 3173)":"Oh God, increase us and do not decrease us... (Al-Tirmidhi 3173)","اللهم إني أعوذ بك من العجز والكسل... (مسلم 589)":"O God, I seek refuge in You from inability and laziness... (Muslim 589)","اللهم إني أعوذ برضاك من سخطك... (مسلم 1090)":"Oh God, I seek refuge in Your satisfaction from Your anger... (Muslim 1090)","اللهم إني أعوذ بك من يوم السوء... (الجامع 1290)":"Oh God, I seek refuge in You from the evil day... (Al-Jami’ 1290)","اللهم إني أعوذ بك من قلب لا يخشع... (الجامع 1295)":"Oh God, I seek refuge in You from a heart that is not humble... (Al-Jami’ 1295)","اللهم إني أسألك بأني أشهد أنك أنت الله... (النسائي)":"Oh God, I ask you that I bear witness that you are God... (Al-Nasa’i)","اللهم إني ظلمت نفسي ظلما كثيرا... (متفق عليه)":"Oh God, I have wronged myself greatly... (Agreed upon)","اللهم إنا نسألك موجبات رحمتك... (متفق عليه)":"Oh God, we ask you for the reasons for your mercy... (Agreed upon)","اللهم قني شر نفسي واعزم لي على أرشد أمري... (النسائي)":"Oh God, protect me from the evil of my soul and determine for me to guide my affairs... (Al-Nasa’i)","اللهم اغفر لي خطيئتي وجهلي... (البخاري 6398)":"Oh God, forgive me my sin and ignorance... (Bukhari 6398)","اللهم إني أعوذ بك من الجبن والبخل... (البخاري 2822)":"O Allah, I seek refuge in You from cowardice and miserliness... (Bukhari 2822)","لا إله إلا الله العظيم الحليم... (البخاري 6345)":"There is no god but God, the Great, the Forbearing... (Bukhari 6345)","اللهم إني أعوذ بك من عذاب النار... (مسلم 2867)":"Oh God, I seek refuge in You from the torment of Hell... (Muslim 2867)","اللهم طهرني من الذنوب والخطايا... (مسلم 476)":"Oh God, purify me from sins and sins... (Muslim 476)","اللهم عالم الغيب والشهادة فاطر السموات... (الترمذي 3392)":"O God, Knower of the unseen and the witnessed, Creator of the heavens... (Al-Tirmidhi 3392)","اللهم إني أسألك يا الله بأنك الواحد الأحد... (ابن ماجه)":"Oh God, I ask you, O God, that you are the One and Only... (Ibn Majah)","اللهم اهدني فيمن هديت... (أحمد 1723)":"O God, guide me among those whom You have guided... (Ahmed 1723)","اللهم ارزقني حبك... (الترمذي 3491)":"Oh God, grant me your love... (Al-Tirmidhi 3491)","اللهم لك أسلمت وبك آمنت... (متفق عليه)":"Oh God, I have submitted to You and I have believed in You... (Agreed upon)","اللهم إني أعوذ بك من الهرم والتردي... (النسائي)":"O God, I seek refuge in You from senility and decline... (Al-Nasa’i)","اللهم عافني في بدني اللهم عافني في سمعي... (أبو داود 5090)":"Oh God, grant me health in my body. Oh God, grant me health in my hearing... (Abu Dawud 5090)","اللهم إني أسألك فعل الخيرات... (الترمذي 3318)":"Oh God, I ask you to do good deeds... (Al-Tirmidhi 3318)","اللهم إني أسألك بأن لك الحمد... (النسائي)":"Oh God, I ask you that praise be to you... (Al-Nasa’i)","اللهم أصلح لي ديني... (مسلم 2720)":"Oh God, make my religion right for me... (Muslim 2720)","اللهم صل على محمد وعلى آل محمد... (البخاري 3370)":"O Allah, bless Muhammad and the family of Muhammad... (Al-Bukhari 3370)","اللهم احفظني بالإسلام قائما... (ابن ماجه)":"Oh God, keep me standing with Islam... (Ibn Majah)","سيد الاستغفار (البخاري 6306)":"The Master of Asking Forgiveness (Bukhari 6306)","اللهم إني أعوذ بك من جار السوء... (الجامع 3137)":"Oh God, I seek refuge in You from an evil neighbor... (Al-Jami’ 3137)","اللهم رب جبرائيل وميكائيل وإسرافيل فاطر السموات... (مسلم 1811)":"O God, Lord of Gabriel, Michael, and Israfil, Creator of the heavens... (Muslim 1811)","اللهم اجعل لي في قلبي نورا وفي لساني نورا... (البخاري 6316)":"Oh God, put light in my heart and light on my tongue... (Bukhari 6316)","اللهم إني أعوذ بك من العجز... اللهم آت نفسي تقواها (مسلم 2722)":"Oh God, I seek refuge in You from inability... Oh God, give my soul its strength (Muslim 2722)","اللهم إني أعوذ بك من العجز والكسل... (النسائي)":"Oh God, I seek refuge in You from inability and laziness... (Al-Nasa’i)","اللهم إني أسألك العفو والعافية في الدنيا والآخرة... (أبو داود 5074)":"Oh God, I ask you for forgiveness and well-being in this world and the hereafter... (Abu Dawud 5074)","اللهم إني أسألك الثبات في الأمر... (النسائي)":"Oh God, I ask you to be steadfast in the matter... (Al-Nasa’i)","اللهم إني عبدك ابن عبدك... (أحمد)":"Oh God, I am your servant, the son of your servant... (Ahmed)","اللهم إني أسألك من الخير كله... (ابن ماجه)":"Oh God, I ask you for all goodness... (Ibn Majah)","رب أعني ولا تعن علي... (أبو داود)":"O Lord, help me and do not help me... (Abu Dawud)","اللهم ألف بين قلوبنا... (أبو داود)":"Oh God, bring peace between our hearts... (Abu Dawoud)","اللهم إني أعوذ بك من فتنة النار... (البخاري 832)":"Oh God, I seek refuge in You from the temptation of Hell... (Bukhari 832)","اللهم رب السموات ورب الأرض... (مسلم 2713)":"O God, Lord of the heavens and Lord of the earth... (Muslim 2713)","اللهم لك الحمد أنت نور السماوات... (البخاري 1120، مسلم 769)":"O God, praise be to You, You are the light of the heavens... (Bukhari 1120, Muslim 769)","اللهم اقسم لنا من خشيتك... (الترمذي)":"Oh God, give us an oath of your fear... (Al-Tirmidhi)","اللهم بعلمك الغيب وقدرتك على الخلق... (النسائي)":"O God, with Your knowledge of the unseen and Your ability to create... (Al-Nasa’i)","اللهم إني أسألك خير المسألة... (الحاكم)":"Oh God, I ask you for the best of matters... (Al-Hakim)","اللهم لك الحمد كله... (النسائي)":"O God, all praise be to You... (Al-Nasa’i)","اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ ا...":"Allah, there is no god but He, the Ever-Living...","قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَ...":"Say: He is God, One, God, the Deaf...","قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ...":"Say, I seek refuge in the Lord of Creation from the evil...","قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلن...":"Say, I seek refuge in the Lord of mankind, the King of...","اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَ...":"Oh God, I have become your witness in the morning and...","أَصْـبَحْنا وَأَصْـبَحَ المُـلْكُ لله وَال...":"We have risen and the kingdom belongs to God and...","أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ...":"We have arrived and the kingdom belongs to God...","أَصْبَـحْـنا عَلَى فِطْرَةِ الإسْلاَمِ وَع...":"We have become on the nature of Islam and...","أَصْبَحْتُ أُثْنِي عَلَيْكَ حَمْدًا، وَأ...":"I started praising you, and...","اللّهُـمَّ ما أَصْبَـَحَ بي مِنْ نِعْمَةٍ ...":"Oh God, what a blessing he has bestowed upon me...","اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَي...":"Oh God, with you we have become in the morning and with you in the evening...","اللّهـمَّ أَنْتَ رَبِّـي لَا إِلَٰهَ إِلَّ...":"Oh God, you are my Lord, there is no god but...","اللّهُـمَّ إِنِّـي أَسْأَلُكَ العَفْوَ وَا...":"Oh God, I ask you for forgiveness and...","اللّهُـمَّ عالِـمَ الغَيْبِ وَالشَّهَادَةِ...":"Oh God, the Knower of the Unseen and the Witness...","اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَا...":"Oh God, I ask you for knowledge...","يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْ...":"O Ever-Living, O Ever-Living, by Your mercy...","رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ د...":"I accept God as my Lord and Islam...","بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اس...":"In the name of God who does no harm...","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْ...":"Glory be to God and praise be to Him...","اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ ...":"Oh God, grant me health in my body, Oh God...","اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـ...":"Oh God, I seek refuge in You from...","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ الْهَم...":"Oh God, I seek refuge in You from worries...","اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ ن...":"Oh God, we seek refuge in You from...","أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِ...":"I seek refuge in the perfect words of God...","حَسْبِـيَ اللّهُ لا إِلَهَ إِلَّا هُوَ عَل...":"God is sufficient for me, there is no god but Him...","اللَّهُمَّ صَلِّ وَسَلِّمْ على نَبِيِّنَا ...":"O God, bless and grant peace upon our Prophet...","لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَر...":"There is no god but God alone, there is no evil...","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ (×...":"I ask forgiveness from God and repent to Him (×...","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (×100)":"Glory be to God and praise be to Him (×100)","آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ م...":"The Messenger believed in what was revealed to him...","اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَ...":"Oh God, in the evening I bear witness to you and...","أَمْسَيْـنا وَأَمْسـى المـلكُ لله وَالحَمد...":"Our evening and the evening belongs to God and praise be to Him...","أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ ...":"Our evening and the evening belongs to God...","أَمْسَيْنَا عَلَى فِطْرَةِ الإسْلاَمِ وَعَ...":"We passed the evening on the nature of Islam and...","أَمْسَيْتُ أُثْنِي عَلَيْكَ حَمْدًا، وَأ...":"I have passed the evening praising you, and...","اللّهُـمَّ ما أَمسى بي مِنْ نِعْمَةٍ أَوْ ...":"Oh God, what blessing has befallen me...","اللّهُـمَّ بِكَ أَمْسَـينا وَبِكَ أَصْبَحْ...":"Oh God, with you we have spent the evening and with you the morning...","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ ...":"I ask forgiveness from God and repent to Him...","أَسْتَغْفِرُ الله (×3) — اللّهُمَّ أَنْتَ السَّلامُ...":"I ask forgiveness from God (×3) — Oh God, you are the peace...","لا إلهَ إلاّ اللّهُ — اللّهُمَّ لا مانِعَ لِما أَعْطَيْت...":"There is no god but God - Oh God, there is no objection to what You have given...","لا إلهَ إلاّ اللّه — لا حَوْلَ وَلا قوَّةَ — مُخْلِصِينَ لَهُ الدِّين...":"There is no god but Allah - there is no power nor strength - sincere in religion...","سُبْحانَ اللهِ وَالحَمْدُ لله وَاللهُ أكْبَر (×33)":"Glory be to God, praise be to God, and God is great (×33)","لا إلهَ إلاّ اللّهُ وَحْدَهُ — خَتْمُ التَّسْبِيح":"There is no god but God alone - Seal of Praise","المُعَوِّذَتَانِ وَسُورَةُ الإِخْلَاصِ (×3 فجر/مغرب، ×1 غيرها)":"The two Mu'awwidha and Surah Al-Ikhlas (x3 Fajr/Maghrib, x1 other)","آيَةُ الكُرْسِيِّ (البقرة 255)":"The Verse of the Throne (Al-Baqarah 255)","لا إلهَ إلاّ اللّهُ يُحيي وَيُمِيت (×10 مغرب/فجر)":"There is no god but God who gives life and causes death (×10 Maghrib/Fajr)","اللّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نافِعًا وَرِزْقًا طَيِّبًا... (بَعْدَ الفَجْر)":"Oh God, I ask you for useful knowledge and good provision... (After dawn)","اللَّهُمَّ أَجِرْنِي مِنَ النَّار (×7 فجر/مغرب)":"Oh God, save me from Hell (×7 Fajr/Maghrib)","اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ":"O God, help me in remembering You, thanking You, and worshiping You well.","بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي... (عند النوم)":"In your name, my Lord, you lay beside me... (when sleeping)","اللّهُـمَّ إِنَّـكَ خَلَـقْتَ نَفْسـي...":"Oh God, you created my soul...","اللّهُـمَّ قِنِـي عَذَابَـكَ... (×3)":"Oh God, protect me from your torment... (×3)","بِاسْـمِكَ اللّهُـمَّ أَمُـوتُ وَأَحْـيا":"In your name, O God, I die and I live.","الـحَمْدُ للهِ الَّذي أَطْـعَمَنا وَسَقـانا...":"Praise be to God who fed us and gave us drink...","اللّهُـمَّ عالِـمَ الغَـيبِ... (دعاء قبل النوم)":"Oh God, Knower of the Unseen... (Prayer before sleep)","اللّهُـمَّ أَسْـلَمْتُ نَفْـسي إِلَـيْكَ...":"Oh God, I surrender myself to you...","سُبْحَانَ اللَّهِ (×33) — الْحَمْدُ لِلَّهِ (×33) — اللَّهُ أَكْبَرُ (×34)":"Glory be to God (×33) - Praise be to God (×33) - God is Great (×34)","اللهم رَبَّ السَّمَوَاتِ السَّبْعِ... (للأرق)":"Oh God, Lord of the seven heavens... (for insomnia)","أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ... (من الفزع)":"I seek refuge in the perfect words of God... (from panic)","الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ":"Praise be to God who brought us back to life after He caused us to die, and to Him is the resurrection.","الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي وَرَدَّ عَلَيَّ رُوحِي...":"Praise be to God who healed me in my body and restored my spirit...","لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ... رَبِّ اغْفِرْ لِي":"There is no god but God alone, with no partner... Lord, forgive me","اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا... (الذهاب إلى المسجد)":"Oh God, put light in my heart... (Going to the mosque)","أَعُوذُ بِاللَّهِ الْعَظِيمِ... (دخول المسجد بالرجل اليمنى)":"I seek refuge in God Almighty... (entering the mosque with the right foot)","بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ... (الخروج من المسجد بالرجل اليسرى)":"In the name of God and prayers and peace be upon the Messenger of God... (Leaving the mosque with the left foot)","دُعَاءُ لُبْسِ الثَّوْبِ: الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا (الثَّوْبَ) وَرَزَقَنِيهِ...":"Supplication for wearing a garment: Praise be to God who clothed me with this (cloth) and provided me with it...","دُعَاءُ لُبْسِ الثَّوْبِ الْجَدِيدِ: اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ...":"Supplication for wearing new clothes: O God, praise be to You for clothing me with it. I ask you of...","دُعَاءُ الْكَرْبِ: لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا...":"The supplication of distress: There is no god but Allah, the Great, the Forbearing, no...","دُعَاءُ الْهَمِّ وَالْحَزَنِ: اللَّهُمَّ إِنِّي عَبْدُكَ ابْنُ عَبْدِكَ ابْنُ أَمَتِكَ...":"Supplication for worry and sadness: Oh God, I am your servant, the son of your servant, the son of your female servant...","دُعَاءُ قَضَاءِ الدَّيْنِ: اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ...":"Supplication for paying off debt: O God, protect me with Your lawful things from Your unlawful things and enrich me with Your grace...","دُعَاءُ الرِّيحِ: اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا،...":"Supplication for the wind: Oh God, I ask you for its goodness and the best of what is in it...","دُعَاءُ الرَّعْدِ: سُبْحَانَ اللَّهِ الَّذِي يُسَبِّحُ ٱلرَّعۡدُ بِحَمۡدِهِۦ وَٱلۡمَلَٰٓئِكَةُ...":"Thunder supplication: Glory be to God, who glorifies the thunder with His praise and the angels...","دُعَاءُ زِيَارَةِ الْقُبُورِ: السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ،...":"Supplication for visiting graves: Peace be upon you, people of the land, both believers and Muslims...","دُعَاءُ نُزُولِ الْمَطَرِ: اللَّهُمَّ صَيِّبًا نَافِعًا":"Supplication for rain: O God, grant us a beneficial rain.","دُعَاءُ رُكُوبِ الدَّابَّةِ أَوِ السَّيَّارَةِ: بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبۡحَٰنَ ٱلَّذِي سَخَّرَ...":"The supplication of riding an animal or a car: In the name of God, praise be to God, Glory be to Him who has subjected...","دُعَاءُ السَّفَرِ: اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ...":"Travel supplication: Oh God, we ask you during this righteous journey...","دُعَاءُ الْمُسَافِرِ لِلْمُقِيمِ: أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ":"A traveler’s supplication for a resident: I entrust you to God, whose deposits are never lost.","دُعَاءُ الْمُقِيمِ لِلْمُسَافِرِ: أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ زَوَّدَكَ...":"The supplication of a resident for a traveler: I entrust to God your religion and your trust, and the end of your work He has provided for you...","دُعَاءُ النُّزُولِ فِي مَكَانٍ: أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا...":"Supplication for landing in a place: I seek refuge in the perfect words of God from the evil...","الدُّعَاءُ بَيْنَ السَّجْدَتَيْنِ: رَبِّ اغْفِرْ لِي رَبِّ اغْفِرْ لِي اللَّهُمَّ...":"The supplication between the two prostrations: Lord, forgive me, Lord, forgive me, O God...","دُعَاءُ مَنِ اسْتَصْعَبَ عَلَيْهِ أَمْرٌ: اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا...":"The supplication of one for whom a matter is difficult: Oh God, nothing is easy except what You have made easy...","دُعَاءُ الْخَوْفِ مِنَ الشِّرْكِ: اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ...":"Supplication for fear of polytheism: O God, I seek refuge in You from associating partners with You...","مَا يُقَالُ فِي الْمَجْلِسِ: رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ...":"What is said in the assembly: My Lord, forgive me and accept my repentance, for You are...","كَفَّارَةُ الْمَجْلِسِ: سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ...":"Atonement of the Council: Glory be to You, O God, and with Your praise, I bear witness that there is no god...","دُعَاءُ مَنْ رَأَى مُبْتَلًى: الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاهُ بِهِ...":"The supplication of someone who sees an afflicted person: Praise be to God who saved me from what He afflicted me with...","دُعَاءُ الْغَضَبِ: أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ":"Supplication of anger: I seek refuge in God from the accursed Satan.","الدُّعَاءُ لِلْمُتَزَوِّجِ: بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا...":"Prayer for the married person: May God bless you, and bless you, and bring you together...","دُعَاءُ الْمُتَزَوِّجِ لِنَفْسِهِ: اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا...":"A married man’s supplication for himself: Oh God, I ask you for the best of it and the best of what You have created...","الدُّعَاءُ قَبْلَ الْجِمَاعِ: بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ...":"Supplication before intercourse: In the name of God, O God, protect us from Satan, and protect us from Satan...","دُعَاءُ الْعُطَاسِ: إِذَا عَطَسَ أَحَدُكُمْ فَلْيَقُلْ: الْحَمْدُ لِلَّهِ، وَلْيَقُلْ...":"Supplication for sneezing: If one of you sneezes, let him say: Praise be to God, and say...","الدُّعَاءُ عِنْدَ إِفْطَارِ الصَّائِمِ: ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ...":"Supplication when the fasting person breaks his fast: the thirst is gone, the veins are moistened, and the reward is guaranteed if...","الدُّعَاءُ إِذَا أَفْطَرَ عِنْدَ أَهْلِ بَيْتٍ: أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ...":"Supplication when breaking the fast with a family: May the fasting people break their fast with you, and the righteous eat your food, and you pray...","دُعَاءُ رُؤْيَةِ الْهِلَالِ: اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ، وَالْإِيمَانِ...":"Supplication for sighting the crescent: God is Great, O God, grant us peace and faith...","دُعَاءُ مَنْ أُصِيبَ بِمُصِيبَةٍ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ اللَّهُمَّ أْجُرْنِي...":"The supplication of someone who has been afflicted by a calamity: To Allah we belong and to Him we shall return. O Allah, reward me...","الدُّعَاءُ لِلْمَرِيضِ فِي عِيَادَتِهِ: لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ. أَسْأَلُ...":"Praying for the sick person in his clinic: There is nothing wrong with purification, God willing. I ask...","دُعَاءُ الْمَرِيضِ الَّذِي يَئِسَ مِنْ حَيَاتِهِ: اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَأَلْحِقْنِي بِالرَّفِيقِ الْأَعْلَى":"The supplication of the sick person who has despaired of his life: O God, forgive me, have mercy on me, and join me with the Most High Companion.","مَا يُعَوَّذُ بِهِ الْأَوْلَادُ: أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ...":"What the children seek refuge with: I seek refuge with you with the perfect words of God from every devil...","دُعَاءُ لِقَاءِ الْعَدُوِّ وَذِي السُّلْطَانِ: حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ. اللَّهُمَّ إِنَّا نَجْعَلُكَ...":"Supplication for meeting the enemy and the one with authority: Allah suffices us, and He is the best disposer of affairs. Oh God, we make you...","دُعَاءُ صَلَاةِ الِاسْتِخَارَةِ: اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ...":"The supplication for the Istikhara prayer: O God, I seek guidance from You with Your knowledge, and I seek guidance from You with Your power, and I ask You...","دُعَاءُ سُجُودِ التِّلَاوَةِ: سَجَدَ وَجْهِي لِلَّذِي خَلَقَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ...":"The supplication for the prostration of recitation: My face prostrated to the One who created it, and its hearing and sight became severe...","دُعَاءُ الِاسْتِفْتَاحِ: اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ...":"The opening supplication: Oh God, distance me from my sins as You have distanced me from them...","دُعَاءُ دُخُولِ السُّوقِ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ...":"Supplication for entering the market: There is no god but God alone, without any partner...","عِنْدَ فِعْلِ الذَّنْبِ أَوِ ارْتِكَابِ الْمَعْصِيَةِ: مَا مِنْ عَبْدٍ يُذْنِبُ ذَنْبًا فَيَتَوَضَّأُ فَيُحْسِنُ...":"When committing a sin or committing a sin: No servant commits a sin and performs ablution and improves...","الدُّعَاءُ عِنْدَ سَمَاعِ أَصْوَاتِ الْحَيَوَانَاتِ: عِنْدَ صِيَاحِ الدِّيكِ: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ...":"Supplication when hearing animal voices: When a rooster crows: Oh God, I ask you from...","سَيِّدُ الِاسْتِغْفَارِ: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ،...":"Master of seeking forgiveness: O God, You are my Lord, there is no god but You...","الدُّعَاءُ إِذَا أَحْسَسْتَ بِوَجَعٍ فِي جَسَدِكَ: ضَعْ يَدَكَ عَلَى الَّذِي تَأَلَّمَ مِنْ جَسَدِكَ...":"Supplication if you feel pain in your body: Place your hand on the one who is in pain in your body...","مَا يَقُولُ وَيَفْعَلُ مَنْ أَذْنَبَ ذَنْبًا: مَا مِنْ عَبْدٍ يُذْنِبُ ذَنْبًا فَيُحْسِنُ الطُّهُورَ...":"What a person who has committed a sin says and does: There is no servant who commits a sin and purifies himself well...","مَا يُقَالُ عِنْدَ سَمَاعِ الْأَذَانِ: يَقُولُ مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ إِلَّا فِي...":"What is said when hearing the call to prayer: He says the same as what the muezzin says, except in...","عِنْدَ سَمَاعِ الْمُؤَذِّنِ (الشَّهَادَتَيْنِ): أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ...":"When the muezzin hears the two Shahadas: I bear witness that there is no god but God alone...","الصَّلَاةُ عَلَى النَّبِيِّ وَسُؤَالُ الْوَسِيلَةِ: إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ،...":"Blessings be upon the Prophet and the question of the means: If you hear the call, say what he says...","الدُّعَاءُ بَعْدَ النِّدَاءِ: اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ،...":"Supplication after the call: Oh God, Lord of this perfect supplication and the standing prayer...","مَا يُقَالُ بَعْدَ سَمَاعِ الْأَذَانِ: اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ....":"What is said after hearing the call to prayer: O God, may your blessings and peace be upon our master Muhammad....","مَا يُقَالُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ: الدُّعَاءُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ مُرَغَّبٌ فِيهِ وَمُسْتَحَبٌّ....":"What is said between the call to prayer and the iqama: Supplication between the call to prayer and the iqama is desirable and recommended....","نَصُّ صِيغَةِ الْأَذَانِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ — اللَّهُ أَكْبَرُ،...":"The text of the adhan formula: God is great, God is great - God is great,...","نَصُّ صِيغَةِ أَذَانِ الْفَجْرِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ — اللَّهُ أَكْبَرُ،...":"Text of the formula for the Fajr call to prayer: God is great, God is great - God is great,...","نَصُّ صِيغَةِ الْإِقَامَةِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ — أَشْهَدُ أَنْ...":"Text of the Iqama formula: God is great, God is great - I bear witness that...","الذِّكْرُ قَبْلَ الْوُضُوءِ: بِسْمِ اللَّهِ":"Dhikr before ablution: In the name of God.","الذِّكْرُ بَعْدَ الْوُضُوءِ: أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ...":"Dhikr after ablution: I bear witness that there is no god but Allah alone...","أَذْكَارُ الدُّخُولِ إِلَى الْمَنْزِلِ: بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى...":"Remembrances for entering the house: In the name of God we entered, and in the name of God we left, and upon...","أَذْكَارُ الْخُرُوجِ مِنَ الْمَنْزِلِ: بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ...":"Remembrances for leaving the house: In the name of God, I put my trust in God and there is no power...","الذِّكْرُ عِنْدَ الطَّعَامِ وَالشَّرَابِ: بِسْمِ اللَّهِ. فَإِنْ نَسِيَ فِي أَوَّلِهِ فَلْيَقُلْ:...":"Remembrance when eating and drinking: In the name of God. If he forgets at the beginning, let him say:...","الذِّكْرُ عِنْدَ شُرْبِ اللَّبَنِ: اللَّهُمَّ بَارِكْ لَنَا فِيهِ، وَزِدْنَا مِنْهُ.":"Remembrance when drinking milk: Oh God, bless it for us and increase it.","الذِّكْرُ عِنْدَ الْفَرَاغِ مِنَ الطَّعَامِ وَالشَّرَابِ: الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ مِنْ...":"Remembrance when one has finished eating and drinking: Praise be to God who fed me this man and provided me with...","أَذْكَارُ الضَّيْفِ: أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ...":"Remembrances of the guest: The fasting people broke their fast with you, the righteous ate your food, and you prayed...","هَدْيُ النَّبِيِّ ﷺ فِي الشُّرْبِ: كَانَ ﷺ يَشْرَبُ فِي ثَلَاثَةِ أَنْفَاسٍ، إِذَا...":"The guidance of the Prophet, peace and blessings of God be upon him, regarding drinking: He, peace and blessings of God be upon him, used to drink in three deep breaths, then...","الذِّكْرُ عِنْدَ الْخَلَاءِ: (بِسْمِ اللَّهِ) اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبْثِ وَالْخَبَائِثِ.":"Dhikr when going to the toilet: (In the name of God) Oh God, I seek refuge in You from wickedness and evil things.","الذِّكْرُ بَعْدَ الْخُرُوجِ مِنَ الْخَلَاءِ: غُفْرَانَكَ.":"Remembrance after leaving the toilet: Your forgiveness.","الذِّكْرُ عِنْدَ الْإِحْرَامِ: سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَاللَّهُ أَكْبَرُ":"Remembrance when entering ihram: Glory be to God, praise be to God, and God is great.","دُعَاءُ التَّلْبِيَةِ فِي الْحَجِّ وَالْعُمْرَةِ: لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ...":"The supplication of the Talbiyah during Hajj and Umrah: At your command, O God, at your command, you have no partner...","الدُّعَاءُ عِنْدَ رُؤْيَةِ الْكَعْبَةِ: اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، فَحَيِّنَا رَبَّنَا...":"Supplication when seeing the Kaaba: Oh God, you are the peace and from you is peace, so long live our Lord...","الدُّعَاءُ عِنْدَ اسْتِلَامِ الْحَجَرِ الْأَسْوَدِ: بِاسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ — لَا إِلَهَ...":"Supplication when touching the Black Stone: In the name of God and God is great - there is no god...","الدُّعَاءُ بَيْنَ الرُّكْنِ الْيَمَانِيِّ وَالْحَجَرِ الْأَسْوَدِ: رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ...":"The supplication between the Yemeni Corner and the Black Stone: Our Lord, give us goodness in this world and in the Hereafter...","الدُّعَاءُ فِي الطَّوَافِ: اللَّهُمَّ رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي...":"Supplication during Tawaf: Oh God, our Lord, give us goodness in this world and in...","الدُّعَاءُ بَعْدَ رَكْعَتَيِ الطَّوَافِ: اللَّهُمَّ اعْصِمْنِي بِدِينِكَ، وَطَاعَةِ رَسُولِكَ ﷺ. اللَّهُمَّ...":"The supplication after the two rak’ahs of Tawaf: O God, protect me with Your religion and obedience to Your Messenger, peace and blessings of God be upon him. Oh God...","الدُّعَاءُ عِنْدَ صُعُودِ الصَّفَا وَالْمَرْوَةِ: يُكَبِّرُ ثَلَاثًا وَيَقُولُ: لَا إِلَهَ إِلَّا اللَّهُ...":"Supplication when ascending Safa and Marwa: He says “Allahu Akbar” three times and says: There is no god but Allah...","الدُّعَاءُ عَلَى الصَّفَا: اللَّهُمَّ إِنَّكَ قُلْتَ: {اُدْعُونِي أَسْتَجِبْ لَكُمْ} وَإِنَّكَ...":"Supplication upon Safa: O God, You have said: {Call upon Me, I will respond to you} and You...","الدُّعَاءُ فِي السَّعْيِ بَيْنَ الصَّفَا وَالْمَرْوَةِ: رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ.":"Supplication in the journey between Safa and Marwah: My Lord, forgive and have mercy. Indeed, You are the Most Mighty, the Most Generous.","الدُّعَاءُ بِعَرَفَاتٍ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ...":"Supplication at Arafat: There is no god but Allah alone, without any partner...","دُعَاءُ السَّلَفِ الصَّالِحِ فِي عَرَفَاتٍ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ...":"The supplication of the righteous predecessors in Arafat: There is no god but Allah alone, without any partner...","الدُّعَاءُ عِنْدَ رَمْيِ جَمْرَةِ الْعَقَبَةِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ (عِنْدَ...":"Supplication when stoning Jamarat al-Aqaba: Allah is the greatest, Allah is the greatest, Allah is the greatest (when...","الذِّكْرُ عِنْدَ ذَبْحِ الْأَضَاحِيِّ: بِسْمِ اللَّهِ، اللَّهُمَّ تَقَبَّلْ مِنْ مُحَمَّدٍ وَآلِ...":"Remembrance when slaughtering sacrifices: In the name of God, O God, accept from Muhammad and his family...","دُعَاءُ الرُّجُوعِ مِنَ الْحَجِّ أَوِ الْعُمْرَةِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ —...":"Supplication for returning from Hajj or Umrah: God is great, God is great, God is great -...","سُبْحَانَ اللَّهِ":"Praise God","اللَّهُ أَكْبَرُ":"God is great","أَسْتَغْفِرُ اللَّهَ":"I ask God for forgiveness","لَا إِلَهَ إِلَّا اللَّهُ":"There is no god but Allah","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ":"Glory be to God and praise be to Him","الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ":"Thanks be to God, Lord of all worlds","سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ":"Glory be to God and praise be to God","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ":"There is no power nor strength except in God","سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ":"Glory be to God Almighty and praise be to Him","اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ":"O God, bless and grant peace and blessings upon our master Muhammad","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ":"Glory be to God and praise be to Him, Glory be to God Almighty","الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ":"Praise be to God, a lot of good and blessed praise.","سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ...":"Glory be to God, praise be to God, there is no god but God, and God...","اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً...":"God is great, great, and praise be to God a lot, and glory be to God tomorrow...","لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ...":"There is no god but God alone, without any partner, to Him...","اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ...":"O God, bless Muhammad and the family of Muhammad as you have blessed...","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ":"I ask forgiveness from God and repent to Him","سُبْحَانَ اللَّهِ (×100) — الْحَمْدُ لِل...":"Glory be to God (×100) - Praise be to God...","دعاء يونس":"Yunus' prayer","الصيغة الأولى":"First formula","الصيغة الثالثة":"Third formula","─── أدعية من القرآن الكريم ───":"─── Supplications from the Holy Quran ───","─── أدعية من السنة النبوية ───":"─── Supplications from the Sunnah of the Prophet ───","الجامع":"The mosque","الحاكم":"Governor","Ibn Hibban (Mawarid al-Zam’an) · not among the Six Books؛ parts also in Muslim and al-Nasa’i":"Ibn Hibban (Mawarid al-Zam’an) · not among the Six Books; parts also in Muslim and al-Nasa'i","Ibn Hibban and al-Hakim and al-Tabarani · not among the Six Books؛ parts also in al-Bukhari and Muslim":"Ibn Hibban and al-Hakim and al-Tabarani · not among the Six Books; parts also in al-Bukhari and Muslim","al-Tabarani and al-Hakim · not among the Six Books؛ core supplication also in al-Tirmidhi and al-Nasa’i":"al-Tabarani and al-Hakim · not among the Six Books; core supplication also in al-Tirmidhi and al-Nasa’i","─── 🌅 أذكار الصباح ───":"─── 🌅 Morning supplications ───","O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything. I bear witness that there is no god but You. I seek refuge in You from the evil of myself, from the evil of Satan and his شرك, and from committing harm against myself or bringing it upon any Muslim":"O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything. I bear witness that there is no god but You. I seek refuge in You from the evil of myself, from the evil of Satan and his polytheism, and from committing harm against myself or bringing it upon any Muslim","─── 🌙 أذكار المساء ───":"─── 🌙 Evening Remembrance ───","─── 🕌 أذكار بعد الصلاة المفروضة ───":"─── 🕌 Remembrances after the obligatory prayer ───","─── 🌙 أذكار النوم والأحلام ───":"─── 🌙 Remembrance of sleep and dreams ───","─── ⏰ أذكار الاستيقاظ ───":"─── ⏰ Waking up supplications ───","─── 🕋 أذكار المسجد ───":"─── 🕋 Mosque remembrances ───","─── 📌 أذكار متفرقة ───":"─── 📌 Various remembrances ───","دُعَاءُ لُبْسِ الثَّوْبِ · Abu Dawud and al-Tirmidhi":"Supplication for putting on a garment · Abu Dawud and al-Tirmidhi","دُعَاءُ لُبْسِ الثَّوْبِ الْجَدِيدِ · Abu Dawud and al-Tirmidhi":"Supplication for wearing new clothes · Abu Dawud and al-Tirmidhi","دُعَاءُ الْكَرْبِ · al-Bukhari and Muslim and Abu Dawud":"Supplication of distress · al-Bukhari and Muslim and Abu Dawud","دُعَاءُ الْهَمِّ وَالْحَزَنِ · Ahmad and Ibn Hibban and al-Bukhari":"Supplication for worry and sadness Ahmad and Ibn Hibban and al-Bukhari","دُعَاءُ قَضَاءِ الدَّيْنِ · al-Tirmidhi":"Supplication for repayment of debt · al-Tirmidhi","دُعَاءُ الرِّيحِ · al-Tirmidhi and Ahmad":"The supplication of the wind · al-Tirmidhi and Ahmad","دُعَاءُ الرَّعْدِ · الموطأ":"Thunder supplication · Al-Muwatta","دُعَاءُ زِيَارَةِ الْقُبُورِ · Muslim":"Supplication for visiting graves · Muslim","دُعَاءُ نُزُولِ الْمَطَرِ · al-Bukhari":"Supplication for rain to fall · al-Bukhari","دُعَاءُ رُكُوبِ الدَّابَّةِ أَوِ السَّيَّارَةِ · Abu Dawud and al-Tirmidhi":"The supplication of riding an animal or a car · Abu Dawud and al-Tirmidhi","دُعَاءُ السَّفَرِ · Muslim":"Supplication for travel · Muslim","دُعَاءُ الْمُسَافِرِ لِلْمُقِيمِ · Ahmad and Ibn Majah":"The traveler’s supplication for the resident · Ahmad and Ibn Majah","دُعَاءُ الْمُقِيمِ لِلْمُسَافِرِ · al-Tirmidhi and Ahmad":"The resident’s supplication for the traveler · al-Tirmidhi and Ahmad","دُعَاءُ النُّزُولِ فِي مَكَانٍ · Muslim":"Supplication for landing in a place · Muslim","الدُّعَاءُ بَيْنَ السَّجْدَتَيْنِ · Abu Dawud and Ibn Majah":"Supplication between the two prostrations · Abu Dawud and Ibn Majah","دُعَاءُ مَنِ اسْتَصْعَبَ عَلَيْهِ أَمْرٌ · Ibn Hibban":"A supplication for one for whom something is difficult · Ibn Hibban","دُعَاءُ الْخَوْفِ مِنَ الشِّرْكِ · Ahmad":"Supplication for fear of polytheism · Ahmad","مَا يُقَالُ فِي الْمَجْلِسِ · Abu Dawud and al-Tirmidhi":"What is said in the assembly · Abu Dawud and al-Tirmidhi","كَفَّارَةُ الْمَجْلِسِ · Abu Dawud and al-Tirmidhi and al-Nasa’i":"Atonement of the Council · Abu Dawud and al-Tirmidhi and al-Nasa’i","دُعَاءُ مَنْ رَأَى مُبْتَلًى · al-Tirmidhi":"The supplication of one who sees one afflicted · al-Tirmidhi","دُعَاءُ الْغَضَبِ · al-Bukhari and Muslim":"Supplication of anger · al-Bukhari and Muslim","الدُّعَاءُ لِلْمُتَزَوِّجِ · Abu Dawud and al-Tirmidhi":"Prayers for the married · Abu Dawud and al-Tirmidhi","دُعَاءُ الْمُتَزَوِّجِ لِنَفْسِهِ · Abu Dawud and Ibn Majah":"A married man’s supplication for himself · Abu Dawud and Ibn Majah","الدُّعَاءُ قَبْلَ الْجِمَاعِ · al-Bukhari and Muslim":"Supplication before intercourse · al-Bukhari and Muslim","دُعَاءُ الْعُطَاسِ · al-Bukhari":"Supplication for sneezing · al-Bukhari","الدُّعَاءُ عِنْدَ إِفْطَارِ الصَّائِمِ · Abu Dawud":"Supplication upon breaking the fasting person · Abu Dawud","الدُّعَاءُ إِذَا أَفْطَرَ عِنْدَ أَهْلِ بَيْتٍ · Abu Dawud and Ibn Majah":"Supplication when breaking the fast with the family · Abu Dawud and Ibn Majah","دُعَاءُ رُؤْيَةِ الْهِلَالِ · al-Tirmidhi and Ahmad":"Supplication for sighting the crescent · al-Tirmidhi and Ahmad","دُعَاءُ مَنْ أُصِيبَ بِمُصِيبَةٍ · Muslim":"Supplication for someone who has been afflicted by a calamity · Muslim","الدُّعَاءُ لِلْمَرِيضِ فِي عِيَادَتِهِ · al-Bukhari and Abu Dawud and al-Tirmidhi":"Praying for the sick person in his clinic · al-Bukhari and Abu Dawud and al-Tirmidhi","دُعَاءُ الْمَرِيضِ الَّذِي يَئِسَ مِنْ حَيَاتِهِ · al-Bukhari and Muslim":"The supplication of the sick person who has despaired of his life · al-Bukhari and Muslim","مَا يُعَوَّذُ بِهِ الْأَوْلَادُ · al-Bukhari":"What children seek refuge with · al-Bukhari","دُعَاءُ لِقَاءِ الْعَدُوِّ وَذِي السُّلْطَانِ · al-Bukhari and Abu Dawud":"Supplication for meeting the enemy and the one with authority · al-Bukhari and Abu Dawud","دُعَاءُ صَلَاةِ الِاسْتِخَارَةِ · al-Bukhari":"Supplication for Istikhara prayer · al-Bukhari","دُعَاءُ سُجُودِ التِّلَاوَةِ · al-Tirmidhi and Ahmad":"Supplication for prostration of recitation · al-Tirmidhi and Ahmad","دُعَاءُ الِاسْتِفْتَاحِ · al-Bukhari and Muslim and Abu Dawud":"The opening supplication · al-Bukhari and Muslim and Abu Dawud","دُعَاءُ دُخُولِ السُّوقِ · al-Tirmidhi and Ibn Majah and al-Hakim":"Supplication for entering the market · al-Tirmidhi and Ibn Majah and al-Hakim","عِنْدَ فِعْلِ الذَّنْبِ أَوِ ارْتِكَابِ الْمَعْصِيَةِ · Abu Dawud and al-Tirmidhi":"When committing a sin or committing a sin · Abu Dawud and al-Tirmidhi","الدُّعَاءُ عِنْدَ سَمَاعِ أَصْوَاتِ الْحَيَوَانَاتِ · Agreed upon and Abu Dawud":"Supplication when hearing animal voices · Agreed upon and Abu Dawud","سَيِّدُ الِاسْتِغْفَارِ · al-Bukhari":"The Master of Asking Forgiveness · al-Bukhari","الدُّعَاءُ إِذَا أَحْسَسْتَ بِوَجَعٍ فِي جَسَدِكَ · Muslim":"Supplication if you feel pain in your body · Muslim","مَا يَقُولُ وَيَفْعَلُ مَنْ أَذْنَبَ ذَنْبًا · Abu Dawud and al-Tirmidhi":"What someone who has committed a sin says and does Abu Dawud and al-Tirmidhi","─── 📢 أذكار الأذان ───":"─── 📢 Remembrance of the Adhan ───","مَا يُقَالُ عِنْدَ سَمَاعِ الْأَذَانِ · al-Bukhari and Muslim":"What is said when hearing the call to prayer · al-Bukhari and Muslim","عِنْدَ سَمَاعِ الْمُؤَذِّنِ (الشَّهَادَتَيْنِ) · Muslim":"Upon hearing the muezzin (the Shahada) · Muslim","الصَّلَاةُ عَلَى النَّبِيِّ وَسُؤَالُ الْوَسِيلَةِ · Muslim":"Blessings be upon the Prophet and the question of the means · Muslim","الدُّعَاءُ بَعْدَ النِّدَاءِ · al-Bukhari":"The supplication after the call · al-Bukhari","مَا يُقَالُ بَعْدَ سَمَاعِ الْأَذَانِ · Muslim and al-Bukhari والبيهقي":"What is said after hearing the call to prayer · Muslim and al-Bukhari and Al-Bayhaqi","مَا يُقَالُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ · Abu Dawud and al-Tirmidhi and Ahmad":"What is said between the call to prayer and the iqama · Abu Dawud and al-Tirmidhi and Ahmad","نَصُّ صِيغَةِ الْأَذَانِ · al-Bukhari and Muslim and Abu Dawud":"The text of the adhan formula · al-Bukhari and Muslim and Abu Dawud","نَصُّ صِيغَةِ أَذَانِ الْفَجْرِ · Abu Dawud and al-Nasa’i":"The text of the formula for the dawn call to prayer · Abu Dawud and al-Nasa’i","نَصُّ صِيغَةِ الْإِقَامَةِ · al-Bukhari and Muslim and Abu Dawud":"Text of the Iqama formula · al-Bukhari and Muslim and Abu Dawud","─── 💧 أذكار الوضوء ───":"─── 💧 Ablution Remembrances ───","الذِّكْرُ قَبْلَ الْوُضُوءِ · Abu Dawud and Ibn Majah":"Dhikr before ablution · Abu Dawud and Ibn Majah","الذِّكْرُ بَعْدَ الْوُضُوءِ · Muslim and al-Tirmidhi and al-Nasa’i":"Dhikr after ablution · Muslim and al-Tirmidhi and al-Nasa’i","─── 🏠 أذكار دخول وخروج المنزل ───":"─── 🏠 Remembrances for entering and leaving the house ───","أَذْكَارُ الدُّخُولِ إِلَى الْمَنْزِلِ · Abu Dawud":"Remembrances of entering the house · Abu Dawud","أَذْكَارُ الْخُرُوجِ مِنَ الْمَنْزِلِ · Abu Dawud and al-Tirmidhi":"Remembrances for leaving the house · Abu Dawud and al-Tirmidhi","─── 🍽️ أذكار الطعام والشراب والضيف ───":"─── 🍽️ Remembrances for food, drink, and guests ───","الذِّكْرُ عِنْدَ الطَّعَامِ وَالشَّرَابِ · Abu Dawud and al-Tirmidhi":"Remembrance of food and drink · Abu Dawud and al-Tirmidhi","الذِّكْرُ عِنْدَ شُرْبِ اللَّبَنِ · al-Tirmidhi":"Remembrance when drinking milk · al-Tirmidhi","الذِّكْرُ عِنْدَ الْفَرَاغِ مِنَ الطَّعَامِ وَالشَّرَابِ · Abu Dawud and al-Tirmidhi and Ibn Majah and al-Bukhari":"Dhikr when one has finished eating and drinking · Abu Dawud and al-Tirmidhi and Ibn Majah and al-Bukhari","أَذْكَارُ الضَّيْفِ · Abu Dawud and Ibn Majah":"Remembrances of the guest · Abu Dawud and Ibn Majah","هَدْيُ النَّبِيِّ ﷺ فِي الشُّرْبِ · من هديه ﷺ":"The guidance of the Prophet, peace and blessings of God be upon him, regarding drinking. From his guidance, peace and blessings be upon him.","─── 🚿 أذكار دخول وخروج الخلاء ───":"─── 🚿 Remembrances for entering and leaving the toilet ───","الذِّكْرُ عِنْدَ الْخَلَاءِ · al-Bukhari and Muslim":"Remembrance in the privacy · al-Bukhari and Muslim","الذِّكْرُ بَعْدَ الْخُرُوجِ مِنَ الْخَلَاءِ · Abu Dawud and al-Tirmidhi and Ibn Majah":"Dhikr after leaving the toilet · Abu Dawud and al-Tirmidhi and Ibn Majah","─── 🧳 أذكار الحج والعمرة ───":"─── 🧳 Remembrances for Hajj and Umrah ───","الذِّكْرُ عِنْدَ الْإِحْرَامِ · من أذكار الحج":"The dhikr when entering ihram is one of the dhikr of Hajj","دُعَاءُ التَّلْبِيَةِ فِي الْحَجِّ وَالْعُمْرَةِ · al-Bukhari and Muslim":"The Talbiyah supplication during Hajj and Umrah · al-Bukhari and Muslim","الدُّعَاءُ عِنْدَ رُؤْيَةِ الْكَعْبَةِ · Ibn Abi Shaybah والبيهقي":"Supplication upon seeing the Kaaba · Ibn Abi Shaybah and Al-Bayhaqi","الدُّعَاءُ عِنْدَ اسْتِلَامِ الْحَجَرِ الْأَسْوَدِ · al-Tabarani والبيهقي":"Supplication upon receiving the Black Stone · al-Tabarani and Al-Bayhaqi","الدُّعَاءُ بَيْنَ الرُّكْنِ الْيَمَانِيِّ وَالْحَجَرِ الْأَسْوَدِ · Abu Dawud and Ahmad":"Supplication between the Yemeni Corner and the Black Stone · Abu Dawud and Ahmad","الدُّعَاءُ فِي الطَّوَافِ · al-Tabarani والبيهقي":"Supplication during Tawaf · al-Tabarani and Al-Bayhaqi","الدُّعَاءُ بَعْدَ رَكْعَتَيِ الطَّوَافِ · من أذكار الحج":"The supplication after the two rak’ahs of Tawaf is one of the supplications of Hajj","الدُّعَاءُ عِنْدَ صُعُودِ الصَّفَا وَالْمَرْوَةِ · Muslim and Ahmad":"Supplication upon ascending Safa and Marwah · Muslim and Ahmad","الدُّعَاءُ عَلَى الصَّفَا · البيهقي":"Supplication upon Al-Safa · Al-Bayhaqi","الدُّعَاءُ فِي السَّعْيِ بَيْنَ الصَّفَا وَالْمَرْوَةِ · al-Tabarani والبيهقي":"Supplication in the journey between Safa and Marwah · al-Tabarani and Al-Bayhaqi","الدُّعَاءُ بِعَرَفَاتٍ · al-Tirmidhi and al-Tabarani":"Supplication at Arafat · al-Tirmidhi and al-Tabarani","دُعَاءُ السَّلَفِ الصَّالِحِ فِي عَرَفَاتٍ · من دعاء السلف":"The supplication of the righteous predecessors in Arafat · From the supplications of the righteous predecessors","الدُّعَاءُ عِنْدَ رَمْيِ جَمْرَةِ الْعَقَبَةِ · al-Tabarani والبيهقي":"Supplication when stoning Jamrat al-Aqaba · al-Tabarani and Al-Bayhaqi","الذِّكْرُ عِنْدَ ذَبْحِ الْأَضَاحِيِّ · Muslim":"Remembrance when slaughtering sacrifices · Muslim","دُعَاءُ الرُّجُوعِ مِنَ الْحَجِّ أَوِ الْعُمْرَةِ · al-Bukhari and Muslim":"Supplication for returning from Hajj or Umrah · al-Bukhari and Muslim","─── 📿 تسابيح ───":"─── 📿 Praises ───","الفضل: يُكْتَبُ لَهُ أَلْفُ حَسَنَةٍ أَوْ يُحَطُّ عَنْهُ أَلْفُ خَطِيئَةٍ · Muslim":"Favor: A thousand good deeds are recorded for him or a thousand sins are erased from him · Muslim","الفضل: مَنْ قَالَ اللَّهُ أَكْبَرُ كُتِبَتْ لَهُ عِشْرُونَ حَسَنَةً وَحُطَّتْ عَنْهُ عِشْرُونَ سَيِّئَةً · al-Nasa’i in al-Sunan al-Kubra and Ahmad · not among the Six Books":"Credit: Whoever says, “Allahu is the greatest,” twenty good deeds are recorded for him and twenty bad deeds are erased from him · al-Nasa’i in al-Sunan al-Kubra and Ahmad · not among the Six Books","الفضل: لِفِعْلِ الرَّسُولِ ﷺ · al-Bukhari":"Credit: for the actions of the Messenger, may God bless him and grant him peace. · al-Bukhari","الفضل: أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ · al-Tirmidhi and Ibn Majah":"Credit: The best remembrance: There is no god but Allah · al-Tirmidhi and Ibn Majah","الفضل: مَنْ قَالَهَا مِائَةَ مَرَّةٍ فِي يَوْمٍ حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ · al-Bukhari and Muslim":"Credit: Whoever says it a hundred times in a day, his sins will be forgiven, even if they are like the foam of the sea · al-Bukhari and Muslim","الفضل: تَمْلَأُ مِيزَانَ الْعَبْدِ بِالْحَسَنَاتِ · Muslim":"Favor: It fills the servant’s scale with good deeds · Muslim","الفضل: تَمْلَآنِ مَا بَيْنَ السَّمَاوَاتِ وَالْأَرْضِ · Muslim":"Al-Fadl: You fill what is between the heavens and the earth · Muslim","الفضل: كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ · al-Bukhari and Muslim":"Credit: one of the treasures of Paradise · al-Bukhari and Muslim","الفضل: غُرِسَتْ لَهُ نَخْلَةٌ فِي الْجَنَّةِ · al-Tirmidhi":"Credit: A palm tree was planted for him in Paradise · al-Tirmidhi","الفضل: مَنْ صَلَّى عَلَى النَّبِيِّ ﷺ مَرَّةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا · Muslim":"Credit: Whoever sends blessings upon the Prophet, peace and blessings be upon him, once, may God bless him ten times. · Muslim","الفضل: ثَقِيلَتَانِ فِي الْمِيزَانِ حَبِيبَتَانِ إِلَى الرَّحْمَنِ · al-Bukhari and Muslim":"Credit: Two heavy things in the scale, dear to the Most Gracious · al-Bukhari and Muslim","الفضل: رَأَيْتُ اثْنَيْ عَشَرَ مَلَكًا يَبْتَدِرُونَهَا أَيُّهُمْ يَرْفَعُهَا · Muslim":"Al-Fadl: I saw twelve angels hastening to see which of them would raise it · Muslim","الفضل: أَحَبُّ الْكَلَامِ إِلَى اللَّهِ, وَمُكَفِّرَاتٌ لِلذُّنُوبِ, وَغَرْسُ الْجَنَّةِ, وَهِيَ الْبَاقِيَاتُ الصَّالِحَاتُ · Muslim and al-Tirmidhi":"Credit: The most beloved of speech to God, expiation of sins, and the planting of Paradise, which are the everlasting righteous deeds · Muslim and al-Tirmidhi","الفضل: عَجِبْتُ لَهَا, فُتِحَتْ لَهَا أَبْوَابُ السَّمَاءِ · Muslim":"Credit: I am amazed at her, the gates of heaven were opened for her · Muslim","الفضل: مَنْ قَالَهَا مِائَةَ مَرَّةٍ كَانَتْ لَهُ عَدْلَ عَشْرِ رِقَابٍ وَمِئَةَ حَسَنَةٍ وَحِرْزًا مِنَ الشَّيْطَانِ يَوْمَهُ · al-Bukhari and Muslim":"Credit: Whoever says it a hundred times will have the equivalent of ten freed slaves, a hundred good deeds, and a protection from Satan on his day · al-Bukhari and Muslim","الفضل: مِنَ الْبَاقِيَاتِ الصَّالِحَاتِ, وَ«لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ · al-Bukhari and Muslim":"Credit: from the everlasting righteous deeds, and “there is no power nor strength except with Allah” is one of the treasures of Paradise · al-Bukhari and Muslim","الفضل: خَيْرُ الدُّنْيَا وَالْآخِرَةِ · Muslim":"Credit: the best of this world and the hereafter · Muslim","الفضل: تُحَطُّ عَنْهُ عَشْرُ خَطَايَا وَيُرْفَعُ لَهُ عَشْرُ دَرَجَاتٍ وَيُصَلِّي اللَّهُ عَلَيْهِ عَشْرًا وَتُعْرَضُ عَلَى الرَّسُولِ ﷺ · al-Bukhari and Muslim (wording) and al-Nasa’i (virtue)":"Virtue: Ten sins are removed from him, he is raised ten degrees, God blesses him ten times, and they are presented to the Messenger, peace and blessings be upon him. · al-Bukhari and Muslim (wording) and al-Nasa’i (virtue)","الفضل: كَانَ النَّبِيُّ ﷺ يَسْتَغْفِرُ اللَّهَ وَيَتُوبُ إِلَيْهِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً فِي الْيَوْمِ (al-Bukhari) · al-Bukhari":"Credit: The Prophet, peace and blessings be upon him, used to ask God for forgiveness and repent to Him more than seventy times a day (al-Bukhari) · al-Bukhari","🛠️ أدوات وخدمات":"🛠️ Tools and services","🔒 سياسة الخصوصية · Privacy Policy":"🔒 Privacy Policy · Privacy Policy","راسلنا":"Message us","الاسم (اختياري)":"Name (optional)","بريدك الإلكتروني (اختياري)":"Your email (optional)","الموضوع":"the topic","💡 اقتراح":"💡 Suggestion","🔧 مشكلة تقنية":"🔧 Technical problem","➕ إضافة محتوى":"➕ Add content","📩 أخرى":"📩 Other","رسالتك":"Your message","إلغاء":"cancellation","✉️ إرسال":"✉️ Submit","تحميل التطبيق":"Download the application","تطبيق أندرويد (APK)":"Android Application (APK)","معاينة التطبيق":"Preview the application","تحميل مباشر":"Direct download","🕌 حان وقت الأذان":"🕌 It's time for the call to prayer","إيقاف":"Off","تبديل الوضع الليلي / Dark Mode":"Toggle Night Mode / Dark Mode","إعادة تحميل":"Reload","فتح الموقع الرئيسي / Open main site":"Open the main site","شاهد الفيديو التعريفي / Watch intro video":"Watch the introductory video","يوتيوب":"YouTube","الصلاة على النبي ﷺ · يوتيوب":"Prayers upon the Prophet, peace and blessings be upon him, YouTube","فيسبوك":"Facebook","الصلاة على النبي ﷺ · فيسبوك":"Prayers upon the Prophet, peace and blessings of God be upon him. Facebook","مشاركة المحطة الحالية / Share this station":"Share the current station","سجل الاستماع / Listening history":"Listening history","علم فلسطين":"Flag of Palestine","نسخ رابط المحطة":"Copy the station link","مشاركة المحطة الحالية":"Share the current station","تحميل المقطع الحالي للاستماع بدون إنترنت":"Download the current clip to listen offline","تحميل المقطع الحالي":"Load the current clip","حذف كل المفضلة":"Delete all favorites","رواية حفص عن عاصم | Hafs 'an 'Asim":"Narration of Hafs on the authority of Asim Hafs 'an' Asim","الصق كود الزر أو قائمة data-urls هنا...":"Paste the button code or list of data-urls here...","الرابط القديم (المعطل)":"Old (broken) link","الرابط الجديد (البديل)":"New link (alternative)","الكود المحدَّث سيظهر هنا...":"The updated code will appear here...","إغلاق / Close":"Close / Close","إغلاق البحث":"Close search","بحث صوتي، أو قل: شغّل / أوقف / التالي / السابق / ارفع الصوت / اخفض الصوت / اكتم الصوت / فك الكتم / شغّل قناة كذا":"Voice search, or say: Play / Pause / Next / Previous / Volume up / Volume down / Mute / Unmute / Play so-and-so channel","بحث أو أمر صوتي":"Search or voice command","مسح البحث":"Clear search","افتح المصحف من خلال الصورة":"Open the Qur’an through the image","Click ⏭️ / Shift+Click ⏮️ / Ctrl+Click 🔗 الرابط الحالي / Ctrl+Shift+Click 🔗 كل الروابط":"Click ⏭️ / Shift+Click ⏮️ / Ctrl+Click 🔗 Current link / Ctrl+Shift+Click 🔗 All links","تصفير جميع العدادات":"All counters reset","أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ. قال رسول الله ﷺ: «قُلْ هُوَ اللَّهُ أَحَدٌ وَالمُعَوِّذَتَيْنِ حين تُصبح وحين تمسي ثلاث مرات تكفيك من كل شيء» رواه أبو داود والترمذي (حديث صحيح)":"I seek refuge in God from Satan, the accursed. In the name of God, the Most Gracious, the Most Merciful. Say, “He is God, One, God, the Eternal, He begets not, nor is He begotten, and there is no equal to Him.” Sunday. The Messenger of God, peace and blessings of God be upon him, said: “Say, ‘He is God, One.’” Narrated by Abu Dawud and Al-Tirmidhi (authentic hadith)","أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِن شَرِّ مَا خَلَقَ، وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ. قال رسول الله ﷺ: كان النبي ﷺ إذا أمسى وإذا أصبح قرأ «المعوذتين» و«قل هو الله أحد» ثلاث مرات 📚 رواه أبو داود والترمذي (حديث صحيح)":"I seek refuge in God from the accursed Satan. In the name of God, the Most Gracious, the Most Merciful. Say, I seek refuge in the Lord of creation, from the evil of what He has created, from the evil of the darkness when it approaches, and from the evil of Blowing into the knots, and from the evil of an envier when he is envious. The Messenger of God, peace and blessings of God be upon him, said: In the evening and in the morning, the Prophet, peace and blessings of God be upon him, would recite “Al-Mu’awwidhatayn” and “Say, ‘He is God, One’” three times. Narrated by Abu Dawud and Al-Tirmidhi (authentic hadith)","أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَٰهِ النَّاسِ، مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ. قال رسول الله ﷺ: كان النبي ﷺ إذا أمسى وإذا أصبح نفث في يديه بـ «قل هو الله أحد» و«المعوذتين» ومسح بهما ما استطاع من جسده 📚 رواه البخاري ومسلم":"I seek refuge in God from the accursed Satan. In the name of God, the Most Gracious, the Most Merciful. Say, I seek refuge in the Lord of the people, the King of the people, the God of the people, from the evil of obsessiveness. The deceiver, the one who whispers in people's hearts, is from heaven and people. The Messenger of God, peace and blessings of God be upon him, said: Every evening and the morning, the Prophet, peace and blessings of God be upon him, would blow on his hands “Say, ‘He is God, One’” and “Al-Mu’awwidhatayn” and wipe with them as much of his body as he could. Narrated by Al-Bukhari and Muslim.","اللّهُـمَّ إِنِّـي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ. قال رسول الله ﷺ: «من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار» رواه أبو داود والترمذي":"Oh God, I bear witness in the morning to You and to bear witness to the bearers of Your throne, to Your angels, and to all of Your creation, that You are God, there is no god but You alone. Your partner, and Muhammad is Your servant and Messenger. The Messenger of God, peace and blessings be upon him, said: “Whoever says it four times in the morning or evening, God will free him from Hell.” Narrated by Abu Dawud and Al-Tirmidhi.","اللّهُـمَّ إِنِّـي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ. قال رسول الله ﷺ: «من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار» رواه أبو داود والترمذي":"Oh God, in the evening I bear witness to you, and I bear witness to the bearers of your throne, your angels, and all of your creation, that you are God, there is no god but You alone, without any partner. Yours, and Muhammad is Your servant and Messenger. The Messenger of God, peace and blessings be upon him, said: “Whoever says it four times in the morning or evening, God will free him from Hell.” Narrated by Abu Dawud and Al-Tirmidhi.","أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ. قال رسول الله ﷺ: «أصبحنا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد ﷺ وعلى ملة أبينا إبراهيم حنيفًا مسلمًا وما كان من المشركين» رواه أحمد وأبو داود (حديث صحيح)":"We have risen to the nature of Islam, to the word sincerity, to the religion of our Prophet Muhammad, peace and blessings of God be upon him, and to the religion of our father Abraham, an upright Muslim, and he was not From the polytheists. The Messenger of God, peace and blessings of God be upon him, said: “We have become upon the nature of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad, peace and blessings of God be upon him, and upon the religion of our father Abraham, an upright Muslim, and he was not of the polytheists.” Narrated by Ahmad and Abu Dawud (authentic hadith)","أَمْسَيْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ. قال رسول الله ﷺ: «أمسينا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد ﷺ وعلى ملة أبينا إبراهيم حنيفًا مسلمًا وما كان من المشركين» رواه أحمد وأبو داود (حديث صحيح)":"We passed the evening on the nature of Islam, on the word of sincerity, on the religion of our Prophet Muhammad, peace and blessings of God be upon him, and on the religion of our father Abraham, an upright Muslim, and he was not of The polytheists. The Messenger of God, peace and blessings of God be upon him, said: “We spent the evening following the nature of Islam, the word sincerity, the religion of our Prophet Muhammad, peace and blessings of God be upon him, and the religion of our father Abraham, an upright Muslim, and he was not of the polytheists.” Narrated by Ahmad and Abu Dawud (authentic hadith)","أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ. قال رسول الله ﷺ: «إذا أصبح أحدكم فليقل: أصبحنا وأصبح الملك لله رب العالمين…» رواه مسلم":"We have come and the kingdom belongs to God, Lord of the worlds. Oh God, I ask you for the goodness of this day: its conquest, its victory, its light, and its blessing. And guide it, and I seek refuge in You from the evil of what is in it and the evil of what comes after it. The Messenger of God, peace and blessings be upon him, said: “When one of you wakes up in the morning, let him say: We have risen and the kingdom belongs to God, Lord of the worlds...” Narrated by Muslim.","أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ فَتْحَهَا وَنَصْرَهَا وَنُورَهَا وَبَرَكَتَهَا وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا. قال رسول الله ﷺ: «إذا أمسى أحدكم فليقل: أمسينا وأمسى الملك لله رب العالمين…» رواه مسلم":"Our evening and evening belongs to God, Lord of the worlds. Oh God, I ask you for the goodness of this night, its conquest, its victory, its light and its blessing. And He guided it, and I seek refuge in You from the evil of what is in it and the evil of what comes after it. The Messenger of God, peace and blessings of God be upon him, said: “When evening comes, let one of you say: We have entered the evening, and the kingdom belongs to God, Lord of the worlds...” Narrated by Muslim.","اللّهُـمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ. قال رسول الله ﷺ: «من قالها حين يصبح فقد أدى شكر يومه» رواه أبو داود (حديث حسن)":"Oh God, whatever blessing has befallen me or any of Your creation is from You alone, without any partner. To You is praise and thanks to You. The Messenger of God, peace and blessings be upon him, said: “Whoever says it in the morning has fulfilled the gratitude of his day.” Narrated by Abu Dawud (Hasan Hadith)","اللّهُـمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ. قال رسول الله ﷺ: «من قالها حين يمسي فقد أدى شكر يومه» رواه أبو داود (حديث حسن)":"Oh God, whatever blessing has befallen me or any of Your creation is from You alone, without any partner. To You is praise and thanks to You. The Messenger of God, peace and blessings be upon him, said: “Whoever says it in the evening has fulfilled his day’s gratitude.” Narrated by Abu Dawud (Hasan Hadith)","اللّهُـمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ. قال رسول الله ﷺ: «اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور» رواه الترمذي (حديث حسن)":"Oh God, by you we have become in the morning, by you we have been in the evening, by you we live, by you we die, and to you is the resurrection. The Messenger of God, peace and blessings be upon him, said: “O God, by You we have become in the morning, and by You we have entered the evening, and by You we live, and by You we die, and to You is the resurrection.” Narrated by Al-Tirmidhi (good hadith)","اللّهُـمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ. قال رسول الله ﷺ: «اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير» رواه الترمذي (حديث حسن صحيح)":"Oh God, by you we have entered the evening and by you we have become in the morning, by you we live and by you we die, and to you is the return. The Messenger of God, peace and blessings of God be upon him, said: “O God, by You we have entered the evening, and by You we have become in the morning, and by You we live, and by You we die, and to You is the return.” Narrated by Al-Tirmidhi (a good and authentic hadith)","يَا حَيُّ يَا قيُّومُ بِرَحْمَتِكَ أسْتَغِيثُ أصْلِحْ لِي شَأنِي كُلَّهُ وَلاَ تَكِلْنِي إلَى نَفْسِي طَـرْفَةَ عَيْنٍ.":"O Ever-Living, O Ever-Living, by Your mercy I seek help. Reconcile all my affairs for me and do not leave me to myself for the blink of an eye.","رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا. قال رسول الله ﷺ: «من قال: رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا حين يصبح وحين يمسي، كان حقًا على الله أن يرضيه يوم القيامة» رواه أبو داود والنسائي (حديث صحيح)":"I am satisfied with God as my Lord, with Islam as my religion, and with Muhammad, peace and blessings be upon him, as my Prophet. The Messenger of God, peace and blessings of God be upon him, said: “Whoever says: I am satisfied with God as my Lord, with Islam as my religion, and with Muhammad, peace and blessings of God be upon him, as a Prophet when he is in the morning and when he is in the evening, it is God’s duty to please him on the Day of Resurrection.” Narrated by Abu Dawud and Al-Nasa’i (Sahih Hadith)","بِسْمِ اللَّهِ الَّذِي لا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ. قال رسول الله ﷺ: «من قال: بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم، ثلاث مرات حين يصبح وحين يمسي لم يضره شيء» رواه أبو داود والترمذي (حديث صحيح)":"In the name of God, with whose name nothing on earth or in heaven is harmed, and He is the All-Hearing, the All-Knowing. The Messenger of God, peace and blessings of God be upon him, said: “Whoever says: In the name of God, with whose name nothing on earth or in heaven harms, and He is the All-Hearing, the All-Knowing, three times in the morning and in the evening, nothing will harm him.” Narrated by Abu Dawud and Al-Tirmidhi (Sahih Hadith)","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ. قال رسول الله ﷺ: «لقد قلت بعدك أربع كلمات، لو وُزنت بما قلتِ لوزنتهن: سبحان الله وبحمده عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته» رواه مسلم":"Glory be to God, and praise be to Him according to the number of His creation, the satisfaction of Himself, the weight of His Throne, and the ink of His words. The Messenger of God, peace and blessings of God be upon him, said: “I said four words after you. If they were weighed against what you said, they would be equal: Glory be to God and praise be to Him according to the number of His creation, the satisfaction of Himself, the weight of His Throne, and the ink of His words.” Narrated by Muslim.","اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري، لا إلهَ إلاّ أَنْـتَ. قال رسول الله ﷺ: «اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت» رواه أبو داود وصححه الألباني":"Oh God, grant me health in my body, O God, grant me health in my hearing, O God, grant me health in my sight, there is no god but You. The Messenger of God, peace and blessings be upon him, said: “O God, grant me health in my body, O God, grant me health in my hearing, O God, grant me health in my sight, there is no god but You.” Narrated by Abu Dawud and authenticated by Al-Albani.","اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـفْرِ وَالْفَقْرِ، وَأَعـوذُ بِكَ مِنْ عَذَابِ القَـبْرِ، لا إلهَ إلاّ أَنْـتَ. قال رسول الله ﷺ: «اللهم إني أعوذ بك من الكفر والفقر، وأعوذ بك من عذاب القبر، لا إله إلا أنت» رواه أبو داود وصححه الألباني":"Oh God, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the torment of the grave. There is no god but You. The Messenger of God, peace and blessings be upon him, said: “O God, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the torment of the grave. There is no god but You.” Narrated by Abu Dawud and authenticated by Al-Albani.","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَغَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ. قال رسول الله ﷺ: «اللهم إني أعوذ بك من الهم والحزن، وأعوذ بك من العجز والكسل، وأعوذ بك من الجبن والبخل، وأعوذ بك من غلبة الدين وقهر الرجال» رواه البخاري":"Oh God, I seek refuge in You from anxiety, sadness, helplessness, laziness, cowardice, miserliness, the burden of debt, and the oppression of men. The Messenger of God, peace and blessings be upon him, said: “O God, I seek refuge in You from worry and sadness, I seek refuge in You from inability and laziness, I seek refuge in You from cowardice and stinginess, and I seek refuge in You from the dominance of debt and the oppression of men.” Narrated by Al-Bukhari.","اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ.":"Oh God, we seek refuge in You from associating with You anything we know, and we seek Your forgiveness for what we do not know.","أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِنْ شَرِّ ما خَلَق. قال رسول الله ﷺ: «من قال: أعوذ بكلمات الله التامات من شر ما خلق، لم يضره شيء حتى يرتحل من منزله ذلك» رواه مسلم":"I seek refuge in the perfect words of God from the evil of what He created. The Messenger of God, peace and blessings be upon him, said: “Whoever says: I seek refuge in the perfect words of God from the evil of what He has created, nothing will harm him until he travels from that home.” Narrated by Muslim.","حَسْبِـيَ اللّهُ لا إلهَ إلاّ هُوَ عَلَـيهِ تَوَكَّـلتُ وَهُوَ رَبُّ العَرْشِ العَظـيم. من قالها سبع مرات كفاه الله ما أهمه من أمر الدنيا والآخرة.":"God is sufficient for me, there is no god but Him, in Him I put my trust, and He is the Lord of the Great Throne. Whoever says it seven times, may God protect him from what matters to him about this world and the hereafter.","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ. قال رسول الله ﷺ: «من صلى عليَّ صلاةً واحدةً صلى الله عليه بها عشرًا» رواه مسلم":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him. The Messenger of God, peace and blessings of God be upon him, said: “Whoever prays one prayer upon me, God will pray upon him ten times.” Narrated by Muslim.","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ. قال رسول الله ﷺ: «والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة» رواه البخاري وقال رسول الله ﷺ: «إني لأستغفر الله وأتوب إليه في اليوم أكثر من مائة مرة» رواه مسلم وقال رسول الله ﷺ: «من لزم الاستغفار جعل الله له من كل همٍّ فرجًا، ومن كل ضيقٍ مخرجًا، ورزقه من حيث لا يحتسب» رواه أبو داود (حديث حسن)":"I ask forgiveness from God and repent to Him. The Messenger of God, peace and blessings be upon him, said: “By God, I seek forgiveness from God and repent to Him more than seventy times a day.” Narrated by Al-Bukhari. The Messenger of God, peace and blessings be upon him, said: “Indeed, I seek forgiveness from God and repent to Him more than a hundred times a day.” Narrated by Muslim. The Messenger of God, peace and blessings be upon him, said: “Whoever is obliged to seek forgiveness, God will grant him relief from every worry, and a way out of every distress, and provide for him from where he did not expect.” Narrated by Abu Dawud (Hadith). good)","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ. قال رسول الله ﷺ: «من قال سبحان الله وبحمده مائة مرة غفرت ذنوبه وإن كانت مثل زبد البحر» رواه البخاري ومسلم":"Glory be to God and praise be to Him. The Messenger of God, peace and blessings be upon him, said: “Whoever says, Glory be to God and praise be to Him a hundred times, his sins will be forgiven, even if they are like the foam of the sea.” Narrated by Al-Bukhari and Muslim.","سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ. قال رسول الله ﷺ: «من قال: سبحان الله العظيم وبحمده، غُرست له نخلة في الجنة» رواه الترمذي (حديث صحيح)":"Glory be to God Almighty and praise be to Him. The Messenger of God, peace and blessings be upon him, said: “Whoever says: Glory be to God the Great and praise be to Him, a palm tree will be planted for him in Paradise.” Narrated by Al-Tirmidhi (Sahih Hadith)","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ. قال رسول الله ﷺ: «كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم» رواه البخاري ومسلم":"Glory be to God and praise be to Him, Glory be to God Almighty. The Messenger of God, peace and blessings be upon him, said: “Two words are light on the tongue, heavy on the scale, and beloved to the Most Merciful: Glory be to God and praise be to Him, Glory be to God the Great.” Narrated by Al-Bukhari and Muslim.","سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ. قال رسول الله ﷺ: «من سبّح الله في دبر كل صلاة ثلاثًا وثلاثين، وحمد الله ثلاثًا وثلاثين، وكبّر الله ثلاثًا وثلاثين، فتلك تسعة وتسعون، وقال تمام المائة: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، غُفرت خطاياه وإن كانت مثل زبد البحر» رواه مسلم":"Glory be to God, praise be to God, and God is great. The Messenger of God, peace and blessings of God be upon him, said: “Whoever glorifies God at the end of every prayer thirty-three times, and praises God thirty-three times, and glorifies God thirty-three times, that is ninety-nine, and says completely one hundred: There is no god but God alone, with no partner, to Him belongs the dominion and to Him is praise, and He is capable of all things, his sins will be forgiven even if they are like the foam of the sea.” Narrated by Muslim.","سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. قال رسول الله ﷺ: «لأن أقول: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر، أحب إليَّ مما طلعت عليه الشمس» رواه مسلم":"Glory be to God, praise be to God, there is no god but God, God is great, and there is no power nor strength except in God. The Messenger of God, peace and blessings of God be upon him, said: “For me to say: Glory be to God, and praise be to God, and there is no god but God, and God is great, is more beloved to me than what the sun rises upon.” Narrated by Muslim.","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. قال رسول الله ﷺ: «يا عبد الله بن قيس، ألا أدلك على كنز من كنوز الجنة؟ لا حول ولا قوة إلا بالله» رواه البخاري ومسلم":"There is no power nor strength except in God. The Messenger of God, peace and blessings be upon him, said: “O Abdullah bin Qais, shall I not direct you to one of the treasures of Paradise? There is no power nor strength except with God.” Narrated by Al-Bukhari and Muslim","لَا إِلَهَ إِلَّا اللَّهُ. قال رسول الله ﷺ: «من مات وهو يعلم أنه لا إله إلا الله دخل الجنة» رواه مسلم وقال رسول الله ﷺ: «أفضل الذكر لا إله إلا الله» رواه الترمذي وابن ماجه (حديث حسن)":"There is no god but Allah. The Messenger of God, peace and blessings of God be upon him, said: “Whoever dies knowing that there is no god but God will enter Paradise.” Narrated by Muslim. The Messenger of God, peace and blessings be upon him, said: “The best remembrance is that there is no god but God.” Narrated by Al-Tirmidhi and Ibn Majah (Hasan Hadith)","أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لاَ إلَهَ إلاَّ هُوَ، الحَيُّ القَيُّومُ، وَأتُوبُ إلَيهِ":"I ask forgiveness from God Almighty, there is no god but Him, the Ever-Living, the Ever-Subsisting, and I repent to Him","يارب لك الحمد كما ينبغي لجلال وجهك وعظيم سلطانك":"O Lord, praise be to You as it befits the majesty of Your face and the greatness of Your authority","اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم. فضلها: من أفضل صيغ الصلاة على النبي ﷺ وهي الصلاة الإبراهيمية التي تقال في التشهد.":"O God, bless Muhammad and the family of Muhammad as you blessed Abraham and the family of Abraham. Its virtue: One of the best forms of praying for the Prophet, peace and blessings be upon him, is the Abrahamic prayer that is said in the Tashahhud.","اللهم صل وسلم على محمد وآل محمد. من أفضل صيغ الصلاة على النبي ﷺ.":"O Allah, bless and grant peace to Muhammad and his family. One of the best ways to pray for the Prophet, peace and blessings be upon him.","اللهم صل على محمد وعلى آل محمد وسلم. من أفضل صيغ الصلاة على النبي ﷺ.":"O God, bless Muhammad and the family of Muhammad and grant him peace. One of the best ways to pray for the Prophet, peace and blessings be upon him.","اللهم صل على محمد وعلى آله وصحبه أجمعين":"O God, bless Muhammad and his family and all his companions","صلّى الله عليه وآله وسلم. من أعظم صيغ الصلاة على النبي ﷺ وأيسرها على اللسان.":"May God bless him and his family. One of the greatest forms of prayer upon the Prophet, peace and blessings be upon him, and the easiest on the tongue.","عليه الصلاة والسلام. من أشهر صيغ الصلاة على النبي ﷺ المختصرة وسهلة التكرار.":"Peace and blessings be upon him. One of the most famous formulas for praying upon the Prophet, peace and blessings of God be upon him, is short and easy to repeat.","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ. قال رسول الله ﷺ: «من صلّى عليَّ صلاةً صلّى الله عليه بها عشرًا» رواه مسلم":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him. The Messenger of God, peace and blessings of God be upon him, said: “Whoever prays a blessing upon me, may God bless him ten times.” Narrated by Muslim.","تسابيح وأذكار يومية. قال رسول الله ﷺ: «مثل الذي يذكر ربه والذي لا يذكر ربه مثل الحي والميت» رواه البخاري":"Daily praises and remembrances. The Messenger of God, peace and blessings be upon him, said: “The example of the one who remembers his Lord and the one who does not remember his Lord is the example of the living and the dead.” Narrated by Al-Bukhari","دعاء ليلة القدر. قال رسول الله ﷺ: «من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» رواه البخاري ومسلم وقال رسول الله ﷺ: «قالت عائشة رضي الله عنها: يا رسول الله، أرأيت إن علمتُ أي ليلة ليلة القدر ما أقول فيها؟ قال: قولي: اللهم إنك عفوٌّ تحب العفو فاعفُ عني» رواه الترمذي وابن ماجه (حديث صحيح)":"Laylat al-Qadr prayer. The Messenger of God, peace and blessings of God be upon him, said: “Whoever prays Laylat al-Qadr out of faith and seeking reward, his previous sins will be forgiven.” Narrated by Al-Bukhari and Muslim. The Messenger of God, peace and blessings be upon him, said: “Aisha, may God be pleased with her, said: O Messenger of God, what if I knew which night was Laylat al-Qadr, what would I say about it? He said: Say: O God, You are pardoning and love to pardon, so pardon me. Narrated by Al-Tirmidhi and Ibn Majah (Sahih Hadith)","دعاء يوم عرفة. قال رسول الله ﷺ: «خير الدعاء دعاء يوم عرفة، وخير ما قلت أنا والنبيون من قبلي: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير» رواه الترمذي (حديث حسن) وقال رسول الله ﷺ: «ما من يوم أكثر من أن يعتق الله فيه عبدًا من النار من يوم عرفة» رواه مسلم":"Prayer on the day of Arafah. The Messenger of God, peace and blessings of God be upon him, said: “The best supplication is the supplication on the Day of Arafat, and the best of what I and the prophets before me have said is: There is no god but God alone, with no partner, to Him belongs dominion, and to Him is praise, and He is capable of all things.” Narrated by Al-Tirmidhi (a good hadith). The Messenger of God, peace and blessings be upon him, said: “There is no day on which God frees a servant from Hell more than the Day of Arafah.” Narrated by Muslim.","افتح المصحف":"Open the Qur’an","فتح في تبويب جديد | Open in new tab":"Open in new tab | Open in new tab","يفتح في تبويب جديد | Opens in new tab":"Opens in a new tab | Opens in new tab","اضغط على Ctrl + الزر لفتح شاشة واتساب مباشرة":"Press Ctrl + button to open the WhatsApp screen directly","واتساب":"WhatsApp","اضغط على Ctrl + الزر لفتح شاشة تليجرام مباشرة":"Press Ctrl + button to directly open the Telegram screen","تصفير جميع عدادات الأذكار":"All dhikr counters zero","تصغير":"Minimize","إغلاق المصحف":"Close the Qur’an","بحث صوتي":"Voice search","تصغير الخط":"Reduce font","تكبير الخط":"Enlarge font","الحجم الافتراضي":"Default size","الذكر السابق":"The previous mention","تشغيل الذكر المختار":"Run the chosen male","الذكر التالي":"The next male","هدف مخصص":"Custom target","تأكيد":"to be sure","اهتزاز عند الضغط":"Vibration when pressed","الانتقال التلقائي للذكر التالي":"Automatic transition to the next male","إحصائيات الاستماع / Listening Stats":"Listening Statistics","اتجاه القبلة / Qibla Direction":"Qibla Direction","مواقيت الصلاة / Prayer Times":"Prayer times","حاسبة الزكاة / Zakat Calculator":"Zakat Calculator","متابعة الختمة / Khatma Tracker":"Khatma Tracker","المسبحة / Tasbih":"Rosary / Tasbih","ملاحظاتي / My Notes":"My Notes","مشاركة عبر فيسبوك":"Share via Facebook","مشاركة عبر واتساب":"Share via WhatsApp","نسخ الصورة":"Copy the image","حفظ الصورة":"Save the image","نسخ الرابط":"Copy link","العودة للأعلى":"Back to top","اسمك":"your name","اكتب رسالتك هنا...":"Write your message here...","اختصارات لوحة المفاتيح":"Keyboard shortcuts","تغيير اللغة":"Change language","اللهم صلِّ على محمد ﷺ":"O Allah, bless Muhammad, peace and blessings be upon him","اللهم صلِّ على النبي":"O God, bless the Prophet","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him"}};

// ===== القراء والشيوخ (كانوا ملفين منفصلين — رجعوا هنا في ملف واحد) =====

var recitersStations = [
{"category": "reciters", "station": "إذاعة الشيخ عبدالباسط عبد الصمد", "ar": "إذاعة الشيخ عبدالباسط عبد الصمد", "en": "Sheikh Abdulbasit Abdulsamad Radio", "basit": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/abdulbasit_abdulsamad"},
{"category": "reciters", "station": "الشيخ عبدالباسط عبد الصمد 2", "ar": "الشيخ عبدالباسط عبد الصمد 2", "en": "Sheikh Abdulbasit Abdulsamad 2", "basit": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8004/;*.mp3"},
{"category": "reciters", "station": "الشيخ عبدالباسط عبد الصمد 3", "ar": "الشيخ عبدالباسط عبد الصمد 3", "en": "Sheikh Abdul Basit Abdul Samad 3", "basit": true, "reciterType": "radio", "url": "https://stream-173.zeno.fm/5rmezvh3r98uv"},
{"category": "mojawwad", "station": "إذاعة الشيخ عبدالباسط عبد الصمد (مجود)", "ar": "إذاعة الشيخ عبدالباسط عبد الصمد (مجود)", "en": "Sheikh Abdulbasit Abdulsamad Radio (Mujawwad)", "basit": true, "reciterType": "radio", "url": "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad"},
{"category": "reciters", "station": "سورة الفاتحة (مجود) - عبد الباسط", "ar": "سورة الفاتحة - عبد الباسط (مجود)", "en": "Surah Al-Fatiha (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/001.mp3"},
{"category": "reciters", "station": "سورة البقرة (مجود) - عبد الباسط", "ar": "سورة البقرة - عبد الباسط (مجود)", "en": "Surah Al-Baqara (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران (مجود) - عبد الباسط", "ar": "سورة آل عمران - عبد الباسط (مجود)", "en": "Surah Aal-Imran (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/003.mp3"},
{"category": "reciters", "station": "سورة النساء (مجود) - عبد الباسط", "ar": "سورة النساء - عبد الباسط (مجود)", "en": "Surah An-Nisa (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/004.mp3"},
{"category": "reciters", "station": "سورة المائدة (مجود) - عبد الباسط", "ar": "سورة المائدة - عبد الباسط (مجود)", "en": "Surah Al-Ma'ida (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام (مجود) - عبد الباسط", "ar": "سورة الأنعام - عبد الباسط (مجود)", "en": "Surah Al-An'am (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف (مجود) - عبد الباسط", "ar": "سورة الأعراف - عبد الباسط (مجود)", "en": "Surah Al-A'raf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال (مجود) - عبد الباسط", "ar": "سورة الأنفال - عبد الباسط (مجود)", "en": "Surah Al-Anfal (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/008.mp3"},
{"category": "reciters", "station": "سورة التوبة (مجود) - عبد الباسط", "ar": "سورة التوبة - عبد الباسط (مجود)", "en": "Surah At-Tawba (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/009.mp3"},
{"category": "reciters", "station": "سورة يونس (مجود) - عبد الباسط", "ar": "سورة يونس - عبد الباسط (مجود)", "en": "Surah Yunus (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/010.mp3"},
{"category": "reciters", "station": "سورة هود (مجود) - عبد الباسط", "ar": "سورة هود - عبد الباسط (مجود)", "en": "Surah Hud (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/011.mp3"},
{"category": "reciters", "station": "سورة يوسف (مجود) - عبد الباسط", "ar": "سورة يوسف - عبد الباسط (مجود)", "en": "Surah Yusuf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/012.mp3"},
{"category": "reciters", "station": "سورة الرعد (مجود) - عبد الباسط", "ar": "سورة الرعد - عبد الباسط (مجود)", "en": "Surah Ar-Ra'd (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم (مجود) - عبد الباسط", "ar": "سورة إبراهيم - عبد الباسط (مجود)", "en": "Surah Ibrahim (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/014.mp3"},
{"category": "reciters", "station": "سورة الحجر (مجود) - عبد الباسط", "ar": "سورة الحجر - عبد الباسط (مجود)", "en": "Surah Al-Hijr (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/015.mp3"},
{"category": "reciters", "station": "سورة النحل (مجود) - عبد الباسط", "ar": "سورة النحل - عبد الباسط (مجود)", "en": "Surah An-Nahl (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء (مجود) - عبد الباسط", "ar": "سورة الإسراء - عبد الباسط (مجود)", "en": "Surah Al-Isra (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/017.mp3"},
{"category": "reciters", "station": "سورة الكهف (مجود) - عبد الباسط", "ar": "سورة الكهف - عبد الباسط (مجود)", "en": "Surah Al-Kahf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/018.mp3"},
{"category": "reciters", "station": "سورة مريم (مجود) - عبد الباسط", "ar": "سورة مريم - عبد الباسط (مجود)", "en": "Surah Maryam (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/019.mp3"},
{"category": "reciters", "station": "سورة طه (مجود) - عبد الباسط", "ar": "سورة طه - عبد الباسط (مجود)", "en": "Surah Taha (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء (مجود) - عبد الباسط", "ar": "سورة الأنبياء - عبد الباسط (مجود)", "en": "Surah Al-Anbiya (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/021.mp3"},
{"category": "reciters", "station": "سورة الحج (مجود) - عبد الباسط", "ar": "سورة الحج - عبد الباسط (مجود)", "en": "Surah Al-Hajj (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون (مجود) - عبد الباسط", "ar": "سورة المؤمنون - عبد الباسط (مجود)", "en": "Surah Al-Mu'minun (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/023.mp3"},
{"category": "reciters", "station": "سورة النور (مجود) - عبد الباسط", "ar": "سورة النور - عبد الباسط (مجود)", "en": "Surah An-Nur (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان (مجود) - عبد الباسط", "ar": "سورة الفرقان - عبد الباسط (مجود)", "en": "Surah Al-Furqan (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء (مجود) - عبد الباسط", "ar": "سورة الشعراء - عبد الباسط (مجود)", "en": "Surah Ash-Shu'ara (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/026.mp3"},
{"category": "reciters", "station": "سورة النمل (مجود) - عبد الباسط", "ar": "سورة النمل - عبد الباسط (مجود)", "en": "Surah An-Naml (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/027.mp3"},
{"category": "reciters", "station": "سورة القصص (مجود) - عبد الباسط", "ar": "سورة القصص - عبد الباسط (مجود)", "en": "Surah Al-Qasas (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت (مجود) - عبد الباسط", "ar": "سورة العنكبوت - عبد الباسط (مجود)", "en": "Surah Al-'Ankabut (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/029.mp3"},
{"category": "reciters", "station": "سورة الروم (مجود) - عبد الباسط", "ar": "سورة الروم - عبد الباسط (مجود)", "en": "Surah Ar-Rum (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/030.mp3"},
{"category": "reciters", "station": "سورة لقمان (مجود) - عبد الباسط", "ar": "سورة لقمان - عبد الباسط (مجود)", "en": "Surah Luqman (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/031.mp3"},
{"category": "reciters", "station": "سورة السجدة (مجود) - عبد الباسط", "ar": "سورة السجدة - عبد الباسط (مجود)", "en": "Surah As-Sajda (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب (مجود) - عبد الباسط", "ar": "سورة الأحزاب - عبد الباسط (مجود)", "en": "Surah Al-Ahzab (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/033.mp3"},
{"category": "reciters", "station": "سورة سبأ (مجود) - عبد الباسط", "ar": "سورة سبأ - عبد الباسط (مجود)", "en": "Surah Saba (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/034.mp3"},
{"category": "reciters", "station": "سورة فاطر (مجود) - عبد الباسط", "ar": "سورة فاطر - عبد الباسط (مجود)", "en": "Surah Fatir (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/035.mp3"},
{"category": "reciters", "station": "سورة يس (مجود) - عبد الباسط", "ar": "سورة يس - عبد الباسط (مجود)", "en": "Surah Ya-Sin (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/036.mp3"},
{"category": "reciters", "station": "سورة الصافات (مجود) - عبد الباسط", "ar": "سورة الصافات - عبد الباسط (مجود)", "en": "Surah As-Saffat (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/037.mp3"},
{"category": "reciters", "station": "سورة ص (مجود) - عبد الباسط", "ar": "سورة ص - عبد الباسط (مجود)", "en": "Surah Sad (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/038.mp3"},
{"category": "reciters", "station": "سورة الزمر (مجود) - عبد الباسط", "ar": "سورة الزمر - عبد الباسط (مجود)", "en": "Surah Az-Zumar (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/039.mp3"},
{"category": "reciters", "station": "سورة غافر (مجود) - عبد الباسط", "ar": "سورة غافر - عبد الباسط (مجود)", "en": "Surah Ghafir (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/040.mp3"},
{"category": "reciters", "station": "سورة فصلت (مجود) - عبد الباسط", "ar": "سورة فصلت - عبد الباسط (مجود)", "en": "Surah Fussilat (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/041.mp3"},
{"category": "reciters", "station": "سورة الشورى (مجود) - عبد الباسط", "ar": "سورة الشورى - عبد الباسط (مجود)", "en": "Surah Ash-Shura (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف (مجود) - عبد الباسط", "ar": "سورة الزخرف - عبد الباسط (مجود)", "en": "Surah Az-Zukhruf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/043.mp3"},
{"category": "reciters", "station": "سورة الدخان (مجود) - عبد الباسط", "ar": "سورة الدخان - عبد الباسط (مجود)", "en": "Surah Ad-Dukhan (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية (مجود) - عبد الباسط", "ar": "سورة الجاثية - عبد الباسط (مجود)", "en": "Surah Al-Jathiya (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف (مجود) - عبد الباسط", "ar": "سورة الأحقاف - عبد الباسط (مجود)", "en": "Surah Al-Ahqaf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/046.mp3"},
{"category": "reciters", "station": "سورة محمد (مجود) - عبد الباسط", "ar": "سورة محمد - عبد الباسط (مجود)", "en": "Surah Muhammad (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/047.mp3"},
{"category": "reciters", "station": "سورة الفتح (مجود) - عبد الباسط", "ar": "سورة الفتح - عبد الباسط (مجود)", "en": "Surah Al-Fath (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات (مجود) - عبد الباسط", "ar": "سورة الحجرات - عبد الباسط (مجود)", "en": "Surah Al-Hujurat (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/049.mp3"},
{"category": "reciters", "station": "سورة ق (مجود) - عبد الباسط", "ar": "سورة ق - عبد الباسط (مجود)", "en": "Surah Qaf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات (مجود) - عبد الباسط", "ar": "سورة الذاريات - عبد الباسط (مجود)", "en": "Surah Adh-Dhariyat (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/051.mp3"},
{"category": "reciters", "station": "سورة الطور (مجود) - عبد الباسط", "ar": "سورة الطور - عبد الباسط (مجود)", "en": "Surah At-Tur (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/052.mp3"},
{"category": "reciters", "station": "سورة النجم (مجود) - عبد الباسط", "ar": "سورة النجم - عبد الباسط (مجود)", "en": "Surah An-Najm (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/053.mp3"},
{"category": "reciters", "station": "سورة القمر (مجود) - عبد الباسط", "ar": "سورة القمر - عبد الباسط (مجود)", "en": "Surah Al-Qamar (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن (مجود) - عبد الباسط", "ar": "سورة الرحمن - عبد الباسط (مجود)", "en": "Surah Ar-Rahman (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة (مجود) - عبد الباسط", "ar": "سورة الواقعة - عبد الباسط (مجود)", "en": "Surah Al-Waqi'a (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/056.mp3"},
{"category": "reciters", "station": "سورة الحديد (مجود) - عبد الباسط", "ar": "سورة الحديد - عبد الباسط (مجود)", "en": "Surah Al-Hadid (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة (مجود) - عبد الباسط", "ar": "سورة المجادلة - عبد الباسط (مجود)", "en": "Surah Al-Mujadila (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/058.mp3"},
{"category": "reciters", "station": "سورة الحشر (مجود) - عبد الباسط", "ar": "سورة الحشر - عبد الباسط (مجود)", "en": "Surah Al-Hashr (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة (مجود) - عبد الباسط", "ar": "سورة الممتحنة - عبد الباسط (مجود)", "en": "Surah Al-Mumtahana (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/060.mp3"},
{"category": "reciters", "station": "سورة الصف (مجود) - عبد الباسط", "ar": "سورة الصف - عبد الباسط (مجود)", "en": "Surah As-Saf (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة (مجود) - عبد الباسط", "ar": "سورة الجمعة - عبد الباسط (مجود)", "en": "Surah Al-Jumu'a (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون (مجود) - عبد الباسط", "ar": "سورة المنافقون - عبد الباسط (مجود)", "en": "Surah Al-Munafiqun (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/063.mp3"},
{"category": "reciters", "station": "سورة التغابن (مجود) - عبد الباسط", "ar": "سورة التغابن - عبد الباسط (مجود)", "en": "Surah At-Taghabun (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق (مجود) - عبد الباسط", "ar": "سورة الطلاق - عبد الباسط (مجود)", "en": "Surah At-Talaq (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/065.mp3"},
{"category": "reciters", "station": "سورة التحريم (مجود) - عبد الباسط", "ar": "سورة التحريم - عبد الباسط (مجود)", "en": "Surah At-Tahrim (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/066.mp3"},
{"category": "reciters", "station": "سورة الملك (مجود) - عبد الباسط", "ar": "سورة الملك - عبد الباسط (مجود)", "en": "Surah Al-Mulk (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/067.mp3"},
{"category": "reciters", "station": "سورة القلم (مجود) - عبد الباسط", "ar": "سورة القلم - عبد الباسط (مجود)", "en": "Surah Al-Qalam (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة (مجود) - عبد الباسط", "ar": "سورة الحاقة - عبد الباسط (مجود)", "en": "Surah Al-Haqqah (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/069.mp3"},
{"category": "reciters", "station": "سورة المعارج (مجود) - عبد الباسط", "ar": "سورة المعارج - عبد الباسط (مجود)", "en": "Surah Al-Ma'arij (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/070.mp3"},
{"category": "reciters", "station": "سورة نوح (مجود) - عبد الباسط", "ar": "سورة نوح - عبد الباسط (مجود)", "en": "Surah Nuh (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/071.mp3"},
{"category": "reciters", "station": "سورة الجن (مجود) - عبد الباسط", "ar": "سورة الجن - عبد الباسط (مجود)", "en": "Surah Al-Jinn (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/072.mp3"},
{"category": "reciters", "station": "سورة المزمل (مجود) - عبد الباسط", "ar": "سورة المزمل - عبد الباسط (مجود)", "en": "Surah Al-Muzzammil (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/073.mp3"},
{"category": "reciters", "station": "سورة المدثر (مجود) - عبد الباسط", "ar": "سورة المدثر - عبد الباسط (مجود)", "en": "Surah Al-Muddathir (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/074.mp3"},
{"category": "reciters", "station": "سورة القيامة (مجود) - عبد الباسط", "ar": "سورة القيامة - عبد الباسط (مجود)", "en": "Surah Al-Qiyama (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان (مجود) - عبد الباسط", "ar": "سورة الإنسان - عبد الباسط (مجود)", "en": "Surah Al-Insan (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات (مجود) - عبد الباسط", "ar": "سورة المرسلات - عبد الباسط (مجود)", "en": "Surah Al-Mursalat (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/077.mp3"},
{"category": "reciters", "station": "سورة النبأ (مجود) - عبد الباسط", "ar": "سورة النبأ - عبد الباسط (مجود)", "en": "Surah An-Naba (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/078.mp3"},
{"category": "reciters", "station": "سورة النازعات (مجود) - عبد الباسط", "ar": "سورة النازعات - عبد الباسط (مجود)", "en": "Surah An-Nazi'at (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/079.mp3"},
{"category": "reciters", "station": "سورة عبس (مجود) - عبد الباسط", "ar": "سورة عبس - عبد الباسط (مجود)", "en": "Surah Abasa (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/080.mp3"},
{"category": "reciters", "station": "سورة التكوير (مجود) - عبد الباسط", "ar": "سورة التكوير - عبد الباسط (مجود)", "en": "Surah At-Takwir (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار (مجود) - عبد الباسط", "ar": "سورة الانفطار - عبد الباسط (مجود)", "en": "Surah Al-Infitar (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/082.mp3"},
{"category": "reciters", "station": "سورة المطففين (مجود) - عبد الباسط", "ar": "سورة المطففين - عبد الباسط (مجود)", "en": "Surah Al-Mutaffifin (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق (مجود) - عبد الباسط", "ar": "سورة الانشقاق - عبد الباسط (مجود)", "en": "Surah Al-Inshiqaq (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/084.mp3"},
{"category": "reciters", "station": "سورة البروج (مجود) - عبد الباسط", "ar": "سورة البروج - عبد الباسط (مجود)", "en": "Surah Al-Buruj (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/085.mp3"},
{"category": "reciters", "station": "سورة الطارق (مجود) - عبد الباسط", "ar": "سورة الطارق - عبد الباسط (مجود)", "en": "Surah At-Tariq (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى (مجود) - عبد الباسط", "ar": "سورة الأعلى - عبد الباسط (مجود)", "en": "Surah Al-A'la (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية (مجود) - عبد الباسط", "ar": "سورة الغاشية - عبد الباسط (مجود)", "en": "Surah Al-Ghashiya (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/088.mp3"},
{"category": "reciters", "station": "سورة الفجر (مجود) - عبد الباسط", "ar": "سورة الفجر - عبد الباسط (مجود)", "en": "Surah Al-Fajr (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/089.mp3"},
{"category": "reciters", "station": "سورة البلد (مجود) - عبد الباسط", "ar": "سورة البلد - عبد الباسط (مجود)", "en": "Surah Al-Balad (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/090.mp3"},
{"category": "reciters", "station": "سورة الشمس (مجود) - عبد الباسط", "ar": "سورة الشمس - عبد الباسط (مجود)", "en": "Surah Ash-Shams (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/091.mp3"},
{"category": "reciters", "station": "سورة الليل (مجود) - عبد الباسط", "ar": "سورة الليل - عبد الباسط (مجود)", "en": "Surah Al-Layl (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/092.mp3"},
{"category": "reciters", "station": "سورة الضحى (مجود) - عبد الباسط", "ar": "سورة الضحى - عبد الباسط (مجود)", "en": "Surah Ad-Duha (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/093.mp3"},
{"category": "reciters", "station": "سورة الشرح (مجود) - عبد الباسط", "ar": "سورة الشرح - عبد الباسط (مجود)", "en": "Surah Ash-Sharh (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/094.mp3"},
{"category": "reciters", "station": "سورة التين (مجود) - عبد الباسط", "ar": "سورة التين - عبد الباسط (مجود)", "en": "Surah At-Tin (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/095.mp3"},
{"category": "reciters", "station": "سورة العلق (مجود) - عبد الباسط", "ar": "سورة العلق - عبد الباسط (مجود)", "en": "Surah Al-Alaq (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/096.mp3"},
{"category": "reciters", "station": "سورة القدر (مجود) - عبد الباسط", "ar": "سورة القدر - عبد الباسط (مجود)", "en": "Surah Al-Qadr (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/097.mp3"},
{"category": "reciters", "station": "سورة البينة (مجود) - عبد الباسط", "ar": "سورة البينة - عبد الباسط (مجود)", "en": "Surah Al-Bayyina (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة (مجود) - عبد الباسط", "ar": "سورة الزلزلة - عبد الباسط (مجود)", "en": "Surah Az-Zalzala (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/099.mp3"},
{"category": "reciters", "station": "سورة العاديات (مجود) - عبد الباسط", "ar": "سورة العاديات - عبد الباسط (مجود)", "en": "Surah Al-Adiyat (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/100.mp3"},
{"category": "reciters", "station": "سورة القارعة (مجود) - عبد الباسط", "ar": "سورة القارعة - عبد الباسط (مجود)", "en": "Surah Al-Qari'a (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر (مجود) - عبد الباسط", "ar": "سورة التكاثر - عبد الباسط (مجود)", "en": "Surah At-Takathur (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/102.mp3"},
{"category": "reciters", "station": "سورة العصر (مجود) - عبد الباسط", "ar": "سورة العصر - عبد الباسط (مجود)", "en": "Surah Al-Asr (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة (مجود) - عبد الباسط", "ar": "سورة الهمزة - عبد الباسط (مجود)", "en": "Surah Al-Humaza (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/104.mp3"},
{"category": "reciters", "station": "سورة الفيل (مجود) - عبد الباسط", "ar": "سورة الفيل - عبد الباسط (مجود)", "en": "Surah Al-Fil (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/105.mp3"},
{"category": "reciters", "station": "سورة قريش (مجود) - عبد الباسط", "ar": "سورة قريش - عبد الباسط (مجود)", "en": "Surah Quraysh (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/106.mp3"},
{"category": "reciters", "station": "سورة الماعون (مجود) - عبد الباسط", "ar": "سورة الماعون - عبد الباسط (مجود)", "en": "Surah Al-Ma'un (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر (مجود) - عبد الباسط", "ar": "سورة الكوثر - عبد الباسط (مجود)", "en": "Surah Al-Kawthar (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون (مجود) - عبد الباسط", "ar": "سورة الكافرون - عبد الباسط (مجود)", "en": "Surah Al-Kafirun (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/109.mp3"},
{"category": "reciters", "station": "سورة النصر (مجود) - عبد الباسط", "ar": "سورة النصر - عبد الباسط (مجود)", "en": "Surah An-Nasr (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/110.mp3"},
{"category": "reciters", "station": "سورة المسد (مجود) - عبد الباسط", "ar": "سورة المسد - عبد الباسط (مجود)", "en": "Surah Al-Masad (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص (مجود) - عبد الباسط", "ar": "سورة الإخلاص - عبد الباسط (مجود)", "en": "Surah Al-Ikhlas (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/112.mp3"},
{"category": "reciters", "station": "سورة الفلق (مجود) - عبد الباسط", "ar": "سورة الفلق - عبد الباسط (مجود)", "en": "Surah Al-Falaq (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/113.mp3"},
{"category": "reciters", "station": "سورة الناس (مجود) - عبد الباسط", "ar": "سورة الناس - عبد الباسط (مجود)", "en": "Surah An-Nas (Mujawwad) - Abdul Basit", "basit": true, "basitType": "mojawwad", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/114.mp3"},
{"category": "reciters", "station": "سورة الفاتحة (مرتل) - عبد الباسط", "ar": "سورة الفاتحة - عبد الباسط (مرتل)", "en": "Surah Al-Fatiha (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/001.mp3"},
{"category": "reciters", "station": "سورة البقرة (مرتل) - عبد الباسط", "ar": "سورة البقرة - عبد الباسط (مرتل)", "en": "Surah Al-Baqara (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران (مرتل) - عبد الباسط", "ar": "سورة آل عمران - عبد الباسط (مرتل)", "en": "Surah Aal-Imran (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/003.mp3"},
{"category": "reciters", "station": "سورة النساء (مرتل) - عبد الباسط", "ar": "سورة النساء - عبد الباسط (مرتل)", "en": "Surah An-Nisa (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/004.mp3"},
{"category": "reciters", "station": "سورة المائدة (مرتل) - عبد الباسط", "ar": "سورة المائدة - عبد الباسط (مرتل)", "en": "Surah Al-Ma'ida (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام (مرتل) - عبد الباسط", "ar": "سورة الأنعام - عبد الباسط (مرتل)", "en": "Surah Al-An'am (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف (مرتل) - عبد الباسط", "ar": "سورة الأعراف - عبد الباسط (مرتل)", "en": "Surah Al-A'raf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال (مرتل) - عبد الباسط", "ar": "سورة الأنفال - عبد الباسط (مرتل)", "en": "Surah Al-Anfal (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/008.mp3"},
{"category": "reciters", "station": "سورة التوبة (مرتل) - عبد الباسط", "ar": "سورة التوبة - عبد الباسط (مرتل)", "en": "Surah At-Tawba (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/009.mp3"},
{"category": "reciters", "station": "سورة يونس (مرتل) - عبد الباسط", "ar": "سورة يونس - عبد الباسط (مرتل)", "en": "Surah Yunus (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/010.mp3"},
{"category": "reciters", "station": "سورة هود (مرتل) - عبد الباسط", "ar": "سورة هود - عبد الباسط (مرتل)", "en": "Surah Hud (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/011.mp3"},
{"category": "reciters", "station": "سورة يوسف (مرتل) - عبد الباسط", "ar": "سورة يوسف - عبد الباسط (مرتل)", "en": "Surah Yusuf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/012.mp3"},
{"category": "reciters", "station": "سورة الرعد (مرتل) - عبد الباسط", "ar": "سورة الرعد - عبد الباسط (مرتل)", "en": "Surah Ar-Ra'd (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم (مرتل) - عبد الباسط", "ar": "سورة إبراهيم - عبد الباسط (مرتل)", "en": "Surah Ibrahim (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/014.mp3"},
{"category": "reciters", "station": "سورة الحجر (مرتل) - عبد الباسط", "ar": "سورة الحجر - عبد الباسط (مرتل)", "en": "Surah Al-Hijr (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/015.mp3"},
{"category": "reciters", "station": "سورة النحل (مرتل) - عبد الباسط", "ar": "سورة النحل - عبد الباسط (مرتل)", "en": "Surah An-Nahl (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء (مرتل) - عبد الباسط", "ar": "سورة الإسراء - عبد الباسط (مرتل)", "en": "Surah Al-Isra (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/017.mp3"},
{"category": "reciters", "station": "سورة الكهف (مرتل) - عبد الباسط", "ar": "سورة الكهف - عبد الباسط (مرتل)", "en": "Surah Al-Kahf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/018.mp3"},
{"category": "reciters", "station": "سورة مريم (مرتل) - عبد الباسط", "ar": "سورة مريم - عبد الباسط (مرتل)", "en": "Surah Maryam (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/019.mp3"},
{"category": "reciters", "station": "سورة طه (مرتل) - عبد الباسط", "ar": "سورة طه - عبد الباسط (مرتل)", "en": "Surah Taha (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء (مرتل) - عبد الباسط", "ar": "سورة الأنبياء - عبد الباسط (مرتل)", "en": "Surah Al-Anbiya (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/021.mp3"},
{"category": "reciters", "station": "سورة الحج (مرتل) - عبد الباسط", "ar": "سورة الحج - عبد الباسط (مرتل)", "en": "Surah Al-Hajj (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون (مرتل) - عبد الباسط", "ar": "سورة المؤمنون - عبد الباسط (مرتل)", "en": "Surah Al-Mu'minun (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/023.mp3"},
{"category": "reciters", "station": "سورة النور (مرتل) - عبد الباسط", "ar": "سورة النور - عبد الباسط (مرتل)", "en": "Surah An-Nur (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان (مرتل) - عبد الباسط", "ar": "سورة الفرقان - عبد الباسط (مرتل)", "en": "Surah Al-Furqan (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء (مرتل) - عبد الباسط", "ar": "سورة الشعراء - عبد الباسط (مرتل)", "en": "Surah Ash-Shu'ara (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/026.mp3"},
{"category": "reciters", "station": "سورة النمل (مرتل) - عبد الباسط", "ar": "سورة النمل - عبد الباسط (مرتل)", "en": "Surah An-Naml (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/027.mp3"},
{"category": "reciters", "station": "سورة القصص (مرتل) - عبد الباسط", "ar": "سورة القصص - عبد الباسط (مرتل)", "en": "Surah Al-Qasas (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت (مرتل) - عبد الباسط", "ar": "سورة العنكبوت - عبد الباسط (مرتل)", "en": "Surah Al-'Ankabut (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/029.mp3"},
{"category": "reciters", "station": "سورة الروم (مرتل) - عبد الباسط", "ar": "سورة الروم - عبد الباسط (مرتل)", "en": "Surah Ar-Rum (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/030.mp3"},
{"category": "reciters", "station": "سورة لقمان (مرتل) - عبد الباسط", "ar": "سورة لقمان - عبد الباسط (مرتل)", "en": "Surah Luqman (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/031.mp3"},
{"category": "reciters", "station": "سورة السجدة (مرتل) - عبد الباسط", "ar": "سورة السجدة - عبد الباسط (مرتل)", "en": "Surah As-Sajda (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب (مرتل) - عبد الباسط", "ar": "سورة الأحزاب - عبد الباسط (مرتل)", "en": "Surah Al-Ahzab (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/033.mp3"},
{"category": "reciters", "station": "سورة سبأ (مرتل) - عبد الباسط", "ar": "سورة سبأ - عبد الباسط (مرتل)", "en": "Surah Saba (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/034.mp3"},
{"category": "reciters", "station": "سورة فاطر (مرتل) - عبد الباسط", "ar": "سورة فاطر - عبد الباسط (مرتل)", "en": "Surah Fatir (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/035.mp3"},
{"category": "reciters", "station": "سورة يس (مرتل) - عبد الباسط", "ar": "سورة يس - عبد الباسط (مرتل)", "en": "Surah Ya-Sin (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/036.mp3"},
{"category": "reciters", "station": "سورة الصافات (مرتل) - عبد الباسط", "ar": "سورة الصافات - عبد الباسط (مرتل)", "en": "Surah As-Saffat (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/037.mp3"},
{"category": "reciters", "station": "سورة ص (مرتل) - عبد الباسط", "ar": "سورة ص - عبد الباسط (مرتل)", "en": "Surah Sad (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/038.mp3"},
{"category": "reciters", "station": "سورة الزمر (مرتل) - عبد الباسط", "ar": "سورة الزمر - عبد الباسط (مرتل)", "en": "Surah Az-Zumar (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/039.mp3"},
{"category": "reciters", "station": "سورة غافر (مرتل) - عبد الباسط", "ar": "سورة غافر - عبد الباسط (مرتل)", "en": "Surah Ghafir (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/040.mp3"},
{"category": "reciters", "station": "سورة فصلت (مرتل) - عبد الباسط", "ar": "سورة فصلت - عبد الباسط (مرتل)", "en": "Surah Fussilat (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/041.mp3"},
{"category": "reciters", "station": "سورة الشورى (مرتل) - عبد الباسط", "ar": "سورة الشورى - عبد الباسط (مرتل)", "en": "Surah Ash-Shura (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف (مرتل) - عبد الباسط", "ar": "سورة الزخرف - عبد الباسط (مرتل)", "en": "Surah Az-Zukhruf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/043.mp3"},
{"category": "reciters", "station": "سورة الدخان (مرتل) - عبد الباسط", "ar": "سورة الدخان - عبد الباسط (مرتل)", "en": "Surah Ad-Dukhan (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية (مرتل) - عبد الباسط", "ar": "سورة الجاثية - عبد الباسط (مرتل)", "en": "Surah Al-Jathiya (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف (مرتل) - عبد الباسط", "ar": "سورة الأحقاف - عبد الباسط (مرتل)", "en": "Surah Al-Ahqaf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/046.mp3"},
{"category": "reciters", "station": "سورة محمد (مرتل) - عبد الباسط", "ar": "سورة محمد - عبد الباسط (مرتل)", "en": "Surah Muhammad (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/047.mp3"},
{"category": "reciters", "station": "سورة الفتح (مرتل) - عبد الباسط", "ar": "سورة الفتح - عبد الباسط (مرتل)", "en": "Surah Al-Fath (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات (مرتل) - عبد الباسط", "ar": "سورة الحجرات - عبد الباسط (مرتل)", "en": "Surah Al-Hujurat (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/049.mp3"},
{"category": "reciters", "station": "سورة ق (مرتل) - عبد الباسط", "ar": "سورة ق - عبد الباسط (مرتل)", "en": "Surah Qaf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات (مرتل) - عبد الباسط", "ar": "سورة الذاريات - عبد الباسط (مرتل)", "en": "Surah Adh-Dhariyat (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/051.mp3"},
{"category": "reciters", "station": "سورة الطور (مرتل) - عبد الباسط", "ar": "سورة الطور - عبد الباسط (مرتل)", "en": "Surah At-Tur (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/052.mp3"},
{"category": "reciters", "station": "سورة النجم (مرتل) - عبد الباسط", "ar": "سورة النجم - عبد الباسط (مرتل)", "en": "Surah An-Najm (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/053.mp3"},
{"category": "reciters", "station": "سورة القمر (مرتل) - عبد الباسط", "ar": "سورة القمر - عبد الباسط (مرتل)", "en": "Surah Al-Qamar (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن (مرتل) - عبد الباسط", "ar": "سورة الرحمن - عبد الباسط (مرتل)", "en": "Surah Ar-Rahman (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة (مرتل) - عبد الباسط", "ar": "سورة الواقعة - عبد الباسط (مرتل)", "en": "Surah Al-Waqi'a (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/056.mp3"},
{"category": "reciters", "station": "سورة الحديد (مرتل) - عبد الباسط", "ar": "سورة الحديد - عبد الباسط (مرتل)", "en": "Surah Al-Hadid (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة (مرتل) - عبد الباسط", "ar": "سورة المجادلة - عبد الباسط (مرتل)", "en": "Surah Al-Mujadila (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/058.mp3"},
{"category": "reciters", "station": "سورة الحشر (مرتل) - عبد الباسط", "ar": "سورة الحشر - عبد الباسط (مرتل)", "en": "Surah Al-Hashr (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة (مرتل) - عبد الباسط", "ar": "سورة الممتحنة - عبد الباسط (مرتل)", "en": "Surah Al-Mumtahana (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/060.mp3"},
{"category": "reciters", "station": "سورة الصف (مرتل) - عبد الباسط", "ar": "سورة الصف - عبد الباسط (مرتل)", "en": "Surah As-Saf (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة (مرتل) - عبد الباسط", "ar": "سورة الجمعة - عبد الباسط (مرتل)", "en": "Surah Al-Jumu'a (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون (مرتل) - عبد الباسط", "ar": "سورة المنافقون - عبد الباسط (مرتل)", "en": "Surah Al-Munafiqun (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/063.mp3"},
{"category": "reciters", "station": "سورة التغابن (مرتل) - عبد الباسط", "ar": "سورة التغابن - عبد الباسط (مرتل)", "en": "Surah At-Taghabun (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق (مرتل) - عبد الباسط", "ar": "سورة الطلاق - عبد الباسط (مرتل)", "en": "Surah At-Talaq (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/065.mp3"},
{"category": "reciters", "station": "سورة التحريم (مرتل) - عبد الباسط", "ar": "سورة التحريم - عبد الباسط (مرتل)", "en": "Surah At-Tahrim (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/066.mp3"},
{"category": "reciters", "station": "سورة الملك (مرتل) - عبد الباسط", "ar": "سورة الملك - عبد الباسط (مرتل)", "en": "Surah Al-Mulk (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/067.mp3"},
{"category": "reciters", "station": "سورة القلم (مرتل) - عبد الباسط", "ar": "سورة القلم - عبد الباسط (مرتل)", "en": "Surah Al-Qalam (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة (مرتل) - عبد الباسط", "ar": "سورة الحاقة - عبد الباسط (مرتل)", "en": "Surah Al-Haqqah (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/069.mp3"},
{"category": "reciters", "station": "سورة المعارج (مرتل) - عبد الباسط", "ar": "سورة المعارج - عبد الباسط (مرتل)", "en": "Surah Al-Ma'arij (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/070.mp3"},
{"category": "reciters", "station": "سورة نوح (مرتل) - عبد الباسط", "ar": "سورة نوح - عبد الباسط (مرتل)", "en": "Surah Nuh (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/071.mp3"},
{"category": "reciters", "station": "سورة الجن (مرتل) - عبد الباسط", "ar": "سورة الجن - عبد الباسط (مرتل)", "en": "Surah Al-Jinn (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/072.mp3"},
{"category": "reciters", "station": "سورة المزمل (مرتل) - عبد الباسط", "ar": "سورة المزمل - عبد الباسط (مرتل)", "en": "Surah Al-Muzzammil (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/073.mp3"},
{"category": "reciters", "station": "سورة المدثر (مرتل) - عبد الباسط", "ar": "سورة المدثر - عبد الباسط (مرتل)", "en": "Surah Al-Muddathir (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/074.mp3"},
{"category": "reciters", "station": "سورة القيامة (مرتل) - عبد الباسط", "ar": "سورة القيامة - عبد الباسط (مرتل)", "en": "Surah Al-Qiyama (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان (مرتل) - عبد الباسط", "ar": "سورة الإنسان - عبد الباسط (مرتل)", "en": "Surah Al-Insan (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات (مرتل) - عبد الباسط", "ar": "سورة المرسلات - عبد الباسط (مرتل)", "en": "Surah Al-Mursalat (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/077.mp3"},
{"category": "reciters", "station": "سورة النبأ (مرتل) - عبد الباسط", "ar": "سورة النبأ - عبد الباسط (مرتل)", "en": "Surah An-Naba (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/078.mp3"},
{"category": "reciters", "station": "سورة النازعات (مرتل) - عبد الباسط", "ar": "سورة النازعات - عبد الباسط (مرتل)", "en": "Surah An-Nazi'at (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/079.mp3"},
{"category": "reciters", "station": "سورة عبس (مرتل) - عبد الباسط", "ar": "سورة عبس - عبد الباسط (مرتل)", "en": "Surah Abasa (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/080.mp3"},
{"category": "reciters", "station": "سورة التكوير (مرتل) - عبد الباسط", "ar": "سورة التكوير - عبد الباسط (مرتل)", "en": "Surah At-Takwir (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار (مرتل) - عبد الباسط", "ar": "سورة الانفطار - عبد الباسط (مرتل)", "en": "Surah Al-Infitar (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/082.mp3"},
{"category": "reciters", "station": "سورة المطففين (مرتل) - عبد الباسط", "ar": "سورة المطففين - عبد الباسط (مرتل)", "en": "Surah Al-Mutaffifin (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق (مرتل) - عبد الباسط", "ar": "سورة الانشقاق - عبد الباسط (مرتل)", "en": "Surah Al-Inshiqaq (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/084.mp3"},
{"category": "reciters", "station": "سورة البروج (مرتل) - عبد الباسط", "ar": "سورة البروج - عبد الباسط (مرتل)", "en": "Surah Al-Buruj (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/085.mp3"},
{"category": "reciters", "station": "سورة الطارق (مرتل) - عبد الباسط", "ar": "سورة الطارق - عبد الباسط (مرتل)", "en": "Surah At-Tariq (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى (مرتل) - عبد الباسط", "ar": "سورة الأعلى - عبد الباسط (مرتل)", "en": "Surah Al-A'la (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية (مرتل) - عبد الباسط", "ar": "سورة الغاشية - عبد الباسط (مرتل)", "en": "Surah Al-Ghashiya (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/088.mp3"},
{"category": "reciters", "station": "سورة الفجر (مرتل) - عبد الباسط", "ar": "سورة الفجر - عبد الباسط (مرتل)", "en": "Surah Al-Fajr (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/089.mp3"},
{"category": "reciters", "station": "سورة البلد (مرتل) - عبد الباسط", "ar": "سورة البلد - عبد الباسط (مرتل)", "en": "Surah Al-Balad (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/090.mp3"},
{"category": "reciters", "station": "سورة الشمس (مرتل) - عبد الباسط", "ar": "سورة الشمس - عبد الباسط (مرتل)", "en": "Surah Ash-Shams (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/091.mp3"},
{"category": "reciters", "station": "سورة الليل (مرتل) - عبد الباسط", "ar": "سورة الليل - عبد الباسط (مرتل)", "en": "Surah Al-Layl (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/092.mp3"},
{"category": "reciters", "station": "سورة الضحى (مرتل) - عبد الباسط", "ar": "سورة الضحى - عبد الباسط (مرتل)", "en": "Surah Ad-Duha (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/093.mp3"},
{"category": "reciters", "station": "سورة الشرح (مرتل) - عبد الباسط", "ar": "سورة الشرح - عبد الباسط (مرتل)", "en": "Surah Ash-Sharh (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/094.mp3"},
{"category": "reciters", "station": "سورة التين (مرتل) - عبد الباسط", "ar": "سورة التين - عبد الباسط (مرتل)", "en": "Surah At-Tin (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/095.mp3"},
{"category": "reciters", "station": "سورة العلق (مرتل) - عبد الباسط", "ar": "سورة العلق - عبد الباسط (مرتل)", "en": "Surah Al-Alaq (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/096.mp3"},
{"category": "reciters", "station": "سورة القدر (مرتل) - عبد الباسط", "ar": "سورة القدر - عبد الباسط (مرتل)", "en": "Surah Al-Qadr (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/097.mp3"},
{"category": "reciters", "station": "سورة البينة (مرتل) - عبد الباسط", "ar": "سورة البينة - عبد الباسط (مرتل)", "en": "Surah Al-Bayyina (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة (مرتل) - عبد الباسط", "ar": "سورة الزلزلة - عبد الباسط (مرتل)", "en": "Surah Az-Zalzala (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/099.mp3"},
{"category": "reciters", "station": "سورة العاديات (مرتل) - عبد الباسط", "ar": "سورة العاديات - عبد الباسط (مرتل)", "en": "Surah Al-Adiyat (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/100.mp3"},
{"category": "reciters", "station": "سورة القارعة (مرتل) - عبد الباسط", "ar": "سورة القارعة - عبد الباسط (مرتل)", "en": "Surah Al-Qari'a (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر (مرتل) - عبد الباسط", "ar": "سورة التكاثر - عبد الباسط (مرتل)", "en": "Surah At-Takathur (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/102.mp3"},
{"category": "reciters", "station": "سورة العصر (مرتل) - عبد الباسط", "ar": "سورة العصر - عبد الباسط (مرتل)", "en": "Surah Al-Asr (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة (مرتل) - عبد الباسط", "ar": "سورة الهمزة - عبد الباسط (مرتل)", "en": "Surah Al-Humaza (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/104.mp3"},
{"category": "reciters", "station": "سورة الفيل (مرتل) - عبد الباسط", "ar": "سورة الفيل - عبد الباسط (مرتل)", "en": "Surah Al-Fil (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/105.mp3"},
{"category": "reciters", "station": "سورة قريش (مرتل) - عبد الباسط", "ar": "سورة قريش - عبد الباسط (مرتل)", "en": "Surah Quraysh (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/106.mp3"},
{"category": "reciters", "station": "سورة الماعون (مرتل) - عبد الباسط", "ar": "سورة الماعون - عبد الباسط (مرتل)", "en": "Surah Al-Ma'un (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر (مرتل) - عبد الباسط", "ar": "سورة الكوثر - عبد الباسط (مرتل)", "en": "Surah Al-Kawthar (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون (مرتل) - عبد الباسط", "ar": "سورة الكافرون - عبد الباسط (مرتل)", "en": "Surah Al-Kafirun (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/109.mp3"},
{"category": "reciters", "station": "سورة النصر (مرتل) - عبد الباسط", "ar": "سورة النصر - عبد الباسط (مرتل)", "en": "Surah An-Nasr (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/110.mp3"},
{"category": "reciters", "station": "سورة المسد (مرتل) - عبد الباسط", "ar": "سورة المسد - عبد الباسط (مرتل)", "en": "Surah Al-Masad (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص (مرتل) - عبد الباسط", "ar": "سورة الإخلاص - عبد الباسط (مرتل)", "en": "Surah Al-Ikhlas (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/112.mp3"},
{"category": "reciters", "station": "سورة الفلق (مرتل) - عبد الباسط", "ar": "سورة الفلق - عبد الباسط (مرتل)", "en": "Surah Al-Falaq (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/113.mp3"},
{"category": "reciters", "station": "سورة الناس (مرتل) - عبد الباسط", "ar": "سورة الناس - عبد الباسط (مرتل)", "en": "Surah An-Nas (Muratal) - Abdul Basit", "basit": true, "basitType": "muratal", "reciterType": "mp3", "url": "https://server7.mp3quran.net/basit/114.mp3"},
{"category": "reciters", "station": "سورة الفاتحة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الفاتحة - عبد الباسط [سعودي]", "en": "Surah Al-Fatiha - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة البقرة - عبد الباسط [سعودي]", "en": "Surah Al-Baqara - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - عبد الباسط [الإذاعة السعودية]", "ar": "سورة آل عمران - عبد الباسط [سعودي]", "en": "Surah Aal-Imran - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/003.mp3"},
{"category": "reciters", "station": "سورة النساء - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النساء - عبد الباسط [سعودي]", "en": "Surah An-Nisa - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المائدة - عبد الباسط [سعودي]", "en": "Surah Al-Ma'ida - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأنعام - عبد الباسط [سعودي]", "en": "Surah Al-An'am - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأعراف - عبد الباسط [سعودي]", "en": "Surah Al-A'raf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأنفال - عبد الباسط [سعودي]", "en": "Surah Al-Anfal - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة التوبة - عبد الباسط [سعودي]", "en": "Surah At-Tawba - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/009.mp3"},
{"category": "reciters", "station": "سورة يونس - عبد الباسط [الإذاعة السعودية]", "ar": "سورة يونس - عبد الباسط [سعودي]", "en": "Surah Yunus - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/010.mp3"},
{"category": "reciters", "station": "سورة هود - عبد الباسط [الإذاعة السعودية]", "ar": "سورة هود - عبد الباسط [سعودي]", "en": "Surah Hud - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - عبد الباسط [الإذاعة السعودية]", "ar": "سورة يوسف - عبد الباسط [سعودي]", "en": "Surah Yusuf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الرعد - عبد الباسط [سعودي]", "en": "Surah Ar-Ra'd - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - عبد الباسط [الإذاعة السعودية]", "ar": "سورة إبراهيم - عبد الباسط [سعودي]", "en": "Surah Ibrahim - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الحجر - عبد الباسط [سعودي]", "en": "Surah Al-Hijr - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/015.mp3"},
{"category": "reciters", "station": "سورة النحل - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النحل - عبد الباسط [سعودي]", "en": "Surah An-Nahl - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الإسراء - عبد الباسط [سعودي]", "en": "Surah Al-Isra - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الكهف - عبد الباسط [سعودي]", "en": "Surah Al-Kahf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/018.mp3"},
{"category": "reciters", "station": "سورة مريم - عبد الباسط [الإذاعة السعودية]", "ar": "سورة مريم - عبد الباسط [سعودي]", "en": "Surah Maryam - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/019.mp3"},
{"category": "reciters", "station": "سورة طه - عبد الباسط [الإذاعة السعودية]", "ar": "سورة طه - عبد الباسط [سعودي]", "en": "Surah Taha - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأنبياء - عبد الباسط [سعودي]", "en": "Surah Al-Anbiya - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/021.mp3"},
{"category": "reciters", "station": "سورة الحج - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الحج - عبد الباسط [سعودي]", "en": "Surah Al-Hajj - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المؤمنون - عبد الباسط [سعودي]", "en": "Surah Al-Mu'minun - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/023.mp3"},
{"category": "reciters", "station": "سورة النور - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النور - عبد الباسط [سعودي]", "en": "Surah An-Nur - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الفرقان - عبد الباسط [سعودي]", "en": "Surah Al-Furqan - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الشعراء - عبد الباسط [سعودي]", "en": "Surah Ash-Shu'ara - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/026.mp3"},
{"category": "reciters", "station": "سورة النمل - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النمل - عبد الباسط [سعودي]", "en": "Surah An-Naml - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/027.mp3"},
{"category": "reciters", "station": "سورة القصص - عبد الباسط [الإذاعة السعودية]", "ar": "سورة القصص - عبد الباسط [سعودي]", "en": "Surah Al-Qasas - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - عبد الباسط [الإذاعة السعودية]", "ar": "سورة العنكبوت - عبد الباسط [سعودي]", "en": "Surah Al-'Ankabut - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/029.mp3"},
{"category": "reciters", "station": "سورة الروم - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الروم - عبد الباسط [سعودي]", "en": "Surah Ar-Rum - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - عبد الباسط [الإذاعة السعودية]", "ar": "سورة لقمان - عبد الباسط [سعودي]", "en": "Surah Luqman - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة السجدة - عبد الباسط [سعودي]", "en": "Surah As-Sajda - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأحزاب - عبد الباسط [سعودي]", "en": "Surah Al-Ahzab - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - عبد الباسط [الإذاعة السعودية]", "ar": "سورة سبأ - عبد الباسط [سعودي]", "en": "Surah Saba - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة فاطر - عبد الباسط [سعودي]", "en": "Surah Fatir - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/035.mp3"},
{"category": "reciters", "station": "سورة يس - عبد الباسط [الإذاعة السعودية]", "ar": "سورة يس - عبد الباسط [سعودي]", "en": "Surah Ya-Sin - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الصافات - عبد الباسط [سعودي]", "en": "Surah As-Saffat - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/037.mp3"},
{"category": "reciters", "station": "سورة ص - عبد الباسط [الإذاعة السعودية]", "ar": "سورة ص - عبد الباسط [سعودي]", "en": "Surah Sad - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الزمر - عبد الباسط [سعودي]", "en": "Surah Az-Zumar - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/039.mp3"},
{"category": "reciters", "station": "سورة غافر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة غافر - عبد الباسط [سعودي]", "en": "Surah Ghafir - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - عبد الباسط [الإذاعة السعودية]", "ar": "سورة فصلت - عبد الباسط [سعودي]", "en": "Surah Fussilat - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الشورى - عبد الباسط [سعودي]", "en": "Surah Ash-Shura - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الزخرف - عبد الباسط [سعودي]", "en": "Surah Az-Zukhruf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الدخان - عبد الباسط [سعودي]", "en": "Surah Ad-Dukhan - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الجاثية - عبد الباسط [سعودي]", "en": "Surah Al-Jathiya - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأحقاف - عبد الباسط [سعودي]", "en": "Surah Al-Ahqaf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/046.mp3"},
{"category": "reciters", "station": "سورة محمد - عبد الباسط [الإذاعة السعودية]", "ar": "سورة محمد - عبد الباسط [سعودي]", "en": "Surah Muhammad - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الفتح - عبد الباسط [سعودي]", "en": "Surah Al-Fath - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الحجرات - عبد الباسط [سعودي]", "en": "Surah Al-Hujurat - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/049.mp3"},
{"category": "reciters", "station": "سورة ق - عبد الباسط [الإذاعة السعودية]", "ar": "سورة ق - عبد الباسط [سعودي]", "en": "Surah Qaf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الذاريات - عبد الباسط [سعودي]", "en": "Surah Adh-Dhariyat - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/051.mp3"},
{"category": "reciters", "station": "سورة الطور - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الطور - عبد الباسط [سعودي]", "en": "Surah At-Tur - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/052.mp3"},
{"category": "reciters", "station": "سورة النجم - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النجم - عبد الباسط [سعودي]", "en": "Surah An-Najm - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/053.mp3"},
{"category": "reciters", "station": "سورة القمر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة القمر - عبد الباسط [سعودي]", "en": "Surah Al-Qamar - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الرحمن - عبد الباسط [سعودي]", "en": "Surah Ar-Rahman - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الواقعة - عبد الباسط [سعودي]", "en": "Surah Al-Waqi'a - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الحديد - عبد الباسط [سعودي]", "en": "Surah Al-Hadid - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المجادلة - عبد الباسط [سعودي]", "en": "Surah Al-Mujadila - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الحشر - عبد الباسط [سعودي]", "en": "Surah Al-Hashr - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الممتحنة - عبد الباسط [سعودي]", "en": "Surah Al-Mumtahana - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/060.mp3"},
{"category": "reciters", "station": "سورة الصف - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الصف - عبد الباسط [سعودي]", "en": "Surah As-Saf - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الجمعة - عبد الباسط [سعودي]", "en": "Surah Al-Jumu'a - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المنافقون - عبد الباسط [سعودي]", "en": "Surah Al-Munafiqun - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - عبد الباسط [الإذاعة السعودية]", "ar": "سورة التغابن - عبد الباسط [سعودي]", "en": "Surah At-Taghabun - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الطلاق - عبد الباسط [سعودي]", "en": "Surah At-Talaq - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - عبد الباسط [الإذاعة السعودية]", "ar": "سورة التحريم - عبد الباسط [سعودي]", "en": "Surah At-Tahrim - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/066.mp3"},
{"category": "reciters", "station": "سورة الملك - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الملك - عبد الباسط [سعودي]", "en": "Surah Al-Mulk - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/067.mp3"},
{"category": "reciters", "station": "سورة القلم - عبد الباسط [الإذاعة السعودية]", "ar": "سورة القلم - عبد الباسط [سعودي]", "en": "Surah Al-Qalam - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الحاقة - عبد الباسط [سعودي]", "en": "Surah Al-Haqqah - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المعارج - عبد الباسط [سعودي]", "en": "Surah Al-Ma'arij - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/070.mp3"},
{"category": "reciters", "station": "سورة نوح - عبد الباسط [الإذاعة السعودية]", "ar": "سورة نوح - عبد الباسط [سعودي]", "en": "Surah Nuh - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/071.mp3"},
{"category": "reciters", "station": "سورة الجن - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الجن - عبد الباسط [سعودي]", "en": "Surah Al-Jinn - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المزمل - عبد الباسط [سعودي]", "en": "Surah Al-Muzzammil - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المدثر - عبد الباسط [سعودي]", "en": "Surah Al-Muddathir - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة القيامة - عبد الباسط [سعودي]", "en": "Surah Al-Qiyama - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الإنسان - عبد الباسط [سعودي]", "en": "Surah Al-Insan - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المرسلات - عبد الباسط [سعودي]", "en": "Surah Al-Mursalat - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النبأ - عبد الباسط [سعودي]", "en": "Surah An-Naba - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النازعات - عبد الباسط [سعودي]", "en": "Surah An-Nazi'at - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/079.mp3"},
{"category": "reciters", "station": "سورة عبس - عبد الباسط [الإذاعة السعودية]", "ar": "سورة عبس - عبد الباسط [سعودي]", "en": "Surah Abasa - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - عبد الباسط [الإذاعة السعودية]", "ar": "سورة التكوير - عبد الباسط [سعودي]", "en": "Surah At-Takwir - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الانفطار - عبد الباسط [سعودي]", "en": "Surah Al-Infitar - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المطففين - عبد الباسط [سعودي]", "en": "Surah Al-Mutaffifin - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الانشقاق - عبد الباسط [سعودي]", "en": "Surah Al-Inshiqaq - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/084.mp3"},
{"category": "reciters", "station": "سورة البروج - عبد الباسط [الإذاعة السعودية]", "ar": "سورة البروج - عبد الباسط [سعودي]", "en": "Surah Al-Buruj - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الطارق - عبد الباسط [سعودي]", "en": "Surah At-Tariq - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الأعلى - عبد الباسط [سعودي]", "en": "Surah Al-A'la - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الغاشية - عبد الباسط [سعودي]", "en": "Surah Al-Ghashiya - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الفجر - عبد الباسط [سعودي]", "en": "Surah Al-Fajr - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/089.mp3"},
{"category": "reciters", "station": "سورة البلد - عبد الباسط [الإذاعة السعودية]", "ar": "سورة البلد - عبد الباسط [سعودي]", "en": "Surah Al-Balad - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الشمس - عبد الباسط [سعودي]", "en": "Surah Ash-Shams - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/091.mp3"},
{"category": "reciters", "station": "سورة الليل - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الليل - عبد الباسط [سعودي]", "en": "Surah Al-Layl - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الضحى - عبد الباسط [سعودي]", "en": "Surah Ad-Duha - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الشرح - عبد الباسط [سعودي]", "en": "Surah Ash-Sharh - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/094.mp3"},
{"category": "reciters", "station": "سورة التين - عبد الباسط [الإذاعة السعودية]", "ar": "سورة التين - عبد الباسط [سعودي]", "en": "Surah At-Tin - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/095.mp3"},
{"category": "reciters", "station": "سورة العلق - عبد الباسط [الإذاعة السعودية]", "ar": "سورة العلق - عبد الباسط [سعودي]", "en": "Surah Al-Alaq - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/096.mp3"},
{"category": "reciters", "station": "سورة القدر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة القدر - عبد الباسط [سعودي]", "en": "Surah Al-Qadr - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/097.mp3"},
{"category": "reciters", "station": "سورة البينة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة البينة - عبد الباسط [سعودي]", "en": "Surah Al-Bayyina - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الزلزلة - عبد الباسط [سعودي]", "en": "Surah Az-Zalzala - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - عبد الباسط [الإذاعة السعودية]", "ar": "سورة العاديات - عبد الباسط [سعودي]", "en": "Surah Al-Adiyat - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة القارعة - عبد الباسط [سعودي]", "en": "Surah Al-Qari'a - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة التكاثر - عبد الباسط [سعودي]", "en": "Surah At-Takathur - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/102.mp3"},
{"category": "reciters", "station": "سورة العصر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة العصر - عبد الباسط [سعودي]", "en": "Surah Al-Asr - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الهمزة - عبد الباسط [سعودي]", "en": "Surah Al-Humaza - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الفيل - عبد الباسط [سعودي]", "en": "Surah Al-Fil - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/105.mp3"},
{"category": "reciters", "station": "سورة قريش - عبد الباسط [الإذاعة السعودية]", "ar": "سورة قريش - عبد الباسط [سعودي]", "en": "Surah Quraysh - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الماعون - عبد الباسط [سعودي]", "en": "Surah Al-Ma'un - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الكوثر - عبد الباسط [سعودي]", "en": "Surah Al-Kawthar - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الكافرون - عبد الباسط [سعودي]", "en": "Surah Al-Kafirun - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/109.mp3"},
{"category": "reciters", "station": "سورة النصر - عبد الباسط [الإذاعة السعودية]", "ar": "سورة النصر - عبد الباسط [سعودي]", "en": "Surah An-Nasr - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/110.mp3"},
{"category": "reciters", "station": "سورة المسد - عبد الباسط [الإذاعة السعودية]", "ar": "سورة المسد - عبد الباسط [سعودي]", "en": "Surah Al-Masad - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الإخلاص - عبد الباسط [سعودي]", "en": "Surah Al-Ikhlas - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الفلق - عبد الباسط [سعودي]", "en": "Surah Al-Falaq - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/113.mp3"},
{"category": "reciters", "station": "سورة الناس - عبد الباسط [الإذاعة السعودية]", "ar": "سورة الناس - عبد الباسط [سعودي]", "en": "Surah An-Nas - Abdul Basit [Saudi Radio]", "basit": true, "basitType": "saudi-muratal", "reciterType": "mp3", "url": "https://quran.islamway.net/quran3/956/16659/128/114.mp3"},
{"category": "reciters", "station": "إذاعة الشيخ محمد صديق المنشاوي", "ar": "إذاعة الشيخ محمد صديق المنشاوي", "en": "Sheikh Muhammad Siddiq Al-Minshawi Radio", "minshawi": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi"},
{"category": "reciters", "station": "سورة الفاتحة - المنشاوي (مرتل)", "ar": "سورة الفاتحة - المنشاوي (مرتل)", "en": "Surah Al-Fatiha - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - المنشاوي (مرتل)", "ar": "سورة البقرة - المنشاوي (مرتل)", "en": "Surah Al-Baqara - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - المنشاوي (مرتل)", "ar": "سورة آل عمران - المنشاوي (مرتل)", "en": "Surah Aal-Imran - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/003.mp3"},
{"category": "reciters", "station": "سورة النساء - المنشاوي (مرتل)", "ar": "سورة النساء - المنشاوي (مرتل)", "en": "Surah An-Nisa - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - المنشاوي (مرتل)", "ar": "سورة المائدة - المنشاوي (مرتل)", "en": "Surah Al-Ma'ida - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - المنشاوي (مرتل)", "ar": "سورة الأنعام - المنشاوي (مرتل)", "en": "Surah Al-An'am - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - المنشاوي (مرتل)", "ar": "سورة الأعراف - المنشاوي (مرتل)", "en": "Surah Al-A'raf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - المنشاوي (مرتل)", "ar": "سورة الأنفال - المنشاوي (مرتل)", "en": "Surah Al-Anfal - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - المنشاوي (مرتل)", "ar": "سورة التوبة - المنشاوي (مرتل)", "en": "Surah At-Tawba - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/009.mp3"},
{"category": "reciters", "station": "سورة يونس - المنشاوي (مرتل)", "ar": "سورة يونس - المنشاوي (مرتل)", "en": "Surah Yunus - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/010.mp3"},
{"category": "reciters", "station": "سورة هود - المنشاوي (مرتل)", "ar": "سورة هود - المنشاوي (مرتل)", "en": "Surah Hud - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - المنشاوي (مرتل)", "ar": "سورة يوسف - المنشاوي (مرتل)", "en": "Surah Yusuf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - المنشاوي (مرتل)", "ar": "سورة الرعد - المنشاوي (مرتل)", "en": "Surah Ar-Ra'd - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - المنشاوي (مرتل)", "ar": "سورة إبراهيم - المنشاوي (مرتل)", "en": "Surah Ibrahim - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - المنشاوي (مرتل)", "ar": "سورة الحجر - المنشاوي (مرتل)", "en": "Surah Al-Hijr - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/015.mp3"},
{"category": "reciters", "station": "سورة النحل - المنشاوي (مرتل)", "ar": "سورة النحل - المنشاوي (مرتل)", "en": "Surah An-Nahl - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - المنشاوي (مرتل)", "ar": "سورة الإسراء - المنشاوي (مرتل)", "en": "Surah Al-Isra - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - المنشاوي (مرتل)", "ar": "سورة الكهف - المنشاوي (مرتل)", "en": "Surah Al-Kahf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/018.mp3"},
{"category": "reciters", "station": "سورة مريم - المنشاوي (مرتل)", "ar": "سورة مريم - المنشاوي (مرتل)", "en": "Surah Maryam - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/019.mp3"},
{"category": "reciters", "station": "سورة طه - المنشاوي (مرتل)", "ar": "سورة طه - المنشاوي (مرتل)", "en": "Surah Taha - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - المنشاوي (مرتل)", "ar": "سورة الأنبياء - المنشاوي (مرتل)", "en": "Surah Al-Anbiya - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/021.mp3"},
{"category": "reciters", "station": "سورة الحج - المنشاوي (مرتل)", "ar": "سورة الحج - المنشاوي (مرتل)", "en": "Surah Al-Hajj - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - المنشاوي (مرتل)", "ar": "سورة المؤمنون - المنشاوي (مرتل)", "en": "Surah Al-Mu'minun - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/023.mp3"},
{"category": "reciters", "station": "سورة النور - المنشاوي (مرتل)", "ar": "سورة النور - المنشاوي (مرتل)", "en": "Surah An-Nur - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - المنشاوي (مرتل)", "ar": "سورة الفرقان - المنشاوي (مرتل)", "en": "Surah Al-Furqan - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - المنشاوي (مرتل)", "ar": "سورة الشعراء - المنشاوي (مرتل)", "en": "Surah Ash-Shu'ara - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/026.mp3"},
{"category": "reciters", "station": "سورة النمل - المنشاوي (مرتل)", "ar": "سورة النمل - المنشاوي (مرتل)", "en": "Surah An-Naml - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/027.mp3"},
{"category": "reciters", "station": "سورة القصص - المنشاوي (مرتل)", "ar": "سورة القصص - المنشاوي (مرتل)", "en": "Surah Al-Qasas - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - المنشاوي (مرتل)", "ar": "سورة العنكبوت - المنشاوي (مرتل)", "en": "Surah Al-Ankabut - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/029.mp3"},
{"category": "reciters", "station": "سورة الروم - المنشاوي (مرتل)", "ar": "سورة الروم - المنشاوي (مرتل)", "en": "Surah Ar-Rum - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - المنشاوي (مرتل)", "ar": "سورة لقمان - المنشاوي (مرتل)", "en": "Surah Luqman - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - المنشاوي (مرتل)", "ar": "سورة السجدة - المنشاوي (مرتل)", "en": "Surah As-Sajda - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - المنشاوي (مرتل)", "ar": "سورة الأحزاب - المنشاوي (مرتل)", "en": "Surah Al-Ahzab - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - المنشاوي (مرتل)", "ar": "سورة سبأ - المنشاوي (مرتل)", "en": "Surah Saba - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - المنشاوي (مرتل)", "ar": "سورة فاطر - المنشاوي (مرتل)", "en": "Surah Fatir - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/035.mp3"},
{"category": "reciters", "station": "سورة يس - المنشاوي (مرتل)", "ar": "سورة يس - المنشاوي (مرتل)", "en": "Surah Ya-Sin - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - المنشاوي (مرتل)", "ar": "سورة الصافات - المنشاوي (مرتل)", "en": "Surah As-Saffat - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/037.mp3"},
{"category": "reciters", "station": "سورة ص - المنشاوي (مرتل)", "ar": "سورة ص - المنشاوي (مرتل)", "en": "Surah Sad - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - المنشاوي (مرتل)", "ar": "سورة الزمر - المنشاوي (مرتل)", "en": "Surah Az-Zumar - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/039.mp3"},
{"category": "reciters", "station": "سورة غافر - المنشاوي (مرتل)", "ar": "سورة غافر - المنشاوي (مرتل)", "en": "Surah Ghafir - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - المنشاوي (مرتل)", "ar": "سورة فصلت - المنشاوي (مرتل)", "en": "Surah Fussilat - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - المنشاوي (مرتل)", "ar": "سورة الشورى - المنشاوي (مرتل)", "en": "Surah Ash-Shura - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - المنشاوي (مرتل)", "ar": "سورة الزخرف - المنشاوي (مرتل)", "en": "Surah Az-Zukhruf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - المنشاوي (مرتل)", "ar": "سورة الدخان - المنشاوي (مرتل)", "en": "Surah Ad-Dukhan - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - المنشاوي (مرتل)", "ar": "سورة الجاثية - المنشاوي (مرتل)", "en": "Surah Al-Jathiya - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - المنشاوي (مرتل)", "ar": "سورة الأحقاف - المنشاوي (مرتل)", "en": "Surah Al-Ahqaf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/046.mp3"},
{"category": "reciters", "station": "سورة محمد - المنشاوي (مرتل)", "ar": "سورة محمد - المنشاوي (مرتل)", "en": "Surah Muhammad - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - المنشاوي (مرتل)", "ar": "سورة الفتح - المنشاوي (مرتل)", "en": "Surah Al-Fath - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - المنشاوي (مرتل)", "ar": "سورة الحجرات - المنشاوي (مرتل)", "en": "Surah Al-Hujurat - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/049.mp3"},
{"category": "reciters", "station": "سورة ق - المنشاوي (مرتل)", "ar": "سورة ق - المنشاوي (مرتل)", "en": "Surah Qaf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - المنشاوي (مرتل)", "ar": "سورة الذاريات - المنشاوي (مرتل)", "en": "Surah Adh-Dhariyat - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/051.mp3"},
{"category": "reciters", "station": "سورة الطور - المنشاوي (مرتل)", "ar": "سورة الطور - المنشاوي (مرتل)", "en": "Surah At-Tur - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/052.mp3"},
{"category": "reciters", "station": "سورة النجم - المنشاوي (مرتل)", "ar": "سورة النجم - المنشاوي (مرتل)", "en": "Surah An-Najm - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/053.mp3"},
{"category": "reciters", "station": "سورة القمر - المنشاوي (مرتل)", "ar": "سورة القمر - المنشاوي (مرتل)", "en": "Surah Al-Qamar - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - المنشاوي (مرتل)", "ar": "سورة الرحمن - المنشاوي (مرتل)", "en": "Surah Ar-Rahman - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - المنشاوي (مرتل)", "ar": "سورة الواقعة - المنشاوي (مرتل)", "en": "Surah Al-Waqi'a - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - المنشاوي (مرتل)", "ar": "سورة الحديد - المنشاوي (مرتل)", "en": "Surah Al-Hadid - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - المنشاوي (مرتل)", "ar": "سورة المجادلة - المنشاوي (مرتل)", "en": "Surah Al-Mujadila - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - المنشاوي (مرتل)", "ar": "سورة الحشر - المنشاوي (مرتل)", "en": "Surah Al-Hashr - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - المنشاوي (مرتل)", "ar": "سورة الممتحنة - المنشاوي (مرتل)", "en": "Surah Al-Mumtahana - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/060.mp3"},
{"category": "reciters", "station": "سورة الصف - المنشاوي (مرتل)", "ar": "سورة الصف - المنشاوي (مرتل)", "en": "Surah As-Saf - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - المنشاوي (مرتل)", "ar": "سورة الجمعة - المنشاوي (مرتل)", "en": "Surah Al-Jumu'a - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - المنشاوي (مرتل)", "ar": "سورة المنافقون - المنشاوي (مرتل)", "en": "Surah Al-Munafiqun - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - المنشاوي (مرتل)", "ar": "سورة التغابن - المنشاوي (مرتل)", "en": "Surah At-Taghabun - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - المنشاوي (مرتل)", "ar": "سورة الطلاق - المنشاوي (مرتل)", "en": "Surah At-Talaq - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - المنشاوي (مرتل)", "ar": "سورة التحريم - المنشاوي (مرتل)", "en": "Surah At-Tahrim - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/066.mp3"},
{"category": "reciters", "station": "سورة الملك - المنشاوي (مرتل)", "ar": "سورة الملك - المنشاوي (مرتل)", "en": "Surah Al-Mulk - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/067.mp3"},
{"category": "reciters", "station": "سورة القلم - المنشاوي (مرتل)", "ar": "سورة القلم - المنشاوي (مرتل)", "en": "Surah Al-Qalam - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - المنشاوي (مرتل)", "ar": "سورة الحاقة - المنشاوي (مرتل)", "en": "Surah Al-Haqqa - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - المنشاوي (مرتل)", "ar": "سورة المعارج - المنشاوي (مرتل)", "en": "Surah Al-Ma'arij - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/070.mp3"},
{"category": "reciters", "station": "سورة نوح - المنشاوي (مرتل)", "ar": "سورة نوح - المنشاوي (مرتل)", "en": "Surah Nuh - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/071.mp3"},
{"category": "reciters", "station": "سورة الجن - المنشاوي (مرتل)", "ar": "سورة الجن - المنشاوي (مرتل)", "en": "Surah Al-Jinn - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - المنشاوي (مرتل)", "ar": "سورة المزمل - المنشاوي (مرتل)", "en": "Surah Al-Muzzammil - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - المنشاوي (مرتل)", "ar": "سورة المدثر - المنشاوي (مرتل)", "en": "Surah Al-Muddaththir - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - المنشاوي (مرتل)", "ar": "سورة القيامة - المنشاوي (مرتل)", "en": "Surah Al-Qiyama - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - المنشاوي (مرتل)", "ar": "سورة الإنسان - المنشاوي (مرتل)", "en": "Surah Al-Insan - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - المنشاوي (مرتل)", "ar": "سورة المرسلات - المنشاوي (مرتل)", "en": "Surah Al-Mursalat - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - المنشاوي (مرتل)", "ar": "سورة النبأ - المنشاوي (مرتل)", "en": "Surah An-Naba - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - المنشاوي (مرتل)", "ar": "سورة النازعات - المنشاوي (مرتل)", "en": "Surah An-Nazi'at - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/079.mp3"},
{"category": "reciters", "station": "سورة عبس - المنشاوي (مرتل)", "ar": "سورة عبس - المنشاوي (مرتل)", "en": "Surah Abasa - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - المنشاوي (مرتل)", "ar": "سورة التكوير - المنشاوي (مرتل)", "en": "Surah At-Takwir - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - المنشاوي (مرتل)", "ar": "سورة الانفطار - المنشاوي (مرتل)", "en": "Surah Al-Infitar - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - المنشاوي (مرتل)", "ar": "سورة المطففين - المنشاوي (مرتل)", "en": "Surah Al-Mutaffifin - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - المنشاوي (مرتل)", "ar": "سورة الانشقاق - المنشاوي (مرتل)", "en": "Surah Al-Inshiqaq - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/084.mp3"},
{"category": "reciters", "station": "سورة البروج - المنشاوي (مرتل)", "ar": "سورة البروج - المنشاوي (مرتل)", "en": "Surah Al-Buruj - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - المنشاوي (مرتل)", "ar": "سورة الطارق - المنشاوي (مرتل)", "en": "Surah At-Tariq - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - المنشاوي (مرتل)", "ar": "سورة الأعلى - المنشاوي (مرتل)", "en": "Surah Al-A'la - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - المنشاوي (مرتل)", "ar": "سورة الغاشية - المنشاوي (مرتل)", "en": "Surah Al-Ghashiya - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - المنشاوي (مرتل)", "ar": "سورة الفجر - المنشاوي (مرتل)", "en": "Surah Al-Fajr - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/089.mp3"},
{"category": "reciters", "station": "سورة البلد - المنشاوي (مرتل)", "ar": "سورة البلد - المنشاوي (مرتل)", "en": "Surah Al-Balad - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - المنشاوي (مرتل)", "ar": "سورة الشمس - المنشاوي (مرتل)", "en": "Surah Ash-Shams - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/091.mp3"},
{"category": "reciters", "station": "سورة الليل - المنشاوي (مرتل)", "ar": "سورة الليل - المنشاوي (مرتل)", "en": "Surah Al-Layl - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - المنشاوي (مرتل)", "ar": "سورة الضحى - المنشاوي (مرتل)", "en": "Surah Ad-Duha - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - المنشاوي (مرتل)", "ar": "سورة الشرح - المنشاوي (مرتل)", "en": "Surah Ash-Sharh - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/094.mp3"},
{"category": "reciters", "station": "سورة التين - المنشاوي (مرتل)", "ar": "سورة التين - المنشاوي (مرتل)", "en": "Surah At-Tin - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/095.mp3"},
{"category": "reciters", "station": "سورة العلق - المنشاوي (مرتل)", "ar": "سورة العلق - المنشاوي (مرتل)", "en": "Surah Al-Alaq - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/096.mp3"},
{"category": "reciters", "station": "سورة القدر - المنشاوي (مرتل)", "ar": "سورة القدر - المنشاوي (مرتل)", "en": "Surah Al-Qadr - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/097.mp3"},
{"category": "reciters", "station": "سورة البينة - المنشاوي (مرتل)", "ar": "سورة البينة - المنشاوي (مرتل)", "en": "Surah Al-Bayyina - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - المنشاوي (مرتل)", "ar": "سورة الزلزلة - المنشاوي (مرتل)", "en": "Surah Az-Zalzala - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - المنشاوي (مرتل)", "ar": "سورة العاديات - المنشاوي (مرتل)", "en": "Surah Al-Adiyat - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - المنشاوي (مرتل)", "ar": "سورة القارعة - المنشاوي (مرتل)", "en": "Surah Al-Qari'a - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - المنشاوي (مرتل)", "ar": "سورة التكاثر - المنشاوي (مرتل)", "en": "Surah At-Takathur - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/102.mp3"},
{"category": "reciters", "station": "سورة العصر - المنشاوي (مرتل)", "ar": "سورة العصر - المنشاوي (مرتل)", "en": "Surah Al-Asr - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - المنشاوي (مرتل)", "ar": "سورة الهمزة - المنشاوي (مرتل)", "en": "Surah Al-Humaza - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - المنشاوي (مرتل)", "ar": "سورة الفيل - المنشاوي (مرتل)", "en": "Surah Al-Fil - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/105.mp3"},
{"category": "reciters", "station": "سورة قريش - المنشاوي (مرتل)", "ar": "سورة قريش - المنشاوي (مرتل)", "en": "Surah Quraysh - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - المنشاوي (مرتل)", "ar": "سورة الماعون - المنشاوي (مرتل)", "en": "Surah Al-Ma'un - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - المنشاوي (مرتل)", "ar": "سورة الكوثر - المنشاوي (مرتل)", "en": "Surah Al-Kawthar - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - المنشاوي (مرتل)", "ar": "سورة الكافرون - المنشاوي (مرتل)", "en": "Surah Al-Kafirun - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/109.mp3"},
{"category": "reciters", "station": "سورة النصر - المنشاوي (مرتل)", "ar": "سورة النصر - المنشاوي (مرتل)", "en": "Surah An-Nasr - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/110.mp3"},
{"category": "reciters", "station": "سورة المسد - المنشاوي (مرتل)", "ar": "سورة المسد - المنشاوي (مرتل)", "en": "Surah Al-Masad - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - المنشاوي (مرتل)", "ar": "سورة الإخلاص - المنشاوي (مرتل)", "en": "Surah Al-Ikhlas - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - المنشاوي (مرتل)", "ar": "سورة الفلق - المنشاوي (مرتل)", "en": "Surah Al-Falaq - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/113.mp3"},
{"category": "reciters", "station": "سورة الناس - المنشاوي (مرتل)", "ar": "سورة الناس - المنشاوي (مرتل)", "en": "Surah An-Nas - Al-Minshawi (Muratal)", "minshawi": true, "minshawiType": "muratal", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/114.mp3"},
{"category": "reciters", "station": "سورة الفاتحة - المنشاوي (مجود)", "ar": "سورة الفاتحة - المنشاوي (مجود)", "en": "Surah Al-Fatiha - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - المنشاوي (مجود)", "ar": "سورة البقرة - المنشاوي (مجود)", "en": "Surah Al-Baqara - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - المنشاوي (مجود)", "ar": "سورة آل عمران - المنشاوي (مجود)", "en": "Surah Aal-Imran - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/003.mp3"},
{"category": "reciters", "station": "سورة النساء - المنشاوي (مجود)", "ar": "سورة النساء - المنشاوي (مجود)", "en": "Surah An-Nisa - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - المنشاوي (مجود)", "ar": "سورة المائدة - المنشاوي (مجود)", "en": "Surah Al-Ma'ida - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - المنشاوي (مجود)", "ar": "سورة الأنعام - المنشاوي (مجود)", "en": "Surah Al-An'am - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - المنشاوي (مجود)", "ar": "سورة الأعراف - المنشاوي (مجود)", "en": "Surah Al-A'raf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - المنشاوي (مجود)", "ar": "سورة الأنفال - المنشاوي (مجود)", "en": "Surah Al-Anfal - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - المنشاوي (مجود)", "ar": "سورة التوبة - المنشاوي (مجود)", "en": "Surah At-Tawba - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/009.mp3"},
{"category": "reciters", "station": "سورة يونس - المنشاوي (مجود)", "ar": "سورة يونس - المنشاوي (مجود)", "en": "Surah Yunus - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/010.mp3"},
{"category": "reciters", "station": "سورة هود - المنشاوي (مجود)", "ar": "سورة هود - المنشاوي (مجود)", "en": "Surah Hud - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - المنشاوي (مجود)", "ar": "سورة يوسف - المنشاوي (مجود)", "en": "Surah Yusuf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - المنشاوي (مجود)", "ar": "سورة الرعد - المنشاوي (مجود)", "en": "Surah Ar-Ra'd - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - المنشاوي (مجود)", "ar": "سورة إبراهيم - المنشاوي (مجود)", "en": "Surah Ibrahim - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - المنشاوي (مجود)", "ar": "سورة الحجر - المنشاوي (مجود)", "en": "Surah Al-Hijr - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/015.mp3"},
{"category": "reciters", "station": "سورة النحل - المنشاوي (مجود)", "ar": "سورة النحل - المنشاوي (مجود)", "en": "Surah An-Nahl - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - المنشاوي (مجود)", "ar": "سورة الإسراء - المنشاوي (مجود)", "en": "Surah Al-Isra - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - المنشاوي (مجود)", "ar": "سورة الكهف - المنشاوي (مجود)", "en": "Surah Al-Kahf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/018.mp3"},
{"category": "reciters", "station": "سورة مريم - المنشاوي (مجود)", "ar": "سورة مريم - المنشاوي (مجود)", "en": "Surah Maryam - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/019.mp3"},
{"category": "reciters", "station": "سورة طه - المنشاوي (مجود)", "ar": "سورة طه - المنشاوي (مجود)", "en": "Surah Taha - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - المنشاوي (مجود)", "ar": "سورة الأنبياء - المنشاوي (مجود)", "en": "Surah Al-Anbiya - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/021.mp3"},
{"category": "reciters", "station": "سورة الحج - المنشاوي (مجود)", "ar": "سورة الحج - المنشاوي (مجود)", "en": "Surah Al-Hajj - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - المنشاوي (مجود)", "ar": "سورة المؤمنون - المنشاوي (مجود)", "en": "Surah Al-Mu'minun - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/023.mp3"},
{"category": "reciters", "station": "سورة النور - المنشاوي (مجود)", "ar": "سورة النور - المنشاوي (مجود)", "en": "Surah An-Nur - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - المنشاوي (مجود)", "ar": "سورة الفرقان - المنشاوي (مجود)", "en": "Surah Al-Furqan - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - المنشاوي (مجود)", "ar": "سورة الشعراء - المنشاوي (مجود)", "en": "Surah Ash-Shu'ara - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/026.mp3"},
{"category": "reciters", "station": "سورة النمل - المنشاوي (مجود)", "ar": "سورة النمل - المنشاوي (مجود)", "en": "Surah An-Naml - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/027.mp3"},
{"category": "reciters", "station": "سورة القصص - المنشاوي (مجود)", "ar": "سورة القصص - المنشاوي (مجود)", "en": "Surah Al-Qasas - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - المنشاوي (مجود)", "ar": "سورة العنكبوت - المنشاوي (مجود)", "en": "Surah Al-Ankabut - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/029.mp3"},
{"category": "reciters", "station": "سورة الروم - المنشاوي (مجود)", "ar": "سورة الروم - المنشاوي (مجود)", "en": "Surah Ar-Rum - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - المنشاوي (مجود)", "ar": "سورة لقمان - المنشاوي (مجود)", "en": "Surah Luqman - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - المنشاوي (مجود)", "ar": "سورة السجدة - المنشاوي (مجود)", "en": "Surah As-Sajda - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - المنشاوي (مجود)", "ar": "سورة الأحزاب - المنشاوي (مجود)", "en": "Surah Al-Ahzab - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - المنشاوي (مجود)", "ar": "سورة سبأ - المنشاوي (مجود)", "en": "Surah Saba - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - المنشاوي (مجود)", "ar": "سورة فاطر - المنشاوي (مجود)", "en": "Surah Fatir - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/035.mp3"},
{"category": "reciters", "station": "سورة يس - المنشاوي (مجود)", "ar": "سورة يس - المنشاوي (مجود)", "en": "Surah Ya-Sin - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - المنشاوي (مجود)", "ar": "سورة الصافات - المنشاوي (مجود)", "en": "Surah As-Saffat - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/037.mp3"},
{"category": "reciters", "station": "سورة ص - المنشاوي (مجود)", "ar": "سورة ص - المنشاوي (مجود)", "en": "Surah Sad - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - المنشاوي (مجود)", "ar": "سورة الزمر - المنشاوي (مجود)", "en": "Surah Az-Zumar - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/039.mp3"},
{"category": "reciters", "station": "سورة غافر - المنشاوي (مجود)", "ar": "سورة غافر - المنشاوي (مجود)", "en": "Surah Ghafir - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - المنشاوي (مجود)", "ar": "سورة فصلت - المنشاوي (مجود)", "en": "Surah Fussilat - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - المنشاوي (مجود)", "ar": "سورة الشورى - المنشاوي (مجود)", "en": "Surah Ash-Shura - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - المنشاوي (مجود)", "ar": "سورة الزخرف - المنشاوي (مجود)", "en": "Surah Az-Zukhruf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - المنشاوي (مجود)", "ar": "سورة الدخان - المنشاوي (مجود)", "en": "Surah Ad-Dukhan - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - المنشاوي (مجود)", "ar": "سورة الجاثية - المنشاوي (مجود)", "en": "Surah Al-Jathiya - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - المنشاوي (مجود)", "ar": "سورة الأحقاف - المنشاوي (مجود)", "en": "Surah Al-Ahqaf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/046.mp3"},
{"category": "reciters", "station": "سورة محمد - المنشاوي (مجود)", "ar": "سورة محمد - المنشاوي (مجود)", "en": "Surah Muhammad - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - المنشاوي (مجود)", "ar": "سورة الفتح - المنشاوي (مجود)", "en": "Surah Al-Fath - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - المنشاوي (مجود)", "ar": "سورة الحجرات - المنشاوي (مجود)", "en": "Surah Al-Hujurat - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/049.mp3"},
{"category": "reciters", "station": "سورة ق - المنشاوي (مجود)", "ar": "سورة ق - المنشاوي (مجود)", "en": "Surah Qaf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - المنشاوي (مجود)", "ar": "سورة الذاريات - المنشاوي (مجود)", "en": "Surah Adh-Dhariyat - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/051.mp3"},
{"category": "reciters", "station": "سورة الطور - المنشاوي (مجود)", "ar": "سورة الطور - المنشاوي (مجود)", "en": "Surah At-Tur - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/052.mp3"},
{"category": "reciters", "station": "سورة النجم - المنشاوي (مجود)", "ar": "سورة النجم - المنشاوي (مجود)", "en": "Surah An-Najm - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/053.mp3"},
{"category": "reciters", "station": "سورة القمر - المنشاوي (مجود)", "ar": "سورة القمر - المنشاوي (مجود)", "en": "Surah Al-Qamar - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - المنشاوي (مجود)", "ar": "سورة الرحمن - المنشاوي (مجود)", "en": "Surah Ar-Rahman - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - المنشاوي (مجود)", "ar": "سورة الواقعة - المنشاوي (مجود)", "en": "Surah Al-Waqi'a - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - المنشاوي (مجود)", "ar": "سورة الحديد - المنشاوي (مجود)", "en": "Surah Al-Hadid - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - المنشاوي (مجود)", "ar": "سورة المجادلة - المنشاوي (مجود)", "en": "Surah Al-Mujadila - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - المنشاوي (مجود)", "ar": "سورة الحشر - المنشاوي (مجود)", "en": "Surah Al-Hashr - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - المنشاوي (مجود)", "ar": "سورة الممتحنة - المنشاوي (مجود)", "en": "Surah Al-Mumtahana - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/060.mp3"},
{"category": "reciters", "station": "سورة الصف - المنشاوي (مجود)", "ar": "سورة الصف - المنشاوي (مجود)", "en": "Surah As-Saf - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - المنشاوي (مجود)", "ar": "سورة الجمعة - المنشاوي (مجود)", "en": "Surah Al-Jumu'a - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - المنشاوي (مجود)", "ar": "سورة المنافقون - المنشاوي (مجود)", "en": "Surah Al-Munafiqun - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - المنشاوي (مجود)", "ar": "سورة التغابن - المنشاوي (مجود)", "en": "Surah At-Taghabun - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - المنشاوي (مجود)", "ar": "سورة الطلاق - المنشاوي (مجود)", "en": "Surah At-Talaq - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - المنشاوي (مجود)", "ar": "سورة التحريم - المنشاوي (مجود)", "en": "Surah At-Tahrim - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/066.mp3"},
{"category": "reciters", "station": "سورة الملك - المنشاوي (مجود)", "ar": "سورة الملك - المنشاوي (مجود)", "en": "Surah Al-Mulk - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/067.mp3"},
{"category": "reciters", "station": "سورة القلم - المنشاوي (مجود)", "ar": "سورة القلم - المنشاوي (مجود)", "en": "Surah Al-Qalam - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - المنشاوي (مجود)", "ar": "سورة الحاقة - المنشاوي (مجود)", "en": "Surah Al-Haqqa - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - المنشاوي (مجود)", "ar": "سورة المعارج - المنشاوي (مجود)", "en": "Surah Al-Ma'arij - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/070.mp3"},
{"category": "reciters", "station": "سورة نوح - المنشاوي (مجود)", "ar": "سورة نوح - المنشاوي (مجود)", "en": "Surah Nuh - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/071.mp3"},
{"category": "reciters", "station": "سورة الجن - المنشاوي (مجود)", "ar": "سورة الجن - المنشاوي (مجود)", "en": "Surah Al-Jinn - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - المنشاوي (مجود)", "ar": "سورة المزمل - المنشاوي (مجود)", "en": "Surah Al-Muzzammil - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - المنشاوي (مجود)", "ar": "سورة المدثر - المنشاوي (مجود)", "en": "Surah Al-Muddaththir - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - المنشاوي (مجود)", "ar": "سورة القيامة - المنشاوي (مجود)", "en": "Surah Al-Qiyama - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - المنشاوي (مجود)", "ar": "سورة الإنسان - المنشاوي (مجود)", "en": "Surah Al-Insan - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - المنشاوي (مجود)", "ar": "سورة المرسلات - المنشاوي (مجود)", "en": "Surah Al-Mursalat - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - المنشاوي (مجود)", "ar": "سورة النبأ - المنشاوي (مجود)", "en": "Surah An-Naba - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - المنشاوي (مجود)", "ar": "سورة النازعات - المنشاوي (مجود)", "en": "Surah An-Nazi'at - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/079.mp3"},
{"category": "reciters", "station": "سورة عبس - المنشاوي (مجود)", "ar": "سورة عبس - المنشاوي (مجود)", "en": "Surah Abasa - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - المنشاوي (مجود)", "ar": "سورة التكوير - المنشاوي (مجود)", "en": "Surah At-Takwir - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - المنشاوي (مجود)", "ar": "سورة الانفطار - المنشاوي (مجود)", "en": "Surah Al-Infitar - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - المنشاوي (مجود)", "ar": "سورة المطففين - المنشاوي (مجود)", "en": "Surah Al-Mutaffifin - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - المنشاوي (مجود)", "ar": "سورة الانشقاق - المنشاوي (مجود)", "en": "Surah Al-Inshiqaq - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/084.mp3"},
{"category": "reciters", "station": "سورة البروج - المنشاوي (مجود)", "ar": "سورة البروج - المنشاوي (مجود)", "en": "Surah Al-Buruj - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - المنشاوي (مجود)", "ar": "سورة الطارق - المنشاوي (مجود)", "en": "Surah At-Tariq - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - المنشاوي (مجود)", "ar": "سورة الأعلى - المنشاوي (مجود)", "en": "Surah Al-A'la - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - المنشاوي (مجود)", "ar": "سورة الغاشية - المنشاوي (مجود)", "en": "Surah Al-Ghashiya - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - المنشاوي (مجود)", "ar": "سورة الفجر - المنشاوي (مجود)", "en": "Surah Al-Fajr - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/089.mp3"},
{"category": "reciters", "station": "سورة البلد - المنشاوي (مجود)", "ar": "سورة البلد - المنشاوي (مجود)", "en": "Surah Al-Balad - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - المنشاوي (مجود)", "ar": "سورة الشمس - المنشاوي (مجود)", "en": "Surah Ash-Shams - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/091.mp3"},
{"category": "reciters", "station": "سورة الليل - المنشاوي (مجود)", "ar": "سورة الليل - المنشاوي (مجود)", "en": "Surah Al-Layl - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - المنشاوي (مجود)", "ar": "سورة الضحى - المنشاوي (مجود)", "en": "Surah Ad-Duha - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - المنشاوي (مجود)", "ar": "سورة الشرح - المنشاوي (مجود)", "en": "Surah Ash-Sharh - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/094.mp3"},
{"category": "reciters", "station": "سورة التين - المنشاوي (مجود)", "ar": "سورة التين - المنشاوي (مجود)", "en": "Surah At-Tin - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/095.mp3"},
{"category": "reciters", "station": "سورة العلق - المنشاوي (مجود)", "ar": "سورة العلق - المنشاوي (مجود)", "en": "Surah Al-Alaq - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/096.mp3"},
{"category": "reciters", "station": "سورة القدر - المنشاوي (مجود)", "ar": "سورة القدر - المنشاوي (مجود)", "en": "Surah Al-Qadr - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/097.mp3"},
{"category": "reciters", "station": "سورة البينة - المنشاوي (مجود)", "ar": "سورة البينة - المنشاوي (مجود)", "en": "Surah Al-Bayyina - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - المنشاوي (مجود)", "ar": "سورة الزلزلة - المنشاوي (مجود)", "en": "Surah Az-Zalzala - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - المنشاوي (مجود)", "ar": "سورة العاديات - المنشاوي (مجود)", "en": "Surah Al-Adiyat - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - المنشاوي (مجود)", "ar": "سورة القارعة - المنشاوي (مجود)", "en": "Surah Al-Qari'a - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - المنشاوي (مجود)", "ar": "سورة التكاثر - المنشاوي (مجود)", "en": "Surah At-Takathur - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/102.mp3"},
{"category": "reciters", "station": "سورة العصر - المنشاوي (مجود)", "ar": "سورة العصر - المنشاوي (مجود)", "en": "Surah Al-Asr - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - المنشاوي (مجود)", "ar": "سورة الهمزة - المنشاوي (مجود)", "en": "Surah Al-Humaza - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - المنشاوي (مجود)", "ar": "سورة الفيل - المنشاوي (مجود)", "en": "Surah Al-Fil - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/105.mp3"},
{"category": "reciters", "station": "سورة قريش - المنشاوي (مجود)", "ar": "سورة قريش - المنشاوي (مجود)", "en": "Surah Quraysh - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - المنشاوي (مجود)", "ar": "سورة الماعون - المنشاوي (مجود)", "en": "Surah Al-Ma'un - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - المنشاوي (مجود)", "ar": "سورة الكوثر - المنشاوي (مجود)", "en": "Surah Al-Kawthar - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - المنشاوي (مجود)", "ar": "سورة الكافرون - المنشاوي (مجود)", "en": "Surah Al-Kafirun - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/109.mp3"},
{"category": "reciters", "station": "سورة النصر - المنشاوي (مجود)", "ar": "سورة النصر - المنشاوي (مجود)", "en": "Surah An-Nasr - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/110.mp3"},
{"category": "reciters", "station": "سورة المسد - المنشاوي (مجود)", "ar": "سورة المسد - المنشاوي (مجود)", "en": "Surah Al-Masad - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - المنشاوي (مجود)", "ar": "سورة الإخلاص - المنشاوي (مجود)", "en": "Surah Al-Ikhlas - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - المنشاوي (مجود)", "ar": "سورة الفلق - المنشاوي (مجود)", "en": "Surah Al-Falaq - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/113.mp3"},
{"category": "reciters", "station": "سورة الناس - المنشاوي (مجود)", "ar": "سورة الناس - المنشاوي (مجود)", "en": "Surah An-Nas - Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "mojawwad", "reciterType": "mp3", "url": "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/114.mp3"},
{"category": "reciters", "station": "الشيخ محمد صديق المنشاوي 2", "ar": "الشيخ محمد صديق المنشاوي 2", "en": "Sheikh Muhammad Siddiq Al-Minshawi Radio 2", "minshawi": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8074/;*.mp3"},
{"category": "mojawwad", "station": "الشيخ محمد صديق المنشاوي (مجود)", "ar": "الشيخ محمد صديق المنشاوي (مجود)", "en": "Sheikh Muhammad Siddiq Al-Minshawi (Mujawwad)", "minshawi": true, "minshawiType": "radio", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi_mojawwad"},
{"category": "mojawwad", "station": "الشيخ محمد صديق المنشاوي (مجود 2)", "ar": "الشيخ محمد صديق المنشاوي (مجود 2)", "en": "Sheikh Muhammad Siddiq Al-Minshawi (Mujawwad 2)", "minshawi": true, "minshawiType": "radio", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8230/;*.mp3"},
{"category": "reciters", "station": "الشيخ محمد صديق المنشاوي 3", "ar": "الشيخ محمد صديق المنشاوي 3", "en": "Sheikh Muhammad Siddiq Al-Minshawi 3", "minshawi": true, "reciterType": "radio", "url": "https://stream-153.zeno.fm/bcezpz655p8uv"},
{"category": "teachers", "station": "المصحف المعلم المنشاوي", "ar": "المصحف المعلم المنشاوي", "en": "Sheikh Al-Minshawi Teaching Quran", "minshawi": true, "minshawiType": "radio", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8242/;*.mp3"},
{"category": "reciters", "station": "إذاعة الشيخ محمود خليل الحصري", "ar": "إذاعة الشيخ محمود خليل الحصري", "en": "Sheikh Mahmoud Khalil Al-Hussary Radio", "hussary": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mahmoud_khalil_alhussary"},
{"category": "reciters", "station": "الشيخ محمود خليل الحصري 2", "ar": "الشيخ محمود خليل الحصري 2", "en": "Sheikh Mahmoud Khalil Al-Hussary 2", "hussary": true, "reciterType": "radio", "url": "https://qurango.net/radio/mahmoud_khalil_alhussary"},
{"category": "reciters", "station": "الشيخ محمود خليل الحصرى 3", "ar": "الشيخ محمود خليل الحصرى 3", "en": "Sheikh Mahmoud Khalil Al-Hussary 3", "hussary": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8018/;*.mp3"},
{"category": "reciters", "station": "الشيخ محمود خليل الحصرى 4", "ar": "الشيخ محمود خليل الحصرى 4", "en": "Sheikh Mahmoud Khalil Al-Hussary 4", "hussary": true, "reciterType": "radio", "url": "https://stream-172.zeno.fm/vsfa9n4g698uv"},
{"category": "reciters", "station": "سورة الفاتحة - الحصري (مرتل)", "ar": "سورة الفاتحة - الحصري (مرتل)", "en": "Surah Al-Fatiha - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - الحصري (مرتل)", "ar": "سورة البقرة - الحصري (مرتل)", "en": "Surah Al-Baqara - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - الحصري (مرتل)", "ar": "سورة آل عمران - الحصري (مرتل)", "en": "Surah Aal-Imran - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/003.mp3"},
{"category": "reciters", "station": "سورة النساء - الحصري (مرتل)", "ar": "سورة النساء - الحصري (مرتل)", "en": "Surah An-Nisa - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - الحصري (مرتل)", "ar": "سورة المائدة - الحصري (مرتل)", "en": "Surah Al-Ma'ida - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - الحصري (مرتل)", "ar": "سورة الأنعام - الحصري (مرتل)", "en": "Surah Al-An'am - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - الحصري (مرتل)", "ar": "سورة الأعراف - الحصري (مرتل)", "en": "Surah Al-A'raf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - الحصري (مرتل)", "ar": "سورة الأنفال - الحصري (مرتل)", "en": "Surah Al-Anfal - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - الحصري (مرتل)", "ar": "سورة التوبة - الحصري (مرتل)", "en": "Surah At-Tawba - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/009.mp3"},
{"category": "reciters", "station": "سورة يونس - الحصري (مرتل)", "ar": "سورة يونس - الحصري (مرتل)", "en": "Surah Yunus - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/010.mp3"},
{"category": "reciters", "station": "سورة هود - الحصري (مرتل)", "ar": "سورة هود - الحصري (مرتل)", "en": "Surah Hud - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - الحصري (مرتل)", "ar": "سورة يوسف - الحصري (مرتل)", "en": "Surah Yusuf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - الحصري (مرتل)", "ar": "سورة الرعد - الحصري (مرتل)", "en": "Surah Ar-Ra'd - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - الحصري (مرتل)", "ar": "سورة إبراهيم - الحصري (مرتل)", "en": "Surah Ibrahim - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - الحصري (مرتل)", "ar": "سورة الحجر - الحصري (مرتل)", "en": "Surah Al-Hijr - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/015.mp3"},
{"category": "reciters", "station": "سورة النحل - الحصري (مرتل)", "ar": "سورة النحل - الحصري (مرتل)", "en": "Surah An-Nahl - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - الحصري (مرتل)", "ar": "سورة الإسراء - الحصري (مرتل)", "en": "Surah Al-Isra - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - الحصري (مرتل)", "ar": "سورة الكهف - الحصري (مرتل)", "en": "Surah Al-Kahf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/018.mp3"},
{"category": "reciters", "station": "سورة مريم - الحصري (مرتل)", "ar": "سورة مريم - الحصري (مرتل)", "en": "Surah Maryam - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/019.mp3"},
{"category": "reciters", "station": "سورة طه - الحصري (مرتل)", "ar": "سورة طه - الحصري (مرتل)", "en": "Surah Taha - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - الحصري (مرتل)", "ar": "سورة الأنبياء - الحصري (مرتل)", "en": "Surah Al-Anbiya - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/021.mp3"},
{"category": "reciters", "station": "سورة الحج - الحصري (مرتل)", "ar": "سورة الحج - الحصري (مرتل)", "en": "Surah Al-Hajj - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - الحصري (مرتل)", "ar": "سورة المؤمنون - الحصري (مرتل)", "en": "Surah Al-Mu'minun - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/023.mp3"},
{"category": "reciters", "station": "سورة النور - الحصري (مرتل)", "ar": "سورة النور - الحصري (مرتل)", "en": "Surah An-Nur - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - الحصري (مرتل)", "ar": "سورة الفرقان - الحصري (مرتل)", "en": "Surah Al-Furqan - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - الحصري (مرتل)", "ar": "سورة الشعراء - الحصري (مرتل)", "en": "Surah Ash-Shu'ara - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/026.mp3"},
{"category": "reciters", "station": "سورة النمل - الحصري (مرتل)", "ar": "سورة النمل - الحصري (مرتل)", "en": "Surah An-Naml - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/027.mp3"},
{"category": "reciters", "station": "سورة القصص - الحصري (مرتل)", "ar": "سورة القصص - الحصري (مرتل)", "en": "Surah Al-Qasas - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - الحصري (مرتل)", "ar": "سورة العنكبوت - الحصري (مرتل)", "en": "Surah Al-Ankabut - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/029.mp3"},
{"category": "reciters", "station": "سورة الروم - الحصري (مرتل)", "ar": "سورة الروم - الحصري (مرتل)", "en": "Surah Ar-Rum - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - الحصري (مرتل)", "ar": "سورة لقمان - الحصري (مرتل)", "en": "Surah Luqman - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - الحصري (مرتل)", "ar": "سورة السجدة - الحصري (مرتل)", "en": "Surah As-Sajda - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - الحصري (مرتل)", "ar": "سورة الأحزاب - الحصري (مرتل)", "en": "Surah Al-Ahzab - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - الحصري (مرتل)", "ar": "سورة سبأ - الحصري (مرتل)", "en": "Surah Saba - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - الحصري (مرتل)", "ar": "سورة فاطر - الحصري (مرتل)", "en": "Surah Fatir - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/035.mp3"},
{"category": "reciters", "station": "سورة يس - الحصري (مرتل)", "ar": "سورة يس - الحصري (مرتل)", "en": "Surah Ya-Sin - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - الحصري (مرتل)", "ar": "سورة الصافات - الحصري (مرتل)", "en": "Surah As-Saffat - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/037.mp3"},
{"category": "reciters", "station": "سورة ص - الحصري (مرتل)", "ar": "سورة ص - الحصري (مرتل)", "en": "Surah Sad - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - الحصري (مرتل)", "ar": "سورة الزمر - الحصري (مرتل)", "en": "Surah Az-Zumar - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/039.mp3"},
{"category": "reciters", "station": "سورة غافر - الحصري (مرتل)", "ar": "سورة غافر - الحصري (مرتل)", "en": "Surah Ghafir - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - الحصري (مرتل)", "ar": "سورة فصلت - الحصري (مرتل)", "en": "Surah Fussilat - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - الحصري (مرتل)", "ar": "سورة الشورى - الحصري (مرتل)", "en": "Surah Ash-Shura - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - الحصري (مرتل)", "ar": "سورة الزخرف - الحصري (مرتل)", "en": "Surah Az-Zukhruf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - الحصري (مرتل)", "ar": "سورة الدخان - الحصري (مرتل)", "en": "Surah Ad-Dukhan - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - الحصري (مرتل)", "ar": "سورة الجاثية - الحصري (مرتل)", "en": "Surah Al-Jathiya - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - الحصري (مرتل)", "ar": "سورة الأحقاف - الحصري (مرتل)", "en": "Surah Al-Ahqaf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/046.mp3"},
{"category": "reciters", "station": "سورة محمد - الحصري (مرتل)", "ar": "سورة محمد - الحصري (مرتل)", "en": "Surah Muhammad - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - الحصري (مرتل)", "ar": "سورة الفتح - الحصري (مرتل)", "en": "Surah Al-Fath - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - الحصري (مرتل)", "ar": "سورة الحجرات - الحصري (مرتل)", "en": "Surah Al-Hujurat - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/049.mp3"},
{"category": "reciters", "station": "سورة ق - الحصري (مرتل)", "ar": "سورة ق - الحصري (مرتل)", "en": "Surah Qaf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - الحصري (مرتل)", "ar": "سورة الذاريات - الحصري (مرتل)", "en": "Surah Adh-Dhariyat - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/051.mp3"},
{"category": "reciters", "station": "سورة الطور - الحصري (مرتل)", "ar": "سورة الطور - الحصري (مرتل)", "en": "Surah At-Tur - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/052.mp3"},
{"category": "reciters", "station": "سورة النجم - الحصري (مرتل)", "ar": "سورة النجم - الحصري (مرتل)", "en": "Surah An-Najm - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/053.mp3"},
{"category": "reciters", "station": "سورة القمر - الحصري (مرتل)", "ar": "سورة القمر - الحصري (مرتل)", "en": "Surah Al-Qamar - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - الحصري (مرتل)", "ar": "سورة الرحمن - الحصري (مرتل)", "en": "Surah Ar-Rahman - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - الحصري (مرتل)", "ar": "سورة الواقعة - الحصري (مرتل)", "en": "Surah Al-Waqi'a - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - الحصري (مرتل)", "ar": "سورة الحديد - الحصري (مرتل)", "en": "Surah Al-Hadid - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - الحصري (مرتل)", "ar": "سورة المجادلة - الحصري (مرتل)", "en": "Surah Al-Mujadila - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - الحصري (مرتل)", "ar": "سورة الحشر - الحصري (مرتل)", "en": "Surah Al-Hashr - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - الحصري (مرتل)", "ar": "سورة الممتحنة - الحصري (مرتل)", "en": "Surah Al-Mumtahana - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/060.mp3"},
{"category": "reciters", "station": "سورة الصف - الحصري (مرتل)", "ar": "سورة الصف - الحصري (مرتل)", "en": "Surah As-Saf - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - الحصري (مرتل)", "ar": "سورة الجمعة - الحصري (مرتل)", "en": "Surah Al-Jumu'a - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - الحصري (مرتل)", "ar": "سورة المنافقون - الحصري (مرتل)", "en": "Surah Al-Munafiqun - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - الحصري (مرتل)", "ar": "سورة التغابن - الحصري (مرتل)", "en": "Surah At-Taghabun - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - الحصري (مرتل)", "ar": "سورة الطلاق - الحصري (مرتل)", "en": "Surah At-Talaq - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - الحصري (مرتل)", "ar": "سورة التحريم - الحصري (مرتل)", "en": "Surah At-Tahrim - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/066.mp3"},
{"category": "reciters", "station": "سورة الملك - الحصري (مرتل)", "ar": "سورة الملك - الحصري (مرتل)", "en": "Surah Al-Mulk - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/067.mp3"},
{"category": "reciters", "station": "سورة القلم - الحصري (مرتل)", "ar": "سورة القلم - الحصري (مرتل)", "en": "Surah Al-Qalam - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - الحصري (مرتل)", "ar": "سورة الحاقة - الحصري (مرتل)", "en": "Surah Al-Haqqa - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - الحصري (مرتل)", "ar": "سورة المعارج - الحصري (مرتل)", "en": "Surah Al-Ma'arij - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/070.mp3"},
{"category": "reciters", "station": "سورة نوح - الحصري (مرتل)", "ar": "سورة نوح - الحصري (مرتل)", "en": "Surah Nuh - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/071.mp3"},
{"category": "reciters", "station": "سورة الجن - الحصري (مرتل)", "ar": "سورة الجن - الحصري (مرتل)", "en": "Surah Al-Jinn - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - الحصري (مرتل)", "ar": "سورة المزمل - الحصري (مرتل)", "en": "Surah Al-Muzzammil - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - الحصري (مرتل)", "ar": "سورة المدثر - الحصري (مرتل)", "en": "Surah Al-Muddaththir - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - الحصري (مرتل)", "ar": "سورة القيامة - الحصري (مرتل)", "en": "Surah Al-Qiyama - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - الحصري (مرتل)", "ar": "سورة الإنسان - الحصري (مرتل)", "en": "Surah Al-Insan - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - الحصري (مرتل)", "ar": "سورة المرسلات - الحصري (مرتل)", "en": "Surah Al-Mursalat - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - الحصري (مرتل)", "ar": "سورة النبأ - الحصري (مرتل)", "en": "Surah An-Naba - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - الحصري (مرتل)", "ar": "سورة النازعات - الحصري (مرتل)", "en": "Surah An-Nazi'at - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/079.mp3"},
{"category": "reciters", "station": "سورة عبس - الحصري (مرتل)", "ar": "سورة عبس - الحصري (مرتل)", "en": "Surah Abasa - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - الحصري (مرتل)", "ar": "سورة التكوير - الحصري (مرتل)", "en": "Surah At-Takwir - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - الحصري (مرتل)", "ar": "سورة الانفطار - الحصري (مرتل)", "en": "Surah Al-Infitar - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - الحصري (مرتل)", "ar": "سورة المطففين - الحصري (مرتل)", "en": "Surah Al-Mutaffifin - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - الحصري (مرتل)", "ar": "سورة الانشقاق - الحصري (مرتل)", "en": "Surah Al-Inshiqaq - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/084.mp3"},
{"category": "reciters", "station": "سورة البروج - الحصري (مرتل)", "ar": "سورة البروج - الحصري (مرتل)", "en": "Surah Al-Buruj - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - الحصري (مرتل)", "ar": "سورة الطارق - الحصري (مرتل)", "en": "Surah At-Tariq - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - الحصري (مرتل)", "ar": "سورة الأعلى - الحصري (مرتل)", "en": "Surah Al-A'la - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - الحصري (مرتل)", "ar": "سورة الغاشية - الحصري (مرتل)", "en": "Surah Al-Ghashiya - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - الحصري (مرتل)", "ar": "سورة الفجر - الحصري (مرتل)", "en": "Surah Al-Fajr - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/089.mp3"},
{"category": "reciters", "station": "سورة البلد - الحصري (مرتل)", "ar": "سورة البلد - الحصري (مرتل)", "en": "Surah Al-Balad - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - الحصري (مرتل)", "ar": "سورة الشمس - الحصري (مرتل)", "en": "Surah Ash-Shams - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/091.mp3"},
{"category": "reciters", "station": "سورة الليل - الحصري (مرتل)", "ar": "سورة الليل - الحصري (مرتل)", "en": "Surah Al-Layl - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - الحصري (مرتل)", "ar": "سورة الضحى - الحصري (مرتل)", "en": "Surah Ad-Duha - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - الحصري (مرتل)", "ar": "سورة الشرح - الحصري (مرتل)", "en": "Surah Ash-Sharh - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/094.mp3"},
{"category": "reciters", "station": "سورة التين - الحصري (مرتل)", "ar": "سورة التين - الحصري (مرتل)", "en": "Surah At-Tin - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/095.mp3"},
{"category": "reciters", "station": "سورة العلق - الحصري (مرتل)", "ar": "سورة العلق - الحصري (مرتل)", "en": "Surah Al-Alaq - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/096.mp3"},
{"category": "reciters", "station": "سورة القدر - الحصري (مرتل)", "ar": "سورة القدر - الحصري (مرتل)", "en": "Surah Al-Qadr - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/097.mp3"},
{"category": "reciters", "station": "سورة البينة - الحصري (مرتل)", "ar": "سورة البينة - الحصري (مرتل)", "en": "Surah Al-Bayyina - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - الحصري (مرتل)", "ar": "سورة الزلزلة - الحصري (مرتل)", "en": "Surah Az-Zalzala - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - الحصري (مرتل)", "ar": "سورة العاديات - الحصري (مرتل)", "en": "Surah Al-Adiyat - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - الحصري (مرتل)", "ar": "سورة القارعة - الحصري (مرتل)", "en": "Surah Al-Qari'a - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - الحصري (مرتل)", "ar": "سورة التكاثر - الحصري (مرتل)", "en": "Surah At-Takathur - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/102.mp3"},
{"category": "reciters", "station": "سورة العصر - الحصري (مرتل)", "ar": "سورة العصر - الحصري (مرتل)", "en": "Surah Al-Asr - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - الحصري (مرتل)", "ar": "سورة الهمزة - الحصري (مرتل)", "en": "Surah Al-Humaza - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - الحصري (مرتل)", "ar": "سورة الفيل - الحصري (مرتل)", "en": "Surah Al-Fil - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/105.mp3"},
{"category": "reciters", "station": "سورة قريش - الحصري (مرتل)", "ar": "سورة قريش - الحصري (مرتل)", "en": "Surah Quraysh - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - الحصري (مرتل)", "ar": "سورة الماعون - الحصري (مرتل)", "en": "Surah Al-Ma'un - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - الحصري (مرتل)", "ar": "سورة الكوثر - الحصري (مرتل)", "en": "Surah Al-Kawthar - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - الحصري (مرتل)", "ar": "سورة الكافرون - الحصري (مرتل)", "en": "Surah Al-Kafirun - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/109.mp3"},
{"category": "reciters", "station": "سورة النصر - الحصري (مرتل)", "ar": "سورة النصر - الحصري (مرتل)", "en": "Surah An-Nasr - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/110.mp3"},
{"category": "reciters", "station": "سورة المسد - الحصري (مرتل)", "ar": "سورة المسد - الحصري (مرتل)", "en": "Surah Al-Masad - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - الحصري (مرتل)", "ar": "سورة الإخلاص - الحصري (مرتل)", "en": "Surah Al-Ikhlas - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - الحصري (مرتل)", "ar": "سورة الفلق - الحصري (مرتل)", "en": "Surah Al-Falaq - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/113.mp3"},
{"category": "reciters", "station": "سورة الناس - الحصري (مرتل)", "ar": "سورة الناس - الحصري (مرتل)", "en": "Surah An-Nas - Al-Hussary (Muratal)", "hussary": true, "hussaryType": "muratal", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/114.mp3"},
{"category": "mojawwad", "station": "الشيخ محمود خليل الحصري (مجود)", "ar": "الشيخ محمود خليل الحصري (مجود)", "en": "Sheikh Mahmoud Khalil Al-Hussary (Mujawwad)", "hussary": true, "reciterType": "radio", "url": "https://backup.qurango.net/radio/mahmoud_khalil_alhussary_mojawwad"},
{"category": "reciters", "station": "سورة الفاتحة - الحصري (مجود)", "ar": "سورة الفاتحة - الحصري (مجود)", "en": "Surah Al-Fatiha - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - الحصري (مجود)", "ar": "سورة البقرة - الحصري (مجود)", "en": "Surah Al-Baqara - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - الحصري (مجود)", "ar": "سورة آل عمران - الحصري (مجود)", "en": "Surah Aal-Imran - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/003.mp3"},
{"category": "reciters", "station": "سورة النساء - الحصري (مجود)", "ar": "سورة النساء - الحصري (مجود)", "en": "Surah An-Nisa - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - الحصري (مجود)", "ar": "سورة المائدة - الحصري (مجود)", "en": "Surah Al-Ma'ida - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - الحصري (مجود)", "ar": "سورة الأنعام - الحصري (مجود)", "en": "Surah Al-An'am - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - الحصري (مجود)", "ar": "سورة الأعراف - الحصري (مجود)", "en": "Surah Al-A'raf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - الحصري (مجود)", "ar": "سورة الأنفال - الحصري (مجود)", "en": "Surah Al-Anfal - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - الحصري (مجود)", "ar": "سورة التوبة - الحصري (مجود)", "en": "Surah At-Tawba - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/009.mp3"},
{"category": "reciters", "station": "سورة يونس - الحصري (مجود)", "ar": "سورة يونس - الحصري (مجود)", "en": "Surah Yunus - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/010.mp3"},
{"category": "reciters", "station": "سورة هود - الحصري (مجود)", "ar": "سورة هود - الحصري (مجود)", "en": "Surah Hud - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - الحصري (مجود)", "ar": "سورة يوسف - الحصري (مجود)", "en": "Surah Yusuf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - الحصري (مجود)", "ar": "سورة الرعد - الحصري (مجود)", "en": "Surah Ar-Ra'd - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - الحصري (مجود)", "ar": "سورة إبراهيم - الحصري (مجود)", "en": "Surah Ibrahim - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - الحصري (مجود)", "ar": "سورة الحجر - الحصري (مجود)", "en": "Surah Al-Hijr - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/015.mp3"},
{"category": "reciters", "station": "سورة النحل - الحصري (مجود)", "ar": "سورة النحل - الحصري (مجود)", "en": "Surah An-Nahl - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - الحصري (مجود)", "ar": "سورة الإسراء - الحصري (مجود)", "en": "Surah Al-Isra - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - الحصري (مجود)", "ar": "سورة الكهف - الحصري (مجود)", "en": "Surah Al-Kahf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/018.mp3"},
{"category": "reciters", "station": "سورة مريم - الحصري (مجود)", "ar": "سورة مريم - الحصري (مجود)", "en": "Surah Maryam - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/019.mp3"},
{"category": "reciters", "station": "سورة طه - الحصري (مجود)", "ar": "سورة طه - الحصري (مجود)", "en": "Surah Taha - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - الحصري (مجود)", "ar": "سورة الأنبياء - الحصري (مجود)", "en": "Surah Al-Anbiya - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/021.mp3"},
{"category": "reciters", "station": "سورة الحج - الحصري (مجود)", "ar": "سورة الحج - الحصري (مجود)", "en": "Surah Al-Hajj - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - الحصري (مجود)", "ar": "سورة المؤمنون - الحصري (مجود)", "en": "Surah Al-Mu'minun - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/023.mp3"},
{"category": "reciters", "station": "سورة النور - الحصري (مجود)", "ar": "سورة النور - الحصري (مجود)", "en": "Surah An-Nur - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - الحصري (مجود)", "ar": "سورة الفرقان - الحصري (مجود)", "en": "Surah Al-Furqan - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - الحصري (مجود)", "ar": "سورة الشعراء - الحصري (مجود)", "en": "Surah Ash-Shu'ara - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/026.mp3"},
{"category": "reciters", "station": "سورة النمل - الحصري (مجود)", "ar": "سورة النمل - الحصري (مجود)", "en": "Surah An-Naml - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/027.mp3"},
{"category": "reciters", "station": "سورة القصص - الحصري (مجود)", "ar": "سورة القصص - الحصري (مجود)", "en": "Surah Al-Qasas - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - الحصري (مجود)", "ar": "سورة العنكبوت - الحصري (مجود)", "en": "Surah Al-Ankabut - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/029.mp3"},
{"category": "reciters", "station": "سورة الروم - الحصري (مجود)", "ar": "سورة الروم - الحصري (مجود)", "en": "Surah Ar-Rum - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - الحصري (مجود)", "ar": "سورة لقمان - الحصري (مجود)", "en": "Surah Luqman - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - الحصري (مجود)", "ar": "سورة السجدة - الحصري (مجود)", "en": "Surah As-Sajda - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - الحصري (مجود)", "ar": "سورة الأحزاب - الحصري (مجود)", "en": "Surah Al-Ahzab - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - الحصري (مجود)", "ar": "سورة سبأ - الحصري (مجود)", "en": "Surah Saba - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - الحصري (مجود)", "ar": "سورة فاطر - الحصري (مجود)", "en": "Surah Fatir - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/035.mp3"},
{"category": "reciters", "station": "سورة يس - الحصري (مجود)", "ar": "سورة يس - الحصري (مجود)", "en": "Surah Ya-Sin - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - الحصري (مجود)", "ar": "سورة الصافات - الحصري (مجود)", "en": "Surah As-Saffat - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/037.mp3"},
{"category": "reciters", "station": "سورة ص - الحصري (مجود)", "ar": "سورة ص - الحصري (مجود)", "en": "Surah Sad - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - الحصري (مجود)", "ar": "سورة الزمر - الحصري (مجود)", "en": "Surah Az-Zumar - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/039.mp3"},
{"category": "reciters", "station": "سورة غافر - الحصري (مجود)", "ar": "سورة غافر - الحصري (مجود)", "en": "Surah Ghafir - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - الحصري (مجود)", "ar": "سورة فصلت - الحصري (مجود)", "en": "Surah Fussilat - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - الحصري (مجود)", "ar": "سورة الشورى - الحصري (مجود)", "en": "Surah Ash-Shura - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - الحصري (مجود)", "ar": "سورة الزخرف - الحصري (مجود)", "en": "Surah Az-Zukhruf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - الحصري (مجود)", "ar": "سورة الدخان - الحصري (مجود)", "en": "Surah Ad-Dukhan - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - الحصري (مجود)", "ar": "سورة الجاثية - الحصري (مجود)", "en": "Surah Al-Jathiya - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - الحصري (مجود)", "ar": "سورة الأحقاف - الحصري (مجود)", "en": "Surah Al-Ahqaf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/046.mp3"},
{"category": "reciters", "station": "سورة محمد - الحصري (مجود)", "ar": "سورة محمد - الحصري (مجود)", "en": "Surah Muhammad - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - الحصري (مجود)", "ar": "سورة الفتح - الحصري (مجود)", "en": "Surah Al-Fath - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - الحصري (مجود)", "ar": "سورة الحجرات - الحصري (مجود)", "en": "Surah Al-Hujurat - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/049.mp3"},
{"category": "reciters", "station": "سورة ق - الحصري (مجود)", "ar": "سورة ق - الحصري (مجود)", "en": "Surah Qaf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - الحصري (مجود)", "ar": "سورة الذاريات - الحصري (مجود)", "en": "Surah Adh-Dhariyat - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/051.mp3"},
{"category": "reciters", "station": "سورة الطور - الحصري (مجود)", "ar": "سورة الطور - الحصري (مجود)", "en": "Surah At-Tur - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/052.mp3"},
{"category": "reciters", "station": "سورة النجم - الحصري (مجود)", "ar": "سورة النجم - الحصري (مجود)", "en": "Surah An-Najm - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/053.mp3"},
{"category": "reciters", "station": "سورة القمر - الحصري (مجود)", "ar": "سورة القمر - الحصري (مجود)", "en": "Surah Al-Qamar - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - الحصري (مجود)", "ar": "سورة الرحمن - الحصري (مجود)", "en": "Surah Ar-Rahman - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - الحصري (مجود)", "ar": "سورة الواقعة - الحصري (مجود)", "en": "Surah Al-Waqi'a - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - الحصري (مجود)", "ar": "سورة الحديد - الحصري (مجود)", "en": "Surah Al-Hadid - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - الحصري (مجود)", "ar": "سورة المجادلة - الحصري (مجود)", "en": "Surah Al-Mujadila - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - الحصري (مجود)", "ar": "سورة الحشر - الحصري (مجود)", "en": "Surah Al-Hashr - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - الحصري (مجود)", "ar": "سورة الممتحنة - الحصري (مجود)", "en": "Surah Al-Mumtahana - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/060.mp3"},
{"category": "reciters", "station": "سورة الصف - الحصري (مجود)", "ar": "سورة الصف - الحصري (مجود)", "en": "Surah As-Saf - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - الحصري (مجود)", "ar": "سورة الجمعة - الحصري (مجود)", "en": "Surah Al-Jumu'a - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - الحصري (مجود)", "ar": "سورة المنافقون - الحصري (مجود)", "en": "Surah Al-Munafiqun - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - الحصري (مجود)", "ar": "سورة التغابن - الحصري (مجود)", "en": "Surah At-Taghabun - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - الحصري (مجود)", "ar": "سورة الطلاق - الحصري (مجود)", "en": "Surah At-Talaq - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - الحصري (مجود)", "ar": "سورة التحريم - الحصري (مجود)", "en": "Surah At-Tahrim - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/066.mp3"},
{"category": "reciters", "station": "سورة الملك - الحصري (مجود)", "ar": "سورة الملك - الحصري (مجود)", "en": "Surah Al-Mulk - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/067.mp3"},
{"category": "reciters", "station": "سورة القلم - الحصري (مجود)", "ar": "سورة القلم - الحصري (مجود)", "en": "Surah Al-Qalam - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - الحصري (مجود)", "ar": "سورة الحاقة - الحصري (مجود)", "en": "Surah Al-Haqqa - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - الحصري (مجود)", "ar": "سورة المعارج - الحصري (مجود)", "en": "Surah Al-Ma'arij - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/070.mp3"},
{"category": "reciters", "station": "سورة نوح - الحصري (مجود)", "ar": "سورة نوح - الحصري (مجود)", "en": "Surah Nuh - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/071.mp3"},
{"category": "reciters", "station": "سورة الجن - الحصري (مجود)", "ar": "سورة الجن - الحصري (مجود)", "en": "Surah Al-Jinn - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - الحصري (مجود)", "ar": "سورة المزمل - الحصري (مجود)", "en": "Surah Al-Muzzammil - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - الحصري (مجود)", "ar": "سورة المدثر - الحصري (مجود)", "en": "Surah Al-Muddaththir - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - الحصري (مجود)", "ar": "سورة القيامة - الحصري (مجود)", "en": "Surah Al-Qiyama - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - الحصري (مجود)", "ar": "سورة الإنسان - الحصري (مجود)", "en": "Surah Al-Insan - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - الحصري (مجود)", "ar": "سورة المرسلات - الحصري (مجود)", "en": "Surah Al-Mursalat - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - الحصري (مجود)", "ar": "سورة النبأ - الحصري (مجود)", "en": "Surah An-Naba - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - الحصري (مجود)", "ar": "سورة النازعات - الحصري (مجود)", "en": "Surah An-Nazi'at - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/079.mp3"},
{"category": "reciters", "station": "سورة عبس - الحصري (مجود)", "ar": "سورة عبس - الحصري (مجود)", "en": "Surah Abasa - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - الحصري (مجود)", "ar": "سورة التكوير - الحصري (مجود)", "en": "Surah At-Takwir - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - الحصري (مجود)", "ar": "سورة الانفطار - الحصري (مجود)", "en": "Surah Al-Infitar - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - الحصري (مجود)", "ar": "سورة المطففين - الحصري (مجود)", "en": "Surah Al-Mutaffifin - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - الحصري (مجود)", "ar": "سورة الانشقاق - الحصري (مجود)", "en": "Surah Al-Inshiqaq - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/084.mp3"},
{"category": "reciters", "station": "سورة البروج - الحصري (مجود)", "ar": "سورة البروج - الحصري (مجود)", "en": "Surah Al-Buruj - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - الحصري (مجود)", "ar": "سورة الطارق - الحصري (مجود)", "en": "Surah At-Tariq - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - الحصري (مجود)", "ar": "سورة الأعلى - الحصري (مجود)", "en": "Surah Al-A'la - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - الحصري (مجود)", "ar": "سورة الغاشية - الحصري (مجود)", "en": "Surah Al-Ghashiya - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - الحصري (مجود)", "ar": "سورة الفجر - الحصري (مجود)", "en": "Surah Al-Fajr - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/089.mp3"},
{"category": "reciters", "station": "سورة البلد - الحصري (مجود)", "ar": "سورة البلد - الحصري (مجود)", "en": "Surah Al-Balad - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - الحصري (مجود)", "ar": "سورة الشمس - الحصري (مجود)", "en": "Surah Ash-Shams - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/091.mp3"},
{"category": "reciters", "station": "سورة الليل - الحصري (مجود)", "ar": "سورة الليل - الحصري (مجود)", "en": "Surah Al-Layl - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - الحصري (مجود)", "ar": "سورة الضحى - الحصري (مجود)", "en": "Surah Ad-Duha - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - الحصري (مجود)", "ar": "سورة الشرح - الحصري (مجود)", "en": "Surah Ash-Sharh - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/094.mp3"},
{"category": "reciters", "station": "سورة التين - الحصري (مجود)", "ar": "سورة التين - الحصري (مجود)", "en": "Surah At-Tin - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/095.mp3"},
{"category": "reciters", "station": "سورة العلق - الحصري (مجود)", "ar": "سورة العلق - الحصري (مجود)", "en": "Surah Al-Alaq - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/096.mp3"},
{"category": "reciters", "station": "سورة القدر - الحصري (مجود)", "ar": "سورة القدر - الحصري (مجود)", "en": "Surah Al-Qadr - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/097.mp3"},
{"category": "reciters", "station": "سورة البينة - الحصري (مجود)", "ar": "سورة البينة - الحصري (مجود)", "en": "Surah Al-Bayyina - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - الحصري (مجود)", "ar": "سورة الزلزلة - الحصري (مجود)", "en": "Surah Az-Zalzala - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - الحصري (مجود)", "ar": "سورة العاديات - الحصري (مجود)", "en": "Surah Al-Adiyat - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - الحصري (مجود)", "ar": "سورة القارعة - الحصري (مجود)", "en": "Surah Al-Qari'a - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - الحصري (مجود)", "ar": "سورة التكاثر - الحصري (مجود)", "en": "Surah At-Takathur - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/102.mp3"},
{"category": "reciters", "station": "سورة العصر - الحصري (مجود)", "ar": "سورة العصر - الحصري (مجود)", "en": "Surah Al-Asr - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - الحصري (مجود)", "ar": "سورة الهمزة - الحصري (مجود)", "en": "Surah Al-Humaza - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - الحصري (مجود)", "ar": "سورة الفيل - الحصري (مجود)", "en": "Surah Al-Fil - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/105.mp3"},
{"category": "reciters", "station": "سورة قريش - الحصري (مجود)", "ar": "سورة قريش - الحصري (مجود)", "en": "Surah Quraysh - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - الحصري (مجود)", "ar": "سورة الماعون - الحصري (مجود)", "en": "Surah Al-Ma'un - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - الحصري (مجود)", "ar": "سورة الكوثر - الحصري (مجود)", "en": "Surah Al-Kawthar - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - الحصري (مجود)", "ar": "سورة الكافرون - الحصري (مجود)", "en": "Surah Al-Kafirun - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/109.mp3"},
{"category": "reciters", "station": "سورة النصر - الحصري (مجود)", "ar": "سورة النصر - الحصري (مجود)", "en": "Surah An-Nasr - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/110.mp3"},
{"category": "reciters", "station": "سورة المسد - الحصري (مجود)", "ar": "سورة المسد - الحصري (مجود)", "en": "Surah Al-Masad - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - الحصري (مجود)", "ar": "سورة الإخلاص - الحصري (مجود)", "en": "Surah Al-Ikhlas - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - الحصري (مجود)", "ar": "سورة الفلق - الحصري (مجود)", "en": "Surah Al-Falaq - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/113.mp3"},
{"category": "reciters", "station": "سورة الناس - الحصري (مجود)", "ar": "سورة الناس - الحصري (مجود)", "en": "Surah An-Nas - Al-Hussary (Mujawwad)", "hussary": true, "hussaryType": "mojawwad", "reciterType": "mp3", "url": "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/114.mp3"},
{"category": "teachers", "station": "المصحف المعلم الشيخ الحصري بالإنجليزية", "ar": "المصحف المعلم الشيخ الحصري بالإنجليزية", "en": "Sheikh Al-Hussary Teaching Quran in English", "hussary": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8092/;*.mp3"},
{"category": "teachers", "station": "المصحف المعلم الشيخ الحصري بالفرنسية", "ar": "المصحف المعلم الشيخ الحصري بالفرنسية", "en": "Sheikh Al-Husari Teaching Quran in French - Al-Hussary", "hussary": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8094/;*.mp3"},
{"category": "teachers", "station": "المصحف المعلم الشيخ الحصري بالإسبانية", "ar": "المصحف المعلم الشيخ الحصري بالإسبانية", "en": "Sheikh Al-Husari Teaching Quran in Spanish - Al-Hussary", "hussary": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8098/;*.mp3"},
{"category": "teachers", "station": "المصحف المعلم الحصري بالإسبانية لهجة دول أمريكا اللاتينية", "ar": "المصحف المعلم الحصري بالإسبانية لهجة دول أمريكا اللاتينية", "en": "Al-Husari Teaching Quran in Spanish - Al-Hussary (Latin America)", "hussary": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8096/;*.mp3"},
{"category": "reciters", "station": "إذاعة الشيخ مصطفى اسماعيل", "ar": "إذاعة الشيخ مصطفى اسماعيل", "en": "Sheikh Mustafa Ismail Radio", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mustafa_ismail"},
{"category": "reciters", "station": "الشيخ مصطفى إسماعيل 2", "ar": "الشيخ مصطفى إسماعيل 2", "en": "Sheikh Mustafa Ismail 2", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8224/;"},
{"category": "reciters", "station": "إذاعة الشيخ محمود علي البنا", "ar": "إذاعة الشيخ محمود علي البنا", "en": "Sheikh Mahmoud Ali Al-Banna Radio", "banna": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mahmoud_ali__albanna"},
{"category": "reciters", "station": "الشيخ محمود علي البنا 2", "ar": "الشيخ محمود علي البنا 2", "en": "Sheikh Mahmoud Ali Al-Banna 2", "banna": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8024/;"},
{"category": "reciters", "station": "سورة الفاتحة - البنا (مرتل)", "ar": "سورة الفاتحة - البنا (مرتل)", "en": "Surah Al-Fatihah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - البنا (مرتل)", "ar": "سورة البقرة - البنا (مرتل)", "en": "Surah Al-Baqarah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - البنا (مرتل)", "ar": "سورة آل عمران - البنا (مرتل)", "en": "Surah Aal Imran - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/003.mp3"},
{"category": "reciters", "station": "سورة النساء - البنا (مرتل)", "ar": "سورة النساء - البنا (مرتل)", "en": "Surah An-Nisa - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - البنا (مرتل)", "ar": "سورة المائدة - البنا (مرتل)", "en": "Surah Al-Ma'idah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - البنا (مرتل)", "ar": "سورة الأنعام - البنا (مرتل)", "en": "Surah Al-An'am - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - البنا (مرتل)", "ar": "سورة الأعراف - البنا (مرتل)", "en": "Surah Al-A'raf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - البنا (مرتل)", "ar": "سورة الأنفال - البنا (مرتل)", "en": "Surah Al-Anfal - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - البنا (مرتل)", "ar": "سورة التوبة - البنا (مرتل)", "en": "Surah At-Tawbah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/009.mp3"},
{"category": "reciters", "station": "سورة يونس - البنا (مرتل)", "ar": "سورة يونس - البنا (مرتل)", "en": "Surah Yunus - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/010.mp3"},
{"category": "reciters", "station": "سورة هود - البنا (مرتل)", "ar": "سورة هود - البنا (مرتل)", "en": "Surah Hud - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - البنا (مرتل)", "ar": "سورة يوسف - البنا (مرتل)", "en": "Surah Yusuf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - البنا (مرتل)", "ar": "سورة الرعد - البنا (مرتل)", "en": "Surah Ar-Ra'd - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - البنا (مرتل)", "ar": "سورة إبراهيم - البنا (مرتل)", "en": "Surah Ibrahim - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - البنا (مرتل)", "ar": "سورة الحجر - البنا (مرتل)", "en": "Surah Al-Hijr - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/015.mp3"},
{"category": "reciters", "station": "سورة النحل - البنا (مرتل)", "ar": "سورة النحل - البنا (مرتل)", "en": "Surah An-Nahl - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - البنا (مرتل)", "ar": "سورة الإسراء - البنا (مرتل)", "en": "Surah Al-Isra - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - البنا (مرتل)", "ar": "سورة الكهف - البنا (مرتل)", "en": "Surah Al-Kahf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/018.mp3"},
{"category": "reciters", "station": "سورة مريم - البنا (مرتل)", "ar": "سورة مريم - البنا (مرتل)", "en": "Surah Maryam - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/019.mp3"},
{"category": "reciters", "station": "سورة طه - البنا (مرتل)", "ar": "سورة طه - البنا (مرتل)", "en": "Surah Ta-Ha - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - البنا (مرتل)", "ar": "سورة الأنبياء - البنا (مرتل)", "en": "Surah Al-Anbiya - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/021.mp3"},
{"category": "reciters", "station": "سورة الحج - البنا (مرتل)", "ar": "سورة الحج - البنا (مرتل)", "en": "Surah Al-Hajj - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - البنا (مرتل)", "ar": "سورة المؤمنون - البنا (مرتل)", "en": "Surah Al-Mu'minun - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/023.mp3"},
{"category": "reciters", "station": "سورة النور - البنا (مرتل)", "ar": "سورة النور - البنا (مرتل)", "en": "Surah An-Nur - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - البنا (مرتل)", "ar": "سورة الفرقان - البنا (مرتل)", "en": "Surah Al-Furqan - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - البنا (مرتل)", "ar": "سورة الشعراء - البنا (مرتل)", "en": "Surah Ash-Shu'ara - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/026.mp3"},
{"category": "reciters", "station": "سورة النمل - البنا (مرتل)", "ar": "سورة النمل - البنا (مرتل)", "en": "Surah An-Naml - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/027.mp3"},
{"category": "reciters", "station": "سورة القصص - البنا (مرتل)", "ar": "سورة القصص - البنا (مرتل)", "en": "Surah Al-Qasas - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - البنا (مرتل)", "ar": "سورة العنكبوت - البنا (مرتل)", "en": "Surah Al-'Ankabut - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/029.mp3"},
{"category": "reciters", "station": "سورة الروم - البنا (مرتل)", "ar": "سورة الروم - البنا (مرتل)", "en": "Surah Ar-Rum - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - البنا (مرتل)", "ar": "سورة لقمان - البنا (مرتل)", "en": "Surah Luqman - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - البنا (مرتل)", "ar": "سورة السجدة - البنا (مرتل)", "en": "Surah As-Sajdah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - البنا (مرتل)", "ar": "سورة الأحزاب - البنا (مرتل)", "en": "Surah Al-Ahzab - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - البنا (مرتل)", "ar": "سورة سبأ - البنا (مرتل)", "en": "Surah Saba - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - البنا (مرتل)", "ar": "سورة فاطر - البنا (مرتل)", "en": "Surah Fatir - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/035.mp3"},
{"category": "reciters", "station": "سورة يس - البنا (مرتل)", "ar": "سورة يس - البنا (مرتل)", "en": "Surah Ya-Sin - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - البنا (مرتل)", "ar": "سورة الصافات - البنا (مرتل)", "en": "Surah As-Saffat - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/037.mp3"},
{"category": "reciters", "station": "سورة ص - البنا (مرتل)", "ar": "سورة ص - البنا (مرتل)", "en": "Surah Sad - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - البنا (مرتل)", "ar": "سورة الزمر - البنا (مرتل)", "en": "Surah Az-Zumar - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/039.mp3"},
{"category": "reciters", "station": "سورة غافر - البنا (مرتل)", "ar": "سورة غافر - البنا (مرتل)", "en": "Surah Ghafir - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - البنا (مرتل)", "ar": "سورة فصلت - البنا (مرتل)", "en": "Surah Fussilat - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - البنا (مرتل)", "ar": "سورة الشورى - البنا (مرتل)", "en": "Surah Ash-Shura - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - البنا (مرتل)", "ar": "سورة الزخرف - البنا (مرتل)", "en": "Surah Az-Zukhruf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - البنا (مرتل)", "ar": "سورة الدخان - البنا (مرتل)", "en": "Surah Ad-Dukhan - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - البنا (مرتل)", "ar": "سورة الجاثية - البنا (مرتل)", "en": "Surah Al-Jathiyah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - البنا (مرتل)", "ar": "سورة الأحقاف - البنا (مرتل)", "en": "Surah Al-Ahqaf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/046.mp3"},
{"category": "reciters", "station": "سورة محمد - البنا (مرتل)", "ar": "سورة محمد - البنا (مرتل)", "en": "Surah Muhammad - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - البنا (مرتل)", "ar": "سورة الفتح - البنا (مرتل)", "en": "Surah Al-Fath - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - البنا (مرتل)", "ar": "سورة الحجرات - البنا (مرتل)", "en": "Surah Al-Hujurat - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/049.mp3"},
{"category": "reciters", "station": "سورة ق - البنا (مرتل)", "ar": "سورة ق - البنا (مرتل)", "en": "Surah Qaf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - البنا (مرتل)", "ar": "سورة الذاريات - البنا (مرتل)", "en": "Surah Adh-Dhariyat - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/051.mp3"},
{"category": "reciters", "station": "سورة الطور - البنا (مرتل)", "ar": "سورة الطور - البنا (مرتل)", "en": "Surah At-Tur - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/052.mp3"},
{"category": "reciters", "station": "سورة النجم - البنا (مرتل)", "ar": "سورة النجم - البنا (مرتل)", "en": "Surah An-Najm - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/053.mp3"},
{"category": "reciters", "station": "سورة القمر - البنا (مرتل)", "ar": "سورة القمر - البنا (مرتل)", "en": "Surah Al-Qamar - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - البنا (مرتل)", "ar": "سورة الرحمن - البنا (مرتل)", "en": "Surah Ar-Rahman - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - البنا (مرتل)", "ar": "سورة الواقعة - البنا (مرتل)", "en": "Surah Al-Waqi'ah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - البنا (مرتل)", "ar": "سورة الحديد - البنا (مرتل)", "en": "Surah Al-Hadid - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - البنا (مرتل)", "ar": "سورة المجادلة - البنا (مرتل)", "en": "Surah Al-Mujadila - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - البنا (مرتل)", "ar": "سورة الحشر - البنا (مرتل)", "en": "Surah Al-Hashr - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - البنا (مرتل)", "ar": "سورة الممتحنة - البنا (مرتل)", "en": "Surah Al-Mumtahanah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/060.mp3"},
{"category": "reciters", "station": "سورة الصف - البنا (مرتل)", "ar": "سورة الصف - البنا (مرتل)", "en": "Surah As-Saf - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - البنا (مرتل)", "ar": "سورة الجمعة - البنا (مرتل)", "en": "Surah Al-Jumu'ah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - البنا (مرتل)", "ar": "سورة المنافقون - البنا (مرتل)", "en": "Surah Al-Munafiqun - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - البنا (مرتل)", "ar": "سورة التغابن - البنا (مرتل)", "en": "Surah At-Taghabun - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - البنا (مرتل)", "ar": "سورة الطلاق - البنا (مرتل)", "en": "Surah At-Talaq - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - البنا (مرتل)", "ar": "سورة التحريم - البنا (مرتل)", "en": "Surah At-Tahrim - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/066.mp3"},
{"category": "reciters", "station": "سورة الملك - البنا (مرتل)", "ar": "سورة الملك - البنا (مرتل)", "en": "Surah Al-Mulk - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/067.mp3"},
{"category": "reciters", "station": "سورة القلم - البنا (مرتل)", "ar": "سورة القلم - البنا (مرتل)", "en": "Surah Al-Qalam - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - البنا (مرتل)", "ar": "سورة الحاقة - البنا (مرتل)", "en": "Surah Al-Haqqah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - البنا (مرتل)", "ar": "سورة المعارج - البنا (مرتل)", "en": "Surah Al-Ma'arij - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/070.mp3"},
{"category": "reciters", "station": "سورة نوح - البنا (مرتل)", "ar": "سورة نوح - البنا (مرتل)", "en": "Surah Nuh - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/071.mp3"},
{"category": "reciters", "station": "سورة الجن - البنا (مرتل)", "ar": "سورة الجن - البنا (مرتل)", "en": "Surah Al-Jinn - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - البنا (مرتل)", "ar": "سورة المزمل - البنا (مرتل)", "en": "Surah Al-Muzzammil - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - البنا (مرتل)", "ar": "سورة المدثر - البنا (مرتل)", "en": "Surah Al-Muddaththir - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - البنا (مرتل)", "ar": "سورة القيامة - البنا (مرتل)", "en": "Surah Al-Qiyamah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - البنا (مرتل)", "ar": "سورة الإنسان - البنا (مرتل)", "en": "Surah Al-Insan - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - البنا (مرتل)", "ar": "سورة المرسلات - البنا (مرتل)", "en": "Surah Al-Mursalat - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - البنا (مرتل)", "ar": "سورة النبأ - البنا (مرتل)", "en": "Surah An-Naba - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - البنا (مرتل)", "ar": "سورة النازعات - البنا (مرتل)", "en": "Surah An-Nazi'at - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/079.mp3"},
{"category": "reciters", "station": "سورة عبس - البنا (مرتل)", "ar": "سورة عبس - البنا (مرتل)", "en": "Surah Abasa - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - البنا (مرتل)", "ar": "سورة التكوير - البنا (مرتل)", "en": "Surah At-Takwir - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - البنا (مرتل)", "ar": "سورة الانفطار - البنا (مرتل)", "en": "Surah Al-Infitar - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - البنا (مرتل)", "ar": "سورة المطففين - البنا (مرتل)", "en": "Surah Al-Mutaffifin - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - البنا (مرتل)", "ar": "سورة الانشقاق - البنا (مرتل)", "en": "Surah Al-Inshiqaq - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/084.mp3"},
{"category": "reciters", "station": "سورة البروج - البنا (مرتل)", "ar": "سورة البروج - البنا (مرتل)", "en": "Surah Al-Buruj - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - البنا (مرتل)", "ar": "سورة الطارق - البنا (مرتل)", "en": "Surah At-Tariq - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - البنا (مرتل)", "ar": "سورة الأعلى - البنا (مرتل)", "en": "Surah Al-A'la - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - البنا (مرتل)", "ar": "سورة الغاشية - البنا (مرتل)", "en": "Surah Al-Ghashiyah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - البنا (مرتل)", "ar": "سورة الفجر - البنا (مرتل)", "en": "Surah Al-Fajr - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/089.mp3"},
{"category": "reciters", "station": "سورة البلد - البنا (مرتل)", "ar": "سورة البلد - البنا (مرتل)", "en": "Surah Al-Balad - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - البنا (مرتل)", "ar": "سورة الشمس - البنا (مرتل)", "en": "Surah Ash-Shams - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/091.mp3"},
{"category": "reciters", "station": "سورة الليل - البنا (مرتل)", "ar": "سورة الليل - البنا (مرتل)", "en": "Surah Al-Layl - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - البنا (مرتل)", "ar": "سورة الضحى - البنا (مرتل)", "en": "Surah Ad-Duha - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - البنا (مرتل)", "ar": "سورة الشرح - البنا (مرتل)", "en": "Surah Ash-Sharh - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/094.mp3"},
{"category": "reciters", "station": "سورة التين - البنا (مرتل)", "ar": "سورة التين - البنا (مرتل)", "en": "Surah At-Tin - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/095.mp3"},
{"category": "reciters", "station": "سورة العلق - البنا (مرتل)", "ar": "سورة العلق - البنا (مرتل)", "en": "Surah Al-'Alaq - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/096.mp3"},
{"category": "reciters", "station": "سورة القدر - البنا (مرتل)", "ar": "سورة القدر - البنا (مرتل)", "en": "Surah Al-Qadr - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/097.mp3"},
{"category": "reciters", "station": "سورة البينة - البنا (مرتل)", "ar": "سورة البينة - البنا (مرتل)", "en": "Surah Al-Bayyinah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - البنا (مرتل)", "ar": "سورة الزلزلة - البنا (مرتل)", "en": "Surah Az-Zalzalah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - البنا (مرتل)", "ar": "سورة العاديات - البنا (مرتل)", "en": "Surah Al-'Adiyat - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - البنا (مرتل)", "ar": "سورة القارعة - البنا (مرتل)", "en": "Surah Al-Qari'ah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - البنا (مرتل)", "ar": "سورة التكاثر - البنا (مرتل)", "en": "Surah At-Takathur - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/102.mp3"},
{"category": "reciters", "station": "سورة العصر - البنا (مرتل)", "ar": "سورة العصر - البنا (مرتل)", "en": "Surah Al-'Asr - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - البنا (مرتل)", "ar": "سورة الهمزة - البنا (مرتل)", "en": "Surah Al-Humazah - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - البنا (مرتل)", "ar": "سورة الفيل - البنا (مرتل)", "en": "Surah Al-Fil - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/105.mp3"},
{"category": "reciters", "station": "سورة قريش - البنا (مرتل)", "ar": "سورة قريش - البنا (مرتل)", "en": "Surah Quraysh - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - البنا (مرتل)", "ar": "سورة الماعون - البنا (مرتل)", "en": "Surah Al-Ma'un - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - البنا (مرتل)", "ar": "سورة الكوثر - البنا (مرتل)", "en": "Surah Al-Kawthar - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - البنا (مرتل)", "ar": "سورة الكافرون - البنا (مرتل)", "en": "Surah Al-Kafirun - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/109.mp3"},
{"category": "reciters", "station": "سورة النصر - البنا (مرتل)", "ar": "سورة النصر - البنا (مرتل)", "en": "Surah An-Nasr - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/110.mp3"},
{"category": "reciters", "station": "سورة المسد - البنا (مرتل)", "ar": "سورة المسد - البنا (مرتل)", "en": "Surah Al-Masad - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - البنا (مرتل)", "ar": "سورة الإخلاص - البنا (مرتل)", "en": "Surah Al-Ikhlas - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - البنا (مرتل)", "ar": "سورة الفلق - البنا (مرتل)", "en": "Surah Al-Falaq - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/113.mp3"},
{"category": "reciters", "station": "سورة الناس - البنا (مرتل)", "ar": "سورة الناس - البنا (مرتل)", "en": "Surah An-Nas - Al-Banna (Muratal)", "banna": true, "reciterType": "mp3", "bannaType": "muratal", "url": "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/114.mp3"},
{"category": "reciters", "station": "سورة الفاتحة - البنا (مجود)", "ar": "سورة الفاتحة - البنا (مجود)", "en": "Surah Al-Fatihah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/001.mp3"},
{"category": "reciters", "station": "سورة البقرة - البنا (مجود)", "ar": "سورة البقرة - البنا (مجود)", "en": "Surah Al-Baqarah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/002.mp3"},
{"category": "reciters", "station": "سورة آل عمران - البنا (مجود)", "ar": "سورة آل عمران - البنا (مجود)", "en": "Surah Aal Imran - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/003.mp3"},
{"category": "reciters", "station": "سورة النساء - البنا (مجود)", "ar": "سورة النساء - البنا (مجود)", "en": "Surah An-Nisa - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/004.mp3"},
{"category": "reciters", "station": "سورة المائدة - البنا (مجود)", "ar": "سورة المائدة - البنا (مجود)", "en": "Surah Al-Ma'idah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/005.mp3"},
{"category": "reciters", "station": "سورة الأنعام - البنا (مجود)", "ar": "سورة الأنعام - البنا (مجود)", "en": "Surah Al-An'am - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/006.mp3"},
{"category": "reciters", "station": "سورة الأعراف - البنا (مجود)", "ar": "سورة الأعراف - البنا (مجود)", "en": "Surah Al-A'raf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/007.mp3"},
{"category": "reciters", "station": "سورة الأنفال - البنا (مجود)", "ar": "سورة الأنفال - البنا (مجود)", "en": "Surah Al-Anfal - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/008.mp3"},
{"category": "reciters", "station": "سورة التوبة - البنا (مجود)", "ar": "سورة التوبة - البنا (مجود)", "en": "Surah At-Tawbah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/009.mp3"},
{"category": "reciters", "station": "سورة يونس - البنا (مجود)", "ar": "سورة يونس - البنا (مجود)", "en": "Surah Yunus - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/010.mp3"},
{"category": "reciters", "station": "سورة هود - البنا (مجود)", "ar": "سورة هود - البنا (مجود)", "en": "Surah Hud - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/011.mp3"},
{"category": "reciters", "station": "سورة يوسف - البنا (مجود)", "ar": "سورة يوسف - البنا (مجود)", "en": "Surah Yusuf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/012.mp3"},
{"category": "reciters", "station": "سورة الرعد - البنا (مجود)", "ar": "سورة الرعد - البنا (مجود)", "en": "Surah Ar-Ra'd - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/013.mp3"},
{"category": "reciters", "station": "سورة إبراهيم - البنا (مجود)", "ar": "سورة إبراهيم - البنا (مجود)", "en": "Surah Ibrahim - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/014.mp3"},
{"category": "reciters", "station": "سورة الحجر - البنا (مجود)", "ar": "سورة الحجر - البنا (مجود)", "en": "Surah Al-Hijr - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/015.mp3"},
{"category": "reciters", "station": "سورة النحل - البنا (مجود)", "ar": "سورة النحل - البنا (مجود)", "en": "Surah An-Nahl - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/016.mp3"},
{"category": "reciters", "station": "سورة الإسراء - البنا (مجود)", "ar": "سورة الإسراء - البنا (مجود)", "en": "Surah Al-Isra - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/017.mp3"},
{"category": "reciters", "station": "سورة الكهف - البنا (مجود)", "ar": "سورة الكهف - البنا (مجود)", "en": "Surah Al-Kahf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/018.mp3"},
{"category": "reciters", "station": "سورة مريم - البنا (مجود)", "ar": "سورة مريم - البنا (مجود)", "en": "Surah Maryam - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/019.mp3"},
{"category": "reciters", "station": "سورة طه - البنا (مجود)", "ar": "سورة طه - البنا (مجود)", "en": "Surah Ta-Ha - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/020.mp3"},
{"category": "reciters", "station": "سورة الأنبياء - البنا (مجود)", "ar": "سورة الأنبياء - البنا (مجود)", "en": "Surah Al-Anbiya - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/021.mp3"},
{"category": "reciters", "station": "سورة الحج - البنا (مجود)", "ar": "سورة الحج - البنا (مجود)", "en": "Surah Al-Hajj - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/022.mp3"},
{"category": "reciters", "station": "سورة المؤمنون - البنا (مجود)", "ar": "سورة المؤمنون - البنا (مجود)", "en": "Surah Al-Mu'minun - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/023.mp3"},
{"category": "reciters", "station": "سورة النور - البنا (مجود)", "ar": "سورة النور - البنا (مجود)", "en": "Surah An-Nur - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/024.mp3"},
{"category": "reciters", "station": "سورة الفرقان - البنا (مجود)", "ar": "سورة الفرقان - البنا (مجود)", "en": "Surah Al-Furqan - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/025.mp3"},
{"category": "reciters", "station": "سورة الشعراء - البنا (مجود)", "ar": "سورة الشعراء - البنا (مجود)", "en": "Surah Ash-Shu'ara - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/026.mp3"},
{"category": "reciters", "station": "سورة النمل - البنا (مجود)", "ar": "سورة النمل - البنا (مجود)", "en": "Surah An-Naml - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/027.mp3"},
{"category": "reciters", "station": "سورة القصص - البنا (مجود)", "ar": "سورة القصص - البنا (مجود)", "en": "Surah Al-Qasas - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/028.mp3"},
{"category": "reciters", "station": "سورة العنكبوت - البنا (مجود)", "ar": "سورة العنكبوت - البنا (مجود)", "en": "Surah Al-'Ankabut - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/029.mp3"},
{"category": "reciters", "station": "سورة الروم - البنا (مجود)", "ar": "سورة الروم - البنا (مجود)", "en": "Surah Ar-Rum - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/030.mp3"},
{"category": "reciters", "station": "سورة لقمان - البنا (مجود)", "ar": "سورة لقمان - البنا (مجود)", "en": "Surah Luqman - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/031.mp3"},
{"category": "reciters", "station": "سورة السجدة - البنا (مجود)", "ar": "سورة السجدة - البنا (مجود)", "en": "Surah As-Sajdah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/032.mp3"},
{"category": "reciters", "station": "سورة الأحزاب - البنا (مجود)", "ar": "سورة الأحزاب - البنا (مجود)", "en": "Surah Al-Ahzab - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/033.mp3"},
{"category": "reciters", "station": "سورة سبأ - البنا (مجود)", "ar": "سورة سبأ - البنا (مجود)", "en": "Surah Saba - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/034.mp3"},
{"category": "reciters", "station": "سورة فاطر - البنا (مجود)", "ar": "سورة فاطر - البنا (مجود)", "en": "Surah Fatir - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/035.mp3"},
{"category": "reciters", "station": "سورة يس - البنا (مجود)", "ar": "سورة يس - البنا (مجود)", "en": "Surah Ya-Sin - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/036.mp3"},
{"category": "reciters", "station": "سورة الصافات - البنا (مجود)", "ar": "سورة الصافات - البنا (مجود)", "en": "Surah As-Saffat - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/037.mp3"},
{"category": "reciters", "station": "سورة ص - البنا (مجود)", "ar": "سورة ص - البنا (مجود)", "en": "Surah Sad - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/038.mp3"},
{"category": "reciters", "station": "سورة الزمر - البنا (مجود)", "ar": "سورة الزمر - البنا (مجود)", "en": "Surah Az-Zumar - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/039.mp3"},
{"category": "reciters", "station": "سورة غافر - البنا (مجود)", "ar": "سورة غافر - البنا (مجود)", "en": "Surah Ghafir - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/040.mp3"},
{"category": "reciters", "station": "سورة فصلت - البنا (مجود)", "ar": "سورة فصلت - البنا (مجود)", "en": "Surah Fussilat - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/041.mp3"},
{"category": "reciters", "station": "سورة الشورى - البنا (مجود)", "ar": "سورة الشورى - البنا (مجود)", "en": "Surah Ash-Shura - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/042.mp3"},
{"category": "reciters", "station": "سورة الزخرف - البنا (مجود)", "ar": "سورة الزخرف - البنا (مجود)", "en": "Surah Az-Zukhruf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/043.mp3"},
{"category": "reciters", "station": "سورة الدخان - البنا (مجود)", "ar": "سورة الدخان - البنا (مجود)", "en": "Surah Ad-Dukhan - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/044.mp3"},
{"category": "reciters", "station": "سورة الجاثية - البنا (مجود)", "ar": "سورة الجاثية - البنا (مجود)", "en": "Surah Al-Jathiyah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/045.mp3"},
{"category": "reciters", "station": "سورة الأحقاف - البنا (مجود)", "ar": "سورة الأحقاف - البنا (مجود)", "en": "Surah Al-Ahqaf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/046.mp3"},
{"category": "reciters", "station": "سورة محمد - البنا (مجود)", "ar": "سورة محمد - البنا (مجود)", "en": "Surah Muhammad - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/047.mp3"},
{"category": "reciters", "station": "سورة الفتح - البنا (مجود)", "ar": "سورة الفتح - البنا (مجود)", "en": "Surah Al-Fath - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/048.mp3"},
{"category": "reciters", "station": "سورة الحجرات - البنا (مجود)", "ar": "سورة الحجرات - البنا (مجود)", "en": "Surah Al-Hujurat - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/049.mp3"},
{"category": "reciters", "station": "سورة ق - البنا (مجود)", "ar": "سورة ق - البنا (مجود)", "en": "Surah Qaf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/050.mp3"},
{"category": "reciters", "station": "سورة الذاريات - البنا (مجود)", "ar": "سورة الذاريات - البنا (مجود)", "en": "Surah Adh-Dhariyat - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/051.mp3"},
{"category": "reciters", "station": "سورة الطور - البنا (مجود)", "ar": "سورة الطور - البنا (مجود)", "en": "Surah At-Tur - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/052.mp3"},
{"category": "reciters", "station": "سورة النجم - البنا (مجود)", "ar": "سورة النجم - البنا (مجود)", "en": "Surah An-Najm - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/053.mp3"},
{"category": "reciters", "station": "سورة القمر - البنا (مجود)", "ar": "سورة القمر - البنا (مجود)", "en": "Surah Al-Qamar - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/054.mp3"},
{"category": "reciters", "station": "سورة الرحمن - البنا (مجود)", "ar": "سورة الرحمن - البنا (مجود)", "en": "Surah Ar-Rahman - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/055.mp3"},
{"category": "reciters", "station": "سورة الواقعة - البنا (مجود)", "ar": "سورة الواقعة - البنا (مجود)", "en": "Surah Al-Waqi'ah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/056.mp3"},
{"category": "reciters", "station": "سورة الحديد - البنا (مجود)", "ar": "سورة الحديد - البنا (مجود)", "en": "Surah Al-Hadid - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/057.mp3"},
{"category": "reciters", "station": "سورة المجادلة - البنا (مجود)", "ar": "سورة المجادلة - البنا (مجود)", "en": "Surah Al-Mujadila - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/058.mp3"},
{"category": "reciters", "station": "سورة الحشر - البنا (مجود)", "ar": "سورة الحشر - البنا (مجود)", "en": "Surah Al-Hashr - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/059.mp3"},
{"category": "reciters", "station": "سورة الممتحنة - البنا (مجود)", "ar": "سورة الممتحنة - البنا (مجود)", "en": "Surah Al-Mumtahanah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/060.mp3"},
{"category": "reciters", "station": "سورة الصف - البنا (مجود)", "ar": "سورة الصف - البنا (مجود)", "en": "Surah As-Saf - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/061.mp3"},
{"category": "reciters", "station": "سورة الجمعة - البنا (مجود)", "ar": "سورة الجمعة - البنا (مجود)", "en": "Surah Al-Jumu'ah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/062.mp3"},
{"category": "reciters", "station": "سورة المنافقون - البنا (مجود)", "ar": "سورة المنافقون - البنا (مجود)", "en": "Surah Al-Munafiqun - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/063.mp3"},
{"category": "reciters", "station": "سورة التغابن - البنا (مجود)", "ar": "سورة التغابن - البنا (مجود)", "en": "Surah At-Taghabun - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/064.mp3"},
{"category": "reciters", "station": "سورة الطلاق - البنا (مجود)", "ar": "سورة الطلاق - البنا (مجود)", "en": "Surah At-Talaq - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/065.mp3"},
{"category": "reciters", "station": "سورة التحريم - البنا (مجود)", "ar": "سورة التحريم - البنا (مجود)", "en": "Surah At-Tahrim - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/066.mp3"},
{"category": "reciters", "station": "سورة الملك - البنا (مجود)", "ar": "سورة الملك - البنا (مجود)", "en": "Surah Al-Mulk - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/067.mp3"},
{"category": "reciters", "station": "سورة القلم - البنا (مجود)", "ar": "سورة القلم - البنا (مجود)", "en": "Surah Al-Qalam - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/068.mp3"},
{"category": "reciters", "station": "سورة الحاقة - البنا (مجود)", "ar": "سورة الحاقة - البنا (مجود)", "en": "Surah Al-Haqqah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/069.mp3"},
{"category": "reciters", "station": "سورة المعارج - البنا (مجود)", "ar": "سورة المعارج - البنا (مجود)", "en": "Surah Al-Ma'arij - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/070.mp3"},
{"category": "reciters", "station": "سورة نوح - البنا (مجود)", "ar": "سورة نوح - البنا (مجود)", "en": "Surah Nuh - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/071.mp3"},
{"category": "reciters", "station": "سورة الجن - البنا (مجود)", "ar": "سورة الجن - البنا (مجود)", "en": "Surah Al-Jinn - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/072.mp3"},
{"category": "reciters", "station": "سورة المزمل - البنا (مجود)", "ar": "سورة المزمل - البنا (مجود)", "en": "Surah Al-Muzzammil - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/073.mp3"},
{"category": "reciters", "station": "سورة المدثر - البنا (مجود)", "ar": "سورة المدثر - البنا (مجود)", "en": "Surah Al-Muddaththir - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/074.mp3"},
{"category": "reciters", "station": "سورة القيامة - البنا (مجود)", "ar": "سورة القيامة - البنا (مجود)", "en": "Surah Al-Qiyamah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/075.mp3"},
{"category": "reciters", "station": "سورة الإنسان - البنا (مجود)", "ar": "سورة الإنسان - البنا (مجود)", "en": "Surah Al-Insan - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/076.mp3"},
{"category": "reciters", "station": "سورة المرسلات - البنا (مجود)", "ar": "سورة المرسلات - البنا (مجود)", "en": "Surah Al-Mursalat - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/077.mp3"},
{"category": "reciters", "station": "سورة النبأ - البنا (مجود)", "ar": "سورة النبأ - البنا (مجود)", "en": "Surah An-Naba - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/078.mp3"},
{"category": "reciters", "station": "سورة النازعات - البنا (مجود)", "ar": "سورة النازعات - البنا (مجود)", "en": "Surah An-Nazi'at - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/079.mp3"},
{"category": "reciters", "station": "سورة عبس - البنا (مجود)", "ar": "سورة عبس - البنا (مجود)", "en": "Surah Abasa - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/080.mp3"},
{"category": "reciters", "station": "سورة التكوير - البنا (مجود)", "ar": "سورة التكوير - البنا (مجود)", "en": "Surah At-Takwir - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/081.mp3"},
{"category": "reciters", "station": "سورة الانفطار - البنا (مجود)", "ar": "سورة الانفطار - البنا (مجود)", "en": "Surah Al-Infitar - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/082.mp3"},
{"category": "reciters", "station": "سورة المطففين - البنا (مجود)", "ar": "سورة المطففين - البنا (مجود)", "en": "Surah Al-Mutaffifin - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/083.mp3"},
{"category": "reciters", "station": "سورة الانشقاق - البنا (مجود)", "ar": "سورة الانشقاق - البنا (مجود)", "en": "Surah Al-Inshiqaq - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/084.mp3"},
{"category": "reciters", "station": "سورة البروج - البنا (مجود)", "ar": "سورة البروج - البنا (مجود)", "en": "Surah Al-Buruj - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/085.mp3"},
{"category": "reciters", "station": "سورة الطارق - البنا (مجود)", "ar": "سورة الطارق - البنا (مجود)", "en": "Surah At-Tariq - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/086.mp3"},
{"category": "reciters", "station": "سورة الأعلى - البنا (مجود)", "ar": "سورة الأعلى - البنا (مجود)", "en": "Surah Al-A'la - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/087.mp3"},
{"category": "reciters", "station": "سورة الغاشية - البنا (مجود)", "ar": "سورة الغاشية - البنا (مجود)", "en": "Surah Al-Ghashiyah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/088.mp3"},
{"category": "reciters", "station": "سورة الفجر - البنا (مجود)", "ar": "سورة الفجر - البنا (مجود)", "en": "Surah Al-Fajr - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/089.mp3"},
{"category": "reciters", "station": "سورة البلد - البنا (مجود)", "ar": "سورة البلد - البنا (مجود)", "en": "Surah Al-Balad - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/090.mp3"},
{"category": "reciters", "station": "سورة الشمس - البنا (مجود)", "ar": "سورة الشمس - البنا (مجود)", "en": "Surah Ash-Shams - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/091.mp3"},
{"category": "reciters", "station": "سورة الليل - البنا (مجود)", "ar": "سورة الليل - البنا (مجود)", "en": "Surah Al-Layl - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/092.mp3"},
{"category": "reciters", "station": "سورة الضحى - البنا (مجود)", "ar": "سورة الضحى - البنا (مجود)", "en": "Surah Ad-Duha - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/093.mp3"},
{"category": "reciters", "station": "سورة الشرح - البنا (مجود)", "ar": "سورة الشرح - البنا (مجود)", "en": "Surah Ash-Sharh - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/094.mp3"},
{"category": "reciters", "station": "سورة التين - البنا (مجود)", "ar": "سورة التين - البنا (مجود)", "en": "Surah At-Tin - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/095.mp3"},
{"category": "reciters", "station": "سورة العلق - البنا (مجود)", "ar": "سورة العلق - البنا (مجود)", "en": "Surah Al-'Alaq - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/096.mp3"},
{"category": "reciters", "station": "سورة القدر - البنا (مجود)", "ar": "سورة القدر - البنا (مجود)", "en": "Surah Al-Qadr - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/097.mp3"},
{"category": "reciters", "station": "سورة البينة - البنا (مجود)", "ar": "سورة البينة - البنا (مجود)", "en": "Surah Al-Bayyinah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/098.mp3"},
{"category": "reciters", "station": "سورة الزلزلة - البنا (مجود)", "ar": "سورة الزلزلة - البنا (مجود)", "en": "Surah Az-Zalzalah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/099.mp3"},
{"category": "reciters", "station": "سورة العاديات - البنا (مجود)", "ar": "سورة العاديات - البنا (مجود)", "en": "Surah Al-'Adiyat - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/100.mp3"},
{"category": "reciters", "station": "سورة القارعة - البنا (مجود)", "ar": "سورة القارعة - البنا (مجود)", "en": "Surah Al-Qari'ah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/101.mp3"},
{"category": "reciters", "station": "سورة التكاثر - البنا (مجود)", "ar": "سورة التكاثر - البنا (مجود)", "en": "Surah At-Takathur - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/102.mp3"},
{"category": "reciters", "station": "سورة العصر - البنا (مجود)", "ar": "سورة العصر - البنا (مجود)", "en": "Surah Al-'Asr - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/103.mp3"},
{"category": "reciters", "station": "سورة الهمزة - البنا (مجود)", "ar": "سورة الهمزة - البنا (مجود)", "en": "Surah Al-Humazah - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/104.mp3"},
{"category": "reciters", "station": "سورة الفيل - البنا (مجود)", "ar": "سورة الفيل - البنا (مجود)", "en": "Surah Al-Fil - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/105.mp3"},
{"category": "reciters", "station": "سورة قريش - البنا (مجود)", "ar": "سورة قريش - البنا (مجود)", "en": "Surah Quraysh - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/106.mp3"},
{"category": "reciters", "station": "سورة الماعون - البنا (مجود)", "ar": "سورة الماعون - البنا (مجود)", "en": "Surah Al-Ma'un - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/107.mp3"},
{"category": "reciters", "station": "سورة الكوثر - البنا (مجود)", "ar": "سورة الكوثر - البنا (مجود)", "en": "Surah Al-Kawthar - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/108.mp3"},
{"category": "reciters", "station": "سورة الكافرون - البنا (مجود)", "ar": "سورة الكافرون - البنا (مجود)", "en": "Surah Al-Kafirun - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/109.mp3"},
{"category": "reciters", "station": "سورة النصر - البنا (مجود)", "ar": "سورة النصر - البنا (مجود)", "en": "Surah An-Nasr - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/110.mp3"},
{"category": "reciters", "station": "سورة المسد - البنا (مجود)", "ar": "سورة المسد - البنا (مجود)", "en": "Surah Al-Masad - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/111.mp3"},
{"category": "reciters", "station": "سورة الإخلاص - البنا (مجود)", "ar": "سورة الإخلاص - البنا (مجود)", "en": "Surah Al-Ikhlas - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/112.mp3"},
{"category": "reciters", "station": "سورة الفلق - البنا (مجود)", "ar": "سورة الفلق - البنا (مجود)", "en": "Surah Al-Falaq - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/113.mp3"},
{"category": "reciters", "station": "سورة الناس - البنا (مجود)", "ar": "سورة الناس - البنا (مجود)", "en": "Surah An-Nas - Al-Banna (Mujawwad)", "banna": true, "reciterType": "mp3", "bannaType": "mojawwad", "url": "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/114.mp3"},
{"category": "mojawwad", "station": "الشيخ محمود علي البنا (مجود)", "ar": "الشيخ محمود علي البنا (مجود)", "en": "Sheikh Mahmoud Ali Al-Banna (Mujawwad)", "banna": true, "reciterType": "radio", "url": "https://backup.qurango.net/radio/mahmoud_ali__albanna_mojawwad"},
{"category": "reciters", "station": "إذاعة الشيخ محمد الطبلاوى", "ar": "إذاعة الشيخ محمد الطبلاوى", "en": "Sheikh Muhammad Al-Tablawi Radio", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mohammad_altablaway"},
{"category": "reciters", "station": "الشيخ محمد الطبلاوى 2", "ar": "الشيخ محمد الطبلاوى 2", "en": "Sheikh Muhammad Al-Tablawi 2", "reciterType": "radio", "url": "https://qurango.net/radio/mohammad_altablaway"},
{"category": "reciters", "station": "الشيخ محمود خليل الحصري mp3", "ar": "الشيخ محمود خليل الحصري mp3", "en": "Sheikh Mahmoud Khalil Al-Hussary mp3", "hussary": true, "mp3Top": true, "reciterType": "mp3", arch: "reciters/sheikh-mahmoud-khalil-al-hussary-mp3", urlCount: 118, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ محمد صديق المنشاوي mp3", "ar": "الشيخ محمد صديق المنشاوي mp3", "en": "Sheikh Muhammad Siddiq Al-Minshawi mp3", "minshawi": true, "mp3Top": true, "reciterType": "mp3", arch: "reciters/sheikh-muhammad-siddiq-al-minshawi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ محمد صديق المنشاوي (حفلات)", "ar": "الشيخ محمد صديق المنشاوي (حفلات)", "en": "Sheikh Muhammad Siddiq Al-Minshawi (Live Performances)", "minshawi": true, "minshawiType": "radio", "reciterType": "mp3", "mp3Top": true, arch: "reciters/sheikh-muhammad-siddiq-al-minshawi-live-performances", urlCount: 462, archSurah: true, archMask: "111111111001000000010101000010100001010000000000000001000000000000000000010000001101111010000000000000000000000000", "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ عبد الباسط عبد الصمد mp3", "ar": "الشيخ عبد الباسط عبد الصمد mp3", "en": "Sheikh Abdul Basit Abdul Samad mp3", "basit": true, "mp3Top": true, "reciterType": "mp3", arch: "reciters/sheikh-abdul-basit-abdul-samad-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ عبد الباسط عبد الصمد (حفلات)", "ar": "الشيخ عبد الباسط عبد الصمد (حفلات)", "en": "Sheikh Abdul Basit Abdul Samad (Live Performances)", "basit": true, "reciterType": "mp3", "mp3Top": true, arch: "reciters/sheikh-abdul-basit-abdul-samad-live-performances", urlCount: 547, archSurah: true, archMask: "111111111111111111111111111111111111110111111111111111111111111111101111111111111111111111111111111111111111111111"},
{"category": "reciters", "station": "الشيخ محمود علي البنا mp3", "ar": "الشيخ محمود علي البنا mp3", "en": "Sheikh Mahmoud Ali Al-Banna mp3", "banna": true, "mp3Top": true, "reciterType": "mp3", arch: "reciters/sheikh-mahmoud-ali-al-banna-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ محمود علي البنا (حفلات)", "ar": "الشيخ محمود علي البنا (حفلات)", "en": "Sheikh Mahmoud Ali Al-Banna (Live Performances)", "banna": true, "reciterType": "mp3", "mp3Top": true, arch: "reciters/sheikh-mahmoud-ali-al-banna-live-performances", urlCount: 35},
{"category": "reciters", "station": "الشيخ أحمد نعينع", "ar": "الشيخ أحمد نعينع", "en": "Sheikh Ahmad Nauina", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/ahmad_nauina"},
{"category": "reciters", "station": "الشيخ أحمد عامر", "ar": "الشيخ أحمد عامر", "en": "Sheikh Ahmed Amer", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/ahmed_amer"},
{"category": "reciters", "station": "الشيخ أحمد الطرابلسي", "ar": "الشيخ أحمد الطرابلسي", "en": "Sheikh Ahmad Al-Trabulsi", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/ahmed_altrabulsi"},
{"category": "reciters", "station": "الشيخ عبدالرحمن الشحات", "ar": "الشيخ عبدالرحمن الشحات", "en": "Sheikh Abdulrahman Al-Shahat", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/a_alshahhat"},
{"category": "reciters", "station": "الشيخ ياسر القرشي", "ar": "الشيخ ياسر القرشي", "en": "Sheikh Yasser Al-Qurashi", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://qurango.net/radio/yasser_alqurashi"},
{"category": "reciters", "station": "الشيخ محمود الرفاعي", "ar": "الشيخ محمود الرفاعي", "en": "Sheikh Mahmood Al-Rifai", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mahmood_al_rifai"},
{"category": "reciters", "station": "الشيخ حاتم فريد الوعر", "ar": "الشيخ حاتم فريد الوعر", "en": "Sheikh Hatem Fareed Al-Waer", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/hatem_fareed_alwaer"},
{"category": "reciters", "station": "الشيخ محمد جبريل", "ar": "الشيخ محمد جبريل", "en": "Sheikh Mohammed Jibreel", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mohammed_jibreel"},
{"category": "reciters", "station": "الشيخ محمد عبادة", "ar": "الشيخ محمد عبادة", "en": "Sheikh Muhammad Abadah", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://stream.zeno.fm/wawdmw6pjuzvv"},
{"category": "reciters", "station": "الشيخ إسلام صبحى", "ar": "الشيخ إسلام صبحى", "en": "Sheikh Islam Sobhi", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://stream.zeno.fm/zorvpgdqfzbuv/"},
{"category": "reciters", "station": "الشيخ إسلام صبحى 2", "ar": "الشيخ إسلام صبحى 2", "en": "Sheikh Islam Sobhi 2", "rising": true, "reciterType": "radio", "url": "https://stream-175.zeno.fm/9jbilrphr3dvv"},
{
    "category": "reciters",
    "station": "إذاعة الشيخ إسلام صبحي 3",
    "ar": "إذاعة الشيخ إسلام صبحي 3",
    "en": "Sheikh Islam Sobhi Radio 3",
    "rising": true,
    "reciterType": "radio",
    "url": "https://stream.zeno.fm/easn2vy9wg0uv"
  },
{"category": "reciters", "station": "الشيخ علي عبد الله جابر 1", "ar": "الشيخ علي عبد الله جابر 1", "en": "Sheikh Ali Abdullah Jaber 1", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/ali_jaber"},
{"category": "reciters", "station": "الشيخ علي عبد الله جابر 2", "ar": "الشيخ علي عبد الله جابر 2", "en": "Sheikh Ali Abdullah Jaber 2", "haramain": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8150/;*.mp3"},
{
    "category": "reciters",
    "station": "إذاعة الشيخ علي عبد الله جابر 3",
    "ar": "إذاعة الشيخ علي عبد الله جابر 3",
    "en": "Sheikh Ali Abdullah Jaber Radio 3",
    "haramain": true,
    "rewaya": "rewaya-hafs",
    "reciterType": "radio",
    "url": "https://stream.zeno.fm/jtbbygolprovv"
  },
{"category": "reciters", "station": "الشيخ على الحذيفى", "ar": "الشيخ على الحذيفى", "en": "Sheikh Ali Al-Hudhaifi", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/ali_alhuthaifi"},
{
    "category": "reciters",
    "station": "إذاعة الشيخ علي الحذيفي 2",
    "ar": "إذاعة الشيخ علي الحذيفي 2",
    "en": "Sheikh Ali Al-Hudhaifi Radio 2",
    "haramain": true,
    "rewaya": "rewaya-hafs",
    "reciterType": "radio",
    "url": "https://serverkw.quran-uni.com:8186/;*.mp3",
    "fallbacks": ["https://radio.mp3islam.com/listen/alhuthaifi/radio.mp3"]
  },
{"category": "reciters", "station": "الشيخ محمد أيوب", "ar": "الشيخ محمد أيوب", "en": "Sheikh Muhammad Ayyub", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mohammed_ayyub"},
{"category": "reciters", "station": "الشيخ محمد أيوب 2", "ar": "الشيخ محمد أيوب 2", "en": "Sheikh Muhammad Ayyub 2", "haramain": true, "reciterType": "radio", "url": "https://backup.qurango.net/radio/ayyoub2"},
{"category": "reciters", "station": "الشيخ سعود الشريم", "ar": "الشيخ سعود الشريم", "en": "Sheikh Saud Al-Shuraim", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/saud_alshuraim"},
{"category": "reciters", "station": "الشيخ سعود الشريم 2", "ar": "الشيخ سعود الشريم 2", "en": "Sheikh Saud Al-Shuraim 2", "haramain": true, "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8194/;*.mp3"},
{"category": "reciters", "station": "الشيخ ماهر المعيقلي", "ar": "الشيخ ماهر المعيقلي", "en": "Sheikh Maher Al-Muaiqly", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/maher"},
{"category": "reciters", "station": "الشيخ ماهر المعيقلي 2", "ar": "الشيخ ماهر المعيقلي 2", "en": "Sheikh Maher Al-Muaiqly 2", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8014/;*.mp3", "fallbacks": ["https://radio.mp3islam.com/listen/maher/radio.mp3"]},
{"category": "reciters", "station": "الشيخ محمد اللحيدان", "ar": "الشيخ محمد اللحيدان", "en": "Sheikh Mohammed Al-Luhaidan", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8156/;*.mp3"},
{"category": "reciters", "station": "الشيخ سعد الغامدي", "ar": "الشيخ سعد الغامدي", "en": "Sheikh Saad Al-Ghamdi", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/saad_alghamdi"},
{"category": "reciters", "station": "الشيخ ياسر الدوسري", "ar": "الشيخ ياسر الدوسري", "en": "Sheikh Yasser Al-Dosari", "haramain": true, "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/yasser_aldosari"},
{
    "category": "reciters",
    "station": "إذاعة الشيخ ياسر الدوسري 2",
    "ar": "إذاعة الشيخ ياسر الدوسري 2",
    "en": "Sheikh Yasser Al-Dosari Radio 2",
    "haramain": true, "rising": true,
    "rewaya": "rewaya-hafs",
    "reciterType": "radio",
    "url": "https://serverkw.quran-uni.com:8168/;*.mp3",
    "fallbacks": ["https://radio.mp3islam.com/listen/yaser/radio.mp3"]
  },
{"category": "reciters", "station": "الشيخ ناصر القطامي", "ar": "الشيخ ناصر القطامي", "en": "Sheikh Nasser Al-Qatami", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://stream.zeno.fm/w7mny9qncn0vv"},
{"category": "reciters", "station": "الشيخ ناصر القطامي 2", "ar": "الشيخ ناصر القطامي 2", "en": "Sheikh Nasser Al-Qatami 2", "rising": true, "reciterType": "radio", "url": "https://qurango.net/radio/nasser_alqatami"},
{"category": "reciters", "station": "الشيخ ناصر القطامي 3", "ar": "الشيخ ناصر القطامي 3", "en": "Sheikh Nasser Al-Qatami 3", "rising": true, "reciterType": "radio", "url": "https://backup.qurango.net/radio/nasser_alqatami"},
{"category": "reciters", "station": "الشيخ أحمد طالب بن حميد", "ar": "الشيخ أحمد طالب بن حميد", "en": "Sheikh Ahmed Talib Bin Humaid", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/a_binhameed"},
{"category": "reciters", "station": "الشيخ أسامة بن محمد أبو زيد", "ar": "الشيخ أسامة بن محمد أبو زيد", "en": "Sheikh Osama bin Mohammed Abu Zaid", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8082/;*.mp3"},
{"category": "reciters", "station": "الشيخ بندر بليلة", "ar": "الشيخ بندر بليلة", "en": "Sheikh Bandar Balilah", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/bandar_balilah"},
{"category": "reciters", "station": "الشيخ بدر التركي", "ar": "الشيخ بدر التركي", "en": "Sheikh Bader Al-Turki", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/bader"},
{"category": "reciters", "station": "الشيخ عبد الرحمن العوسي", "ar": "الشيخ عبد الرحمن العوسي", "en": "Sheikh Abdulrahman Al-Awsi", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8076/;*.mp3"},
{"category": "reciters", "station": "الشيخ عبد الرحمن الماجد", "ar": "الشيخ عبد الرحمن الماجد", "en": "Sheikh Abdulrahman Al-Majed", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/abdulrahman_almajed"},
{"category": "reciters", "station": "الشيخ عبد الله الخلف", "ar": "الشيخ عبد الله الخلف", "en": "Sheikh Abdullah Al-Khalaf", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/abdullah_alkhalaf"},
{"category": "reciters", "station": "الشيخ عبد الله الموسى", "ar": "الشيخ عبد الله الموسى", "en": "Sheikh Abdullah Al-Mousa", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/abdullah_almousa"},
{"category": "reciters", "station": "الشيخ عبدالله البعيجان", "ar": "الشيخ عبدالله البعيجان", "en": "Sheikh Abdullah Al-Buaijan", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/buajan"},
{"category": "reciters", "station": "الشيخ عبد العزيز الزهراني", "ar": "الشيخ عبد العزيز الزهراني", "en": "Sheikh Abdulaziz Al-Zahrani", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8234/;*.mp3"},
{"category": "reciters", "station": "الشيخ عبد الولي الأركاني", "ar": "الشيخ عبد الولي الأركاني", "en": "Sheikh Abdul Wali Al-Arkani", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8238/;*.mp3"},
{"category": "reciters", "station": "الشيخ نبيل الرفاعي", "ar": "الشيخ نبيل الرفاعي", "en": "Sheikh Nabil Al-Rifai", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/nabil_al_rifay"},
{"category": "reciters", "station": "الشيخ هاني الرفاعي", "ar": "الشيخ هاني الرفاعي", "en": "Sheikh Hani Al-Rifai", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/hani_arrifai"},
{"category": "reciters", "station": "الشيخ هيثم الجدعاني", "ar": "الشيخ هيثم الجدعاني", "en": "Sheikh Hitham Al-Jadani", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/hitham_aljadani"},
{"category": "reciters", "station": "الشيخ خالد الجليل", "ar": "الشيخ خالد الجليل", "en": "Sheikh Khalid Al-Jalil", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8062/;"},
{"category": "reciters", "station": "الشيخ خالد القحطاني", "ar": "الشيخ خالد القحطاني", "en": "Sheikh Khaled Al-Qahtani", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/khaled_alqahtani"},
{"category": "reciters", "station": "الشيخ عادل ريان", "ar": "الشيخ عادل ريان", "en": "Sheikh Adel Ryyan", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/adel_ryyan"},
{"category": "reciters", "station": "الشيخ صلاح البدير", "ar": "الشيخ صلاح البدير", "en": "Sheikh Salah Al-Budair", "haramain": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/salah_albudair"},
{"category": "reciters", "station": "الشيخ ماجد الزامل", "ar": "الشيخ ماجد الزامل", "en": "Sheikh Majed Al-Zamel", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/majed_alzamel"},
{"category": "reciters", "station": "الشيخ أحمد العجمي", "ar": "الشيخ أحمد العجمي", "en": "Sheikh Ahmad Al-Ajmi", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/ahmad_alajmy"},
{"category": "reciters", "station": "الشيخ إدريس أبكر", "ar": "الشيخ إدريس أبكر", "en": "Sheikh Idrees Abkar", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/idrees_abkr"},
{"category": "reciters", "station": "الشيخ إدريس أبكر 2", "ar": "الشيخ إدريس أبكر 2", "en": "Sheikh Idrees Abkar 2", "reciterType": "radio", "url": "https://qurango.net/radio/idrees_abkr"},
{"category": "reciters", "station": "الشيخ إدريس أبكر 3", "ar": "الشيخ إدريس أبكر 3", "en": "Sheikh Idrees Abkar 3", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8236/;"},
{"category": "reciters", "station": "الشيخ أبو بكر الشاطري", "ar": "الشيخ أبو بكر الشاطري", "en": "Sheikh Abu Bakr Al-Shatri", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri"},
{"category": "reciters", "station": "الشيخ وديع اليمني", "ar": "الشيخ وديع اليمني", "en": "Sheikh Wadie Al-Yemeni", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8226/;"},
{"category": "reciters", "station": "الشيخ فارس عباد", "ar": "الشيخ فارس عباد", "en": "Sheikh Fares Abbad", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/fares_abbad"},
{"category": "reciters", "station": "الشيخ أحمد النفيس", "ar": "الشيخ أحمد النفيس", "en": "Sheikh Ahmed Al-Nafis", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://stream-175.zeno.fm/5erutxnt9gptv"},
{"category": "reciters", "station": "الشيخ مشاري راشد العفاسي", "ar": "الشيخ مشاري راشد العفاسي", "en": "Sheikh Mishary Rashid Alafasy", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/mishary_alafasi", "scholars_sub": "hidden"},
{"category": "reciters", "station": "الشيخ شايع التميمي", "ar": "الشيخ شايع التميمي", "en": "Sheikh Shaya Al-Tamimi", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8264/;*.mp3"},
{"category": "reciters", "station": "الشيخ فهد الكندري", "ar": "الشيخ فهد الكندري", "en": "Sheikh Fahad Al-Kandari", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8240/;*.mp3"},
{"category": "reciters", "station": "الشيخ جزاع الصويلح", "ar": "الشيخ جزاع الصويلح", "en": "Sheikh Jaza’a Al-Suwailh", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8228/;*.mp3"},
{"category": "reciters", "station": "الشيخ هزاع البلوشي", "ar": "الشيخ هزاع البلوشي", "en": "Sheikh Hazza Al-Balushi", "rising": true, "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/hazza"},
{"category": "reciters", "station": "الشيخ صلاح بو خاطر", "ar": "الشيخ صلاح بو خاطر", "en": "Sheikh Salah Bukhatir", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/slaah_bukhatir"},
{"category": "reciters", "station": "الشيخ ناصر العصفور", "ar": "الشيخ ناصر العصفور", "en": "Sheikh Nasser Alosfor", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://backup.qurango.net/radio/nasser_alosfor"},
{"category": "reciters", "station": "الشيخ خليفة الطنيجي", "ar": "الشيخ خليفة الطنيجي", "en": "Sheikh Khalifa Al-Tunaiji", "rewaya": "rewaya-hafs", "reciterType": "radio", "url": "https://serverkw.quran-uni.com:8190/;*.mp3"},
{"category": "reciters", "station": "الشيخ مصطفى إسماعيل mp3", "ar": "الشيخ مصطفى إسماعيل mp3", "en": "Sheikh Mustafa Ismail mp3", "reciterType": "mp3", arch: "reciters/sheikh-mustafa-ismail-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ مصطفى إسماعيل (حفلات)", "ar": "الشيخ مصطفى إسماعيل (حفلات)", "en": "Sheikh Mustafa Ismail (Live Performances)", "reciterType": "mp3", "mp3Top": true, arch: "reciters/sheikh-mustafa-ismail-live-performances", urlCount: 50},
{"category": "reciters", "station": "الشيخ محمد رفعت (MP3)", "ar": "الشيخ محمد رفعت (MP3)", "en": "Sheikh Muhammad Rifaat (MP3)", "mp3Top": true, "reciterType": "mp3", arch: "reciters/sheikh-muhammad-rifaat-mp3", urlCount: 305, archSurah: true, archMask: "100000000111000011110000000000000000000000000001000001110000000000001001101111101110111110000001010100000000000000", "pickLimit": 31, "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ محمد الطبلاوي mp3", "ar": "الشيخ محمد الطبلاوي mp3", "en": "Sheikh Mohammad Al-Tablaway mp3", "reciterType": "mp3", arch: "reciters/sheikh-mohammad-al-tablaway-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد الطبلاوي (حفلات)", "ar": "الشيخ محمد الطبلاوي (حفلات)", "en": "Sheikh Mohammad Al-Tablaway (Live Performances)", "reciterType": "mp3", "mp3Top": true, arch: "reciters/sheikh-mohammad-al-tablaway-live-performances", urlCount: 860},
{"category": "reciters", "station": "الشيخ أحمد نعينع mp3", "ar": "الشيخ أحمد نعينع mp3", "en": "Sheikh Ahmad Nauina mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-nauina-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد حسان (MP3)", "ar": "الشيخ محمد حسان (MP3)", "en": "Sheikh Mohamed Hassan (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-mohamed-hassan-mp3", urlCount: 228, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد جبريل mp3", "ar": "الشيخ محمد جبريل mp3", "en": "Sheikh Mohammed Jibreel mp3", "reciterType": "mp3", arch: "reciters/sheikh-mohammed-jibreel-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد عبادة mp3", "ar": "الشيخ محمد عبادة mp3", "en": "Sheikh Muhammad Abadh mp3", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-muhammad-abadh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ شحات محمد أنور mp3", "ar": "الشيخ شحات محمد أنور mp3", "en": "Sheikh Shahat Muhammad Anwar mp3", "reciterType": "mp3", arch: "reciters/sheikh-shahat-muhammad-anwar-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد خليل شاهين mp3", "ar": "الشيخ أحمد خليل شاهين mp3", "en": "Sheikh Ahmad Khalil Shaheen mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-khalil-shaheen-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ الزين محمد أحمد mp3", "ar": "الشيخ الزين محمد أحمد mp3", "en": "Sheikh Al-Zain Muhammad Ahmad mp3", "reciterType": "mp3", arch: "reciters/sheikh-al-zain-muhammad-ahmad-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ زكي داغستاني mp3", "ar": "الشيخ زكي داغستاني mp3", "en": "Sheikh Zaki Daghistani mp3", "reciterType": "mp3", arch: "reciters/sheikh-zaki-daghistani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد عيسى المعصراوي mp3", "ar": "الشيخ أحمد عيسى المعصراوي mp3", "en": "Sheikh Ahmad Issa Al-Maasarawi mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-issa-al-maasarawi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ علي جابر mp3", "ar": "الشيخ علي جابر mp3", "en": "Sheikh Ali Jaber mp3", "reciterType": "mp3", arch: "reciters/sheikh-ali-jaber-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ علي عبدالله جابر - تراويح الحرم mp3", "ar": "الشيخ علي عبدالله جابر - تراويح الحرم mp3", "en": "Sheikh Ali Abdullah Jaber - Haram Taraweeh mp3", "reciterType": "mp3", arch: "reciters/sheikh-ali-abdullah-jaber-haram-taraweeh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد أيوب mp3", "ar": "الشيخ محمد أيوب mp3", "en": "Sheikh Mohammed Ayyub mp3", "reciterType": "mp3", arch: "reciters/sheikh-mohammed-ayyub-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمود الرفاعي mp3", "ar": "الشيخ محمود الرفاعي mp3", "en": "Sheikh Mahmood Al rifai mp3", "reciterType": "mp3", arch: "reciters/sheikh-mahmood-al-rifai-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ الشريم والسديس mp3", "ar": "الشيخ الشريم والسديس mp3", "en": "Sheikh Al-Shuraim and Al-Sudais mp3", "reciterType": "mp3", arch: "reciters/sheikh-al-shuraim-and-al-sudais-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "عبد الرحمن السدس", "ar": "عبد الرحمن السدس", "en": "Sheikh Abdul Rahman Al-Suds", "reciterType": "radio", "url": "https://backup.qurango.net/radio/abdulrahman_alsudaes", "scholars_sub": "hidden"},
{"category": "reciters", "station": "الشيخ سعود الشريم mp3", "ar": "الشيخ سعود الشريم mp3", "en": "Sheikh Saud Al-Shuraim mp3", "reciterType": "mp3", arch: "reciters/sheikh-saud-al-shuraim-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ماهر المعيقلي mp3", "ar": "الشيخ ماهر المعيقلي mp3", "en": "Sheikh Maher Al Meaqli mp3", "reciterType": "mp3", arch: "reciters/sheikh-maher-al-meaqli-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ سعد الغامدي mp3", "ar": "الشيخ سعد الغامدي mp3", "en": "Sheikh Saad Al-Ghamdi mp3", "reciterType": "mp3", arch: "reciters/sheikh-saad-al-ghamdi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالمحسن القاسم mp3", "ar": "الشيخ عبدالمحسن القاسم mp3", "en": "Sheikh Abdulmohsen Al-Qasim mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulmohsen-al-qasim-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ صلاح البدير mp3", "ar": "الشيخ صلاح البدير mp3", "en": "Sheikh Salah Albudair mp3", "reciterType": "mp3", arch: "reciters/sheikh-salah-albudair-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ علي الحذيفي mp3", "ar": "الشيخ علي الحذيفي mp3", "en": "Sheikh Ali Alhuthaifi mp3", "reciterType": "mp3", arch: "reciters/sheikh-ali-alhuthaifi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ياسر الدوسري mp3", "ar": "الشيخ ياسر الدوسري mp3", "en": "Sheikh Yasser Al-Dosari mp3", "reciterType": "mp3", arch: "reciters/sheikh-yasser-al-dosari-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله البعيجان mp3", "ar": "الشيخ عبدالله البعيجان mp3", "en": "Sheikh Abdullah Al-Buaijan mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-al-buaijan-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالباري الثبيتي mp3", "ar": "الشيخ عبدالباري الثبيتي mp3", "en": "Sheikh Abdulbari Al-Thubaiti mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulbari-al-thubaiti-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله عواد الجهني mp3", "ar": "الشيخ عبدالله عواد الجهني mp3", "en": "Sheikh Abdullah Awad Al-Juhani mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-awad-al-juhani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ بندر بليله mp3", "ar": "الشيخ بندر بليله mp3", "en": "Sheikh Bandar Balilah mp3", "reciterType": "mp3", arch: "reciters/sheikh-bandar-balilah-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله خياط mp3", "ar": "الشيخ عبدالله خياط mp3", "en": "Sheikh Abdullah Khayyat mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-khayyat-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ إبراهيم الأخضر mp3", "ar": "الشيخ إبراهيم الأخضر mp3", "en": "Sheikh Ibrahim Al-Akhdar mp3", "reciterType": "mp3", arch: "reciters/sheikh-ibrahim-al-akhdar-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد المحيسني mp3", "ar": "الشيخ محمد المحيسني mp3", "en": "Sheikh Mohammed Al-Mohaisany mp3", "reciterType": "mp3", arch: "reciters/sheikh-mohammed-al-mohaisany-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله المطرود mp3", "ar": "الشيخ عبدالله المطرود mp3", "en": "Sheikh Abdullah Al-Matrood mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-al-matrood-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ صلاح الهاشم mp3", "ar": "الشيخ صلاح الهاشم mp3", "en": "Sheikh Salah Al-Hashem mp3", "reciterType": "mp3", arch: "reciters/sheikh-salah-al-hashem-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله كامل mp3", "ar": "الشيخ عبدالله كامل mp3", "en": "Sheikh Abdullah Kamel mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-kamel-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ناصر الماجد mp3", "ar": "الشيخ ناصر الماجد mp3", "en": "Sheikh Nasser Al-Majed mp3", "reciterType": "mp3", arch: "reciters/sheikh-nasser-al-majed-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ حسن صالح mp3", "ar": "الشيخ حسن صالح mp3", "en": "Sheikh Hassan Saleh mp3", "reciterType": "mp3", arch: "reciters/sheikh-hassan-saleh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ناصر القطامي mp3", "ar": "الشيخ ناصر القطامي mp3", "en": "Sheikh Nasser Al-Qatami mp3", "reciterType": "mp3", arch: "reciters/sheikh-nasser-al-qatami-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ناصر القطامي - المصحف المرتل من تراويح رمضان 1438 mp3", "ar": "الشيخ ناصر القطامي - المصحف المرتل من تراويح رمضان 1438 mp3", "en": "Sheikh Nasser Al-Qatami - Taraweeh Mushaf Ramadan 1438 mp3", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-nasser-al-qatami-taraweeh-mushaf-ramadan-1438-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ناصر القطامي - المصحف المرتل من تراويح رمضان 1439 mp3", "ar": "الشيخ ناصر القطامي - المصحف المرتل من تراويح رمضان 1439 mp3", "en": "Sheikh Nasser Al-Qatami - Taraweeh Mushaf Ramadan 1439 mp3", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-nasser-al-qatami-taraweeh-mushaf-ramadan-1439-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ إدريس أبكر mp3", "ar": "الشيخ إدريس أبكر mp3", "en": "Sheikh Idrees Abkar mp3", "reciterType": "mp3", arch: "reciters/sheikh-idrees-abkar-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد بن علي العجمي mp3", "ar": "الشيخ أحمد بن علي العجمي mp3", "en": "Sheikh Ahmad Al-Ajmy mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-al-ajmy-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أبو بكر الشاطري mp3", "ar": "الشيخ أبو بكر الشاطري mp3", "en": "Sheikh Shaik Abu Bakr Al Shatri mp3", "reciterType": "mp3", arch: "reciters/sheikh-shaik-abu-bakr-al-shatri-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد اللحيدان mp3", "ar": "الشيخ محمد اللحيدان mp3", "en": "Sheikh Mohammed Al-Lohaidan mp3", "reciterType": "mp3", arch: "reciters/sheikh-mohammed-al-lohaidan-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أكرم العلاقمي mp3", "ar": "الشيخ أكرم العلاقمي mp3", "en": "Sheikh Akram Al-Alaqmi mp3", "reciterType": "mp3", arch: "reciters/sheikh-akram-al-alaqmi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أنس العمادي mp3", "ar": "الشيخ أنس العمادي mp3", "en": "Sheikh Anas Al-Emadi mp3", "reciterType": "mp3", arch: "reciters/sheikh-anas-al-emadi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ توفيق الصايغ mp3", "ar": "الشيخ توفيق الصايغ mp3", "en": "Sheikh Tawfeeq Al-Sayegh mp3", "reciterType": "mp3", arch: "reciters/sheikh-tawfeeq-al-sayegh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ جمال شاكر عبدالله mp3", "ar": "الشيخ جمال شاكر عبدالله mp3", "en": "Sheikh Jamal Shaker Abdullah mp3", "reciterType": "mp3", arch: "reciters/sheikh-jamal-shaker-abdullah-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ جمعان العصيمي mp3", "ar": "الشيخ جمعان العصيمي mp3", "en": "Sheikh Jumaan Al-Usaimi mp3", "reciterType": "mp3", arch: "reciters/sheikh-jumaan-al-usaimi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ معيض الحارثي mp3", "ar": "الشيخ معيض الحارثي mp3", "en": "Sheikh Moeedh Al-Harthi mp3", "reciterType": "mp3", arch: "reciters/sheikh-moeedh-al-harthi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ رامي الدعيس mp3", "ar": "الشيخ رامي الدعيس mp3", "en": "Sheikh Rami Al-Duais mp3", "reciterType": "mp3", arch: "reciters/sheikh-rami-al-duais-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ خالد المهنا mp3", "ar": "الشيخ خالد المهنا mp3", "en": "Sheikh Khaled Al-Muhanna mp3", "reciterType": "mp3", arch: "reciters/sheikh-khaled-al-muhanna-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد ديبان mp3", "ar": "الشيخ أحمد ديبان mp3", "en": "Sheikh Ahmad Deeban mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-deeban-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد الحواشي mp3", "ar": "الشيخ أحمد الحواشي mp3", "en": "Sheikh Ahmad Al-Hawashi mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-al-hawashi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد السويلم mp3", "ar": "الشيخ أحمد السويلم mp3", "en": "Sheikh Ahmad Al-Suwailem mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-al-suwailem-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ هاني الرفاعي mp3", "ar": "الشيخ هاني الرفاعي mp3", "en": "Sheikh Hani Arrifai mp3", "reciterType": "mp3", arch: "reciters/sheikh-hani-arrifai-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ نبيل الرفاعي mp3", "ar": "الشيخ نبيل الرفاعي mp3", "en": "Sheikh Nabil Al Rifay mp3", "reciterType": "mp3", arch: "reciters/sheikh-nabil-al-rifay-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عادل ريان mp3", "ar": "الشيخ عادل ريان mp3", "en": "Sheikh Adel Ryyan mp3", "reciterType": "mp3", arch: "reciters/sheikh-adel-ryyan-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ خالد الجليل mp3", "ar": "الشيخ خالد الجليل mp3", "en": "Sheikh Khalid Al-Jileel mp3", "reciterType": "mp3", arch: "reciters/sheikh-khalid-al-jileel-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ خالد القحطاني mp3", "ar": "الشيخ خالد القحطاني mp3", "en": "Sheikh Khaled Al-Qahtani mp3", "reciterType": "mp3", arch: "reciters/sheikh-khaled-al-qahtani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ فارس عباد mp3", "ar": "الشيخ فارس عباد mp3", "en": "Sheikh Fares Abbad mp3", "reciterType": "mp3", arch: "reciters/sheikh-fares-abbad-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد النفيس mp3", "ar": "الشيخ أحمد النفيس mp3", "en": "Sheikh Ahmad Al Nufais mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmad-al-nufais-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ صلاح بو خاطر mp3", "ar": "الشيخ صلاح بو خاطر mp3", "en": "Sheikh Slaah Bukhatir mp3", "reciterType": "mp3", arch: "reciters/sheikh-slaah-bukhatir-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ خليفة الطنيجي mp3", "ar": "الشيخ خليفة الطنيجي mp3", "en": "Sheikh Khalifa Altunaiji mp3", "reciterType": "mp3", arch: "reciters/sheikh-khalifa-altunaiji-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ وديع اليمني mp3", "ar": "الشيخ وديع اليمني mp3", "en": "Sheikh Wadeea Al-Yamani mp3", "reciterType": "mp3", arch: "reciters/sheikh-wadeea-al-yamani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالرحمن العوسي mp3", "ar": "الشيخ عبدالرحمن العوسي mp3", "en": "Sheikh Abdulrahman Aloosi mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulrahman-aloosi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالرحمن الماجد mp3", "ar": "الشيخ عبدالرحمن الماجد mp3", "en": "Sheikh Abdulrahman Al-Majed mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulrahman-al-majed-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله الخلف mp3", "ar": "الشيخ عبدالله الخلف mp3", "en": "Sheikh Abdullah Al-Khalaf mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-al-khalaf-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالعزيز الزهراني mp3", "ar": "الشيخ عبدالعزيز الزهراني mp3", "en": "Sheikh Abdulaziz Az-Zahrani mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulaziz-az-zahrani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالولي الأركاني mp3", "ar": "الشيخ عبدالولي الأركاني mp3", "en": "Sheikh Abdulwali Al-Arkani mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulwali-al-arkani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ماجد الزامل mp3", "ar": "الشيخ ماجد الزامل mp3", "en": "Sheikh Majed Al-Zamil mp3", "reciterType": "mp3", arch: "reciters/sheikh-majed-al-zamil-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ بدر التركي mp3", "ar": "الشيخ بدر التركي mp3", "en": "Sheikh Badr Al-Turki mp3", "haramain": true, "reciterType": "mp3", arch: "reciters/sheikh-badr-al-turki-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ رعد الكردي (MP3)", "ar": "الشيخ رعد الكردي (MP3)", "en": "Sheikh Raad Al-Kurdi (MP3)", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-raad-al-kurdi-mp3", urlCount: 212, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبد الملك الراجح (MP3)", "ar": "الشيخ عبد الملك الراجح (MP3)", "en": "Sheikh Abdulmalik Al-Rajeh (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-abdulmalik-al-rajeh-mp3", urlCount: 228, "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ هيثم الدخين (MP3)", "ar": "الشيخ هيثم الدخين (MP3)", "en": "Sheikh Haitham Al-Dukhain (MP3)", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-haitham-al-dukhain-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عادل مسلم (MP3)", "ar": "الشيخ عادل مسلم (MP3)", "en": "Sheikh Adel Muslim (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-adel-muslim-mp3", urlCount: 133, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ غسان الشوربجي (MP3)", "ar": "الشيخ غسان الشوربجي (MP3)", "en": "Sheikh Ghassan Al-Shurbaji (MP3)", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-ghassan-al-shurbaji-mp3", urlCount: 118, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد عامر mp3", "ar": "الشيخ أحمد عامر mp3", "en": "Sheikh Ahmed Amer mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmed-amer-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد الطرابلسي mp3", "ar": "الشيخ أحمد الطرابلسي mp3", "en": "Sheikh Ahmed Al-trabulsi mp3", "reciterType": "mp3", arch: "reciters/sheikh-ahmed-al-trabulsi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالرحمن الشحات mp3", "ar": "الشيخ عبدالرحمن الشحات mp3", "en": "Sheikh Abdulrahman Alshahhat mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulrahman-alshahhat-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ياسر القرشي mp3", "ar": "الشيخ ياسر القرشي mp3", "en": "Sheikh Yasser Al-Qurashi mp3", "reciterType": "mp3", arch: "reciters/sheikh-yasser-al-qurashi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ حاتم فريد الواعر mp3", "ar": "الشيخ حاتم فريد الواعر mp3", "en": "Sheikh Hatem Fareed Alwaer mp3", "reciterType": "mp3", arch: "reciters/sheikh-hatem-fareed-alwaer-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالله الموسى mp3", "ar": "الشيخ عبدالله الموسى mp3", "en": "Sheikh Abdullah Al-Mousa mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdullah-al-mousa-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ناصر العصفور mp3", "ar": "الشيخ ناصر العصفور mp3", "en": "Sheikh Nasser Al-Asfour mp3", "reciterType": "mp3", arch: "reciters/sheikh-nasser-al-asfour-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ إبراهيم الدوسري mp3", "ar": "الشيخ إبراهيم الدوسري mp3", "en": "Sheikh Ibrahim Al-Dosari mp3", "reciterType": "mp3", arch: "reciters/sheikh-ibrahim-al-dosari-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد عبدالكريم mp3", "ar": "الشيخ محمد عبدالكريم mp3", "en": "Sheikh Muhammad Abdulkareem mp3", "reciterType": "mp3", arch: "reciters/sheikh-muhammad-abdulkareem-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالرشيد صوفي mp3", "ar": "الشيخ عبدالرشيد صوفي mp3", "en": "Sheikh Abdulrasheed Sufi mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdulrasheed-sufi-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ مفتاح السلطني mp3", "ar": "الشيخ مفتاح السلطني mp3", "en": "Sheikh Muftah Al-Saltani mp3", "reciterType": "mp3", arch: "reciters/sheikh-muftah-al-saltani-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ جزاع الصويلح mp3", "ar": "الشيخ جزاع الصويلح mp3", "en": "Sheikh Jazaa Al-Suwailh mp3", "reciterType": "mp3", arch: "reciters/sheikh-jazaa-al-suwailh-mp3", urlCount: 114, "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أسامة أبو زيد mp3", "ar": "الشيخ أسامة أبو زيد mp3", "en": "Sheikh Osama Abu Zaid mp3", "reciterType": "mp3", arch: "reciters/sheikh-osama-abu-zaid-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ طارق دعوب (قالون عن نافع) mp3", "ar": "الشيخ طارق دعوب (قالون عن نافع) mp3", "en": "Sheikh Tareq Daawob (Qalun) mp3", "reciterType": "mp3", arch: "reciters/sheikh-tareq-daawob-qalun-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ الدوكالي محمد العالم (قالون عن نافع) mp3", "ar": "الشيخ الدوكالي محمد العالم (قالون عن نافع) mp3", "en": "Sheikh Al-Dokali Mohamed Alim (Qalun) mp3", "reciterType": "mp3", arch: "reciters/sheikh-al-dokali-mohamed-alim-qalun-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ وليد النائحي (قالون عن نافع) mp3", "ar": "الشيخ وليد النائحي (قالون عن نافع) mp3", "en": "Sheikh Waleed Al-Naehi (Qalun) mp3", "reciterType": "mp3", arch: "reciters/sheikh-waleed-al-naehi-qalun-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ إبراهيم كشيدان (قالون عن نافع) mp3", "ar": "الشيخ إبراهيم كشيدان (قالون عن نافع) mp3", "en": "Sheikh Ibrahim Kshidan (Qalun) mp3", "reciterType": "mp3", arch: "reciters/sheikh-ibrahim-kshidan-qalun-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ العيون الكوشي (ورش عن نافع) mp3", "ar": "الشيخ العيون الكوشي (ورش عن نافع) mp3", "en": "Sheikh Laayoun Al-Kouchi (Warsh) mp3", "reciterType": "mp3", arch: "reciters/sheikh-laayoun-al-kouchi-warsh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "القارئ ياسين (ورش عن نافع) mp3", "ar": "القارئ ياسين (ورش عن نافع) mp3", "en": "Qari Yassin Al-Jazairi (Warsh) mp3", "reciterType": "mp3", arch: "reciters/qari-yassin-al-jazairi-warsh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عمر القزابري (ورش عن نافع) mp3", "ar": "الشيخ عمر القزابري (ورش عن نافع) mp3", "en": "Sheikh Omar Al-Kazabri (Warsh) mp3", "reciterType": "mp3", arch: "reciters/sheikh-omar-al-kazabri-warsh-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عبدالعزيز سحيم (ورش عن نافع) mp3", "ar": "الشيخ عبدالعزيز سحيم (ورش عن نافع) mp3", "en": "Sheikh Abdelaziz Suhaim (Warsh) mp3", "reciterType": "mp3", arch: "reciters/sheikh-abdelaziz-suhaim-warsh-mp3", urlCount: 16, archSurah: true, archMask: "100000000000000001100000000000100000000000000000111000110000000001100001001000000000001010000000000000000000000100", "pickLimit": 16, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ الفاتح محمد الزبير (الدوري عن أبي عمرو) mp3", "ar": "الشيخ الفاتح محمد الزبير (الدوري عن أبي عمرو) mp3", "en": "Sheikh Al-Fateh Muhammad Al-Zubair (Al-Duri) mp3", "reciterType": "mp3", arch: "reciters/sheikh-al-fateh-muhammad-al-zubair-al-duri-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد عبدالحكيم العبدالله (الدوري عن الكسائي) mp3", "ar": "الشيخ محمد عبدالحكيم العبدالله (الدوري عن الكسائي) mp3", "en": "Sheikh Muhammad Abdulhakim Al-Abdullah (Al-Duri) mp3", "reciterType": "mp3", arch: "reciters/sheikh-muhammad-abdulhakim-al-abdullah-al-duri-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمود الشيمي (الدوري عن الكسائي) mp3", "ar": "الشيخ محمود الشيمي (الدوري عن الكسائي) mp3", "en": "Sheikh Mahmoud Al-Sheimy (Al-Duri) mp3", "reciterType": "mp3", arch: "reciters/sheikh-mahmoud-al-sheimy-al-duri-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ ياسر المزروعي (يعقوب الحضرمي) mp3", "ar": "الشيخ ياسر المزروعي (يعقوب الحضرمي) mp3", "en": "Sheikh Yasser Al-Mazrouei (Yaqub) mp3", "reciterType": "mp3", arch: "reciters/sheikh-yasser-al-mazrouei-yaqub-mp3", urlCount: 114, archSurah: true, archMask: "111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ مجدي البلتاجي (ابن ذكوان عن ابن عامر) mp3", "ar": "الشيخ مجدي البلتاجي (ابن ذكوان عن ابن عامر) mp3", "en": "Sheikh Magdy Al-Baltaji (Ibn Dhakwan) mp3", "reciterType": "mp3", arch: "reciters/sheikh-magdy-al-baltaji-ibn-dhakwan-mp3", urlCount: 114, "pickLimit": 114, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ إسلام صبحى mp3", "ar": "الشيخ إسلام صبحى mp3", "en": "Sheikh Islam Sobhi mp3", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-islam-sobhi-mp3", urlCount: 206, archSurah: true, archMask: "111111111111111111111111111111111111010011110111111111111111111101111111111111111111111111111111111111111111111111", "pickLimit": 109, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد طالب حميد mp3", "ar": "الشيخ أحمد طالب حميد mp3", "en": "Sheikh Ahmed Talib Hameed mp3", "haramain": true, "reciterType": "mp3", arch: "reciters/sheikh-ahmed-talib-hameed-mp3", urlCount: 185, archSurah: true, archMask: "111111110111101001111100111111110111111111111111111111111111111111111111111111111111111111111111111111111111111111", "pickLimit": 107, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ هيثم الجدعاني mp3", "ar": "الشيخ هيثم الجدعاني mp3", "en": "Sheikh Haitham Al-Jadani mp3", "reciterType": "mp3", arch: "reciters/sheikh-haitham-al-jadani-mp3", urlCount: 101, archSurah: true, archMask: "111101111111111110111011111111111111111110111111111111111000111100111101001111111111101111111111111111111111111111", "pickLimit": 101, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ هزاع البلوشي mp3", "ar": "الشيخ هزاع البلوشي mp3", "en": "Sheikh Hazza Al-Balushi mp3", "reciterType": "mp3", arch: "reciters/sheikh-hazza-al-balushi-mp3", urlCount: 91, archSurah: true, archMask: "100001010001111011111100100011110111111111111110111111111000101000111111111111111111111111111111111111111111111111", "pickLimit": 91, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ فهد الكندري mp3", "ar": "الشيخ فهد الكندري mp3", "en": "Sheikh Fahad Al-Kandari mp3", "reciterType": "mp3", arch: "reciters/sheikh-fahad-al-kandari-mp3", urlCount: 77, archSurah: true, archMask: "110001000001010011100110000001100001000001000000001111111111111101111111111111111111111111111111111111111111111111", "pickLimit": 77, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ يونس اسويلص (MP3)", "ar": "الشيخ يونس اسويلص (MP3)", "en": "Sheikh Younes Sweiliss (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-younes-sweiliss-mp3", urlCount: 72, archSurah: true, archMask: "110000000111111111111111111111111111111111101111011111011000000000100010100111111100010011101010100000000000000100", "pickLimit": 65, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أحمد السعيد مندور (MP3)", "ar": "الشيخ أحمد السعيد مندور (MP3)", "en": "Sheikh Ahmed Al-Saeed Mandour (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-ahmed-al-saeed-mandour-mp3", urlCount: 56, archSurah: true, archMask: "111111100101110011101111110100110011100111011000110111111000111111100000111100000001010010100010100000000000000000", "pickLimit": 56, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ عمر بن ضياء الدين (MP3)", "ar": "الشيخ عمر بن ضياء الدين (MP3)", "en": "Sheikh Omar Bin Diyaa Eldeen (MP3)", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-omar-bin-diyaa-eldeen-mp3", urlCount: 54, archSurah: true, archMask: "011111011101001011110011100010111110000100010010110010111111011101111111111111000000000000000000000000000000000000", "pickLimit": 51, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ سيد سعيد (MP3)", "ar": "الشيخ سيد سعيد (MP3)", "en": "Sheikh Sayed Saeed (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-sayed-saeed-mp3", urlCount: 49, archSurah: true, archMask: "111111000001010011110010100001111011001000000000110001100010000001001000101000100100111111111001101000000101000000", "pickLimit": 46, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ أبو العنين شعيشع (MP3)", "ar": "الشيخ أبو العنين شعيشع (MP3)", "en": "Sheikh Abu Al-Anin Shuaisha (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-abu-al-anin-shuaisha-mp3", urlCount: 47, archSurah: true, archMask: "011111111111111111011111010111001000000001100011001111101000000000001000000000000000001000000111100000000100000000", "pickLimit": 44, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ محمد أحمد حسن (MP3)", "ar": "الشيخ محمد أحمد حسن (MP3)", "en": "Sheikh Mohamed Ahmed Hassan (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-mohamed-ahmed-hassan-mp3", urlCount: 31, archSurah: true, archMask: "100000101000101011110010000000000111000000000011100000110100000000101000001000000000001010010000000000000000000000", "pickLimit": 25, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "عبد الرحمن مسعد (MP3)", "ar": "عبد الرحمن مسعد (MP3)", "en": "Abdul Rahman Masad (MP3)", "reciterType": "mp3", arch: "reciters/abdul-rahman-masad-mp3", urlCount: 32, archSurah: true, archMask: "000000000110001010100010100010010000000000000000100000000000000000100000100001000000001100001110000110000010000111", "pickLimit": 24, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ شريف مصطفى (MP3)", "ar": "الشيخ شريف مصطفى (MP3)", "en": "Sheikh Sharif Mustafa (MP3)", "rising": true, "reciterType": "mp3", arch: "reciters/sheikh-sharif-mustafa-mp3", urlCount: 23, archSurah: true, archMask: "000000000000101000110000000000110000000000000000000010111001111111100010001110000000000010000000000000000000000000", "pickLimit": 23, "random": true, "multiIcon": true, "mp3Top": true},
{"category": "reciters", "station": "الشيخ طه الفشني (MP3)", "ar": "الشيخ طه الفشني (MP3)", "en": "Sheikh Taha Al-Fashni (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-taha-al-fashni-mp3", urlCount: 15, "pickLimit": 12, "random": true, "multiIcon": true},
{"category": "reciters", "station": "الشيخ محمد حامد جازية (MP3)", "ar": "الشيخ محمد حامد جازية (MP3)", "en": "Sheikh Mohamed Hamed Gazya (MP3)", "reciterType": "mp3", arch: "reciters/sheikh-mohamed-hamed-gazya-mp3", urlCount: 19, "random": true, "multiIcon": true},
{"category": "reciters", "station": "القارئ على محمد عبد الجواد ذكرالله (MP3)", "ar": "القارئ على محمد عبد الجواد ذكرالله (MP3)", "en": "Reciter: Mohamed Abdel-Gawad Zekrallah (MP3)", "reciterType": "mp3", arch: "reciters/reciter-mohamed-abdel-gawad-zekrallah-mp3", urlCount: 5, "random": true, "multiIcon": true}
];

var scholarsStations = [
{
    "category": "scholars",
    "station": "الشيخ ابن باز",
    "ar": "الشيخ ابن باز",
    "stationText": "الشيخ ابن باز <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Radio Sheikh Ibn Baz",
    arch: "scholars/radio-sheikh-ibn-baz", urlCount: 2371,
    "scholars_sub": "fiqh,hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد متولى الشعراوى",
    "ar": "الشيخ محمد متولى الشعراوى",
    "stationText": "الشيخ محمد متولى الشعراوى <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Sheikh Muhammad Metwally Al-Sha'rawi Radio",
    arch: "scholars/sheikh-muhammad-metwally-al-sha-rawi-radio", urlCount: 1239,
    "scholars_sub": "hidden,tafsir"
  },
{
    "category": "scholars",
    "station": "الشيخ الألباني",
    "ar": "الشيخ الألباني",
    "stationText": "الشيخ الألباني <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Radio Sheikh Al-Albani",
    arch: "scholars/radio-sheikh-al-albani", urlCount: 694,
    "scholars_sub": "hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ أحمد ديدات",
    "ar": "الشيخ أحمد ديدات",
    "stationText": "الشيخ أحمد ديدات (EN) <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Radio Sheikh Ahmed Deedat",
    arch: "scholars/radio-sheikh-ahmed-deedat", urlCount: 731,
    "scholars_sub": "duat,munazarat,foreign"
  },
{
    "category": "scholars",
    "station": "الشيخ ابن عثيمين",
    "ar": "الشيخ ابن عثيمين",
    "stationText": "الشيخ ابن عثيمين <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Radio Sheikh Ibn Uthaymeen",
    arch: "scholars/radio-sheikh-ibn-uthaymeen", urlCount: 787,
    "scholars_sub": "fiqh,tafsir"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد الحميد كشك",
    "ar": "الشيخ عبد الحميد كشك",
    "stationText": "الشيخ عبد الحميد كشك <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Sheikh Abdulhamid Kishk Radio",
    "url": "https://islamicbulletin.site:8062/stream",
    "scholars_sub": "hidden,duat"
  },
{
    "category": "scholars",
    "station": "الشيخ أبو إسحاق الحويني",
    "ar": "الشيخ أبو إسحاق الحويني",
    "stationText": "الشيخ أبو إسحاق الحويني <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Abu Ishaq Al-Huwaini Radio",
    "url": "https://radio.alhuwayni.com/listen/alhuwayni/radio.mp3",
    "scholars_sub": "hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ الحويني (zeno)",
    "ar": "الشيخ الحويني (zeno)",
    "stationText": "الشيخ الحويني (zeno) <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Al-Huwaini Radio (zeno)",
    "url": "https://stream-176.zeno.fm/c2uvmrknmolvv",
    "scholars_sub": "hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ الحويني (MP3)",
    "ar": "الشيخ الحويني (MP3)",
    "stationText": "الشيخ الحويني (MP3) <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Al-Huwaini Radio (MP3)",
    arch: "scholars/al-huwaini-radio-mp3", urlCount: 577,
    "random": true,
    "scholars_sub": "hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ صالح الفوزان",
    "ar": "الشيخ صالح الفوزان",
    "en": "Radio Sheikh Saleh Al-Fawzan",
    arch: "scholars/radio-sheikh-saleh-al-fawzan", urlCount: 146,
    "scholars_sub": "fiqh"
  },
{
    "category": "scholars",
    "station": "قناة الشيخ محمد راتب النابلسي",
    "ar": "قناة الشيخ محمد راتب النابلسي",
    "en": "Sheikh Muhammad Ratib Al-Nabulsi Channel",
    "url": "https://islamicbulletin.site:8060/stream",
    "scholars_sub": "hidden,duat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد صالح المنجد",
    "ar": "الشيخ محمد صالح المنجد",
    "en": "Radio Sheikh Mohamed Saleh Al-Munajjid",
    arch: "scholars/radio-sheikh-mohamed-saleh-al-munajjid", urlCount: 901,
    "scholars_sub": "fiqh,duat"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد الكريم الخضير",
    "ar": "الشيخ عبد الكريم الخضير",
    "en": "Radio Sheikh Abdul Karim Al-Khudair",
    arch: "scholars/radio-sheikh-abdul-karim-al-khudair", urlCount: 2303,
    "scholars_sub": "fiqh,hadith"
  },
{
    "category": "scholars",
    "station": "قناة كبار العلماء",
    "ar": "قناة كبار العلماء",
    "en": "Senior Scholars Channel",
    "url": "https://radio.alukah.net/ulama"
  },
{
    "category": "scholars",
    "station": "الشيخ مصطفى حسين",
    "ar": "الشيخ مصطفى حسين",
    "en": "Radio Sheikh Mostafa Hussein",
    arch: "scholars/radio-sheikh-mostafa-hussein", urlCount: 835,
    "scholars_sub": "tafsir"
  },
{
    "category": "scholars",
    "station": "الشيخ مصطفى العدوي",
    "ar": "الشيخ مصطفى العدوي",
    "en": "Radio Sheikh Mustafa Al-Adawi",
    arch: "scholars/radio-sheikh-mustafa-al-adawi", urlCount: 340,
    "scholars_sub": "tafsir,hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد الرحمن الصاوي",
    "ar": "الشيخ عبد الرحمن الصاوي",
    "en": "Radio Sheikh Abdelrahman Al-Sawi",
    arch: "scholars/radio-sheikh-abdelrahman-al-sawi", urlCount: 30,
    "scholars_sub": "tafsir,fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد الحسن الددو",
    "ar": "الشيخ محمد الحسن الددو",
    "en": "Radio Sheikh Mohamed Al-Hassan Al-Dado",
    arch: "scholars/radio-sheikh-mohamed-al-hassan-al-dado", urlCount: 32,
    "scholars_sub": "hidden,fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ عثمان الخميس",
    "ar": "الشيخ عثمان الخميس",
    "en": "Radio Sheikh Othman Al-Khamees",
    arch: "scholars/radio-sheikh-othman-al-khamees", urlCount: 528,
    "scholars_sub": "hadith,fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ محمود المصري",
    "ar": "الشيخ محمود المصري",
    "en": "Radio Sheikh Mahmoud Al-Masry",
    arch: "scholars/radio-sheikh-mahmoud-al-masry", urlCount: 639,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ جمال حامد جازية",
    "ar": "الشيخ جمال حامد جازية",
    "en": "Sheikh Gamal Hamed Gaziya",
    arch: "scholars/sheikh-gamal-hamed-gaziya", urlCount: 280,
    "scholars_sub": "hadith,fiqh,aqeedah"
  },
{
    "category": "scholars",
    "station": "الشيخ أحمد سبيع",
    "ar": "الشيخ أحمد سبيع",
    "en": "Radio Sheikh Ahmed Sabie",
    arch: "scholars/radio-sheikh-ahmed-sabie", urlCount: 19,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمود داود",
    "ar": "الشيخ محمود داود",
    "en": "Radio Sheikh Mahmoud Dawood",
    arch: "scholars/radio-sheikh-mahmoud-dawood", urlCount: 24,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد الله رشدي",
    "ar": "الشيخ عبد الله رشدي",
    "en": "Radio Sheikh Abdullah Rushdy",
    arch: "scholars/radio-sheikh-abdullah-rushdy", urlCount: 60,
    "scholars_sub": "duat,fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ وجدي غنيم",
    "ar": "الشيخ وجدي غنيم",
    "en": "Radio Sheikh Wagdi Ghoneim",
    arch: "scholars/radio-sheikh-wagdi-ghoneim", urlCount: 308,
    "scholars_sub": "hidden,duat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد عبد الملك الزغبي",
    "ar": "الشيخ محمد عبد الملك الزغبي",
    "en": "Radio Sheikh Abdelmalek Al-Zoghbi",
    arch: "scholars/radio-sheikh-abdelmalek-al-zoghbi", urlCount: 316,
    "scholars_sub": "duat,hadith,munazarat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد حسان",
    "ar": "الشيخ محمد حسان",
    "en": "Radio Sheikh Mohamed Hassan",
    arch: "scholars/radio-sheikh-mohamed-hassan", urlCount: 428,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ أحمد النقيب",
    "ar": "الشيخ أحمد النقيب",
    "en": "Radio Sheikh Ahmed Al-Naqib",
    arch: "scholars/radio-sheikh-ahmed-al-naqib", urlCount: 45,
    "scholars_sub": "duat"
  },
{
  "category": "scholars",
  "station": "الشيخ حسن الحسيني",
  "ar": "الشيخ حسن الحسيني",
  "en": "Sheikh Hasan Al-Husaini",
  arch: "scholars/sheikh-hasan-al-husaini", urlCount: 44,
  "scholars_sub": "duat"
},
{
    "category": "scholars",
    "station": "الشيخ محمد سعد الشرقاوي",
    "ar": "الشيخ محمد سعد الشرقاوي",
    "en": "Sheikh Mohamed Saad El-Sharkawy",
    arch: "scholars/sheikh-mohamed-saad-el-sharkawy", urlCount: 44,
    "scholars_sub": "duat,aqeedah"
  },
{
    "category": "scholars",
    "station": "الشيخ أحمد فريد",
    "ar": "الشيخ أحمد فريد",
    "en": "Sheikh Ahmed Fareed",
    arch: "scholars/sheikh-ahmed-fareed", urlCount: 25,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد المختار الشنقيطي",
    "ar": "الشيخ محمد المختار الشنقيطي",
    "en": "Sheikh Mohamed Al-Mokhtar Al-Shanqiti",
    arch: "scholars/sheikh-mohamed-al-mokhtar-al-shanqiti", urlCount: 289,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ ذاكر نايك",
    "ar": "الشيخ ذاكر نايك",
    "stationText": "الشيخ ذاكر نايك (EN)",
    "en": "Radio Dr. Zakir Naik",
    arch: "scholars/radio-dr-zakir-naik", urlCount: 1034,
    "scholars_sub": "duat,munazarat,foreign"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد حسين يعقوب",
    "ar": "الشيخ محمد حسين يعقوب",
    "en": "Radio Sheikh Mohamed Hussein Yaqoub",
    arch: "scholars/radio-sheikh-mohamed-hussein-yaqoub", urlCount: 497,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ مسعد أنور",
    "ar": "الشيخ مسعد أنور",
    "en": "Radio Sheikh Mosaad Anwar",
    arch: "scholars/radio-sheikh-mosaad-anwar", urlCount: 271,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد العريفي",
    "ar": "الشيخ محمد العريفي",
    "en": "Radio Sheikh Mohamed Al-Arefe",
    arch: "scholars/radio-sheikh-mohamed-al-arefe", urlCount: 342,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ نبيل العوضي",
    "ar": "الشيخ نبيل العوضي",
    "en": "Sheikh Nabil Al-Awadi Radio",
    "url": "https://stream.zeno.fm/vn5zfymzbfhvv",
    arch: "scholars/sheikh-nabil-al-awadi-radio", urlCount: 20,
    "scholars_sub": "hidden,duat"
  },
{
    "category": "scholars",
    "station": "الشيخ خالد الراشد",
    "ar": "الشيخ خالد الراشد",
    "en": "Radio Sheikh Khaled Al-Rashid",
    arch: "scholars/radio-sheikh-khaled-al-rashid", urlCount: 302,
    "scholars_sub": "hidden,duat"
  },
{
    "category": "scholars",
    "station": "الشيخ بدر المشاري",
    "ar": "الشيخ بدر المشاري",
    "en": "Radio Sheikh Badr Al-Mishari",
    arch: "scholars/radio-sheikh-badr-al-mishari", urlCount: 206,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ سمير مصطفى",
    "ar": "الشيخ سمير مصطفى",
    "en": "Sheikh Samir Mostafa",
    arch: "scholars/sheikh-samir-mostafa", urlCount: 561,
    "scholars_sub": "hidden,hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ حازم شومان",
    "ar": "الشيخ حازم شومان",
    "en": "Radio Sheikh Hazem Shouman",
    arch: "scholars/radio-sheikh-hazem-shouman", urlCount: 273,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ محمد الغليظ",
    "ar": "الشيخ محمد الغليظ",
    "en": "Radio Sheikh Mohamed Al-Ghaleez",
    arch: "scholars/radio-sheikh-mohamed-al-ghaleez", urlCount: 144,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ أمجد سمير",
    "ar": "الشيخ أمجد سمير",
    "en": "Sheikh Amjad Sameer",
    arch: "scholars/sheikh-amjad-sameer", urlCount: 603,
    "scholars_sub": "hidden,tafsir,fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد الله بن صالح الفوزان",
    "ar": "الشيخ عبد الله بن صالح الفوزان",
    "en": "Sheikh Abdullah bin Saleh Al-Fawzan",
    arch: "scholars/sheikh-abdullah-bin-saleh-al-fawzan", urlCount: 383,
    "scholars_sub": "fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ سعيد عبد العظيم",
    "ar": "الشيخ سعيد عبد العظيم",
    "stationText": "الشيخ سعيد عبد العظيم <span style='font-size:0.68em;opacity:.8'>رحمه الله</span>",
    "en": "Sheikh Saeed Abdel-Azim",
    arch: "scholars/sheikh-saeed-abdel-azim", urlCount: 370,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد العظيم بدوي",
    "ar": "الشيخ عبد العظيم بدوي",
    "en": "Sheikh Abdel-Azim Badawi",
    arch: "scholars/sheikh-abdel-azim-badawi", urlCount: 906,
    "scholars_sub": "tafsir"
  },
{
    "category": "scholars",
    "station": "الشيخ وحيد عبد السلام بالي",
    "ar": "الشيخ وحيد عبد السلام بالي",
    "en": "Sheikh Waheed Abdel-Salam Bally",
    arch: "scholars/sheikh-waheed-abdel-salam-bally", urlCount: 339,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ أحمد جلال",
    "ar": "الشيخ أحمد جلال",
    "en": "Sheikh Ahmed Galal",
    arch: "scholars/sheikh-ahmed-galal", urlCount: 230,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ مشاري الخراز",
    "ar": "الشيخ مشاري الخراز",
    "en": "Sheikh Mishari Al-Kharraz",
    arch: "scholars/sheikh-mishari-al-kharraz", urlCount: 60,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ سعد العتيق",
    "ar": "الشيخ سعد العتيق",
    "en": "Sheikh Saad Al-Otaibi",
    arch: "scholars/sheikh-saad-al-otaibi", urlCount: 48,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ عادل لطفي",
    "ar": "الشيخ عادل لطفي",
    "en": "Sheikh Adel Lotfy",
    arch: "scholars/sheikh-adel-lotfy", urlCount: 32,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ خالد المصلح",
    "ar": "الشيخ خالد المصلح",
    "en": "Sheikh Khaled Al-Mosleh",
    arch: "scholars/sheikh-khaled-al-mosleh", urlCount: 51,
    "scholars_sub": "fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ سليمان العلوان",
    "ar": "الشيخ سليمان العلوان",
    "en": "Sheikh Sulaiman Al-Alwan",
    arch: "scholars/sheikh-sulaiman-al-alwan", urlCount: 33,
    "scholars_sub": "fiqh"
  },
{
    "category": "scholars",
    "station": "الشيخ عبد الله السعد",
    "ar": "الشيخ عبد الله السعد",
    "en": "Sheikh Abdullah Al-Saad",
    arch: "scholars/sheikh-abdullah-al-saad", urlCount: 34,
    "scholars_sub": "hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ خالد بن عثمان السبت",
    "ar": "الشيخ خالد بن عثمان السبت",
    "en": "Sheikh Khaled bin Othman Al-Sabt",
    arch: "scholars/sheikh-khaled-bin-othman-al-sabt", urlCount: 70,
    "scholars_sub": "duat"
  },
{
    "category": "scholars",
    "station": "الشيخ طارق عوض الله",
    "ar": "الشيخ طارق عوض الله",
    "en": "Sheikh Tarek Awad Allah",
    arch: "scholars/sheikh-tarek-awad-allah", urlCount: 31,
    "scholars_sub": "hadith"
  },
{
    "category": "scholars",
    "station": "الشيخ سفر الحوالي",
    "ar": "الشيخ سفر الحوالي",
    "en": "Sheikh Safar Al-Hawali",
    arch: "scholars/sheikh-safar-al-hawali", urlCount: 498,
    "scholars_sub": "duat,aqeedah"
  },
{
    "category": "scholars",
    "station": "الشيخ عادل السيد",
    "ar": "الشيخ عادل السيد",
    "en": "Sheikh Adel El-Sayed",
    arch: "scholars/sheikh-adel-el-sayed", urlCount: 788,
    "scholars_sub": "duat,munazarat"
  },
{
    "category": "scholars",
    "station": "الشيخ إياد قنيبي",
    "ar": "الشيخ إياد قنيبي",
    "en": "Sheikh Iyad Al-Qunaibi",
    arch: "scholars/sheikh-iyad-al-qunaibi", urlCount: 250,
    "scholars_sub": "duat,munazarat"
  },
{
    "category": "scholars",
    "station": "الشيخ هيثم طلعت",
    "ar": "الشيخ هيثم طلعت",
    "en": "Sheikh Haitham Talat",
    arch: "scholars/sheikh-haitham-talat", urlCount: 11,
    "scholars_sub": "aqeedah,munazarat"
  },
  {
    "category": "scholars",
    "station": "الشيخ يوسف استس",
    "ar": "الشيخ يوسف استس",
    "stationText": "الشيخ يوسف استس (EN)",
    "en": "Sheikh Yusuf Estes",
    arch: "scholars/sheikh-yusuf-estes", urlCount: 939,
    "scholars_sub": "duat,munazarat,foreign"
  },{
    "category": "scholars",
    "station": "الشيخ عمرو شريف",
    "ar": "الشيخ عمرو شريف",
    "en": "Sheikh Amr Sharif",
    arch: "scholars/sheikh-amr-sharif", urlCount: 63,
    "scholars_sub": "duat"
  },
  {
    "category": "scholars",
    "station": "الشيخ رشيد أبو حذيفة",
    "ar": "الشيخ رشيد أبو حذيفة",
    "stationText": "الشيخ رشيد أبو حذيفة (FR)",
    "en": "Rachid Eljay",
    arch: "scholars/rachid-eljay", urlCount: 149,
    "scholars_sub": "duat,munazarat,foreign"
  },
  {
    "category": "scholars",
    "station": "الشيخ أبو حمزة فوجيل",
    "ar": "الشيخ أبو حمزة فوجيل",
    "stationText": "الشيخ أبو حمزة فوجيل (DE)",
    "en": "Sheikh Abu Hamza Pierre Vogel",
    arch: "scholars/sheikh-abu-hamza-pierre-vogel", urlCount: 22,
    "scholars_sub": "duat,munazarat,foreign"
  },
  {
    "category": "scholars",
    "station": "الشيخ بلال فيلبس",
    "ar": "الشيخ بلال فيلبس",
    "stationText": "الشيخ بلال فيلبس (EN)",
    "en": "Sheikh Bilal Philips",
    arch: "scholars/sheikh-bilal-philips", urlCount: 1738,
    "scholars_sub": "duat,munazarat,foreign"
  },
  {
    "category": "scholars",
    "station": "الشيخ ياسر قاضي",
    "ar": "الشيخ ياسر قاضي",
    "stationText": "الشيخ ياسر قاضي (EN)",
    "en": "Sheikh Yasir Qadhi",
    arch: "scholars/sheikh-yasir-qadhi", urlCount: 1841,
    "scholars_sub": "duat,munazarat,foreign"
  },
  ];
