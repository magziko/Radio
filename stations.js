// ===== بيانات المحطات والروابط (تم فصلها من index.html) =====
// ملف النواة: كل المصفوفات ما عدا scholarsStations و recitersStations (اتنقلوا لملفات منفصلة بتتحمّل عند الحاجة).
// لازم يتحمّل قبل أي كود بيستخدم أي مصفوفة منها (محمّل مبكرًا في index.html).

// مصفوفتا الشيوخ والقراء بتتحمّلان عند أول فتح لتبويبهما (أو عند البحث/عرض الكل):
// stations-scholars.js و stations-reciters.js. لحد ما يتحمّلوا القيمة null، فأي كود بيستخدمهم لازم يتحقق الأول.
var scholarsStations = null;
var recitersStations = null;
window.__STATIONS_LAZY = { scholars: false, reciters: false };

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
    name: 'القرآن الكريم – مصحف القراء وروائع التلاوات',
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
    urls: [
    "https://archive.org/download/20250607_20250607_0953/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%EF%BD%9C%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B3.mp3",
    "https://archive.org/download/20250607_20250607_0959/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%8A%D8%A7%D8%B3%D8%B1%20%D8%A7%D9%84%D8%AF%D9%88%D8%B3%D8%B1%D9%8A.mp3",
    "https://archive.org/download/20250607_20250607_1005/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D8%BA%D8%A7%D9%85%D8%AF%D9%8A.mp3"
],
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
    urls: [
    "https://archive.org/download/athkar-mishary-alafasy/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1%20%EF%BD%9C%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A%20Athkar%20Mishary%20Alafasy.mp3",
    "https://archive.org/download/adhkar-sabah-wa-masa-efassi/AdhkarMasa_Efassi.mp3",
    "https://archive.org/download/1434_20250607/%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1%20%EF%BD%9C%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A%201434%D9%87%D9%80.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0658/%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%83%D8%B1%D8%B3%D9%8A%20.mp3",
    "https://archive.org/download/20260405_20260405_0658/%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%83%D8%B1%D8%B3%D9%8A%20%D8%A8.mp3",
    "https://archive.org/download/20260405_20260405_0658/%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%83%D8%B1%D8%B3%D9%8A%20%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20260405_20260405_0658/%D8%A3%D8%B9%D8%B8%D9%85%20%D8%A2%D9%8A%D8%A9%20%20..mp3",
    "https://archive.org/download/20260405_20260405_0658/%D8%A7%D9%8A%D9%87%20%D8%A7%D9%84%D9%83%D8%B1%D8%B3%D9%8A%D9%87%20..mp3"
],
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
    urls: [
    "https://archive.org/download/3_20260405/%D8%A2%D9%85%D9%86%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84%20%282%29.mp3",
    "https://archive.org/download/3_20260405/%D8%A2%D9%85%D9%86%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84%20%283%29.mp3",
    "https://archive.org/download/3_20260405/%D8%A2%D9%85%D9%86%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84%20%284%29.mp3",
    "https://archive.org/download/3_20260405/%D8%A2%D9%85%D9%86%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84%20%285%29.mp3",
    "https://archive.org/download/3_20260405/%D8%A2%D9%85%D9%86%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0736/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%AD%D8%B5%D8%B1%D9%8A%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%AE%D9%84%D8%A7%D8%B5%20%28%D9%85%D8%AC%D9%88%D8%AF%29.mp3",
    "https://archive.org/download/20260405_20260405_0736/%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%AE%D9%84%D8%A7%D8%B5%20%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/20260405_20260405_0736/%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%AE%D9%84%D8%A7%D8%B5.mp3"
],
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
    urls: [
    "https://server11.mp3quran.net/yasser/113.mp3",
    "https://server6.mp3quran.net/qtm/113.mp3",
    "https://server11.mp3quran.net/hatem/113.mp3"
],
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
    urls: [
    "https://server6.mp3quran.net/kurdi/114.mp3",
    "https://server6.mp3quran.net/qtm/114.mp3",
    "https://server11.mp3quran.net/hatem/114.mp3"
],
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
    urls: [
    "https://archive.org/download/shorts_202604/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%8A%20%D8%A3%D8%B5%D8%A8%D8%AD%D8%AA%20%D8%A3%D8%B4%D9%87%D8%AF%D9%83%20%D9%88%D8%A3%D8%B4%D9%87%D8%AF%20%D8%AD%D9%85%D9%84%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%83%20%23%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%20%23maroc%20%23%D8%AF%D8%B9%D8%A7%D8%A1%20%23%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%23quran.mp3",
    "https://archive.org/download/shorts_202604/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%8A%20%D8%A7%D8%B5%D8%A8%D8%AD%D8%AA%20%D8%A7%D8%B4%D9%87%D8%AF%D9%83%20%D9%88%D8%A7%D8%B4%D9%87%D8%AF%20%D8%AD%D9%85%D9%84%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%83%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%83%20%D9%88%D8%AC%D9%85%D9%80%D9%8A%D8%B9%20%D8%AE%D9%84%D9%80%D9%82%D9%83%20%D8%A3%D9%86%D9%80%D9%83%20%D8%A3%D9%86%D9%80%D8%AA%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D8%A3%D9%86%D9%80%D8%AA%20%23shorts.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1600/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%89%20%D8%A3%D9%85%D8%B3%D9%8A%D8%AA%20%D8%A3%D8%B4%D9%87%D8%AF%D9%83%20%D9%88%D8%A3%D8%B4%D9%87%D8%AF%20%D8%AD%D9%85%D9%84%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%83%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%83%20%D9%88%D8%AC%D9%85%D9%8A%D8%B9%20%D8%AE%D9%84%D9%82%D9%83.mp3",
    "https://archive.org/download/20260404_20260404_1600/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%8A%20%D8%A3%D9%85%D8%B3%D9%8A%D8%AA%20%D8%A3%D8%B4%D9%87%D8%AF%D9%83%20%D9%88%D8%A3%D8%B4%D9%87%D8%AF%20%D8%AD%D9%85%D9%84%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%83%20%20%23%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1%20%D8%A8%D8%B5%D9%88%D8%AA%20%23%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%D9%85%D8%AD%D9%85%D8%AF%D8%A3%D8%A8%D9%88%D8%AE%D9%88%D8%B5%D8%A9%20%40mohkhosa.mp3",
    "https://archive.org/download/20260404_20260404_1600/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%89%20%D8%A7%D9%85%D8%B3%D9%8A%D8%AA%20%D8%A3%D8%B4%D9%87%D8%AF%D9%83%20%D9%88%D8%A3%D8%B4%D9%87%D8%AF%20%D8%AD%D9%85%D9%84%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%83%23%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1%20%20%20%23%D9%85%D8%AD%D9%85%D8%AF%D9%8A%D9%88%D8%B3%D9%81.mp3",
    "https://archive.org/download/20260404_20260404_1600/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%8A%20%D8%A7%D9%85%D8%B3%D9%8A%D8%AA%20%D8%A7%D8%B4%D9%87%D8%AF%D9%83%20%D9%88%D8%A7%D8%B4%D9%87%D8%AF%20%D8%AD%D9%85%D9%84%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%83.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0743/%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%D8%A3%D8%B5%D8%A8%D8%AD%D9%86%D8%A7%20%D9%88%D8%A3%D8%B5%D8%A8%D8%AD%20.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0746/%D8%A3%D9%85%D8%B3%D9%8A%D9%86%D8%A7%20%D9%88%D8%A3%D9%85%D8%B3%D9%89%20%D8%A7%D9%84%D9%85%D9%84%D9%83.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0911/%D8%A3%D8%B5%D8%A8%D8%AD%D9%86%D8%A7%20%D8%B9%D9%84%D9%89%20%D9%81%D8%B7%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85...mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0914/%D8%A3%D9%85%D8%B3%D9%8A%D9%86%D9%80%D8%A7%20%D8%B9%D9%84%D9%89%20%D9%81%D8%B7%D9%80%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%B3%D9%80%D9%84%D8%A7%D9%85%20%282%29.mp3",
    "https://archive.org/download/20260405_20260405_0914/%D8%A3%D9%85%D8%B3%D9%8A%D9%86%D9%80%D8%A7%20%D8%B9%D9%84%D9%89%20%D9%81%D8%B7%D9%80%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%B3%D9%80%D9%84%D8%A7%D9%85.mp3"
],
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
    urls: [
    "https://archive.org/download/2_20260405/%D8%A3%D8%B5%D8%A8%D9%80%D8%AD%D9%80%D9%86%D8%A7%20%D9%88%D8%A3%D8%B5%D8%A8%D9%80%D8%AD%20%D8%A7%D9%84%D9%85%D9%80%D9%84%D9%83%20%20%282%29.mp3",
    "https://archive.org/download/2_20260405/%D8%A3%D8%B5%D8%A8%D9%80%D8%AD%D9%80%D9%86%D8%A7%20%D9%88%D8%A3%D8%B5%D8%A8%D9%80%D8%AD%20%D8%A7%D9%84%D9%85%D9%80%D9%84%D9%83%20.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0929/%D8%A3%D9%85%D8%B3%D9%8A%D9%86%D8%A7%20%D9%88%D8%A3%D9%85%D8%B3%D9%89%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%D9%86.mp3"
],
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
    urls: [
    "https://archive.org/download/4_20260405_20260405/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D9%85%D8%A7%20%D8%A7%D8%B5%D8%A8%D8%AD%20%D8%A8%D9%8A%20%20%282%29.mp3",
    "https://archive.org/download/4_20260405_20260405/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D9%85%D8%A7%20%D8%A7%D8%B5%D8%A8%D8%AD%20%D8%A8%D9%8A%20%20%283%29.mp3",
    "https://archive.org/download/4_20260405_20260405/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D9%85%D8%A7%20%D8%A7%D8%B5%D8%A8%D8%AD%20%D8%A8%D9%8A%20%20%284%29.mp3",
    "https://archive.org/download/4_20260405_20260405/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D9%85%D8%A7%20%D8%A7%D8%B5%D8%A8%D8%AD%20%D8%A8%D9%8A%20%20%285%29.mp3",
    "https://archive.org/download/4_20260405_20260405/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D9%85%D8%A7%20%D8%A7%D8%B5%D8%A8%D8%AD%20%D8%A8%D9%8A%20.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0823/%D9%85%D9%86%20%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0900/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A8%D9%83%20%D8%A3%D8%B5%D8%A8%D8%AD%D9%86%D8%A7%20%D9%88%D8%A8%D9%83%20%D8%A3%D9%85%D8%B3%D9%8A%D9%86%D8%A7%20.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0907/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A8%D9%83%20%D8%A3%D9%85%D8%B3%D9%8A%D9%86%D8%A7%20%D9%88.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0810/%D8%A7%D9%84%D9%80%D9%84%D9%80%D9%87%D9%80%D9%85%20%D8%A3%D9%86%D8%AA%20%D8%B1%D8%A8%D9%8A.mp3",
    "https://archive.org/download/20260405_20260405_0810/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D8%AA%20%D8%B1%D8%A8%D9%8A%20%D8%AE%D9%84%D9%82%D8%AA%D9%86%D9%8A%20%D9%88%D8%A7%D9%86%D8%A7%20%D8%B9%D8%A8%D8%AF%D9%83.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0919/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%8A%20%D8%A3%D8%B3%D8%A7%D9%84%D9%83%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%88%D8%A7%D9%84%D8%B9%D8%A7%D9%81%D9%8A%D8%A9%20%20%D8%A3%D8%B0%D9%83%D8%A7%D8%B1.mp3"
],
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
    urls: [
    "https://archive.org/download/20260405_20260405_0933/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%84%D9%85%20%D8%A7%D9%84%D8%BA%D9%8A%D8%A8.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1705/%D9%8A%D8%A7%20%D8%AD%D9%8A%20%D9%8A%D8%A7%20%D9%82%D9%8A%D9%88%D9%85%20%D8%A8%D8%B1%D8%AD%D9%85%D8%AA%D9%83%20%D8%A3%D8%B3%D8%AA%D8%BA%D9%8A%D8%AB%20%D8%A3%D8%B5%D9%84%D8%AD%20%D9%84%D9%8A%20%D8%B4%D8%A3%D9%86%D9%8A%20%D9%83%D9%84%D9%87%20%D9%88%D9%84%D8%A7%20%D8%AA%D9%83%D9%84%D9%86%D9%8A%20%D8%A5%D9%84%D9%89%20%D9%86%D9%81%D8%B3%D9%8A%20%D8%B7%D8%B1%D9%81%D8%A9%20%D8%B9%D9%8A%D9%86%20%23%D8%AF%D8%B9%D8%A7%D8%A1.mp3",
    "https://archive.org/download/20260404_20260404_1705/%D9%8A%D8%A7%20%D8%AD%D9%8A%20%D9%8A%D8%A7%20%D9%82%D9%8A%D9%88%D9%85%20%D8%A8%D8%B1%D8%AD%D9%85%D8%AA%D9%83%20%D8%A3%D8%B3%D8%AA%D8%BA%D9%8A%D8%AB%20%D8%A3%D8%B5%D9%84%D8%AD%20%D9%84%D9%8A%20%D8%B4%D8%A3%D9%86%D9%8A%20%D9%83%D9%84%D9%87%20%D9%88%D9%84%D8%A7%20%D8%AA%D9%83%D9%84%D9%86%D9%8A%20%D8%A5%D9%84%D9%89%20%D9%86%D9%81%D8%B3%D9%8A%20%D8%B7%D8%B1%D9%81%D8%A9%20%D8%B9%D9%8A%D9%86.%23%D8%AF%D8%B9%D8%A7%D8%A1.mp3",
    "https://archive.org/download/20260404_20260404_1705/%D9%8A%D8%A7%D8%AD%D9%8A%20%D9%8A%D8%A7%D9%82%D9%8A%D9%88%D9%85%20%D8%A8%D8%B1%D8%AD%D9%85%D8%AA%D9%83%20%D8%A7%D8%B3%D8%AA%D8%BA%D9%8A%D8%AB%20%D8%A7%D8%B5%D9%84%D8%AD%20%D9%84%D9%8A%20%D8%B4%D8%A3%D9%86%D9%8A%20%D9%83%D9%84%D9%87%28%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%29.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1550/%D8%B1%D8%B6%D9%8A%D8%AA%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%D8%A7%20%D9%88%D8%A8%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%AF%D9%8A%D9%86%D8%A7%20%D9%88%D8%A8%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B1%D8%B3%D9%88%D9%84%D8%A7.mp3",
    "https://archive.org/download/20260404_20260404_1550/%D8%B1%D8%B6%D9%8A%D8%AA%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%D8%A7%20%D9%88%D8%A8%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%AF%D9%8A%D9%86%D8%A7%20%D9%88%D8%A8%D9%85%D8%AD%D9%85%D8%AF%20%D9%86%D8%A8%D9%8A%D8%A7.mp3",
    "https://archive.org/download/20260404_20260404_1550/%D8%B1%D8%B6%D9%8A%D8%AA%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%D8%A7%20%D9%88%D8%A8%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%AF%D9%8A%D9%86%D8%A7%20%D9%88%D8%A8%D9%85%D8%AD%D9%85%D8%AF%EF%B7%BA%20%D9%86%D8%A8%D9%8A%D8%A7%20-%20%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD.mp3",
    "https://archive.org/download/20260404_20260404_1550/%D8%B1%D8%B6%D9%8A%D8%AA%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%D8%A7.%20%D9%88%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%AF%D9%8A%D9%86%D8%A7.%D9%88%D8%A8%D9%85%D8%AD%D9%85%D8%AF%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D9%86%D8%A8%D9%8A%D8%A7%20%D9%88%D8%B1%D8%B3%D9%88%D9%84%D8%A7....mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1644/%D8%A8%D8%B3%D9%85%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B0%D9%8A%20%D9%84%D8%A7%20%D9%8A%D8%B6%D8%B1%20%D9%85%D8%B9%20%D8%A7%D8%B3%D9%85%D9%87%20%D8%B4%D9%8A%D8%A1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D8%B1%D8%B6%20%D9%88%D9%84%D8%A7%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%D9%88%D9%87%D9%88%20%D8%A7%D9%84%D8%B3%D9%85%D9%8A%D8%B9%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%D9%85..mp3",
    "https://archive.org/download/20260404_20260404_1644/%D8%A8%D8%B3%D9%85%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B0%D9%8A%20%D9%84%D8%A7%20%D9%8A%D8%B6%D8%B1%20%D9%85%D8%B9%20%D8%A7%D8%B3%D9%85%D9%87%20%D8%B4%D9%8A%D8%A1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B1%D8%B6%20%D9%88%D9%84%D8%A7%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%D9%88%20%D9%87%D9%88%20%D8%A7%D9%84%D8%B3%D9%85%D9%8A%D8%B9%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%D9%85%20%281%29.mp3",
    "https://archive.org/download/20260404_20260404_1644/%D8%A8%D8%B3%D9%85%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B0%D9%8A%20%D9%84%D8%A7%20%D9%8A%D8%B6%D8%B1%20%D9%85%D8%B9%20%D8%A7%D8%B3%D9%85%D9%87%20%D8%B4%D9%8A%D8%A1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B1%D8%B6%20%D9%88%D9%84%D8%A7%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%D9%88%20%D9%87%D9%88%20%D8%A7%D9%84%D8%B3%D9%85%D9%8A%D8%B9%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%D9%85.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1649/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%D8%B9%D8%AF%D8%AF%20%D8%AE%D9%84%D9%82%D9%87%20%D9%88%D8%B1%D8%B6%D8%A7%20%D9%86%D9%81%D8%B3%D9%87%20%D9%88%D8%B2%D9%86%D8%A9%20%D8%B9%D8%B1%D8%B4%D9%87%20%D9%88%D9%85%D8%AF%D8%A7%D8%AF%20%D9%83%D9%84%D9%85%D8%A7%D8%AA%D9%87.mp3",
    "https://archive.org/download/20260404_20260404_1649/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%D8%B9%D8%AF%D8%AF%20%D8%AE%D9%84%D9%82%D9%87%20%D9%88%D8%B1%D8%B6%D8%A7%20%D9%86%D9%81%D8%B3%D9%87%20%D9%88%D8%B2%D9%86%D9%87%20%D8%B9%D8%B1%D8%B4%D9%87%20%D9%88%D9%85%D8%AF%D8%A7%D8%AF%20%D9%83%D9%84%D9%85%D8%A7%D8%AA%D9%87%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1653/%28%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%A8%D8%AF%D9%86%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%B3%D9%85%D8%B9%D9%8A%20%29%20%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1.mp3",
    "https://archive.org/download/20260404_20260404_1653/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%A8%D8%AF%D9%86%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%B3%D9%85%D8%B9%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%89%20%D8%A8%D8%B5%D8%B1%D9%89%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D8%A3%D9%86%D8%AA%20%20%D8%A3%D8%B0%D9%83%D8%A7%D8%B1.mp3",
    "https://archive.org/download/20260404_20260404_1653/%D9%85%D9%86%20%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%A1%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%A8%D8%AF%D9%86%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%B3%D9%85%D8%B9%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B9%D8%A7%D9%81%D9%86%D9%8A%20%D9%81%D9%8A%20%D8%A8%D8%B5%D8%B1%D9%8A.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1659/%D8%A7%D9%84%D9%84%D9%87%D9%80%D9%85%20%D8%A5%D9%86%D9%80%D9%8A%20%D8%A3%D8%B9%D9%80%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%A7%D9%84%D9%83%D9%80%D9%81%D8%B1%20%20%D9%88%D8%A7%D9%84%D9%81%D9%80%D9%82%D8%B1.mp3",
    "https://archive.org/download/20260404_20260404_1659/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%8A%20%D8%A3%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%A7%D9%84%D9%83%D9%81%D8%B1%20%D9%88%D8%A7%D9%84%D9%81%D9%82%D8%B1.mp3",
    "https://archive.org/download/20260404_20260404_1659/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%8A%20%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%A7%D9%84%D9%83%D9%81%D8%B1%20%D9%88%D8%A7%D9%84%D9%81%D9%82%D8%B1%20%D9%88%D8%A3%D8%B9%D9%88%D8%B0%D8%A8%D9%83%20%D9%85%D9%86%20%D9%85%D9%86%20%D8%B9%D8%B0%D8%A7%D8%A8%20%D8%A7%D9%84%D9%82%D8%A8%D8%B1.mp3",
    "https://archive.org/download/20260404_20260404_1659/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%8A%20%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%A7%D9%84%D9%83%D9%81%D8%B1%20%D9%88%D8%A7%D9%84%D9%81%D9%82%D8%B1%20%D9%88%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%B9%D8%B0%D8%A7%D8%A8%20%D8%A7%D9%84%D9%82%D8%A8%D8%B1%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84..mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1738/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%89%20%D8%A3%D8%B9%D9%88%D8%B0.mp3",
    "https://archive.org/download/20260404_20260404_1738/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%8A%20%D8%A3%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%A7%D9%84%D9%87%D9%85%20%D9%88%D8%A7.mp3",
    "https://archive.org/download/20260404_20260404_1738/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%89%20%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D8%A7%D9%84%D9%87%D9%85%20.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1718/%23%D8%AF%D8%B9%D8%A7%D8%A1%20-%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%8A%20%D8%A3%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D8%A3%D9%86%20%D8%A3%D8%B4%D8%B1%D9%83%20%D8%A8%D9%83%20%D9%88%D8%A3%D9%86%D8%A7%20%D8%A3%D8%B9%D9%84%D9%85%20%20l%20%D8%AD%D8%A7%D9%84%D8%AA%D9%8A%20%D8%A7%D9%84%D8%AF%D8%B9%D9%88%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20260404_20260404_1718/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D8%A7%20%D9%86%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%20%D9%85%D9%86%20%D9%86%D8%B4%D8%B1%D9%83%20%D8%A8%D9%83%20%D8%B4%D9%8A%D8%A6%D8%A7%20%D9%86%D8%B9%D9%84%D9%85%D9%87%20%D9%88%D9%86%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%D9%83%20%D9%84%D9%85%D8%A7%20%D9%84%D8%A7%20%D9%86%D8%B9%D9%84%D9%85%D9%87.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1712/%D8%A3%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%D9%84%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AA%D8%A7%D9%85%D8%A7%D8%AA%20%D9%85%D9%86%20%D8%B4%D8%B1%20%D9%85%D8%A7%20%D8%AE%D9%84%D9%82.mp3",
    "https://archive.org/download/20260404_20260404_1712/%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%D9%84%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AA%D8%A7%D9%85%D8%A7%D8%AA%20%D9%85%D9%86%20%D8%B4%D8%B1%20%D9%85%D8%A7%20%D8%AE%D9%84%D9%82%20%281%29.mp3",
    "https://archive.org/download/20260404_20260404_1712/%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%D9%84%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AA%D8%A7%D9%85%D8%A7%D8%AA%20%D9%85%D9%86%20%D8%B4%D8%B1%20%D9%85%D8%A7%20%D8%AE%D9%84%D9%82%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84..mp3",
    "https://archive.org/download/20260404_20260404_1712/%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D9%83%D9%84%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AA%D8%A7%D9%85%D8%A7%D8%AA%20%D9%85%D9%86%20%D8%B4%D8%B1%20%D9%85%D8%A7%20%D8%AE%D9%84%D9%82.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1606/%28%D8%AD%D8%B3%D8%A8%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AA%D9%88%D9%83%D9%84%D8%AA%20%D9%88%D9%87%D9%88%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%B4%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%29%20%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD.mp3",
    "https://archive.org/download/20260404_20260404_1606/%D8%AD%D8%B3%D8%A8%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AA%D9%88%D9%83%D9%84%D8%AA%20%20%D9%88%D9%87%D9%88%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%B4%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85.mp3",
    "https://archive.org/download/20260404_20260404_1606/%D8%AD%D8%B3%D8%A8%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%D9%87%D9%88%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AA%D9%88%D9%83%D9%84%D8%AA%20%D9%88%D9%87%D9%88%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%B4%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%287%20%D9%85%D8%B1%D8%A7%D8%AA%29.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1901/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20..mp3",
    "https://archive.org/download/20260618_20260618_2021/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%20%D8%B5%D9%84%20.mp3",
    "https://archive.org/download/20260404_20260404_1901/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20.mp3",
    "https://archive.org/download/20260524_20260524_1140/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84.mp3",
    "https://archive.org/download/20260404_20260404_1901/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20.mp3",
    "https://archive.org/download/20260404_20260404_1901/%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20.mp3"
],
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

  ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (×100)",

  en: "There is no god but Allah alone, with no partner. To Him belongs the dominion and to Him belongs all praise, and He is over all things capable (×100)",

  target: 100,
  url: null,
  urls: [
    "https://archive.org/download/1_20250605_20250605_1152/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%AD%D8%AF%D9%87%20%D9%84%D8%A7%20%D8%B4%D8%B1%D9%8A%D9%83%20%D9%84%D9%87%20%D9%84%D9%87%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%88%D9%84%D9%87%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%88%D9%87%D9%88%20%D8%B9%20%281%29.mp3",
    "https://archive.org/download/20260524_20260524_1326/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20250605_20250605_1209/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%AD%D8%AF%D9%87%20%D9%84%D8%A7%20%D8%B4%D8%B1%D9%8A%D9%83%20%D9%84%D9%87%20%D9%84%D9%87%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%88%D9%84%D9%87%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%88%D9%87%D9%88%20%D8%B9.mp3"
  ],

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
  urls: [
    "https://archive.org/download/20260403_20260403_2052/%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A7%D8%AA%D9%88%D8%A8%20%D8%A7%D9%84%D9%8A%D9%87.mp3",
    "https://archive.org/download/20260403_20260403_2052/%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%D8%A7%D9%84%D9%84%D9%87%20%D8%B4%D9%8A%D8%AE%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A.mp3",
    "https://archive.org/download/20260403_20260403_2052/%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A3%D8%AA%D9%88%D8%A8%20%D8%A5%D9%84%D9%8A%D9%87%20%D8%B4%D9%8A%D8%AE%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A.mp3",
    "https://archive.org/download/20260403_20260403_2052/%D8%B1%D8%AF%D8%AF%20100%D9%85%D8%B1%D9%87%20%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A7%D8%AA%D9%88%D8%A8%20%D8%A5%D9%84%D9%8A%D9%87.mp3"
  ],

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
  urls: [
    "https://archive.org/download/100-hd_202604/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20100%20%D9%85%D8%B1%D8%A9%20%20HD%20%D8%A8%D8%B5%D9%88%D8%AA%20%D9%88%20%D8%B5%D9%88%D8%B1%D8%A9%20%D9%88%20%D8%B9%D8%AF%D8%AF.mp3",
    "https://archive.org/download/100-hd_202604/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%D9%85%D9%83%D8%B1%D8%B1%D8%A9%20100%20%D9%85%D8%B1%D8%A9..%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D9%82%D9%85%D9%8A.mp3"
  ],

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
    urls: [
    "https://archive.org/download/100_20260403_202604/%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81%20_%20%D9%85%D9%86%20%D9%82%D8%A7%D9%84%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%20%D8%BA%D8%B1%D8%B3%D8%AA%20%D9%84%D9%87%20%D9%86%D8%AE%D9%84%D8%A9%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AC%D9%86%D8%A9.mp3",
    "https://archive.org/download/100_20260403_202604/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20100%20%D9%85%D8%B1%D9%87.mp3",
    "https://archive.org/download/100_20260403_202604/%D9%81%D8%B6%D9%84%20%D9%82%D9%88%D9%84%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20.mp3",
    "https://archive.org/download/100_20260403_202604/%D9%85%D9%86%20%D9%82%D8%A7%D9%84%20%28%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D8%A9.mp3",
    "https://archive.org/download/100_20260403_202604/%D9%85%D9%86%20%D9%82%D8%A7%D9%84%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%D8%BA%D8%B1%D8%B3%D8%AA%20%D9%84%D9%87%20%D9%86%D8%AE%D9%84%D9%87%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AC%D9%86%D9%87..mp3"
],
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
    urls: [
    "https://archive.org/download/20260403_20260403_2128/%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20%20%28%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%29.mp3",
    "https://archive.org/download/20260403_20260403_2128/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A8%D8%AD%D9%85%D8%AF%D9%87%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D9%85%D9%83%D8%B1%D8%B1.mp3"
],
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
    urls: [
    "https://archive.org/download/20260403_20260403_2017/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%84%D9%84%D9%87%20%D9%88%D9%84%D8%A7%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A7%D9%84%D9%84%D9%87%20%D8%A3%D9%83%D8%A8%D8%B1%23%D8%AA%D8%B3%D8%A8%D9%8A%D8%AD%20%23%D8%AA%D8%B3%D8%A8%D9%8A%D8%AD%D8%A7%D8%AA%20%23%D8%B1%D8%B3%D9%88%D9%84%D8%A7%D9%84%D9%84%D9%87%20%23%D8%A7%D9%83%D8%B3%D8%A8%D9%84%D9%88%D8%B1%23shorts%23short.mp3",
    "https://archive.org/download/20260403_20260403_2017/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%84%D9%84%D9%87%20%D9%88%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%83%D8%A8%D8%B1.mp3"
],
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
    urls: [
    "https://archive.org/download/20260531_20260531_1135/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%D9%84%D9%84%D9%87.mp3"
],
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
    urls: [
    "https://archive.org/download/20260403_20260403_2046/%D9%84%D8%A7%20%D8%AD%D9%88%D9%84%20%D9%88%D9%84%D8%A7%20%D9%82%D9%88%D8%A9%20%D8%A7%D9%84%D8%A7%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84..mp3",
    "https://archive.org/download/20260403_20260403_2046/%D9%84%D8%AA%D9%8A%D8%B3%D9%8A%D8%B1%20%D8%A7%D9%85%D9%88%D8%B1%D9%83%20%D8%B9%D9%84%D9%8A%D9%83%20%D8%AA%D9%83%D8%B1%D8%A7%D8%B1%20%D9%82%D9%88%D9%84%20%D9%84%D8%A7%D8%AD%D9%88%D9%84%20%D9%88%D9%84%D8%A7%20%D9%82%D9%88%D8%A9%20%D8%A7%D9%84%D8%A7%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85.mp3",
    "https://archive.org/download/20260403_20260403_2046/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%AD%D9%88%D9%82%D9%84%D8%A9%20_%20%28%20%D9%84%D8%A7%20%D8%AD%D9%88%D9%84%20%D9%88%D9%84%D8%A7%20%D9%82%D9%88%D8%A9%20%D8%A5%D9%84%D8%A7%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%29.mp3"
],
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
    urls: [
    "https://archive.org/download/la-ilaha-illa-allah-nashid-mishary-alafasy/%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A%20La%20Ilaha%20Illa%20Allah%20Nashid%20Mishary%20Alafasy.mp3",
    "https://archive.org/download/la-ilaha-illa-allah-nashid-mishary-alafasy/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%85%D9%83%D8%B1%D8%B1%D8%A9%20100%20%D9%85%D8%B1%D8%A9.mp3"
],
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
    urls: [
    "https://archive.org/download/20260404_20260404_1728/%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D8%A7%D9%84%D8%B0%D9%8A%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%D8%A7%D9%84%D8%AD%D9%8A%20%D8%A7%D9%84%D9%82%D9%8A%D9%88%D9%85%20%D9%88%D8%A3%D8%AA%D9%88%D8%A8%20%D8%A5%D9%84%D9%8A%D9%87%20%20%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%A7%D8%B1.mp3",
    "https://archive.org/download/20260404_20260404_1730/%D8%A3%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B0%D9%8A%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%D8%A7%D9%84%D8%AD%D9%8A%20%D8%A7%D9%84%D9%82%D9%8A%D9%88%D9%85%20%D9%88%D8%A7%D8%AA%D9%88%D8%A8%20%D8%A5%D9%84%D9%8A%D9%87.mp3",
    "https://archive.org/download/20260404_20260404_1730/%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D8%A7%D9%84%D8%B0%D9%8A%20%D9%84%D8%A7%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%D8%A7%D9%84%D8%AD%D9%8A%20%D8%A7%D9%84%D9%82%D9%8A%D9%88%D9%85%20%D9%88%D8%A3%D8%AA%D9%88%D8%A8%20%D8%A5%D9%84%D9%8A%D9%87.mp3"
],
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
    urls: [
    "https://archive.org/download/1_20260404_20260404_1734/%D9%8A%D8%A7%D8%B1%D8%A8%20%D9%84%D9%83%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%83%D9%85%D8%A7%20%D9%8A%D9%86%D8%A8%D8%BA%D9%8A%20%D9%84%D8%AC%D9%84%D8%A7%D9%84%20%D9%88%D8%AC%D9%87%D9%83%20%D9%88%D8%B9%D8%B8%D9%8A%D9%85%20%D8%B3%D9%84%D8%B7%D8%A7%D9%86%D9%83%20%281%29.mp3",
    "https://archive.org/download/1_20260404_20260404_1734/%D9%8A%D8%A7%D8%B1%D8%A8%20%D9%84%D9%83%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%83%D9%85%D8%A7%20%D9%8A%D9%86%D8%A8%D8%BA%D9%8A%20%D9%84%D8%AC%D9%84%D8%A7%D9%84%20%D9%88%D8%AC%D9%87%D9%83%20%D9%88%D8%B9%D8%B8%D9%8A%D9%85%20%D8%B3%D9%84%D8%B7%D8%A7%D9%86%D9%83.mp3"
],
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
    urls: [
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D8%BA%D8%A7%D9%85%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%EF%B7%BA%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3"
],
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
    urls: [
    "https://archive.org/download/20260419_20260419_1500/%D8%B7%D9%8A%D8%A8%20%D8%B5%D9%84.mp3",
    "https://archive.org/download/mix_20260524_202605/mix%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D9%8A%D8%A7%20%D8%A7%D8%AE%D9%89%20%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%B7%D9%8A%D8%A8%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%A7%D9%85%D8%AC%D8%AF%20%D8%B5%D9%84%D9%88%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3"
],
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
    urls: [
    "https://archive.org/download/20260503_20260503_1328/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%A7%D9%85%D8%AF%20%D8%AC%D8%A7%D8%B2%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20260524_20260524_1140/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%B7%D9%8A%D8%A8%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20260420_20260420_1931/%D9%8A%D8%A7%20%D8%A7%D8%AE%D9%89%20%D8%B5%D9%84%D9%89.mp3",
    "https://archive.org/download/20260420_20260420_1931/%D8%A7%D9%85%D8%AC%D8%AF%20%D8%B5%D9%84%D9%88.mp3"
],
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
    urls: [
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3"
],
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
    urls: [
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D8%BA%D8%A7%D9%85%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%EF%B7%BA%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3"
],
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
   urls: [
  "https://archive.org/download/1s_20261112/1s.mp3",
  "https://archive.org/download/1s_20261112/2s.mp3",
  "https://archive.org/download/1s_20261112/3s.mp3",
  "https://archive.org/download/1s_20261112/4s.mp3",
  "https://archive.org/download/1s_20261112/5s.mp3",
  "https://archive.org/download/6_20260613/6.mp3",
  "https://archive.org/download/s1_20260725/s.mp3",
  "https://archive.org/download/s1_20260725/s2.mp3",
  "https://archive.org/download/s1_20260725/s1.mp3",
  "https://archive.org/download/s1_20260725/s3.mp3",
  "https://archive.org/download/s1_20260725/s4.mp3",
  "https://archive.org/download/s1_20260725/s5.mp3",
  "https://archive.org/download/s1_20260725/s6.mp3",
  "https://archive.org/download/s1_20260725/s7.mp3",
  "https://archive.org/download/s1_20260725/s8.mp3",
  "https://archive.org/download/s1_20260725/s9.mp3",
  "https://archive.org/download/a12_20260820/a1.mp3",
  "https://archive.org/download/a12_20260820/a2.mp3",
  "https://archive.org/download/a12_20260820/a3.mp3",
  "https://archive.org/download/a12_20260820/a4.mp3",
  "https://archive.org/download/a12_20260820/a5.mp3",
  "https://archive.org/download/a12_20260820/a6.mp3",
  "https://archive.org/download/a12_20260820/a7.mp3",
  "https://archive.org/download/a12_20260820/a8.mp3",
  "https://archive.org/download/a12_20260820/a9.mp3",
  "https://archive.org/download/a12_20260820/a10.mp3",
  "https://archive.org/download/a12_20260820/a11.mp3",
  "https://archive.org/download/a12_20260820/a12.mp3",
  "https://archive.org/download/2a_20261119/1a.mp3",
  "https://archive.org/download/2a_20261119/2a.mp3",
  "https://archive.org/download/2a_20261119/3a.mp3",
  "https://archive.org/download/2a_20261119/4a.mp3",
  "https://archive.org/download/2a_20261119/5a.mp3",
  "https://archive.org/download/q3_20260917/q1.mp3",
  "https://archive.org/download/q3_20260917/q2.mp3",
  "https://archive.org/download/q3_20260917/q3.mp3",
  "https://archive.org/download/q3_20260917/q4.mp3",
  "https://archive.org/download/q3_20260917/q5.mp3",
  "https://archive.org/download/q3_20260917/q6.mp3"

],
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
    urls: [
    "https://archive.org/download/4_20251207_20251207/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%284%29.mp3",
    "https://archive.org/download/fdownloader.net-3294164964091569-128kbps/FDownloader.net-3294164964091569-%28128kbps%29.mp3",
    "https://archive.org/download/20260419_20260419_1500/mix%D8%B7%D9%8A%D8%A8%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%A7%D9%85%D8%AC%D8%AF%20%D8%B5%D9%84%D9%88%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/snap-save.io-886325387083404-128kbps/SnapSave.io-886325387083404-%28128kbps%29.mp3",
    "https://archive.org/download/20250718_20250718_1227/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3",
    "https://archive.org/download/20260503_20260503_1328/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%A7%D9%85%D8%AF%20%D8%AC%D8%A7%D8%B2%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20260517_20260517_1245/%D8%A7%D9%86%D9%87%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/mix_20260524_202605/mix%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/20260617_20260617_1050/%D8%B5%D9%84%20%D9%8A%D8%A7%D8%B1%D8%A8%D9%8A%20%D8%B9%D9%84%D9%8A%D9%87%20.mp3",
    "https://archive.org/download/20260618_20260618_2021/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%20%D8%B5%D9%84%20.mp3",
    "https://archive.org/download/reel-audio-95036/ReelAudio-95036.mp3",
    "https://archive.org/download/2_20260614_20260614/%D8%B51.mp3",
    "https://archive.org/download/2a_20261119/1a.mp3",
   "https://archive.org/download/2a_20261119/2a.mp3",
   "https://archive.org/download/2a_20261119/3a.mp3",
   "https://archive.org/download/2a_20261119/4a.mp3",
   "https://archive.org/download/2a_20261119/5a.mp3",
    "https://archive.org/download/1s_20261112/1s.mp3",
   "https://archive.org/download/1s_20261112/2s.mp3",
   "https://archive.org/download/1s_20261112/3s.mp3",
   "https://archive.org/download/1s_20261112/4s.mp3",
   "https://archive.org/download/1s_20261112/5s.mp3",
    "https://archive.org/download/s3_20260715/s1.mp3",
    "https://archive.org/download/s3_20260715/s3.mp3",
    "https://archive.org/download/s3_20260715/s4.mp3",
    "https://archive.org/download/6_20260613/1.mp3",
    "https://archive.org/download/6_20260613/2.mp3",
    "https://archive.org/download/6_20260613/3.mp3",
    "https://archive.org/download/6_20260613/4.mp3",
    "https://archive.org/download/6_20260613/5.mp3",
    "https://archive.org/download/6_20260613/6.mp3",
    "https://archive.org/download/s1_20260725/s2.mp3",
    "https://archive.org/download/s1_20260725/s1.mp3",
    "https://archive.org/download/s1_20260725/s3.mp3",
    "https://archive.org/download/s1_20260725/s4.mp3",
    "https://archive.org/download/s1_20260725/s5.mp3",
    "https://archive.org/download/s1_20260725/s6.mp3",
    "https://archive.org/download/s1_20260725/s7.mp3",
    "https://archive.org/download/s1_20260725/s8.mp3",
    "https://archive.org/download/s1_20260725/s9.mp3",
    "https://archive.org/download/s3_20260715/s2.mp3",
    "https://archive.org/download/s3_20260715/s5.mp3",
    "https://archive.org/download/s3_20260715/s6.mp3",
    "https://archive.org/download/f-1_20260217/F0.mp3",
    "https://archive.org/download/91414_202604/1227.mp3",
    "https://archive.org/download/91414_202604/1231.mp3",
    "https://archive.org/download/91414_202604/1239.mp3",
    "https://archive.org/download/91414_202604/12511.mp3",
    "https://archive.org/download/91414_202604/12851.mp3",
    "https://archive.org/download/91414_202604/12920.mp3",
    "https://archive.org/download/91414_202604/14712.mp3",
    "https://archive.org/download/91414_202604/14776.mp3",
    "https://archive.org/download/91414_202604/15379.mp3",
    "https://archive.org/download/91414_202604/2035.mp3",
    "https://archive.org/download/91414_202604/216988.mp3",
    "https://archive.org/download/91414_202604/21762.mp3",
    "https://archive.org/download/91414_202604/237.mp3",
    "https://archive.org/download/91414_202604/7875.mp3",
    "https://archive.org/download/91414_202604/8440.mp3",
    "https://archive.org/download/91414_202604/866.mp3",
    "https://archive.org/download/91414_202604/8672.mp3",
    "https://archive.org/download/91414_202604/9116.mp3",
    "https://archive.org/download/91414_202604/91414.mp3",
    "https://archive.org/download/91414_202604/9169.mp3",
    "https://archive.org/download/91414_202604/9350.mp3",
    "https://archive.org/download/91414_202604/9353.mp3",
    "https://archive.org/download/91414_202604/93639.mp3",
    "https://archive.org/download/91414_202604/94039.mp3",
    "https://archive.org/download/91414_202604/9586.mp3",
    "https://archive.org/download/91414_202604/9831.mp3",
    "https://archive.org/download/s3_20260715/s7.mp3",
    "https://archive.org/download/s3_20260715/s8.mp3",
    "https://archive.org/download/s3_20260715/s9.mp3",
    "https://archive.org/download/s3_20260715/s10.mp3",
    "https://archive.org/download/s3_20260715/s11.mp3",
    "https://archive.org/download/s3_20260715/s12.mp3",
    "https://archive.org/download/a12_20260820/a1.mp3",
    "https://archive.org/download/a12_20260820/a3.mp3",
    "https://archive.org/download/a12_20260820/a4.mp3",
    "https://archive.org/download/a12_20260820/a5.mp3",
    "https://archive.org/download/a12_20260820/a6.mp3",
    "https://archive.org/download/a12_20260820/a7.mp3",
    "https://archive.org/download/a12_20260820/a8.mp3",
    "https://archive.org/download/a12_20260820/a9.mp3",
    "https://archive.org/download/a12_20260820/a11.mp3",
    "https://archive.org/download/a12_20260820/a12.mp3",
    "https://archive.org/download/20260524_20260524_1140/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/100-.-salawat-repeated-100-times-1/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%D9%85%D9%83%D8%B1%D8%B1%D8%A9%20100%20%D9%85%D8%B1%D8%A9%20.%20Salawat%20-%20repeated%20100%20times.mp3",
    "https://archive.org/download/100-.-salawat-repeated-100-times-1/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%84%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84.mp3",
    "https://archive.org/download/100-.-salawat-repeated-100-times-1/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D9%85%D9%86%D8%B5%D9%88%D8%B1%20%D8%A7%D9%84%D8%B3%D8%A7%D9%84%D9%85%D9%8A%20..mp3",
    "https://archive.org/download/100-.-salawat-repeated-100-times-1/%D9%86%D8%BA%D9%85%D8%A9%20%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%EF%B7%BA.mp3",
    "https://archive.org/download/100-.-salawat-repeated-100-times-1/%D9%86%D8%BA%D9%85%D8%A9%20%D8%A7%D8%B4%D8%B9%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9%202022%20%28%20%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%29%20%D9%86%D8%BA%D9%85%D8%A7%D8%AA%20%D8%AC%D9%88%D8%A7%D9%84%20%23%D9%86%D8%BA%D9%85%D8%A7%D8%AA%20%23%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9.mp3",
    "https://archive.org/download/100-.-salawat-repeated-100-times-1/%D9%86%D8%BA%D9%85%D8%A9%20%D8%B1%D8%B3%D8%A7%D8%A6%D9%84%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A3%D8%B5%D9%88%D8%A7%D8%AA%20%D8%A2%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D9%86%D8%B7%D9%82.mp3",
    "https://archive.org/download/1_20260305_20260305_1506/1.mp3",
    "https://archive.org/download/20260102_20260102_0931/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D8%B1%D8%A7%D9%85%D9%89.mp3",
    "https://archive.org/download/20260113_20260113_1153/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%A7%D9%84%D8%B7%D8%A8%D9%84%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/fawyid-yqz-d-5ex-01iw/%D9%85%D8%A7%20%D9%85%D8%B9%D9%86%D9%89%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%EF%B7%BA%20%23Fawyid%20%5BYqzD5ex01iw%5D.mp3",
    "https://archive.org/download/20251209_20251209_2006/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D8%B5%D9%88%D8%AA%20%D9%8A%D8%B2%D9%84%D8%B2%D9%84%20%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8%20%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%89%20%D9%88%D8%B3%D9%84%D9%85%20%D9%88%D8%A8%D8%A7%D8%B1%D9%83%20%D8%B9%D9%84%D9%89%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/20251228_20251228_2132/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp3",
    "https://archive.org/download/20260201_20260201_1352/%D8%B5%D8%A7%D9%84%D8%AD%20%D8%A7%D9%84%D8%AC%D8%B9%D9%81%D8%B1%D8%A7%D9%88%D9%8A%20%D9%8A%D8%B0%D9%83%D8%B1%D9%86%D8%A7%20%D8%A8%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20.mp3",
    "https://archive.org/download/20251229_20251229_0925/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A%20.mp3",
    "https://archive.org/download/mp-3cut.net_20251213/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%D8%A3%D9%85%D8%AC%D8%AF%20%D8%B3%D9%85%D9%8A%D8%B1%20%28mp3cut.net%29.m4a",
    "https://archive.org/download/20251209_20251209_2009/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%8A%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%85%D9%86%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%8A%D8%A7%20%D8%B5%D9%88%D9%81%D9%8A%D8%A7%20%D8%A7%D8%B3%D8%B7%D9%86%D8%A8%D9%88%D9%84.mp3",
    "https://archive.org/download/20260120_20260120_1014/%D9%85%D9%86%20%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%89%20%D9%88%D8%A7%D8%AD%D8%AF%D8%A9.mp3",
    "https://archive.org/download/20251213_20251213_2256/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%81%D9%82%D9%8A%D9%87.mp3",
    "https://archive.org/download/20251229_20251229_1841/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20260102_20260102_0931/%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%8A%D9%83%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A7%D9%85%D9%89.mp3",
    "https://archive.org/download/20250718_20250718_1224/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%84%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3",
    "https://archive.org/download/reel-audio-46487/ReelAudio-46487.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/6.mp3",
    "https://archive.org/download/fdo-5/FDo1.mp3",
    "https://archive.org/download/mix-saly/mix%20saly.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/2%20%282%29.mp3",
    "https://archive.org/download/f-1_20260217/F1.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%B7%D9%8A%D8%A8%20%D8%B5%D9%84.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D9%8A%D8%A7%20%D8%A7%D8%AE%D9%89%20%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20260404_20260404_1606/%28%D8%AD%D8%B3%D8%A8%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AA%D9%88%D9%83%D9%84%D8%AA%20%D9%88%D9%87%D9%88%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%B4%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%29%20%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD.mp3",
    "https://archive.org/download/ssstik.io_1766954176247/ssstik.io_1766954176247.mp3",
    "https://archive.org/download/20251210_20251210_2124/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%8A%20%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/ssstik.io_1768297915735/ssstik.io_1768297915735.mp3",
    "https://archive.org/download/10000_202512/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D9%85%D9%83%D8%B1%D8%B1%D8%A9%2010000%20%D9%85%D8%B1%D8%A9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%B1%D9%88%D8%B9%D8%A9.mp3",
    "https://archive.org/download/20251210_20251210_2021/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D8%A7%D9%86..mp3",
    "https://archive.org/download/f-1_20260217/F2.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/3.mp3",
    "https://archive.org/download/reel-audio-83233/ReelAudio-83233.mp3",
    "https://archive.org/download/ssstik.io_1766954217875/ssstik.io_1766954217875.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20250718_20250718_1236/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%20%EF%B7%BA%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3",
    "https://archive.org/download/20251213_20251213_2259/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%80%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7.mp3",
    "https://archive.org/download/reel-audio-11955/ReelAudio-11955.mp3",
    "https://archive.org/download/20260201_20260201_1352/%D8%B5%D8%A7%D9%84%D8%AD%20%D9%88%D8%A3%D9%86%D8%B3%20%D8%A8%D9%8A%D8%B0%D9%83%D8%B1%D9%88%D9%83%D9%85%20%D8%A8%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp3",
    "https://archive.org/download/20251228_20251228_2142/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89.mp3",
    "https://archive.org/download/20251210_20251210_2129/%D9%8A%D8%A7%D8%B9%D9%85%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%2C%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%85%D9%86%20%D8%A3%D8%B9%D9%85%D8%A7%D9%82%20%D8%B9%D9%85%D9%82%D9%83%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%89.mp3",
    "https://archive.org/download/20251209_20251209_2034/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%8A%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%88%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%87%20%D9%88%D8%B5%D8%AD%D8%A8%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A.mp3",
    "https://archive.org/download/fdownloader.net-902274921297368-128kbps/FDownloader.net-902274921297368-%28128kbps%29.mp3",
    "https://archive.org/download/20251226_20251226_0820/%D9%87%D9%88%20%D8%A7%D9%86%D8%AA%20%D9%81%D8%A7%D9%83%D8%B1%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20250718_20250718_1219/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84%20%D9%8A%D8%B1%D9%8A%D8%AD%20%D8%A7%D9%84%D9%86%D9%81%D8%B3%20%D9%88%D9%8A%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D9%82%D9%84%D8%A8%20%20%EF%BD%9C%EF%BD%9C%20.mp3",
    "https://archive.org/download/20251209_20251209_2100/%D8%B5%D9%8A%D8%BA%D8%A9%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%23%D8%B9%D8%AB%D9%85%D8%A7%D9%86%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3.mp3",
    "https://archive.org/download/ssstik.io_1766955345022/ssstik.io_1766955345022.mp3",
    "https://archive.org/download/fdo-5/FDo2.mp3",
    "https://archive.org/download/20260404_20260404_1606/%D8%AD%D8%B3%D8%A8%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A5%D9%84%D8%A7%20%D9%87%D9%88%20%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AA%D9%88%D9%83%D9%84%D8%AA%20%20%D9%88%D9%87%D9%88%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%B4%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/7.mp3",
    "https://archive.org/download/20250625_20250625_1856/%D9%86%D8%BA%D9%85%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%AF%D9%88%D9%86%20%D8%A5%D9%8A%D9%82%D8%A7%D8%B9%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF.mp3",
    "https://archive.org/download/20251209_20251209_2104/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/re-citation-de-sourate-al-ahzab/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20R%C3%89CITATION%20de%20Sourate%20Al-Ahzab%20%23%D9%82%D8%B1%D8%A2%D9%86.mp3",
    "https://archive.org/download/ajozt-i-8-a-5-ss/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20__%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D8%A7%D9%86%20%5BAJoztI8A5Ss%5D.mp3",
    "https://archive.org/download/20251209_20251209_2141/%D8%B5%D9%8A%D8%BA%D8%A9%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D9%81%D8%B6%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A%20%D8%AD%D9%81%D8%B8%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20251229_20251229_1845/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A3%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/20250625_20250625_1901/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20-%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A%28%D8%AD%D8%A7%D9%84%D8%A7%D8%AA%20%D9%88%D8%AA%D8%B3%20.mp3",
    "https://archive.org/download/20251213_20251213_2132/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20-%20%D8%A3%D9%85%D8%AC%D8%AF.mp3",
    "https://archive.org/download/fdo-5/FDo3.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/8.mp3",
    "https://archive.org/download/snap-save.io-2075488939960496-128kbps/SnapSave.io-2075488939960496-%28128kbps%29.mp3",
    "https://archive.org/download/20251209_20251209_2205/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20-%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/20251228_20251228_2144/%D8%AD%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D9%87%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/20260113_20260113_1154/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A3%D9%8A%D9%88%D8%A8%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20251210_20251210_2217/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/a-supplication-o-allah-send-blessings-upon-muhammad-peace-be-upon-him-prayers-upon-the-prop.../A%20supplication_%20O%20Allah%2C%20send%20blessings%20upon%20Muhammad%20%28peace%20be%20upon%20him%29%20%20Prayers%20upon%20the%20Prop....mp3",
    "https://archive.org/download/20251209_20251209_2200/%D8%B2%D9%8A%D8%AF%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/20251226_20251226_1100/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20.mp3",
    "https://archive.org/download/Hesn_Al_Moslem_uP_bY_mUSLEm/Hesn_uP_bY_mUSLEm-108.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/9.mp3",
    "https://archive.org/download/fdo-5/FDo4.mp3",
    "https://archive.org/download/20260404_20260404_1606/%D8%AD%D8%B3%D8%A8%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%D9%87%D9%88%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AA%D9%88%D9%83%D9%84%D8%AA%20%D9%88%D9%87%D9%88%20%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%B4%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%287%20%D9%85%D8%B1%D8%A7%D8%AA%29.mp3",
    "https://archive.org/download/20251229_20251229_0930/%D8%A5%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A8%D9%86%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A.mp3",
    "https://archive.org/download/20251228_20251228_2147/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%88%D8%B9%D9%84%D9%89%20%D8%A2%D9%84%D9%87%20%D9%88%D8%B5%D8%AD%D8%A8%D9%87.mp3",
    "https://archive.org/download/20251209_20251209_2110/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%B1%D8%B9%D8%AF%20%D8%A7%D9%84%D9%83%D8%B1%D8%AF%D9%8A.mp3",
    "https://archive.org/download/aqmb-wlq-4-sau-4n-dr-zw-jmha-8-hu-41-d-0-xg-pxksr-lbv-zw-kmt-4-nfqfo-wo-9-z-8-x-/AQMbWlq4Sau4nDrZwJMHA8HU-41D0XgPXKsrLBvZwKMT4NFQfoWo9Z8X9vpa7-2VrwUjwL_gBLjvdJ7IsWdrk5-U.mp3",
    "https://archive.org/download/you-tube_20251210/%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D8%B1%D8%A7%D8%A6%D8%B9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%20%20YouTube.mp3",
    "https://archive.org/download/20251209_20251209_2113/%D9%85%D8%A7%20%D8%A7%D8%AC%D9%85%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%A8%D8%A7%D9%84%D8%B5%D9%8A%D8%BA%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D9%8A%D8%AD%D8%A9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D9%87%D8%A7%D8%AF%D8%A6%20%D9%88%D9%85%D8%B1%D9%8A%D8%AD%20%20%23%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%23%D8%A7%D9%83%D8%B3%D8%A8%D9%84%D9%88%D8%B1%20%23%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20260113_20260113_1158/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A7%D9%84%D8%B7%D8%A8%D9%84%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/x-7-e-k-iafvc-0_202512/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7%20%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%D9%88%D8%A7%20%D8%AA%D8%B3%D9%84%D9%8A%D9%85%D8%A7%20-%20%D8%AC%D8%A7%D8%A8%D8%B1%20%D8%A7%D9%84%D9%82%D9%8A%D8%B7%D8%A7%D9%86%20%5BX7E_kIAFvc0%5D.mp3",
    "https://archive.org/download/20251209_20251209_2158/%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D9%81%D8%A5%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%AF%D9%88%D8%A7%D8%A1%20%21%21%20%D8%AA%D8%B0%D9%83%D9%8A%D8%B1%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8%20%D8%AD%D9%81%D8%B8%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%23%D8%AA%D8%A7%D8%A8%D8%B9%D9%88%D9%86%D8%A7.mp3",
    "https://archive.org/download/20251213_20251213_2301/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7%20%D8%B5%D9%84%D9%88%D8%A7.mp3",
    "https://archive.org/download/reel-audio-56558/ReelAudio-56558.mp3",
    "https://archive.org/download/fdo-5/FDo5.mp3",
    "https://archive.org/download/20251210_20251210_2136/%D9%8A%D8%A7%D8%B9%D9%85%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%89.mp3",
    "https://archive.org/download/20251213_20251213_2303/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D9%85%D8%B4%D8%A7%D8%B1%D8%A7.mp3",
    "https://archive.org/download/mp-3cut.net_202512/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%AF%D8%AF%20%D9%85%D8%A7%20%D8%B0%D9%83%D8%B1%D9%87%20%D8%A7%D9%84%D8%B0%D8%A7%D9%83%D8%B1%D9%88%D9%86%20%D9%88%D8%BA%D9%81%D9%84%20%D8%B9%D9%86%20%D8%B0%D9%83%D8%B1%D9%87%20%D8%A7%D9%84%D8%BA%D8%A7%D9%81%D9%84%D9%88%D9%86%20-%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%28mp3cut.net%29.mp3",
    "https://archive.org/download/20251210_20251210_2027/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%EF%B7%BA.mp3",
    "https://archive.org/download/20251207_20251207_1810/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%23%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/20251209_20251209_2027/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A.mp3",
    "https://archive.org/download/holyquran-512/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%A8%D9%86%D8%A7%20%20%23%D9%82%D8%B1%D8%A2%D9%86%D9%83%D8%B1%D9%8A%D9%85%20%23%D8%B0%D9%83%D8%B1%20%23holyquran512.mp3",
    "https://archive.org/download/20251209_20251209_2154/%D8%A3%D9%88%D8%B9%D9%8A%20%D8%AA%D8%B2%D9%87%D9%82%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%20%20%D9%81%D8%B6%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%85%D8%B1%D8%A8%D9%8A%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/20251213_20251213_2311/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%20%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D8%AD%D9%85%D8%AF%20%D8%B4%D8%B9%D8%A8%D8%A7%D9%86.mp3",
    "https://archive.org/download/20251228_20251228_2204/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/snap-save./SnapSave..mp3",
    "https://archive.org/download/fdo-5/FDow6.mp3",
    "https://archive.org/download/20251207_20251207_1816/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7%20%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20%23%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B5%D9%85%D8%AF.mp3",
    "https://archive.org/download/20251228_20251228_2215/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D8%A7%D9%84%D8%A8%D8%B1%D8%B2%D8%A7%D9%88%D9%89.mp3",
    "https://archive.org/download/20251209_20251209_2116/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/20251229_20251229_0947/%D8%A7%D9%84%D8%A7%D9%84%D8%A8%D8%A7%D9%86%D9%89%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp3",
    "https://archive.org/download/20251213_20251213_2129/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%88%D8%A2%D9%84%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A8%D9%8A%D8%B4%D9%87%20%D9%88%D8%A7%20%D8%A7%D9%84%D9%83%D8%B1%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20251210_20251210_2112/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D9%82%D8%A7%D8%AF%D8%B1%D8%A9%20%D8%AA%D8%BA%D9%8A%D8%B1%20%D8%AD%D9%8A%D8%A7%D8%AA%D9%83%20%D9%83%D9%84%D9%87%D8%A7%20%D8%AF%D9%86%D9%8A%D8%A7%20%D9%88%D8%AF%D9%8A%D9%86.mp3",
    "https://archive.org/download/20251207_20251207_1819/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B5%D9%85%D8%AF.mp3",
    "https://archive.org/download/ssstik.io_1766954842876/ssstik.io_1766954842876.mp3",
    "https://archive.org/download/20251214_20251214_1847/%D8%A3%D9%81%D8%B6%D9%84%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%EF%B7%BA%20..%20%D8%AA%D9%83%D9%81%D9%8A%D9%83%20%D9%87%D9%85%D9%83%20%D9%88%D8%AA%D8%BA%D9%81%D8%B1%20%D8%B0%D9%86%D8%A8%D9%83.mp3",
    "https://archive.org/download/20251213_20251213_2133/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.%D8%9F%21%20%23%D8%A3%D9%85%D8%AC%D8%AF.mp3",
    "https://archive.org/download/20251228_20251228_2213/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85.mp3",
    "https://archive.org/download/20251209_20251209_2149/%D8%AD%D8%A7%D9%84%D8%A7%D8%AA%20%D9%88%D8%A7%D8%AA%D8%B3%20%D8%A7%D8%A8%20%D8%B9%D9%86%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/ia-ohw-0z-wlw/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20-%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20%5BIaOHW0z-WLw%5D.mp3",
    "https://archive.org/download/20251228_20251228_2125/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/20251209_20251209_2120/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%B9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/489-i-7-ei-7-yy-u/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%91%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%8C%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84%20%D9%8A%D8%B1%D9%8A%D8%AD%20%D8%A7%D9%84%D9%86%D9%81%D8%B3%20%D9%88%D9%8A%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D9%82%D9%84%D8%A8%20%5B489I7Ei7YyU%5D.mp3",
    "https://archive.org/download/20251214_20251214_1846/%D8%B5%D9%8A%D8%BA%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%AD%D9%85%D8%AF%20%EF%B7%BA%20-%20%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3.mp3",
    "https://archive.org/download/20251213_20251213_2255/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A3%20%D9%87%D8%B2%D8%A7%D8%B9%20%D8%A7%D9%84%D8%A8%D9%84%D9%88%D8%B4%D9%8A.mp3",
    "https://archive.org/download/whats-app-audio-2025-12-14/WhatsApp%20Audio%202025-12-14.mp3",
    "https://archive.org/download/ssstik.io_1766955296353/ssstik.io_1766955296353.mp3",
    "https://archive.org/download/20251210_20251210_2202/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A.mp3",
    "https://archive.org/download/shorts_20251209/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8%20%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%DB%93%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%D9%85%D8%AD%D9%85%D8%AF%20%EF%B7%BA%20%23shorts.mp3",
    "https://archive.org/download/20251210_20251210_2033/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%A3%D9%81%D8%B6%D9%84%20%D8%B5%D9%8A%D8%BA%D8%A9%20%D9%84%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20251213_20251213_2254/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7%20%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%D9%88%D8%A7%20%D8%AA%D8%B3%D9%84%D9%8A%D9%85%D8%A7.mp3",
    "https://archive.org/download/20251210_20251210_2142/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%AD%D9%85%D9%8A%D8%AF%20%D9%83%D8%B4%D9%83%20%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20251207_20251207_1821/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%AE%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%AD%D8%B5%D8%B1%D9%8A.mp3",
    "https://archive.org/download/20251210_20251210_2150/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A7%D9%84%D9%83%D9%85%D9%84%D9%8A.mp3",
    "https://archive.org/download/20251213_20251213_2128/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%90%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%88%D8%B9%D9%84%D9%89%20%D8%A2%D9%84%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%83%D9%85%D8%A7%20%D8%B5%D9%84%D9%8A%D8%AA%20%D8%B9%D9%84%D9%89%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D9%82%D8%A7%D8%AF%D8%B1%20%D8%A7%D9%84%D9%83%D8%B1%D8%AF%D9%8A%20-.mp3",
    "https://archive.org/download/20251209_20251209_2031/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D9%85%D9%83%D8%B1%D8%B1%D8%A9.mp3",
    "https://archive.org/download/snap-save.io-1193185318859883-128kbps/SnapSave.io-1193185318859883-%28128kbps%29.mp3",
    "https://archive.org/download/20251213_20251213_2254/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84%20%D8%AC%D8%AF%D8%A7.mp3",
    "https://archive.org/download/ssstik.io_1766955247766/ssstik.io_1766955247766.mp3",
    "https://archive.org/download/20251210_20251210_2058/%D8%A3%D9%81%D8%B6%D9%84%20%D8%B5%D9%8A%D8%BA%D8%A9%20%D9%84%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%23%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%B2.mp3",
    "https://archive.org/download/20251207_20251207_1840/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A..%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A%20-%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87-.mp3",
    "https://archive.org/download/20251210_20251210_2041/%D9%85%D9%86%20%D9%81%D9%88%D8%A7%D8%A6%D8%AF%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%23%D9%85%D8%AD%D9%85%D8%AF%D8%A7%D9%84%D8%B9%D8%B1%D9%8A%D9%81%D9%8A%20%D8%B4%D8%A7%D8%B1%D9%83%20%D8%A7%D9%84%D9%85%D9%82%D8%B7%D8%B9%20%D9%88%D8%A7%D9%83%D8%B3%D8%A8%20%D8%A7%D9%84%D8%A3%D8%AC%D8%B1.mp3",
    "https://archive.org/download/20251209_20251209_2123/%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%D9%88%D8%A7%20%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/ssstik.i1766954806871/ssstik.i1766954806871.mp3",
    "https://archive.org/download/20251207_20251207_1903/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-.mp3",
    "https://archive.org/download/20251210_20251210_2100/%D9%83%D9%8A%D9%81%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AF.%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3.mp3",
    "https://archive.org/download/20251209_20251209_2015/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D8%BA%D8%A7%D9%85%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20251214_20251214_1841/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%20%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/20251228_20251228_2119/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D9%87%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA.mp3",
    "https://archive.org/download/20251213_20251213_2253/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7%20%20%D8%AE%D8%A7%D9%84%D8%AF%D8%A7%D9%84%D8%AC%D9%84%D9%8A%D9%84.mp3",
    "https://archive.org/download/20251210_20251210_2037/%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/20251213_20251213_2317/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%89.mp3",
    "https://archive.org/download/ssstik.io_1766955200782/ssstik.io_1766955200782.mp3",
    "https://archive.org/download/20251209_20251209_2018/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A7%D9%84%D8%A3%D9%85%D9%8A%20%D9%88%D8%B9%D9%84%D9%89%20%D8%A2%D9%84%D9%87%20%D9%88%D8%B5%D8%AD%D8%A8%D9%87%20%D9%88%D8%B3%D9%84%D9%85..mp3",
    "https://archive.org/download/20251210_20251210_2155/%D8%A3%D9%85%D8%B1%20%D8%B9%D8%B8%D9%8A%D9%85%20%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%D9%81%D8%B3%D9%87%20-%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%B9%D8%B0%D8%A8%D9%87%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A.mp3",
    "https://archive.org/download/20251228_20251228_2122/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D9%88%D8%B3%D9%84%D9%85%20%D9%88%D8%A8%D8%A7%D8%B1%D9%83%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
    "https://archive.org/download/3_20251207_20251207_1906/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%283%29.mp3",
    "https://archive.org/download/20251210_20251210_2044/%D8%A7%D9%84%D9%82%D9%88%D9%84%20%D8%A7%D9%84%D8%B5%D8%AD%D9%8A%D8%AD%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%85%D8%A9%20%20%D8%A5%D8%A8%D9%86%20%D8%B9%D8%AB%D9%8A%D9%85%D9%8A%D9%86%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20251228_20251228_2115/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A8%D8%B5%D9%88%D8%AA%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D8%A7%D9%84%D8%A8%D8%B1%D8%B2%D8%A7%D9%88%D9%89.mp3",
    "https://archive.org/download/20251209_20251209_2132/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/snap-save.io-1685484165406452-128kbps/SnapSave.io-1685484165406452-%28128kbps%29.mp3",
    "https://archive.org/download/ssstik.io_1766955140974/ssstik.io_1766955140974.mp3",
    "https://archive.org/download/snap-save.io-1326589291949180-128kbps/SnapSave.io-1326589291949180-%28128kbps%29.mp3",
    "https://archive.org/download/20251210_20251210_2146/%D8%A3%D9%83%D8%AB%D8%B1%D9%88%D8%A7%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%83%D8%B4%D9%83.mp3",
    "https://archive.org/download/pa-0a-4-uhbd-pk/%EF%B4%BF%20%D8%A5%D9%90%D9%86%D9%91%D9%8E%20%D8%A7%D9%84%D9%84%D9%91%D9%8E%D9%87%D9%8E%20%D9%88%D9%8E%D9%85%D9%8E%D9%84%D9%8E%D8%A7%D8%A6%D9%90%D9%83%D9%8E%D8%AA%D9%8E%D9%87%D9%8F%20%D9%8A%D9%8F%D8%B5%D9%8E%D9%84%D9%91%D9%8F%D9%88%D9%86%D9%8E%20%D8%B9%D9%8E%D9%84%D9%8E%D9%89%20%D8%A7%D9%84%D9%86%D9%91%D9%8E%D8%A8%D9%90%D9%8A%D9%91%D9%90%20%EF%B4%BE%20_%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%AE%D8%A7%D8%B4%D8%B9%D8%A9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%B1%D8%B9%D8%AF%20%D8%A7%D9%84%D9%83%D8%B1%D8%AF%D9%8A%20%F0%9F%8E%A7%20%5Bpa0a4UHbdPk%5D.mp3",
    "https://archive.org/download/20251210_20251210_2108/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/20251213_20251213_2304/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20_%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B9%D8%AC%D9%85%D9%8A.mp3",
    "https://archive.org/download/ii-._20251214/%D8%A3%D9%81%D8%B6%D9%84%20%D8%B5%D9%8A%D8%BA%D8%A9%20%D9%84%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20II%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AF.%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%87%D8%B4%D8%A7%D9%85%20%D8%B7%D8%A7%D9%87%D8%B1%D9%8A.mp3",
    "https://archive.org/download/20251209_20251209_2128/%D8%A7%D9%88%D8%B9%D9%89%20%D8%AA%D8%B2%D9%87%D9%82%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20251213_20251213_2313/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%89.mp3",
    "https://archive.org/download/20251210_20251210_2158/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D9%88%D9%85%20%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A.mp3",
    "https://archive.org/download/20251228_20251228_2111/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D8%B1%D8%B9%D8%AF%20%D8%A7%D9%84%D9%83%D8%B1%D8%AF%D9%89.mp3",
    "https://archive.org/download/20251228_20251228_2107/%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83.mp3",
    "https://archive.org/download/20251207_20251207_1843/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20_%20%20%D8%A8%D8%AF%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A.mp3",
    "https://archive.org/download/ssstik.io_1766955057035/ssstik.io_1766955057035.mp3",
    "https://archive.org/download/20260612_20260612_1458/%D8%B5%D9%84.mp3",
    "https://archive.org/download/20260611_20260611_1103/%D8%B5%D9%84.mp3",
    "https://archive.org/download/20260612_20260612_1458/%D8%B5%D9%84%D9%89.mp3",
    "https://archive.org/download/20260611_20260611_1103/%D8%A8%D8%AA%D8%B5%D9%84%D9%89.mp3",
    "https://archive.org/download/20260612_20260612_1458/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp3",
    "https://archive.org/download/20260612_20260612_1458/%D8%B5%D9%84%20%D9%8A%D8%A7%D8%B1%D8%A8%20%D8%B9%D9%84%D9%8A%D9%87.mp3",
    "https://archive.org/download/20251210_20251210_2227/%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%89%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D8%AC%D8%B3%D9%85%D9%8A%20%D8%A8%D8%AF%D9%88%D9%86%20%D9%85%D9%88%D8%B3%D9%8A%D9%82%D9%89%20%28mp3cut.net%29.mp3",
    "https://archive.org/download/20251209_20251209_2022/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF..%20%D9%85%D9%86%20%D8%AC%D8%A7%D9%85%D8%B9%20%D8%A2%D9%8A%D8%A7%20%D8%B5%D9%88%D9%81%D9%8A%D8%A7%20%D9%81%D9%8A%20%D8%AA%D8%B1%D9%83%D9%8A%D8%A7%20%D9%81%D9%8A%20%D8%A7%D9%88%D9%84%20%D9%84%D9%8A%D8%A7%D9%84%D9%8A%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86.mp3",
    "https://archive.org/download/20251213_20251213_2304/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%85%D8%B3%D8%B9%D8%AF.mp3",
    "https://archive.org/download/20251210_20251210_2047/%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B1%D8%A7%D8%AA%D8%A8%20%D8%A7%D9%84%D9%86%D8%A7%D8%A8%D9%84%D8%B3%D9%8A.mp3",
    "https://archive.org/download/2_20251207_20251207_1854/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%282%29.mp3",
    "https://archive.org/download/ssstik.io_1766954985330/ssstik.io_1766954985330.mp3",
    "https://archive.org/download/20251210_20251210_2139/%D9%8A%D8%A7%20%D8%B9%D9%85%20%D8%B5%D9%84%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/20251213_20251213_2306/%D8%A2%D8%AA%D8%B1%D9%83%D9%87%D8%A7%20%D8%B9%D9%84%D9%8A%20%D8%B5%D9%81%D8%AD%D8%AA%D9%83%20%20%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7.mp3",
    "https://archive.org/download/20251228_20251228_2238/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9_%D8%B9%D9%84%D9%89_%D8%A7%D9%84%D9%86%D8%A8%D9%8A%D8%A9.mp3",
    "https://archive.org/download/20251209_20251209_2053/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D9%85%D8%A7%D9%87%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D9%8A%D9%82%D9%84%D9%8A.mp3",
    "https://archive.org/download/4_20251213_20251213_2157/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%B9%D9%85%D8%B1%20%D8%B9%D9%84%D9%8A%20%284%29.mp3",
    "https://archive.org/download/20251210_20251210_2050/%D9%85%D8%A7%20%D9%85%D8%B9%D9%86%D9%89%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/20251207_20251207_1940/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%D8%A8%D8%AF%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A.mp3",
    "https://archive.org/download/20251223_20251223_0845/%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D9%88%D8%B0%D9%83%D8%B1%20%D8%BA%D9%8A%D8%B1%D9%83.mp3",
    "https://archive.org/download/o-e-78-pv-4rt-q_202512/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%90%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20__%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%87%D9%8A%D8%AB%D9%85%20%D8%A7%D9%84%D8%AF%D8%AE%D9%8A%D9%86%20%E2%9D%A4%20%5B_oE78PV4rtQ%5D.mp3",
    "https://archive.org/download/20251228_20251228_2242/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA%20%D8%B3%D8%B9%D9%88%D8%AF%20%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%85.mp3",
    "https://archive.org/download/20251227_20251227_1430/%D8%A7%D9%84%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A8%D8%A7.m4a",
    "https://archive.org/download/20251210_20251210_2055/%D9%85%D8%A7%20%D8%A7%D9%84%D8%A7%D9%83%D8%AB%D8%B1%20%D8%AB%D9%88%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A7%D9%85%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%BA%D9%81%D8%A7%D8%B1%20%20%23%D8%B9%D8%AB%D9%85%D8%A7%D9%86%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3.mp3",
    "https://archive.org/download/20251207_20251207_1831/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%AD%D8%B5%D8%B1%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A.mp3",
    "https://archive.org/download/q3_20260917/q1.mp3",
    "https://archive.org/download/q3_20260917/q2.mp3",
    "https://archive.org/download/q3_20260917/q3.mp3",
    "https://archive.org/download/q3_20260917/q4.mp3",
    "https://archive.org/download/q3_20260917/q5.mp3",
    "https://archive.org/download/q3_20260917/q6.mp3",
    "https://archive.org/download/20251210_20251210_2220/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%80%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A...%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A8%D9%86%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A.mp3",
    "https://archive.org/download/20251209_20251209_2208/%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%88%D8%B3%D9%84%D9%85%D9%88%D8%A7%20%D8%AA%D8%B3%D9%84%D9%8A%D9%85%D8%A7%20%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/shorts_20251210/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A3%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A%20%23shorts%20%23%D8%A7%D9%84%D8%B9%D9%84%D9%85%20%23%D8%AB%D9%82%D8%A7%D9%81%D8%A9%20%23%D8%A7%D9%84%D8%AF%D8%B9%D8%A7%D8%A1%20%23%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85%20%23%D9%82%D8%B5%D8%B5%D9%82%D8%A8%D9%84%D8%A7%D9%84%D9%86%D9%88%D9%85.mp3",
],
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
    urls: [
    "https://archive.org/download/s1_20260725/s.mp3",
    "https://archive.org/download/91414_202604/3553.mp3",
    "https://archive.org/download/a12_20260820/a2.mp3",
    "https://archive.org/download/a12_20260820/a10.mp3",
    "https://archive.org/download/20260524_20260524_1140/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/5.mp3",
    "https://archive.org/download/9_20260305_20260305_1512/4.mp3",
    "https://archive.org/download/20260419_20260419_1500/%D8%B7%D9%8A%D8%A8%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89.mp3",
    "https://archive.org/download/20251228_20251228_2154/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%88%D8%B9%D9%84%D9%89%20%D8%A2%D9%84%D9%87%20%D9%88%D8%B5%D8%AD%D8%A8%D9%87.mp3",
    "https://archive.org/download/20251206_20251206_2343/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D8%A2%D9%85%D9%86%D9%88%D8%A7%20%D8%B5%D9%84%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20%23%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B5%D9%85%D8%AF.mp3",
    "https://archive.org/download/20251209_20251209_2137/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
    "https://archive.org/download/20251213_20251213_2139/%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A3%D9%85%D8%AC%D8%AF.mp3",
    "https://archive.org/download/4_20251207_202512/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20-%20%284%29.mp3",
    ],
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
    urls: [
        "https://archive.org/download/mix-saly/mix%20saly.mp3",

        "https://archive.org/download/mix_20260524_202605/mix%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF.mp3"
    ],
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
    urls: [
    "https://archive.org/download/20250607_20250607_1016/%D8%A7%D8%B0%D9%83%D8%A7%D8%B1%20%D9%8A%D9%88%D9%85%D9%8A%D8%A9%20%D9%85%D9%86%D9%88%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%AA%D8%B3%D8%A8%D9%8A%D8%AD%20%D8%AA%D8%AD%D9%85%D9%8A%D8%AF%20%D8%AA%D9%87%D9%84%D9%8A%D9%84%20%D8%AA.mp3"
],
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
    urls: [
    "https://archive.org/download/20250607_20250607_1031/%D9%A2%D9%A4%20%D8%AF%D9%82%D9%8A%D9%82%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%A3%D8%AF%D8%B9%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AB%D8%A7%D8%A8%D8%AA%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D9%8A%D8%AD%D8%A9%20%D8%B9%D9%86%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA.mp3",
    "https://archive.org/download/20250605_20250605_1216/%D8%A3%D8%AC%D9%85%D9%84%20%D8%AF%D8%B9%D8%A7%D8%A1%F0%9F%A7%A1%20%D9%81%D9%8A%20%D9%8A%D9%88%D9%85%20%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D9%85%D8%A4%D8%AB%D8%B1%20%D9%88%D8%B4%D8%AC%D9%8A%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%A7%D9%87%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D9%8A.mp3"
],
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
    urls: [
    "https://archive.org/download/20250607_20250607_1632/%D8%AF%D8%B9%D8%A7%D8%A1%20%D9%84%D8%BA%E2%A7%B8%D8%B2%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B2%D8%A9%20%28%D9%86%D8%B4%D9%83%D9%88%20%D8%A5%D9%84%D9%8A%D9%83%20%D8%B9%D9%8A%D9%88%D9%86%D8%A7%20%D8%AF%D8%A7%D9%85%D8%B9%D8%A9%29.mp3",
    "https://archive.org/download/20250607_20250607_1635/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D9%83%D9%86%20%D9%84%D8%A3%D8%AE%D9%88%D8%A7%D9%86%D9%86%D8%A7%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%B6%D8%B9%D9%81%D9%8A%D9%86%20%D9%81%D9%8A%20%D8%BA%D8%B2%D8%A9%20%EF%BD%9C%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B3.mp3",
    "https://archive.org/download/20250607_20250607_1704/%D8%AF%D8%B9%D8%A7%D8%A1%20%D9%8A%D8%A8%D9%83%D9%8A%20%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%8A%D8%A7%D8%B3%D8%B1%20%D8%A7%D9%84%D8%AF%D9%88%D8%B3%D8%B1%D9%8A%20%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D8%A7%D9%87%D9%84%20%D8%BA%D8%B2%D8%A9%20%23%D8%B7%D9%88%D9%81.mp3",
    "https://archive.org/download/20250607_20250607_1714/%D8%AF%D8%B9%D9%88%D8%A7%D8%AA%20%D8%AE%D8%A7%D9%84%D8%B5%D8%A9%20%D9%84%D8%A3%D9%87%D9%84%20%D8%BA%D9%80%D9%80...%D9%80%D8%B2%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B2%D8%A9%20%D9%88%D9%81%D9%84%D8%B3%D9%80...%D9%80.%D9%80%D8%B7%D9%80.%D9%80%D9%8A%D9%86..mp3",
    "https://archive.org/download/20250607_20250607_1721/%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%20%D9%84%D8%A5%D8%AE%D9%88%D8%A7%D9%86%D9%86%D8%A7%20%D9%81%D9%8A%20%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86%20-%20%D8%BA%D8%B2%D8%A9.mp3"
],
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
    urls: [
    "https://archive.org/download/20260312_20260312_1903/FDownloader.net-977332921633821-%28128kbps%29.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7%20%D9%87%D9%80%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D9%83%D8%B1%D9%8A%D9%85%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7%20%20%D9%85%D8%A7%D9%87%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D9%8A%D9%82%D9%84%D9%8A.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D9%83%D8%B1%D9%8A%D9%85%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%B1%D8%B9%D8%AF%20%D8%A7%D9%84%D9%83%D8%B1%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7%20-%20%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%AC%D9%85%D9%8A%D9%84.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%AA%D9%88%D8%A7%D9%81%D9%82%20%D9%84%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D9%82%D8%AF%D8%B1%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D9%85%D8%AC%D8%AF%20%D8%B3%D9%85%D9%8A%D8%B1%20%23%D8%A7%D9%83%D8%B3%D8%A8%D9%84%D9%88%D8%B1%20%23%D8%A7%D9%83%D8%B3%D8%A8%D9%84%D9%88%D8%B1%20%23%D9%84%D9%8A%D9%84%D8%A9%D8%A7%D9%84%D9%82%D8%AF%D8%B1%20%23%D8%AA%D8%B1%D9%86%D8%AF%20%23%D8%A8%D9%88%D8%AF%D9%83%D8%A7%D8%B3%D8%AA%20%23%D8%AF%D9%88%D9%8A%D8%AA%D9%88%20%23%D8%A7%D9%82%D9%86%D8%A8%D8%A7%D8%B3%D8%A7%D8%AA%20%23%D9%84%D8%A7%D9%8A%D9%83.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%AF%D8%B9%D8%A7%D8%A1%20%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7%20%23%D8%B1%D9%85%D8%B6%D8%A7%D9%86.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%AB%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D9%84%D9%8A%D8%A7%D9%84%D9%8A%20%D8%A7%D9%84%D9%88%D8%AA%D8%B1%D9%8A%D8%A9%21%20%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%D9%88%D8%A7%20%D8%B9%D9%86%D8%A7%20%20%23%D9%8A%D8%A7%D8%B3%D8%B1%D8%A7%D9%84%D8%AF%D9%88%D8%B3%D8%B1%D9%8A%20%23%D8%A7%D9%83%D8%B3%D8%A8%D9%84%D9%88%D8%B1%20%23shorts.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%AF%D8%B9%D8%A7%D8%A1%20%D9%84%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D9%82%D8%AF%D8%B1%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A8%D8%AF%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A%20%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%AF%D8%B9%D8%A7%D8%A1%20%D9%84%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D9%82%D8%AF%D8%B1_%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A5%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%20%D8%B9%D9%86%D8%A7.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D8%AF%D8%B9%D8%A7%D8%A1%20%D9%84%D9%8A%D9%84%D9%87%20%D8%A7%D9%84%D9%82%D8%AF%D8%B1%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%B2%D8%A7%D9%82%20%D8%A7%D9%84%D8%A8%D8%AF%D8%B1%20%D8%AD%D9%81%D8%B8%D9%87%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20260312_20260312_1903/%D9%84%D9%85%D8%A7%D8%B0%D8%A7%20%D8%A7%D9%88%D8%B5%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%A8%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%A7%D9%86%D9%83%20%D8%B9%D9%81%D9%88%20%D8%AA%D8%AD%D8%A8%20%D8%A7%D9%84%D8%B9%D9%81%D9%88%20%D9%81%D8%A7%D8%B9%D9%81%D9%88%20%D8%B9%D9%86%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AF.%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3.mp3"
],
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
    urls: [
    "https://archive.org/download/1_20250605_20250605_1152/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%AD%D8%AF%D9%87%20%D9%84%D8%A7%20%D8%B4%D8%B1%D9%8A%D9%83%20%D9%84%D9%87%20%D9%84%D9%87%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%88%D9%84%D9%87%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%88%D9%87%D9%88%20%D8%B9%20%281%29.mp3",
    "https://archive.org/download/20260524_20260524_1326/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/20250605_20250605_1209/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D8%AD%D8%AF%D9%87%20%D9%84%D8%A7%20%D8%B4%D8%B1%D9%8A%D9%83%20%D9%84%D9%87%20%D9%84%D9%87%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%88%D9%84%D9%87%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%88%D9%87%D9%88%20%D8%B9.mp3"
],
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
    urls: [
    "https://archive.org/download/131.-mp-3/131.%20%D8%AA%D9%83%D8%A8%D9%8A%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B9%D9%8A%D8%AF%20%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A%20%20%D8%B9%D9%8A%D8%AF%20%D8%A7%D8%B6%D8%AD%D9%89%20%D9%85%D8%A8%D8%A7%D8%B1%D9%83%20%20-%20%D8%B5%D9%88%D8%AA%D9%8A%20%20%20mp3%20.mp3",
    "https://archive.org/download/20251229_20251229_1416/%D8%AA%D9%83%D8%A8%D9%8A%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B9%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%A7%D9%85%D8%AF%20.mp3",
    "https://archive.org/download/073.-mp-3/073.%20%D8%AA%D9%83%D8%A8%D9%8A%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D8%A7%D9%84%D8%B9%D9%8A%D8%AF%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A%20%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%83%D8%A8%D8%B1%20%D9%83%D8%A8%D9%8A%D8%B1%D8%A7%20%D9%88%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%D9%84%D9%84%D9%87%20%D9%83%D8%AB%D9%8A%D8%B1%D8%A7%20%20-%20%D8%B5%D9%88%D8%AA%D9%8A%20%20%20mp3%20.mp3",
    "https://backup.qurango.net/radio/eid"
],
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
    "urls": [
      "https://server14.mp3quran.net/refat/001.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/001.mp3",
      "https://download.tvquran.com/download/recitations/330/253/001.mp3",
      "https://server6.mp3quran.net/kurdi/001.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/001.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/001.mp3",
      "https://download.tvquran.com/download/recitations/373/287/001.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/001.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/001.mp3",
      "https://download.tvquran.com/download/recitations/184/218/001.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/001.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/1.mp3",
      "https://download.tvquran.com/download/recitations/196/144/001.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/001.mp3",
      "https://server9.mp3quran.net/hthfi/001.mp3",
      "https://server11.mp3quran.net/a_jbr/001.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/001.mp3",
      "https://server12.mp3quran.net/maher/001.mp3",
      "https://server10.mp3quran.net/jleel/001.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/001.mp3",
      "https://server8.mp3quran.net/afs/001.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/001.mp3",
      "https://server7.mp3quran.net/s_gmd/001.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/001.mp3",
      "https://server7.mp3quran.net/shur/001.mp3",
      "https://server11.mp3quran.net/shatri/001.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/001.mp3",
      "https://server8.mp3quran.net/bu_khtr/001.mp3",
      "https://server6.mp3quran.net/balilah/001.mp3",
      "https://server6.mp3quran.net/aloosi/001.mp3",
      "https://server6.mp3quran.net/wdee3/001.mp3",
      "https://server11.mp3quran.net/hatem/001.mp3",
      "https://server11.mp3quran.net/yasser/001.mp3",
      "https://server6.mp3quran.net/qtm/001.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/001.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/3"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البقرة",
    "ar": "سورة البقرة",
    "en": "Surah Al-Baqarah",
    "urls": [
      "https://backup.qurango.net/radio/albaqarah",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/2.mp3",
      "https://download.tvquran.com/download/recitations/315/223/002.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Abdulbasit_Warsh/002.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/002.mp3",
      "https://server6.mp3quran.net/balilah/002.mp3",
      "https://download.tvquran.com/download/recitations/373/287/002.mp3",
      "https://server6.mp3quran.net/aloosi/002.mp3",
      "https://server10.mp3quran.net/jleel/002.mp3",
      "https://server10.mp3quran.net/ajm/128/002.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/002.mp3",
      "https://server7.mp3quran.net/s_gmd/002.mp3",
      "https://server7.mp3quran.net/shur/002.mp3",
      "https://server11.mp3quran.net/shatri/002.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/002.mp3",
      "https://archive.org/download/way2sona_20151219_2128/002.mp3",
      "https://server8.mp3quran.net/bu_khtr/002.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/002.mp3",
      "https://server9.mp3quran.net/hthfi/002.mp3",
      "https://server11.mp3quran.net/hatem/002.mp3",
      "https://server11.mp3quran.net/a_jbr/002.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/002.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/002.mp3",
      "https://server12.mp3quran.net/maher/002.mp3",
      "https://server13.mp3quran.net/husr/002.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/002.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/002.mp3",
      "https://server8.mp3quran.net/afs/002.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/002.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/002.mp3",
      "https://server6.mp3quran.net/qtm/002.mp3",
      "https://server6.mp3quran.net/wdee3/002.mp3",
      "https://server11.mp3quran.net/yasser/002.mp3",
      "https://server14.mp3quran.net/mansor/002.mp3",
      "https://download.tvquran.com/download/recitations/330/253/002.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Muslim/002.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/4"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة آل عمران",
    "ar": "سورة آل عمران",
    "en": "Surah Al-Imran",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/003.mp3",
      "https://server6.mp3quran.net/balilah/003.mp3",
      "https://download.tvquran.com/download/recitations/373/287/003.mp3",
      "https://server6.mp3quran.net/aloosi/003.mp3",
      "https://server10.mp3quran.net/jleel/003.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/3.mp3",
      "https://server10.mp3quran.net/ajm/128/003.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/003.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/003.mp3",
      "https://server7.mp3quran.net/s_gmd/003.mp3",
      "https://server7.mp3quran.net/shur/003.mp3",
      "https://server11.mp3quran.net/shatri/003.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/003.mp3",
      "https://archive.org/download/way2sona_20151219_2128/003.mp3",
      "https://server8.mp3quran.net/bu_khtr/003.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/003.mp3",
      "https://server9.mp3quran.net/hthfi/003.mp3",
      "https://server11.mp3quran.net/hatem/003.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/003.mp3",
      "https://server11.mp3quran.net/a_jbr/003.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/003.mp3",
      "https://server12.mp3quran.net/maher/003.mp3",
      "https://server13.mp3quran.net/husr/003.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/003.mp3",
      "https://server8.mp3quran.net/afs/003.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/003.mp3",
      "https://server6.mp3quran.net/qtm/003.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/003.mp3",
      "https://server6.mp3quran.net/wdee3/003.mp3",
      "https://server11.mp3quran.net/yasser/003.mp3",
      "https://archive.org/download/surat-al-imran-mishary-alafasy-1420-1999/Surat%20Al-%27Imran%20-%20Mishary%20Alafasy%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A2%D9%84%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%201420%D9%87%D9%80%201999%D9%85%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1.mp3",
      "https://server14.mp3quran.net/mansor/003.mp3",
      "https://download.tvquran.com/download/recitations/330/253/003.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Muslim/003.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/52"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النساء",
    "ar": "سورة النساء",
    "en": "Surah An-Nisa",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/004.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/004.mp3",
      "https://server6.mp3quran.net/balilah/004.mp3",
      "https://download.tvquran.com/download/recitations/373/287/004.mp3",
      "https://server6.mp3quran.net/aloosi/004.mp3",
      "https://server10.mp3quran.net/jleel/004.mp3",
      "https://server10.mp3quran.net/ajm/128/004.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/004.mp3",
      "https://server7.mp3quran.net/s_gmd/004.mp3",
      "https://server7.mp3quran.net/shur/004.mp3",
      "https://server11.mp3quran.net/shatri/004.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/004.mp3",
      "https://archive.org/download/way2sona_20151219_2128/004.mp3",
      "https://server8.mp3quran.net/bu_khtr/004.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/004.mp3",
      "https://server9.mp3quran.net/hthfi/004.mp3",
      "https://server11.mp3quran.net/hatem/004.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/004.mp3",
      "https://server11.mp3quran.net/a_jbr/004.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/004.mp3",
      "https://server12.mp3quran.net/maher/004.mp3",
      "https://server13.mp3quran.net/husr/004.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/004.mp3",
      "https://server8.mp3quran.net/afs/004.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/004.mp3",
      "https://archive.org/download/20260609_20260609_1229/%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1.mp3",
      "https://server6.mp3quran.net/qtm/004.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/004.mp3",
      "https://server6.mp3quran.net/wdee3/004.mp3",
      "https://server11.mp3quran.net/yasser/004.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/004.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/79"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المائدة",
    "ar": "سورة المائدة",
    "en": "Surah Al-Ma'idah",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/005.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/005.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/5.mp3",
      "https://server6.mp3quran.net/balilah/005.mp3",
      "https://download.tvquran.com/download/recitations/373/287/005.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/005.mp3",
      "https://server6.mp3quran.net/aloosi/005.mp3",
      "https://server10.mp3quran.net/jleel/005.mp3",
      "https://server10.mp3quran.net/ajm/128/005.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/005.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/005.mp3",
      "https://server7.mp3quran.net/s_gmd/005.mp3",
      "https://server7.mp3quran.net/shur/005.mp3",
      "https://server11.mp3quran.net/shatri/005.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/005.mp3",
      "https://archive.org/download/way2sona_20151219_2128/005.mp3",
      "https://server8.mp3quran.net/bu_khtr/005.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/005.mp3",
      "https://server9.mp3quran.net/hthfi/005.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/005.mp3",
      "https://server11.mp3quran.net/yasser/005.mp3",
      "https://server6.mp3quran.net/qtm/005.mp3",
      "https://server6.mp3quran.net/wdee3/005.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/108"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأنعام",
    "ar": "سورة الأنعام",
    "en": "Surah Al-An'am",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/006.mp3",
      "https://server6.mp3quran.net/balilah/006.mp3",
      "https://download.tvquran.com/download/recitations/373/287/006.mp3",
      "https://server6.mp3quran.net/aloosi/006.mp3",
      "https://server10.mp3quran.net/jleel/006.mp3",
      "https://server10.mp3quran.net/ajm/128/006.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/006.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/006.mp3",
      "https://server7.mp3quran.net/s_gmd/006.mp3",
      "https://server7.mp3quran.net/shur/006.mp3",
      "https://server11.mp3quran.net/shatri/006.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/006.mp3",
      "https://archive.org/download/way2sona_20151219_2128/006.mp3",
      "https://server8.mp3quran.net/bu_khtr/006.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/006.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/006.mp3",
      "https://server9.mp3quran.net/hthfi/006.mp3",
      "https://server8.mp3quran.net/bna/006.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/006.mp3",
      "https://server12.mp3quran.net/maher/006.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/006.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/6.mp3",
      "https://server8.mp3quran.net/afs/006.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/006.mp3",
      "https://server6.mp3quran.net/qtm/006.mp3",
      "https://server6.mp3quran.net/wdee3/006.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/006.mp3",
      "https://server11.mp3quran.net/yasser/006.mp3",
      "https://server11.mp3quran.net/hatem/006.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/130"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأعراف",
    "ar": "سورة الأعراف",
    "en": "Surah Al-A'raf",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/007.mp3",
      "https://server6.mp3quran.net/balilah/007.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/007.mp3",
      "https://download.tvquran.com/download/recitations/373/287/007.mp3",
      "https://server6.mp3quran.net/aloosi/007.mp3",
      "https://server10.mp3quran.net/jleel/007.mp3",
      "https://server10.mp3quran.net/ajm/128/007.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/007.mp3",
      "https://server7.mp3quran.net/s_gmd/007.mp3",
      "https://server7.mp3quran.net/shur/007.mp3",
      "https://server11.mp3quran.net/shatri/007.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/007.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/007.mp3",
      "https://archive.org/download/way2sona_20151219_2128/007.mp3",
      "https://server8.mp3quran.net/bu_khtr/007.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/007.mp3",
      "https://server9.mp3quran.net/hthfi/007.mp3",
      "https://server11.mp3quran.net/a_jbr/007.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/007.mp3",
      "https://server12.mp3quran.net/maher/007.mp3",
      "https://server13.mp3quran.net/husr/007.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/007.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/007.mp3",
      "https://server8.mp3quran.net/afs/007.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/007.mp3",
      "https://server6.mp3quran.net/qtm/007.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/007.mp3",
      "https://server6.mp3quran.net/wdee3/007.mp3",
      "https://archive.org/download/20260609_20260609_1221/%D8%A7%D9%84%D8%A7%D8%B9%D8%B1%D8%A7%D9%81.mp3",
      "https://server11.mp3quran.net/yasser/007.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/153"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأنفال",
    "ar": "سورة الأنفال",
    "en": "Surah Al-Anfal",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/008.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/8.mp3",
      "https://download.tvquran.com/download/recitations/330/253/008.mp3",
      "https://download.tvquran.com/download/recitations/373/287/008.mp3",
      "https://server13.mp3quran.net/husr/008.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/008.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/008.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/008.mp3",
      "https://download.tvquran.com/download/recitations/184/218/008.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/008.mp3",
      "https://download.tvquran.com/download/recitations/196/144/008.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/008.mp3",
      "https://server9.mp3quran.net/hthfi/008.mp3",
      "https://server11.mp3quran.net/a_jbr/008.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/008.mp3",
      "https://server12.mp3quran.net/maher/008.mp3",
      "https://server10.mp3quran.net/jleel/008.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/008.mp3",
      "https://server8.mp3quran.net/afs/008.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/008.mp3",
      "https://server7.mp3quran.net/s_gmd/008.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/008.mp3",
      "https://server7.mp3quran.net/shur/008.mp3",
      "https://server11.mp3quran.net/shatri/008.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/008.mp3",
      "https://server8.mp3quran.net/bu_khtr/008.mp3",
      "https://server6.mp3quran.net/balilah/008.mp3",
      "https://server6.mp3quran.net/aloosi/008.mp3",
      "https://server6.mp3quran.net/kurdi/008.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/008.mp3",
      "https://server6.mp3quran.net/wdee3/008.mp3",
      "https://server11.mp3quran.net/hatem/008.mp3",
      "https://server11.mp3quran.net/yasser/008.mp3",
      "https://server6.mp3quran.net/qtm/008.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/008.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/179"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التوبة",
    "ar": "سورة التوبة",
    "en": "Surah At-Tawbah",
    "urls": [
      "https://archive.org/download/9-1444_202506/9%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20%D8%A7%D9%84%D8%B4%D8%A7%D8%B1%D9%82%D8%A9%201444%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%A7%D8%AF%D8%A9.mp3",
      "https://server6.mp3quran.net/wdee3/009.mp3",
      "https://download.tvquran.com/download/recitations/286/207/009.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Yasser/009.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/009.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/009.mp3",
      "https://download.tvquran.com/download/recitations/184/218/009.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/009.mp3",
      "https://download.tvquran.com/download/recitations/196/144/009.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/009.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/009.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/009.mp3",
      "https://server9.mp3quran.net/hthfi/009.mp3",
      "https://server11.mp3quran.net/a_jbr/009.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/009.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/009.mp3",
      "https://server12.mp3quran.net/maher/009.mp3",
      "https://server10.mp3quran.net/jleel/009.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/009.mp3",
      "https://server8.mp3quran.net/afs/009.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/009.mp3",
      "https://server7.mp3quran.net/s_gmd/009.mp3",
      "https://server7.mp3quran.net/shur/009.mp3",
      "https://server11.mp3quran.net/shatri/009.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/009.mp3",
      "https://server8.mp3quran.net/bu_khtr/009.mp3",
      "https://server6.mp3quran.net/balilah/009.mp3",
      "https://server6.mp3quran.net/aloosi/009.mp3",
      "https://server6.mp3quran.net/kurdi/009.mp3",
      "https://server11.mp3quran.net/hatem/009.mp3",
      "https://server11.mp3quran.net/yasser/009.mp3",
      "https://server6.mp3quran.net/qtm/009.mp3",
      "https://archive.org/download/20260609_20260609_1241/%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/009.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/009.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/009.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/189"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة يونس",
    "ar": "سورة يونس",
    "en": "Surah Yunus",
    "urls": [
      "https://server14.mp3quran.net/refat/010.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/010.mp3",
      "https://server6.mp3quran.net/balilah/010.mp3",
      "https://download.tvquran.com/download/recitations/373/287/010.mp3",
      "https://server6.mp3quran.net/wdee3/010.mp3",
      "https://server6.mp3quran.net/aloosi/010.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/010.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/010.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/010.mp3",
      "https://download.tvquran.com/download/recitations/184/218/010.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/010.mp3",
      "https://download.tvquran.com/download/recitations/196/144/010.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/010.mp3",
      "https://server9.mp3quran.net/hthfi/010.mp3",
      "https://server11.mp3quran.net/a_jbr/010.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/010.mp3",
      "https://server12.mp3quran.net/maher/010.mp3",
      "https://server10.mp3quran.net/jleel/010.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/010.mp3",
      "https://server8.mp3quran.net/afs/010.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/010.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/10.mp3",
      "https://server7.mp3quran.net/s_gmd/010.mp3",
      "https://server7.mp3quran.net/shur/010.mp3",
      "https://server11.mp3quran.net/shatri/010.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/010.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/010.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/010.mp3",
      "https://server8.mp3quran.net/bu_khtr/010.mp3",
      "https://server6.mp3quran.net/kurdi/010.mp3",
      "https://server11.mp3quran.net/hatem/010.mp3",
      "https://server11.mp3quran.net/yasser/010.mp3",
      "https://server6.mp3quran.net/qtm/010.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/010.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/210"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة هود",
    "ar": "سورة هود",
    "en": "Surah Hud",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/011.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/11.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/011.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/011.mp3",
      "https://server6.mp3quran.net/aloosi/011.mp3",
      "https://server6.mp3quran.net/wdee3/011.mp3",
      "https://download.tvquran.com/download/recitations/373/287/011.mp3",
      "https://server6.mp3quran.net/balilah/011.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/011.mp3",
      "https://download.tvquran.com/download/recitations/184/218/011.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/011.mp3",
      "https://download.tvquran.com/download/recitations/196/144/011.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/011.mp3",
      "https://server9.mp3quran.net/hthfi/011.mp3",
      "https://server11.mp3quran.net/a_jbr/011.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/011.mp3",
      "https://server12.mp3quran.net/maher/011.mp3",
      "https://server10.mp3quran.net/jleel/011.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/011.mp3",
      "https://server8.mp3quran.net/afs/011.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/011.mp3",
      "https://server7.mp3quran.net/s_gmd/011.mp3",
      "https://server7.mp3quran.net/shur/011.mp3",
      "https://server11.mp3quran.net/shatri/011.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/011.mp3",
      "https://server8.mp3quran.net/bu_khtr/011.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/011.mp3",
      "https://server6.mp3quran.net/kurdi/011.mp3",
      "https://server11.mp3quran.net/hatem/011.mp3",
      "https://server11.mp3quran.net/yasser/011.mp3",
      "https://server6.mp3quran.net/qtm/011.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/011.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/011.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/223"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة يوسف",
    "ar": "سورة يوسف",
    "en": "Surah Yusuf",
    "urls": [
      "https://server10.mp3quran.net/bader/Rewayat-Hafs-A-n-Assem/012.mp3",
      "https://download.tvquran.com/download/recitations/315/223/012.mp3",
      "https://download.tvquran.com/download/recitations/83/229/012.mp3",
      "https://download.tvquran.com/download/recitations/184/218/012.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/012.mp3",
      "https://download.tvquran.com/download/selections/180/58a1aed58ebb5.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/012.mp3",
      "https://download.tvquran.com/download/recitations/196/144/012.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/012.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/012.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/012.mp3",
      "https://server6.mp3quran.net/aloosi/012.mp3",
      "https://server6.mp3quran.net/wdee3/012.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/12.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/012.mp3",
      "https://server9.mp3quran.net/hthfi/012.mp3",
      "https://server11.mp3quran.net/a_jbr/012.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/012.mp3",
      "https://server12.mp3quran.net/maher/012.mp3",
      "https://server10.mp3quran.net/jleel/012.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/012.mp3",
      "https://server8.mp3quran.net/afs/012.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/012.mp3",
      "https://server7.mp3quran.net/s_gmd/012.mp3",
      "https://server7.mp3quran.net/shur/012.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/012.mp3",
      "https://server11.mp3quran.net/shatri/012.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/012.mp3",
      "https://server8.mp3quran.net/bu_khtr/012.mp3",
      "https://server6.mp3quran.net/balilah/012.mp3",
      "https://server6.mp3quran.net/kurdi/012.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/012.mp3",
      "https://server11.mp3quran.net/hatem/012.mp3",
      "https://server11.mp3quran.net/yasser/012.mp3",
      "https://server6.mp3quran.net/qtm/012.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/012.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/237"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الرعد",
    "ar": "سورة الرعد",
    "en": "Surah Ar-Ra'd",
    "urls": [
      "https://server11.mp3quran.net/a_jbr/013.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/013.mp3",
      "https://server13.mp3quran.net/husr/013.mp3",
      "https://server8.mp3quran.net/bna/013.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/13.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/013.mp3",
      "https://download.tvquran.com/download/recitations/330/253/013.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/013.mp3",
      "https://server6.mp3quran.net/wdee3/013.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/013.mp3",
      "https://download.tvquran.com/download/recitations/184/218/013.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/013.mp3",
      "https://download.tvquran.com/download/recitations/196/144/013.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/013.mp3",
      "https://server9.mp3quran.net/hthfi/013.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/013.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/013.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/013.mp3",
      "https://server12.mp3quran.net/maher/013.mp3",
      "https://server10.mp3quran.net/jleel/013.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/013.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/013.mp3",
      "https://server8.mp3quran.net/afs/013.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/013.mp3",
      "https://server7.mp3quran.net/s_gmd/013.mp3",
      "https://server7.mp3quran.net/shur/013.mp3",
      "https://server11.mp3quran.net/shatri/013.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/013.mp3",
      "https://server8.mp3quran.net/bu_khtr/013.mp3",
      "https://server6.mp3quran.net/balilah/013.mp3",
      "https://server6.mp3quran.net/aloosi/013.mp3",
      "https://server6.mp3quran.net/kurdi/013.mp3",
      "https://server11.mp3quran.net/hatem/013.mp3",
      "https://server11.mp3quran.net/yasser/013.mp3",
      "https://server6.mp3quran.net/qtm/013.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/013.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/251"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة إبراهيم",
    "ar": "سورة إبراهيم",
    "en": "Surah Ibrahim",
    "urls": [
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/014.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/014.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/014.mp3",
      "https://download.tvquran.com/download/recitations/373/287/014.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/14.mp3",
      "https://download.tvquran.com/download/recitations/330/253/014.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/014.mp3",
      "https://server6.mp3quran.net/aloosi/014.mp3",
      "https://server6.mp3quran.net/wdee3/014.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/014.mp3",
      "https://download.tvquran.com/download/recitations/184/218/014.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/014.mp3",
      "https://download.tvquran.com/download/recitations/196/144/014.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/014.mp3",
      "https://server9.mp3quran.net/hthfi/014.mp3",
      "https://server11.mp3quran.net/a_jbr/014.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/014.mp3",
      "https://server12.mp3quran.net/maher/014.mp3",
      "https://server10.mp3quran.net/jleel/014.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/014.mp3",
      "https://server8.mp3quran.net/afs/014.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/014.mp3",
      "https://server7.mp3quran.net/s_gmd/014.mp3",
      "https://server7.mp3quran.net/shur/014.mp3",
      "https://server11.mp3quran.net/shatri/014.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/014.mp3",
      "https://server8.mp3quran.net/bu_khtr/014.mp3",
      "https://server6.mp3quran.net/balilah/014.mp3",
      "https://server6.mp3quran.net/kurdi/014.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/014.mp3",
      "https://server11.mp3quran.net/hatem/014.mp3",
      "https://server11.mp3quran.net/yasser/014.mp3",
      "https://server6.mp3quran.net/qtm/014.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/014.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/257"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحجر",
    "ar": "سورة الحجر",
    "en": "Surah Al-Hijr",
    "urls": [
      "https://server6.mp3quran.net/qtm/015.mp3",
      "https://server11.mp3quran.net/yasser/015.mp3",
      "https://server11.mp3quran.net/hatem/015.mp3",
      "https://server6.mp3quran.net/balilah/015.mp3",
      "https://download.tvquran.com/download/recitations/373/287/015.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/015.mp3",
      "https://server6.mp3quran.net/aloosi/015.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/15.mp3",
      "https://server6.mp3quran.net/wdee3/015.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/015.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/015.mp3",
      "https://download.tvquran.com/download/recitations/184/218/015.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/015.mp3",
      "https://download.tvquran.com/download/recitations/196/144/015.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/015.mp3",
      "https://server9.mp3quran.net/hthfi/015.mp3",
      "https://server11.mp3quran.net/a_jbr/015.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/015.mp3",
      "https://server12.mp3quran.net/maher/015.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/015.mp3",
      "https://server10.mp3quran.net/jleel/015.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/015.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/015.mp3",
      "https://server8.mp3quran.net/afs/015.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/015.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/015.mp3",
      "https://server7.mp3quran.net/s_gmd/015.mp3",
      "https://server7.mp3quran.net/shur/015.mp3",
      "https://server11.mp3quran.net/shatri/015.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/015.mp3",
      "https://server8.mp3quran.net/bu_khtr/015.mp3",
      "https://server6.mp3quran.net/kurdi/015.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/015.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/264"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النحل",
    "ar": "سورة النحل",
    "en": "Surah An-Nahl",
    "urls": [
      "https://server8.mp3quran.net/bna/016.mp3",
      "https://server13.mp3quran.net/husr/016.mp3",
      "https://server11.mp3quran.net/a_jbr/016.mp3",
      "https://download.tvquran.com/download/recitations/373/287/016.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/016.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/016.mp3",
      "https://server6.mp3quran.net/aloosi/016.mp3",
      "https://server6.mp3quran.net/wdee3/016.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/016.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/016.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/016.mp3",
      "https://download.tvquran.com/download/recitations/184/218/016.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/016.mp3",
      "https://download.tvquran.com/download/recitations/196/144/016.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/016.mp3",
      "https://server9.mp3quran.net/hthfi/016.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/16.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/016.mp3",
      "https://server12.mp3quran.net/maher/016.mp3",
      "https://server10.mp3quran.net/jleel/016.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/016.mp3",
      "https://server8.mp3quran.net/afs/016.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/016.mp3",
      "https://server7.mp3quran.net/s_gmd/016.mp3",
      "https://server7.mp3quran.net/shur/016.mp3",
      "https://server11.mp3quran.net/shatri/016.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/016.mp3",
      "https://server8.mp3quran.net/bu_khtr/016.mp3",
      "https://server6.mp3quran.net/balilah/016.mp3",
      "https://server6.mp3quran.net/kurdi/016.mp3",
      "https://server11.mp3quran.net/hatem/016.mp3",
      "https://server11.mp3quran.net/yasser/016.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/016.mp3",
      "https://server6.mp3quran.net/qtm/016.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/016.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/269"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الإسراء",
    "ar": "سورة الإسراء",
    "en": "Surah Al-Isra",
    "urls": [
      "https://server14.mp3quran.net/refat/017.mp3",
      "https://server13.mp3quran.net/husr/017.mp3",
      "https://server8.mp3quran.net/bna/017.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/017.mp3",
      "https://download.tvquran.com/download/recitations/373/287/017.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/017.mp3",
      "https://server6.mp3quran.net/aloosi/017.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/017.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/017.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/017.mp3",
      "https://server6.mp3quran.net/kurdi/017.mp3",
      "https://server6.mp3quran.net/wdee3/017.mp3",
      "https://server6.mp3quran.net/balilah/017.mp3",
      "https://server11.mp3quran.net/hatem/017.mp3",
      "https://server11.mp3quran.net/yasser/017.mp3",
      "https://server6.mp3quran.net/qtm/017.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/017.mp3",
      "https://download.tvquran.com/download/recitations/184/218/017.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/017.mp3",
      "https://download.tvquran.com/download/recitations/196/144/017.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/017.mp3",
      "https://server9.mp3quran.net/hthfi/017.mp3",
      "https://server11.mp3quran.net/a_jbr/017.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/017.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/017.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/17.mp3",
      "https://server12.mp3quran.net/maher/017.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/017.mp3",
      "https://server8.mp3quran.net/afs/017.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/017.mp3",
      "https://server7.mp3quran.net/s_gmd/017.mp3",
      "https://server7.mp3quran.net/shur/017.mp3",
      "https://server11.mp3quran.net/shatri/017.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/017.mp3",
      "https://server8.mp3quran.net/bu_khtr/017.mp3",
      "https://server10.mp3quran.net/jleel/017.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/017.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/284"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "إذاعة سورة الكهف",
    "ar": "إذاعة سورة الكهف",
    "en": "Surah Al-Kahf Radio",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/018.mp3",
      "https://download.tvquran.com/download/recitations/373/287/018.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/018.mp3",
      "https://download.tvquran.com/download/recitations/184/218/018.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/018.mp3",
      "https://download.tvquran.com/download/recitations/196/144/018.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/018.mp3",
      "https://server6.mp3quran.net/balilah/018.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/018.mp3",
      "https://server6.mp3quran.net/aloosi/018.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/018.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/018.mp3",
      "https://server10.mp3quran.net/jleel/018.mp3",
      "https://server10.mp3quran.net/ajm/128/018.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/018.mp3",
      "https://server7.mp3quran.net/s_gmd/018.mp3",
      "https://server7.mp3quran.net/shur/018.mp3",
      "https://server11.mp3quran.net/shatri/018.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/018.mp3",
      "https://server8.mp3quran.net/bu_khtr/018.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/018.mp3",
      "https://server9.mp3quran.net/hthfi/018.mp3",
      "https://server11.mp3quran.net/a_jbr/018.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/018.mp3",
      "https://server12.mp3quran.net/maher/018.mp3",
      "https://server13.mp3quran.net/husr/018.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/018.mp3",
      "https://server8.mp3quran.net/afs/018.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/018.mp3",
      "https://server6.mp3quran.net/qtm/018.mp3",
      "https://server6.mp3quran.net/wdee3/018.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/18.mp3",
      "https://server11.mp3quran.net/yasser/018.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/295"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة مريم",
    "ar": "سورة مريم",
    "en": "Surah Maryam",
    "urls": [
      "https://server6.mp3quran.net/kurdi/019.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/019.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/019.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/019.mp3",
      "https://server6.mp3quran.net/wdee3/019.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/019.mp3",
      "https://server14.mp3quran.net/refat/019.mp3",
      "https://server11.mp3quran.net/a_jbr/019.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/019.mp3",
      "https://server8.mp3quran.net/bna/019.mp3",
      "https://server13.mp3quran.net/husr/019.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/019.mp3",
      "https://download.tvquran.com/download/recitations/184/218/019.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/19.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/019.mp3",
      "https://download.tvquran.com/download/recitations/196/144/019.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/019.mp3",
      "https://server9.mp3quran.net/hthfi/019.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/019.mp3",
      "https://server12.mp3quran.net/maher/019.mp3",
      "https://server10.mp3quran.net/jleel/019.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/019.mp3",
      "https://server8.mp3quran.net/afs/019.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/019.mp3",
      "https://server7.mp3quran.net/s_gmd/019.mp3",
      "https://server7.mp3quran.net/shur/019.mp3",
      "https://server11.mp3quran.net/shatri/019.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/019.mp3",
      "https://server8.mp3quran.net/bu_khtr/019.mp3",
      "https://server6.mp3quran.net/balilah/019.mp3",
      "https://server6.mp3quran.net/aloosi/019.mp3",
      "https://server11.mp3quran.net/hatem/019.mp3",
      "https://server11.mp3quran.net/yasser/019.mp3",
      "https://server6.mp3quran.net/qtm/019.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/019.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/307"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة طه",
    "ar": "سورة طه",
    "en": "Surah Taha",
    "urls": [
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/20.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/020.mp3",
      "https://download.tvquran.com/download/recitations/373/287/020.mp3",
      "https://server6.mp3quran.net/aloosi/020.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/020.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/020.mp3",
      "https://server6.mp3quran.net/wdee3/020.mp3",
      "https://server13.mp3quran.net/husr/020.mp3",
      "https://server8.mp3quran.net/bna/020.mp3",
      "https://server11.mp3quran.net/a_jbr/020.mp3",
      "https://server14.mp3quran.net/refat/020.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/020.mp3",
      "https://download.tvquran.com/download/recitations/184/218/020.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/020.mp3",
      "https://download.tvquran.com/download/recitations/196/144/020.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/020.mp3",
      "https://server9.mp3quran.net/hthfi/020.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/020.mp3",
      "https://server12.mp3quran.net/maher/020.mp3",
      "https://server10.mp3quran.net/jleel/020.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/020.mp3",
      "https://server8.mp3quran.net/afs/020.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/020.mp3",
      "https://server7.mp3quran.net/s_gmd/020.mp3",
      "https://server7.mp3quran.net/shur/020.mp3",
      "https://server11.mp3quran.net/shatri/020.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/020.mp3",
      "https://server8.mp3quran.net/bu_khtr/020.mp3",
      "https://server6.mp3quran.net/balilah/020.mp3",
      "https://server6.mp3quran.net/kurdi/020.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/020.mp3",
      "https://server11.mp3quran.net/hatem/020.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/020.mp3",
      "https://server11.mp3quran.net/yasser/020.mp3",
      "https://server6.mp3quran.net/qtm/020.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/020.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/314"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأنبياء",
    "ar": "سورة الأنبياء",
    "en": "Surah Al-Anbiya",
    "urls": [
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/021.mp3",
      "https://download.tvquran.com/download/recitations/330/253/021.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/021.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/021.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/021.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/021.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/21.mp3",
      "https://server6.mp3quran.net/kurdi/021.mp3",
      "https://download.tvquran.com/download/recitations/373/287/021.mp3",
      "https://server6.mp3quran.net/aloosi/021.mp3",
      "https://server6.mp3quran.net/wdee3/021.mp3",
      "https://server8.mp3quran.net/bna/021.mp3",
      "https://server13.mp3quran.net/husr/021.mp3",
      "https://server11.mp3quran.net/a_jbr/021.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/021.mp3",
      "https://download.tvquran.com/download/recitations/184/218/021.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/021.mp3",
      "https://download.tvquran.com/download/recitations/196/144/021.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/021.mp3",
      "https://server9.mp3quran.net/hthfi/021.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/021.mp3",
      "https://server12.mp3quran.net/maher/021.mp3",
      "https://server10.mp3quran.net/jleel/021.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/021.mp3",
      "https://server8.mp3quran.net/afs/021.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/021.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/021.mp3",
      "https://server7.mp3quran.net/s_gmd/021.mp3",
      "https://server7.mp3quran.net/shur/021.mp3",
      "https://server11.mp3quran.net/shatri/021.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/021.mp3",
      "https://server8.mp3quran.net/bu_khtr/021.mp3",
      "https://server6.mp3quran.net/balilah/021.mp3",
      "https://server11.mp3quran.net/hatem/021.mp3",
      "https://server11.mp3quran.net/yasser/021.mp3",
      "https://server6.mp3quran.net/qtm/021.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/021.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/324"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحج",
    "ar": "سورة الحج",
    "en": "Surah Al-Hajj",
    "urls": [
      "https://server10.mp3quran.net/a_majed/022.mp3",
      "https://download.tvquran.com/download/recitations/373/287/022.mp3",
      "https://server6.mp3quran.net/balilah/022.mp3",
      "https://server6.mp3quran.net/kurdi/022.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/022.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/022.mp3",
      "https://server6.mp3quran.net/aloosi/022.mp3",
      "https://server6.mp3quran.net/wdee3/022.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/022.mp3",
      "https://server13.mp3quran.net/husr/022.mp3",
      "https://server8.mp3quran.net/bna/022.mp3",
      "https://server11.mp3quran.net/a_jbr/022.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/022.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/022.mp3",
      "https://download.tvquran.com/download/recitations/184/218/022.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/022.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/022.mp3",
      "https://download.tvquran.com/download/recitations/196/144/022.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/022.mp3",
      "https://server9.mp3quran.net/hthfi/022.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/022.mp3",
      "https://server12.mp3quran.net/maher/022.mp3",
      "https://server10.mp3quran.net/jleel/022.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/022.mp3",
      "https://server8.mp3quran.net/afs/022.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/022.mp3",
      "https://server7.mp3quran.net/s_gmd/022.mp3",
      "https://server7.mp3quran.net/shur/022.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/22.mp3",
      "https://server11.mp3quran.net/shatri/022.mp3",
      "https://server8.mp3quran.net/bu_khtr/022.mp3",
      "https://server11.mp3quran.net/hatem/022.mp3",
      "https://server11.mp3quran.net/yasser/022.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/022.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/022.mp3",
      "https://server6.mp3quran.net/qtm/022.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/022.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/334"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المؤمنون",
    "ar": "سورة المؤمنون",
    "en": "Surah Al-Mu'minun",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/023.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/023.mp3",
      "https://server6.mp3quran.net/balilah/023.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/023.mp3",
      "https://download.tvquran.com/download/recitations/373/287/023.mp3",
      "https://server6.mp3quran.net/wdee3/023.mp3",
      "https://server6.mp3quran.net/aloosi/023.mp3",
      "https://server10.mp3quran.net/a_majed/023.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/023.mp3",
      "https://server13.mp3quran.net/husr/023.mp3",
      "https://server11.mp3quran.net/a_jbr/023.mp3",
      "https://server6.mp3quran.net/qtm/023.mp3",
      "https://server11.mp3quran.net/yasser/023.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/23.mp3",
      "https://server11.mp3quran.net/hatem/023.mp3",
      "https://server6.mp3quran.net/kurdi/023.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/023.mp3",
      "https://download.tvquran.com/download/recitations/184/218/023.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/023.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/023.mp3",
      "https://download.tvquran.com/download/recitations/196/144/023.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/023.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/023.mp3",
      "https://server9.mp3quran.net/hthfi/023.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/023.mp3",
      "https://server12.mp3quran.net/maher/023.mp3",
      "https://server10.mp3quran.net/jleel/023.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/023.mp3",
      "https://server8.mp3quran.net/afs/023.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/023.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/023.mp3",
      "https://server7.mp3quran.net/s_gmd/023.mp3",
      "https://server7.mp3quran.net/shur/023.mp3",
      "https://server11.mp3quran.net/shatri/023.mp3",
      "https://server8.mp3quran.net/bu_khtr/023.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/023.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/344"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النور",
    "ar": "سورة النور",
    "en": "Surah An-Nur",
    "urls": [
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/024.mp3",
      "https://server13.mp3quran.net/husr/024.mp3",
      "https://server8.mp3quran.net/bna/024.mp3",
      "https://server11.mp3quran.net/a_jbr/024.mp3",
      "https://download.tvquran.com/download/recitations/373/287/024.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/024.mp3",
      "https://server6.mp3quran.net/aloosi/024.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/024.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/24.mp3",
      "https://server6.mp3quran.net/wdee3/024.mp3",
      "https://server10.mp3quran.net/a_majed/024.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/024.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/024.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/024.mp3",
      "https://download.tvquran.com/download/recitations/184/218/024.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/024.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/024.mp3",
      "https://download.tvquran.com/download/recitations/196/144/024.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/024.mp3",
      "https://server9.mp3quran.net/hthfi/024.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/024.mp3",
      "https://server12.mp3quran.net/maher/024.mp3",
      "https://server10.mp3quran.net/jleel/024.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/024.mp3",
      "https://server8.mp3quran.net/afs/024.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/024.mp3",
      "https://server7.mp3quran.net/s_gmd/024.mp3",
      "https://server7.mp3quran.net/shur/024.mp3",
      "https://server11.mp3quran.net/shatri/024.mp3",
      "https://server8.mp3quran.net/bu_khtr/024.mp3",
      "https://server6.mp3quran.net/balilah/024.mp3",
      "https://server6.mp3quran.net/kurdi/024.mp3",
      "https://server11.mp3quran.net/hatem/024.mp3",
      "https://server11.mp3quran.net/yasser/024.mp3",
      "https://server6.mp3quran.net/qtm/024.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/024.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/024.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/352"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفرقان",
    "ar": "سورة الفرقان",
    "en": "Surah Al-Furqan",
    "urls": [
      "https://server6.mp3quran.net/kurdi/025.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/025.mp3",
      "https://server6.mp3quran.net/balilah/025.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/025.mp3",
      "https://server13.mp3quran.net/husr/025.mp3",
      "https://server8.mp3quran.net/bna/025.mp3",
      "https://server11.mp3quran.net/a_jbr/025.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/025.mp3",
      "https://download.tvquran.com/download/recitations/373/287/025.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/025.mp3",
      "https://server6.mp3quran.net/aloosi/025.mp3",
      "https://server6.mp3quran.net/wdee3/025.mp3",
      "https://server10.mp3quran.net/a_majed/025.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/025.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/025.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/025.mp3",
      "https://download.tvquran.com/download/recitations/184/218/025.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/025.mp3",
      "https://download.tvquran.com/download/recitations/196/144/025.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/025.mp3",
      "https://server9.mp3quran.net/hthfi/025.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/025.mp3",
      "https://server12.mp3quran.net/maher/025.mp3",
      "https://server10.mp3quran.net/jleel/025.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/025.mp3",
      "https://server8.mp3quran.net/afs/025.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/025.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/025.mp3",
      "https://server7.mp3quran.net/s_gmd/025.mp3",
      "https://server7.mp3quran.net/shur/025.mp3",
      "https://server11.mp3quran.net/shatri/025.mp3",
      "https://server8.mp3quran.net/bu_khtr/025.mp3",
      "https://server11.mp3quran.net/hatem/025.mp3",
      "https://server11.mp3quran.net/yasser/025.mp3",
      "https://server6.mp3quran.net/qtm/025.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/025.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/25.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/361"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشعراء",
    "ar": "سورة الشعراء",
    "en": "Surah Ash-Shu'ara",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/026.mp3",
      "https://server10.mp3quran.net/a_majed/026.mp3",
      "https://server6.mp3quran.net/wdee3/026.mp3",
      "https://server6.mp3quran.net/aloosi/026.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/026.mp3",
      "https://download.tvquran.com/download/recitations/373/287/026.mp3",
      "https://server11.mp3quran.net/a_jbr/026.mp3",
      "https://server8.mp3quran.net/bna/026.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/026.mp3",
      "https://server13.mp3quran.net/husr/026.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/026.mp3",
      "https://server6.mp3quran.net/balilah/026.mp3",
      "https://server6.mp3quran.net/kurdi/026.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/026.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/026.mp3",
      "https://download.tvquran.com/download/recitations/184/218/026.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/026.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/026.mp3",
      "https://download.tvquran.com/download/recitations/196/144/026.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/026.mp3",
      "https://server9.mp3quran.net/hthfi/026.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/026.mp3",
      "https://server12.mp3quran.net/maher/026.mp3",
      "https://server10.mp3quran.net/jleel/026.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/026.mp3",
      "https://server8.mp3quran.net/afs/026.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/026.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/026.mp3",
      "https://server7.mp3quran.net/s_gmd/026.mp3",
      "https://server7.mp3quran.net/shur/026.mp3",
      "https://server11.mp3quran.net/shatri/026.mp3",
      "https://server8.mp3quran.net/bu_khtr/026.mp3",
      "https://server11.mp3quran.net/hatem/026.mp3",
      "https://server11.mp3quran.net/yasser/026.mp3",
      "https://server6.mp3quran.net/qtm/026.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/026.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/026.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/369"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النمل",
    "ar": "سورة النمل",
    "en": "Surah An-Naml",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/027.mp3",
      "https://server6.mp3quran.net/balilah/027.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/027.mp3",
      "https://server13.mp3quran.net/husr/027.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/027.mp3",
      "https://server8.mp3quran.net/bna/027.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/027.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/027.mp3",
      "https://server11.mp3quran.net/a_jbr/027.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/27.mp3",
      "https://download.tvquran.com/download/recitations/373/287/027.mp3",
      "https://server6.mp3quran.net/aloosi/027.mp3",
      "https://server6.mp3quran.net/wdee3/027.mp3",
      "https://server10.mp3quran.net/a_majed/027.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/027.mp3",
      "https://server6.mp3quran.net/kurdi/027.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/379"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القصص",
    "ar": "سورة القصص",
    "en": "Surah Al-Qasas",
    "urls": [
      "https://server10.mp3quran.net/a_majed/028.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/028.mp3",
      "https://server6.mp3quran.net/wdee3/028.mp3",
      "https://server6.mp3quran.net/aloosi/028.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/028.mp3",
      "https://download.tvquran.com/download/recitations/373/287/028.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/028.mp3",
      "https://server11.mp3quran.net/a_jbr/028.mp3",
      "https://server8.mp3quran.net/bna/028.mp3",
      "https://server13.mp3quran.net/husr/028.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/028.mp3",
      "https://server6.mp3quran.net/balilah/028.mp3",
      "https://server6.mp3quran.net/kurdi/028.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/028.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/028.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/28.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/387"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العنكبوت",
    "ar": "سورة العنكبوت",
    "en": "Surah Al-Ankabut",
    "urls": [
      "https://server13.mp3quran.net/husr/029.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/029.mp3",
      "https://server6.mp3quran.net/kurdi/029.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/029.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/29.mp3",
      "https://server6.mp3quran.net/balilah/029.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/029.mp3",
      "https://server8.mp3quran.net/bna/029.mp3",
      "https://server11.mp3quran.net/a_jbr/029.mp3",
      "https://download.tvquran.com/download/recitations/373/287/029.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/029.mp3",
      "https://server6.mp3quran.net/aloosi/029.mp3",
      "https://server6.mp3quran.net/wdee3/029.mp3",
      "https://server10.mp3quran.net/a_majed/029.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/029.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/029.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/029.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/398"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الروم",
    "ar": "سورة الروم",
    "en": "Surah Ar-Rum",
    "urls": [
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/030.mp3",
      "https://server8.mp3quran.net/bna/030.mp3",
      "https://server11.mp3quran.net/a_jbr/030.mp3",
      "https://download.tvquran.com/download/recitations/373/287/030.mp3",
      "https://server11.mp3quran.net/yasser/030.mp3",
      "https://server6.mp3quran.net/qtm/030.mp3",
      "https://server11.mp3quran.net/hatem/030.mp3",
      "https://server6.mp3quran.net/kurdi/030.mp3",
      "https://server6.mp3quran.net/balilah/030.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/030.mp3",
      "https://server13.mp3quran.net/husr/030.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/030.mp3",
      "https://server6.mp3quran.net/aloosi/030.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/030.mp3",
      "https://server6.mp3quran.net/wdee3/030.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/30.mp3",
      "https://server10.mp3quran.net/a_majed/030.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/030.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/030.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/030.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/406"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة لقمان",
    "ar": "سورة لقمان",
    "en": "Surah Luqman",
    "urls": [
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/031.mp3",
      "https://server10.mp3quran.net/a_majed/031.mp3",
      "https://server6.mp3quran.net/wdee3/031.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/031.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/031.mp3",
      "https://server6.mp3quran.net/aloosi/031.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/031.mp3",
      "https://download.tvquran.com/download/recitations/373/287/031.mp3",
      "https://server11.mp3quran.net/a_jbr/031.mp3",
      "https://server8.mp3quran.net/bna/031.mp3",
      "https://server13.mp3quran.net/husr/031.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/031.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/031.mp3",
      "https://server6.mp3quran.net/balilah/031.mp3",
      "https://server6.mp3quran.net/kurdi/031.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/031.mp3",
      "https://server11.mp3quran.net/yasser/031.mp3",
      "https://server6.mp3quran.net/qtm/031.mp3",
      "https://server11.mp3quran.net/hatem/031.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/031.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/413"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة السجدة",
    "ar": "سورة السجدة",
    "en": "Surah As-Sajdah",
    "urls": [
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/032.mp3",
      "https://server13.mp3quran.net/husr/032.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/032.mp3",
      "https://server11.mp3quran.net/hatem/032.mp3",
      "https://server6.mp3quran.net/qtm/032.mp3",
      "https://server11.mp3quran.net/yasser/032.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/032.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/032.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/032.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/032.mp3",
      "https://server6.mp3quran.net/kurdi/032.mp3",
      "https://server6.mp3quran.net/balilah/032.mp3",
      "https://server8.mp3quran.net/bna/032.mp3",
      "https://server11.mp3quran.net/a_jbr/032.mp3",
      "https://download.tvquran.com/download/recitations/373/287/032.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/032.mp3",
      "https://server6.mp3quran.net/aloosi/032.mp3",
      "https://server6.mp3quran.net/wdee3/032.mp3",
      "https://server10.mp3quran.net/a_majed/032.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/032.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/417"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأحزاب",
    "ar": "سورة الأحزاب",
    "en": "Surah Al-Ahzab",
    "urls": [
      "https://server10.mp3quran.net/a_majed/033.mp3",
      "https://server11.mp3quran.net/yasser/033.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/033.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/033.mp3",
      "https://server6.mp3quran.net/aloosi/033.mp3",
      "https://server6.mp3quran.net/wdee3/033.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/033.mp3",
      "https://server11.mp3quran.net/hatem/033.mp3",
      "https://server6.mp3quran.net/qtm/033.mp3",
      "https://server6.mp3quran.net/kurdi/033.mp3",
      "https://server6.mp3quran.net/balilah/033.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/033.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/033.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/033.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/33.mp3",
      "https://server13.mp3quran.net/husr/033.mp3",
      "https://server8.mp3quran.net/bna/033.mp3",
      "https://server11.mp3quran.net/a_jbr/033.mp3",
      "https://download.tvquran.com/download/recitations/373/287/033.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/033.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/420"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة سبأ",
    "ar": "سورة سبأ",
    "en": "Surah Saba",
    "urls": [
      "https://server11.mp3quran.net/a_jbr/034.mp3",
      "https://server13.mp3quran.net/husr/034.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/034.mp3",
      "https://server8.mp3quran.net/bna/034.mp3",
      "https://server6.mp3quran.net/balilah/034.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/034.mp3",
      "https://server6.mp3quran.net/kurdi/034.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/034.mp3",
      "https://server6.mp3quran.net/aloosi/034.mp3",
      "https://server6.mp3quran.net/wdee3/034.mp3",
      "https://server10.mp3quran.net/a_majed/034.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/034.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/034.mp3",
      "https://server11.mp3quran.net/yasser/034.mp3",
      "https://server6.mp3quran.net/qtm/034.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/34.mp3",
      "https://server11.mp3quran.net/hatem/034.mp3",
      "https://download.tvquran.com/download/recitations/373/287/034.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/034.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/034.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/430"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة فاطر",
    "ar": "سورة فاطر",
    "en": "Surah Fatir",
    "urls": [
      "https://server6.mp3quran.net/qtm/035.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/35.mp3",
      "https://server11.mp3quran.net/hatem/035.mp3",
      "https://server11.mp3quran.net/yasser/035.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/035.mp3",
      "https://server6.mp3quran.net/kurdi/035.mp3",
      "https://server6.mp3quran.net/balilah/035.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/035.mp3",
      "https://server13.mp3quran.net/husr/035.mp3",
      "https://server8.mp3quran.net/bna/035.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/035.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/035.mp3",
      "https://server11.mp3quran.net/a_jbr/035.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/035.mp3",
      "https://download.tvquran.com/download/recitations/373/287/035.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/035.mp3",
      "https://server6.mp3quran.net/aloosi/035.mp3",
      "https://server6.mp3quran.net/wdee3/035.mp3",
      "https://server10.mp3quran.net/a_majed/035.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/035.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/436"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة يس",
    "ar": "سورة يس",
    "en": "Surah Ya-Sin",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/036.mp3",
      "https://server10.mp3quran.net/a_majed/036.mp3",
      "https://server6.mp3quran.net/wdee3/036.mp3",
      "https://server6.mp3quran.net/aloosi/036.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/036.mp3",
      "https://download.tvquran.com/download/recitations/373/287/036.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/036.mp3",
      "https://server11.mp3quran.net/a_jbr/036.mp3",
      "https://server8.mp3quran.net/bna/036.mp3",
      "https://server13.mp3quran.net/husr/036.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/036.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/036.mp3",
      "https://server6.mp3quran.net/balilah/036.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/36.mp3",
      "https://server6.mp3quran.net/kurdi/036.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/036.mp3",
      "https://server11.mp3quran.net/yasser/036.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/036.mp3",
      "https://server6.mp3quran.net/qtm/036.mp3",
      "https://server11.mp3quran.net/hatem/036.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/442"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الصافات",
    "ar": "سورة الصافات",
    "en": "Surah As-Saffat",
    "urls": [
      "https://server6.mp3quran.net/kurdi/037.mp3",
      "https://server6.mp3quran.net/balilah/037.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/037.mp3",
      "https://server13.mp3quran.net/husr/037.mp3",
      "https://server8.mp3quran.net/bna/037.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/037.mp3",
      "https://server11.mp3quran.net/a_jbr/037.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/037.mp3",
      "https://download.tvquran.com/download/recitations/373/287/037.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/037.mp3",
      "https://server6.mp3quran.net/aloosi/037.mp3",
      "https://server6.mp3quran.net/wdee3/037.mp3",
      "https://server10.mp3quran.net/a_majed/037.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/037.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/037.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/037.mp3",
      "https://server11.mp3quran.net/yasser/037.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/037.mp3",
      "https://server6.mp3quran.net/qtm/037.mp3",
      "https://server11.mp3quran.net/hatem/037.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/448"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة ص",
    "ar": "سورة ص",
    "en": "Surah Sad",
    "urls": [
      "https://server11.mp3quran.net/yasser/038.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/038.mp3",
      "https://server11.mp3quran.net/hatem/038.mp3",
      "https://server6.mp3quran.net/qtm/038.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/38.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/038.mp3",
      "https://server6.mp3quran.net/kurdi/038.mp3",
      "https://server6.mp3quran.net/balilah/038.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/038.mp3",
      "https://server13.mp3quran.net/husr/038.mp3",
      "https://server8.mp3quran.net/bna/038.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/038.mp3",
      "https://server11.mp3quran.net/a_jbr/038.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/038.mp3",
      "https://download.tvquran.com/download/recitations/373/287/038.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/038.mp3",
      "https://server6.mp3quran.net/aloosi/038.mp3",
      "https://server6.mp3quran.net/wdee3/038.mp3",
      "https://server10.mp3quran.net/a_majed/038.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/038.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/455"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الزمر",
    "ar": "سورة الزمر",
    "en": "Surah Az-Zumar",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/039.mp3",
      "https://server10.mp3quran.net/a_majed/039.mp3",
      "https://server6.mp3quran.net/wdee3/039.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/039.mp3",
      "https://server6.mp3quran.net/aloosi/039.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/039.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/039.mp3",
      "https://download.tvquran.com/download/recitations/373/287/039.mp3",
      "https://server11.mp3quran.net/a_jbr/039.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/039.mp3",
      "https://server8.mp3quran.net/bna/039.mp3",
      "https://server13.mp3quran.net/husr/039.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/039.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/039.mp3",
      "https://server6.mp3quran.net/balilah/039.mp3",
      "https://server6.mp3quran.net/kurdi/039.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/039.mp3",
      "https://server11.mp3quran.net/yasser/039.mp3",
      "https://server6.mp3quran.net/qtm/039.mp3",
      "https://server11.mp3quran.net/hatem/039.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/460"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة غافر",
    "ar": "سورة غافر",
    "en": "Surah Ghafir",
    "urls": [
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/040.mp3",
      "https://server11.mp3quran.net/yasser/040.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/040.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/040.mp3",
      "https://server6.mp3quran.net/aloosi/040.mp3",
      "https://server6.mp3quran.net/wdee3/040.mp3",
      "https://server10.mp3quran.net/a_majed/040.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/040.mp3",
      "https://server11.mp3quran.net/hatem/040.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/040.mp3",
      "https://server6.mp3quran.net/qtm/040.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/040.mp3",
      "https://server6.mp3quran.net/kurdi/040.mp3",
      "https://server6.mp3quran.net/balilah/040.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/040.mp3",
      "https://server13.mp3quran.net/husr/040.mp3",
      "https://server8.mp3quran.net/bna/040.mp3",
      "https://server11.mp3quran.net/a_jbr/040.mp3",
      "https://download.tvquran.com/download/recitations/373/287/040.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/040.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/469"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة فصلت",
    "ar": "سورة فصلت",
    "en": "Surah Fussilat",
    "urls": [
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/041.mp3",
      "https://server10.mp3quran.net/a_majed/041.mp3",
      "https://server6.mp3quran.net/wdee3/041.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/041.mp3",
      "https://server6.mp3quran.net/aloosi/041.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/041.mp3",
      "https://download.tvquran.com/download/recitations/373/287/041.mp3",
      "https://server11.mp3quran.net/a_jbr/041.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/41.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/041.mp3",
      "https://server8.mp3quran.net/bna/041.mp3",
      "https://server13.mp3quran.net/husr/041.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/041.mp3",
      "https://server6.mp3quran.net/balilah/041.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/041.mp3",
      "https://server6.mp3quran.net/kurdi/041.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/041.mp3",
      "https://server11.mp3quran.net/yasser/041.mp3",
      "https://server6.mp3quran.net/qtm/041.mp3",
      "https://server11.mp3quran.net/hatem/041.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/479"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشورى",
    "ar": "سورة الشورى",
    "en": "Surah Ash-Shura",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/042.mp3",
      "https://cdns1.zekr.online/quran/8466/42/111.mp3",
      "https://download.tvquran.com/download/recitations/373/287/042.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/042.mp3",
      "https://server6.mp3quran.net/kurdi/042.mp3",
      "https://server6.mp3quran.net/balilah/042.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/042.mp3",
      "https://server13.mp3quran.net/husr/042.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/42.mp3",
      "https://server8.mp3quran.net/bna/042.mp3",
      "https://server11.mp3quran.net/a_jbr/042.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/042.mp3",
      "https://server6.mp3quran.net/aloosi/042.mp3",
      "https://server6.mp3quran.net/wdee3/042.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/042.mp3",
      "https://server10.mp3quran.net/a_majed/042.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/042.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/042.mp3",
      "https://server11.mp3quran.net/yasser/042.mp3",
      "https://server6.mp3quran.net/qtm/042.mp3",
      "https://server11.mp3quran.net/hatem/042.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/485"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الزخرف",
    "ar": "سورة الزخرف",
    "en": "Surah Az-Zukhruf",
    "urls": [
      "https://server11.mp3quran.net/hatem/043.mp3",
      "https://server6.mp3quran.net/qtm/043.mp3",
      "https://server11.mp3quran.net/yasser/043.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/043.mp3",
      "https://server6.mp3quran.net/kurdi/043.mp3",
      "https://server6.mp3quran.net/balilah/043.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/43.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/043.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/043.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/043.mp3",
      "https://server13.mp3quran.net/husr/043.mp3",
      "https://server8.mp3quran.net/bna/043.mp3",
      "https://server11.mp3quran.net/a_jbr/043.mp3",
      "https://download.tvquran.com/download/recitations/373/287/043.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/043.mp3",
      "https://server6.mp3quran.net/aloosi/043.mp3",
      "https://server6.mp3quran.net/wdee3/043.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/043.mp3",
      "https://server10.mp3quran.net/a_majed/043.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/043.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/491"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الدخان",
    "ar": "سورة الدخان",
    "en": "Surah Ad-Dukhan",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/044.mp3",
      "https://server10.mp3quran.net/a_majed/044.mp3",
      "https://server6.mp3quran.net/wdee3/044.mp3",
      "https://server6.mp3quran.net/aloosi/044.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/044.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/044.mp3",
      "https://download.tvquran.com/download/recitations/373/287/044.mp3",
      "https://server11.mp3quran.net/a_jbr/044.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/044.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/044.mp3",
      "https://server8.mp3quran.net/bna/044.mp3",
      "https://server13.mp3quran.net/husr/044.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/044.mp3",
      "https://server6.mp3quran.net/balilah/044.mp3",
      "https://server6.mp3quran.net/kurdi/044.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/044.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/044.mp3",
      "https://server11.mp3quran.net/yasser/044.mp3",
      "https://server6.mp3quran.net/qtm/044.mp3",
      "https://server11.mp3quran.net/hatem/044.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/496"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الجاثية",
    "ar": "سورة الجاثية",
    "en": "Surah Al-Jathiyah",
    "urls": [
      "https://server11.mp3quran.net/yasser/045.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/045.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/045.mp3",
      "https://server6.mp3quran.net/aloosi/045.mp3",
      "https://server6.mp3quran.net/wdee3/045.mp3",
      "https://server10.mp3quran.net/a_majed/045.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/045.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/045.mp3",
      "https://server11.mp3quran.net/hatem/045.mp3",
      "https://server6.mp3quran.net/qtm/045.mp3",
      "https://server6.mp3quran.net/kurdi/045.mp3",
      "https://server6.mp3quran.net/balilah/045.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/045.mp3",
      "https://server13.mp3quran.net/husr/045.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/045.mp3",
      "https://server8.mp3quran.net/bna/045.mp3",
      "https://server11.mp3quran.net/a_jbr/045.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/045.mp3",
      "https://download.tvquran.com/download/recitations/373/287/045.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/045.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/501"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأحقاف",
    "ar": "سورة الأحقاف",
    "en": "Surah Al-Ahqaf",
    "urls": [
      "https://server6.mp3quran.net/wdee3/046.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/046.mp3",
      "https://server10.mp3quran.net/a_majed/046.mp3",
      "https://server6.mp3quran.net/aloosi/046.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/046.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/046.mp3",
      "https://download.tvquran.com/download/recitations/373/287/046.mp3",
      "https://server11.mp3quran.net/a_jbr/046.mp3",
      "https://server8.mp3quran.net/bna/046.mp3",
      "https://server13.mp3quran.net/husr/046.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/046.mp3",
      "https://server6.mp3quran.net/balilah/046.mp3",
      "https://server6.mp3quran.net/kurdi/046.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/046.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/046.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/46.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/046.mp3",
      "https://server11.mp3quran.net/yasser/046.mp3",
      "https://server6.mp3quran.net/qtm/046.mp3",
      "https://server11.mp3quran.net/hatem/046.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/504"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة محمد",
    "ar": "سورة محمد",
    "en": "Surah Muhammad",
   "urls": [
      "https://server6.mp3quran.net/kurdi/047.mp3",
      "https://server6.mp3quran.net/balilah/047.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/047.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/047.mp3",
      "https://server13.mp3quran.net/husr/047.mp3",
      "https://server8.mp3quran.net/bna/047.mp3",
      "https://server11.mp3quran.net/a_jbr/047.mp3",
      "https://download.tvquran.com/download/recitations/373/287/047.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/047.mp3",
      "https://server6.mp3quran.net/aloosi/047.mp3",
      "https://server6.mp3quran.net/wdee3/047.mp3",
      "https://server10.mp3quran.net/a_majed/047.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/047.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/047.mp3",
      "https://server11.mp3quran.net/yasser/047.mp3",
      "https://server6.mp3quran.net/qtm/047.mp3",
      "https://server11.mp3quran.net/hatem/047.mp3",
      "https://download.tvquran.com/download/recitations/184/218/047.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/047.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/047.mp3",
      "https://download.tvquran.com/download/recitations/196/144/047.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/047.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/047.mp3",
      "https://server9.mp3quran.net/hthfi/047.mp3",
      "https://server12.mp3quran.net/maher/047.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/047.mp3",
      "https://server8.mp3quran.net/afs/047.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/047.mp3",
      "https://server7.mp3quran.net/s_gmd/047.mp3",
      "https://server7.mp3quran.net/shur/047.mp3",
      "https://server11.mp3quran.net/shatri/047.mp3",
      "https://server8.mp3quran.net/bu_khtr/047.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/047.mp3",
      "https://server10.mp3quran.net/jleel/047.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/47.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/047.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/509"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفتح",
    "ar": "سورة الفتح",
    "en": "Surah Al-Fath",
   "urls": [
      "https://server11.mp3quran.net/hatem/048.mp3",
      "https://server6.mp3quran.net/qtm/048.mp3",
      "https://server11.mp3quran.net/yasser/048.mp3",
      "https://server6.mp3quran.net/kurdi/048.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/48.mp3",
      "https://server6.mp3quran.net/balilah/048.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/048.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/048.mp3",
      "https://server13.mp3quran.net/husr/048.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/048.mp3",
      "https://server8.mp3quran.net/bna/048.mp3",
      "https://server11.mp3quran.net/a_jbr/048.mp3",
      "https://download.tvquran.com/download/recitations/373/287/048.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/048.mp3",
      "https://server6.mp3quran.net/aloosi/048.mp3",
      "https://server6.mp3quran.net/wdee3/048.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/048.mp3",
      "https://server10.mp3quran.net/a_majed/048.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/048.mp3",
      "https://server14.mp3quran.net/refat/048.mp3",
      "https://download.tvquran.com/download/recitations/184/218/048.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/048.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/048.mp3",
      "https://download.tvquran.com/download/recitations/196/144/048.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/048.mp3",
      "https://server9.mp3quran.net/hthfi/048.mp3",
      "https://server12.mp3quran.net/maher/048.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/048.mp3",
      "https://server8.mp3quran.net/afs/048.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/048.mp3",
      "https://server7.mp3quran.net/s_gmd/048.mp3",
      "https://server7.mp3quran.net/shur/048.mp3",
      "https://server11.mp3quran.net/shatri/048.mp3",
      "https://server8.mp3quran.net/bu_khtr/048.mp3",
      "https://server10.mp3quran.net/jleel/048.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/048.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/513"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحجرات",
    "ar": "سورة الحجرات",
    "en": "Surah Al-Hujurat",
   "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/049.mp3",
      "https://server10.mp3quran.net/a_majed/049.mp3",
      "https://server6.mp3quran.net/wdee3/049.mp3",
      "https://server6.mp3quran.net/aloosi/049.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/049.mp3",
      "https://download.tvquran.com/download/recitations/373/287/049.mp3",
      "https://server11.mp3quran.net/a_jbr/049.mp3",
      "https://server8.mp3quran.net/bna/049.mp3",
      "https://server13.mp3quran.net/husr/049.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/049.mp3",
      "https://server6.mp3quran.net/balilah/049.mp3",
      "https://server6.mp3quran.net/kurdi/049.mp3",
      "https://archive.org/download/ahmed-alsaed-mndur/049.mp3",
      "https://server11.mp3quran.net/yasser/049.mp3",
      "https://server6.mp3quran.net/qtm/049.mp3",
      "https://server11.mp3quran.net/hatem/049.mp3",
      "https://download.tvquran.com/download/recitations/184/218/049.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/049.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/049.mp3",
      "https://download.tvquran.com/download/recitations/196/144/049.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/049.mp3",
      "https://server9.mp3quran.net/hthfi/049.mp3",
      "https://server12.mp3quran.net/maher/049.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/049.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/049.mp3",
      "https://server8.mp3quran.net/afs/049.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/49.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/049.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/049.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/049.mp3",
      "https://server7.mp3quran.net/s_gmd/049.mp3",
      "https://server7.mp3quran.net/shur/049.mp3",
      "https://server11.mp3quran.net/shatri/049.mp3",
      "https://server8.mp3quran.net/bu_khtr/049.mp3",
      "https://server10.mp3quran.net/jleel/049.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/049.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/517"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة ق",
    "ar": "سورة ق",
    "en": "Surah Qaf",
   "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/050.mp3",
      "https://download.tvquran.com/download/recitations/330/253/050.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/050.mp3",
      "https://server10.mp3quran.net/a_majed/050.mp3",
      "https://server6.mp3quran.net/wdee3/050.mp3",
      "https://server6.mp3quran.net/aloosi/050.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/050.mp3",
      "https://download.tvquran.com/download/recitations/373/287/050.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/050.mp3",
      "https://server11.mp3quran.net/a_jbr/050.mp3",
      "https://server8.mp3quran.net/bna/050.mp3",
      "https://server13.mp3quran.net/husr/050.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/050.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/050.mp3",
      "https://server6.mp3quran.net/balilah/050.mp3",
      "https://server6.mp3quran.net/kurdi/050.mp3",
      "https://server11.mp3quran.net/yasser/050.mp3",
      "https://server6.mp3quran.net/qtm/050.mp3",
      "https://server11.mp3quran.net/hatem/050.mp3",
      "https://download.tvquran.com/download/recitations/184/218/050.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/050.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/050.mp3",
      "https://download.tvquran.com/download/recitations/196/144/050.mp3",
      "https://server9.mp3quran.net/hthfi/050.mp3",
      "https://server12.mp3quran.net/maher/050.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/050.mp3",
      "https://server8.mp3quran.net/afs/050.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/050.mp3",
      "https://server7.mp3quran.net/s_gmd/050.mp3",
      "https://server7.mp3quran.net/shur/050.mp3",
      "https://server11.mp3quran.net/shatri/050.mp3",
      "https://server8.mp3quran.net/bu_khtr/050.mp3",
      "https://server10.mp3quran.net/jleel/050.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/050.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/050.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/050.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/520"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الذاريات",
    "ar": "سورة الذاريات",
    "en": "Surah Adh-Dhariyat",
   "urls": [
      "https://server11.mp3quran.net/yasser/051.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/051.mp3",
      "https://server6.mp3quran.net/aloosi/051.mp3",
      "https://server6.mp3quran.net/wdee3/051.mp3",
      "https://server10.mp3quran.net/a_majed/051.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/051.mp3",
      "https://server11.mp3quran.net/hatem/051.mp3",
      "https://server6.mp3quran.net/qtm/051.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/51.mp3",
      "https://server6.mp3quran.net/kurdi/051.mp3",
      "https://server6.mp3quran.net/balilah/051.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/051.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/051.mp3",
      "https://server13.mp3quran.net/husr/051.mp3",
      "https://server8.mp3quran.net/bna/051.mp3",
      "https://server11.mp3quran.net/a_jbr/051.mp3",
      "https://download.tvquran.com/download/recitations/373/287/051.mp3",
      "https://download.tvquran.com/download/recitations/184/218/051.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/051.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/051.mp3",
      "https://download.tvquran.com/download/recitations/196/144/051.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/051.mp3",
      "https://server9.mp3quran.net/hthfi/051.mp3",
      "https://server12.mp3quran.net/maher/051.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/051.mp3",
      "https://server8.mp3quran.net/afs/051.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/051.mp3",
      "https://server7.mp3quran.net/s_gmd/051.mp3",
      "https://server7.mp3quran.net/shur/051.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/051.mp3",
      "https://server11.mp3quran.net/shatri/051.mp3",
      "https://server8.mp3quran.net/bu_khtr/051.mp3",
      "https://server10.mp3quran.net/jleel/051.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/051.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/051.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/522"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الطور",
    "ar": "سورة الطور",
    "en": "Surah At-Tur",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/052.mp3",
      "https://server10.mp3quran.net/a_majed/052.mp3",
      "https://server6.mp3quran.net/wdee3/052.mp3",
      "https://server6.mp3quran.net/aloosi/052.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/052.mp3",
      "https://download.tvquran.com/download/recitations/373/287/052.mp3",
      "https://server11.mp3quran.net/a_jbr/052.mp3",
      "https://server8.mp3quran.net/bna/052.mp3",
      "https://server13.mp3quran.net/husr/052.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/052.mp3",
      "https://server6.mp3quran.net/balilah/052.mp3",
      "https://server6.mp3quran.net/kurdi/052.mp3",
      "https://server11.mp3quran.net/yasser/052.mp3",
      "https://server6.mp3quran.net/qtm/052.mp3",
      "https://server11.mp3quran.net/hatem/052.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/052.mp3",
      "https://download.tvquran.com/download/recitations/184/218/052.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/052.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/052.mp3",
      "https://download.tvquran.com/download/recitations/196/144/052.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/052.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/052.mp3",
      "https://server9.mp3quran.net/hthfi/052.mp3",
      "https://server12.mp3quran.net/maher/052.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/52.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/052.mp3",
      "https://server8.mp3quran.net/afs/052.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/052.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/052.mp3",
      "https://server7.mp3quran.net/s_gmd/052.mp3",
      "https://server7.mp3quran.net/shur/052.mp3",
      "https://server11.mp3quran.net/shatri/052.mp3",
      "https://server8.mp3quran.net/bu_khtr/052.mp3",
      "https://server10.mp3quran.net/jleel/052.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/052.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/525"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النجم",
    "ar": "سورة النجم",
    "en": "Surah An-Najm",
   "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/053.mp3",
      "https://server6.mp3quran.net/kurdi/053.mp3",
      "https://server6.mp3quran.net/balilah/053.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/053.mp3",
      "https://server13.mp3quran.net/husr/053.mp3",
      "https://server8.mp3quran.net/bna/053.mp3",
      "https://server11.mp3quran.net/a_jbr/053.mp3",
      "https://download.tvquran.com/download/recitations/373/287/053.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/053.mp3",
      "https://server6.mp3quran.net/aloosi/053.mp3",
      "https://server6.mp3quran.net/wdee3/053.mp3",
      "https://server10.mp3quran.net/a_majed/053.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/053.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/053.mp3",
      "https://server11.mp3quran.net/yasser/053.mp3",
      "https://server6.mp3quran.net/qtm/053.mp3",
      "https://server11.mp3quran.net/hatem/053.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/053.mp3",
      "https://download.tvquran.com/download/recitations/184/218/053.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/053.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/053.mp3",
      "https://download.tvquran.com/download/recitations/196/144/053.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/053.mp3",
      "https://server9.mp3quran.net/hthfi/053.mp3",
      "https://server12.mp3quran.net/maher/053.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/053.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/053.mp3",
      "https://server8.mp3quran.net/afs/053.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/053.mp3",
      "https://server7.mp3quran.net/s_gmd/053.mp3",
      "https://server7.mp3quran.net/shur/053.mp3",
      "https://server11.mp3quran.net/shatri/053.mp3",
      "https://server8.mp3quran.net/bu_khtr/053.mp3",
      "https://server10.mp3quran.net/jleel/053.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/053.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/528"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القمر",
    "ar": "سورة القمر",
    "en": "Surah Al-Qamar",
   "urls": [
      "https://server11.mp3quran.net/hatem/054.mp3",
      "https://server6.mp3quran.net/qtm/054.mp3",
      "https://server11.mp3quran.net/yasser/054.mp3",
      "https://server6.mp3quran.net/kurdi/054.mp3",
      "https://server6.mp3quran.net/balilah/054.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/054.mp3",
      "https://server13.mp3quran.net/husr/054.mp3",
      "https://server8.mp3quran.net/bna/054.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/054.mp3",
      "https://server11.mp3quran.net/a_jbr/054.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/054.mp3",
      "https://download.tvquran.com/download/recitations/373/287/054.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/054.mp3",
      "https://server6.mp3quran.net/aloosi/054.mp3",
      "https://server6.mp3quran.net/wdee3/054.mp3",
      "https://server10.mp3quran.net/a_majed/054.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/054.mp3",
      "https://download.tvquran.com/download/recitations/184/218/054.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Al-Hussary/054.mp3",
      "https://download.tvquran.com/download/TvQuran.com__Jaber/054.mp3",
      "https://download.tvquran.com/download/recitations/196/144/054.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/054.mp3",
      "https://server9.mp3quran.net/hthfi/054.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/54.mp3",
      "https://server12.mp3quran.net/maher/054.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180411_2112/054.mp3",
      "https://server8.mp3quran.net/afs/054.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/054.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/054.mp3",
      "https://server7.mp3quran.net/s_gmd/054.mp3",
      "https://server7.mp3quran.net/shur/054.mp3",
      "https://server11.mp3quran.net/shatri/054.mp3",
      "https://server8.mp3quran.net/bu_khtr/054.mp3",
      "https://server10.mp3quran.net/jleel/054.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/054.mp3"
],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/530"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الرحمن",
    "ar": "سورة الرحمن",
    "en": "Surah Ar-Rahman",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/055.mp3",
      "https://server10.mp3quran.net/a_majed/055.mp3",
      "https://server6.mp3quran.net/wdee3/055.mp3",
      "https://server6.mp3quran.net/aloosi/055.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/055.mp3",
      "https://download.tvquran.com/download/recitations/373/287/055.mp3",
      "https://server11.mp3quran.net/a_jbr/055.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/55.mp3",
      "https://server8.mp3quran.net/bna/055.mp3",
      "https://server13.mp3quran.net/husr/055.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/055.mp3",
      "https://server6.mp3quran.net/balilah/055.mp3",
      "https://server6.mp3quran.net/kurdi/055.mp3",
      "https://server11.mp3quran.net/yasser/055.mp3",
      "https://server6.mp3quran.net/qtm/055.mp3",
      "https://server11.mp3quran.net/hatem/055.mp3",
      "https://server7.mp3quran.net/s_gmd/055.mp3",
      "https://server7.mp3quran.net/shur/055.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/055.mp3",
      "https://server11.mp3quran.net/shatri/055.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/055.mp3",
      "https://server10.mp3quran.net/jleel/055.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/055.mp3",
      "https://archive.org/download/way2sona_20151219_2128/055.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/055.mp3",
      "https://server8.mp3quran.net/bu_khtr/055.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/055.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/055.mp3",
      "https://server12.mp3quran.net/maher/055.mp3",
      "https://server8.mp3quran.net/ayyub/055.mp3",
      "https://archive.org/download/islam-sobhy-surat-arrahman-islam-sobhi-youtube/%D9%84%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%8A%20%D9%82%D8%B1%D8%A3%D9%87%D8%A7%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%AC%D9%86%20%20%28%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D8%B1%D8%A6%D9%8A%D8%A9%29%20%20Islam%20Sobhy%20Surat%20Arrahman%20-%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D9%89%D8%A1%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A%20Islam%20Sobhi%20%28youtube%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/533"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الواقعة",
    "ar": "سورة الواقعة",
    "en": "Surah Al-Waqiah",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/056.mp3",
      "https://server10.mp3quran.net/a_majed/056.mp3",
      "https://server6.mp3quran.net/wdee3/056.mp3",
      "https://server6.mp3quran.net/aloosi/056.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/056.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/056.mp3",
      "https://download.tvquran.com/download/recitations/373/287/056.mp3",
      "https://server11.mp3quran.net/a_jbr/056.mp3",
      "https://server8.mp3quran.net/bna/056.mp3",
      "https://server13.mp3quran.net/husr/056.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/56.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/056.mp3",
      "https://server6.mp3quran.net/balilah/056.mp3",
      "https://server6.mp3quran.net/kurdi/056.mp3",
      "https://server11.mp3quran.net/yasser/056.mp3",
      "https://server6.mp3quran.net/qtm/056.mp3",
      "https://server11.mp3quran.net/hatem/056.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/056.mp3",
      "https://server7.mp3quran.net/s_gmd/056.mp3",
      "https://server7.mp3quran.net/shur/056.mp3",
      "https://server11.mp3quran.net/shatri/056.mp3",
      "https://server10.mp3quran.net/jleel/056.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/056.mp3",
      "https://archive.org/download/way2sona_20151219_2128/056.mp3",
      "https://server8.mp3quran.net/bu_khtr/056.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/056.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/056.mp3",
      "https://server12.mp3quran.net/maher/056.mp3",
      "https://server8.mp3quran.net/ayyub/056.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/056.mp3",
      "https://server8.mp3quran.net/afs/056.mp3",
      "https://server9.mp3quran.net/hthfi/056.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/056.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/536"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحديد",
    "ar": "سورة الحديد",
    "en": "Surah Al-Hadid",
    "urls": [
      "https://download.tvquran.com/download/recitations/330/253/057.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/057.mp3",
      "https://server10.mp3quran.net/a_majed/057.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/057.mp3",
      "https://server6.mp3quran.net/wdee3/057.mp3",
      "https://server6.mp3quran.net/aloosi/057.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/057.mp3",
      "https://download.tvquran.com/download/recitations/373/287/057.mp3",
      "https://server11.mp3quran.net/a_jbr/057.mp3",
      "https://server8.mp3quran.net/bna/057.mp3",
      "https://server13.mp3quran.net/husr/057.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/057.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/057.mp3",
      "https://server6.mp3quran.net/balilah/057.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/57.mp3",
      "https://server6.mp3quran.net/kurdi/057.mp3",
      "https://server11.mp3quran.net/yasser/057.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/057.mp3",
      "https://server6.mp3quran.net/qtm/057.mp3",
      "https://server11.mp3quran.net/hatem/057.mp3",
      "https://server7.mp3quran.net/s_gmd/057.mp3",
      "https://server7.mp3quran.net/shur/057.mp3",
      "https://server11.mp3quran.net/shatri/057.mp3",
      "https://server10.mp3quran.net/jleel/057.mp3",
      "https://archive.org/download/hassan_mohaed_saleh/057.mp3",
      "https://archive.org/download/way2sona_20151219_2128/057.mp3",
      "https://server8.mp3quran.net/bu_khtr/057.mp3",
      "https://archive.org/download/alfirdwsiy143NBVCXCRETYUTIUYIYITYTRE02_201712/057.mp3",
      "https://server12.mp3quran.net/maher/057.mp3",
      "https://server8.mp3quran.net/ayyub/057.mp3",
      "https://archive.org/download/golmami2005_yahoo_002_20180409_1406/057.mp3",
      "https://server8.mp3quran.net/afs/057.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/057.mp3",
      "https://server9.mp3quran.net/hthfi/057.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/539"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المجادلة",
    "ar": "سورة المجادلة",
    "en": "Surah Al-Mujadila",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/058.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/058.mp3",
      "https://server10.mp3quran.net/a_majed/058.mp3",
      "https://server6.mp3quran.net/wdee3/058.mp3",
      "https://server6.mp3quran.net/aloosi/058.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/058.mp3",
      "https://download.tvquran.com/download/recitations/373/287/058.mp3",
      "https://server11.mp3quran.net/a_jbr/058.mp3",
      "https://server8.mp3quran.net/bna/058.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/058.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/058.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/058.mp3",
      "https://server13.mp3quran.net/husr/058.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/058.mp3",
      "https://server6.mp3quran.net/balilah/058.mp3",
      "https://server6.mp3quran.net/kurdi/058.mp3",
      "https://server11.mp3quran.net/yasser/058.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/58.mp3",
      "https://server6.mp3quran.net/qtm/058.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/058.mp3",
      "https://server11.mp3quran.net/hatem/058.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/544"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحشر",
    "ar": "سورة الحشر",
    "en": "Surah Al-Hashr",
    "urls": [
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/059.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/059.mp3",
      "https://server10.mp3quran.net/a_majed/059.mp3",
      "https://server6.mp3quran.net/wdee3/059.mp3",
      "https://server6.mp3quran.net/aloosi/059.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/059.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/059.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/059.mp3",
      "https://download.tvquran.com/download/recitations/373/287/059.mp3",
      "https://server11.mp3quran.net/a_jbr/059.mp3",
      "https://server8.mp3quran.net/bna/059.mp3",
      "https://server13.mp3quran.net/husr/059.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/059.mp3",
      "https://server6.mp3quran.net/balilah/059.mp3",
      "https://server6.mp3quran.net/kurdi/059.mp3",
      "https://server11.mp3quran.net/yasser/059.mp3",
      "https://server6.mp3quran.net/qtm/059.mp3",
      "https://server11.mp3quran.net/hatem/059.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/059.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/547"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الممتحنة",
    "ar": "سورة الممتحنة",
    "en": "Surah Al-Mumtahanah",
    "urls": [
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/060.mp3",
      "https://server11.mp3quran.net/yasser/060.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/60.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/060.mp3",
      "https://server6.mp3quran.net/aloosi/060.mp3",
      "https://server6.mp3quran.net/wdee3/060.mp3",
      "https://server10.mp3quran.net/a_majed/060.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/060.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/060.mp3",
      "https://server11.mp3quran.net/hatem/060.mp3",
      "https://server6.mp3quran.net/qtm/060.mp3",
      "https://server6.mp3quran.net/kurdi/060.mp3",
      "https://server6.mp3quran.net/balilah/060.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/060.mp3",
      "https://server13.mp3quran.net/husr/060.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/060.mp3",
      "https://download.tvquran.com/download/recitations/330/253/060.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/060.mp3",
      "https://server8.mp3quran.net/bna/060.mp3",
      "https://server11.mp3quran.net/a_jbr/060.mp3",
      "https://download.tvquran.com/download/recitations/373/287/060.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/551"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الصف",
    "ar": "سورة الصف",
    "en": "Surah As-Saff",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/061.mp3",
      "https://server10.mp3quran.net/a_majed/061.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/061.mp3",
      "https://server6.mp3quran.net/wdee3/061.mp3",
      "https://server6.mp3quran.net/aloosi/061.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/061.mp3",
      "https://download.tvquran.com/download/recitations/373/287/061.mp3",
      "https://server11.mp3quran.net/a_jbr/061.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/061.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/061.mp3",
      "https://server8.mp3quran.net/bna/061.mp3",
      "https://server13.mp3quran.net/husr/061.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/061.mp3",
      "https://server6.mp3quran.net/balilah/061.mp3",
      "https://server6.mp3quran.net/kurdi/061.mp3",
      "https://server11.mp3quran.net/yasser/061.mp3",
      "https://server6.mp3quran.net/qtm/061.mp3",
      "https://server11.mp3quran.net/hatem/061.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/61.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/061.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/061.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/553"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الجمعة",
    "ar": "سورة الجمعة",
    "en": "Surah Al-Jumuah",
    "urls": [
      "https://download.tvquran.com/download/recitations/330/253/062.mp3",
      "https://server11.mp3quran.net/yasser/062.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/062.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/062.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/62.mp3",
      "https://server6.mp3quran.net/aloosi/062.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/062.mp3",
      "https://server6.mp3quran.net/wdee3/062.mp3",
      "https://server10.mp3quran.net/a_majed/062.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/062.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/062.mp3",
      "https://server11.mp3quran.net/hatem/062.mp3",
      "https://server6.mp3quran.net/qtm/062.mp3",
      "https://server6.mp3quran.net/kurdi/062.mp3",
      "https://server6.mp3quran.net/balilah/062.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/062.mp3",
      "https://server13.mp3quran.net/husr/062.mp3",
      "https://server8.mp3quran.net/bna/062.mp3",
      "https://server11.mp3quran.net/a_jbr/062.mp3",
      "https://download.tvquran.com/download/recitations/373/287/062.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/555"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المنافقون",
    "ar": "سورة المنافقون",
    "en": "Surah Al-Munafiqun",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/063.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/063.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/063.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/063.mp3",
      "https://server10.mp3quran.net/a_majed/063.mp3",
      "https://server6.mp3quran.net/wdee3/063.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/063.mp3",
      "https://server6.mp3quran.net/aloosi/063.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/063.mp3",
      "https://download.tvquran.com/download/recitations/373/287/063.mp3",
      "https://server11.mp3quran.net/a_jbr/063.mp3",
      "https://server8.mp3quran.net/bna/063.mp3",
      "https://server13.mp3quran.net/husr/063.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/063.mp3",
      "https://server6.mp3quran.net/balilah/063.mp3",
      "https://server6.mp3quran.net/kurdi/063.mp3",
      "https://server11.mp3quran.net/yasser/063.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/63.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/063.mp3",
      "https://server6.mp3quran.net/qtm/063.mp3",
      "https://server11.mp3quran.net/hatem/063.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/556"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التغابن",
    "ar": "سورة التغابن",
    "en": "Surah At-Taghabun",
    "urls": [
      "https://server11.mp3quran.net/yasser/064.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/064.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/064.mp3",
      "https://server6.mp3quran.net/aloosi/064.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/064.mp3",
      "https://server6.mp3quran.net/wdee3/064.mp3",
      "https://server10.mp3quran.net/a_majed/064.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/064.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/64.mp3",
      "https://server11.mp3quran.net/hatem/064.mp3",
      "https://server6.mp3quran.net/qtm/064.mp3",
      "https://server6.mp3quran.net/kurdi/064.mp3",
      "https://server6.mp3quran.net/balilah/064.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/064.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/064.mp3",
      "https://server13.mp3quran.net/husr/064.mp3",
      "https://server8.mp3quran.net/bna/064.mp3",
      "https://server11.mp3quran.net/a_jbr/064.mp3",
      "https://download.tvquran.com/download/recitations/373/287/064.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/558"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الطلاق",
    "ar": "سورة الطلاق",
    "en": "Surah At-Talaq",
    "urls": [
      "https://server11.mp3quran.net/yasser/065.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/065.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/065.mp3",
      "https://server6.mp3quran.net/aloosi/065.mp3",
      "https://server6.mp3quran.net/wdee3/065.mp3",
      "https://server10.mp3quran.net/a_majed/065.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/065.mp3",
      "https://server11.mp3quran.net/hatem/065.mp3",
      "https://server6.mp3quran.net/qtm/065.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/065.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/065.mp3",
      "https://server6.mp3quran.net/kurdi/065.mp3",
      "https://server6.mp3quran.net/balilah/065.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/065.mp3",
      "https://server13.mp3quran.net/husr/065.mp3",
      "https://server8.mp3quran.net/bna/065.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/065.mp3",
      "https://server11.mp3quran.net/a_jbr/065.mp3",
      "https://download.tvquran.com/download/recitations/373/287/065.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/560"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التحريم",
    "ar": "سورة التحريم",
    "en": "Surah At-Tahrim",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/066.mp3",
      "https://server11.mp3quran.net/yasser/066.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/066.mp3",
      "https://server6.mp3quran.net/aloosi/066.mp3",
      "https://server6.mp3quran.net/wdee3/066.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/066.mp3",
      "https://server10.mp3quran.net/a_majed/066.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/066.mp3",
      "https://server11.mp3quran.net/hatem/066.mp3",
      "https://server6.mp3quran.net/qtm/066.mp3",
      "https://server6.mp3quran.net/kurdi/066.mp3",
      "https://server6.mp3quran.net/balilah/066.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/066.mp3",
      "https://server13.mp3quran.net/husr/066.mp3",
      "https://server8.mp3quran.net/bna/066.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/066.mp3",
      "https://server11.mp3quran.net/a_jbr/066.mp3",
      "https://download.tvquran.com/download/recitations/373/287/066.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/066.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/562"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "إذاعة سورة الملك",
    "ar": "إذاعة سورة الملك",
    "en": "Radio Surah Al-Mulk",
    "urls": [
      "https://backup.qurango.net/radio/Surah_Al-Mulk",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/067.mp3",
      "https://download.tvquran.com/download/recitations/330/253/067.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/067.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/067.mp3",
      "https://server10.mp3quran.net/a_majed/067.mp3",
      "https://server6.mp3quran.net/wdee3/067.mp3",
      "https://server6.mp3quran.net/aloosi/067.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/067.mp3",
      "https://download.tvquran.com/download/recitations/373/287/067.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/067.mp3",
      "https://server11.mp3quran.net/a_jbr/067.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/067.mp3",
      "https://server8.mp3quran.net/bna/067.mp3",
      "https://server13.mp3quran.net/husr/067.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/067.mp3",
      "https://server6.mp3quran.net/balilah/067.mp3",
      "https://server6.mp3quran.net/kurdi/067.mp3",
      "https://server11.mp3quran.net/yasser/067.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/067.mp3",
      "https://server6.mp3quran.net/qtm/067.mp3",
      "https://server11.mp3quran.net/hatem/067.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/564"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القلم",
    "ar": "سورة القلم",
    "en": "Surah Al-Qalam",
    "urls": [
      "https://server11.mp3quran.net/yasser/068.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/068.mp3",
      "https://server6.mp3quran.net/aloosi/068.mp3",
      "https://server6.mp3quran.net/wdee3/068.mp3",
      "https://server10.mp3quran.net/a_majed/068.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/068.mp3",
      "https://server11.mp3quran.net/hatem/068.mp3",
      "https://server6.mp3quran.net/qtm/068.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/068.mp3",
      "https://server6.mp3quran.net/kurdi/068.mp3",
      "https://server6.mp3quran.net/balilah/068.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/068.mp3",
      "https://server13.mp3quran.net/husr/068.mp3",
      "https://server8.mp3quran.net/bna/068.mp3",
      "https://server11.mp3quran.net/a_jbr/068.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/068.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/068.mp3",
      "https://download.tvquran.com/download/recitations/373/287/068.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/068.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/566"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الحاقة",
    "ar": "سورة الحاقة",
    "en": "Surah Al-Haqqah",
    "urls": [
      "https://server14.mp3quran.net/refat/069.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/069.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/069.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/69.mp3",
      "https://server10.mp3quran.net/a_majed/069.mp3",
      "https://server6.mp3quran.net/wdee3/069.mp3",
      "https://server6.mp3quran.net/aloosi/069.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/069.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/069.mp3",
      "https://download.tvquran.com/download/recitations/373/287/069.mp3",
      "https://server11.mp3quran.net/a_jbr/069.mp3",
      "https://server8.mp3quran.net/bna/069.mp3",
      "https://server13.mp3quran.net/husr/069.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/069.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/069.mp3",
      "https://server6.mp3quran.net/balilah/069.mp3",
      "https://server6.mp3quran.net/kurdi/069.mp3",
      "https://server11.mp3quran.net/yasser/069.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/069.mp3",
      "https://server6.mp3quran.net/qtm/069.mp3",
      "https://server11.mp3quran.net/hatem/069.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/568"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المعارج",
    "ar": "سورة المعارج",
    "en": "Surah Al-Maarij",
    "urls": [
      "https://download.tvquran.com/download/recitations/330/253/070.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/70.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/070.mp3",
      "https://server11.mp3quran.net/yasser/070.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/070.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/070.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/070.mp3",
      "https://server6.mp3quran.net/aloosi/070.mp3",
      "https://server6.mp3quran.net/wdee3/070.mp3",
      "https://server10.mp3quran.net/a_majed/070.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/070.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/070.mp3",
      "https://server11.mp3quran.net/hatem/070.mp3",
      "https://server6.mp3quran.net/qtm/070.mp3",
      "https://server6.mp3quran.net/kurdi/070.mp3",
      "https://server6.mp3quran.net/balilah/070.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/070.mp3",
      "https://server13.mp3quran.net/husr/070.mp3",
      "https://server8.mp3quran.net/bna/070.mp3",
      "https://server11.mp3quran.net/a_jbr/070.mp3",
      "https://download.tvquran.com/download/recitations/373/287/070.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/570"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة نوح",
    "ar": "سورة نوح",
    "en": "Surah Nuh",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/071.mp3",
      "https://download.tvquran.com/download/recitations/330/253/071.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/071.mp3",
      "https://server11.mp3quran.net/yasser/071.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/071.mp3",
      "https://server6.mp3quran.net/aloosi/071.mp3",
      "https://server6.mp3quran.net/wdee3/071.mp3",
      "https://server10.mp3quran.net/a_majed/071.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/071.mp3",
      "https://server11.mp3quran.net/hatem/071.mp3",
      "https://server6.mp3quran.net/qtm/071.mp3",
      "https://server6.mp3quran.net/kurdi/071.mp3",
      "https://server6.mp3quran.net/balilah/071.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/071.mp3",
      "https://server13.mp3quran.net/husr/071.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/071.mp3",
      "https://server8.mp3quran.net/bna/071.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/71.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/071.mp3",
      "https://server11.mp3quran.net/a_jbr/071.mp3",
      "https://download.tvquran.com/download/recitations/373/287/071.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/572"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الجن",
    "ar": "سورة الجن",
    "en": "Surah Al-Jinn",
    "urls": [
      "https://download.tvquran.com/download/recitations/330/253/072.mp3",
      "https://server11.mp3quran.net/yasser/072.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/072.mp3",
      "https://server6.mp3quran.net/aloosi/072.mp3",
      "https://server6.mp3quran.net/wdee3/072.mp3",
      "https://server10.mp3quran.net/a_majed/072.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/072.mp3",
      "https://server11.mp3quran.net/hatem/072.mp3",
      "https://server6.mp3quran.net/qtm/072.mp3",
      "https://server6.mp3quran.net/kurdi/072.mp3",
      "https://server6.mp3quran.net/balilah/072.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/072.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/072.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/072.mp3",
      "https://server13.mp3quran.net/husr/072.mp3",
      "https://server8.mp3quran.net/bna/072.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/072.mp3",
      "https://server11.mp3quran.net/a_jbr/072.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/072.mp3",
      "https://download.tvquran.com/download/recitations/373/287/072.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/574"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المزمل",
    "ar": "سورة المزمل",
    "en": "Surah Al-Muzzammil",
    "urls": [
      "https://server10.mp3quran.net/a_majed/073.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/073.mp3",
      "https://download.tvquran.com/download/recitations/330/253/073.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/073.mp3",
      "https://server6.mp3quran.net/wdee3/073.mp3",
      "https://server6.mp3quran.net/aloosi/073.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/073.mp3",
      "https://download.tvquran.com/download/recitations/373/287/073.mp3",
      "https://server11.mp3quran.net/a_jbr/073.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/73.mp3",
      "https://server8.mp3quran.net/bna/073.mp3",
      "https://server13.mp3quran.net/husr/073.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/073.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/073.mp3",
      "https://server6.mp3quran.net/balilah/073.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/073.mp3",
      "https://server6.mp3quran.net/kurdi/073.mp3",
      "https://server11.mp3quran.net/yasser/073.mp3",
      "https://server6.mp3quran.net/qtm/073.mp3",
      "https://server11.mp3quran.net/hatem/073.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/073.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/576"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المدثر",
    "ar": "سورة المدثر",
    "en": "Surah Al-Muddaththir",
    "urls": [
      "https://download.tvquran.com/download/recitations/330/253/074.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/074.mp3",
      "https://server11.mp3quran.net/yasser/074.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/074.mp3",
      "https://server6.mp3quran.net/aloosi/074.mp3",
      "https://server6.mp3quran.net/wdee3/074.mp3",
      "https://server10.mp3quran.net/a_majed/074.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/074.mp3",
      "https://server11.mp3quran.net/hatem/074.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/074.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/074.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/74.mp3",
      "https://server6.mp3quran.net/qtm/074.mp3",
      "https://server6.mp3quran.net/kurdi/074.mp3",
      "https://server6.mp3quran.net/balilah/074.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/074.mp3",
      "https://server13.mp3quran.net/husr/074.mp3",
      "https://server8.mp3quran.net/bna/074.mp3",
      "https://server11.mp3quran.net/a_jbr/074.mp3",
      "https://download.tvquran.com/download/recitations/373/287/074.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/577"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القيامة",
    "ar": "سورة القيامة",
    "en": "Surah Al-Qiyamah",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/075.mp3",
      "https://download.tvquran.com/download/recitations/330/253/075.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/075.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/075.mp3",
      "https://server10.mp3quran.net/a_majed/075.mp3",
      "https://server6.mp3quran.net/wdee3/075.mp3",
      "https://server6.mp3quran.net/aloosi/075.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/075.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/075.mp3",
      "https://download.tvquran.com/download/recitations/373/287/075.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/75.mp3",
      "https://server11.mp3quran.net/a_jbr/075.mp3",
      "https://server8.mp3quran.net/bna/075.mp3",
      "https://server13.mp3quran.net/husr/075.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/075.mp3",
      "https://server6.mp3quran.net/balilah/075.mp3",
      "https://server6.mp3quran.net/kurdi/075.mp3",
      "https://server11.mp3quran.net/yasser/075.mp3",
      "https://server6.mp3quran.net/qtm/075.mp3",
      "https://server11.mp3quran.net/hatem/075.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/075.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/579"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الانسان",
    "ar": "سورة الانسان",
    "en": "Surah Al-Insan",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/076.mp3",
      "https://server14.mp3quran.net/refat/076.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/076.mp3",
      "https://server11.mp3quran.net/yasser/076.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/076.mp3",
      "https://server6.mp3quran.net/aloosi/076.mp3",
      "https://server6.mp3quran.net/wdee3/076.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/076.mp3",
      "https://server10.mp3quran.net/a_majed/076.mp3",
      "https://server11.mp3quran.net/hatem/076.mp3",
      "https://server6.mp3quran.net/qtm/076.mp3",
      "https://server6.mp3quran.net/kurdi/076.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/76.mp3",
      "https://server6.mp3quran.net/balilah/076.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/076.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/076.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/076.mp3",
      "https://server13.mp3quran.net/husr/076.mp3",
      "https://server8.mp3quran.net/bna/076.mp3",
      "https://server11.mp3quran.net/a_jbr/076.mp3",
      "https://download.tvquran.com/download/recitations/373/287/076.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/580"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المرسلات",
    "ar": "سورة المرسلات",
    "en": "Surah Al-Mursalat",
    "urls": [
      "https://server6.mp3quran.net/wdee3/077.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/077.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/77.mp3",
      "https://server10.mp3quran.net/a_majed/077.mp3",
      "https://server6.mp3quran.net/aloosi/077.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/077.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/077.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/077.mp3",
      "https://download.tvquran.com/download/recitations/373/287/077.mp3",
      "https://server11.mp3quran.net/a_jbr/077.mp3",
      "https://server8.mp3quran.net/bna/077.mp3",
      "https://server13.mp3quran.net/husr/077.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/077.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/077.mp3",
      "https://server6.mp3quran.net/balilah/077.mp3",
      "https://server6.mp3quran.net/kurdi/077.mp3",
      "https://server11.mp3quran.net/yasser/077.mp3",
      "https://server6.mp3quran.net/qtm/077.mp3",
      "https://server11.mp3quran.net/hatem/077.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/077.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/077.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/582"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النبأ",
    "ar": "سورة النبأ",
    "en": "Surah An-Naba",
    "urls": [
      "https://server13.mp3quran.net/husr/078.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/078.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/078.mp3",
      "https://server10.mp3quran.net/a_majed/078.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/078.mp3",
      "https://server6.mp3quran.net/wdee3/078.mp3",
      "https://server6.mp3quran.net/aloosi/078.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/078.mp3",
      "https://download.tvquran.com/download/recitations/373/287/078.mp3",
      "https://server11.mp3quran.net/a_jbr/078.mp3",
      "https://server8.mp3quran.net/bna/078.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/078.mp3",
      "https://server6.mp3quran.net/balilah/078.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/78.mp3",
      "https://server6.mp3quran.net/kurdi/078.mp3",
      "https://server11.mp3quran.net/yasser/078.mp3",
      "https://server6.mp3quran.net/qtm/078.mp3",
      "https://server11.mp3quran.net/hatem/078.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/078.mp3",
      "https://download.tvquran.com/download/recitations/330/253/078.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/078.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/584"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النازعات",
    "ar": "سورة النازعات",
    "en": "Surah An-Nazi'at",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/079.mp3",
      "https://server10.mp3quran.net/a_majed/079.mp3",
      "https://server6.mp3quran.net/wdee3/079.mp3",
      "https://server6.mp3quran.net/aloosi/079.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/079.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/079.mp3",
      "https://download.tvquran.com/download/recitations/373/287/079.mp3",
      "https://server11.mp3quran.net/a_jbr/079.mp3",
      "https://server8.mp3quran.net/bna/079.mp3",
      "https://server13.mp3quran.net/husr/079.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/079.mp3",
      "https://server6.mp3quran.net/balilah/079.mp3",
      "https://server6.mp3quran.net/kurdi/079.mp3",
      "https://server11.mp3quran.net/yasser/079.mp3",
      "https://server6.mp3quran.net/qtm/079.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/079.mp3",
      "https://server11.mp3quran.net/hatem/079.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/079.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/079.mp3",
      "https://download.tvquran.com/download/recitations/330/253/079.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/079.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/585"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة عبس",
    "ar": "سورة عبس",
    "en": "Surah Abasa",
    "urls": [
      "https://server6.mp3quran.net/aloosi/080.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/080.mp3",
      "https://server10.mp3quran.net/a_majed/080.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/080.mp3",
      "https://server6.mp3quran.net/wdee3/080.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/080.mp3",
      "https://download.tvquran.com/download/recitations/373/287/080.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/80.mp3",
      "https://server11.mp3quran.net/a_jbr/080.mp3",
      "https://server8.mp3quran.net/bna/080.mp3",
      "https://server13.mp3quran.net/husr/080.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/080.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/080.mp3",
      "https://server6.mp3quran.net/balilah/080.mp3",
      "https://server6.mp3quran.net/kurdi/080.mp3",
      "https://server11.mp3quran.net/yasser/080.mp3",
      "https://server6.mp3quran.net/qtm/080.mp3",
      "https://server11.mp3quran.net/hatem/080.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/080.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/080.mp3",
      "https://download.tvquran.com/download/recitations/330/253/080.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/587"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التكوير",
    "ar": "سورة التكوير",
    "en": "Surah At-Takwir",
    "urls": [
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/81.mp3",
      "https://server8.mp3quran.net/bna/081.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/081.mp3",
      "https://server10.mp3quran.net/a_majed/081.mp3",
      "https://server6.mp3quran.net/wdee3/081.mp3",
      "https://server6.mp3quran.net/aloosi/081.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/081.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/081.mp3",
      "https://download.tvquran.com/download/recitations/373/287/081.mp3",
      "https://server11.mp3quran.net/a_jbr/081.mp3",
      "https://server13.mp3quran.net/husr/081.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/081.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/081.mp3",
      "https://server6.mp3quran.net/balilah/081.mp3",
      "https://server6.mp3quran.net/kurdi/081.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/081.mp3",
      "https://server11.mp3quran.net/yasser/081.mp3",
      "https://server6.mp3quran.net/qtm/081.mp3",
      "https://server11.mp3quran.net/hatem/081.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/081.mp3",
      "https://download.tvquran.com/download/recitations/330/253/081.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/588"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الانفطار",
    "ar": "سورة الانفطار",
    "en": "Surah Al-Infitar",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/082.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/082.mp3",
      "https://download.tvquran.com/download/recitations/330/253/082.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/082.mp3",
      "https://server10.mp3quran.net/a_majed/082.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/082.mp3",
      "https://server6.mp3quran.net/wdee3/082.mp3",
      "https://server6.mp3quran.net/aloosi/082.mp3",
      "https://download.tvquran.com/download/recitations/373/287/082.mp3",
      "https://server11.mp3quran.net/a_jbr/082.mp3",
      "https://server8.mp3quran.net/bna/082.mp3",
      "https://server13.mp3quran.net/husr/082.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/082.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/082.mp3",
      "https://server6.mp3quran.net/balilah/082.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/082.mp3",
      "https://server6.mp3quran.net/kurdi/082.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/82.mp3",
      "https://server11.mp3quran.net/yasser/082.mp3",
      "https://server6.mp3quran.net/qtm/082.mp3",
      "https://server11.mp3quran.net/hatem/082.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/589"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المطففين",
    "ar": "سورة المطففين",
    "en": "Surah Al-Mutaffifin",
    "urls": [
      "https://server11.mp3quran.net/a_jbr/083.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/083.mp3",
      "https://download.tvquran.com/download/recitations/330/253/083.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/083.mp3",
      "https://server10.mp3quran.net/a_majed/083.mp3",
      "https://server6.mp3quran.net/wdee3/083.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/083.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/083.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/83.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/083.mp3",
      "https://server6.mp3quran.net/aloosi/083.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/083.mp3",
      "https://download.tvquran.com/download/recitations/373/287/083.mp3",
      "https://server8.mp3quran.net/bna/083.mp3",
      "https://server13.mp3quran.net/husr/083.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/083.mp3",
      "https://server6.mp3quran.net/balilah/083.mp3",
      "https://server6.mp3quran.net/kurdi/083.mp3",
      "https://server11.mp3quran.net/yasser/083.mp3",
      "https://server6.mp3quran.net/qtm/083.mp3",
      "https://server11.mp3quran.net/hatem/083.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/589"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الانشقاق",
    "ar": "سورة الانشقاق",
    "en": "Surah Al-Inshiqaq",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/084.mp3",
      "https://server13.mp3quran.net/husr/084.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/084.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/084.mp3",
      "https://download.tvquran.com/download/recitations/330/253/084.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/084.mp3",
      "https://server10.mp3quran.net/a_majed/084.mp3",
      "https://server6.mp3quran.net/wdee3/084.mp3",
      "https://server6.mp3quran.net/aloosi/084.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/084.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/084.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/084.mp3",
      "https://download.tvquran.com/download/recitations/373/287/084.mp3",
      "https://server11.mp3quran.net/a_jbr/084.mp3",
      "https://server8.mp3quran.net/bna/084.mp3",
      "https://server6.mp3quran.net/balilah/084.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/84.mp3",
      "https://server6.mp3quran.net/kurdi/084.mp3",
      "https://server11.mp3quran.net/yasser/084.mp3",
      "https://server6.mp3quran.net/qtm/084.mp3",
      "https://server11.mp3quran.net/hatem/084.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/591"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البروج",
    "ar": "سورة البروج",
    "en": "Surah Al-Buruj",
    "urls": [
      "https://server13.mp3quran.net/husr/085.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/085.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/085.mp3",
      "https://download.tvquran.com/download/recitations/330/253/085.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/085.mp3",
      "https://server10.mp3quran.net/a_majed/085.mp3",
      "https://server6.mp3quran.net/wdee3/085.mp3",
      "https://server6.mp3quran.net/aloosi/085.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/085.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/085.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/085.mp3",
      "https://download.tvquran.com/download/recitations/373/287/085.mp3",
      "https://server11.mp3quran.net/a_jbr/085.mp3",
      "https://server8.mp3quran.net/bna/085.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/085.mp3",
      "https://server6.mp3quran.net/balilah/085.mp3",
      "https://server6.mp3quran.net/kurdi/085.mp3",
      "https://server11.mp3quran.net/yasser/085.mp3",
      "https://server6.mp3quran.net/qtm/085.mp3",
      "https://server11.mp3quran.net/hatem/085.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/085.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/592"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الطارق",
    "ar": "سورة الطارق",
    "en": "Surah At-Tariq",
    "urls": [
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/086.mp3",
      "https://server6.mp3quran.net/balilah/086.mp3",
      "https://server6.mp3quran.net/kurdi/086.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/086.mp3",
      "https://download.tvquran.com/download/recitations/330/253/086.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/086.mp3",
      "https://server10.mp3quran.net/a_majed/086.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/086.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/86.mp3",
      "https://server6.mp3quran.net/wdee3/086.mp3",
      "https://server6.mp3quran.net/aloosi/086.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/086.mp3",
      "https://download.tvquran.com/download/recitations/373/287/086.mp3",
      "https://server11.mp3quran.net/a_jbr/086.mp3",
      "https://server8.mp3quran.net/bna/086.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/086.mp3",
      "https://server13.mp3quran.net/husr/086.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/086.mp3",
      "https://server11.mp3quran.net/yasser/086.mp3",
      "https://server6.mp3quran.net/qtm/086.mp3",
      "https://server11.mp3quran.net/hatem/086.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/593"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الأعلى",
    "ar": "سورة الأعلى",
    "en": "Surah Al-A'la",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/087.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/087.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/087.mp3",
      "https://server10.mp3quran.net/a_majed/087.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/87.mp3",
      "https://server6.mp3quran.net/wdee3/087.mp3",
      "https://server6.mp3quran.net/aloosi/087.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/087.mp3",
      "https://download.tvquran.com/download/recitations/373/287/087.mp3",
      "https://server11.mp3quran.net/a_jbr/087.mp3",
      "https://server8.mp3quran.net/bna/087.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/087.mp3",
      "https://server13.mp3quran.net/husr/087.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/087.mp3",
      "https://server6.mp3quran.net/balilah/087.mp3",
      "https://server6.mp3quran.net/kurdi/087.mp3",
      "https://server11.mp3quran.net/yasser/087.mp3",
      "https://server6.mp3quran.net/qtm/087.mp3",
      "https://server11.mp3quran.net/hatem/087.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/087.mp3",
      "https://download.tvquran.com/download/recitations/330/253/087.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/593"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الغاشية",
    "ar": "سورة الغاشية",
    "en": "Surah Al-Ghashiyah",
    "urls": [
      "https://server6.mp3quran.net/wdee3/088.mp3",
      "https://server6.mp3quran.net/aloosi/088.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/088.mp3",
      "https://server10.mp3quran.net/a_majed/088.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/088.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/088.mp3",
      "https://download.tvquran.com/download/recitations/373/287/088.mp3",
      "https://server11.mp3quran.net/a_jbr/088.mp3",
      "https://server8.mp3quran.net/bna/088.mp3",
      "https://server13.mp3quran.net/husr/088.mp3",
      "https://cdn.mp3quran.net/audio/islam-sobhi/r1/088.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/088.mp3",
      "https://server6.mp3quran.net/balilah/088.mp3",
      "https://server6.mp3quran.net/kurdi/088.mp3",
      "https://server11.mp3quran.net/yasser/088.mp3",
      "https://server6.mp3quran.net/qtm/088.mp3",
      "https://server11.mp3quran.net/hatem/088.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/088.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/088.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/088.mp3",
      "https://download.tvquran.com/download/recitations/330/253/088.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/594"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفجر",
    "ar": "سورة الفجر",
    "en": "Surah Al-Fajr",
    "urls": [
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/089.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/089.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/089.mp3",
      "https://server10.mp3quran.net/a_majed/089.mp3",
      "https://server6.mp3quran.net/wdee3/089.mp3",
      "https://server6.mp3quran.net/aloosi/089.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/089.mp3",
      "https://download.tvquran.com/download/recitations/373/287/089.mp3",
      "https://server11.mp3quran.net/a_jbr/089.mp3",
      "https://server8.mp3quran.net/bna/089.mp3",
      "https://server13.mp3quran.net/husr/089.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/089.mp3",
      "https://server6.mp3quran.net/balilah/089.mp3",
      "https://server6.mp3quran.net/kurdi/089.mp3",
      "https://server11.mp3quran.net/yasser/089.mp3",
      "https://server6.mp3quran.net/qtm/089.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/089.mp3",
      "https://server11.mp3quran.net/hatem/089.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/089.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/89.mp3",
      "https://download.tvquran.com/download/recitations/330/253/089.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/595"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البلد",
    "ar": "سورة البلد",
    "en": "Surah Al-Balad",
    "urls": [
      "https://server10.mp3quran.net/a_majed/090.mp3",
      "https://server6.mp3quran.net/wdee3/090.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/090.mp3",
      "https://server6.mp3quran.net/aloosi/090.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/090.mp3",
      "https://download.tvquran.com/download/recitations/373/287/090.mp3",
      "https://server11.mp3quran.net/a_jbr/090.mp3",
      "https://server8.mp3quran.net/bna/090.mp3",
      "https://server13.mp3quran.net/husr/090.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/090.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/090.mp3",
      "https://server6.mp3quran.net/balilah/090.mp3",
      "https://server6.mp3quran.net/kurdi/090.mp3",
      "https://server11.mp3quran.net/yasser/090.mp3",
      "https://server6.mp3quran.net/qtm/090.mp3",
      "https://server11.mp3quran.net/hatem/090.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/090.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/090.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/090.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/90.mp3",
      "https://download.tvquran.com/download/recitations/330/253/090.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/596"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشمس",
    "ar": "سورة الشمس",
    "en": "Surah Ash-Shams",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/091.mp3",
      "https://server10.mp3quran.net/a_majed/091.mp3",
      "https://server6.mp3quran.net/wdee3/091.mp3",
      "https://server6.mp3quran.net/aloosi/091.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/091.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/091.mp3",
      "https://download.tvquran.com/download/recitations/373/287/091.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/91.mp3",
      "https://server11.mp3quran.net/a_jbr/091.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/091.mp3",
      "https://server8.mp3quran.net/bna/091.mp3",
      "https://server13.mp3quran.net/husr/091.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/091.mp3",
      "https://server6.mp3quran.net/balilah/091.mp3",
      "https://server6.mp3quran.net/kurdi/091.mp3",
      "https://server11.mp3quran.net/yasser/091.mp3",
      "https://server6.mp3quran.net/qtm/091.mp3",
      "https://server11.mp3quran.net/hatem/091.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/091.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/091.mp3",
      "https://download.tvquran.com/download/recitations/330/253/091.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/597"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الليل",
    "ar": "سورة الليل",
    "en": "Surah Al-Lail",
    "urls": [
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/092.mp3",
      "https://download.tvquran.com/download/recitations/373/287/092.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/092.mp3",
      "https://server10.mp3quran.net/a_majed/092.mp3",
      "https://server6.mp3quran.net/wdee3/092.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/092.mp3",
      "https://server6.mp3quran.net/aloosi/092.mp3",
      "https://server11.mp3quran.net/a_jbr/092.mp3",
      "https://server8.mp3quran.net/bna/092.mp3",
      "https://server13.mp3quran.net/husr/092.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/092.mp3",
      "https://server6.mp3quran.net/balilah/092.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/092.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/092.mp3",
      "https://server6.mp3quran.net/kurdi/092.mp3",
      "https://server11.mp3quran.net/yasser/092.mp3",
      "https://server6.mp3quran.net/qtm/092.mp3",
      "https://server11.mp3quran.net/hatem/092.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/092.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/92.mp3",
      "https://download.tvquran.com/download/recitations/330/253/092.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/597"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الضحى",
    "ar": "سورة الضحى",
    "en": "Surah Ad-Dhuha",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/093.mp3",
      "https://server10.mp3quran.net/a_majed/093.mp3",
      "https://server6.mp3quran.net/wdee3/093.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/093.mp3",
      "https://server6.mp3quran.net/aloosi/093.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/093.mp3",
      "https://download.tvquran.com/download/recitations/373/287/093.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/093.mp3",
      "https://server11.mp3quran.net/a_jbr/093.mp3",
      "https://server8.mp3quran.net/bna/093.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/093.mp3",
      "https://server13.mp3quran.net/husr/093.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/093.mp3",
      "https://server6.mp3quran.net/balilah/093.mp3",
      "https://server6.mp3quran.net/kurdi/093.mp3",
      "https://server11.mp3quran.net/yasser/093.mp3",
      "https://server6.mp3quran.net/qtm/093.mp3",
      "https://server11.mp3quran.net/hatem/093.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/093.mp3",
      "https://download.tvquran.com/download/recitations/330/253/093.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/93.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/598"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الشرح",
    "ar": "سورة الشرح",
    "en": "Surah Ash-Sharh",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/094.mp3",
      "https://server6.mp3quran.net/aloosi/094.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/94.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/094.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/094.mp3",
      "https://server10.mp3quran.net/a_majed/094.mp3",
      "https://server6.mp3quran.net/wdee3/094.mp3",
      "https://download.tvquran.com/download/recitations/373/287/094.mp3",
      "https://server11.mp3quran.net/a_jbr/094.mp3",
      "https://server8.mp3quran.net/bna/094.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/094.mp3",
      "https://server13.mp3quran.net/husr/094.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/094.mp3",
      "https://server6.mp3quran.net/balilah/094.mp3",
      "https://server6.mp3quran.net/kurdi/094.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/094.mp3",
      "https://server11.mp3quran.net/yasser/094.mp3",
      "https://server6.mp3quran.net/qtm/094.mp3",
      "https://server11.mp3quran.net/hatem/094.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/094.mp3",
      "https://download.tvquran.com/download/recitations/330/253/094.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/596"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التين",
    "ar": "سورة التين",
    "en": "Surah At-Tin",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/095.mp3",
      "https://server10.mp3quran.net/a_majed/095.mp3",
      "https://server6.mp3quran.net/wdee3/095.mp3",
      "https://server6.mp3quran.net/aloosi/095.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/095.mp3",
      "https://download.tvquran.com/download/recitations/373/287/095.mp3",
      "https://server11.mp3quran.net/a_jbr/095.mp3",
      "https://server8.mp3quran.net/bna/095.mp3",
      "https://server13.mp3quran.net/husr/095.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/95.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/095.mp3",
      "https://server6.mp3quran.net/balilah/095.mp3",
      "https://server6.mp3quran.net/kurdi/095.mp3",
      "https://server11.mp3quran.net/yasser/095.mp3",
      "https://server6.mp3quran.net/qtm/095.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/095.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/095.mp3",
      "https://server11.mp3quran.net/hatem/095.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/095.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/095.mp3",
      "https://download.tvquran.com/download/recitations/330/253/095.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/599"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العلق",
    "ar": "سورة العلق",
    "en": "Surah Al-Alaq",
    "urls": [
      "https://server13.mp3quran.net/husr/096.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/096.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/096.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/096.mp3",
      "https://server10.mp3quran.net/a_majed/096.mp3",
      "https://server6.mp3quran.net/wdee3/096.mp3",
      "https://server6.mp3quran.net/aloosi/096.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/096.mp3",
      "https://download.tvquran.com/download/recitations/373/287/096.mp3",
      "https://server11.mp3quran.net/a_jbr/096.mp3",
      "https://server8.mp3quran.net/bna/096.mp3",
      "https://server6.mp3quran.net/balilah/096.mp3",
      "https://server6.mp3quran.net/kurdi/096.mp3",
      "https://server11.mp3quran.net/yasser/096.mp3",
      "https://server6.mp3quran.net/qtm/096.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/096.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/96.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/096.mp3",
      "https://server11.mp3quran.net/hatem/096.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/096.mp3",
      "https://download.tvquran.com/download/recitations/330/253/096.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/597"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القدر",
    "ar": "سورة القدر",
    "en": "Surah Al-Qadr",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/097.mp3",
      "https://server10.mp3quran.net/a_majed/097.mp3",
      "https://server6.mp3quran.net/wdee3/097.mp3",
      "https://server6.mp3quran.net/aloosi/097.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/097.mp3",
      "https://download.tvquran.com/download/recitations/373/287/097.mp3",
      "https://server11.mp3quran.net/a_jbr/097.mp3",
      "https://server8.mp3quran.net/bna/097.mp3",
      "https://server13.mp3quran.net/husr/097.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/097.mp3",
      "https://server6.mp3quran.net/balilah/097.mp3",
      "https://server6.mp3quran.net/kurdi/097.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/97.mp3",
      "https://server11.mp3quran.net/yasser/097.mp3",
      "https://server6.mp3quran.net/qtm/097.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/097.mp3",
      "https://server11.mp3quran.net/hatem/097.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/097.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/097.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/097.mp3",
      "https://download.tvquran.com/download/recitations/330/253/097.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/600"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة البينة",
    "ar": "سورة البينة",
    "en": "Surah Al-Bayyinah",
    "urls": [
      "https://download.tvquran.com/download/recitations/373/287/098.mp3",
      "https://server11.mp3quran.net/a_jbr/098.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/098.mp3",
      "https://server10.mp3quran.net/a_majed/098.mp3",
      "https://server6.mp3quran.net/wdee3/098.mp3",
      "https://server6.mp3quran.net/aloosi/098.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/098.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/098.mp3",
      "https://server8.mp3quran.net/bna/098.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/098.mp3",
      "https://server13.mp3quran.net/husr/098.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/098.mp3",
      "https://server6.mp3quran.net/balilah/098.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/98.mp3",
      "https://server6.mp3quran.net/kurdi/098.mp3",
      "https://server11.mp3quran.net/yasser/098.mp3",
      "https://server6.mp3quran.net/qtm/098.mp3",
      "https://server11.mp3quran.net/hatem/098.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/098.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/098.mp3",
      "https://download.tvquran.com/download/recitations/330/253/098.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/600"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الزلزلة",
    "ar": "سورة الزلزلة",
    "en": "Surah Az-Zalzalah",
    "urls": [
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/099.mp3",
      "https://server10.mp3quran.net/a_majed/099.mp3",
      "https://server6.mp3quran.net/wdee3/099.mp3",
      "https://server6.mp3quran.net/aloosi/099.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/099.mp3",
      "https://download.tvquran.com/download/recitations/373/287/099.mp3",
      "https://server11.mp3quran.net/a_jbr/099.mp3",
      "https://server8.mp3quran.net/bna/099.mp3",
      "https://server13.mp3quran.net/husr/099.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/099.mp3",
      "https://server6.mp3quran.net/balilah/099.mp3",
      "https://server6.mp3quran.net/kurdi/099.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/099.mp3",
      "https://server11.mp3quran.net/yasser/099.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/099.mp3",
      "https://server6.mp3quran.net/qtm/099.mp3",
      "https://server11.mp3quran.net/hatem/099.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/099.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/099.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/99.mp3",
      "https://download.tvquran.com/download/recitations/330/253/099.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/601"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العاديات",
    "ar": "سورة العاديات",
    "en": "Surah Al-'Adiyat",
    "urls": [
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/100.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/100.mp3",
      "https://server6.mp3quran.net/balilah/100.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/100.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/100.mp3",
      "https://server10.mp3quran.net/a_majed/100.mp3",
      "https://server6.mp3quran.net/wdee3/100.mp3",
      "https://server6.mp3quran.net/aloosi/100.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/100.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/100.mp3",
      "https://download.tvquran.com/download/recitations/373/287/100.mp3",
      "https://server11.mp3quran.net/a_jbr/100.mp3",
      "https://server8.mp3quran.net/bna/100.mp3",
      "https://server13.mp3quran.net/husr/100.mp3",
      "https://server6.mp3quran.net/kurdi/100.mp3",
      "https://server11.mp3quran.net/yasser/100.mp3",
      "https://server6.mp3quran.net/qtm/100.mp3",
      "https://server11.mp3quran.net/hatem/100.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/100.mp3",
      "https://download.tvquran.com/download/recitations/330/253/100.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/100.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/599"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة القارعة",
    "ar": "سورة القارعة",
    "en": "Surah Al-Qari'ah",
    "urls": [
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/101.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/101.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/101.mp3",
      "https://server10.mp3quran.net/a_majed/101.mp3",
      "https://server6.mp3quran.net/wdee3/101.mp3",
      "https://server6.mp3quran.net/aloosi/101.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/101.mp3",
      "https://download.tvquran.com/download/recitations/373/287/101.mp3",
      "https://server11.mp3quran.net/a_jbr/101.mp3",
      "https://server8.mp3quran.net/bna/101.mp3",
      "https://server13.mp3quran.net/husr/101.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/101.mp3",
      "https://server6.mp3quran.net/balilah/101.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/101.mp3",
      "https://server6.mp3quran.net/kurdi/101.mp3",
      "https://server11.mp3quran.net/yasser/101.mp3",
      "https://server6.mp3quran.net/qtm/101.mp3",
      "https://server11.mp3quran.net/hatem/101.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/101.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/101.mp3",
      "https://download.tvquran.com/download/recitations/330/253/101.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/602"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة التكاثر",
    "ar": "سورة التكاثر",
    "en": "Surah Al-Takathur",
    "urls": [
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/102.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/102.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/102.mp3",
      "https://download.tvquran.com/download/recitations/330/253/102.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/102.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/102.mp3",
      "https://server10.mp3quran.net/a_majed/102.mp3",
      "https://server6.mp3quran.net/wdee3/102.mp3",
      "https://server6.mp3quran.net/aloosi/102.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/102.mp3",
      "https://download.tvquran.com/download/recitations/373/287/102.mp3",
      "https://server11.mp3quran.net/a_jbr/102.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/102.mp3",
      "https://server8.mp3quran.net/bna/102.mp3",
      "https://server13.mp3quran.net/husr/102.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/102.mp3",
      "https://server6.mp3quran.net/balilah/102.mp3",
      "https://server6.mp3quran.net/kurdi/102.mp3",
      "https://server11.mp3quran.net/yasser/102.mp3",
      "https://server6.mp3quran.net/qtm/102.mp3",
      "https://server11.mp3quran.net/hatem/102.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/600"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة العصر",
    "ar": "سورة العصر",
    "en": "Surah Al-'Asr",
    "urls": [
      "https://download.tvquran.com/download/recitations/330/253/103.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/103.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/103.mp3",
      "https://server10.mp3quran.net/a_majed/103.mp3",
      "https://server6.mp3quran.net/wdee3/103.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/103.mp3",
      "https://server6.mp3quran.net/aloosi/103.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/103.mp3",
      "https://download.tvquran.com/download/recitations/373/287/103.mp3",
      "https://server11.mp3quran.net/a_jbr/103.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/103.mp3",
      "https://server8.mp3quran.net/bna/103.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/103.mp3",
      "https://server13.mp3quran.net/husr/103.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/103.mp3",
      "https://server6.mp3quran.net/balilah/103.mp3",
      "https://server6.mp3quran.net/kurdi/103.mp3",
      "https://server11.mp3quran.net/yasser/103.mp3",
      "https://server6.mp3quran.net/qtm/103.mp3",
      "https://server11.mp3quran.net/hatem/103.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/103.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/603"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الهمزة",
    "ar": "سورة الهمزة",
    "en": "Surah Al-Humzah",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/104.mp3",
      "https://download.tvquran.com/download/recitations/330/253/104.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/104.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/104.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/104.mp3",
      "https://server10.mp3quran.net/a_majed/104.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/104.mp3",
      "https://server6.mp3quran.net/wdee3/104.mp3",
      "https://server6.mp3quran.net/aloosi/104.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/104.mp3",
      "https://download.tvquran.com/download/recitations/373/287/104.mp3",
      "https://server11.mp3quran.net/a_jbr/104.mp3",
      "https://server8.mp3quran.net/bna/104.mp3",
      "https://server13.mp3quran.net/husr/104.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/104.mp3",
      "https://server6.mp3quran.net/balilah/104.mp3",
      "https://server6.mp3quran.net/kurdi/104.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/104.mp3",
      "https://server11.mp3quran.net/yasser/104.mp3",
      "https://server6.mp3quran.net/qtm/104.mp3",
      "https://server11.mp3quran.net/hatem/104.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/601"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفيل",
    "ar": "سورة الفيل",
    "en": "Surah Al-Fil",
    "urls": [
      "https://server13.mp3quran.net/husr/105.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/105.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/105.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/105.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/105.mp3",
      "https://download.tvquran.com/download/recitations/330/253/105.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/105.mp3",
      "https://server10.mp3quran.net/a_majed/105.mp3",
      "https://server6.mp3quran.net/wdee3/105.mp3",
      "https://server6.mp3quran.net/aloosi/105.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/105.mp3",
      "https://download.tvquran.com/download/recitations/373/287/105.mp3",
      "https://server11.mp3quran.net/a_jbr/105.mp3",
      "https://server8.mp3quran.net/bna/105.mp3",
      "https://server6.mp3quran.net/balilah/105.mp3",
      "https://server6.mp3quran.net/kurdi/105.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/105.mp3",
      "https://server11.mp3quran.net/yasser/105.mp3",
      "https://server6.mp3quran.net/qtm/105.mp3",
      "https://server11.mp3quran.net/hatem/105.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/105.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/603"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة قريش",
    "ar": "سورة قريش",
    "en": "Surah Quraish",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/106.mp3",
      "https://download.tvquran.com/download/recitations/330/253/106.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/106.mp3",
      "https://server10.mp3quran.net/a_majed/106.mp3",
      "https://server6.mp3quran.net/wdee3/106.mp3",
      "https://server6.mp3quran.net/aloosi/106.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/106.mp3",
      "https://download.tvquran.com/download/recitations/373/287/106.mp3",
      "https://server11.mp3quran.net/a_jbr/106.mp3",
      "https://server8.mp3quran.net/bna/106.mp3",
      "https://server13.mp3quran.net/husr/106.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/106.mp3",
      "https://server6.mp3quran.net/balilah/106.mp3",
      "https://server6.mp3quran.net/kurdi/106.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/106.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/106.mp3",
      "https://server11.mp3quran.net/yasser/106.mp3",
      "https://server6.mp3quran.net/qtm/106.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/106.mp3",
      "https://server11.mp3quran.net/hatem/106.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/106.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/604"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الماعون",
    "ar": "سورة الماعون",
    "en": "Surah Al-Ma'un",
    "urls": [
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/107.mp3",
      "https://server6.mp3quran.net/kurdi/107.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/107.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/107.mp3",
      "https://download.tvquran.com/download/recitations/330/253/107.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/107.mp3",
      "https://server10.mp3quran.net/a_majed/107.mp3",
      "https://server6.mp3quran.net/wdee3/107.mp3",
      "https://server6.mp3quran.net/aloosi/107.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/107.mp3",
      "https://download.tvquran.com/download/recitations/373/287/107.mp3",
      "https://server11.mp3quran.net/a_jbr/107.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/107.mp3",
      "https://server8.mp3quran.net/bna/107.mp3",
      "https://server13.mp3quran.net/husr/107.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/107.mp3",
      "https://server6.mp3quran.net/balilah/107.mp3",
      "https://server11.mp3quran.net/yasser/107.mp3",
      "https://server6.mp3quran.net/qtm/107.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/107.mp3",
      "https://server11.mp3quran.net/hatem/107.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/604"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الكوثر",
    "ar": "سورة الكوثر",
    "en": "Surah Al-Kawthar",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/108.mp3",
      "https://download.tvquran.com/download/recitations/330/253/108.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/108.mp3",
      "https://server10.mp3quran.net/a_majed/108.mp3",
      "https://server6.mp3quran.net/wdee3/108.mp3",
      "https://server6.mp3quran.net/aloosi/108.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/108.mp3",
      "https://download.tvquran.com/download/recitations/373/287/108.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/108.mp3",
      "https://server11.mp3quran.net/a_jbr/108.mp3",
      "https://server8.mp3quran.net/bna/108.mp3",
      "https://server13.mp3quran.net/husr/108.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/108.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/108.mp3",
      "https://server6.mp3quran.net/balilah/108.mp3",
      "https://server6.mp3quran.net/kurdi/108.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/108.mp3",
      "https://server11.mp3quran.net/yasser/108.mp3",
      "https://server6.mp3quran.net/qtm/108.mp3",
      "https://server11.mp3quran.net/hatem/108.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/108.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/602"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الكافرون",
    "ar": "سورة الكافرون",
    "en": "Surah Al-Kafirun",
    "urls": [
      "https://server10.mp3quran.net/a_majed/109.mp3",
      "https://server6.mp3quran.net/wdee3/109.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/109.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/109.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/109.mp3",
      "https://download.tvquran.com/download/recitations/330/253/109.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/109.mp3",
      "https://server6.mp3quran.net/aloosi/109.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/109.mp3",
      "https://download.tvquran.com/download/recitations/373/287/109.mp3",
      "https://server11.mp3quran.net/a_jbr/109.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/109.mp3",
      "https://server8.mp3quran.net/bna/109.mp3",
      "https://server13.mp3quran.net/husr/109.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/109.mp3",
      "https://server6.mp3quran.net/balilah/109.mp3",
      "https://server6.mp3quran.net/kurdi/109.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/109.mp3",
      "https://server11.mp3quran.net/yasser/109.mp3",
      "https://server6.mp3quran.net/qtm/109.mp3",
      "https://server11.mp3quran.net/hatem/109.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/605"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة النصر",
    "ar": "سورة النصر",
    "en": "Surah An-Nasr",
    "urls": [
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/110.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/110.mp3",
      "https://download.tvquran.com/download/recitations/330/253/110.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/110.mp3",
      "https://server10.mp3quran.net/a_majed/110.mp3",
      "https://server6.mp3quran.net/wdee3/110.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/110.mp3",
      "https://server6.mp3quran.net/aloosi/110.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/110.mp3",
      "https://download.tvquran.com/download/recitations/373/287/110.mp3",
      "https://server11.mp3quran.net/a_jbr/110.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/110.mp3",
      "https://server8.mp3quran.net/bna/110.mp3",
      "https://server13.mp3quran.net/husr/110.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/110.mp3",
      "https://server6.mp3quran.net/balilah/110.mp3",
      "https://server6.mp3quran.net/kurdi/110.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/110.mp3",
      "https://server11.mp3quran.net/yasser/110.mp3",
      "https://server6.mp3quran.net/qtm/110.mp3",
      "https://server11.mp3quran.net/hatem/110.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/605"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة المسد",
    "ar": "سورة المسد",
    "en": "Surah Al-Masad",
    "urls": [
      "https://server8.mp3quran.net/bna/111.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/111.mp3",
      "https://download.tvquran.com/download/recitations/330/253/111.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/111.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/111.mp3",
      "https://server10.mp3quran.net/a_majed/111.mp3",
      "https://server6.mp3quran.net/wdee3/111.mp3",
      "https://server6.mp3quran.net/aloosi/111.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/111.mp3",
      "https://download.tvquran.com/download/recitations/373/287/111.mp3",
      "https://server11.mp3quran.net/a_jbr/111.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/111.mp3",
      "https://server13.mp3quran.net/husr/111.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/111.mp3",
      "https://server6.mp3quran.net/balilah/111.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/111.mp3",
      "https://server6.mp3quran.net/kurdi/111.mp3",
      "https://server11.mp3quran.net/yasser/111.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/111.mp3",
      "https://server6.mp3quran.net/qtm/111.mp3",
      "https://server11.mp3quran.net/hatem/111.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/603"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الإخلاص",
    "ar": "سورة الإخلاص",
    "en": "Surah Al-Ikhlas",
    "urls": [
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/112.mp3",
      "https://download.tvquran.com/download/recitations/330/253/112.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/112.mp3",
      "https://server10.mp3quran.net/a_majed/112.mp3",
      "https://server6.mp3quran.net/wdee3/112.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/112.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/112.mp3",
      "https://server6.mp3quran.net/aloosi/112.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/112.mp3",
      "https://download.tvquran.com/download/recitations/373/287/112.mp3",
      "https://server11.mp3quran.net/a_jbr/112.mp3",
      "https://server8.mp3quran.net/bna/112.mp3",
      "https://server13.mp3quran.net/husr/112.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/112.mp3",
      "https://server6.mp3quran.net/balilah/112.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/112.mp3",
      "https://server6.mp3quran.net/kurdi/112.mp3",
      "https://server11.mp3quran.net/yasser/112.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/112.mp3",
      "https://server6.mp3quran.net/qtm/112.mp3",
      "https://server11.mp3quran.net/hatem/112.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/606"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الفلق",
    "ar": "سورة الفلق",
    "en": "Surah Al-Falaq",
    "urls": [
      "https://server13.mp3quran.net/husr/113.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/113.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/113.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/113.mp3",
      "https://download.tvquran.com/download/recitations/330/253/113.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/113.mp3",
      "https://server10.mp3quran.net/a_majed/113.mp3",
      "https://server6.mp3quran.net/wdee3/113.mp3",
      "https://server6.mp3quran.net/aloosi/113.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/113.mp3",
      "https://download.tvquran.com/download/recitations/373/287/113.mp3",
      "https://server11.mp3quran.net/a_jbr/113.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/113.mp3",
      "https://server8.mp3quran.net/bna/113.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/113.mp3",
      "https://server6.mp3quran.net/balilah/113.mp3",
      "https://server6.mp3quran.net/kurdi/113.mp3",
      "https://server11.mp3quran.net/yasser/113.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/113.mp3",
      "https://server6.mp3quran.net/qtm/113.mp3",
      "https://server11.mp3quran.net/hatem/113.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/604"
  },
  {
    "category": "surah", "hasFlag": false,
    "station": "سورة الناس",
    "ar": "سورة الناس",
    "en": "Surah An-Nas",
    "urls": [
      "https://server11.mp3quran.net/yasser/114.mp3",
      "https://server16.mp3quran.net/kamel/Rewayat-Hafs-A-n-Assem/114.mp3",
      "https://download.tvquran.com/download/recitations/330/253/114.mp3",
      "https://server14.mp3quran.net/islam/Rewayat-Hafs-A-n-Assem/114.mp3",
      "https://server10.mp3quran.net/a_majed/114.mp3",
      "https://archive.org/download/alfirdwsiy1433_gmail_002c019ccccccccccccccccc/114.mp3",
      "https://media.way2quran.com/islam-sobhi/hafs-an-asim/114.mp3",
      "https://server6.mp3quran.net/wdee3/114.mp3",
      "https://server6.mp3quran.net/aloosi/114.mp3",
      "https://server16.mp3quran.net/h_dukhain/Rewayat-Hafs-A-n-Assem/114.mp3",
      "https://media.way2quran.com/muhammad-abadh/hafs-an-asim/114.mp3",
      "https://download.tvquran.com/download/recitations/373/287/114.mp3",
      "https://server11.mp3quran.net/a_jbr/114.mp3",
      "https://server8.mp3quran.net/bna/114.mp3",
      "https://server13.mp3quran.net/husr/114.mp3",
      "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/114.mp3",
      "https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/114.mp3",
      "https://server6.mp3quran.net/balilah/114.mp3",
      "https://server6.mp3quran.net/kurdi/114.mp3",
      "https://server6.mp3quran.net/qtm/114.mp3",
      "https://server11.mp3quran.net/hatem/114.mp3"
    ],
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
    "urls": [
      "https://archive.org/download/1_20250508_20250508_0747/1%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%D8%A9.mp3",
      "https://archive.org/download/1_20250508_20250508_0754/1%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/3"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة البقرة",
    "ar": "ما تيسر من سورة البقرة",
    "en": "Ma Tayassar from Surat Al-Baqara",
    "urls": [
      "https://archive.org/download/20250501_20250501_1034/%E2%9D%A4%20%D8%AA%D9%84%D8%A7%D9%88%D9%87%20%D8%AE%D8%A7%D8%B4%D8%B9%D9%87%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D9%87%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D9%87.mp3",
      "https://archive.org/download/2-2_20250508/2%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9%20%282%29.mp3",
      "https://archive.org/download/2-3_20250508/2%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9%20%283%29.mp3",
      "https://archive.org/download/2_20250508_20250508/2%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9.mp3"
  ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/4"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة آل عمران",
    "ar": "ما تيسر من سورة آل عمران",
    "en": "Ma Tayassar from Surat Aal-Imran",
    "urls": [
      "https://archive.org/download/20250501_20250501_1119/-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A%20%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%B3%D8%AA%D8%B0%D9%87%D8%A8%20%D8%A8%D9%83%20%D9%84%D9%84%D8%B3%D9%85%D8%A7%D8%A1.mp3",
      "https://archive.org/download/3_20250508_202505/3%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86.mp3",
      "https://archive.org/download/3-2_20250508/3%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%282%29.mp3",
      "https://archive.org/download/3-3_20250508/3%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/52"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النساء",
    "ar": "ما تيسر من سورة النساء",
    "en": "Ma Tayassar from Surat An-Nisaa",
    "urls": [
      "https://archive.org/download/4_20250501_202505/4%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1.m4a",
      "https://archive.org/download/4_20250508_20250508/4%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1.mp3",
      "https://archive.org/download/4-2_20250508/4%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/79"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المائدة",
    "ar": "ما تيسر من سورة المائدة",
    "en": "Ma Tayassar from Surat Al-Ma'idah",
    "urls": [
      "https://archive.org/download/5_20250501_202505/5%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9.m4a",
      "https://archive.org/download/5_20250508_20250508_1229/5%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9.mp3",
      "https://archive.org/download/5-2_20250508/5%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9%20%282%29.mp3",
      "https://archive.org/download/5-3_20250508/5%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9%20%283%29.mp3",
      "https://archive.org/download/5-4_20250508/5%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9%20%284%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/108"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأنعام",
    "ar": "ما تيسر من سورة الأنعام",
    "en": "Ma Tayassar from Surat Al-An'am",
    "urls": [
      "https://archive.org/download/6_20250501_202505/6%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%B9%D8%A7%D9%85.m4a",
      "https://archive.org/download/6_20250508_20250508_1532/6%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%A7%D9%86%D8%B9%D8%A7%D9%85.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/130"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأعراف",
    "ar": "ما تيسر من سورة الأعراف",
    "en": "Ma Tayassar from Surat Al-A'raf",
    "urls": [
      "https://archive.org/download/7_20250501/7%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B9%D8%B1%D8%A7%D9%81.m4a",
      "https://archive.org/download/7_20250510_202505/7%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B9%D8%B1%D8%A7%D9%81.mp3",
      "https://archive.org/download/7-2_20250510/7%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B9%D8%B1%D8%A7%D9%81%20%282%29.mp3",
      "https://archive.org/download/7-3_20250510/7%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B9%D8%B1%D8%A7%D9%81%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/153"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأنفال",
    "ar": "ما تيسر من سورة الأنفال",
    "en": "Ma Tayassar from Surat Al-Anfal",
    "urls": [
      "https://archive.org/download/8_20250501_202505/8%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D9%81%D8%A7%D9%84.mp3",
      "https://archive.org/download/8_20250510/8%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D9%81%D8%A7%D9%84.mp3",
      "https://archive.org/download/8-2_20250510/8%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D9%81%D8%A7%D9%84%20%282%29.mp3",
      "https://archive.org/download/8-3_20250510/8%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D9%81%D8%A7%D9%84%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/179"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة التوبة",
    "ar": "ما تيسر من سورة التوبة",
    "en": "Ma Tayassar from Surat At-Tawbah",
    "urls": [
      "https://archive.org/download/9_20250503_202505/9%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9.m4a",
      "https://archive.org/download/9_20250510_202505/9%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9.mp3",
      "https://archive.org/download/9-2_20250510/9%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%282%29.mp3",
      "https://archive.org/download/9-3_20250510/9%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/189"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة يونس",
    "ar": "ما تيسر من سورة يونس",
    "en": "Ma Tayassar from Surat Yunus",
    "urls": [
      "https://archive.org/download/10_20250503_20250503_1331/10%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D9%86%D8%B3.m4a",
      "https://archive.org/download/10_20250510_202505/10%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D9%86%D8%B3.mp3",
      "https://archive.org/download/10-2_20250510/10%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D9%86%D8%B3%20%282%29.mp3",
      "https://archive.org/download/10-3_20250510/10%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D9%86%D8%B3%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/210"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة هود",
    "ar": "ما تيسر من سورة هود",
    "en": "Ma Tayassar from Surat Hud",
    "urls": [
      "https://archive.org/download/11_20250503_202505/11%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%87%D9%88%D8%AF.m4a",
      "https://archive.org/download/11_20250510_202505/11%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%87%D9%88%D8%AF.mp3",
      "https://archive.org/download/11-2_20250510/11%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%87%D9%88%D8%AF%20%282%29.mp3",
      "https://archive.org/download/11-3_20250510/11%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%87%D9%88%D8%AF%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/223"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة يوسف",
    "ar": "ما تيسر من سورة يوسف",
    "en": "Ma Tayassar from Surat Yusuf",
    "urls": [
      "https://archive.org/download/12_20250503_20250503/12%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81.m4a",
      "https://archive.org/download/12_20250510/12%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81.mp3",
      "https://archive.org/download/12-2_20250510/12%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81%20%282%29.mp3",
      "https://archive.org/download/12-4_20250510/12%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81%20%284%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/237"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الرعد",
    "ar": "ما تيسر من سورة الرعد",
    "en": "Ma Tayassar from Surat Ar-Ra'd",
    "urls": [
      "https://archive.org/download/13_20250503_202505/13%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B9%D8%AF.mp3",
      "https://archive.org/download/13_20250510_202505/13%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B9%D8%AF.mp3",
      "https://archive.org/download/13-2_20250510/13%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B9%D8%AF%20%282%29.mp3",
      "https://archive.org/download/13-3_20250510/13%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B9%D8%AF%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/251"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة ابراهيم",
    "ar": "ما تيسر من سورة ابراهيم",
    "en": "Ma Tayassar from Surat Ibrahim",
    "urls": [
      "https://archive.org/download/14_20250503_20250503/14%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85.mp3",
      "https://archive.org/download/14_20250511/14%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85.mp3",
      "https://archive.org/download/14-2_20250511/14%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/257"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحجر",
    "ar": "ما تيسر من سورة الحجر",
    "en": "Ma Tayassar from Surat Al-Hijr",
    "urls": [
      "https://archive.org/download/14_20250503/15%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1.mp3",
      "https://archive.org/download/15_20250511/15%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/264"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النحل",
    "ar": "ما تيسر من سورة النحل",
    "en": "Ma Tayassar from Surat An-Nahl",
    "urls": [
      "https://archive.org/download/16_20250511/16%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AD%D9%84.mp3",
      "https://archive.org/download/16-2_20250511/16%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AD%D9%84%20%282%29.mp3",
      "https://archive.org/download/16-3_20250511/16%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AD%D9%84%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/269"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الإسراء",
    "ar": "ما تيسر من سورة الإسراء",
    "en": "Ma Tayassar from Surat Al-Israa",
    "urls": [
      "https://archive.org/download/17_20250503_202505/17%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%B1%D8%A7%D8%A1.mp3",
      "https://archive.org/download/17_20250511/17%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%B1%D8%A7%D8%A1.mp3",
      "https://archive.org/download/17-2_20250511/17%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%B1%D8%A7%D8%A1%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/284"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الكهف",
    "ar": "ما تيسر من سورة الكهف",
    "en": "Ma Tayassar from Surat Al-Kahf",
    "urls": [
      "https://archive.org/download/18_20250503_20250503/18%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%83%D9%87%D9%81.mp3",
      "https://archive.org/download/18_20250511_20250511/18%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%83%D9%87%D9%81.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/295"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة مريم",
    "ar": "ما تيسر من سورة مريم",
    "en": "Ma Tayassar from Surat Maryam",
    "urls": [
      "https://archive.org/download/19_20250504/19%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%85%D8%B1%D9%8A%D9%85.mp3",
      "https://archive.org/download/19_20250511/19%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%85%D8%B1%D9%8A%D9%85.mp3",
      "https://archive.org/download/19-2_20250511/19%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%85%D8%B1%D9%8A%D9%85%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/307"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة طه",
    "ar": "ما تيسر من سورة طه",
    "en": "Ma Tayassar from Surat Taha",
    "urls": [
      "https://archive.org/download/20_20250504/20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B7%D9%87.mp3",
      "https://archive.org/download/20-2_20250511/20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B7%D9%87%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/314"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأنبياء",
    "ar": "ما تيسر من سورة الأنبياء",
    "en": "Ma Tayassar from Surat Al-Anbiya",
    "urls": [
      "https://archive.org/download/21_20250504_202505/21%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1.mp3",
      "https://archive.org/download/21_20250511/21%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1.mp3",
      "https://archive.org/download/21-2_20250511/21%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1%20%282%29.mp3",
      "https://archive.org/download/21-3_20250511/21%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/324"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحج",
    "ar": "ما تيسر من سورة الحج",
    "en": "Ma Tayassar from Surat Al-Hajj",
    "urls": [
      "https://archive.org/download/22_20250504/22%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC.mp3",
      "https://archive.org/download/22_20250511_202505/22%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC.mp3",
      "https://archive.org/download/22-2_20250512/22%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%20%282%29.mp3",
      "https://archive.org/download/22-3_20250512/22%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/334"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المؤمنون",
    "ar": "ما تيسر من سورة المؤمنون",
    "en": "Ma Tayassar from Surat Al-Mu’minoon",
    "urls": [
      "https://archive.org/download/23_20250504/23%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86.mp3",
      "https://archive.org/download/23_20250512/23%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86.mp3",
      "https://archive.org/download/23-2_20250512/23%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86%20%282%29.mp3",
      "https://archive.org/download/23-3_20250512/23%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/344"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النور",
    "ar": "ما تيسر من سورة النور",
    "en": "Ma Tayassar from Surat An-Nur",
    "urls": [
      "https://archive.org/download/24_20250504_202505/24%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%88%D8%B1.mp3",
      "https://archive.org/download/24_20250512/24%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%88%D8%B1.mp3",
      "https://archive.org/download/24-2_20250512/24%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%88%D8%B1%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/352"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الفرقان",
    "ar": "ما تيسر من سورة الفرقان",
    "en": "Ma Tayassar from Surat Al-Furqan",
    "urls": [
      "https://archive.org/download/25_20250504/25%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%B1%D9%82%D8%A7%D9%86.mp3",
      "https://archive.org/download/25_20250512/25%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%B1%D9%82%D8%A7%D9%86.mp3",
      "https://archive.org/download/25-2_20250512/25%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%B1%D9%82%D8%A7%D9%86%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/361"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الشعراء",
    "ar": "ما تيسر من سورة الشعراء",
    "en": "Ma Tayassar from Surat Ash-Shu'ara",
    "urls": [
      "https://archive.org/download/26_20250504/26%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1.mp3",
      "https://archive.org/download/26_20250512/26%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1.mp3",
      "https://archive.org/download/26-2_20250512/26%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%282%29.mp3",
      "https://archive.org/download/26-3_20250512/26%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/369"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النمل",
    "ar": "ما تيسر من سورة النمل",
    "en": "Ma Tayassar from Surat An-Naml",
    "urls": [
      "https://archive.org/download/27_20250504/27%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%85%D9%84.mp3",
      "https://archive.org/download/27_20250512/27%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%85%D9%84.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/379"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القصص",
    "ar": "ما تيسر من سورة القصص",
    "en": "Ma Tayassar from Surat Al-Qasas",
    "urls": [
      "https://archive.org/download/28_20250504_202505/28%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D8%B5%D8%B5.mp3",
      "https://archive.org/download/28_20250512_20250512/28%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D8%B5%D8%B5.mp3",
      "https://archive.org/download/28-2_20250512/28%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D8%B5%D8%B5%20%282%29.mp3",
      "https://archive.org/download/28-3_20250512/28%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D8%B5%D8%B5%20%283%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/387"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة العنكبوت",
    "ar": "ما تيسر من سورة العنكبوت",
    "en": "Ma Tayassar from Surat Al-Ankaboot",
    "urls": [
      "https://archive.org/download/29_20250504/29%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D9%86%D9%83%D8%A8%D9%88%D8%AA.mp3",
      "https://archive.org/download/29_20250512/29%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D9%86%D9%83%D8%A8%D9%88%D8%AA.mp3",
      "https://archive.org/download/29-2_20250512/29%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D9%86%D9%83%D8%A8%D9%88%D8%AA%20%282%29.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/398"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الروم",
    "ar": "ما تيسر من سورة الروم",
    "en": "Ma Tayassar from Surat Ar-Rum",
    "urls": [
      "https://archive.org/download/30_20250504/30%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D9%88%D9%85.mp3",
      "https://archive.org/download/30_20250512/30%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D9%88%D9%85.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/406"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة لقمان",
    "ar": "ما تيسر من سورة لقمان",
    "en": "Ma Tayassar from Surah Luqman",
    "urls": [
      "https://archive.org/download/31_20250504/31%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%84%D9%82%D9%85%D8%A7%D9%86.mp3",
      "https://archive.org/download/31_20250504_202505/31%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D9%84%D9%82%D9%85%D8%A7%D9%86.mp3",
      "https://archive.org/download/31_20250504_20250504/31%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%84%D9%82%D9%85%D8%A7%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/413"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة السجدة",
    "ar": "ما تيسر من سورة السجدة",
    "en": "Ma Tayassar from Surah As-Sajdah",
    "urls": [
      "https://archive.org/download/32_20250505/32%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%B3%D8%AC%D8%AF%D8%A9.mp3",
      "https://archive.org/download/32_20250505_202505/32%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B3%D8%AC%D8%AF%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/417"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأحزاب",
    "ar": "ما تيسر من سورة الأحزاب",
    "en": "Ma Tayassar from Surah Al-Ahzab",
    "urls": [
      "https://archive.org/download/33_20250505/33%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%AD%D8%B2%D8%A7%D8%A8.mp3",
      "https://archive.org/download/20250821_20250821_0731/%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20%D8%AA%D8%B1%D8%AA%D9%8A%D9%84%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A%20%D9%85%D9%86%20%D9%82.mp3",
      "https://archive.org/download/20250821_20250821_0735/%D8%B1%D8%A7%D8%A6%D8%B9%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D9%89%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88.mp3",
      "https://archive.org/download/20250821_20250821_0740/%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20%D9%85%D9%86%20%D9%85%D8%B3%D9%82%D8%B7%20%D8%B1%D8%A3%D8%B3%D9%87%20%D8%A8%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%B3%D9%88%D9%87%D8%A7%D8%AC%20%D8%A8%D8%B5%D8%B9%D9%8A%D8%AF%20%D9%85%D8%B5%D8%B1%20%D8%AD%D9%81%D9%84%D8%A9%20%D9%8A.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/420"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة سبأ",
    "ar": "ما تيسر من سورة سبأ",
    "en": "Ma Tayassar from Surah Saba",
    "urls": [
      "https://archive.org/download/34_20250505/34%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%B3%D8%A8%D8%A3.mp3",
      "https://archive.org/download/34_20250505_202505/34%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%B3%D8%A8%D8%A3.mp3",
      "https://archive.org/download/34_20250505_20250505/34%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B3%D8%A8%D8%A3.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/430"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة فاطر",
    "ar": "ما تيسر من سورة فاطر",
    "en": "Ma Tayassar from Surah Fatir",
    "urls": [
      "https://archive.org/download/35_20250505/35%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%81%D8%A7%D8%B7%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/436"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة يس",
    "ar": "ما تيسر من سورة يس",
    "en": "Ma Tayassar from Surah Ya-Sin",
    "urls": [
      "https://archive.org/download/36_20250505/36%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D8%B3.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/442"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الصافات",
    "ar": "ما تيسر من سورة الصافات",
    "en": "Ma Tayassar from Surah As-Saffat",
    "urls": [
      "https://archive.org/download/37_20250505/37%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B5%D8%A7%D9%81%D8%A7%D8%AA.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/448"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة ص",
    "ar": "ما تيسر من سورة ص",
    "en": "Ma Tayassar from Surah Sad",
    "urls": [
      "https://archive.org/download/38_20250505/38%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B5.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/455"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الزمر",
    "ar": "ما تيسر من سورة الزمر",
    "en": "Ma Tayassar from Surah Az-Zumar",
    "urls": [
      "https://archive.org/download/39_20250505/39%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B2%D9%85%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/460"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة غافر",
    "ar": "ما تيسر من سورة غافر",
    "en": "Ma Tayassar from Surah Ghafir",
    "urls": [
      "https://archive.org/download/40_20250505/40%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%BA%D8%A7%D9%81%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/469"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة فصلت",
    "ar": "ما تيسر من سورة فصلت",
    "en": "Ma Tayassar from Surah Fussilat",
    "urls": [
      "https://archive.org/download/41_20250505/41%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%81%D8%B5%D9%84%D8%AA.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/479"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الشورى",
    "ar": "ما تيسر من سورة الشورى",
    "en": "Ma Tayassar from Surah Ash-Shura",
    "urls": [
      "https://archive.org/download/42_20250505/42%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D9%89.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/485"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الزخرف",
    "ar": "ما تيسر من سورة الزخرف",
    "en": "Ma Tayassar from Surah Az-Zukhruf",
    "urls": [
      "https://archive.org/download/43_20250505/43%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%B2%D8%AE%D8%B1%D9%81.mp3",
      "https://archive.org/download/43_20250505_202505/43%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B2%D8%AE%D8%B1%D9%81.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/491"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الدخان",
    "ar": "ما تيسر من سورة الدخان",
    "en": "Ma Tayassar from Surah Ad-Dukhan",
    "urls": [
      "https://archive.org/download/44_20250505/44%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AF%D8%AE%D8%A7%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Tajweed?ar#/reader/chapter/496"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الجاثية",
    "ar": "ما تيسر من سورة الجاثية",
    "en": "Ma Tayassar from Surah Al-Jathiya",
    "urls": [
      "https://archive.org/download/45_20250505/45%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AC%D8%A7%D8%AB%D9%8A%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/501"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الأحقاف",
    "ar": "ما تيسر من سورة الأحقاف",
    "en": "Ma Tayassar from Surah Al-Ahqaf",
    "urls": [
      "https://archive.org/download/46_20250505/46%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%AD%D9%82%D8%A7%D9%81.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/504"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة محمد",
    "ar": "ما تيسر من سورة محمد",
    "en": "Ma Tayassar from Surah Muhammad",
    "urls": [
      "https://archive.org/download/47_20250505_202505/47%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/509"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الفتح",
    "ar": "ما تيسر من سورة الفتح",
    "en": "Ma Tayassar from Surah Al-Fath",
    "urls": [
      "https://archive.org/download/48_20250505/48%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%AA%D8%AD.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/513"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحجرات",
    "ar": "ما تيسر من سورة الحجرات",
    "en": "Ma Tayassar from Surah Al-Hujurat",
    "urls": [
      "https://archive.org/download/49_20250505/49%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1%D8%A7%D8%AA.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/517"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة ق",
    "ar": "ما تيسر من سورة ق",
    "en": "Ma Tayassar from Surah Qaf",
    "urls": [
      "https://archive.org/download/50_20250505/50%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%82.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/520"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الذاريات",
    "ar": "ما تيسر من سورة الذاريات",
    "en": "Ma Tayassar from Surah Adh-Dhariyat",
    "urls": [
      "https://archive.org/download/51_20250505/51%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/522"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الطور",
    "ar": "ما تيسر من سورة الطور",
    "en": "Ma Tayassar from Surah At-Tur",
    "urls": [
      "https://archive.org/download/52_20250505/52%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B7%D9%88%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/525"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة النجم",
    "ar": "ما تيسر من سورة النجم",
    "en": "Ma Tayassar from Surah An-Najm",
    "urls": [
      "https://archive.org/download/53_20250505/53%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AC%D9%85.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/528"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القمر",
    "ar": "ما تيسر من سورة القمر",
    "en": "Ma Tayassar from Surah Al-Qamar",
    "urls": [
      "https://archive.org/download/54_20250505/54%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D9%85%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/530"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الرحمن",
    "ar": "ما تيسر من سورة الرحمن",
    "en": "Ma Tayassar from Surah Ar-Rahman",
    "urls": [
      "https://archive.org/download/55_20250505_202505/55%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/533"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الواقعة",
    "ar": "ما تيسر من سورة الواقعة",
    "en": "Ma Tayassar from Surah Al-Waqi'ah",
    "urls": [
      "https://archive.org/download/56_20250505/56%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%88%D8%A7%D9%82%D8%B9%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/536"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحديد",
    "ar": "ما تيسر من سورة الحديد",
    "en": "Ma Tayassar from Surah Al-Hadid",
    "urls": [
      "https://archive.org/download/57_20250505/57%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AF.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/539"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المجادلة",
    "ar": "ما تيسر من سورة المجادلة",
    "en": "Ma Tayassar from Surah Al-Mujadila",
    "urls": [
      "https://archive.org/download/58_20250505/58%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%AC%D8%A7%D8%AF%D9%84%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/544"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحشر",
    "ar": "ما تيسر من سورة الحشر",
    "en": "Ma Tayassar from Surah Al-Hashr",
    "urls": [
      "https://archive.org/download/59_20250505/59%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B4%D8%B1.mp3",
      "https://archive.org/download/59_20250505_202505/59%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B4%D8%B1.mp3",
      "https://archive.org/download/59_20250505_20250505/59%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AD%D8%B4%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/547"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الممتحنة",
    "ar": "ما تيسر من سورة الممتحنة",
    "en": "Ma Tayassar from Surah Al-Mumtahina",
    "urls": [
      "https://archive.org/download/60_20250506/60%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D9%85%D8%AA%D8%AD%D9%86%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/551"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الصف",
    "ar": "ما تيسر من سورة الصف",
    "en": "Ma Tayassar from Surah As-Saff",
    "urls": [
      "https://archive.org/download/61_20250506/61%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%B5%D9%81.mp3",
      "https://archive.org/download/61_20250507/61%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%B5%D9%81.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/553"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الجمعة",
    "ar": "ما تيسر من سورة الجمعة",
    "en": "Ma Tayassar from Surah Al-Jumu'ah",
    "urls": [
      "https://archive.org/download/62_20250507_202505/62%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/555"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المنافقون",
    "ar": "ما تيسر من سورة المنافقون",
    "en": "Ma Tayassar from Surah Al-Munafiqun",
    "urls": [
      "https://archive.org/download/63_20250507_202505/63%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D9%86%D8%A7%D9%81%D9%82%D9%88%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/556"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة التغابن",
    "ar": "ما تيسر من سورة التغابن",
    "en": "Ma Tayassar from Surah At-Taghabun",
    "urls": [
      "https://archive.org/download/64_20250507_202505/64%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AA%D8%BA%D8%A7%D8%A8%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/558"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الطلاق",
    "ar": "ما تيسر من سورة الطلاق",
    "en": "Ma Tayassar from Surah At-Talaq",
    "urls": [
      "https://archive.org/download/65_20250507_202505/65%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%B7%D9%84%D8%A7%D9%82.mp3",
      "https://archive.org/download/65_20250507_20250507/65%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%B7%D9%84%D8%A7%D9%82.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina1?ar#/reader/chapter/560"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة التحريم",
    "ar": "ما تيسر من سورة التحريم",
    "en": "Ma Tayassar from Surah At-Tahreem",
    "urls": [
      "https://archive.org/download/66_20250507_202505/66%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AA%D8%AD%D8%B1%D9%8A%D9%85.mp3",
      "https://archive.org/download/66_20250507_20250507/66%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AA%D8%AD%D8%B1%D9%8A%D9%85.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/562"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الملك",
    "ar": "ما تيسر من سورة الملك",
    "en": "Ma Tayassar from Surah Al-Mulk",
    "urls": [
      "https://archive.org/download/67_20250507_202505/67%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D9%84%D9%83.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/564"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القلم",
    "ar": "ما تيسر من سورة القلم",
    "en": "Ma Tayassar from Surah Al-Qalam",
    "urls": [
      "https://archive.org/download/68_20250507_202505/68%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%82%D9%84%D9%85.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/566"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الحاقة",
    "ar": "ما تيسر من سورة الحاقة",
    "en": "Ma Tayassar from Surah Al-Haqqah",
    "urls": [
      "https://archive.org/download/69_20250507_202505/69%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AD%D8%A7%D9%82%D8%A9.mp3",
      "https://archive.org/download/69_20250507_20250507/69%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AD%D8%A7%D9%82%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/568"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المعارج",
    "ar": "ما تيسر من سورة المعارج",
    "en": "Ma Tayassar from Surah Al-Ma'arij",
    "urls": [
      "https://archive.org/download/70_20250507_202505/70%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D8%AC.mp3",
      "https://archive.org/download/70_20250507_20250507/70%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D8%AC.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/570"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة نوح",
    "ar": "ما تيسر من سورة نوح",
    "en": "Ma Tayassar from Surah Nuh",
    "urls": [
      "https://archive.org/download/71_20250507_202505/71%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D9%86%D9%88%D8%AD.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/572"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الجن",
    "ar": "ما تيسر من سورة الجن",
    "en": "Ma Tayassar from Surah Al-Jinn",
    "urls": [
      "https://archive.org/download/72_20250507_202505/72%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AC%D9%86.mp3",
      "https://archive.org/download/72_20250507_20250507/72%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%AC%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/574"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المزمل",
    "ar": "ما تيسر من سورة المزمل",
    "en": "Ma Tayassar from Surah Al-Muzzammil",
    "urls": [
      "https://archive.org/download/73_20250507_202505/73%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%B2%D9%85%D9%84.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/576"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المدثر",
    "ar": "ما تيسر من سورة المدثر",
    "en": "Ma Tayassar from Surah Al-Muddathir",
    "urls": [
      "https://archive.org/download/74_20250507/74%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%AF%D8%AB%D8%B1.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/577"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة القيامة",
    "ar": "ما تيسر من سورة القيامة",
    "en": "Ma Tayassar from Surah Al-Qiyamah",
    "urls": [
      "https://archive.org/download/75_20250507/75%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%D8%A9.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/579"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة الإنسان",
    "ar": "ما تيسر من سورة الإنسان",
    "en": "Ma Tayassar from Surah Al-Insan",
    "urls": [
      "https://archive.org/download/76_20250507/76%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%A7%D9%86%D8%B3%D8%A7%D9%86.mp3",
      "https://archive.org/download/76_20250507_202505/76%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D8%A7%D9%86%D8%B3%D8%A7%D9%86.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/580"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من سورة المرسلات",
    "ar": "ما تيسر من سورة المرسلات",
    "en": "Ma Tayassar from Surah Al-Mursalat",
    "urls": [
      "https://archive.org/download/77_20250507_202505/77%20%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%B1%D8%B3%D9%84%D8%A7%D8%AA.mp3",
      "https://archive.org/download/77_20250507_20250507/77%20%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D8%B1%D8%B3%D9%84%D8%A7%D8%AA.mp3"
    ],
    "multiIcon": true,
    "quranflashUrl": "https://app.quranflash.com/book/Medina3?ar#/reader/chapter/582"
  },
  {
    "category": "Monshawiiyat", "hasFlag": false,
    "station": "ما تيسر من جزء عمّ وقصار السور",
    "ar": "ما تيسر من جزء عمّ وقصار السور",
    "en": "Ma Tayassar from Juz Amma and Short Surahs",
    "urls": [
      "https://archive.org/download/2_20250507_20250507_1517/%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%AC%D8%B2%D8%A1%20%D8%B9%D9%85%202.mp3",
      "https://archive.org/download/20250507_20250507_1548/%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%AC%D8%B2%D8%A1%20%D8%B9%D9%85.mp3",
      "https://archive.org/download/20250507_20250507_1617/%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D9%82%D8%B5%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B3%D9%88%D8%B1.mp3",
      "https://archive.org/download/2_20250507_20250507_1635/%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D9%82%D8%B5%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B3%D9%88%D8%B12.mp3"
    ],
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
  "urls": [
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/01.%20%D9%86%D8%B3%D8%A8%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/02.%20%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84%20%D9%8A%D8%AD%D9%83%D9%85%20%D9%85%D9%83%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/03.%20%20%D8%B9%D9%8E%D9%88%D9%92%D8%AF%D9%8E%D8%A9%D9%8F%20%D9%82%D9%8F%D8%B5%D9%8E%D9%8A%D9%91%D9%90%20%D8%A8%D9%92%D9%86%D9%90%20%D9%83%D9%90%D9%84%D9%8E%D8%A7%D8%A8%D9%8D.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/04.%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8%20%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A5%D9%84%D9%89%20%D9%85%D9%83%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/05.%20%D8%B2%D9%85%D8%B2%D9%85%20%D9%85%D9%86%20%D8%AC%D8%AF%D9%8A%D8%AF.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/06.%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8%20%D9%8A%D8%B0%D8%A8%D8%AD%20%D9%88%D9%84%D8%AF%D9%87.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/07.%20%D9%81%D8%A7%D8%B1%D8%B3%20%D9%88%D8%A7%D9%84%D8%B1%D9%88%D9%85%20%D9%88%20%D8%A7%D9%84%D8%AC%D8%B2%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/08.%20%D8%A3%D8%A8%D8%B1%D9%87%D8%A9%20%D9%8A%D8%BA%D8%B2%D9%88%20%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/09.%20%D9%85%D9%8A%D9%84%D8%A7%D8%AF%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/10.%20%D9%85%D9%88%D9%84%D8%AF%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%AF%D9%88%D8%A7%D9%81%D8%B9%20%D8%AE%D9%81%D9%8A%D8%A9%20%D9%88%D8%B4%D8%A8%D9%87%D8%A7%D8%AA%20%D9%88%D8%A7%D9%87%D9%8A%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/11.%20%D8%A7%D9%84%D9%86%D9%91%D9%8E%D8%A8%D9%90%D9%8A%D9%91%D9%8F%D8%8C%20%D9%85%D9%90%D9%86%D9%8E%20%D8%A7%D9%84%D8%AD%D9%8E%D8%B6%D9%8E%D8%B1%D9%90%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%A8%D9%8E%D8%A7%D8%AF%D9%90%D9%8A%D9%8E%D8%A9%D9%90.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/12.%20%D8%B4%D9%82%20%D8%B5%D8%AF%D8%B1%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%D8%8C%20%D8%AD%D9%82%D9%8A%D9%82%D8%A9%20%D9%84%D8%A7%20%D8%AE%D9%8A%D8%A7%D9%84.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/13.%20%D9%85%D8%B5%D9%8A%D8%B1%D9%8F%20%D8%A3%D8%A8%D9%88%D9%8A%D9%87%D8%8C%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/14.%20%D8%A5%D9%84%D9%89%20%D8%B9%D9%85%D9%87%20%D8%A7%D9%84%D8%B4%D9%81%D9%8A%D9%82.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/15.%20%D8%AD%D9%90%D9%84%D9%81%D9%8F%20%D8%A7%D9%84%D9%85%D9%8F%D8%B7%D9%8E%D9%8A%D9%8E%D9%91%D8%A8%D9%8A%D9%86%D9%8E%D8%8C%20%D9%88%D8%A3%D8%AB%D8%B1%D9%87%20%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D8%AC%D8%AA%D9%85%D8%B9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/16.%20%D8%AE%D8%AF%D9%8A%D8%AC%D8%A9%D8%8C%20%D9%88%D9%85%D8%A7%20%D8%A3%D8%AF%D8%B1%D8%A7%D9%83%20%D9%85%D9%86%20%D8%AE%D8%AF%D9%8A%D8%AC%D8%A9%21%D8%9F.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/17.%20%D8%B9%D8%AF%D8%AF%20%D9%85%D8%B1%D8%A7%D8%AA%20%D8%A8%D9%86%D8%A7%D8%A1%20%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D8%A9%20%D8%AE%D9%84%D8%A7%D9%84%20%D8%A7%D9%84%D8%AF%D9%87%D8%B1.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/18.%20%D8%A3%D9%88%D9%84%20%D9%85%D8%A7%20%D8%A8%D9%8F%D8%AF%D9%90%D8%A6%D9%8E%20%D8%A8%D9%87%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%D8%8C%20%D9%85%D9%86%20%D8%A7%D9%84%D9%88%D8%AD%D9%8A.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/19.%20%D9%85%D8%A7%D8%B0%D8%A7%20%D8%AD%D8%AF%D8%AB%20%D9%81%D9%8A%20%D8%BA%D8%A7%D8%B1%20%D8%AD%D8%B1%D8%A7%D8%A1%D8%9F.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/20.%20%D9%84%D9%85%D8%A7%D8%B0%D8%A7%20%D9%81%D9%8E%D8%AA%D9%8E%D8%B1%D9%8E%20%D8%A7%D9%84%D9%88%D8%AD%D9%8A%D9%8F%D8%9F.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/21.%20%D8%B5%D9%88%D8%B1%20%D8%A7%D9%84%D9%88%D8%AD%D9%8A%D8%8C%20%D9%88%D9%85%D9%82%D8%A7%D9%85%D8%A7%D8%AA%D9%87.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/22.%20%D8%A7%D9%84%D8%B3%D8%A7%D8%A8%D9%82%D9%88%D9%86%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%88%D9%86%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/23.%20%D9%85%D8%B1%D8%AD%D9%84%D8%A9%20%D8%A7%D9%84%D8%AF%D8%B9%D9%88%D8%A9%20%D8%A7%D9%84%D8%B3%D8%B1%D9%8A%D8%A9%D8%8C%20%D9%84%D9%85%D8%A7%D8%B0%D8%A7%D8%9F%D8%9F%D8%9F.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/24.%20%D8%A7%D9%84%D8%AC%D9%87%D8%B1%20%D8%A8%D8%A7%D9%84%D8%AF%D8%B9%D9%88%D8%A9-.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/25.%20%D8%A7%D9%84%D8%AA%D8%B4%D9%88%D9%8A%D8%B4%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%AF%D8%B9%D9%88%D8%A9-.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/26.%20%D9%82%D8%B1%D9%8A%D8%B4%20%D8%AA%D8%AF%D8%A7%D9%87%D9%86-.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/27.%20%D8%A7%D9%84%D8%A7%D8%B6%D8%B7%D9%87%D8%A7%D8%AF%D8%8C%20%D9%88%D8%A7%D9%84%D8%A7%D8%A8%D8%AA%D9%84%D8%A7%D8%A1-.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/28.%20%D8%A7%D9%84%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%AD%D8%A8%D8%B4%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/29.%20%D8%B3%D8%AC%D9%88%D8%AF%20%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%83%D9%8A%D9%86%D8%8C%20%D9%85%D8%B9%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/30.%20%D9%88%D9%81%D8%AF%D9%8F%20%D9%82%D8%B1%D9%8A%D8%B4%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%B4%D9%8A.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/31.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%85%D9%86%20%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%A8%D8%B4%D8%A9-.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/32.%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%AD%D9%85%D8%B2%D8%A9%D8%8C%20%D9%88%D8%B9%D9%85%D8%B1-.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/33.%20%D9%82%D8%B1%D9%8A%D8%B4%20%D8%AA%D8%B3%D8%AA%D9%87%D8%B2%D8%A6%D8%8C%20%D9%88%D8%AA%D8%B3%D8%A8%D9%91%D9%8F%20%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/34.%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%B7%D8%B9%D8%A9%D8%8C%20%D9%88%D8%B3%D9%8A%D8%A7%D8%B3%D8%A9%20%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D9%8A%D8%B9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/35.%20%D8%A3%D8%A8%D9%88%20%D8%A8%D9%83%D8%B1%D8%8C%20%D9%8A%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D9%87%D8%AC%D8%B1%D8%A9%20.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/36.%20%D9%85%D8%B5%D9%8A%D8%B1%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%87%D8%B2%D8%A6%D9%8A%D9%86.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/37.%20%D9%88%D9%81%D8%A7%D8%A9%20%D8%A3%D8%A8%D9%8A%20%D8%B7%D8%A7%D9%84%D8%A8.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/38.%20%D9%88%D9%81%D8%A7%D8%A9%20%D8%AE%D8%AF%D9%8A%D8%AC%D8%A9%D8%8C%20%D9%88%D8%A7%D9%84%D8%B9%D9%82%D8%AF%20%D8%B9%D9%84%D9%89%20%D8%B9%D8%A7%D8%A6%D8%B4%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/39.%20%D8%A7%D9%84%D8%AE%D8%B1%D9%88%D8%AC%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%B7%D8%A7%D8%A6%D9%81.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/40.%20%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/41.%20%D9%84%D9%82%D8%AF%20%D8%B1%D8%A3%D9%89%20%D9%85%D9%86%20%D8%A2%D9%8A%D8%A7%D8%AA%20%D8%B1%D8%A8%D9%87%20%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/42.%20%D8%A8%D9%8A%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B9%D9%82%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/43.%20%D8%A3%D9%88%D9%84%20%D8%B3%D9%81%D9%8A%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/44.%20%D8%A8%D9%8A%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B9%D9%82%D8%A8%D8%A9%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/45.%20%D8%B7%D9%84%D8%A7%D8%A6%D8%B9%20%D8%A7%D9%84%D9%87%D8%AC%D8%B1%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/46.%20%D9%81%D9%8A%20%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D9%86%D8%AF%D9%88%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/47.%20%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%D8%8C%20%D8%A8%D9%86%D9%81%D8%B3%D9%87%20%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/48.%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%82%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/49.%20%D8%A7%D9%84%D9%88%D8%B5%D9%88%D9%84%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9.mp3",
    "https://archive.org/download/30._20260430/02.%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%8A%D8%B3%D9%8A%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9/50.%20%D9%81%D8%B6%D8%A7%D8%A6%D9%84%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/salawat-radio-combined/Salawat_Radio_combined.mp3",
    "https://archive.org/download/salawat-radio-combined/Salawat-by-archive-date.mp3",
    "https://archive.org/download/salawat-radio-combined/Salawat-newest-first.mp3",
    "https://archive.org/download/mix-92m-25s/mix_92m25s%20%28%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%29.mp3",
    "https://archive.org/download/20260108_20260108_2016/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20.mp3",
    "https://archive.org/download/mix-18m-41s/%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20mix_18m41s.mp3",
    "https://archive.org/download/mix-84m-28s-joiner/mix_84m28s%20%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%20%D9%84%D9%86%D8%A8%D9%8Ajoiner.mp3"
  ],
  "sira_sub": "hadith"
 },
{
  "category": "sira",
  "station": "قصة آدم عليه السلام - د. علي بشير أحمد",
  "ar": "قصة آدم عليه السلام - د. علي بشير أحمد",
  "en": "Story of Adam - Dr. Ali Basheer Ahmed",
  "urls": [
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/01.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/02.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/03.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/07.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/08.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/09.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/12.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/13.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/14.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/15.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/16.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/20.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/21.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/22.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/23.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/24.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/25.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/26.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/27.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/29.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/30.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/33.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/34.mp3",
    "https://archive.org/download/qasas-al-anbiya-ali-bashir/35.mp3"
  ],
  "sira_sub": "anbiya"
},
{
    "category": "sira",
    "station": "أبو بكر الصديق رضي الله عنه",
    "ar": "أبو بكر الصديق رضي الله عنه",
    "en": "Abu Bakr Al-Siddiq",
    "urls": [
    "https://list.qurango.net/sahabah/Abu-Baker.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/01.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/02.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/03.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/04.mp3",
    "https://archive.org/download/KholefaaErrachidine_sheikhNabilAl3awadhy/1.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "عمر بن الخطاب رضي الله عنه",
    "ar": "عمر بن الخطاب رضي الله عنه",
    "en": "Umar ibn Al-Khattab",
    "urls": [
    "https://list.qurango.net/sahabah/omar.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/05.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/06.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/07.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/08.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/09.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/10.mp3",
    "https://archive.org/download/KholefaaErrachidine_sheikhNabilAl3awadhy/2.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "عثمان بن عفان رضي الله عنه",
    "ar": "عثمان بن عفان رضي الله عنه",
    "en": "Uthman ibn Affan",
    "urls": [
    "https://list.qurango.net/sahabah/outhman-affan.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/11.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/12.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/13.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/14.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2864%29%20-%20%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A8%D9%86%20%D8%B9%D9%81%D8%A7%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3",
    "https://archive.org/download/KholefaaErrachidine_sheikhNabilAl3awadhy/3.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
  "category": "sira",
  "station": "علي بن أبي طالب رضي الله عنه",
  "ar": "علي بن أبي طالب رضي الله عنه",
  "en": "Ali ibn Abi Talib",
  "urls": [
  "https://archive.org/download/KholefaaErrachidine_sheikhNabilAl3awadhy/4.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/15.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/16.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/17.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/18.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/19.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/20.mp3",
  "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/21.mp3"
  ],
  "sira_sub": "sahabah,ashara"
},
{
  "category": "sira",
  "station": "الحسن بن علي رضي الله عنه",
  "ar": "الحسن بن علي رضي الله عنه",
  "en": "Al-Hasan ibn Ali",
  "urls": [
    "https://archive.org/download/Attari9_Ila_Karbla2/Attari9_Ila_Karbla2_01.mp3",
    "https://archive.org/download/Attari9_Ila_Karbla2/Attari9_Ila_Karbla2_02.mp3",
    "https://archive.org/download/Attari9_Ila_Karbla2/Attari9_Ila_Karbla2_03.mp3",
    "https://archive.org/download/Attari9_Ila_Karbla2/Attari9_Ila_Karbla2_04.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_22.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_23.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_24.mp3"
  ],
  "sira_sub": "sahabah"
},
{
  "category": "sira",
  "station": "الحسين بن علي رضي الله عنه",
  "ar": "الحسين بن علي رضي الله عنه",
  "en": "Al-Husayn ibn Ali",
  "urls": [
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_25.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_26.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_27.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_28.mp3",
    "https://archive.org/download/Al7assan_Wal_7ossayn/Al7assan_Wal_7ossayn_29.mp3"
  ],
  "sira_sub": "sahabah"
},
{
    "category": "sira",
    "station": "أبو عبيدة بن الجراح رضي الله عنه",
    "ar": "أبو عبيدة بن الجراح رضي الله عنه",
    "en": "Abu Ubaidah ibn al-Jarrah",
    "urls": [
      "https://list.qurango.net/sahabah/abu-aobidah.mp3",
      "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/27.mp3",
      "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/28.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "طلحة بن عبيدالله التيمي رضي الله عنه",
    "ar": "طلحة بن عبيدالله التيمي رضي الله عنه",
    "en": "Talhah ibn Ubaydullah Al-Taymi",
    "urls": [
    "https://list.qurango.net/sahabah/talhah-abdullah.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/22.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/23.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2856%29%20-%20%D8%B7%D9%84%D8%AD%D8%A9%20%D8%A8%D9%86%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AA%D9%8A%D9%85%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "الزبير بن العوام رضي الله عنه",
    "ar": "الزبير بن العوام رضي الله عنه",
    "en": "Al-Zubayr ibn Al-Awwam",
    "urls": [
    "https://list.qurango.net/sahabah/zubair-auoam.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/24.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/25.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2882%29%20-%20%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%B1%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B9%D9%88%D8%A7%D9%85%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "سعد بن أبي وقاص رضي الله عنه",
    "ar": "سعد بن أبي وقاص رضي الله عنه",
    "en": "Saad ibn Abi Waqqas",
    "urls": [
    "https://list.qurango.net/sahabah/saed-waqas.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/29.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2833%29%20-%20%D8%B3%D8%B9%D8%AF%20%D8%A8%D9%86%20%D8%A3%D8%A8%D9%8A%20%D9%88%D9%82%D8%A7%D8%B5%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "سعيد بن زيد رضي الله عنه",
    "ar": "سعيد بن زيد رضي الله عنه",
    "en": "Said ibn Zayd",
    "urls": [
    "https://list.qurango.net/sahabah/saead-zid.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/30.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2827%29%20-%20%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%B2%D9%8A%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "عبدالرحمن بن عوف رضي الله عنه",
    "ar": "عبدالرحمن بن عوف رضي الله عنه",
    "en": "Abdulrahman ibn Awf",
    "urls": [
    "https://list.qurango.net/sahabah/Bin-aouf.mp3",
    "https://archive.org/download/ashara-mubasharun-bil-janna-ali-bashir/26.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2830%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D9%86%20%D8%B9%D9%88%D9%81%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah,ashara"
  },
{
    "category": "sira",
    "station": "حذيفة بن اليمان رضي الله عنه",
    "ar": "حذيفة بن اليمان رضي الله عنه",
    "en": "Hudhaifah ibn al-Yaman",
    "urls": [
    "https://list.qurango.net/sahabah/huthaifa-yaman.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2834%29%20-%20%D8%AD%D8%B0%D9%8A%D9%81%D8%A9%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%8A%D9%85%D8%A7%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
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
    "urls": [
    "https://list.qurango.net/sahabah/khaled-alwaleed.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2884%29%20-%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "مصعب بن عمير رضي الله عنه",
    "ar": "مصعب بن عمير رضي الله عنه",
    "en": "Musab ibn Umair",
    "urls": [
    "https://list.qurango.net/sahabah/mosab.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28104%29%20-%20%D9%85%D8%B5%D8%B9%D8%A8%20%D8%A8%D9%86%20%D8%B9%D9%85%D9%8A%D8%B1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن عتيك رضي الله عنه",
    "ar": "عبدالله بن عتيك رضي الله عنه",
    "en": "Abdullah ibn Atik",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-bin-ateek.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28105%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B9%D8%AA%D9%8A%D9%83%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن جحش رضي الله عنه",
    "ar": "عبدالله بن جحش رضي الله عنه",
    "en": "Abdullah ibn Jahsh",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-bin-gahsh.mp3",
    "https://archive.org/download/Sowar_min_Hayat_Sahaba/13.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الأول",
    "ar": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الأول",
    "en": "Al-Ala ibn Al-Hadrami (Part 1) (Part 1)",
    "urls": [
    "https://list.qurango.net/sahabah/alala-hadrami-1.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2899%29%20-%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%A1%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D8%B6%D8%B1%D9%85%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%A3%D9%88%D9%84.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثاني",
    "ar": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثاني",
    "en": "Al-Ala ibn Al-Hadrami (Part 2) (Part 2)",
    "urls": [
    "https://list.qurango.net/sahabah/alala-hadrami-2.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28100%29%20-%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%A1%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D8%B6%D8%B1%D9%85%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثالث",
    "ar": "الصحابي العلاء بن الحضرمي رضي الله عنه — الجزء الثالث",
    "en": "Al-Ala ibn Al-Hadrami (Part 3) (Part 3)",
    "urls": [
    "https://list.qurango.net/sahabah/alala-hadrami-3.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28101%29%20-%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%A1%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D8%B6%D8%B1%D9%85%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%AB%D8%A7%D9%84%D8%AB.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "المغيرة بن شعبة رضي الله عنه",
    "ar": "المغيرة بن شعبة رضي الله عنه",
    "en": "Al-Mughirah ibn Shubah",
    "urls": [
    "https://list.qurango.net/sahabah/almugerh.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28102%29%20-%20%D8%A7%D9%84%D9%85%D8%BA%D9%8A%D8%B1%D8%A9%20%D8%A8%D9%86%20%D8%B4%D8%B9%D8%A8%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "معاذ بن عمرو بن الجموح وأخوه معوّذ رضي الله عنهما",
    "ar": "معاذ بن عمرو بن الجموح وأخوه معوّذ رضي الله عنهما",
    "en": "Muadh ibn Amr ibn Al-Jamuh and Muawwidh",
    "urls": [
    "https://list.qurango.net/sahabah/muath-gamoh-b.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28103%29%20-%20%D9%85%D8%B9%D8%A7%D8%B0%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AC%D9%85%D9%88%D8%AD%20%D9%88%D8%A3%D8%AE%D9%88%D9%87%20%D9%85%D8%B9%D9%88%D9%91%D8%B0%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D9%85%D8%A7.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "المقداد بن عمرو رضي الله عنه",
    "ar": "المقداد بن عمرو رضي الله عنه",
    "en": "Al-Miqdad ibn Amr",
    "urls": [
    "https://list.qurango.net/sahabah/mqdad.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28106%29%20-%20%D8%A7%D9%84%D9%85%D9%82%D8%AF%D8%A7%D8%AF%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمرو بن أمية الضمري رضي الله عنه",
    "ar": "عمرو بن أمية الضمري رضي الله عنه",
    "en": "Amr ibn Umayyah Al-Damri",
    "urls": [
    "https://list.qurango.net/sahabah/amru-aomih.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28107%29%20-%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%A8%D9%86%20%D8%A3%D9%85%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B6%D9%85%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن مسعود رضي الله عنه",
    "ar": "عبدالله بن مسعود رضي الله عنه",
    "en": "Abdullah ibn Masud",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-masaud.mp3",
    "https://archive.org/download/almohagr16/3bd_allh_bn_ms3wd_rde_allh_3nh.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سلمان الفارسي رضي الله عنه",
    "ar": "سلمان الفارسي رضي الله عنه",
    "en": "Salman Al-Farisi",
    "urls": [
    "https://list.qurango.net/sahabah/salman-farisi.mp3",
    "https://archive.org/download/almohagr16/slman_alfarse_rde_allh_3nh.mp3"
  ],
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
    "urls": [
    "https://list.qurango.net/sahabah/auday-taei.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2816%29%20-%20%D8%B9%D8%AF%D9%8A%20%D8%A8%D9%86%20%D8%AD%D8%A7%D8%AA%D9%85%20%D8%A7%D9%84%D8%B7%D8%A7%D8%A6%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو ذر الغفاري رضي الله عنه",
    "ar": "أبو ذر الغفاري رضي الله عنه",
    "en": "Abu Dharr Al-Ghifari",
    "urls": [
    "https://list.qurango.net/sahabah/abu-thar.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2817%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%B0%D8%B1%20%D8%A7%D9%84%D8%BA%D9%81%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن أم مكتوم رضي الله عنه",
    "ar": "عبدالله بن أم مكتوم رضي الله عنه",
    "en": "Abdullah ibn Umm Maktum",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-maktom.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2818%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%A3%D9%85%20%D9%85%D9%83%D8%AA%D9%88%D9%85%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "مجزأة بن ثور السدوسي رضي الله عنه",
    "ar": "مجزأة بن ثور السدوسي رضي الله عنه",
    "en": "Mujza'ah ibn Thawr Al-Sadusi",
    "urls": [
    "https://list.qurango.net/sahabah/mujzah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2819%29%20-%20%D9%85%D8%AC%D8%B2%D8%A3%D8%A9%20%D8%A8%D9%86%20%D8%AB%D9%88%D8%B1%20%D8%A7%D9%84%D8%B3%D8%AF%D9%88%D8%B3%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سعيد بن عامر الجمحي رضي الله عنه",
    "ar": "سعيد بن عامر الجمحي رضي الله عنه",
    "en": "Said ibn Amir Al-Jumahi",
    "urls": [
    "https://list.qurango.net/sahabah/saed-jmahe.mp3",
    "https://archive.org/download/Sowar_min_Hayat_Sahaba/09.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أسيد بن الحضير رضي الله عنه",
    "ar": "أسيد بن الحضير رضي الله عنه",
    "en": "Usayd ibn Al-Hudayr",
    "urls": [
    "https://list.qurango.net/sahabah/ausaid.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2820%29%20-%20%D8%A3%D8%B3%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D8%B6%D9%8A%D8%B1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن عباس رضي الله عنه",
    "ar": "عبدالله بن عباس رضي الله عنه",
    "en": "Abdullah ibn Abbas",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-abas.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2821%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%A7%D8%B3%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D9%85%D8%A7.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "النعمان بن مقرن المزني رضي الله عنه",
    "ar": "النعمان بن مقرن المزني رضي الله عنه",
    "en": "Al-Nu'man ibn Muqarrin Al-Muzani",
    "urls": [
    "https://list.qurango.net/sahabah/alnuaman.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2822%29%20-%20%D8%A7%D9%84%D9%86%D8%B9%D9%85%D8%A7%D9%86%20%D8%A8%D9%86%20%D9%85%D9%82%D8%B1%D9%86%20%D8%A7%D9%84%D9%85%D8%B2%D9%86%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "صهيب الرومي رضي الله عنه",
    "ar": "صهيب الرومي رضي الله عنه",
    "en": "Suhayb Al-Rumi",
    "urls": [
    "https://list.qurango.net/sahabah/alromi.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2823%29%20-%20%D8%B5%D9%87%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B1%D9%88%D9%85%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو الدرداء رضي الله عنه",
    "ar": "أبو الدرداء رضي الله عنه",
    "en": "Abu Al-Darda",
    "urls": [
    "https://list.qurango.net/sahabah/Abu-drda.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2824%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D8%AF%D8%B1%D8%AF%D8%A7%D8%A1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد بن حارثة رضي الله عنه",
    "ar": "زيد بن حارثة رضي الله عنه",
    "en": "Zayd ibn Harithah",
    "urls": [
    "https://list.qurango.net/sahabah/zaid-harithah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2825%29%20-%20%D8%B2%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%AD%D8%A7%D8%B1%D8%AB%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أسامة بن زيد رضي الله عنه",
    "ar": "أسامة بن زيد رضي الله عنه",
    "en": "Usamah ibn Zayd",
    "urls": [
    "https://list.qurango.net/sahabah/osama-zid.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2826%29%20-%20%D8%A3%D8%B3%D8%A7%D9%85%D8%A9%20%D8%A8%D9%86%20%D8%B2%D9%8A%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمير بن سعد رضي الله عنه — في صغره",
    "ar": "عمير بن سعد رضي الله عنه — في صغره",
    "en": "Umayr ibn Saad (In His Youth) (In His Youth)",
    "urls": [
    "https://list.qurango.net/sahabah/omair-saed.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2828%29%20-%20%D8%B9%D9%85%D9%8A%D8%B1%20%D8%A8%D9%86%20%D8%B3%D8%B9%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D9%81%D9%8A%20%D8%B5%D8%BA%D8%B1%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمير بن سعد رضي الله عنه — في كبرة",
    "ar": "عمير بن سعد رضي الله عنه — في كبرة",
    "en": "Umayr ibn Saad (In His Adulthood) (In His Adulthood)",
    "urls": [
    "https://list.qurango.net/sahabah/omair-saed-2.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2829%29%20-%20%D8%B9%D9%85%D9%8A%D8%B1%20%D8%A8%D9%86%20%D8%B3%D8%B9%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D9%81%D9%8A%20%D9%83%D8%A8%D8%B1%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الطفيل بن عمرو الدوسي رضي الله عنه",
    "ar": "الطفيل بن عمرو الدوسي رضي الله عنه",
    "en": "Al-Tufayl ibn Amr Al-Dawsi",
    "urls": [
    "https://list.qurango.net/sahabah/tofail.mp3",
    "https://archive.org/download/Sowar_min_Hayat_Sahaba/22.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جعفر بن أبي طالب رضي الله عنه",
    "ar": "جعفر بن أبي طالب رضي الله عنه",
    "en": "Jafar ibn Abi Talib",
    "urls": [
    "https://list.qurango.net/sahabah/jafar-taleb.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2831%29%20-%20%D8%AC%D8%B9%D9%81%D8%B1%20%D8%A8%D9%86%20%D8%A3%D8%A8%D9%8A%20%D8%B7%D8%A7%D9%84%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو سفيان بن الحارث رضي الله عنه",
    "ar": "أبو سفيان بن الحارث رضي الله عنه",
    "en": "Abu Sufyan ibn Al-Harith",
    "urls": [
    "https://list.qurango.net/sahabah/abu-sofian-harith.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2832%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%B3%D9%81%D9%8A%D8%A7%D9%86%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AD%D8%A7%D8%B1%D8%AB%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عقبة بن عامر الجهني رضي الله عنه",
    "ar": "عقبة بن عامر الجهني رضي الله عنه",
    "en": "Uqbah ibn Amir Al-Juhani",
    "urls": [
    "https://list.qurango.net/sahabah/auqbah-jhani.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2835%29%20-%20%D8%B9%D9%82%D8%A8%D8%A9%20%D8%A8%D9%86%20%D8%B9%D8%A7%D9%85%D8%B1%20%D8%A7%D9%84%D8%AC%D9%87%D9%86%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "بلال بن رباح رضي الله عنه",
    "ar": "بلال بن رباح رضي الله عنه",
    "en": "Bilal ibn Rabah",
    "urls": [
    "https://list.qurango.net/sahabah/bilal.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2836%29%20-%20%D8%A8%D9%84%D8%A7%D9%84%20%D8%A8%D9%86%20%D8%B1%D8%A8%D8%A7%D8%AD%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "حبيب بن زيد الأنصاري رضي الله عنه",
    "ar": "حبيب بن زيد الأنصاري رضي الله عنه",
    "en": "Habib ibn Zayd Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/zid-ansari.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2837%29%20-%20%D8%AD%D8%A8%D9%8A%D8%A8%20%D8%A8%D9%86%20%D8%B2%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو طلحة الأنصاري رضي الله عنه",
    "ar": "أبو طلحة الأنصاري رضي الله عنه",
    "en": "Abu Talhah Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/abu-talhah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2838%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%B7%D9%84%D8%AD%D8%A9%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "وحشي بن حرب رضي الله عنه",
    "ar": "وحشي بن حرب رضي الله عنه",
    "en": "Wahshi ibn Harb",
    "urls": [
    "https://list.qurango.net/sahabah/wahshy.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2839%29%20-%20%D9%88%D8%AD%D8%B4%D9%8A%20%D8%A8%D9%86%20%D8%AD%D8%B1%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن حذافة السهمي رضي الله عنه",
    "ar": "عبدالله بن حذافة السهمي رضي الله عنه",
    "en": "Abdullah ibn Hudhafah Al-Sahmi",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-sahme.mp3",
    "https://archive.org/download/1070689330_20210407/1070689330.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "حكيم بن حزام رضي الله عنه",
    "ar": "حكيم بن حزام رضي الله عنه",
    "en": "Hakim ibn Hizam",
    "urls": [
    "https://list.qurango.net/sahabah/hakim.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2840%29%20-%20%D8%AD%D9%83%D9%8A%D9%85%20%D8%A8%D9%86%20%D8%AD%D8%B2%D8%A7%D9%85%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عباد بن بشر رضي الله عنه",
    "ar": "عباد بن بشر رضي الله عنه",
    "en": "Abbad ibn Bishr",
    "urls": [
    "https://list.qurango.net/sahabah/abad-bsher.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2841%29%20-%20%D8%B9%D8%A8%D8%A7%D8%AF%20%D8%A8%D9%86%20%D8%A8%D8%B4%D8%B1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد بن ثابت الأنصاري رضي الله عنه",
    "ar": "زيد بن ثابت الأنصاري رضي الله عنه",
    "en": "Zayd ibn Thabit Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/zid-thabit.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2842%29%20-%20%D8%B2%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%AB%D8%A7%D8%A8%D8%AA%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ربيعة بن كعب رضي الله عنه",
    "ar": "ربيعة بن كعب رضي الله عنه",
    "en": "Rabiah ibn Kaab",
    "urls": [
    "https://list.qurango.net/sahabah/rabiah-kab.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2843%29%20-%20%D8%B1%D8%A8%D9%8A%D8%B9%D8%A9%20%D8%A8%D9%86%20%D9%83%D8%B9%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ذو البجادين رضي الله عنه",
    "ar": "ذو البجادين رضي الله عنه",
    "en": "Dhu Al-Bijadayn",
    "urls": [
    "https://list.qurango.net/sahabah/tho-bagadain.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2844%29%20-%20%D8%B0%D9%88%20%D8%A7%D9%84%D8%A8%D8%AC%D8%A7%D8%AF%D9%8A%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو العاص بن الربيع رضي الله عنه",
    "ar": "أبو العاص بن الربيع رضي الله عنه",
    "en": "Abu Al-As ibn Al-Rabi",
    "urls": [
    "https://list.qurango.net/sahabah/abu-alas-rabie.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2845%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D8%B9%D8%A7%D8%B5%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B1%D8%A8%D9%8A%D8%B9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عاصم بن ثابت رضي الله عنه",
    "ar": "عاصم بن ثابت رضي الله عنه",
    "en": "Asim ibn Thabit",
    "urls": [
    "https://list.qurango.net/sahabah/asem-thabit.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2846%29%20-%20%D8%B9%D8%A7%D8%B5%D9%85%20%D8%A8%D9%86%20%D8%AB%D8%A7%D8%A8%D8%AA%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عتبة بن غزوان رضي الله عنه",
    "ar": "عتبة بن غزوان رضي الله عنه",
    "en": "Utbah ibn Ghazwan",
    "urls": [
    "https://list.qurango.net/sahabah/autbah-gazwan.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2847%29%20-%20%D8%B9%D8%AA%D8%A8%D8%A9%20%D8%A8%D9%86%20%D8%BA%D8%B2%D9%88%D8%A7%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "نعيم بن مسعود رضي الله عنه",
    "ar": "نعيم بن مسعود رضي الله عنه",
    "en": "Nuaym ibn Masud",
    "urls": [
    "https://list.qurango.net/sahabah/naem-masaud.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2848%29%20-%20%D9%86%D8%B9%D9%8A%D9%85%20%D8%A8%D9%86%20%D9%85%D8%B3%D8%B9%D9%88%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "خباب بن الأرت رضي الله عنه",
    "ar": "خباب بن الأرت رضي الله عنه",
    "en": "Khabbab ibn Al-Aratt",
    "urls": [
    "https://list.qurango.net/sahabah/kabab-arat.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2849%29%20-%20%D8%AE%D8%A8%D8%A7%D8%A8%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%A3%D8%B1%D8%AA%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "الربيع بن زياد الحارثي رضي الله عنه",
    "ar": "الربيع بن زياد الحارثي رضي الله عنه",
    "en": "Al-Rabi ibn Ziyad Al-Harithi",
    "urls": [
    "https://list.qurango.net/sahabah/alrabea-ziad.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2850%29%20-%20%D8%A7%D9%84%D8%B1%D8%A8%D9%8A%D8%B9%20%D8%A8%D9%86%20%D8%B2%D9%8A%D8%A7%D8%AF%20%D8%A7%D9%84%D8%AD%D8%A7%D8%B1%D8%AB%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمير بن وهب رضي الله عنه",
    "ar": "عمير بن وهب رضي الله عنه",
    "en": "Umayr ibn Wahb",
    "urls": [
    "https://list.qurango.net/sahabah/aumair-wahb.mp3",
    "https://archive.org/download/Sowar_min_Hayat_Sahaba/15.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن سلام رضي الله عنه",
    "ar": "عبدالله بن سلام رضي الله عنه",
    "en": "Abdullah ibn Salam",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-salam.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2851%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B3%D9%84%D8%A7%D9%85%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "خالد بن سعيد بن العاص رضي الله عنه",
    "ar": "خالد بن سعيد بن العاص رضي الله عنه",
    "en": "Khalid ibn Said ibn Al-As",
    "urls": [
    "https://list.qurango.net/sahabah/khaled-saed.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2852%29%20-%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B9%D8%A7%D8%B5%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سراقة بن مالك رضي الله عنه",
    "ar": "سراقة بن مالك رضي الله عنه",
    "en": "Suraqah ibn Malik",
    "urls": [
    "https://list.qurango.net/sahabah/surqah-malik.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2853%29%20-%20%D8%B3%D8%B1%D8%A7%D9%82%D8%A9%20%D8%A8%D9%86%20%D9%85%D8%A7%D9%84%D9%83%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "فيروز الديلمي رضي الله عنه",
    "ar": "فيروز الديلمي رضي الله عنه",
    "en": "Fayruz Al-Daylami",
    "urls": [
    "https://list.qurango.net/sahabah/fayroz-delyme.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2854%29%20-%20%D9%81%D9%8A%D8%B1%D9%88%D8%B2%20%D8%A7%D9%84%D8%AF%D9%8A%D9%84%D9%85%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ثابت بن قيس الأنصاري رضي الله عنه",
    "ar": "ثابت بن قيس الأنصاري رضي الله عنه",
    "en": "Thabit ibn Qays Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/thabit-qys.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2855%29%20-%20%D8%AB%D8%A7%D8%A8%D8%AA%20%D8%A8%D9%86%20%D9%82%D9%8A%D8%B3%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو هريرة الدوسي رضي الله عنه",
    "ar": "أبو هريرة الدوسي رضي الله عنه",
    "en": "Abu Hurayrah Al-Dawsi",
    "urls": [
    "https://list.qurango.net/sahabah/abu-horairah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2857%29%20-%20%D8%A3%D8%A8%D9%88%20%D9%87%D8%B1%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AF%D9%88%D8%B3%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سلمة بن قيس الأشجعي رضي الله عنه",
    "ar": "سلمة بن قيس الأشجعي رضي الله عنه",
    "en": "Salamah ibn Qays Al-Ashjai",
    "urls": [
    "https://list.qurango.net/sahabah/salamh-ays.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2858%29%20-%20%D8%B3%D9%84%D9%85%D8%A9%20%D8%A8%D9%86%20%D9%82%D9%8A%D8%B3%20%D8%A7%D9%84%D8%A3%D8%B4%D8%AC%D8%B9%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "معاذ بن جبل رضي الله عنه",
    "ar": "معاذ بن جبل رضي الله عنه",
    "en": "Muadh ibn Jabal",
    "urls": [
    "https://list.qurango.net/sahabah/muoath-jabl.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2859%29%20-%20%D9%85%D8%B9%D8%A7%D8%B0%20%D8%A8%D9%86%20%D8%AC%D8%A8%D9%84%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "البراء بن مالك الأنصاري رضي الله عنه",
    "ar": "البراء بن مالك الأنصاري رضي الله عنه",
    "en": "Al-Bara ibn Malik Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/albara-malik.mp3",
    "https://archive.org/download/Sowar_min_Hayat_Sahaba/03.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سهيل بن عمرو رضي الله عنه",
    "ar": "سهيل بن عمرو رضي الله عنه",
    "en": "Suhayl ibn Amr",
    "urls": [
    "https://list.qurango.net/sahabah/suahil-amro.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2861%29%20-%20%D8%B3%D9%87%D9%8A%D9%84%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جابر بن عبدالله الأنصاري رضي الله عنه",
    "ar": "جابر بن عبدالله الأنصاري رضي الله عنه",
    "en": "Jabir ibn Abdullah Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/jaber-abullah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2862%29%20-%20%D8%AC%D8%A7%D8%A8%D8%B1%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سالم مولى أبي حذيفة رضي الله عنه",
    "ar": "سالم مولى أبي حذيفة رضي الله عنه",
    "en": "Salim Mawla Abi Hudhayfah",
    "urls": [
    "https://list.qurango.net/sahabah/salem-mola.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2863%29%20-%20%D8%B3%D8%A7%D9%84%D9%85%20%D9%85%D9%88%D9%84%D9%89%20%D8%A3%D8%A8%D9%8A%20%D8%AD%D8%B0%D9%8A%D9%81%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمرو بن العاص رضي الله عنه",
    "ar": "عمرو بن العاص رضي الله عنه",
    "en": "Amr ibn Al-As",
    "urls": [
    "https://list.qurango.net/sahabah/amro-alas.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2865%29%20-%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B9%D8%A7%D8%B5%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو لبابة رضي الله عنه",
    "ar": "أبو لبابة رضي الله عنه",
    "en": "Abu Lubabah",
    "urls": [
    "https://list.qurango.net/sahabah/abu-lobabah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2866%29%20-%20%D8%A3%D8%A8%D9%88%20%D9%84%D8%A8%D8%A7%D8%A8%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جرير بن عبدالله البجلي رضي الله عنه",
    "ar": "جرير بن عبدالله البجلي رضي الله عنه",
    "en": "Jarir ibn Abdullah Al-Bajali",
    "urls": [
    "https://list.qurango.net/sahabah/jarir-abdullah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2868%29%20-%20%D8%AC%D8%B1%D9%8A%D8%B1%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%A8%D8%AC%D9%84%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبي بن كعب الأنصاري رضي الله عنه",
    "ar": "أبي بن كعب الأنصاري رضي الله عنه",
    "en": "Ubay ibn Kaab Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/aby-kab.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2869%29%20-%20%D8%A3%D8%A8%D9%8A%20%D8%A8%D9%86%20%D9%83%D8%B9%D8%A8%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ثمامة بن أثال رضي الله عنه",
    "ar": "ثمامة بن أثال رضي الله عنه",
    "en": "Thumamah ibn Uthal",
    "urls": [
    "https://list.qurango.net/sahabah/thomamah.mp3",
    "https://archive.org/download/Sowar_min_Hayat_Sahaba/06.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "ميسرة بن مسروق العبسي رضي الله عنه",
    "ar": "ميسرة بن مسروق العبسي رضي الله عنه",
    "en": "Maysarah ibn Masruq Al-Absi",
    "urls": [
    "https://list.qurango.net/sahabah/mysarah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2870%29%20-%20%D9%85%D9%8A%D8%B3%D8%B1%D8%A9%20%D8%A8%D9%86%20%D9%85%D8%B3%D8%B1%D9%88%D9%82%20%D8%A7%D9%84%D8%B9%D8%A8%D8%B3%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "حمزة بن عبدالمطلب رضي الله عنه",
    "ar": "حمزة بن عبدالمطلب رضي الله عنه",
    "en": "Hamzah ibn Abdul-Muttalib",
    "urls": [
    "https://list.qurango.net/sahabah/hamzah-abdulmotaleb.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2871%29%20-%20%D8%AD%D9%85%D8%B2%D8%A9%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو عقيل الأنيقي رضي الله عنه",
    "ar": "أبو عقيل الأنيقي رضي الله عنه",
    "en": "Abu Aqil Al-Aniyqi",
    "urls": [
    "https://list.qurango.net/sahabah/abu-aqel.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2872%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%B9%D9%82%D9%8A%D9%84%20%D8%A7%D9%84%D8%A3%D9%86%D9%8A%D9%82%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سعيد بن العاص رضي الله عنه",
    "ar": "سعيد بن العاص رضي الله عنه",
    "en": "Said ibn Al-As",
    "urls": [
    "https://list.qurango.net/sahabah/saed-alas.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2873%29%20-%20%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B9%D8%A7%D8%B5%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "جليبيب رضي الله عنه",
    "ar": "جليبيب رضي الله عنه",
    "en": "Julaybib",
    "urls": [
    "https://list.qurango.net/sahabah/jolebeb.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2874%29%20-%20%D8%AC%D9%84%D9%8A%D8%A8%D9%8A%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سعد بن معاذ رضي الله عنه",
    "ar": "سعد بن معاذ رضي الله عنه",
    "en": "Saad ibn Muadh",
    "urls": [
    "https://list.qurango.net/sahabah/saed-mouath.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2875%29%20-%20%D8%B3%D8%B9%D8%AF%20%D8%A8%D9%86%20%D9%85%D8%B9%D8%A7%D8%B0%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "شداد بن أوس الأنصاري رضي الله عنه",
    "ar": "شداد بن أوس الأنصاري رضي الله عنه",
    "en": "Shaddad ibn Aws Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/shadad.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2876%29%20-%20%D8%B4%D8%AF%D8%A7%D8%AF%20%D8%A8%D9%86%20%D8%A3%D9%88%D8%B3%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن الزبير رضي الله عنه",
    "ar": "عبدالله بن الزبير رضي الله عنه",
    "en": "Abdullah ibn Al-Zubayr",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-zubair.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2877%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B2%D8%A8%D9%8A%D8%B1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "القعقاع بن عمرو رضي الله عنه",
    "ar": "القعقاع بن عمرو رضي الله عنه",
    "en": "Al-Qaqa ibn Amr",
    "urls": [
    "https://list.qurango.net/sahabah/alqaqa.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2878%29%20-%20%D8%A7%D9%84%D9%82%D8%B9%D9%82%D8%A7%D8%B9%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%A3%D9%88%D9%84.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2879%29%20-%20%D8%A7%D9%84%D9%82%D8%B9%D9%82%D8%A7%D8%B9%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2880%29%20-%20%D8%A7%D9%84%D9%82%D8%B9%D9%82%D8%A7%D8%B9%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%AB%D8%A7%D9%84%D8%AB.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو أيوب الأنصاري رضي الله عنه",
    "ar": "أبو أيوب الأنصاري رضي الله عنه",
    "en": "Abu Ayyub Al-Ansari",
    "urls": [
    "https://list.qurango.net/sahabah/abu-ayob.mp3",
    "https://archive.org/download/almohagr16/abw_aewb_alansare_rde_allh_3nh.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو عبيد بن مسعود الثقفي رضي الله عنه",
    "ar": "أبو عبيد بن مسعود الثقفي رضي الله عنه",
    "en": "Abu Ubayd ibn Masud Al-Thaqafi",
    "urls": [
    "https://list.qurango.net/sahabah/abu-aubaidah-masaud.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2881%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%20%D8%A8%D9%86%20%D9%85%D8%B3%D8%B9%D9%88%D8%AF%20%D8%A7%D9%84%D8%AB%D9%82%D9%81%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سماك بن خرشة رضي الله عنه",
    "ar": "سماك بن خرشة رضي الله عنه",
    "en": "Simak ibn Kharshah",
    "urls": [
    "https://list.qurango.net/sahabah/samak.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2883%29%20-%20%D8%B3%D9%85%D8%A7%D9%83%20%D8%A8%D9%86%20%D8%AE%D8%B1%D8%B4%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "المثنى بن حارثة الشيباني رضي الله عنه",
    "ar": "المثنى بن حارثة الشيباني رضي الله عنه",
    "en": "Al-Muthanna ibn Harithah Al-Shaybani",
    "urls": [
    "https://list.qurango.net/sahabah/almothana.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2885%29%20-%20%D8%A7%D9%84%D9%85%D8%AB%D9%86%D9%89%20%D8%A8%D9%86%20%D8%AD%D8%A7%D8%B1%D8%AB%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%A8%D8%A7%D9%86%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "سلمة بن الأكوع رضي الله عنه",
    "ar": "سلمة بن الأكوع رضي الله عنه",
    "en": "Salamah ibn Al-Akwa",
    "urls": [
    "https://list.qurango.net/sahabah/salamah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2886%29%20-%20%D8%B3%D9%84%D9%85%D8%A9%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%A3%D9%83%D9%88%D8%B9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أبو بصير عتبة بن أسيد رضي الله عنه",
    "ar": "أبو بصير عتبة بن أسيد رضي الله عنه",
    "en": "Abu Basir Utbah ibn Usayd",
    "urls": [
    "https://list.qurango.net/sahabah/abu-baser.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2887%29%20-%20%D8%A3%D8%A8%D9%88%20%D8%A8%D8%B5%D9%8A%D8%B1%20%D8%B9%D8%AA%D8%A8%D8%A9%20%D8%A8%D9%86%20%D8%A3%D8%B3%D9%8A%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "زيد بن سعنة رضي الله عنه",
    "ar": "زيد بن سعنة رضي الله عنه",
    "en": "Zayd ibn Sanah",
    "urls": [
    "https://list.qurango.net/sahabah/zaid-sanah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2888%29%20-%20%D8%B2%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%B3%D8%B9%D9%86%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبدالله بن عمر بن الخطاب رضي الله عنه",
    "ar": "عبدالله بن عمر بن الخطاب رضي الله عنه",
    "en": "Abdullah ibn Umar ibn Al-Khattab",
    "urls": [
    "https://list.qurango.net/sahabah/abdullah-omar.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2889%29%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D9%86%20%D8%B9%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AE%D8%B7%D8%A7%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عمرو بن الجموح رضي الله عنه",
    "ar": "عمرو بن الجموح رضي الله عنه",
    "en": "Amr ibn Al-Jamuh",
    "urls": [
    "https://list.qurango.net/sahabah/amro-jamoh.mp3",
    "https://archive.org/download/almohagr16/3mrw_bn_algmw7_rde_allh_3nh.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "طليحة بن خويلد الأسدي رضي الله عنه",
    "ar": "طليحة بن خويلد الأسدي رضي الله عنه",
    "en": "Tulayha ibn Khuwaylid Al-Asadi",
    "urls": [
    "https://list.qurango.net/sahabah/tolaiahh.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2890%29%20-%20%D8%B7%D9%84%D9%8A%D8%AD%D8%A9%20%D8%A8%D9%86%20%D8%AE%D9%88%D9%8A%D9%84%D8%AF%20%D8%A7%D9%84%D8%A3%D8%B3%D8%AF%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عبادة بن الصامت رضي الله عنه",
    "ar": "عبادة بن الصامت رضي الله عنه",
    "en": "Ubadah ibn Al-Samit",
    "urls": [
    "https://list.qurango.net/sahabah/aubadah.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2891%29%20-%20%D8%B9%D8%A8%D8%A7%D8%AF%D8%A9%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%B5%D8%A7%D9%85%D8%AA%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "يزيد بن أبي سفيان رضي الله عنه",
    "ar": "يزيد بن أبي سفيان رضي الله عنه",
    "en": "Yazid ibn Abi Sufyan",
    "urls": [
    "https://list.qurango.net/sahabah/yazed-sofian.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2892%29%20-%20%D9%8A%D8%B2%D9%8A%D8%AF%20%D8%A8%D9%86%20%D8%A3%D8%A8%D9%8A%20%D8%B3%D9%81%D9%8A%D8%A7%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "العباس بن عبدالمطلب رضي الله عنه",
    "ar": "العباس بن عبدالمطلب رضي الله عنه",
    "en": "Al-Abbas ibn Abdul-Muttalib",
    "urls": [
    "https://list.qurango.net/sahabah/alabas.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2893%29%20-%20%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%B3%20%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "أنس بن النضر النجاري رضي الله عنه",
    "ar": "أنس بن النضر النجاري رضي الله عنه",
    "en": "Anas ibn Al-Nadr Al-Najjari",
    "urls": [
    "https://list.qurango.net/sahabah/anas-alnjary.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2894%29%20-%20%D8%A3%D9%86%D8%B3%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%86%D8%B6%D8%B1%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "رافع بن عمير الطائي رضي الله عنه",
    "ar": "رافع بن عمير الطائي رضي الله عنه",
    "en": "Rafi ibn Umayr Al-Tai",
    "urls": [
    "https://list.qurango.net/sahabah/rafa-taei.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2895%29%20-%20%D8%B1%D8%A7%D9%81%D8%B9%20%D8%A8%D9%86%20%D8%B9%D9%85%D9%8A%D8%B1%20%D8%A7%D9%84%D8%B7%D8%A7%D8%A6%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "عثمان بن مظعون رضي الله عنه",
    "ar": "عثمان بن مظعون رضي الله عنه",
    "en": "Uthman ibn Mazun",
    "urls": [
    "https://list.qurango.net/sahabah/outhman-mathon.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2896%29%20-%20%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A8%D9%86%20%D9%85%D8%B8%D8%B9%D9%88%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "كعب بن مالك رضي الله عنه",
    "ar": "كعب بن مالك رضي الله عنه",
    "en": "Kaab ibn Malik",
    "urls": [
    "https://list.qurango.net/sahabah/kab-malik.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2897%29%20-%20%D9%83%D8%B9%D8%A8%20%D8%A8%D9%86%20%D9%85%D8%A7%D9%84%D9%83%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "تميم الداري رضي الله عنه",
    "ar": "تميم الداري رضي الله عنه",
    "en": "Tamim Al-Dari",
    "urls": [
    "https://list.qurango.net/sahabah/tamim-dary.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2898%29%20-%20%D8%AA%D9%85%D9%8A%D9%85%20%D8%A7%D9%84%D8%AF%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "آل ياسر رضي الله عنهم",
    "ar": "آل ياسر رضي الله عنهم",
    "en": "The Family of Yasir",
    "urls": [
    "https://list.qurango.net/sahabah/alyaser.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%2860%29%20-%20%D8%A2%D9%84%20%D9%8A%D8%A7%D8%B3%D8%B1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D9%85.mp3"
  ],
    "sira_sub": "sahabah"
  },
{
    "category": "sira",
    "station": "يوم الرجيع",
    "ar": "يوم الرجيع",
    "en": "The Day of Al-Raji",
    "urls": [
    "https://list.qurango.net/sahabah/yaom-arajea.mp3",
    "https://archive.org/download/vtt-e436821812c740eb9b09/%D8%B5%D9%88%D8%B1%20%D9%85%D9%86%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20-%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%28108%29%20-%20%D9%8A%D9%88%D9%85%20%D8%A7%D9%84%D8%B1%D8%AC%D9%8A%D8%B9.mp3"
  ],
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
  "urls": [
    "https://archive.org/download/kamis-mothers/02%20%D8%AE%D8%AF%D9%8A%D8%AC%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%AE%D9%88%D9%8A%D9%84%D8%AF%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/04_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_1_%D8%AE%D8%AF%D9%8A%D8%AC%D8%A9_%D8%A8%D9%86%D8%AA_%D8%AE%D9%88%D9%8A%D9%84%D8%AF.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "سودة بنت زمعة رضي الله عنها",
  "ar": "سودة بنت زمعة رضي الله عنها",
  "en": "Sawdah bint Zam'ah",
  "urls": [
    "https://archive.org/download/kamis-mothers/03%20%D8%B3%D9%88%D8%AF%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%B2%D9%85%D8%B9%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/06%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20-%20%D8%B3%D9%88%D8%AF%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%B2%D9%85%D8%B9%D8%A9.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "عائشة بنت أبي بكر رضي الله عنها",
  "ar": "عائشة بنت أبي بكر رضي الله عنها",
  "en": "Aishah bint Abi Bakr",
  "urls": [
    "https://archive.org/download/kamis-mothers/04%20%D8%A7%D9%84%D8%B5%D8%AF%D9%8A%D9%82%D8%A9%20%D8%B9%D8%A7%D8%A6%D8%B4%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%A3%D8%A8%D9%8A%20%D8%A8%D9%83%D8%B1%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D9%85%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/07%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20-%201%20%D8%B9%D8%A7%D8%A6%D8%B4%D8%A9.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "حفصة بنت عمر بن الخطاب رضي الله عنها",
  "ar": "حفصة بنت عمر بن الخطاب رضي الله عنها",
  "en": "Hafsah bint Umar",
  "urls": [
    "https://archive.org/download/kamis-mothers/05%20%D8%AD%D9%81%D8%B5%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%B9%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%A7%D9%84%D8%AE%D8%B7%D8%A7%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D9%85%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/09%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%D8%AD%D9%81%D8%B5%D8%A9.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
    "category": "sira",
    "station": "أم سلمة رضي الله عنها",
    "ar": "أم سلمة رضي الله عنها",
    "en": "Umm Salamah",
    "urls": [
    "https://archive.org/download/kamis-mothers/06%20%D8%A3%D9%85%20%D8%B3%D9%84%D9%85%D8%A9%20%D9%87%D9%86%D8%AF%20%D8%A8%D9%86%D8%AA%20%D8%A3%D8%A8%D9%8A%20%D8%A3%D9%85%D9%8A%D8%A9%20%D8%A7%D9%84%D9%85%D8%AE%D8%B2%D9%88%D9%85%D9%8A%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/11%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20-%20%20%D8%A3%D9%85%20%D8%B3%D9%84%D9%85%D8%A9.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
  "category": "sira",
  "station": "زينب بنت جحش رضي الله عنها",
  "ar": "زينب بنت جحش رضي الله عنها",
  "en": "Zaynab bint Jahsh",
  "urls": [
    "https://archive.org/download/kamis-mothers/07%20%D8%B2%D9%8A%D9%86%D8%A8%20%D8%A8%D9%86%D8%AA%20%D8%AC%D8%AD%D8%B4%20%D8%A7%D9%84%D8%A3%D8%B3%D8%AF%D9%8A%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/12%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20-%20%D8%B2%D9%8A%D9%86%D8%A8%20%D8%A8%D9%86%D8%AA%20%D8%AC%D8%AD%D8%B4.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
    "category": "sira",
    "station": "رملة بنت أبي سفيان رضي الله عنها",
    "ar": "رملة بنت أبي سفيان رضي الله عنها",
    "en": "Ramlah bint Abi Sufyan",
    "urls": [
    "https://archive.org/download/kamis-mothers/08%20%D8%A3%D9%85%20%D8%AD%D8%A8%D9%8A%D8%A8%D8%A9%20%D8%B1%D9%85%D9%84%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%A3%D8%A8%D9%8A%20%D8%B3%D9%81%D9%8A%D8%A7%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D9%85%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/14%20%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%D8%A3%D9%85%20%D8%AD%D8%A8%D9%8A%D8%A8%D8%A9.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
  "category": "sira",
  "station": "جويرية بنت الحارث رضي الله عنها",
  "ar": "جويرية بنت الحارث رضي الله عنها",
  "en": "Juwayriyyah bint Al-Harith",
  "urls": [
    "https://archive.org/download/kamis-mothers/09%20%D8%AC%D9%88%D9%8A%D8%B1%D9%8A%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%A7%D9%84%D8%AD%D8%A7%D8%B1%D8%AB%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/13_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%AC%D9%88%D9%8A%D8%B1%D9%8A%D8%A9_%D8%A8%D9%86%D8%AA_%D8%A7%D9%84%D8%AD%D8%A7%D8%B1%D8%AB.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "صفية بنت حيي بن أخطب رضي الله عنها",
  "ar": "صفية بنت حيي بن أخطب رضي الله عنها",
  "en": "Safiyyah bint Huyayy",
  "urls": [
    "https://archive.org/download/kamis-mothers/10%20%D8%B5%D9%81%D9%8A%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%AD%D9%8A%D9%8A%20%D8%A8%D9%86%20%D8%A3%D8%AE%D8%B7%D8%A8%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/15%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%D8%B5%D9%81%D9%8A%D8%A9.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "زينب بنت خزيمة الهلالية رضي الله عنها",
  "ar": "زينب بنت خزيمة الهلالية رضي الله عنها",
  "en": "Zaynab bint Khuzaymah",
  "urls": [
    "https://archive.org/download/kamis-mothers/11%20%D8%B2%D9%8A%D9%86%D8%A8%20%D8%A8%D9%86%D8%AA%20%D8%AE%D8%B2%D9%8A%D9%85%D8%A9%20%D8%A7%D9%84%D9%87%D9%84%D8%A7%D9%84%D9%8A%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/10_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%B2%D9%8A%D9%86%D8%A8_%D8%A8%D9%86%D8%AA_%D8%AE%D8%B2%D9%8A%D9%85%D8%A9.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
  "category": "sira",
  "station": "ميمونة بنت الحارث الهلالية رضي الله عنها",
  "ar": "ميمونة بنت الحارث الهلالية رضي الله عنها",
  "en": "Maymunah bint Al-Harith",
  "urls": [
    "https://archive.org/download/kamis-mothers/12%20%D9%85%D9%8A%D9%85%D9%88%D9%86%D8%A9%20%D8%A8%D9%86%D8%AA%20%D8%A7%D9%84%D8%AD%D8%A7%D8%B1%D8%AB%20%D8%A7%D9%84%D9%87%D9%84%D8%A7%D9%84%D9%8A%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7.mp3",
    "https://archive.org/download/ra788_yopmail_01/16%20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%20%D9%85%D9%8A%D9%85%D9%88%D9%86%D8%A9.mp3"
  ],
  "sira_sub": "sahabiyat"
},
{
    "category": "sira",
    "station": "فاطمة بنت رسول الله ﷺ",
    "ar": "فاطمة بنت رسول الله ﷺ",
    "en": "Fatima bint Muhammad",
    "urls": [
    "https://list.qurango.net/sahabah/fatemah.mp3",
    "https://archive.org/download/ra788_yopmail_01/17_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D9%81%D8%A7%D8%B7%D9%85%D8%A9_%D8%A8%D9%86%D8%AA_%D9%85%D8%AD%D9%85%D8%AF.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "صفية بنت عبد المطلب رضي الله عنها",
    "ar": "صفية بنت عبد المطلب رضي الله عنها",
    "en": "Safiyyah bint Abdul-Muttalib",
    "urls": [
    "https://list.qurango.net/sahabah/safeah.mp3",
    "https://archive.org/download/ra788_yopmail_01/19_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%B5%D9%81%D9%8A%D8%A9_%D8%A8%D9%86%D8%AA_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "حليمة السعدية رضي الله عنها",
    "ar": "حليمة السعدية رضي الله عنها",
    "en": "Halimah Al-Sadiyah",
    "urls": [
    "https://list.qurango.net/sahabah/halemah.mp3",
    "https://archive.org/download/ra788_yopmail_01/01%20%20%D8%AD%D9%84%D9%8A%D9%85%D8%A9%20%D8%A7%D9%84%D8%B3%D8%B9%D8%AF%D9%8A%D8%A9.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "نسيبة المازنية رضي الله عنها",
    "ar": "نسيبة المازنية رضي الله عنها",
    "en": "Nusaybah Al-Maziniyyah",
    "urls": [
    "https://list.qurango.net/sahabah/nasebah.mp3",
    "https://archive.org/download/ra788_yopmail_01/22_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D9%86%D8%B3%D9%8A%D8%A8%D8%A9_%D8%A7%D9%84%D9%85%D8%A7%D8%B2%D9%86%D9%8A%D8%A9.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "أسماء بنت أبي بكر رضي الله عنها",
    "ar": "أسماء بنت أبي بكر رضي الله عنها",
    "en": "Asma bint Abi Bakr",
    "urls": [
    "https://list.qurango.net/sahabah/asma.mp3",
    "https://archive.org/download/ra788_yopmail_01/21_%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA_%D8%A3%D8%B3%D9%85%D8%A7%D8%A1_%D8%A8%D9%86%D8%AA_%D8%A7%D8%A8%D9%8A.mp3"
  ],
    "sira_sub": "sahabiyat"
  },
{
    "category": "sira",
    "station": "الرميساء بنت ملحان رضي الله عنها",
    "ar": "الرميساء بنت ملحان رضي الله عنها",
    "en": "Rumaisa bint Milhan",
    "urls": [
    "https://list.qurango.net/sahabah/goaysa.mp3",
    "https://archive.org/download/ra788_yopmail_01/20%20%D8%A7%D9%84%D8%AB%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%D8%A7%D8%AA%20%20-%20%D8%A3%D9%85%20%D8%B3%D9%84%D9%8A%D9%85.mp3"
  ],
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
    "urls": [
      "https://archive.org/download/20250819_20250819_0824/%D8%A7%D9%82%D9%81%20%D8%A7%D9%86%D8%AA%D8%A8%D8%A7%D9%87%20%28%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%8A%29.mp3",
      "https://archive.org/download/20250819_20250819_0816/%D9%8A%D8%A7%20%D8%AA%D8%A7%D8%B1%D9%83%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20..%20%D9%84%D9%85%D8%A7%D8%B0%D8%A7%20%D9%84%D8%A7%20%D8%AA%D8%B5%D9%84%D9%8A%D8%9F%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8.mp3",
      "https://archive.org/download/20250819_20250819_0752/%D8%A3%D9%8A%D9%86%20%D9%86%D8%AD%D9%86%20%D9%85%D9%86%20%D9%87%D8%A4%D9%84%D8%A7%D8%A1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%EF%BD%9C%20%D9%85%D9%86%20%D8%A3%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%AE%D8%B7%D8%A8%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp3",
      "https://archive.org/download/20250819_20250819_0755/%D8%A3%D8%B1%D9%88%D8%B9%20%D8%AE%D8%B7%D8%A8%D8%A9%20%D8%B9%D9%86%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%81%D8%AC%D8%B1%F0%9F%96%8D.%20%D8%A7%D8%B3%D9%85%D8%B9%D9%87%D8%A7%20%D9%88%D9%84%D9%86%20%D8%AA%D9%86%D8%AF%D9%85%20%20...%F0%9F%96%8D%D9%83%D9%8A%D9%81%20%D8%A3%D8%B3%D8%AA%D9%8A.mp3",
      "https://archive.org/download/o_20250819/%E2%80%A2%20%D8%AE%D8%B7%D8%A8%D8%A9%20%D8%AA%D8%A8%D9%83%D9%8A%20%D8%A7%D9%84%D8%B9%D9%8A%D9%88%D9%86%20%5B%20%D9%87%D9%84%20%D8%B9%D9%84%D9%85%20%D8%AA%D8%A7%D8%B1%D9%83%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D9%85%D8%A7%D8%B0%D8%A7%20%D8%AA%D8%B1%D9%83%20%D8%9F%21%20%5D%20-%20%D8%A7%D9%84.mp3",
      "https://archive.org/download/20250819_20250819_0813/%D9%84%D8%A7%20%D8%AA%D8%AA%D8%B1%D9%83%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D8%B9%D8%A9%20%EF%BD%9C%20%D8%AF%D8%B1%D8%B1%20%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85%20%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A%20%EF%BD%9C%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%A8%D9%8A%20%D8%A7%D8%B3.mp3",
      "https://archive.org/download/20250819_20250819_0815/%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%20%D8%A7%D9%84%D8%B3%D8%A7%D8%A8%D8%B9%D8%A9%20%EF%BD%9C%20%D8%A7%D9%84%D8%BA%D9%81%D9%84%D8%A9%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20%EF%BD%9C%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1%20%D9%85%D8%AD%D9%85%D8%AF%20.mp3",
      'https://archive.org/download/0006_20231225/0003-%D8%A7%D9%84%D8%B7%D9%91%D9%8F%D9%85%D8%A3%D9%86%D9%8A%D9%86%D8%A9%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9.mp3',
      'https://archive.org/download/0006_20231225/0005-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85.mp3',
      'https://archive.org/download/0006_20231225/0156-%D8%B5%D9%81%D8%A9%20%D8%A7%D9%84%D9%88%D8%B6%D9%88%D8%A1%20%20.mp3',
      'https://archive.org/download/0006_20231225/0165-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D9%88%D8%B9%D9%90%D8%B8%D9%85%20%D8%B4%D8%A3%D9%86%D9%87%D8%A7%20%20.mp3',
      'https://archive.org/download/0006_20231225/0168-%D8%A5%D9%82%D8%A7%D9%85%D8%A9%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20.mp3',
      'https://archive.org/download/0006_20231225/0170-%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20.mp3',
      'https://archive.org/download/0006_20231225/0171-%D9%88%D8%AC%D9%88%D8%A8%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D9%88%D9%83%D9%81%D8%B1%D9%8F%20%D9%85%D9%86%20%D8%AA%D8%B1%D9%83%D9%87%D8%A7%20%20.mp3',
      'https://archive.org/download/0006_20231225/0172-%D8%B9%D9%90%D8%B8%D9%85%20%D8%B4%D8%A3%D9%86%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20.mp3',
      'https://archive.org/download/0006_20231225/0173-%D8%B5%D9%81%D8%A9%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%AA%D9%83%D8%A8%D9%8A%D8%B1%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%AA%D8%B3%D9%84%D9%8A%D9%85%20%20.mp3',
      'https://archive.org/download/005_20220929/002.mp3',
      'https://archive.org/download/005_20220929/072.mp3',
      'https://archive.org/download/161-khotab-moassera-almawso3a-alsawteyya-mp3-BY-ebn-baaz/155-.mp3',
      'https://archive.org/download/20250718_20250718_1224/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D9%84%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3',
      'https://archive.org/download/20250718_20250718_1236/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%B9%D9%84%D9%89%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%20%EF%B7%BA%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3',
      'https://archive.org/download/20251228_20251228_2119/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D9%87%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%EF%B7%BA.mp3',
      'https://archive.org/download/20251228_20251228_2238/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9_%D8%B9%D9%84%D9%89_%D8%A7%D9%84%D9%86%D8%A8%D9%8A%D8%A9.mp3',
      'https://archive.org/download/Dr-Mohammad-Arifi_Mawsoaa_uP_bY_mUSLEm/029--.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0035_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0036_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0038_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0052_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0067_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0087_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0113_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0122_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0124_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0140_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0149_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0150_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0170_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0187_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0212_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0219_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0221_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0223_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0232_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0241_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1289_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1317_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1336_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1345_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1361_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1373_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1375_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1397_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1403_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1406_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1412_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1414_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1417_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1418_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1427_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1482_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1491_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1497_.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%28108%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%28129%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%28141%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%283%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2841%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2843%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2844%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2851%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2853%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2861%29.mp3',
      'https://archive.org/download/Islamic_Tape-758_uP_bY_mUSLEm/049-_20_.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0002.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0012.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0017.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0019.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0025.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0026.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0029.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0037.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0039.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0045.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0060.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0069.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0072.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0080.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0115.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0120.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0140.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0141.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0160.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0165.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0166.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0169.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0173.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0185.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0187.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0188.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0189.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0191.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0227.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0253.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0267.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0274.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0289.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0310.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0315.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0338.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0360.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0362.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0363.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0385.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0388.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0401.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0408.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0420.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0424.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0430.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0448.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0449.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0455.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0467.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0476.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0485.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0502.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0507.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0516.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0546.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0548.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0559.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0574.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0601.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0608.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0612.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0617.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0630.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0645.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0672.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0674.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0699.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0715.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0722.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0723.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0731.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0733.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0745.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0748.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0753.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0763.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0769.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0771.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0782.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0792.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0256-03-.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0590-001-.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0594-005-.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0639-050-24.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0688-099-.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0928-25-25.mp3',
      'https://archive.org/download/Mohammad_Abd_El_Malikk_Ezogbi_Mawsoaa_Mp3_Up-By-MusleM/d_036.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/034-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/039-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/057-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/183-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/212-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/482-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/495-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/593-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/865-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/866-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/868-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/869-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/873--1.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/874--2.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/875--3.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/876--4.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/877--5.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/883--1.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/884--2.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/886-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/887-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/891-.mp3',
      'https://archive.org/download/Mos3ad-Anwar_up_by_ayoub-islam/006.mp3',
      'https://archive.org/download/Mos3ad-Anwar_up_by_ayoub-islam/040.mp3',
      'https://archive.org/download/Mos3ad-Anwar_up_by_ayoub-islam/043.mp3',
      'https://archive.org/download/Mos3ad-Anwar_up_by_ayoub-islam/093.mp3',
      'https://archive.org/download/Mos3ad-Anwar_up_by_ayoub-islam/219.mp3',
      'https://archive.org/download/Mp3-___-----MAWSO3AH-428-BY-MOHAMMAD-HASSAN/126-.mp3',
      'https://archive.org/download/Mp3-___-----MAWSO3AH-428-BY-MOHAMMAD-HASSAN/218-.mp3',
      'https://archive.org/download/Mp3-___-----MAWSO3AH-428-BY-MOHAMMAD-HASSAN/219-.mp3',
      'https://archive.org/download/Mp3-___-----MAWSO3AH-428-BY-MOHAMMAD-HASSAN/307-.mp3',
      'https://archive.org/download/Mustafa_Aadawi_Mawsoa-mp3/284.mp3',
      'https://archive.org/download/Safahat_mina_sira_Dr_Mohamad_Arifi_up-by-muslem/20.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/012_Kitab_Al-Salat_01.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/013_Kitab_Al-Salat_02.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/014_Kitab_Al-Salat_03.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/015_Kitab_Al-Salat_04.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/016_Kitab_Al-Salat_05.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/017_Kitab_Al-Salat_06.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/018_Kitab_Al-Salat_07.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/019_Kitab_Al-Salat_08.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/020_Kitab_Al-Salat_09.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/021_Kitab_Al-Salat_10.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/022_Kitab_Al-Salat_11.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/023_Kitab_Al-Salat_12.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/024_Kitab_Al-Salat_13.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/025_Kitab_Al-Salat_14.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/026_Kitab_Al-Salat_15.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/027_kitab_mawaqit_Al-Salat_01.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/028_kitab_mawaqit_Al-Salat_02.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/029_kitab_mawaqit_Al-Salat_03.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/030_kitab_mawaqit_Al-Salat_04.mp3',
      'https://archive.org/download/Sahih_Al-Bukhari_ibn-Baz/031_kitab_mawaqit_Al-Salat_05.mp3',
      'https://archive.org/download/Wagdy_Ghoneim_uP_bY_mUSLEm/032_uP_bY_mUSLEm.Ettounssi.mp3',
      'https://archive.org/download/Wagdy_Ghoneim_uP_bY_mUSLEm/033_uP_bY_mUSLEm.Ettounssi.mp3',
      'https://archive.org/download/Wagdy_Ghoneim_uP_bY_mUSLEm/078_uP_bY_mUSLEm.Ettounssi.mp3',
      'https://archive.org/download/Wagdy_Ghoneim_uP_bY_mUSLEm/105_uP_bY_mUSLEm.Ettounssi.mp3',
      'https://archive.org/download/islami-109_202309/%D8%A5%D8%B5%D9%84%D8%A7%D8%AD%20%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%89.mp3',
      'https://archive.org/download/islami-109_202309/%D8%A7%D9%84%D8%AE%D8%B4%D9%88%D8%B9%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%85%D9%8A%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%89.mp3',
      'https://archive.org/download/kalrashed/138.mp3',
      'https://archive.org/download/kalrashed/14.mp3',
      'https://archive.org/download/kalrashed/175.mp3',
      'https://archive.org/download/kalrashed/192.mp3',
      'https://archive.org/download/kalrashed/78.mp3',
      'https://archive.org/download/kalrashed/asalat.mp3',
      'https://archive.org/download/memo-ta3rifoon_201703/08.%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9%2008%20%D8%A7%D9%84%D8%B5%D8%B9%D9%88%D8%AF%20%D9%84%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%D8%AD%D9%89%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%D8%A7%D9%84%D9%85%D9%8A%D9%84%D8%A7%D8%AF%20%D8%A7%D9%84%D8%B9%D8%B0%D8%B1%D8%A7%D9%88%D9%8A%20%D8%A7%D9%84%D8%B3%D8%AC%D9%88%D8%AF.mp3',
      'https://archive.org/download/mp3_____----MAWSO3AH______497-BY-MOHAMMAD---YA3QOOB/076-.mp3',
      'https://archive.org/download/mp3_____----MAWSO3AH______497-BY-MOHAMMAD---YA3QOOB/264-.mp3',
      'https://archive.org/download/mp3_____----MAWSO3AH______497-BY-MOHAMMAD---YA3QOOB/382-.mp3',
 ]
  },
{
    "category": "mix",
    "station": "الزكاة",
    "ar": "الزكاة",
    "en": "Zakat",
    "mix_sub": "pillars",
    "urls": [
      "https://archive.org/download/media-way2Allah-2188/ahkam_alzkaa_2-9.mp3",
      "https://archive.org/download/mohammad-hassaan-155-khotab-moassera-almawso3a-alsawteyya-mp3/090-_uP_bY_mUSLEm.mp3",
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/029_Kitab_Al-Zakat_01.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/030_Kitab_Al-Zakat_02.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/031_Kitab_Al-Zakat_03.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/032_Kitab_Al-Zakat_04.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/033_Kitab_Al-Zakat_05.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/034_Kitab_Al-Zakat_06.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/035_Kitab_Al-Zakat_07.mp3',
      'https://archive.org/download/Bologh_Al-Maram_Ibn_Baz/036_Kitab_Al-Zakat_08.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0011_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0022_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0044_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0046_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0063_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0064_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0068_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0074_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0075_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0076_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0077_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0078_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0079_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0086_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0088_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0091_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0100_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_01_/0250_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1381_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1454_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1455_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1457_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1459_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1460_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1461_.mp3',
      'https://archive.org/download/Fatawa_Jami3_al-Kabir_Ibn-Baz_06_/1483_.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%285%29.mp3',
      'https://archive.org/download/FawaidMontakatMinMokhtassarZadMaad119/fawaid%20montakat%20min%20mokhtassar%20zad%20maad%20%2860%29.mp3',
      'https://archive.org/download/Hadith_Ahkaam/087-%20%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%2001.mp3',
      'https://archive.org/download/Hadith_Ahkaam/088-%20%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%2002.mp3',
      'https://archive.org/download/Hadith_Ahkaam/089-%20%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%2003.mp3',
      'https://archive.org/download/Hadith_Ahkaam/090-%20%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%2004.mp3',
      'https://archive.org/download/Hadith_Ahkaam/091-%20%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%2005.mp3',
      'https://archive.org/download/Hadith_Ahkaam/092-%20%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D8%B1%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%2006.mp3',
      'https://archive.org/download/Islamic_Tape-758_uP_bY_mUSLEm/018--1.mp3',
      'https://archive.org/download/Islamic_Tape-758_uP_bY_mUSLEm/019--2.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0055.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0058.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0108.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0161.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0265.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0319.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0350.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0389.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0462.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0473.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0622.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0624.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0704.mp3',
      'https://archive.org/download/Kanz_Tamin_1/0786.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0522-27-27.mp3',
      'https://archive.org/download/Mawsoa_Saleh-Mghamsi-mp3/0929-26-26.mp3',
      'https://archive.org/download/Mohammad_Abd_El_Malikk_Ezogbi_Mawsoaa_Mp3_Up-By-MusleM/way7k_ya_tark_alzakah.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/032-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/319-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/415-.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/852--1.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/853--2.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/854--3.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/855--4.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/856--5.mp3',
      'https://archive.org/download/Mohammed_saleh_munajjid_mp3/857--6.mp3',
      'https://archive.org/download/Mos3ad-Anwar_up_by_ayoub-islam/012.mp3',
      'https://archive.org/download/Mustafa_Aadawi_Mawsoa-mp3/144-.mp3',
      'https://archive.org/download/durrar_khudair/168.%D8%B2%D9%83%D8%A7%D8%A9%20%D8%A7%D9%84%D9%81%D8%B7%D8%B1%20-%20%D9%85%D8%B9%D8%A7%D9%84%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AF.%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85%20%D8%A7%D9%84%D8%AE%D8%B6%D9%8A%D8%B1_2.mp3',
      'https://archive.org/download/durrar_khudair/235.%D8%A7%D9%84%D8%AA%D8%B3%D8%A7%D9%87%D9%84%20%D9%81%D9%8A%20%D8%A3%D8%AF%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20-%20%D9%81%D8%B6%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AF.%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85%20%D8%A7%D9%84%D8%AE%D8%B6%D9%8A%D8%B1%20._2.mp3',
      'https://archive.org/download/durrar_khudair/287.%D8%A7%D9%84%D8%AC%D9%85%D8%B9%20%D8%A8%D9%8A%D9%86%20%D8%A5%D8%AB%D8%A8%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AD%D9%82%20%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D8%A7%D9%84%20%D8%B3%D9%88%D9%89%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20%D9%88%D8%A8%D9%8A%D9%86%20%D9%86%D9%81%D9%8A%D9%87%20-%20%D9%81%D8%B6%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AF.%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85%20%D8%A7%D9%84%D8%AE%D8%B6%D9%8A%D8%B1%20..mp3',
      'https://archive.org/download/naqsh_202509/043%20-%20%D8%A7%D9%84%D8%B9%D9%8A%D8%AF%20%D8%A3%D9%82%D8%A8%D9%84%20%D9%88%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20%D9%81%D8%B1%D9%8A%D8%B6%D8%A9.mp3',
      'https://archive.org/download/naqsh_202509/066%20-%20%D8%AD%D9%8A%D9%88%D8%A7%20%D8%A3%D9%86%D8%A7%D8%B3%D8%A7%20%D8%B2%D9%83%D8%A7%D8%A9%20%D8%A7%D9%84%D9%81%D8%B7%D8%B1%20%D8%AA%D8%B4%D8%BA%D9%84%D9%87%D9%85.mp3',
      'https://archive.org/download/naqsh_202509/068%20-%20%D8%AE%D8%AA%D8%A7%D9%85%20%D8%A7%D9%84%D8%B5%D9%88%D9%85%20%D8%A5%D8%AE%D8%B1%D8%A7%D8%AC%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9.mp3',
 ]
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
    urls: [
    "https://archive.org/download/ssst..-witter.com-1729262797481/ssst%D8%A7%D9%84%D8%B3%D9%86%D9%88%D8%A7%D8%B1..%20witter.com_1729262797481.mp3",
    "https://archive.org/download/ssstwitt..-1729263194040/ssstwitt%D8%A7%D9%84%D8%B3%D9%86%D9%88%D8%A7%D8%B1..%20%D8%A7%D8%B1%D8%AC%D8%B9%20%D8%A7%D9%84%D9%8A%D9%87%D9%85%20_1729263194040.mp3",
    "https://archive.org/download/20250604_20250604_1941/%D9%88%D8%B3%D9%86%D8%A3%D8%AA%D9%8A%D9%83%D9%85%20%D8%A8%D8%A7%D8%B0%D9%86%20%D8%A7%D9%84%D9%84%D9%87.mp3",
    "https://archive.org/download/osama-awaad/Osama%20Awaad%20-%20%D8%A2%D8%AE%D8%B1%20%D9%83%D9%84%D9%85%D8%A7%D8%AA%20%20%D9%8A%D8%AD%D9%8A%D9%8A_%D8%A7%D9%84%D8%B3%D9%86%D9%88%D8%A7%D8%B1%20%EF%BC%9A%20%D8%AD%D9%8A%D9%86%20%D9%86%D9%8F%D9%82%D8%AA%D9%84%20%D9%81%D9%8A%20%D8%B3%D8%A8%D9%8A%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20.mp3",
    "https://archive.org/download/20250705_20250705_2051/-%20%D8%A3%D8%AE%D9%89%20%D8%B5%D8%A7%D9%86%D8%B9%20%D8%A7%D9%84%D9%85%D8%AC%D8%AF%20%D9%87%D8%A7%20%D9%82%D8%AF%20%D8%B1%D8%A8%D8%AD%D8%AA%D8%A7%D9%87%D9%86%D9%8A%D9%83%20%D9%8A%D8%A7%20%D9%81%D8%AE%D8%B1%D9%86%D8%A7%20%D9%85%D9%86%20%D8%AC%D8%AF%D9%8A%D8%AF%D9%88%D9%84%D9%8A%D8%AF%20%D9%82%D9%86%D8%AF%D9%8A%D9%84.mp3"
],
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
    urls: [
    "https://archive.org/download/20251229_20251229_2007/%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D9%87.mp3",
    "https://archive.org/download/20251229_20251229_2015/%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D9%87%20%D8%A7%D9%86%D8%AA%D9%85%20%D8%AE%D8%B5%D9%88%D9%85%D9%86%D8%A7.mp3",
    "https://archive.org/download/20251230_20251230_2007/%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D9%87%20%D8%A7%D8%A8%D8%B1%D8%B2%20%D8%A7%D9%84%D8%AA%D8%B5%D8%B1%D9%8A%D8%AD%D8%A7%D8%AA.mp3",
    "https://archive.org/download/3_20251229_20251229_2033/3%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/2_20251229_20251229_2037/2%20%D8%A7%D8%A8%20%D9%88%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/20251229_20251229_2038/%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9%20%D8%A7%D8%B4%D9%87%D8%B1%20%D8%B9%D8%A8%D8%A7%D8%B1%D8%A7%D8%AA%D9%87.mp3",
    "https://archive.org/download/4_20251229_20251229_2040/4%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/5_20251229_20251229/5%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/6_20251229_20251229/6%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/7_20251229_202512/7%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/8_20251229/8%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3",
    "https://archive.org/download/9_20251229_202512/9%20%D8%A7%D8%A8%D9%88%20%D8%B9%D8%A8%D9%8A%D8%AF%D8%A9.mp3"
],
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
    urls: [
    "https://archive.org/download/20240309_20240309_1714/011%20%20%D9%88%D8%A3%D8%AE%D9%8A%D8%B1%D8%A7%20%D8%A7%D9%84%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D8%A7%D9%84%D9%84%D9%8A%20%D8%B9%D8%B4%D9%86%D8%A7%20%D8%B3%D9%86%D9%8A%D9%86%20%D9%86%D8%B3%D9%85%D8%B9%D9%87%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A5%D8%B0%D8%A7%D8%B9%D8%A9%20%D8%A8%D9%86%D8%B4%D9%88%D9%81%D9%87%20%D8%B5%D9%88%D8%AA%20%D9%88%D8%B5%D9%88%D8%B1%D8%A9%20%D9%84%D8%A3%D9%88%D9%84%20%D9%85%D8%B1%D8%A9%20%D9%84%D8%BA%D8%A9%20%D8%A7%D9%84%D9%83%D9%84%D8%A7%D9%85%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A.mp3",
    "https://archive.org/download/20240309_20240309_1714/002%20%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%89%20%D9%83%D8%A7%D9%85%D9%84%D9%87.mp3",
    "https://archive.org/download/20240309_20240309_1714/007%20%20%D9%85%D8%AC%D9%85%D9%88%D8%B9%D9%87%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D9%85%D8%AE%D8%AA%D8%A7%D8%B1%D8%A9%20%D9%86%D8%A7%D8%AF%D8%B1%D8%A9%20%D8%AC%D8%AF%D8%A7%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%89.mp3",
    "https://archive.org/download/20240309_20240309_1714/008%20%20%D9%85%D9%88%D9%84%D8%A7%D9%8A%20%D8%A5%D9%86%D9%8A%20%D8%A8%D8%A8%D8%A7%D8%A8%D9%83%20%D9%82%D8%AF%20%D8%A8%D8%B3%D8%B7%D8%AA%20%D9%8A%D8%AF%D9%8A%20%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%89.mp3",
      "https://archive.org/download/naqshabandi_adaook/mix_41m37s%20%28audio-joiner.com%29.mp3",
      "https://archive.org/download/ashraq-el-masoom/Ashraq%20El%20Masoom.mp3",
      "https://archive.org/download/aqol-omaty/Aqol%20Omaty.mp3",
      "https://archive.org/download/Sheikh-Sayed-Al-Naqshbandi-Ibtihalat/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%89%20%20%20%20%D8%B9%D9%8A%D8%AF%D9%88%D8%A7%20%D8%B9%D9%84%D9%8A%D8%A7%20%D8%A7%D9%84%D9%88%D8%B5%D8%A7%D9%84%20_%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D9%8A%D8%A7%201958%20%D9%85.mp3",
      "https://archive.org/download/Sheikh-Sayed-Al-Naqshbandi-Ibtihalat/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%89%20%20%20%D8%AC%D9%84%D8%B3%D9%87%20%D8%AE%D8%A7%D8%B5%D8%A9%20%D9%86%D8%A7%D8%AF%D8%B1%D8%A9%20%D8%AC%D8%AF%D8%A7%D9%8B%20%D9%85%D9%86%20%D9%85%D9%86%D8%B2%D9%84%D9%87%20%D8%A8%D9%80%D9%90%20%D8%B7%D9%86%D8%B7%D8%A7%20..%20%D9%81%D8%AA%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B3%D8%A8%D8%B9%D9%8A%D9%86%D9%8A%D8%A7%D8%AA%20%20%20%D8%AD%D8%B5%D8%B1%D9%8A%D9%8B%D8%A7%20%D9%84%D8%A3%D9%88%D9%84%20%D9%85%D8%B1%D8%A9.mp3",
      "https://archive.org/download/Sheikh-Sayed-Al-Naqshbandi-Ibtihalat/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%90%20%D8%B9%D9%84%D9%89%20%D8%B3%D9%8A%D8%AF%D9%86%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%20%2B%20%D9%86%D8%B3%D8%A8%20%D8%B4%D8%B1%D9%8A%D9%81%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A%20%20%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A7%D8%AD%D9%85%D8%AF%D9%89%20%D8%A8%D9%80%20%D8%B7%D9%86%D8%B7%D8%A7.mp3",
      "https://archive.org/download/Naqshbandii/01%20-%20%D9%85%D9%88%D9%84%D8%A7%D9%8A.mp3",
      "https://archive.org/download/Naqshbandii/05%20-%20%D8%B1%D8%A8%D8%A7%D9%87%20%D8%A7%D8%B1%D9%81%D8%B9%20%D9%85%D9%82%D8%AA%D9%83%20%D8%B9%D9%86%D8%A7.mp3",
      "https://archive.org/download/Naqshbandii/14%20-%20%D8%B1%D8%A8%D9%86%D8%A7.mp3",
      "https://archive.org/download/naqsh_202509/001%20-%20%D8%A3%D8%AA%D9%8A%D8%AA%20%D8%A5%D9%84%D9%8A%D9%83%20%D9%8A%D8%A7%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%AF.mp3",
      "https://archive.org/download/ibtihalat-na9shbandi/%D8%AA%D8%A8%D8%AA%D9%84%D8%AA%20%D9%85%D8%B4%D8%AA%D8%A7%D9%82%D8%A7.mp3",
      "https://archive.org/download/20230916_20230916_1551/003%20%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D9%86%D8%A7%D8%AF%D8%B1%D8%A9%20%D8%AC%D8%AF%D8%A7%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A%20%D9%85%D9%86%20%D8%B3%D8%A7%D8%AD%D8%A9%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%D8%A9%20%D8%B2%D9%8A%D9%86%D8%A8%20%D8%A8%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%20%D8%B9%D8%A7%D9%85%201964%D9%85%D8%A8%D8%B5%D9%88%D8%AA%20%D8%B1%D8%A7%D8%A6%D8%B9%20%D9%88%D8%AC%D9%85%D9%8A%D9%84.mp3"
    ],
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
    urls: [
    "https://archive.org/download/0-_-tiko-_-0_att_201608/%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1%20%D9%8A%D8%A7%20%D9%85%D8%A7%D9%84%D9%83%20%D8%A7%D9%84%D9%85%D9%84%D9%83.mp3",
    "https://archive.org/download/1-4-2015_362/mp3.ogg",
    "https://archive.org/download/0-_-tiko-_-0_att_20160219_0131/%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%82%D8%B7%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D9%86%D8%AF%D9%89%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3",
      "https://archive.org/download/tubar/tubar.mp3",
      "https://archive.org/download/20230313_20230313_0257/%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3",
      "https://archive.org/download/nasr_el_din_tobar_ya_ragaa_altaaebin/mix_52m27s%20%28audio-joiner.com%29.mp3",
      "https://archive.org/download/Dfawzeetobar/ebthal-tobar-glalmonady.mp3",
      "https://archive.org/download/Dfawzeetobar/ebthal-tobar-yabar2elkwn.mp3",
      "https://archive.org/download/Dfawzeetobar/ebthal-tobarzmzm2.mp3",
      "https://archive.org/download/Dfawzeetobar/tobar-sbhank.mp3",
      "https://archive.org/download/Dfawzeetobar/tobar_hoa-allah.mp3",
      "https://archive.org/download/CheikhTubarEgypte_4/SadukO3dih_tcm6-1139960.mp3",
      "https://archive.org/download/tubar_201407/tubar.mp3",
      "https://archive.org/download/20230916_20230916_0316/002%20%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%8A%D8%A7%20%D9%85%D9%86%20%D8%A2%D9%85%D9%86%D8%AA%20%D9%8A%D9%88%D9%86%D8%B3%20%D9%81%D9%89%20%D8%A8%D8%B7%D9%86%20%D8%A7%D9%84%D8%AD%D9%88%D8%AA%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3",
      "https://archive.org/download/20251201_20251201_0114/%D8%AD%D9%85%D8%AF%D8%A7%20%D8%A5%D9%84%D9%8A%D9%83%20..%20%D9%85%D9%86%20%D8%A7%D8%B1%D9%88%D8%B9%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1%20..%20%D9%83%D8%A7%D9%85%D9%84%20%D9%84%D8%A3%D9%88%D9%84%20%D9%85%D8%B1%D8%A9%20%D9%88%D8%A8%D8%A3%D8%B9%D9%84%D9%89%20%D8%AC%D9%88%D8%AF%D8%A9.mp3",
      "https://archive.org/download/20251201_20251201_0114/%D9%81%D9%89%20%D8%A7%D9%84%D8%A7%D8%B1%D8%B6%20%D8%A7%D9%86%D8%AA%20%D9%88%D9%81%D9%89%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%D8%A7%D9%84%D9%87-%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1%20%D8%B1%D8%AD%D9%85%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20-%20%D9%81%D8%B0%D9%83%D8%B1.mp3",
      "https://archive.org/download/20251201_20251201_0114/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%B0%D8%A7%D8%AA%D9%83%20%D9%8A%D8%A7%D9%85%D9%86%20%D9%84%D8%A7%D8%B4%D8%A8%D9%8A%D9%87%20%D9%84%D9%87%20%D9%84%D9%84%D9%85%D8%A8%D8%AA%D9%87%D9%84%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1%20%D9%88%D9%84%D9%82%D8%B7%D8%A7%D8%AA%20%D9%85%D9%86%20%D8%A8%D8%AF%D8%A7%D8%A6%D8%B9%20%D8%A7%D9%84%D8%AE%D9%84%D9%82.mp3",
      "https://archive.org/download/20230916_20230916_0316/003%20%20%D8%A7%D9%84%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A7%D8%A8%D9%83%D9%8A%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%85%D8%B9%D9%8A%D9%86%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1%20-%20%D8%AE%D8%B4%D9%88%D8%B9%20%D9%88%D8%A7%D8%AD%D8%B3%D8%A7%D8%B3%20%D8%B9%D8%A7%D9%84%D9%8A.mp3",
      "https://archive.org/download/20230916_20230916_0316/008%20%20%D9%8A%D8%A7%20%D9%85%D8%A4%D9%86%D8%B3%D9%8A%20%D9%81%D9%8A%20%D9%88%D8%AD%D8%AF%D8%AA%D9%8A%20%D9%8A%D8%A7%20%D9%85%D9%86%D9%82%D8%B0%D9%8A%20%D9%81%D9%8A%20%D8%B4%D8%AF%D8%AA%D9%8A%20_.%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3"
    ],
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
    urls: [
    "https://archive.org/download/0-_-tiko-_-0_att_20160220_0114/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%D9%8A%20%D9%84%D9%84%D9%87%D8%AF%D9%89%20%D9%8A%D9%87%D8%AF%D9%8A%D9%86%D9%8A.mp3",
    "https://archive.org/download/1994..YouTube/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20-%20%D8%A7%D9%84%D9%86%D9%88%D8%B1%20-%20%D8%AA%D8%B3%D8%AC%D9%8A%D9%84%20%D8%AE%D8%A7%D8%B1%D8%AC%D9%8A%20%D8%B1%D8%A7%D8%A6%D8%B9%20%D8%AC%D8%AF%D9%8B%D8%A7%20%D8%AC%D8%AF%D9%8B%D8%A7%201994%20%D9%85%20..%20%D8%AD%D8%B5%D8%B1%D9%8A%D9%8B%D8%A7%20-%20YouTube.mp3",
      "https://archive.org/download/3emran_20250909/01%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A8%D9%8A.mp3",
      "https://archive.org/download/3emran_20250909/02%20%D8%A5%D9%86%20%D9%8A%D9%83%D9%86%20%D8%B0%D9%86%D8%A8%D9%8A%20%D8%B9%D8%B8%D9%8A%D9%85%D8%A7.mp3",
      "https://archive.org/download/3emran_20250909/03%20%D8%A3%D8%B3%D9%84%D9%85%D8%AA%20%D9%88%D8%AC%D9%87%D9%8A.mp3",
      "https://archive.org/download/3emran_20250909/04%20%D8%A7%D9%84%D9%82%D9%84%D8%A8%20%D9%81%D9%8A%20%D8%B3%D8%A7%D8%AD%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%A8.mp3",
      "https://archive.org/download/3emran_20250909/08%20%D8%A7%D9%84%D9%86%D9%88%D8%B1%20%D8%A3%D8%B4%D8%B1%D9%82%20%D9%81%D9%8A%20%D8%A7%D9%84%D9%88%D8%AC%D9%88%D8%AF.mp3",
      "https://archive.org/download/3emran_20250909/13%20%D8%A3%D9%86%D8%A7%20%D9%8A%D8%A7%20%D8%A5%D9%84%D9%87%D9%8A%20%D9%85%D8%A7%20%D8%B9%D8%A8%D8%AF%D8%AA%20%D8%B3%D9%88%D8%A7%D9%83.mp3",
      "https://archive.org/download/3emran_20250909/21%20%D9%82%D8%B5%D8%AF%D8%AA%20%D8%A8%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B1%D8%AC%D8%A7.mp3",
      "https://archive.org/download/3emran_20250909/28%20%D9%88%D9%8F%D9%84%D8%AF%20%D8%A7%D8%A8%D9%86%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%84%D9%87.mp3",
      "https://archive.org/download/3mran4/3mran4.mp3",
      "https://archive.org/download/3mran4/3mran-ebthal_esra2.mp3",
      "https://archive.org/download/moharram1965_gmail_20180211/%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%D9%8A%D8%A8%D8%AF%D8%B9%20%D8%A8%D8%AD%D8%B6%D9%88%D8%B1%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D9%88%D9%87%D8%A7%D8%A8%20-%20%D9%8A%D8%A7%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%83%D9%88%D9%86%D9%8A%D9%8A%D9%86.mp3",
      "https://archive.org/download/moharram1965_gmail_20180211/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%D9%81%D9%8A%20%D9%85%D9%88%D8%A7%D9%84%20%D9%8A%D8%A7%20%D9%85%D9%86%20%D9%87%D9%88%D8%A7%D9%87%20%D9%82%D9%85%D8%A9%20%D8%A7%D9%84%D8%B3%D9%84%D8%B7%D9%86%D8%A9.mp3",
      "https://archive.org/download/20251201_20251201_0114/15-%20%D9%81%D9%89%20%D9%84%D9%8A%D9%84%D8%A9%20%D9%87%D8%B2%D8%AA%20%D8%A7%D9%84%D8%AF%D9%86%D9%8A%D8%A7%20%D8%B9%D8%AC%D8%A7%D8%A6%D8%A8%D9%87%D8%A7%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%D8%AC%D9%88%D8%AF%D8%A9%20%D8%B9%D8%A7%D9%84%D9%8A%D8%A9%20HD.mp3"
    ],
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
    urls: [
    "https://archive.org/download/20260102_20260102_0931/%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D8%B1%D8%A7%D9%85%D9%89.mp3",
    "https://archive.org/download/20260102_20260102_0931/%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%8A%D9%83%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B1%D8%A7%D9%85%D9%89.mp3",
    "https://archive.org/download/20250512_20250512_1243/%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%AF%20%D8%B1%D8%A7%D9%85%D9%89%20%D8%B9%D8%A7%D8%AF%D9%84%20%D8%A7%D9%84%D8%B1%D9%81%D8%A7%D8%B9%D9%89.m4a",
    "https://archive.org/download/20251028_20251028_0913/%D9%82%D9%84%D8%A8%D9%89%20%D9%81%D9%89%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9.mp3",
    "https://archive.org/download/20250512_20250512_1303/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84%D9%89%20%D8%B9%D9%84%D9%8A%D9%87.mp3",
    "https://archive.org/download/20250512_20250512_1310/%D9%8A%D8%A7%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86.mp3",
    "https://archive.org/download/20250512_20250512_1258/%D8%A7%D9%84%D9%85%D8%B3%D9%83.mp3"
],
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
    urls: [
    "https://archive.org/download/2021_20250823/%D9%84%D8%A7%20%D8%AA%D8%AE%D8%A8%D8%B1%20%D8%A7%D9%84%D9%86%D8%A7%D8%B3%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85%20%EF%BD%9C%202021.mp3",
    "https://archive.org/download/20250823_20250823_0900/%D8%AC%D9%81%D8%A7%D8%A1%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/enni-dhakartuka-abdulaziz-al-tuyem/%D8%A5%D9%86%D9%8A%20%D8%B0%D9%83%D8%B1%D8%AA%D9%83%20-%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85%20%EF%BD%9C%20Enni%20Dhakartuka%20-%20Abdulaziz%20Al%20Tuyem.mp3",
    "https://archive.org/download/20250823_20250823_0906/%D9%82%D8%A7%D9%81%D9%84%D8%A9%20%D9%85%D9%86%20%D9%86%D9%88%D8%B1%20%20%EF%BD%9C%20%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/cover_20250823/%28%20Cover%20%29%D9%8A%D8%A7%20%D8%AE%D9%8A%D8%B1%20%D8%A7%D9%84%D8%AE%D9%84%D9%82%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0910/%D8%AF%D9%81%D8%A1%20%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0912/%D8%A3%D9%85%D8%A7%D9%87%20%D9%8A%D8%A7%20%D8%B9%D9%8A%D9%88%D9%86%D9%8A%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/cover_20250823_0913/%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85%20%EF%BD%9C%20COVER%20%E2%9C%A8%20%28%20%D9%85%D9%80%D9%88%D9%84%D8%A7%D9%8A%20%29.mp3",
    "https://archive.org/download/i-rohmak/%D8%B1%D8%AD%D9%85%D8%A7%D9%83%20I%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85%20ROHMAK%20%EF%BD%9C%20%D9%85%D9%8F%D8%AA%D9%8E%D8%B1%D8%AC%D9%85%20%E2%9C%92%EF%B8%8F.mp3",
    "https://archive.org/download/20250823_20250823_0917/%D9%81%D9%80%D9%80%D8%A7%D8%B6%20%D8%A7%D9%84%D8%AD%D9%86%D9%80%D9%8A%D9%86%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0925/%D8%A8%D9%8E%D9%88%D8%AD%D9%8F%20%D9%85%D8%B4%D8%AA%D8%A7%D9%82%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/cover_20250823_0927/_%E2%9C%A8%20COVER%20%28%20%D9%82%D8%B5%D9%8A%D8%AF%D8%A9%20%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%29%20%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0929/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9%20%EF%BD%9C%20%D9%86%D8%BA%D9%85%D8%A7%D8%AA%20%D8%A7%D9%86%D8%AA%D8%B8%D8%A7%D8%B1%F0%9F%93%B1%F0%9F%8E%B6.mp3",
    "https://archive.org/download/20250823_20250823_0931/%D9%8A%D8%A7%20%D8%B3%D8%A7%D8%A6%D9%84%D9%8A%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0933/%D8%A8%D9%88%D8%AD%20%D8%A2%D9%8A%D8%A9%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0934/%D9%84%D8%A7%20%D8%AA%D8%AE%D9%81%20%D9%85%D8%A7%D9%81%D8%B9%D9%84%D8%AA%20%D8%A8%D9%83%20%D8%A7%D9%84%D8%A3%D8%B4%D9%88%D8%A7%D9%82%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0936/%D8%A3%D9%8A%D8%A7%20%D8%A3%D9%87%D9%84%20%D8%A7%D9%84%D9%88%D9%81%D8%A7%D8%A1%20%D9%88%D8%A7%D9%84%D8%AD%D9%85%D8%AF%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0937/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0940/%D9%84%D8%A7%D8%AA%D8%AE%D8%A8%D8%B1%20%D8%A7%D9%84%D9%86%D8%A7%D8%B3%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0941/%D8%A8%D9%87%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B3%D9%86%D8%A7%D8%A1%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0943/%D9%82%D9%84%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B0%D9%8A%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0945/%D9%82%D8%B5%D9%8A%D8%AF%D8%A9%20%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A8%D9%86%20%D8%B9%D9%81%D8%A7%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0950/%D9%8A%D8%A7%D8%B1%D8%AD%D9%85%D8%A9%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0952/%D9%8A%D8%A7%20%D8%A3%D9%85%D9%8A%20%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0953/%28%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%29%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0955/%D8%AE%D8%B0%20%D9%85%D8%A7%20%D8%B5%D9%81%D9%89%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0957/%D9%85%D9%86%20%D8%B4%D8%A7%D8%B7%D8%A6%20%D8%A7%D9%84%D8%AD%D8%B2%D9%86%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0959/%D9%87%D9%85%D9%88%D9%85%20%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_1001/%D8%B1%D8%A3%D9%8A%D8%AA%20%D8%A7%D9%84%D8%B0%D9%86%D9%88%D8%A8%20-%20%D8%A3%D8%A8%D9%83%D9%8A%20%D8%B9%D9%84%D9%89%20%D8%B4%D8%A7%D9%85%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0904/%D8%A5%D9%86%D9%8A%20%D8%B0%D9%83%D8%B1%D8%AA%D9%83%20%EF%BD%9C%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B3%20%E2%A7%B8%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/20250823_20250823_0948/%D8%A5%D9%86%D9%8A%20%D8%B0%D9%83%D8%B1%D8%AA%D9%83%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3"
],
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
    urls: [
        "https://archive.org/download/20260725_20260725_1928/%D8%A7%D9%84%D9%84%D9%87%20%20%D9%8A%D8%B9%D9%84%D9%85%20%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A7%D9%84%D8%B1%D8%A7%D8%B4%D8%AF.mp3",
        "https://archive.org/download/s0_20260725/s0.mp3",
        "https://archive.org/download/20260725_20260725_1942/%D8%A7%D9%85%D9%8A%20%D9%81%D8%AF%D8%A7%D9%83%20%D8%B1%D9%88%D8%AD%D9%8A%20%D8%A7%D9%84%D8%AC%D8%B1%D9%88%D8%AD.mp3",
        "https://archive.org/download/20260725_1127/%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B3%20%D8%A7%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A%20.mp3",
        "https://archive.org/download/20260725_20260725_1946/%D9%8A%D8%A7%D9%86%D9%81%D8%B3%20%D8%A7%D9%86%20%D9%84%D9%85.mp3"
    ],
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
  "urls": [
    "https://archive.org/download/mix-18m-41s/%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%20mix_18m41s.mp3",
    "https://archive.org/download/mix-16m-55s/%D8%A5%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%AA%D9%87%20%D9%8A%D8%B5%D9%84%D9%88%D9%86%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20mix_16m55s%20.mp3"
  ]
},
{
  "category": "Quran",
  "station": "آيات",
  "ar": "آيات - تلاوات مختارة",
  "en": "Ayat - Selected Recitations",
  "urls": [
    "https://archive.org/download/20250602_20250602_1854/%D9%85%D9%82%D8%B7%D8%B9%20%D8%AE%D8%A7%D8%B4%D8%B9%20%20%D8%AA%D8%B3%D9%85%D8%B9%D9%87%20%D9%83%D8%A3%D9%86%D9%83%20%D8%AA%D8%B7%D9%8A%D8%B1%20%D9%81%D9%89%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D8%A1%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B1%D9%81%D8%B9%D8%AA.mp3",
    "https://archive.org/download/12-18_202506/%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20-%20%D8%A7%D9%84%D8%A2%D9%8A%D8%A9%20%5B12%20-%2018%5D.mp3",
    "https://archive.org/download/138-147-by-alijaber.net/%E2%96%B6%20%D8%A7%D9%84%D8%A2%D9%8A%D8%A7%D8%AA%20138%20-%20147%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20by%20alijaber.net.mp3",
    "https://archive.org/download/320-kbps_20250602/-%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A%20%D8%A3%D9%85%D9%8A%D8%B1%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%20%D9%8A%D8%B2%D9%84%D8%B2%D9%84%20%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8%20%D8%A8%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D9%86%20%D8%A3%D8%AC%D9%85%D9%84%20%D8%AA%D9%84%D8%A7%D9%88%D8%A7%D8%AA%D9%87%20%D8%A7%D9%84%D8%AE%D8%A7%D8%B4%D8%B9%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D8%AB%D8%B1%D8%A9%20%28320%20kbps%29.mp3",
    "https://archive.org/download/33_20250602_202506/33%20%20%40%20%D9%85%D8%A7%20%D8%AA%D8%B3%D9%8A%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%AD%D8%B2%D8%A7%D8%A8%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3",
    "https://archive.org/download/videoplayback_20250909_1939/videoplayback.m4a",
    "https://f.top4top.io/m_36266pn1h1.mp3",
    "https://archive.org/download/20260517_20260517_1244/%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AD%D9%84%20.mp3",
    "https://archive.org/download/youtube_20250930/%D8%A5%D9%90%D9%86%D9%91%D9%8E%D8%A7%20%D8%A3%D9%8E%D8%B1%D9%92%D8%B3%D9%8E%D9%84%D9%92%D9%86%D9%8E%D8%A7%20%D9%86%D9%8F%D9%88%D8%AD%D9%8B%D8%A7%20%D8%A5%D9%90%D9%84%D9%8E%D9%89%D9%B0%20%D9%82%D9%8E%D9%88%D9%92%D9%85%D9%90%D9%87%D9%90%20%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%87%D8%A7%D8%AF%D8%A6%D9%87%20-%20%D8%A7%D9%8A%D8%A7%D8%AA%20_%20%D8%A8%D9%8A%D9%86%D8%A7%D8%AA%20%28youtube%29.mp3",
    "https://archive.org/download/home-twitter/Home%20_%20Twitter.mp3",
    "https://archive.org/download/20250602_20250602_1943/%C2%AB%20%D9%82%D8%A7%D9%84%20%D8%A7%D9%86%D9%85%D8%A7%20%D8%A7%D8%B4%D9%83%D9%88%20%D8%A8%D8%AB%D9%8A%20%D9%88%D8%AD%D8%B2%D9%86%D9%8A%20%D8%A7%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%C2%BB%20%D8%AE%D8%A7%D8%B4%D8%B9%D8%A9%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B5%D9%85%D8%AF.mp3",
    "https://archive.org/download/2-1443-1443-320-kbps/2%20%D9%B1%D8%B9%D9%92%D8%A8%D9%8F%D8%AF%D9%8F%D9%88%D8%A7%DB%9F%20%D8%B1%D9%8E%D8%A8%D9%91%D9%8E%D9%83%D9%8F%D9%85%D9%8F%20%D9%B1%D9%84%D9%91%D9%8E%D8%B0%D9%90%D9%89%20%D8%AE%D9%8E%D9%84%D9%8E%D9%82%D9%8E%D9%83%D9%8F%D9%85%D9%92%20--%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20--%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20%D8%A7%D9%84%D8%B4%D8%A7%D8%B1%D9%82%D8%A9%201443%20--%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%A7%D8%AF%D8%A9%20%28320%20kbps%29.mp3",
    "https://archive.org/download/part-of-surah-az-zumar-1-islam-sobhi/Part%20of%20Surah%20Az%20Zumar%201%20-%20Islam%20Sobhi%20_%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B2%D9%85%D8%B1%20%D9%A1%20-%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A.mp3",
    "https://archive.org/download/23-2016-by-alafasy/23%20%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A%20%D8%AE%D9%88%D8%A7%D8%AA%D9%8A%D9%85%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86%20%D9%A1%D9%A4%D9%A3%D9%A7%D9%87%D9%80%20-%202016%D9%85%20by%20Alafasy.mp3",
    "https://archive.org/download/20251207_20251207_1216/%D9%88%D9%8E%D8%A3%D9%8E%D9%86%D8%B0%D9%90%D8%B1%D9%90%20%D8%A7%D9%84%D9%86%D9%91%D8%A7%D8%B3%D9%8E.mp3",
    "https://archive.org/download/20250602_20250602_1914/%28%D8%A7%D9%84%D9%84%D9%91%D9%8E%D9%87%D9%8F%20%D8%A7%D9%84%D9%91%D9%8E%D8%B0%D9%90%D9%8A%20%D9%8A%D9%8F%D8%B1%D9%92%D8%B3%D9%90%D9%84%D9%8F%20%D8%A7%D9%84%D8%B1%D9%91%D9%90%D9%8A%D9%8E%D8%A7%D8%AD%D9%8E%20%D9%81%D9%8E%D8%AA%D9%8F%D8%AB%D9%90%D9%8A%D8%B1%D9%8F%20%D8%B3%D9%8E%D8%AD%D9%8E%D8%A7%D8%A8%D9%8B%D8%A7...%20%23%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/69-1428-2/69%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%A7%D9%82%D9%87%20%D9%84%D9%8A%D8%A7%D9%84%D9%8A%20%D9%85%D9%85%D9%84%D9%83%D8%A9%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%201428%20%28%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%D8%A9%20%D8%AD%D8%B5%D8%A9%29_2_%D8%A7%D9%84%D8%AA%D8%AD%D9%88%D9%8A%D9%84%20%D9%85%D8%AE%D8%B5%D8%B5%D8%A9_%D8%A5%D8%AE%D8%B1%D8%A7%D8%AC%20%D8%A7%D9%84%D8%B5%D9%88%D8%AA%20%D9%81%D9%82%D8%B7.MP3",
    "https://archive.org/download/mahmoud-moujahid-007-al-a-raf-34222-5811/mahmoud-moujahid-007-al-a-raf-34222-5811.mp3",
    "https://archive.org/download/20260827_20260827_1227/%D8%A2%D9%8A%D8%A7%D8%AA%20.mp3",
    "https://archive.org/download/20260827_20260827_1227/%D8%A7%D9%84%D9%85%20%D8%AA%D8%B1.mp3"
  ]
},
{
  "category": "Quran",
  "station": "آيه",
  "ar": "آية - تلاوات مختارة",
  "en": "Ayah - Selected Recitations",
  "urls": [
    "https://archive.org/download/012099_202506/012099%20%D9%81%D9%84%D9%85%D8%A7%20%D8%AF%D8%AE%D9%84%D9%88%20%D8%B9%D9%84%D9%89%20%D9%8A%D9%88%D8%B3%D9%81%20%20%D8%A7%D9%84%D8%AD%D8%B5%D8%B1%D9%89%20.mp3",
    "https://archive.org/download/139-141-by-alijaber.net/%E2%96%B6%20%D8%A7%D9%84%D8%A2%D9%8A%D8%A7%D8%AA%20139-141%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20by%20alijaber.net.mp3",
    "https://archive.org/download/20250823_20250823_0953/%28%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%29%20%EF%BD%9C%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2%20%D8%A2%D9%84%20%D8%AA%D9%88%D9%8A%D9%85.mp3",
    "https://archive.org/download/y2mate-/y2mate--%D9%85%D9%86-%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%8A%D9%86-%D8%B1%D8%AC%D8%A7%D9%84-%D8%B5%D8%AF%D9%82%D9%88%D8%A7-%D9%85%D8%A7-%D8%B9%D8%A7%D9%87%D8%AF%D9%88%D8%A7-%D8%A7%D9%84%D9%84%D9%87-%D8%AA%D9%84%D8%A7%D9%88%D8%A9-%D9%87%D8%A7%D8%AF%D8%A6%D8%A9-%D9%88%D8%A8%D8%AF%D9%8A%D8%B9%D8%A9.mp3",
    "https://archive.org/download/20250909_20250909_1942/%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%AE%D8%A7%D8%B4%D8%B9%D8%A9%20%D8%AA%D8%A3%D8%AE%D8%B0%D9%83%20%D9%84%D8%B9%D8%A7%D9%84%D9%85%20%D8%A2%D8%AE%D8%B1%20%EF%B4%BF%D9%82%D9%84%20%D9%84%D9%85%D9%86%20%D8%A7%D9%84%D8%A3%D8%B1%D8%B6%20%D9%88%D9%85%D9%86%20%D9%81%D9%8A%D9%87%D8%A7%20%D8%A5%D9%86%20%D9%83%D9%86%D8%AA%D9%85.%20.%20.%EF%B4%BE%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%8A%D8%A7%D8%B3%D8%B1%20%D8%A7%D9%84%D8%AF%D9%88%D8%B3%D8%B1%D9%8A%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86%F0%9F%8E%A7%F0%9F%A4%8D..m4a",
    "https://archive.org/download/vid-20241112-wa-0079-mp-3cut.net/VID-20241112-WA0079%20%28mp3cut.net%29%20%28%D9%88%20%D8%A7%D8%B0%20%D8%A7%D8%AE%D8%B0%D9%86%D8%A7%20%D9%85%D9%8A%D8%AB%D8%A7%D9%82%20%D8%A8%D9%86%D9%89%20%D8%A7%D8%B3%D8%B1%D8%A7%D8%A6%D9%8A%D9%84%20%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%89%20%29.mp3",
    "https://archive.org/download/2_20250602_20250602_1810/2%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9-%20%D9%85%D8%AD%D8%A7%D9%83%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%D9%84%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%B4%D8%B9%D8%A8%D8%A9%20%D8%B9%D9%86%20%D8%B9%D8%A7%D8%B5%D9%85.mp3",
    "https://archive.org/download/reel-audio-64670/ReelAudio-64670.mp3",
    "https://archive.org/download/271352495-226257786334284-3095659203173534142-n/271352495_226257786334284_3095659203173534142_n.mp3",
    "https://archive.org/download/hawkar.h.zangana_283511731_557333572586618_8327610389311421146_n/hawkar.h.zangana_283511731_557333572586618_8327610389311421146_n.mp3",
    "https://archive.org/download/20250602_20250602_1857/-%20%D9%86%D8%A8%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/42-sura-24-5-1442-audio-trimmer.com/42%20%20%20%D8%B3%D9%88%D8%B1%D8%A9%20Sura%20%20%20%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D9%89%20%7B%20%D8%A7%D9%84%D9%84%D9%91%D9%8E%D9%87%D9%8F%20%D9%84%D9%8E%D8%B7%D9%90%D9%8A%D9%81%D9%8C%20%D8%A8%D9%90%D8%B9%D9%90%D8%A8%D9%8E%D8%A7%D8%AF%D9%90%D9%87%D9%90%20%7D%20%D8%AA%D8%B1%D8%AA%D9%8A%D9%84%20%D8%AE%D8%A7%D8%B4%D8%B9%20%D9%8A%D9%84%D8%A7%D9%85%D8%B3%20%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8%20%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20-%2024-5-1442-%5BAudioTrimmer.com%5D.mp3",
    "https://archive.org/download/20260506_20260506_1526/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B3%D8%B1%D9%89%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/mag_20250602/%D9%81%D9%84%D9%85%D8%A7%20%D8%AF%D8%AE%D9%84%D9%88%20%D8%B9%D9%84%D9%89%20%D9%8A%D9%88%D8%B3%D9%81%20%20%D8%A7%D9%84%D8%AD%D8%B5%D8%B1%D9%89%20mag.mp3",
    "https://archive.org/download/6-surah-al-anam/6%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%B9%D8%A7%D9%85%20%20%D8%A7%D9%84%D9%85%D8%B5%D8%AD%D9%81%20%D8%A7%D9%84%D9%85%D8%B1%D8%A6%D9%8A%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%D9%85%D9%86%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20%D9%A1%D9%A4%D9%A3%D9%A9%D9%87%D9%80%20%20Surah-AlAnam.mp3",
    "https://archive.org/download/20260506_20260506_1535/%D9%88%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D8%AE%D8%B1%D8%AC%D9%83%D9%85%20.mp3",
    "https://archive.org/download/20260506_20260506_1516/%D9%88%D8%AA%D8%B2%D9%88%D8%AF%D9%88%D8%A7%20%D8%A7%D9%84%D8%A8%D9%86%D8%A7.mp3",
    "https://archive.org/download/20260506_20260506_1523/%D8%A7%D9%8A%D9%87%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%88%D8%B1.mp3",
    "https://archive.org/download/20260117_20260117_1330/%28%28..%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B3%D8%B1%D9%89%20%D8%A8%D8%B9%D8%A8%D8%AF%D9%87..%29%29%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%B1%D8%A7%D8%A1%27%27.mp3",
    "https://archive.org/download/raadalkurdy_273685427_1500032550383298_3831424875219627410_n/raadalkurdy_273685427_1500032550383298_3831424875219627410_n.mp3",
    "https://archive.org/download/messenger_202506/Messenger.mp3",
    "https://archive.org/download/video-413009016970397/Video%20413009016970397.mp3",
    "https://archive.org/download/078040_202506/078040%D8%A7%D9%86%D8%A7%20%D8%A7%D9%86%D8%B0%D8%B1%D9%86%D8%A7%D9%83%D9%85%20%D8%B9%D8%B0%D8%A7%D8%A8%D8%A7%20%D9%82%D8%B1%D9%8A%D8%A8%D8%A7%20%D8%A7%D9%84%D8%AD%D8%B5%D8%B1%D9%89.mp3",
    "https://archive.org/download/1-1402-by-alijaber.net/%E2%96%B6%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%281%29%201402%D9%87%D9%80%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20by%20alijaber.net.mp3",
    "https://archive.org/download/271514625-294754496034600-8413862624372710736-n/271514625_294754496034600_8413862624372710736_n.mp3",
    "https://archive.org/download/7-25-3-1442-mp-3cut.net/7%20%D8%AA%D8%B1%D8%AA%D9%8A%D9%84%20%D9%85%D8%A4%D8%AB%D8%B1%20%D8%AC%D8%AF%D8%A7%D9%8B%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B9%D8%B1%D8%A7%D9%81%20-%20%D9%81%D8%AC%D8%B1%20%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1%2025-3-1442%20%28mp3cut.net%29.mp3",
    "https://archive.org/download/4-1402-by-alijaber.net/%E2%96%B6%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%284%29%201402%D9%87%D9%80%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20by%20alijaber.net.mp3",
    "https://archive.org/download/320-kbps_202506/-%20%40%D8%A7%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D8%A8%D8%AD%D9%8A%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%AE%D9%8A%D8%A7%D9%84%D9%8A%D8%A9%20%D8%AA%D9%81%D9%88%D9%82%20%D8%A7%D9%84%D9%88%D8%B5%D9%81%20%28320%20kbps%29%20.mp3",
    "https://archive.org/download/5-1402-by-alijaber.net/%E2%96%B6%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%285%29%201402%D9%87%D9%80%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20by%20alijaber.net.mp3",
    "https://archive.org/download/11-music/11%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%87%D9%88%D8%AF%20%D9%85%D9%86%D8%B3%D9%88%D8%B1%D8%A9%D9%87%D9%88%D8%AF%D9%88%D9%86%D8%A7%D8%AF%D9%89%D9%86%D9%88%D8%AD%D8%A7%D8%A8%D9%86%D9%87%D8%A8%D8%A3%D8%AF%D8%A7%D8%A1%D8%A8%D8%A7%D9%83%D9%8A%D9%84%D9%84%D8%B4%D9%8A%D8%AE%D9%86%D8%A7%D8%B5%D8%B1%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8AMusic.mp3",
    "https://archive.org/download/14_20250602_20250602_1819/14%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%B9%D8%B4%D8%A7%D8%A1.mp3",
    "https://archive.org/download/20260612_20260612_2217/%D9%88%D9%84%D9%84%D9%87%20%D8%BA%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B3%D9%85%D9%88%D8%A7%D8%AA.mp3",
    "https://archive.org/download/6-1402-by-alijaber.net/%E2%96%B6%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9%20%286%29%201402%D9%87%D9%80%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20by%20alijaber.net.mp3",
    "https://archive.org/download/15-musi/15%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1%20%D9%86%D8%A8%D8%A3%D8%B9%D8%A8%D8%A7%D8%AF%D9%8A%D8%A7%D9%86%D9%8A%D8%A7%D9%86%D8%A7%D8%A7%D9%84%D8%BA%D9%81%D9%88%D8%B1%D8%A7%D9%84%D8%B1%D8%AD%D9%8A%D9%85%D9%85%D8%A4%D8%AB%D8%B1%D8%A9%D9%88%D8%AE%D8%A7%D8%B4%D8%B9%D8%A9%D8%A7%D9%84%D9%84%D9%8A%D9%84%D8%A9%D9%A1%D9%A7%D8%B1%D9%85%D8%B6%D8%A7%D9%86%D9%A1%D9%A4%D9%A3%D9%A8%D9%87%D9%80%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%D9%86%D8%A7%D8%B5%D8%B1%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8AMusi.mp3",
    "https://archive.org/download/36-mp-3cut.net/36%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%A8%D8%A7%D9%83%D9%8A%D8%A9%20%D9%88%20%D9%85%D8%A4%D8%AB%D8%B1%D8%A9%20%D9%84%D9%85%D8%A7%20%D8%AA%D9%8A%D8%B3%D8%B1%20%D9%85%D9%86%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D8%B3%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20-%20%D9%A1%D9%A2-%D9%A2-%D9%A1%D9%A4%D9%A4%D9%A2%D9%87%D9%80%20%28mp3cut.net%29.mp3",
    "https://archive.org/download/51-music/51%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA%20%D8%B9%D8%B4%D8%A7%D8%A6%D9%8A%D8%A9%D9%8A%D9%88%D9%85%D8%B9%D8%A7%D8%B4%D9%88%D8%B1%D8%A7%D8%A1%D9%84%D9%84%D8%B4%D9%8A%D8%AE%D9%86%D8%A7%D8%B5%D8%B1%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%D9%A1%D9%A0%D9%A1%D9%A1%D9%A4%D9%A4%D9%A0Music.mp3",
    "https://archive.org/download/76-2_20250602/76%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%86%D8%B3%D8%A7%D9%86%20%D8%A3%D9%81%D9%85%D9%86%20%D9%83%D8%A7%D9%86%20%D9%85%D8%A4%D9%85%D9%86%D8%A7%20%D9%83%D9%85%D9%86%20%D9%83%D8%A7%D9%86%20%D9%81%D8%A7%D8%B3%D9%82%D8%A7%20%D8%AE%D8%A7%D8%A7%D8%B4%D8%B9%D9%87%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%202.mp3",
    "https://archive.org/download/20250602_20250602_1834/-%20%D8%A3%D9%84%D9%85%20%D9%8A%D8%A3%D8%AA%D9%83%D9%85%20%D9%86%D8%A8%D8%A3%20%D8%A7%D9%84%D8%B0%D9%8A%D9%86%20%D9%83%D9%81%D8%B1%D9%88%D8%A7.mp3",
    "https://archive.org/download/78-mp-3cut.net/78%20%D9%81%D8%AC%D8%B1%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D8%A4%D8%AB%D8%B1%D8%A9%20%D9%84%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D8%A3%20-%20%D9%A1%D9%A3-%D9%A2-%D9%A1%D9%A4%D9%A4%D9%A2%D9%87%D9%80%20%28mp3cut.net%29.mp3",
    "https://archive.org/download/20260827_20260827_1435/%D9%82%D8%A7%D9%84%D9%88%D8%A7.mp3",
    "https://archive.org/download/20260827_20260827_1442/%D9%88%D8%A7%D9%84%D9%89%20%D9%85%D8%AF%D9%8A%D9%86.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/01.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/02.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/03.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/04.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/05.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/06.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/07.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/08.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/09.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/10.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/11.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/1.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/2.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/3.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/4.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/5.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/6.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/7.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/8.mp3",
    "https://archive.org/download/1_20260827_20260827_1216/9.mp3",
    "https://archive.org/download/b1_20260914/b1.mp3",
    "https://archive.org/download/a3_20260913/a1.mp3",
    "https://archive.org/download/a3_20260913/a2.mp3",
    "https://archive.org/download/a3_20260913/a3.mp3",
    "https://archive.org/download/a3_20260913/a4.mp3",
    "https://archive.org/download/a3_20260913/a5.mp3",
    "https://archive.org/download/b2_20260916/b1.mp3",
    "https://archive.org/download/b2_20260916/b2.mp3"
  ]
},
{
  "category": "Quran",
  "station": "آيه 2",
  "ar": "آية 2 - تلاوات مختارة",
  "en": "Ayah 2 - Selected Recitations",
  "urls": [
    "https://archive.org/download/20260827_20260827_1435/%D9%82%D8%A7%D9%84%D9%88%D8%A7.mp3",
    "https://archive.org/download/20260827_20260827_1442/%D9%88%D8%A7%D9%84%D9%89%20%D9%85%D8%AF%D9%8A%D9%86.mp3",
    "https://archive.org/download/20260506_20260506_1526/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B3%D8%B1%D9%89%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A.mp3",
    "https://archive.org/download/2_20250602_20250602_1810/2%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9-%20%D9%85%D8%AD%D8%A7%D9%83%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A%20%D9%84%D8%B9%D9%84%D9%8A%20%D8%AC%D8%A7%D8%A8%D8%B1%20%D8%B1%D8%AD%D9%85%D9%87%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A8%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%B4%D8%B9%D8%A8%D8%A9%20%D8%B9%D9%86%20%D8%B9%D8%A7%D8%B5%D9%85.mp3",
    "https://archive.org/download/20260612_20260612_2217/%D9%88%D9%84%D9%84%D9%87%20%D8%BA%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B3%D9%85%D9%88%D8%A7%D8%AA.mp3"
  ]
}
];

// ===== قاموس ترجمة نصوص الواجهة الثابتة (شاشة الترحيب/الإشعارات) لكل لغات الموقع غير العربية =====
var UI_I18N = {"en":{"شاهد الفيديو التعريفي · Intro video":"Watch the introductory video · Intro video","الصلاة على النبي ﷺ":"Prayers be upon the Prophet, peace and blessings be upon him","سورة الأعراف / Al-A'raf، الآية 151":"Surah Al-A'raf, verse 151","الجهاز لا يدعم تشغيل الصوت.":"The device does not support audio playback.","احصل عليه هنا":"Get it here","حفظ":"save","المفتاح محفوظ محلياً في متصفحك فقط ولا يُرسل لأي خادم.":"The key is saved locally in your browser only and is not sent to any server.","❤ إدارة المفضلة":"❤ Manage favorites","🗑 حذف الكل":"🗑 Delete all","إغلاق":"closing","🌙 تذكير الجمعة":"🌙 Friday reminder","أكثِروا من الصلاة على النبي ﷺ ليلةَ الجمعة ويومَها":"Pray a lot for the Prophet, peace and blessings be upon him, on Friday night and Friday","▶ إذاعة الصلاة على النبي ﷺ":"▶ Broadcasting prayers upon the Prophet, peace and blessings be upon him","📿 عدّاد الصلاة على النبي":"📿 Counter of prayers upon the Prophet","🎬 فيديو كامل":"🎬 Full video","🎬 فيديو كامل - فيسبوك":"🎬 Full video - Facebook","📱 فيديو قصير":"📱 Short video","📱 فيديو قصير - فيسبوك":"📱 Short video - Facebook","🌙 فعّل تصميم الجمعة":"🌙 Activate Friday design","أصلي":"original","جديد":"new","ويندوز":"Windows","قرآن":"wedding","تليجرام":"Telegram","🔗 Open in Tab | فتح في تبويب":"🔗 Open in Tab | Open in tab","جارٍ تحميل المصحف…":"Loading the Qur’an...","📖 المصحف الشريف":"📖 The Holy Qur’an","📗 القرآن الكريم equran":"📗 The Holy Quran equran","📿 المسبحة · Tasbih":"📿 The Rosary · Tasbih","الحمد لله":"Thank God","اللهم صل على النبي":"O God, bless the Prophet","اللهم صلِّ على محمد":"O God, bless Muhammad","صلى الله عليه وسلم":"May God bless him and grant him peace","اللهم صلِّ وسلِّم على نبينا محمد ﷺ":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him","2- اللهم صلِّ وسلِّم على نبينا محمد ﷺ":"2- O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him","صلِّ على رسول الله ﷺ":"Blessings be upon the Messenger of God, peace and blessings be upon him","سبحان الله العظيم":"Glory be to God Almighty","سبحان الله وبحمده عدد خلقه...":"Glory be to God and praise be to Him the number of His creation...","اللهم اغفر لي وتب عليَّ":"Oh God, forgive me and accept my repentance","سيد الاستغفار":"Master of forgiveness","اللهم اغفر لي وارحمني واهدني...":"Oh God, forgive me, have mercy on me, and guide me...","رب اغفر لي":"Lord forgive me","اللهم إني ظلمت نفسي ظلمًا كثيرًا...":"Oh God, I have wronged myself greatly...","لا إله إلا أنت سبحانك... (دعاء يونس)":"There is no god but You, Glory be to You... (Supplication of Yunus)","حسبنا الله ونعم الوكيل":"God is sufficient for us, and He is the best disposer of affairs","رضيت بالله ربًا وبالإسلام دينًا...":"I am satisfied with God as my Lord and Islam as my religion...","يا حي يا قيوم برحمتك أستغيث":"O Ever-Living, O Ever-Living, by Your mercy I seek help","اللهم إني أعوذ بك من الهم والحزن...":"Oh God, I seek refuge in You from worry and sadness...","اللهم إني أسألك الجنة":"Oh God, I ask you for heaven","اللهم أعني على ذكرك وشكرك...":"Oh God, I mean to remember you and thank you...","لا إله إلا الله الملك الحق المبين":"There is no god but Allah, the King, the clear truth","تكبيرات ذي الحجة (الصيغة الأولى)":"Takbirat Dhu al-Hijjah (first form)","تكبيرات ذي الحجة (الصيغة الثالثة)":"Takbirat Dhu al-Hijjah (third form)","اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ... (الفاتحة 6-7)":"Guide us to the straight path... (Al-Fatihah 6-7)","رَبَّنَا تَقَبَّلْ مِنَّا... (البقرة 127)":"Our Lord, accept it from us... (Al-Baqarah 127)","وَتُبْ عَلَيْنَا إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ (البقرة 128)":"And turn to us. Indeed, You are the Forgiver, the Merciful. (Al-Baqarah 128)","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً... (البقرة 201)":"Our Lord, give us good in this world... (Al-Baqarah 201)","سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا... (البقرة 285)":"We have heard and obeyed. Your forgiveness, our Lord... (Al-Baqarah 285)","رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا... (البقرة 250)":"Our Lord, pour upon us patience and make our feet firm... (Al-Baqarah 250)","رَبَّنَا لاَ تُؤَاخِذْنَا إِن نَّسِينَا... (البقرة 286)":"Our Lord, do not punish us if we forget... (Al-Baqarah 286)","رَبَّنَا لاَ تُزِغْ قُلُوبَنَا... (آل عمران 8)":"Our Lord, do not let our hearts deviate... (Al Imran 8)","رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا... (آل عمران 16)":"Our Lord, we have believed, so forgive us our sins... (Al Imran 16)","رَبِّ هَبْ لِي مِن لَّدُنْكَ ذُرِّيَّةً طَيِّبَةً... (آل عمران 38)":"My Lord, grant me from Yourself good offspring... (Al Imran 38)","رَبَّنَا آمَنَّا بِمَا أَنزَلْتَ... (آل عمران 53)":"Our Lord, we believe in what You have sent down... (Al Imran 53)","رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا... (آل عمران 147)":"Our Lord, forgive us our sins and our extravagance... (Al Imran 147)","رَبَّنَا مَا خَلَقْتَ هَذا بَاطِلاً... (آل عمران 191-194)":"Our Lord, You did not create this in vain... (Al Imran 191-194)","رَبَّنَا آمَنَّا فَاكْتُبْنَا مَعَ الشَّاهِدِينَ (المائدة 83)":"Our Lord, we have believed, so record us with the witnesses (Al-Ma’idah 83)","رَبَّنَا ظَلَمْنَا أَنفُسَنَا... (الأعراف 23)":"Our Lord, we have wronged ourselves... (Al-A'raf 23)","رَبَّنَا لاَ تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ (الأعراف 47)":"Our Lord, do not place us with the wrongdoing people (Al-A’raf 47)","رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ (الأعراف 126)":"Our Lord, pour upon us patience and cause us to die submitting (Al-A’raf 126)","أَنتَ وَلِيُّنَا فَاغْفِرْ لَنَا وَارْحَمْنَا... (الأعراف 155-156)":"You are our guardian, so forgive us and have mercy on us... (Al-A’raf 155-156)","حَسْبِيَ اللّهُ لا إِلَـهَ إِلاَّ هُوَ... (التوبة 129)":"Allah suffices me, there is no god but Him... (Al-Tawbah 129)","رَبَّنَا لاَ تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ... (يونس 85-86)":"Our Lord, do not make us a test for the wrongdoing people... (Yunus 85-86)","رَبِّ إِنِّي أَعُوذُ بِكَ أَنْ أَسْأَلَكَ... (هود 47)":"My Lord, I seek refuge in You if I ask You... (Hud 47)","رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ... (يوسف 101)":"My Lord, You have given me kingdom... (Yusuf 101)","رَبِّ اجْعَلْ هَذَا الْبَلَدَ آمِنًا... (إبراهيم 35)":"Lord, make this country safe... (Ibrahim 35)","رَبِّ اجْعَلْنِي مُقِيمَ الصَّلاَةِ وَمِن ذُرِّيَّتِي... (إبراهيم 40)":"My Lord, make me an establisher of prayer and of my descendants... (Ibrahim 40)","رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ... (إبراهيم 41)":"Our Lord, forgive me and my parents... (Ibrahim 41)","رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ... (الإسراء 80)":"My Lord, let me enter an entrance of truth... (Al-Isra 80)","رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً... (الكهف 10)":"Our Lord, give us mercy from You... (Al-Kahf 10)","رَبِّ اشْرَحْ لِي صَدْرِي... (طه 25-28)":"My Lord, expand my breast for me... (Taha 25-28)","رَبِّ زِدْنِي عِلْمًا (طه 114)":"My Lord, increase me in knowledge (Taha 114)","لا إِلَهَ إِلا أَنتَ سُبْحَانَكَ... (الأنبياء 87)":"There is no god but You, Glory be to You... (Al-Anbiya’ 87)","رَبِّ لَا تَذَرْنِي فَرْدًا... (الأنبياء 89)":"My Lord, do not leave me alone... (Al-Anbiya’ 89)","رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ... (المؤمنون 97-98)":"My Lord, I seek refuge in You from the instigations of the devils... (Al-Mu’minun 97-98)","رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا... (المؤمنون 109)":"Our Lord, we have believed, so forgive us and have mercy on us... (Al-Mu’minun 109)","رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ (المؤمنون 118)":"My Lord, forgive and have mercy, and You are the Best of the Merciful. (Al-Mu’minun 118)","رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ... (الفرقان 65-66)":"Our Lord, avert from us the torment of Hell... (Al-Furqan 65-66)","رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا... (الفرقان 74)":"Our Lord, grant us from our wives... (Al-Furqan 74)","رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ... (الشعراء 83-85)":"My Lord, grant me judgment and join me with the righteous... (Al-Shu’ara’ 83-85)","وَلا تُخْزِنِي يَوْمَ يُبْعَثُونَ... (الشعراء 87-89)":"And do not disgrace me on the Day they are resurrected... (Al-Shu’ara’ 87-89)","رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ... (النمل 19)":"My Lord, enable me to be grateful for Your blessings... (An-Naml 19)","رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي (القصص 16)":"My Lord, I have wronged myself, so forgive me (Al-Qasas 16)","رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ (القصص 21)":"My Lord, save me from the wrongdoing people (Al-Qasas 21)","عَسَى رَبِّي أَن يَهْدِيَنِي سَوَاءَ السَّبِيلِ (القصص 22)":"Perhaps my Lord will guide me to the right path (Al-Qasas 22)","رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ (القصص 24)":"My Lord, for whatever good You have sent down to me, I am poor. (Al-Qasas 24)","رَبِّ انصُرْنِي عَلَى الْقَوْمِ الْمُفْسِدِينَ (العنكبوت 30)":"My Lord, help me against the corrupting people (Al-Ankabut 30)","رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ (الصافات 100)":"My Lord, grant me among the righteous. (Al-Saffat 100)","رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ... وَأَصْلِحْ لِي فِي ذُرِّيَّتِي (الأحقاف 15)":"My Lord, enable me to be grateful for Your blessings... and make my descendants prosperous for me (Al-Ahqaf 15)","رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا... (الحشر 10)":"Our Lord, forgive us and our brothers... (Al-Hashr 10)","رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا... (الممتحنة 4)":"Our Lord, in You we trust, and to You we turn... (Al-Mumtahina 4)","رَبَّنَا لا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا... (الممتحنة 5)":"Our Lord, do not make us a test for those who disbelieve... (Al-Mumtahana 5)","رَبَّنَا أَتْمِمْ لَنَا نُورَنَا... (التحريم 8)":"Our Lord, perfect for us our light... (Al-Tahrim 8)","رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ... (نوح 28)":"My Lord, forgive me and my parents... (Noah 28)","اللهم فقهني في الدين (البخاري 143)":"Oh God, make me understand the religion (Al-Bukhari 143)","اللهم حاسبني حسابا يسيرا (أحمد)":"Oh God, give me an easy account (Ahmed)","اللهم جدد الإيمان في قلبي (الحاكم)":"Oh God, renew faith in my heart (Al-Hakim)","اللهم أحسنت خَلقي فأحسن خُلقي (الترمذي 3173، عن ابن مسعود)":"Oh God, You have improved my character, so improve my character (Al-Tirmidhi 3173, on the authority of Ibn Masoud)","اللهم اغفر للمؤمنين والمؤمنات (الطبراني)":"O Allah, forgive the believing men and believing women (Al-Tabarani)","اللهم ثبتني واجعلني هاديا مهديا (البخاري 3020، مسلم 2475)":"O God, make me steadfast and make me a guide and guide (Bukhari 3020, Muslim 2475)","اللهم إنك عفو تحب العفو فاعف عني (الترمذي 3513)":"O God, You are the Pardoner and You love to pardon, so forgive me. (Al-Tirmidhi 3513)","يا مقلب القلوب ثبت قلبي على دينك (الترمذي 2140، وصححه)":"O converter of hearts, make my heart steadfast in your religion (Al-Tirmidhi 2140, authenticated by Al-Tirmidhi)","اللهم إني أسألك الفردوس أعلى الجنة (البخاري 2790)":"Oh God, I ask You for Paradise, the highest place in Paradise (Bukhari 2790)","اللهم ألهمني رشدي وأعذني من شر نفسي (الترمذي)":"Oh God, inspire me with guidance and protect me from the evil of myself (Al-Tirmidhi)","اللهم قني شح نفسي واجعلني من المفلحين":"Oh God, protect me from my stinginess and make me among the successful","اللهم أعنا على ذكرك وشكرك وحسن عبادتك (الأدب المفرد 534)":"Oh God, help us to remember You, thank You, and worship You well (Al-Adab Al-Mufrad 534)","اللهم مصرف القلوب صرف قلوبنا على طاعتك (مسلم 2654)":"Oh God, the Converter of Hearts, direct our hearts to obey You (Muslim 2654)","رب اغفر لي وتب علي إنك أنت التواب الغفور (الترمذي 3681)":"My Lord, forgive me and accept my repentance. Indeed, You are the Accepting, the Forgiving. (Al-Tirmidhi 3681)","اللهم إني أسألك الجنة وأستجير بك من النار (الترمذي)":"Oh God, I ask You for Paradise and I seek refuge in You from Hell (Al-Tirmidhi)","اللهم إني أسألك المعافاة في الدنيا والآخرة (ابن ماجه)":"Oh God, I ask you for well-being in this world and the hereafter (Ibn Majah)","اللهم أكثر مالي وولدي وبارك لي فيما أعطيتني (البخاري 1982)":"Oh God, increase my wealth and my children, and bless me with what You have given me (Al-Bukhari 1982)","اللهم إني أسألك الهدى والتقى والعفاف والغنى (مسلم 2721)":"O God, I ask You for guidance, piety, chastity, and wealth (Muslim 2721)","اللهم اغفر لي وارحمني واهدني وعافني وارزقني (مسلم 2696)":"O God, forgive me, have mercy on me, guide me, heal me, and provide for me (Muslim 2696)","اللهم اهدني وسددني (مسلم 2725)":"O Allah, guide me and guide me (Muslim 2725)","اللهم إني أعوذ بك من شر ما عملت ومن شر ما لم أعمل (مسلم 2716)":"O Allah, I seek refuge in You from the evil of what I have done and from the evil of what I have not done (Muslim 2716)","اللهم اكفني بحلالك عن حرامك... (الترمذي 3563)":"Oh God, protect me with Your lawful things from Your unlawful things... (Al-Tirmidhi 3563)","اللهم إني أسألك علما نافعا ورزقا طيبا وعملا متقبلا (ابن ماجه)":"Oh God, I ask you for useful knowledge, good livelihood, and acceptable deeds (Ibn Majah)","اللهم انفعني بما علمتني وعلمني ما ينفعني وزدني علما (ابن ماجه)":"Oh God, benefit me with what you have taught me, teach me what will benefit me, and increase my knowledge (Ibn Majah)","اللهم آتني الحكمة التي من أوتيها فقد أوتي خيرا كثيرا":"Oh God, give me the wisdom that whoever is given has been given much good","اللهم إني أسألك من فضلك ورحمتك... (الجامع)":"Oh God, I ask you for your grace and mercy... (Al-Jami’)","اللهم جنبني منكرات الأخلاق والأهواء والأعمال والأدواء (الحاكم)":"Oh God, protect me from evil morals, desires, deeds, and diseases (Al-Hakim)","اللهم ثبتني بالقول الثابت في الحياة الدنيا وفي الآخرة (متفق عليه)":"Oh God, make me firm with firm words in this life and in the hereafter (Agreed upon)","اللهم اغفر لي ذنبي ووسع لي في داري وبارك لي فيما رزقتني (الجامع 5902)":"Oh God, forgive me my sins, expand my home for me, and bless for me what You have provided for me (Al-Jami’ 5902)","اللهم إني أسألك اليقين والعفو والعافية... (الجامع)":"Oh God, I ask You for certainty, forgiveness, and well-being... (Al-Jami’)","اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة (البخاري 4522)":"O Allah, give us good in this world and good in the Hereafter (Bukhari 4522)","اللهم اغفر لي ذنبي كله دِقَّهُ وَجِلَّهُ... (مسلم 1084)":"O God, forgive me for all my sins, even if they are small and great... (Muslim 1084)","اللهم إني أعوذ بك من غلبة الدين وغلبة العدو... (النسائي)":"O Allah, I seek refuge in You from the dominance of religion and the dominance of the enemy... (Al-Nasa’i)","اللهم إني أسألك عيشة نقية وميتة سوية... (الحاكم)":"Oh God, I ask you for a pure and dead life together... (Al-Hakim)","اللهم إني أعوذ بك أن أشرك بك وأنا أعلم... (الترغيب والترهيب)":"Oh God, I seek refuge in You from associating partners with You while I know... (Enticement and intimidation)","أستغفر الله العظيم الذي لا إله إلا هو... (الترمذي)":"I ask forgiveness from God Almighty, besides whom there is no god... (Al-Tirmidhi)","اللهم قنعني بما رزقتني وبارك لي فيه... (الحاكم)":"Oh God, satisfy me with what You have provided for me and bless me with it... (Al-Hakim)","اللهم إني أعوذ بك من جار السوء في دار المقامة (الجامع)":"Oh God, I seek refuge in You from the evil neighbor in the house of residence (the mosque)","اللهم أحسن عاقبتنا في الأمور كلها... (أحمد)":"Oh God, grant us the best punishment in all matters... (Ahmed)","اللهم إني أعوذ بك من زوال نعمتك... (مسلم 6943)":"Oh God, I seek refuge in You from the disappearance of Your grace... (Muslim 6943)","اللهم إني أعوذ بك من البخل والجبن... (النسائي 5469)":"O Allah, I seek refuge in You from miserliness and cowardice... (Al-Nasa’i 5469)","اللهم إني أعوذ بك من جهد البلاء... (البخاري 6347)":"Oh God, I seek refuge in You from the hardship of affliction... (Bukhari 6347)","اللهم إني أعوذ بك من علم لا ينفع... (موارد الظمآن)":"Oh God, I seek refuge in You from knowledge that is of no benefit... (Mawarid Al-Thirst)","اللهم اغفر لي واهدني وارزقني وعافني... (النسائي)":"O God, forgive me, guide me, provide for me, and grant me well-being... (Al-Nasa’i)","اللهم اهدني لما اختلف فيه من الحق بإذنك (مسلم 770)":"O God, guide me to the truth regarding what I differ from, with Your permission (Muslim 770)","اللهم رب جبرائيل وميكائيل ورب إسرافيل... (النسائي)":"O God, Lord of Gabriel and Michael, and Lord of Israfil... (Al-Nasa’i)","اللهم إني أعوذ بك من الفقر والفاقة والقلة والذلة... (الجامع)":"Oh God, I seek refuge in You from poverty, destitution, paucity, and humiliation... (Al-Jami’)","اللهم رحمتك أرجو فلا تكلني إلى نفسي... (أبو داود)":"Oh God, I hope for your mercy, so do not leave me to myself... (Abu Dawud)","اللهم إني أسألك إيمانا لا يرتد... (أحمد، المسند 4340)":"Oh God, I ask You for faith that will not turn away... (Ahmad, Al-Musnad 4340)","اللهم متعني بسمعي وبصري... (الترمذي)":"Oh God, grant me pleasure with my hearing and sight... (Al-Tirmidhi)","اللهم إني أعوذ بك من الجوع... (النسائي)":"Oh God, I seek refuge in You from hunger... (Al-Nasa’i)","اللهم إني أعوذ بك من الهم والحزن... (البخاري 6363)":"Oh God, I seek refuge in You from worry and sadness... (Bukhari 6363)","اللهم حبب إلينا الإيمان وزينه في قلوبنا... (أحمد 18455)":"Oh God, make faith beloved to us and beautify it in our hearts... (Ahmad 18455)","اللهم زدنا ولا تنقصنا... (الترمذي 3173)":"Oh God, increase us and do not decrease us... (Al-Tirmidhi 3173)","اللهم إني أعوذ بك من العجز والكسل... (مسلم 589)":"O God, I seek refuge in You from inability and laziness... (Muslim 589)","اللهم إني أعوذ برضاك من سخطك... (مسلم 1090)":"Oh God, I seek refuge in Your satisfaction from Your anger... (Muslim 1090)","اللهم إني أعوذ بك من يوم السوء... (الجامع 1290)":"Oh God, I seek refuge in You from the evil day... (Al-Jami’ 1290)","اللهم إني أعوذ بك من قلب لا يخشع... (الجامع 1295)":"Oh God, I seek refuge in You from a heart that is not humble... (Al-Jami’ 1295)","اللهم إني أسألك بأني أشهد أنك أنت الله... (النسائي)":"Oh God, I ask you that I bear witness that you are God... (Al-Nasa’i)","اللهم إني ظلمت نفسي ظلما كثيرا... (متفق عليه)":"Oh God, I have wronged myself greatly... (Agreed upon)","اللهم إنا نسألك موجبات رحمتك... (متفق عليه)":"Oh God, we ask you for the reasons for your mercy... (Agreed upon)","اللهم قني شر نفسي واعزم لي على أرشد أمري... (النسائي)":"Oh God, protect me from the evil of my soul and determine for me to guide my affairs... (Al-Nasa’i)","اللهم اغفر لي خطيئتي وجهلي... (البخاري 6398)":"Oh God, forgive me my sin and ignorance... (Bukhari 6398)","اللهم إني أعوذ بك من الجبن والبخل... (البخاري 2822)":"O Allah, I seek refuge in You from cowardice and miserliness... (Bukhari 2822)","لا إله إلا الله العظيم الحليم... (البخاري 6345)":"There is no god but God, the Great, the Forbearing... (Bukhari 6345)","اللهم إني أعوذ بك من عذاب النار... (مسلم 2867)":"Oh God, I seek refuge in You from the torment of Hell... (Muslim 2867)","اللهم طهرني من الذنوب والخطايا... (مسلم 476)":"Oh God, purify me from sins and sins... (Muslim 476)","اللهم عالم الغيب والشهادة فاطر السموات... (الترمذي 3392)":"O God, Knower of the unseen and the witnessed, Creator of the heavens... (Al-Tirmidhi 3392)","اللهم إني أسألك يا الله بأنك الواحد الأحد... (ابن ماجه)":"Oh God, I ask you, O God, that you are the One and Only... (Ibn Majah)","اللهم اهدني فيمن هديت... (أحمد 1723)":"O God, guide me among those whom You have guided... (Ahmed 1723)","اللهم ارزقني حبك... (الترمذي 3491)":"Oh God, grant me your love... (Al-Tirmidhi 3491)","اللهم لك أسلمت وبك آمنت... (متفق عليه)":"Oh God, I have submitted to You and I have believed in You... (Agreed upon)","اللهم إني أعوذ بك من الهرم والتردي... (النسائي)":"O God, I seek refuge in You from senility and decline... (Al-Nasa’i)","اللهم عافني في بدني اللهم عافني في سمعي... (أبو داود 5090)":"Oh God, grant me health in my body. Oh God, grant me health in my hearing... (Abu Dawud 5090)","اللهم إني أسألك فعل الخيرات... (الترمذي 3318)":"Oh God, I ask you to do good deeds... (Al-Tirmidhi 3318)","اللهم إني أسألك بأن لك الحمد... (النسائي)":"Oh God, I ask you that praise be to you... (Al-Nasa’i)","اللهم أصلح لي ديني... (مسلم 2720)":"Oh God, make my religion right for me... (Muslim 2720)","اللهم صل على محمد وعلى آل محمد... (البخاري 3370)":"O Allah, bless Muhammad and the family of Muhammad... (Al-Bukhari 3370)","اللهم احفظني بالإسلام قائما... (ابن ماجه)":"Oh God, keep me standing with Islam... (Ibn Majah)","سيد الاستغفار (البخاري 6306)":"The Master of Asking Forgiveness (Bukhari 6306)","اللهم إني أعوذ بك من جار السوء... (الجامع 3137)":"Oh God, I seek refuge in You from an evil neighbor... (Al-Jami’ 3137)","اللهم رب جبرائيل وميكائيل وإسرافيل فاطر السموات... (مسلم 1811)":"O God, Lord of Gabriel, Michael, and Israfil, Creator of the heavens... (Muslim 1811)","اللهم اجعل لي في قلبي نورا وفي لساني نورا... (البخاري 6316)":"Oh God, put light in my heart and light on my tongue... (Bukhari 6316)","اللهم إني أعوذ بك من العجز... اللهم آت نفسي تقواها (مسلم 2722)":"Oh God, I seek refuge in You from inability... Oh God, give my soul its strength (Muslim 2722)","اللهم إني أعوذ بك من العجز والكسل... (النسائي)":"Oh God, I seek refuge in You from inability and laziness... (Al-Nasa’i)","اللهم إني أسألك العفو والعافية في الدنيا والآخرة... (أبو داود 5074)":"Oh God, I ask you for forgiveness and well-being in this world and the hereafter... (Abu Dawud 5074)","اللهم إني أسألك الثبات في الأمر... (النسائي)":"Oh God, I ask you to be steadfast in the matter... (Al-Nasa’i)","اللهم إني عبدك ابن عبدك... (أحمد)":"Oh God, I am your servant, the son of your servant... (Ahmed)","اللهم إني أسألك من الخير كله... (ابن ماجه)":"Oh God, I ask you for all goodness... (Ibn Majah)","رب أعني ولا تعن علي... (أبو داود)":"O Lord, help me and do not help me... (Abu Dawud)","اللهم ألف بين قلوبنا... (أبو داود)":"Oh God, bring peace between our hearts... (Abu Dawoud)","اللهم إني أعوذ بك من فتنة النار... (البخاري 832)":"Oh God, I seek refuge in You from the temptation of Hell... (Bukhari 832)","اللهم رب السموات ورب الأرض... (مسلم 2713)":"O God, Lord of the heavens and Lord of the earth... (Muslim 2713)","اللهم لك الحمد أنت نور السماوات... (البخاري 1120، مسلم 769)":"O God, praise be to You, You are the light of the heavens... (Bukhari 1120, Muslim 769)","اللهم اقسم لنا من خشيتك... (الترمذي)":"Oh God, give us an oath of your fear... (Al-Tirmidhi)","اللهم بعلمك الغيب وقدرتك على الخلق... (النسائي)":"O God, with Your knowledge of the unseen and Your ability to create... (Al-Nasa’i)","اللهم إني أسألك خير المسألة... (الحاكم)":"Oh God, I ask you for the best of matters... (Al-Hakim)","اللهم لك الحمد كله... (النسائي)":"O God, all praise be to You... (Al-Nasa’i)","اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ ا...":"Allah, there is no god but He, the Ever-Living...","قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَ...":"Say: He is God, One, God, the Deaf...","قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ...":"Say, I seek refuge in the Lord of Creation from the evil...","قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلن...":"Say, I seek refuge in the Lord of mankind, the King of...","اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَ...":"Oh God, I have become your witness in the morning and...","أَصْـبَحْنا وَأَصْـبَحَ المُـلْكُ لله وَال...":"We have risen and the kingdom belongs to God and...","أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ...":"We have arrived and the kingdom belongs to God...","أَصْبَـحْـنا عَلَى فِطْرَةِ الإسْلاَمِ وَع...":"We have become on the nature of Islam and...","أَصْبَحْتُ أُثْنِي عَلَيْكَ حَمْدًا، وَأ...":"I started praising you, and...","اللّهُـمَّ ما أَصْبَـَحَ بي مِنْ نِعْمَةٍ ...":"Oh God, what a blessing he has bestowed upon me...","اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَي...":"Oh God, with you we have become in the morning and with you in the evening...","اللّهـمَّ أَنْتَ رَبِّـي لَا إِلَٰهَ إِلَّ...":"Oh God, you are my Lord, there is no god but...","اللّهُـمَّ إِنِّـي أَسْأَلُكَ العَفْوَ وَا...":"Oh God, I ask you for forgiveness and...","اللّهُـمَّ عالِـمَ الغَيْبِ وَالشَّهَادَةِ...":"Oh God, the Knower of the Unseen and the Witness...","اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَا...":"Oh God, I ask you for knowledge...","يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْ...":"O Ever-Living, O Ever-Living, by Your mercy...","رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ د...":"I accept God as my Lord and Islam...","بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اس...":"In the name of God who does no harm...","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْ...":"Glory be to God and praise be to Him...","اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ ...":"Oh God, grant me health in my body, Oh God...","اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـ...":"Oh God, I seek refuge in You from...","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ الْهَم...":"Oh God, I seek refuge in You from worries...","اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ ن...":"Oh God, we seek refuge in You from...","أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِ...":"I seek refuge in the perfect words of God...","حَسْبِـيَ اللّهُ لا إِلَهَ إِلَّا هُوَ عَل...":"God is sufficient for me, there is no god but Him...","اللَّهُمَّ صَلِّ وَسَلِّمْ على نَبِيِّنَا ...":"O God, bless and grant peace upon our Prophet...","لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَر...":"There is no god but God alone, there is no evil...","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ (×...":"I ask forgiveness from God and repent to Him (×...","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (×100)":"Glory be to God and praise be to Him (×100)","آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ م...":"The Messenger believed in what was revealed to him...","اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَ...":"Oh God, in the evening I bear witness to you and...","أَمْسَيْـنا وَأَمْسـى المـلكُ لله وَالحَمد...":"Our evening and the evening belongs to God and praise be to Him...","أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ ...":"Our evening and the evening belongs to God...","أَمْسَيْنَا عَلَى فِطْرَةِ الإسْلاَمِ وَعَ...":"We passed the evening on the nature of Islam and...","أَمْسَيْتُ أُثْنِي عَلَيْكَ حَمْدًا، وَأ...":"I have passed the evening praising you, and...","اللّهُـمَّ ما أَمسى بي مِنْ نِعْمَةٍ أَوْ ...":"Oh God, what blessing has befallen me...","اللّهُـمَّ بِكَ أَمْسَـينا وَبِكَ أَصْبَحْ...":"Oh God, with you we have spent the evening and with you the morning...","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ ...":"I ask forgiveness from God and repent to Him...","أَسْتَغْفِرُ الله (×3) — اللّهُمَّ أَنْتَ السَّلامُ...":"I ask forgiveness from God (×3) — Oh God, you are the peace...","لا إلهَ إلاّ اللّهُ — اللّهُمَّ لا مانِعَ لِما أَعْطَيْت...":"There is no god but God - Oh God, there is no objection to what You have given...","لا إلهَ إلاّ اللّه — لا حَوْلَ وَلا قوَّةَ — مُخْلِصِينَ لَهُ الدِّين...":"There is no god but Allah - there is no power nor strength - sincere in religion...","سُبْحانَ اللهِ وَالحَمْدُ لله وَاللهُ أكْبَر (×33)":"Glory be to God, praise be to God, and God is great (×33)","لا إلهَ إلاّ اللّهُ وَحْدَهُ — خَتْمُ التَّسْبِيح":"There is no god but God alone - Seal of Praise","المُعَوِّذَتَانِ وَسُورَةُ الإِخْلَاصِ (×3 فجر/مغرب، ×1 غيرها)":"The two Mu'awwidha and Surah Al-Ikhlas (x3 Fajr/Maghrib, x1 other)","آيَةُ الكُرْسِيِّ (البقرة 255)":"The Verse of the Throne (Al-Baqarah 255)","لا إلهَ إلاّ اللّهُ يُحيي وَيُمِيت (×10 مغرب/فجر)":"There is no god but God who gives life and causes death (×10 Maghrib/Fajr)","اللّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نافِعًا وَرِزْقًا طَيِّبًا... (بَعْدَ الفَجْر)":"Oh God, I ask you for useful knowledge and good provision... (After dawn)","اللَّهُمَّ أَجِرْنِي مِنَ النَّار (×7 فجر/مغرب)":"Oh God, save me from Hell (×7 Fajr/Maghrib)","اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ":"O God, help me in remembering You, thanking You, and worshiping You well.","بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي... (عند النوم)":"In your name, my Lord, you lay beside me... (when sleeping)","اللّهُـمَّ إِنَّـكَ خَلَـقْتَ نَفْسـي...":"Oh God, you created my soul...","اللّهُـمَّ قِنِـي عَذَابَـكَ... (×3)":"Oh God, protect me from your torment... (×3)","بِاسْـمِكَ اللّهُـمَّ أَمُـوتُ وَأَحْـيا":"In your name, O God, I die and I live.","الـحَمْدُ للهِ الَّذي أَطْـعَمَنا وَسَقـانا...":"Praise be to God who fed us and gave us drink...","اللّهُـمَّ عالِـمَ الغَـيبِ... (دعاء قبل النوم)":"Oh God, Knower of the Unseen... (Prayer before sleep)","اللّهُـمَّ أَسْـلَمْتُ نَفْـسي إِلَـيْكَ...":"Oh God, I surrender myself to you...","سُبْحَانَ اللَّهِ (×33) — الْحَمْدُ لِلَّهِ (×33) — اللَّهُ أَكْبَرُ (×34)":"Glory be to God (×33) - Praise be to God (×33) - God is Great (×34)","اللهم رَبَّ السَّمَوَاتِ السَّبْعِ... (للأرق)":"Oh God, Lord of the seven heavens... (for insomnia)","أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ... (من الفزع)":"I seek refuge in the perfect words of God... (from panic)","الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ":"Praise be to God who brought us back to life after He caused us to die, and to Him is the resurrection.","الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي وَرَدَّ عَلَيَّ رُوحِي...":"Praise be to God who healed me in my body and restored my spirit...","لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ... رَبِّ اغْفِرْ لِي":"There is no god but God alone, with no partner... Lord, forgive me","اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا... (الذهاب إلى المسجد)":"Oh God, put light in my heart... (Going to the mosque)","أَعُوذُ بِاللَّهِ الْعَظِيمِ... (دخول المسجد بالرجل اليمنى)":"I seek refuge in God Almighty... (entering the mosque with the right foot)","بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ... (الخروج من المسجد بالرجل اليسرى)":"In the name of God and prayers and peace be upon the Messenger of God... (Leaving the mosque with the left foot)","دُعَاءُ لُبْسِ الثَّوْبِ: الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا (الثَّوْبَ) وَرَزَقَنِيهِ...":"Supplication for wearing a garment: Praise be to God who clothed me with this (cloth) and provided me with it...","دُعَاءُ لُبْسِ الثَّوْبِ الْجَدِيدِ: اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ...":"Supplication for wearing new clothes: O God, praise be to You for clothing me with it. I ask you of...","دُعَاءُ الْكَرْبِ: لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا...":"The supplication of distress: There is no god but Allah, the Great, the Forbearing, no...","دُعَاءُ الْهَمِّ وَالْحَزَنِ: اللَّهُمَّ إِنِّي عَبْدُكَ ابْنُ عَبْدِكَ ابْنُ أَمَتِكَ...":"Supplication for worry and sadness: Oh God, I am your servant, the son of your servant, the son of your female servant...","دُعَاءُ قَضَاءِ الدَّيْنِ: اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ...":"Supplication for paying off debt: O God, protect me with Your lawful things from Your unlawful things and enrich me with Your grace...","دُعَاءُ الرِّيحِ: اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا،...":"Supplication for the wind: Oh God, I ask you for its goodness and the best of what is in it...","دُعَاءُ الرَّعْدِ: سُبْحَانَ اللَّهِ الَّذِي يُسَبِّحُ ٱلرَّعۡدُ بِحَمۡدِهِۦ وَٱلۡمَلَٰٓئِكَةُ...":"Thunder supplication: Glory be to God, who glorifies the thunder with His praise and the angels...","دُعَاءُ زِيَارَةِ الْقُبُورِ: السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ،...":"Supplication for visiting graves: Peace be upon you, people of the land, both believers and Muslims...","دُعَاءُ نُزُولِ الْمَطَرِ: اللَّهُمَّ صَيِّبًا نَافِعًا":"Supplication for rain: O God, grant us a beneficial rain.","دُعَاءُ رُكُوبِ الدَّابَّةِ أَوِ السَّيَّارَةِ: بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبۡحَٰنَ ٱلَّذِي سَخَّرَ...":"The supplication of riding an animal or a car: In the name of God, praise be to God, Glory be to Him who has subjected...","دُعَاءُ السَّفَرِ: اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ...":"Travel supplication: Oh God, we ask you during this righteous journey...","دُعَاءُ الْمُسَافِرِ لِلْمُقِيمِ: أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ":"A traveler’s supplication for a resident: I entrust you to God, whose deposits are never lost.","دُعَاءُ الْمُقِيمِ لِلْمُسَافِرِ: أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ زَوَّدَكَ...":"The supplication of a resident for a traveler: I entrust to God your religion and your trust, and the end of your work He has provided for you...","دُعَاءُ النُّزُولِ فِي مَكَانٍ: أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا...":"Supplication for landing in a place: I seek refuge in the perfect words of God from the evil...","الدُّعَاءُ بَيْنَ السَّجْدَتَيْنِ: رَبِّ اغْفِرْ لِي رَبِّ اغْفِرْ لِي اللَّهُمَّ...":"The supplication between the two prostrations: Lord, forgive me, Lord, forgive me, O God...","دُعَاءُ مَنِ اسْتَصْعَبَ عَلَيْهِ أَمْرٌ: اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا...":"The supplication of one for whom a matter is difficult: Oh God, nothing is easy except what You have made easy...","دُعَاءُ الْخَوْفِ مِنَ الشِّرْكِ: اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ...":"Supplication for fear of polytheism: O God, I seek refuge in You from associating partners with You...","مَا يُقَالُ فِي الْمَجْلِسِ: رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ...":"What is said in the assembly: My Lord, forgive me and accept my repentance, for You are...","كَفَّارَةُ الْمَجْلِسِ: سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ...":"Atonement of the Council: Glory be to You, O God, and with Your praise, I bear witness that there is no god...","دُعَاءُ مَنْ رَأَى مُبْتَلًى: الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاهُ بِهِ...":"The supplication of someone who sees an afflicted person: Praise be to God who saved me from what He afflicted me with...","دُعَاءُ الْغَضَبِ: أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ":"Supplication of anger: I seek refuge in God from the accursed Satan.","الدُّعَاءُ لِلْمُتَزَوِّجِ: بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا...":"Prayer for the married person: May God bless you, and bless you, and bring you together...","دُعَاءُ الْمُتَزَوِّجِ لِنَفْسِهِ: اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا...":"A married man’s supplication for himself: Oh God, I ask you for the best of it and the best of what You have created...","الدُّعَاءُ قَبْلَ الْجِمَاعِ: بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ...":"Supplication before intercourse: In the name of God, O God, protect us from Satan, and protect us from Satan...","دُعَاءُ الْعُطَاسِ: إِذَا عَطَسَ أَحَدُكُمْ فَلْيَقُلْ: الْحَمْدُ لِلَّهِ، وَلْيَقُلْ...":"Supplication for sneezing: If one of you sneezes, let him say: Praise be to God, and say...","الدُّعَاءُ عِنْدَ إِفْطَارِ الصَّائِمِ: ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ...":"Supplication when the fasting person breaks his fast: the thirst is gone, the veins are moistened, and the reward is guaranteed if...","الدُّعَاءُ إِذَا أَفْطَرَ عِنْدَ أَهْلِ بَيْتٍ: أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ...":"Supplication when breaking the fast with a family: May the fasting people break their fast with you, and the righteous eat your food, and you pray...","دُعَاءُ رُؤْيَةِ الْهِلَالِ: اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ، وَالْإِيمَانِ...":"Supplication for sighting the crescent: God is Great, O God, grant us peace and faith...","دُعَاءُ مَنْ أُصِيبَ بِمُصِيبَةٍ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ اللَّهُمَّ أْجُرْنِي...":"The supplication of someone who has been afflicted by a calamity: To Allah we belong and to Him we shall return. O Allah, reward me...","الدُّعَاءُ لِلْمَرِيضِ فِي عِيَادَتِهِ: لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ. أَسْأَلُ...":"Praying for the sick person in his clinic: There is nothing wrong with purification, God willing. I ask...","دُعَاءُ الْمَرِيضِ الَّذِي يَئِسَ مِنْ حَيَاتِهِ: اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَأَلْحِقْنِي بِالرَّفِيقِ الْأَعْلَى":"The supplication of the sick person who has despaired of his life: O God, forgive me, have mercy on me, and join me with the Most High Companion.","مَا يُعَوَّذُ بِهِ الْأَوْلَادُ: أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ...":"What the children seek refuge with: I seek refuge with you with the perfect words of God from every devil...","دُعَاءُ لِقَاءِ الْعَدُوِّ وَذِي السُّلْطَانِ: حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ. اللَّهُمَّ إِنَّا نَجْعَلُكَ...":"Supplication for meeting the enemy and the one with authority: Allah suffices us, and He is the best disposer of affairs. Oh God, we make you...","دُعَاءُ صَلَاةِ الِاسْتِخَارَةِ: اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ...":"The supplication for the Istikhara prayer: O God, I seek guidance from You with Your knowledge, and I seek guidance from You with Your power, and I ask You...","دُعَاءُ سُجُودِ التِّلَاوَةِ: سَجَدَ وَجْهِي لِلَّذِي خَلَقَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ...":"The supplication for the prostration of recitation: My face prostrated to the One who created it, and its hearing and sight became severe...","دُعَاءُ الِاسْتِفْتَاحِ: اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ...":"The opening supplication: Oh God, distance me from my sins as You have distanced me from them...","دُعَاءُ دُخُولِ السُّوقِ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ...":"Supplication for entering the market: There is no god but God alone, without any partner...","عِنْدَ فِعْلِ الذَّنْبِ أَوِ ارْتِكَابِ الْمَعْصِيَةِ: مَا مِنْ عَبْدٍ يُذْنِبُ ذَنْبًا فَيَتَوَضَّأُ فَيُحْسِنُ...":"When committing a sin or committing a sin: No servant commits a sin and performs ablution and improves...","الدُّعَاءُ عِنْدَ سَمَاعِ أَصْوَاتِ الْحَيَوَانَاتِ: عِنْدَ صِيَاحِ الدِّيكِ: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ...":"Supplication when hearing animal voices: When a rooster crows: Oh God, I ask you from...","سَيِّدُ الِاسْتِغْفَارِ: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ،...":"Master of seeking forgiveness: O God, You are my Lord, there is no god but You...","الدُّعَاءُ إِذَا أَحْسَسْتَ بِوَجَعٍ فِي جَسَدِكَ: ضَعْ يَدَكَ عَلَى الَّذِي تَأَلَّمَ مِنْ جَسَدِكَ...":"Supplication if you feel pain in your body: Place your hand on the one who is in pain in your body...","مَا يَقُولُ وَيَفْعَلُ مَنْ أَذْنَبَ ذَنْبًا: مَا مِنْ عَبْدٍ يُذْنِبُ ذَنْبًا فَيُحْسِنُ الطُّهُورَ...":"What a person who has committed a sin says and does: There is no servant who commits a sin and purifies himself well...","مَا يُقَالُ عِنْدَ سَمَاعِ الْأَذَانِ: يَقُولُ مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ إِلَّا فِي...":"What is said when hearing the call to prayer: He says the same as what the muezzin says, except in...","عِنْدَ سَمَاعِ الْمُؤَذِّنِ (الشَّهَادَتَيْنِ): أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ...":"When the muezzin hears the two Shahadas: I bear witness that there is no god but God alone...","الصَّلَاةُ عَلَى النَّبِيِّ وَسُؤَالُ الْوَسِيلَةِ: إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ،...":"Blessings be upon the Prophet and the question of the means: If you hear the call, say what he says...","الدُّعَاءُ بَعْدَ النِّدَاءِ: اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ،...":"Supplication after the call: Oh God, Lord of this perfect supplication and the standing prayer...","مَا يُقَالُ بَعْدَ سَمَاعِ الْأَذَانِ: اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ....":"What is said after hearing the call to prayer: O God, may your blessings and peace be upon our master Muhammad....","مَا يُقَالُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ: الدُّعَاءُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ مُرَغَّبٌ فِيهِ وَمُسْتَحَبٌّ....":"What is said between the call to prayer and the iqama: Supplication between the call to prayer and the iqama is desirable and recommended....","نَصُّ صِيغَةِ الْأَذَانِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ — اللَّهُ أَكْبَرُ،...":"The text of the adhan formula: God is great, God is great - God is great,...","نَصُّ صِيغَةِ أَذَانِ الْفَجْرِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ — اللَّهُ أَكْبَرُ،...":"Text of the formula for the Fajr call to prayer: God is great, God is great - God is great,...","نَصُّ صِيغَةِ الْإِقَامَةِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ — أَشْهَدُ أَنْ...":"Text of the Iqama formula: God is great, God is great - I bear witness that...","الذِّكْرُ قَبْلَ الْوُضُوءِ: بِسْمِ اللَّهِ":"Dhikr before ablution: In the name of God.","الذِّكْرُ بَعْدَ الْوُضُوءِ: أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ...":"Dhikr after ablution: I bear witness that there is no god but Allah alone...","أَذْكَارُ الدُّخُولِ إِلَى الْمَنْزِلِ: بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى...":"Remembrances for entering the house: In the name of God we entered, and in the name of God we left, and upon...","أَذْكَارُ الْخُرُوجِ مِنَ الْمَنْزِلِ: بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ...":"Remembrances for leaving the house: In the name of God, I put my trust in God and there is no power...","الذِّكْرُ عِنْدَ الطَّعَامِ وَالشَّرَابِ: بِسْمِ اللَّهِ. فَإِنْ نَسِيَ فِي أَوَّلِهِ فَلْيَقُلْ:...":"Remembrance when eating and drinking: In the name of God. If he forgets at the beginning, let him say:...","الذِّكْرُ عِنْدَ شُرْبِ اللَّبَنِ: اللَّهُمَّ بَارِكْ لَنَا فِيهِ، وَزِدْنَا مِنْهُ.":"Remembrance when drinking milk: Oh God, bless it for us and increase it.","الذِّكْرُ عِنْدَ الْفَرَاغِ مِنَ الطَّعَامِ وَالشَّرَابِ: الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ مِنْ...":"Remembrance when one has finished eating and drinking: Praise be to God who fed me this man and provided me with...","أَذْكَارُ الضَّيْفِ: أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ...":"Remembrances of the guest: The fasting people broke their fast with you, the righteous ate your food, and you prayed...","هَدْيُ النَّبِيِّ ﷺ فِي الشُّرْبِ: كَانَ ﷺ يَشْرَبُ فِي ثَلَاثَةِ أَنْفَاسٍ، إِذَا...":"The guidance of the Prophet, peace and blessings of God be upon him, regarding drinking: He, peace and blessings of God be upon him, used to drink in three deep breaths, then...","الذِّكْرُ عِنْدَ الْخَلَاءِ: (بِسْمِ اللَّهِ) اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبْثِ وَالْخَبَائِثِ.":"Dhikr when going to the toilet: (In the name of God) Oh God, I seek refuge in You from wickedness and evil things.","الذِّكْرُ بَعْدَ الْخُرُوجِ مِنَ الْخَلَاءِ: غُفْرَانَكَ.":"Remembrance after leaving the toilet: Your forgiveness.","الذِّكْرُ عِنْدَ الْإِحْرَامِ: سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَاللَّهُ أَكْبَرُ":"Remembrance when entering ihram: Glory be to God, praise be to God, and God is great.","دُعَاءُ التَّلْبِيَةِ فِي الْحَجِّ وَالْعُمْرَةِ: لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ...":"The supplication of the Talbiyah during Hajj and Umrah: At your command, O God, at your command, you have no partner...","الدُّعَاءُ عِنْدَ رُؤْيَةِ الْكَعْبَةِ: اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، فَحَيِّنَا رَبَّنَا...":"Supplication when seeing the Kaaba: Oh God, you are the peace and from you is peace, so long live our Lord...","الدُّعَاءُ عِنْدَ اسْتِلَامِ الْحَجَرِ الْأَسْوَدِ: بِاسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ — لَا إِلَهَ...":"Supplication when touching the Black Stone: In the name of God and God is great - there is no god...","الدُّعَاءُ بَيْنَ الرُّكْنِ الْيَمَانِيِّ وَالْحَجَرِ الْأَسْوَدِ: رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ...":"The supplication between the Yemeni Corner and the Black Stone: Our Lord, give us goodness in this world and in the Hereafter...","الدُّعَاءُ فِي الطَّوَافِ: اللَّهُمَّ رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي...":"Supplication during Tawaf: Oh God, our Lord, give us goodness in this world and in...","الدُّعَاءُ بَعْدَ رَكْعَتَيِ الطَّوَافِ: اللَّهُمَّ اعْصِمْنِي بِدِينِكَ، وَطَاعَةِ رَسُولِكَ ﷺ. اللَّهُمَّ...":"The supplication after the two rak’ahs of Tawaf: O God, protect me with Your religion and obedience to Your Messenger, peace and blessings of God be upon him. Oh God...","الدُّعَاءُ عِنْدَ صُعُودِ الصَّفَا وَالْمَرْوَةِ: يُكَبِّرُ ثَلَاثًا وَيَقُولُ: لَا إِلَهَ إِلَّا اللَّهُ...":"Supplication when ascending Safa and Marwa: He says “Allahu Akbar” three times and says: There is no god but Allah...","الدُّعَاءُ عَلَى الصَّفَا: اللَّهُمَّ إِنَّكَ قُلْتَ: {اُدْعُونِي أَسْتَجِبْ لَكُمْ} وَإِنَّكَ...":"Supplication upon Safa: O God, You have said: {Call upon Me, I will respond to you} and You...","الدُّعَاءُ فِي السَّعْيِ بَيْنَ الصَّفَا وَالْمَرْوَةِ: رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ.":"Supplication in the journey between Safa and Marwah: My Lord, forgive and have mercy. Indeed, You are the Most Mighty, the Most Generous.","الدُّعَاءُ بِعَرَفَاتٍ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ...":"Supplication at Arafat: There is no god but Allah alone, without any partner...","دُعَاءُ السَّلَفِ الصَّالِحِ فِي عَرَفَاتٍ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ...":"The supplication of the righteous predecessors in Arafat: There is no god but Allah alone, without any partner...","الدُّعَاءُ عِنْدَ رَمْيِ جَمْرَةِ الْعَقَبَةِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ (عِنْدَ...":"Supplication when stoning Jamarat al-Aqaba: Allah is the greatest, Allah is the greatest, Allah is the greatest (when...","الذِّكْرُ عِنْدَ ذَبْحِ الْأَضَاحِيِّ: بِسْمِ اللَّهِ، اللَّهُمَّ تَقَبَّلْ مِنْ مُحَمَّدٍ وَآلِ...":"Remembrance when slaughtering sacrifices: In the name of God, O God, accept from Muhammad and his family...","دُعَاءُ الرُّجُوعِ مِنَ الْحَجِّ أَوِ الْعُمْرَةِ: اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ —...":"Supplication for returning from Hajj or Umrah: God is great, God is great, God is great -...","سُبْحَانَ اللَّهِ":"Praise God","اللَّهُ أَكْبَرُ":"God is great","أَسْتَغْفِرُ اللَّهَ":"I ask God for forgiveness","لَا إِلَهَ إِلَّا اللَّهُ":"There is no god but Allah","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ":"Glory be to God and praise be to Him","الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ":"Thanks be to God, Lord of all worlds","سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ":"Glory be to God and praise be to God","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ":"There is no power nor strength except in God","سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ":"Glory be to God Almighty and praise be to Him","اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ":"O God, bless and grant peace and blessings upon our master Muhammad","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ":"Glory be to God and praise be to Him, Glory be to God Almighty","الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ":"Praise be to God, a lot of good and blessed praise.","سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ...":"Glory be to God, praise be to God, there is no god but God, and God...","اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً...":"God is great, great, and praise be to God a lot, and glory be to God tomorrow...","لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ...":"There is no god but God alone, without any partner, to Him...","اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ...":"O God, bless Muhammad and the family of Muhammad as you have blessed...","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ":"I ask forgiveness from God and repent to Him","سُبْحَانَ اللَّهِ (×100) — الْحَمْدُ لِل...":"Glory be to God (×100) - Praise be to God...","دعاء يونس":"Yunus' prayer","الصيغة الأولى":"First formula","الصيغة الثالثة":"Third formula","─── أدعية من القرآن الكريم ───":"─── Supplications from the Holy Quran ───","─── أدعية من السنة النبوية ───":"─── Supplications from the Sunnah of the Prophet ───","الجامع":"The mosque","الحاكم":"Governor","Ibn Hibban (Mawarid al-Zam’an) · not among the Six Books؛ parts also in Muslim and al-Nasa’i":"Ibn Hibban (Mawarid al-Zam’an) · not among the Six Books; parts also in Muslim and al-Nasa'i","Ibn Hibban and al-Hakim and al-Tabarani · not among the Six Books؛ parts also in al-Bukhari and Muslim":"Ibn Hibban and al-Hakim and al-Tabarani · not among the Six Books; parts also in al-Bukhari and Muslim","al-Tabarani and al-Hakim · not among the Six Books؛ core supplication also in al-Tirmidhi and al-Nasa’i":"al-Tabarani and al-Hakim · not among the Six Books; core supplication also in al-Tirmidhi and al-Nasa’i","─── 🌅 أذكار الصباح ───":"─── 🌅 Morning supplications ───","O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything. I bear witness that there is no god but You. I seek refuge in You from the evil of myself, from the evil of Satan and his شرك, and from committing harm against myself or bringing it upon any Muslim":"O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything. I bear witness that there is no god but You. I seek refuge in You from the evil of myself, from the evil of Satan and his polytheism, and from committing harm against myself or bringing it upon any Muslim","─── 🌙 أذكار المساء ───":"─── 🌙 Evening Remembrance ───","─── 🕌 أذكار بعد الصلاة المفروضة ───":"─── 🕌 Remembrances after the obligatory prayer ───","─── 🌙 أذكار النوم والأحلام ───":"─── 🌙 Remembrance of sleep and dreams ───","─── ⏰ أذكار الاستيقاظ ───":"─── ⏰ Waking up supplications ───","─── 🕋 أذكار المسجد ───":"─── 🕋 Mosque remembrances ───","─── 📌 أذكار متفرقة ───":"─── 📌 Various remembrances ───","دُعَاءُ لُبْسِ الثَّوْبِ · Abu Dawud and al-Tirmidhi":"Supplication for putting on a garment · Abu Dawud and al-Tirmidhi","دُعَاءُ لُبْسِ الثَّوْبِ الْجَدِيدِ · Abu Dawud and al-Tirmidhi":"Supplication for wearing new clothes · Abu Dawud and al-Tirmidhi","دُعَاءُ الْكَرْبِ · al-Bukhari and Muslim and Abu Dawud":"Supplication of distress · al-Bukhari and Muslim and Abu Dawud","دُعَاءُ الْهَمِّ وَالْحَزَنِ · Ahmad and Ibn Hibban and al-Bukhari":"Supplication for worry and sadness Ahmad and Ibn Hibban and al-Bukhari","دُعَاءُ قَضَاءِ الدَّيْنِ · al-Tirmidhi":"Supplication for repayment of debt · al-Tirmidhi","دُعَاءُ الرِّيحِ · al-Tirmidhi and Ahmad":"The supplication of the wind · al-Tirmidhi and Ahmad","دُعَاءُ الرَّعْدِ · الموطأ":"Thunder supplication · Al-Muwatta","دُعَاءُ زِيَارَةِ الْقُبُورِ · Muslim":"Supplication for visiting graves · Muslim","دُعَاءُ نُزُولِ الْمَطَرِ · al-Bukhari":"Supplication for rain to fall · al-Bukhari","دُعَاءُ رُكُوبِ الدَّابَّةِ أَوِ السَّيَّارَةِ · Abu Dawud and al-Tirmidhi":"The supplication of riding an animal or a car · Abu Dawud and al-Tirmidhi","دُعَاءُ السَّفَرِ · Muslim":"Supplication for travel · Muslim","دُعَاءُ الْمُسَافِرِ لِلْمُقِيمِ · Ahmad and Ibn Majah":"The traveler’s supplication for the resident · Ahmad and Ibn Majah","دُعَاءُ الْمُقِيمِ لِلْمُسَافِرِ · al-Tirmidhi and Ahmad":"The resident’s supplication for the traveler · al-Tirmidhi and Ahmad","دُعَاءُ النُّزُولِ فِي مَكَانٍ · Muslim":"Supplication for landing in a place · Muslim","الدُّعَاءُ بَيْنَ السَّجْدَتَيْنِ · Abu Dawud and Ibn Majah":"Supplication between the two prostrations · Abu Dawud and Ibn Majah","دُعَاءُ مَنِ اسْتَصْعَبَ عَلَيْهِ أَمْرٌ · Ibn Hibban":"A supplication for one for whom something is difficult · Ibn Hibban","دُعَاءُ الْخَوْفِ مِنَ الشِّرْكِ · Ahmad":"Supplication for fear of polytheism · Ahmad","مَا يُقَالُ فِي الْمَجْلِسِ · Abu Dawud and al-Tirmidhi":"What is said in the assembly · Abu Dawud and al-Tirmidhi","كَفَّارَةُ الْمَجْلِسِ · Abu Dawud and al-Tirmidhi and al-Nasa’i":"Atonement of the Council · Abu Dawud and al-Tirmidhi and al-Nasa’i","دُعَاءُ مَنْ رَأَى مُبْتَلًى · al-Tirmidhi":"The supplication of one who sees one afflicted · al-Tirmidhi","دُعَاءُ الْغَضَبِ · al-Bukhari and Muslim":"Supplication of anger · al-Bukhari and Muslim","الدُّعَاءُ لِلْمُتَزَوِّجِ · Abu Dawud and al-Tirmidhi":"Prayers for the married · Abu Dawud and al-Tirmidhi","دُعَاءُ الْمُتَزَوِّجِ لِنَفْسِهِ · Abu Dawud and Ibn Majah":"A married man’s supplication for himself · Abu Dawud and Ibn Majah","الدُّعَاءُ قَبْلَ الْجِمَاعِ · al-Bukhari and Muslim":"Supplication before intercourse · al-Bukhari and Muslim","دُعَاءُ الْعُطَاسِ · al-Bukhari":"Supplication for sneezing · al-Bukhari","الدُّعَاءُ عِنْدَ إِفْطَارِ الصَّائِمِ · Abu Dawud":"Supplication upon breaking the fasting person · Abu Dawud","الدُّعَاءُ إِذَا أَفْطَرَ عِنْدَ أَهْلِ بَيْتٍ · Abu Dawud and Ibn Majah":"Supplication when breaking the fast with the family · Abu Dawud and Ibn Majah","دُعَاءُ رُؤْيَةِ الْهِلَالِ · al-Tirmidhi and Ahmad":"Supplication for sighting the crescent · al-Tirmidhi and Ahmad","دُعَاءُ مَنْ أُصِيبَ بِمُصِيبَةٍ · Muslim":"Supplication for someone who has been afflicted by a calamity · Muslim","الدُّعَاءُ لِلْمَرِيضِ فِي عِيَادَتِهِ · al-Bukhari and Abu Dawud and al-Tirmidhi":"Praying for the sick person in his clinic · al-Bukhari and Abu Dawud and al-Tirmidhi","دُعَاءُ الْمَرِيضِ الَّذِي يَئِسَ مِنْ حَيَاتِهِ · al-Bukhari and Muslim":"The supplication of the sick person who has despaired of his life · al-Bukhari and Muslim","مَا يُعَوَّذُ بِهِ الْأَوْلَادُ · al-Bukhari":"What children seek refuge with · al-Bukhari","دُعَاءُ لِقَاءِ الْعَدُوِّ وَذِي السُّلْطَانِ · al-Bukhari and Abu Dawud":"Supplication for meeting the enemy and the one with authority · al-Bukhari and Abu Dawud","دُعَاءُ صَلَاةِ الِاسْتِخَارَةِ · al-Bukhari":"Supplication for Istikhara prayer · al-Bukhari","دُعَاءُ سُجُودِ التِّلَاوَةِ · al-Tirmidhi and Ahmad":"Supplication for prostration of recitation · al-Tirmidhi and Ahmad","دُعَاءُ الِاسْتِفْتَاحِ · al-Bukhari and Muslim and Abu Dawud":"The opening supplication · al-Bukhari and Muslim and Abu Dawud","دُعَاءُ دُخُولِ السُّوقِ · al-Tirmidhi and Ibn Majah and al-Hakim":"Supplication for entering the market · al-Tirmidhi and Ibn Majah and al-Hakim","عِنْدَ فِعْلِ الذَّنْبِ أَوِ ارْتِكَابِ الْمَعْصِيَةِ · Abu Dawud and al-Tirmidhi":"When committing a sin or committing a sin · Abu Dawud and al-Tirmidhi","الدُّعَاءُ عِنْدَ سَمَاعِ أَصْوَاتِ الْحَيَوَانَاتِ · Agreed upon and Abu Dawud":"Supplication when hearing animal voices · Agreed upon and Abu Dawud","سَيِّدُ الِاسْتِغْفَارِ · al-Bukhari":"The Master of Asking Forgiveness · al-Bukhari","الدُّعَاءُ إِذَا أَحْسَسْتَ بِوَجَعٍ فِي جَسَدِكَ · Muslim":"Supplication if you feel pain in your body · Muslim","مَا يَقُولُ وَيَفْعَلُ مَنْ أَذْنَبَ ذَنْبًا · Abu Dawud and al-Tirmidhi":"What someone who has committed a sin says and does Abu Dawud and al-Tirmidhi","─── 📢 أذكار الأذان ───":"─── 📢 Remembrance of the Adhan ───","مَا يُقَالُ عِنْدَ سَمَاعِ الْأَذَانِ · al-Bukhari and Muslim":"What is said when hearing the call to prayer · al-Bukhari and Muslim","عِنْدَ سَمَاعِ الْمُؤَذِّنِ (الشَّهَادَتَيْنِ) · Muslim":"Upon hearing the muezzin (the Shahada) · Muslim","الصَّلَاةُ عَلَى النَّبِيِّ وَسُؤَالُ الْوَسِيلَةِ · Muslim":"Blessings be upon the Prophet and the question of the means · Muslim","الدُّعَاءُ بَعْدَ النِّدَاءِ · al-Bukhari":"The supplication after the call · al-Bukhari","مَا يُقَالُ بَعْدَ سَمَاعِ الْأَذَانِ · Muslim and al-Bukhari والبيهقي":"What is said after hearing the call to prayer · Muslim and al-Bukhari and Al-Bayhaqi","مَا يُقَالُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ · Abu Dawud and al-Tirmidhi and Ahmad":"What is said between the call to prayer and the iqama · Abu Dawud and al-Tirmidhi and Ahmad","نَصُّ صِيغَةِ الْأَذَانِ · al-Bukhari and Muslim and Abu Dawud":"The text of the adhan formula · al-Bukhari and Muslim and Abu Dawud","نَصُّ صِيغَةِ أَذَانِ الْفَجْرِ · Abu Dawud and al-Nasa’i":"The text of the formula for the dawn call to prayer · Abu Dawud and al-Nasa’i","نَصُّ صِيغَةِ الْإِقَامَةِ · al-Bukhari and Muslim and Abu Dawud":"Text of the Iqama formula · al-Bukhari and Muslim and Abu Dawud","─── 💧 أذكار الوضوء ───":"─── 💧 Ablution Remembrances ───","الذِّكْرُ قَبْلَ الْوُضُوءِ · Abu Dawud and Ibn Majah":"Dhikr before ablution · Abu Dawud and Ibn Majah","الذِّكْرُ بَعْدَ الْوُضُوءِ · Muslim and al-Tirmidhi and al-Nasa’i":"Dhikr after ablution · Muslim and al-Tirmidhi and al-Nasa’i","─── 🏠 أذكار دخول وخروج المنزل ───":"─── 🏠 Remembrances for entering and leaving the house ───","أَذْكَارُ الدُّخُولِ إِلَى الْمَنْزِلِ · Abu Dawud":"Remembrances of entering the house · Abu Dawud","أَذْكَارُ الْخُرُوجِ مِنَ الْمَنْزِلِ · Abu Dawud and al-Tirmidhi":"Remembrances for leaving the house · Abu Dawud and al-Tirmidhi","─── 🍽️ أذكار الطعام والشراب والضيف ───":"─── 🍽️ Remembrances for food, drink, and guests ───","الذِّكْرُ عِنْدَ الطَّعَامِ وَالشَّرَابِ · Abu Dawud and al-Tirmidhi":"Remembrance of food and drink · Abu Dawud and al-Tirmidhi","الذِّكْرُ عِنْدَ شُرْبِ اللَّبَنِ · al-Tirmidhi":"Remembrance when drinking milk · al-Tirmidhi","الذِّكْرُ عِنْدَ الْفَرَاغِ مِنَ الطَّعَامِ وَالشَّرَابِ · Abu Dawud and al-Tirmidhi and Ibn Majah and al-Bukhari":"Dhikr when one has finished eating and drinking · Abu Dawud and al-Tirmidhi and Ibn Majah and al-Bukhari","أَذْكَارُ الضَّيْفِ · Abu Dawud and Ibn Majah":"Remembrances of the guest · Abu Dawud and Ibn Majah","هَدْيُ النَّبِيِّ ﷺ فِي الشُّرْبِ · من هديه ﷺ":"The guidance of the Prophet, peace and blessings of God be upon him, regarding drinking. From his guidance, peace and blessings be upon him.","─── 🚿 أذكار دخول وخروج الخلاء ───":"─── 🚿 Remembrances for entering and leaving the toilet ───","الذِّكْرُ عِنْدَ الْخَلَاءِ · al-Bukhari and Muslim":"Remembrance in the privacy · al-Bukhari and Muslim","الذِّكْرُ بَعْدَ الْخُرُوجِ مِنَ الْخَلَاءِ · Abu Dawud and al-Tirmidhi and Ibn Majah":"Dhikr after leaving the toilet · Abu Dawud and al-Tirmidhi and Ibn Majah","─── 🧳 أذكار الحج والعمرة ───":"─── 🧳 Remembrances for Hajj and Umrah ───","الذِّكْرُ عِنْدَ الْإِحْرَامِ · من أذكار الحج":"The dhikr when entering ihram is one of the dhikr of Hajj","دُعَاءُ التَّلْبِيَةِ فِي الْحَجِّ وَالْعُمْرَةِ · al-Bukhari and Muslim":"The Talbiyah supplication during Hajj and Umrah · al-Bukhari and Muslim","الدُّعَاءُ عِنْدَ رُؤْيَةِ الْكَعْبَةِ · Ibn Abi Shaybah والبيهقي":"Supplication upon seeing the Kaaba · Ibn Abi Shaybah and Al-Bayhaqi","الدُّعَاءُ عِنْدَ اسْتِلَامِ الْحَجَرِ الْأَسْوَدِ · al-Tabarani والبيهقي":"Supplication upon receiving the Black Stone · al-Tabarani and Al-Bayhaqi","الدُّعَاءُ بَيْنَ الرُّكْنِ الْيَمَانِيِّ وَالْحَجَرِ الْأَسْوَدِ · Abu Dawud and Ahmad":"Supplication between the Yemeni Corner and the Black Stone · Abu Dawud and Ahmad","الدُّعَاءُ فِي الطَّوَافِ · al-Tabarani والبيهقي":"Supplication during Tawaf · al-Tabarani and Al-Bayhaqi","الدُّعَاءُ بَعْدَ رَكْعَتَيِ الطَّوَافِ · من أذكار الحج":"The supplication after the two rak’ahs of Tawaf is one of the supplications of Hajj","الدُّعَاءُ عِنْدَ صُعُودِ الصَّفَا وَالْمَرْوَةِ · Muslim and Ahmad":"Supplication upon ascending Safa and Marwah · Muslim and Ahmad","الدُّعَاءُ عَلَى الصَّفَا · البيهقي":"Supplication upon Al-Safa · Al-Bayhaqi","الدُّعَاءُ فِي السَّعْيِ بَيْنَ الصَّفَا وَالْمَرْوَةِ · al-Tabarani والبيهقي":"Supplication in the journey between Safa and Marwah · al-Tabarani and Al-Bayhaqi","الدُّعَاءُ بِعَرَفَاتٍ · al-Tirmidhi and al-Tabarani":"Supplication at Arafat · al-Tirmidhi and al-Tabarani","دُعَاءُ السَّلَفِ الصَّالِحِ فِي عَرَفَاتٍ · من دعاء السلف":"The supplication of the righteous predecessors in Arafat · From the supplications of the righteous predecessors","الدُّعَاءُ عِنْدَ رَمْيِ جَمْرَةِ الْعَقَبَةِ · al-Tabarani والبيهقي":"Supplication when stoning Jamrat al-Aqaba · al-Tabarani and Al-Bayhaqi","الذِّكْرُ عِنْدَ ذَبْحِ الْأَضَاحِيِّ · Muslim":"Remembrance when slaughtering sacrifices · Muslim","دُعَاءُ الرُّجُوعِ مِنَ الْحَجِّ أَوِ الْعُمْرَةِ · al-Bukhari and Muslim":"Supplication for returning from Hajj or Umrah · al-Bukhari and Muslim","─── 📿 تسابيح ───":"─── 📿 Praises ───","الفضل: يُكْتَبُ لَهُ أَلْفُ حَسَنَةٍ أَوْ يُحَطُّ عَنْهُ أَلْفُ خَطِيئَةٍ · Muslim":"Favor: A thousand good deeds are recorded for him or a thousand sins are erased from him · Muslim","الفضل: مَنْ قَالَ اللَّهُ أَكْبَرُ كُتِبَتْ لَهُ عِشْرُونَ حَسَنَةً وَحُطَّتْ عَنْهُ عِشْرُونَ سَيِّئَةً · al-Nasa’i in al-Sunan al-Kubra and Ahmad · not among the Six Books":"Credit: Whoever says, “Allahu is the greatest,” twenty good deeds are recorded for him and twenty bad deeds are erased from him · al-Nasa’i in al-Sunan al-Kubra and Ahmad · not among the Six Books","الفضل: لِفِعْلِ الرَّسُولِ ﷺ · al-Bukhari":"Credit: for the actions of the Messenger, may God bless him and grant him peace. · al-Bukhari","الفضل: أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ · al-Tirmidhi and Ibn Majah":"Credit: The best remembrance: There is no god but Allah · al-Tirmidhi and Ibn Majah","الفضل: مَنْ قَالَهَا مِائَةَ مَرَّةٍ فِي يَوْمٍ حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ · al-Bukhari and Muslim":"Credit: Whoever says it a hundred times in a day, his sins will be forgiven, even if they are like the foam of the sea · al-Bukhari and Muslim","الفضل: تَمْلَأُ مِيزَانَ الْعَبْدِ بِالْحَسَنَاتِ · Muslim":"Favor: It fills the servant’s scale with good deeds · Muslim","الفضل: تَمْلَآنِ مَا بَيْنَ السَّمَاوَاتِ وَالْأَرْضِ · Muslim":"Al-Fadl: You fill what is between the heavens and the earth · Muslim","الفضل: كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ · al-Bukhari and Muslim":"Credit: one of the treasures of Paradise · al-Bukhari and Muslim","الفضل: غُرِسَتْ لَهُ نَخْلَةٌ فِي الْجَنَّةِ · al-Tirmidhi":"Credit: A palm tree was planted for him in Paradise · al-Tirmidhi","الفضل: مَنْ صَلَّى عَلَى النَّبِيِّ ﷺ مَرَّةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا · Muslim":"Credit: Whoever sends blessings upon the Prophet, peace and blessings be upon him, once, may God bless him ten times. · Muslim","الفضل: ثَقِيلَتَانِ فِي الْمِيزَانِ حَبِيبَتَانِ إِلَى الرَّحْمَنِ · al-Bukhari and Muslim":"Credit: Two heavy things in the scale, dear to the Most Gracious · al-Bukhari and Muslim","الفضل: رَأَيْتُ اثْنَيْ عَشَرَ مَلَكًا يَبْتَدِرُونَهَا أَيُّهُمْ يَرْفَعُهَا · Muslim":"Al-Fadl: I saw twelve angels hastening to see which of them would raise it · Muslim","الفضل: أَحَبُّ الْكَلَامِ إِلَى اللَّهِ, وَمُكَفِّرَاتٌ لِلذُّنُوبِ, وَغَرْسُ الْجَنَّةِ, وَهِيَ الْبَاقِيَاتُ الصَّالِحَاتُ · Muslim and al-Tirmidhi":"Credit: The most beloved of speech to God, expiation of sins, and the planting of Paradise, which are the everlasting righteous deeds · Muslim and al-Tirmidhi","الفضل: عَجِبْتُ لَهَا, فُتِحَتْ لَهَا أَبْوَابُ السَّمَاءِ · Muslim":"Credit: I am amazed at her, the gates of heaven were opened for her · Muslim","الفضل: مَنْ قَالَهَا مِائَةَ مَرَّةٍ كَانَتْ لَهُ عَدْلَ عَشْرِ رِقَابٍ وَمِئَةَ حَسَنَةٍ وَحِرْزًا مِنَ الشَّيْطَانِ يَوْمَهُ · al-Bukhari and Muslim":"Credit: Whoever says it a hundred times will have the equivalent of ten freed slaves, a hundred good deeds, and a protection from Satan on his day · al-Bukhari and Muslim","الفضل: مِنَ الْبَاقِيَاتِ الصَّالِحَاتِ, وَ«لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ · al-Bukhari and Muslim":"Credit: from the everlasting righteous deeds, and “there is no power nor strength except with Allah” is one of the treasures of Paradise · al-Bukhari and Muslim","الفضل: خَيْرُ الدُّنْيَا وَالْآخِرَةِ · Muslim":"Credit: the best of this world and the hereafter · Muslim","الفضل: تُحَطُّ عَنْهُ عَشْرُ خَطَايَا وَيُرْفَعُ لَهُ عَشْرُ دَرَجَاتٍ وَيُصَلِّي اللَّهُ عَلَيْهِ عَشْرًا وَتُعْرَضُ عَلَى الرَّسُولِ ﷺ · al-Bukhari and Muslim (wording) and al-Nasa’i (virtue)":"Virtue: Ten sins are removed from him, he is raised ten degrees, God blesses him ten times, and they are presented to the Messenger, peace and blessings be upon him. · al-Bukhari and Muslim (wording) and al-Nasa’i (virtue)","الفضل: كَانَ النَّبِيُّ ﷺ يَسْتَغْفِرُ اللَّهَ وَيَتُوبُ إِلَيْهِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً فِي الْيَوْمِ (al-Bukhari) · al-Bukhari":"Credit: The Prophet, peace and blessings be upon him, used to ask God for forgiveness and repent to Him more than seventy times a day (al-Bukhari) · al-Bukhari","🛠️ أدوات وخدمات":"🛠️ Tools and services","🔒 سياسة الخصوصية · Privacy Policy":"🔒 Privacy Policy · Privacy Policy","راسلنا":"Message us","الاسم (اختياري)":"Name (optional)","بريدك الإلكتروني (اختياري)":"Your email (optional)","الموضوع":"the topic","💡 اقتراح":"💡 Suggestion","🔧 مشكلة تقنية":"🔧 Technical problem","➕ إضافة محتوى":"➕ Add content","📩 أخرى":"📩 Other","رسالتك":"Your message","إلغاء":"cancellation","✉️ إرسال":"✉️ Submit","تحميل التطبيق":"Download the application","تطبيق أندرويد (APK)":"Android Application (APK)","معاينة التطبيق":"Preview the application","تحميل مباشر":"Direct download","🕌 حان وقت الأذان":"🕌 It's time for the call to prayer","إيقاف":"Off","تبديل الوضع الليلي / Dark Mode":"Toggle Night Mode / Dark Mode","إعادة تحميل":"Reload","فتح الموقع الرئيسي / Open main site":"Open the main site","شاهد الفيديو التعريفي / Watch intro video":"Watch the introductory video","يوتيوب":"YouTube","الصلاة على النبي ﷺ · يوتيوب":"Prayers upon the Prophet, peace and blessings be upon him, YouTube","فيسبوك":"Facebook","الصلاة على النبي ﷺ · فيسبوك":"Prayers upon the Prophet, peace and blessings of God be upon him. Facebook","مشاركة المحطة الحالية / Share this station":"Share the current station","سجل الاستماع / Listening history":"Listening history","علم فلسطين":"Flag of Palestine","نسخ رابط المحطة":"Copy the station link","مشاركة المحطة الحالية":"Share the current station","تحميل المقطع الحالي للاستماع بدون إنترنت":"Download the current clip to listen offline","تحميل المقطع الحالي":"Load the current clip","حذف كل المفضلة":"Delete all favorites","رواية حفص عن عاصم | Hafs 'an 'Asim":"Narration of Hafs on the authority of Asim Hafs 'an' Asim","الصق كود الزر أو قائمة data-urls هنا...":"Paste the button code or list of data-urls here...","الرابط القديم (المعطل)":"Old (broken) link","الرابط الجديد (البديل)":"New link (alternative)","الكود المحدَّث سيظهر هنا...":"The updated code will appear here...","إغلاق / Close":"Close / Close","إغلاق البحث":"Close search","بحث صوتي، أو قل: شغّل / أوقف / التالي / السابق / ارفع الصوت / اخفض الصوت / اكتم الصوت / فك الكتم / شغّل قناة كذا":"Voice search, or say: Play / Pause / Next / Previous / Volume up / Volume down / Mute / Unmute / Play so-and-so channel","بحث أو أمر صوتي":"Search or voice command","مسح البحث":"Clear search","افتح المصحف من خلال الصورة":"Open the Qur’an through the image","Click ⏭️ / Shift+Click ⏮️ / Ctrl+Click 🔗 الرابط الحالي / Ctrl+Shift+Click 🔗 كل الروابط":"Click ⏭️ / Shift+Click ⏮️ / Ctrl+Click 🔗 Current link / Ctrl+Shift+Click 🔗 All links","تصفير جميع العدادات":"All counters reset","أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ. قال رسول الله ﷺ: «قُلْ هُوَ اللَّهُ أَحَدٌ وَالمُعَوِّذَتَيْنِ حين تُصبح وحين تمسي ثلاث مرات تكفيك من كل شيء» رواه أبو داود والترمذي (حديث صحيح)":"I seek refuge in God from Satan, the accursed. In the name of God, the Most Gracious, the Most Merciful. Say, “He is God, One, God, the Eternal, He begets not, nor is He begotten, and there is no equal to Him.” Sunday. The Messenger of God, peace and blessings of God be upon him, said: “Say, ‘He is God, One.’” Narrated by Abu Dawud and Al-Tirmidhi (authentic hadith)","أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِن شَرِّ مَا خَلَقَ، وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ. قال رسول الله ﷺ: كان النبي ﷺ إذا أمسى وإذا أصبح قرأ «المعوذتين» و«قل هو الله أحد» ثلاث مرات 📚 رواه أبو داود والترمذي (حديث صحيح)":"I seek refuge in God from the accursed Satan. In the name of God, the Most Gracious, the Most Merciful. Say, I seek refuge in the Lord of creation, from the evil of what He has created, from the evil of the darkness when it approaches, and from the evil of Blowing into the knots, and from the evil of an envier when he is envious. The Messenger of God, peace and blessings of God be upon him, said: In the evening and in the morning, the Prophet, peace and blessings of God be upon him, would recite “Al-Mu’awwidhatayn” and “Say, ‘He is God, One’” three times. Narrated by Abu Dawud and Al-Tirmidhi (authentic hadith)","أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَٰهِ النَّاسِ، مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ. قال رسول الله ﷺ: كان النبي ﷺ إذا أمسى وإذا أصبح نفث في يديه بـ «قل هو الله أحد» و«المعوذتين» ومسح بهما ما استطاع من جسده 📚 رواه البخاري ومسلم":"I seek refuge in God from the accursed Satan. In the name of God, the Most Gracious, the Most Merciful. Say, I seek refuge in the Lord of the people, the King of the people, the God of the people, from the evil of obsessiveness. The deceiver, the one who whispers in people's hearts, is from heaven and people. The Messenger of God, peace and blessings of God be upon him, said: Every evening and the morning, the Prophet, peace and blessings of God be upon him, would blow on his hands “Say, ‘He is God, One’” and “Al-Mu’awwidhatayn” and wipe with them as much of his body as he could. Narrated by Al-Bukhari and Muslim.","اللّهُـمَّ إِنِّـي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ. قال رسول الله ﷺ: «من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار» رواه أبو داود والترمذي":"Oh God, I bear witness in the morning to You and to bear witness to the bearers of Your throne, to Your angels, and to all of Your creation, that You are God, there is no god but You alone. Your partner, and Muhammad is Your servant and Messenger. The Messenger of God, peace and blessings be upon him, said: “Whoever says it four times in the morning or evening, God will free him from Hell.” Narrated by Abu Dawud and Al-Tirmidhi.","اللّهُـمَّ إِنِّـي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ. قال رسول الله ﷺ: «من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار» رواه أبو داود والترمذي":"Oh God, in the evening I bear witness to you, and I bear witness to the bearers of your throne, your angels, and all of your creation, that you are God, there is no god but You alone, without any partner. Yours, and Muhammad is Your servant and Messenger. The Messenger of God, peace and blessings be upon him, said: “Whoever says it four times in the morning or evening, God will free him from Hell.” Narrated by Abu Dawud and Al-Tirmidhi.","أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ. قال رسول الله ﷺ: «أصبحنا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد ﷺ وعلى ملة أبينا إبراهيم حنيفًا مسلمًا وما كان من المشركين» رواه أحمد وأبو داود (حديث صحيح)":"We have risen to the nature of Islam, to the word sincerity, to the religion of our Prophet Muhammad, peace and blessings of God be upon him, and to the religion of our father Abraham, an upright Muslim, and he was not From the polytheists. The Messenger of God, peace and blessings of God be upon him, said: “We have become upon the nature of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad, peace and blessings of God be upon him, and upon the religion of our father Abraham, an upright Muslim, and he was not of the polytheists.” Narrated by Ahmad and Abu Dawud (authentic hadith)","أَمْسَيْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ. قال رسول الله ﷺ: «أمسينا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد ﷺ وعلى ملة أبينا إبراهيم حنيفًا مسلمًا وما كان من المشركين» رواه أحمد وأبو داود (حديث صحيح)":"We passed the evening on the nature of Islam, on the word of sincerity, on the religion of our Prophet Muhammad, peace and blessings of God be upon him, and on the religion of our father Abraham, an upright Muslim, and he was not of The polytheists. The Messenger of God, peace and blessings of God be upon him, said: “We spent the evening following the nature of Islam, the word sincerity, the religion of our Prophet Muhammad, peace and blessings of God be upon him, and the religion of our father Abraham, an upright Muslim, and he was not of the polytheists.” Narrated by Ahmad and Abu Dawud (authentic hadith)","أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ. قال رسول الله ﷺ: «إذا أصبح أحدكم فليقل: أصبحنا وأصبح الملك لله رب العالمين…» رواه مسلم":"We have come and the kingdom belongs to God, Lord of the worlds. Oh God, I ask you for the goodness of this day: its conquest, its victory, its light, and its blessing. And guide it, and I seek refuge in You from the evil of what is in it and the evil of what comes after it. The Messenger of God, peace and blessings be upon him, said: “When one of you wakes up in the morning, let him say: We have risen and the kingdom belongs to God, Lord of the worlds...” Narrated by Muslim.","أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ فَتْحَهَا وَنَصْرَهَا وَنُورَهَا وَبَرَكَتَهَا وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا. قال رسول الله ﷺ: «إذا أمسى أحدكم فليقل: أمسينا وأمسى الملك لله رب العالمين…» رواه مسلم":"Our evening and evening belongs to God, Lord of the worlds. Oh God, I ask you for the goodness of this night, its conquest, its victory, its light and its blessing. And He guided it, and I seek refuge in You from the evil of what is in it and the evil of what comes after it. The Messenger of God, peace and blessings of God be upon him, said: “When evening comes, let one of you say: We have entered the evening, and the kingdom belongs to God, Lord of the worlds...” Narrated by Muslim.","اللّهُـمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ. قال رسول الله ﷺ: «من قالها حين يصبح فقد أدى شكر يومه» رواه أبو داود (حديث حسن)":"Oh God, whatever blessing has befallen me or any of Your creation is from You alone, without any partner. To You is praise and thanks to You. The Messenger of God, peace and blessings be upon him, said: “Whoever says it in the morning has fulfilled the gratitude of his day.” Narrated by Abu Dawud (Hasan Hadith)","اللّهُـمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ. قال رسول الله ﷺ: «من قالها حين يمسي فقد أدى شكر يومه» رواه أبو داود (حديث حسن)":"Oh God, whatever blessing has befallen me or any of Your creation is from You alone, without any partner. To You is praise and thanks to You. The Messenger of God, peace and blessings be upon him, said: “Whoever says it in the evening has fulfilled his day’s gratitude.” Narrated by Abu Dawud (Hasan Hadith)","اللّهُـمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ. قال رسول الله ﷺ: «اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور» رواه الترمذي (حديث حسن)":"Oh God, by you we have become in the morning, by you we have been in the evening, by you we live, by you we die, and to you is the resurrection. The Messenger of God, peace and blessings be upon him, said: “O God, by You we have become in the morning, and by You we have entered the evening, and by You we live, and by You we die, and to You is the resurrection.” Narrated by Al-Tirmidhi (good hadith)","اللّهُـمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ. قال رسول الله ﷺ: «اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير» رواه الترمذي (حديث حسن صحيح)":"Oh God, by you we have entered the evening and by you we have become in the morning, by you we live and by you we die, and to you is the return. The Messenger of God, peace and blessings of God be upon him, said: “O God, by You we have entered the evening, and by You we have become in the morning, and by You we live, and by You we die, and to You is the return.” Narrated by Al-Tirmidhi (a good and authentic hadith)","يَا حَيُّ يَا قيُّومُ بِرَحْمَتِكَ أسْتَغِيثُ أصْلِحْ لِي شَأنِي كُلَّهُ وَلاَ تَكِلْنِي إلَى نَفْسِي طَـرْفَةَ عَيْنٍ.":"O Ever-Living, O Ever-Living, by Your mercy I seek help. Reconcile all my affairs for me and do not leave me to myself for the blink of an eye.","رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا. قال رسول الله ﷺ: «من قال: رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا حين يصبح وحين يمسي، كان حقًا على الله أن يرضيه يوم القيامة» رواه أبو داود والنسائي (حديث صحيح)":"I am satisfied with God as my Lord, with Islam as my religion, and with Muhammad, peace and blessings be upon him, as my Prophet. The Messenger of God, peace and blessings of God be upon him, said: “Whoever says: I am satisfied with God as my Lord, with Islam as my religion, and with Muhammad, peace and blessings of God be upon him, as a Prophet when he is in the morning and when he is in the evening, it is God’s duty to please him on the Day of Resurrection.” Narrated by Abu Dawud and Al-Nasa’i (Sahih Hadith)","بِسْمِ اللَّهِ الَّذِي لا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ. قال رسول الله ﷺ: «من قال: بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم، ثلاث مرات حين يصبح وحين يمسي لم يضره شيء» رواه أبو داود والترمذي (حديث صحيح)":"In the name of God, with whose name nothing on earth or in heaven is harmed, and He is the All-Hearing, the All-Knowing. The Messenger of God, peace and blessings of God be upon him, said: “Whoever says: In the name of God, with whose name nothing on earth or in heaven harms, and He is the All-Hearing, the All-Knowing, three times in the morning and in the evening, nothing will harm him.” Narrated by Abu Dawud and Al-Tirmidhi (Sahih Hadith)","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ. قال رسول الله ﷺ: «لقد قلت بعدك أربع كلمات، لو وُزنت بما قلتِ لوزنتهن: سبحان الله وبحمده عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته» رواه مسلم":"Glory be to God, and praise be to Him according to the number of His creation, the satisfaction of Himself, the weight of His Throne, and the ink of His words. The Messenger of God, peace and blessings of God be upon him, said: “I said four words after you. If they were weighed against what you said, they would be equal: Glory be to God and praise be to Him according to the number of His creation, the satisfaction of Himself, the weight of His Throne, and the ink of His words.” Narrated by Muslim.","اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري، لا إلهَ إلاّ أَنْـتَ. قال رسول الله ﷺ: «اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت» رواه أبو داود وصححه الألباني":"Oh God, grant me health in my body, O God, grant me health in my hearing, O God, grant me health in my sight, there is no god but You. The Messenger of God, peace and blessings be upon him, said: “O God, grant me health in my body, O God, grant me health in my hearing, O God, grant me health in my sight, there is no god but You.” Narrated by Abu Dawud and authenticated by Al-Albani.","اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْكُـفْرِ وَالْفَقْرِ، وَأَعـوذُ بِكَ مِنْ عَذَابِ القَـبْرِ، لا إلهَ إلاّ أَنْـتَ. قال رسول الله ﷺ: «اللهم إني أعوذ بك من الكفر والفقر، وأعوذ بك من عذاب القبر، لا إله إلا أنت» رواه أبو داود وصححه الألباني":"Oh God, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the torment of the grave. There is no god but You. The Messenger of God, peace and blessings be upon him, said: “O God, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the torment of the grave. There is no god but You.” Narrated by Abu Dawud and authenticated by Al-Albani.","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَغَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ. قال رسول الله ﷺ: «اللهم إني أعوذ بك من الهم والحزن، وأعوذ بك من العجز والكسل، وأعوذ بك من الجبن والبخل، وأعوذ بك من غلبة الدين وقهر الرجال» رواه البخاري":"Oh God, I seek refuge in You from anxiety, sadness, helplessness, laziness, cowardice, miserliness, the burden of debt, and the oppression of men. The Messenger of God, peace and blessings be upon him, said: “O God, I seek refuge in You from worry and sadness, I seek refuge in You from inability and laziness, I seek refuge in You from cowardice and stinginess, and I seek refuge in You from the dominance of debt and the oppression of men.” Narrated by Al-Bukhari.","اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ.":"Oh God, we seek refuge in You from associating with You anything we know, and we seek Your forgiveness for what we do not know.","أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِنْ شَرِّ ما خَلَق. قال رسول الله ﷺ: «من قال: أعوذ بكلمات الله التامات من شر ما خلق، لم يضره شيء حتى يرتحل من منزله ذلك» رواه مسلم":"I seek refuge in the perfect words of God from the evil of what He created. The Messenger of God, peace and blessings be upon him, said: “Whoever says: I seek refuge in the perfect words of God from the evil of what He has created, nothing will harm him until he travels from that home.” Narrated by Muslim.","حَسْبِـيَ اللّهُ لا إلهَ إلاّ هُوَ عَلَـيهِ تَوَكَّـلتُ وَهُوَ رَبُّ العَرْشِ العَظـيم. من قالها سبع مرات كفاه الله ما أهمه من أمر الدنيا والآخرة.":"God is sufficient for me, there is no god but Him, in Him I put my trust, and He is the Lord of the Great Throne. Whoever says it seven times, may God protect him from what matters to him about this world and the hereafter.","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ. قال رسول الله ﷺ: «من صلى عليَّ صلاةً واحدةً صلى الله عليه بها عشرًا» رواه مسلم":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him. The Messenger of God, peace and blessings of God be upon him, said: “Whoever prays one prayer upon me, God will pray upon him ten times.” Narrated by Muslim.","أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ. قال رسول الله ﷺ: «والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة» رواه البخاري وقال رسول الله ﷺ: «إني لأستغفر الله وأتوب إليه في اليوم أكثر من مائة مرة» رواه مسلم وقال رسول الله ﷺ: «من لزم الاستغفار جعل الله له من كل همٍّ فرجًا، ومن كل ضيقٍ مخرجًا، ورزقه من حيث لا يحتسب» رواه أبو داود (حديث حسن)":"I ask forgiveness from God and repent to Him. The Messenger of God, peace and blessings be upon him, said: “By God, I seek forgiveness from God and repent to Him more than seventy times a day.” Narrated by Al-Bukhari. The Messenger of God, peace and blessings be upon him, said: “Indeed, I seek forgiveness from God and repent to Him more than a hundred times a day.” Narrated by Muslim. The Messenger of God, peace and blessings be upon him, said: “Whoever is obliged to seek forgiveness, God will grant him relief from every worry, and a way out of every distress, and provide for him from where he did not expect.” Narrated by Abu Dawud (Hadith). good)","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ. قال رسول الله ﷺ: «من قال سبحان الله وبحمده مائة مرة غفرت ذنوبه وإن كانت مثل زبد البحر» رواه البخاري ومسلم":"Glory be to God and praise be to Him. The Messenger of God, peace and blessings be upon him, said: “Whoever says, Glory be to God and praise be to Him a hundred times, his sins will be forgiven, even if they are like the foam of the sea.” Narrated by Al-Bukhari and Muslim.","سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ. قال رسول الله ﷺ: «من قال: سبحان الله العظيم وبحمده، غُرست له نخلة في الجنة» رواه الترمذي (حديث صحيح)":"Glory be to God Almighty and praise be to Him. The Messenger of God, peace and blessings be upon him, said: “Whoever says: Glory be to God the Great and praise be to Him, a palm tree will be planted for him in Paradise.” Narrated by Al-Tirmidhi (Sahih Hadith)","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ. قال رسول الله ﷺ: «كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم» رواه البخاري ومسلم":"Glory be to God and praise be to Him, Glory be to God Almighty. The Messenger of God, peace and blessings be upon him, said: “Two words are light on the tongue, heavy on the scale, and beloved to the Most Merciful: Glory be to God and praise be to Him, Glory be to God the Great.” Narrated by Al-Bukhari and Muslim.","سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ. قال رسول الله ﷺ: «من سبّح الله في دبر كل صلاة ثلاثًا وثلاثين، وحمد الله ثلاثًا وثلاثين، وكبّر الله ثلاثًا وثلاثين، فتلك تسعة وتسعون، وقال تمام المائة: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، غُفرت خطاياه وإن كانت مثل زبد البحر» رواه مسلم":"Glory be to God, praise be to God, and God is great. The Messenger of God, peace and blessings of God be upon him, said: “Whoever glorifies God at the end of every prayer thirty-three times, and praises God thirty-three times, and glorifies God thirty-three times, that is ninety-nine, and says completely one hundred: There is no god but God alone, with no partner, to Him belongs the dominion and to Him is praise, and He is capable of all things, his sins will be forgiven even if they are like the foam of the sea.” Narrated by Muslim.","سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. قال رسول الله ﷺ: «لأن أقول: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر، أحب إليَّ مما طلعت عليه الشمس» رواه مسلم":"Glory be to God, praise be to God, there is no god but God, God is great, and there is no power nor strength except in God. The Messenger of God, peace and blessings of God be upon him, said: “For me to say: Glory be to God, and praise be to God, and there is no god but God, and God is great, is more beloved to me than what the sun rises upon.” Narrated by Muslim.","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. قال رسول الله ﷺ: «يا عبد الله بن قيس، ألا أدلك على كنز من كنوز الجنة؟ لا حول ولا قوة إلا بالله» رواه البخاري ومسلم":"There is no power nor strength except in God. The Messenger of God, peace and blessings be upon him, said: “O Abdullah bin Qais, shall I not direct you to one of the treasures of Paradise? There is no power nor strength except with God.” Narrated by Al-Bukhari and Muslim","لَا إِلَهَ إِلَّا اللَّهُ. قال رسول الله ﷺ: «من مات وهو يعلم أنه لا إله إلا الله دخل الجنة» رواه مسلم وقال رسول الله ﷺ: «أفضل الذكر لا إله إلا الله» رواه الترمذي وابن ماجه (حديث حسن)":"There is no god but Allah. The Messenger of God, peace and blessings of God be upon him, said: “Whoever dies knowing that there is no god but God will enter Paradise.” Narrated by Muslim. The Messenger of God, peace and blessings be upon him, said: “The best remembrance is that there is no god but God.” Narrated by Al-Tirmidhi and Ibn Majah (Hasan Hadith)","أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لاَ إلَهَ إلاَّ هُوَ، الحَيُّ القَيُّومُ، وَأتُوبُ إلَيهِ":"I ask forgiveness from God Almighty, there is no god but Him, the Ever-Living, the Ever-Subsisting, and I repent to Him","يارب لك الحمد كما ينبغي لجلال وجهك وعظيم سلطانك":"O Lord, praise be to You as it befits the majesty of Your face and the greatness of Your authority","اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم. فضلها: من أفضل صيغ الصلاة على النبي ﷺ وهي الصلاة الإبراهيمية التي تقال في التشهد.":"O God, bless Muhammad and the family of Muhammad as you blessed Abraham and the family of Abraham. Its virtue: One of the best forms of praying for the Prophet, peace and blessings be upon him, is the Abrahamic prayer that is said in the Tashahhud.","اللهم صل وسلم على محمد وآل محمد. من أفضل صيغ الصلاة على النبي ﷺ.":"O Allah, bless and grant peace to Muhammad and his family. One of the best ways to pray for the Prophet, peace and blessings be upon him.","اللهم صل على محمد وعلى آل محمد وسلم. من أفضل صيغ الصلاة على النبي ﷺ.":"O God, bless Muhammad and the family of Muhammad and grant him peace. One of the best ways to pray for the Prophet, peace and blessings be upon him.","اللهم صل على محمد وعلى آله وصحبه أجمعين":"O God, bless Muhammad and his family and all his companions","صلّى الله عليه وآله وسلم. من أعظم صيغ الصلاة على النبي ﷺ وأيسرها على اللسان.":"May God bless him and his family. One of the greatest forms of prayer upon the Prophet, peace and blessings be upon him, and the easiest on the tongue.","عليه الصلاة والسلام. من أشهر صيغ الصلاة على النبي ﷺ المختصرة وسهلة التكرار.":"Peace and blessings be upon him. One of the most famous formulas for praying upon the Prophet, peace and blessings of God be upon him, is short and easy to repeat.","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ. قال رسول الله ﷺ: «من صلّى عليَّ صلاةً صلّى الله عليه بها عشرًا» رواه مسلم":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him. The Messenger of God, peace and blessings of God be upon him, said: “Whoever prays a blessing upon me, may God bless him ten times.” Narrated by Muslim.","تسابيح وأذكار يومية. قال رسول الله ﷺ: «مثل الذي يذكر ربه والذي لا يذكر ربه مثل الحي والميت» رواه البخاري":"Daily praises and remembrances. The Messenger of God, peace and blessings be upon him, said: “The example of the one who remembers his Lord and the one who does not remember his Lord is the example of the living and the dead.” Narrated by Al-Bukhari","دعاء ليلة القدر. قال رسول الله ﷺ: «من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» رواه البخاري ومسلم وقال رسول الله ﷺ: «قالت عائشة رضي الله عنها: يا رسول الله، أرأيت إن علمتُ أي ليلة ليلة القدر ما أقول فيها؟ قال: قولي: اللهم إنك عفوٌّ تحب العفو فاعفُ عني» رواه الترمذي وابن ماجه (حديث صحيح)":"Laylat al-Qadr prayer. The Messenger of God, peace and blessings of God be upon him, said: “Whoever prays Laylat al-Qadr out of faith and seeking reward, his previous sins will be forgiven.” Narrated by Al-Bukhari and Muslim. The Messenger of God, peace and blessings be upon him, said: “Aisha, may God be pleased with her, said: O Messenger of God, what if I knew which night was Laylat al-Qadr, what would I say about it? He said: Say: O God, You are pardoning and love to pardon, so pardon me. Narrated by Al-Tirmidhi and Ibn Majah (Sahih Hadith)","دعاء يوم عرفة. قال رسول الله ﷺ: «خير الدعاء دعاء يوم عرفة، وخير ما قلت أنا والنبيون من قبلي: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير» رواه الترمذي (حديث حسن) وقال رسول الله ﷺ: «ما من يوم أكثر من أن يعتق الله فيه عبدًا من النار من يوم عرفة» رواه مسلم":"Prayer on the day of Arafah. The Messenger of God, peace and blessings of God be upon him, said: “The best supplication is the supplication on the Day of Arafat, and the best of what I and the prophets before me have said is: There is no god but God alone, with no partner, to Him belongs dominion, and to Him is praise, and He is capable of all things.” Narrated by Al-Tirmidhi (a good hadith). The Messenger of God, peace and blessings be upon him, said: “There is no day on which God frees a servant from Hell more than the Day of Arafah.” Narrated by Muslim.","افتح المصحف":"Open the Qur’an","فتح في تبويب جديد | Open in new tab":"Open in new tab | Open in new tab","يفتح في تبويب جديد | Opens in new tab":"Opens in a new tab | Opens in new tab","اضغط على Ctrl + الزر لفتح شاشة واتساب مباشرة":"Press Ctrl + button to open the WhatsApp screen directly","واتساب":"WhatsApp","اضغط على Ctrl + الزر لفتح شاشة تليجرام مباشرة":"Press Ctrl + button to directly open the Telegram screen","تصفير جميع عدادات الأذكار":"All dhikr counters zero","تصغير":"Minimize","إغلاق المصحف":"Close the Qur’an","بحث صوتي":"Voice search","تصغير الخط":"Reduce font","تكبير الخط":"Enlarge font","الحجم الافتراضي":"Default size","الذكر السابق":"The previous mention","تشغيل الذكر المختار":"Run the chosen male","الذكر التالي":"The next male","هدف مخصص":"Custom target","تأكيد":"to be sure","اهتزاز عند الضغط":"Vibration when pressed","الانتقال التلقائي للذكر التالي":"Automatic transition to the next male","إحصائيات الاستماع / Listening Stats":"Listening Statistics","اتجاه القبلة / Qibla Direction":"Qibla Direction","مواقيت الصلاة / Prayer Times":"Prayer times","حاسبة الزكاة / Zakat Calculator":"Zakat Calculator","متابعة الختمة / Khatma Tracker":"Khatma Tracker","المسبحة / Tasbih":"Rosary / Tasbih","ملاحظاتي / My Notes":"My Notes","مشاركة عبر فيسبوك":"Share via Facebook","مشاركة عبر واتساب":"Share via WhatsApp","نسخ الصورة":"Copy the image","حفظ الصورة":"Save the image","نسخ الرابط":"Copy link","العودة للأعلى":"Back to top","اسمك":"your name","اكتب رسالتك هنا...":"Write your message here...","اختصارات لوحة المفاتيح":"Keyboard shortcuts","تغيير اللغة":"Change language","اللهم صلِّ على محمد ﷺ":"O Allah, bless Muhammad, peace and blessings be upon him","اللهم صلِّ على النبي":"O God, bless the Prophet","اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ":"O Allah, bless and grant peace upon our Prophet Muhammad, peace and blessings be upon him"}};
