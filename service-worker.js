/* ============================================
   Service Worker — إذاعة القرآن الكريم
   ============================================ */

const CACHE_STATIC = 'quran-radio-static-v13';
const CACHE_AUDIO  = 'quran-radio-audio-v2';
const CACHE_ALARM  = 'quran-radio-alarm-v5';
// كاش منفصل لصور الثيمات من ريبو الميديا (jsdelivr).
// منفصل عن CACHE_STATIC عن قصد: لما نرفع نسخة جديدة من كود الموقع (v12, v13...)
// الكاش ده مايتلمسش، فالصور تفضل محفوظة عند المستخدم ومش بيتحمّلها من جديد.
const CACHE_MEDIA  = 'quran-radio-media-v1';
const MAX_AUDIO_FILES = 50;
const MAX_STORAGE_RATIO = 0.7; // لو استخدام التخزين تعدّى 70% من حصّة الموقع نبدأ نحذف أقدم الصوتيات

const ALARM_AUDIO_URLS = [
  /* ✅ ملف الـ intro (صل على النبي) — أولاً لضمان تحميله قبل أي شيء */
  "https://archive.org/download/2_20260614_20260614/%D8%B51.mp3",
  /* ✅ مقطع "اعوذ بالله" — يُشغَّل بعد مقطع الصلاة على النبي مباشرة */
  "https://archive.org/download/20260630_20260630_1419/%D8%A7%D8%B9%D9%88%D8%B0%20%D8%A8%D8%A7%D9%84%D9%84%D9%87%20.mp3",
  "https://archive.org/download/20260524_20260524_1140/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%D8%B5%D9%84.mp3",
  "https://archive.org/download/20260618_20260618_2021/%D8%A7%D9%84%D9%84%D9%87%D9%85%20%20%D8%B5%D9%84%20.mp3",
  "https://archive.org/download/6_20260613/3.mp3",
  "https://archive.org/download/mix-saly/mix%20saly.mp3",
  "https://archive.org/download/6_20260613/5.mp3",
  "https://archive.org/download/6_20260613/6.mp3",
  "https://archive.org/download/6_20260613/1.mp3",
  "https://archive.org/download/6_20260613/4.mp3",
  "https://archive.org/download/20260524_20260524_1326/%D9%84%D8%A7%20%D8%A7%D9%84%D9%87%20%D8%A7%D9%84%D8%A7%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "https://archive.org/download/20260530_20260530_1151/%D8%A3%D8%B3%D8%AA%D8%BA%D9%81%D8%B1%20%D8%A7%D9%84%D9%84%D9%87.mp3",
  "https://archive.org/download/20260531_20260531_1135/%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%20%D8%A7%D9%84%D8%AD%D9%85%D8%AF%D9%84%D9%84%D9%87.mp3",
  "https://archive.org/download/20260602_20260602_0726/%D8%AD%D9%89%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%B5%D9%84%D8%A9.mp3",
  /* الصلاة الإبراهيمية — الثلاثة روابط (للعمل أوفلاين) */
  "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9%20%20%D8%A3%D8%A8%D9%88%20%D8%A5%D8%B3%D8%AD%D8%A7%D9%82.mp3",
  "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3",
  "https://archive.org/download/20260407_20260407_2008/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%D9%8A%D8%A9.mp3",
  /* ✅ أصوات الأذان الإضافية (قائمة اختيار الأذان في الإعدادات) */
  "https://archive.org/download/20260824_20260824_2006/%D8%A7%D9%84%D8%B3%D8%B1%D9%8A%D8%AD%D9%8A%20%20.mp3",
  "https://archive.org/download/20260824_20260824_2006/%D9%86%D8%A7%D8%B5%D8%B1%20.mp3",
  "https://archive.org/download/20260824_20260824_2006/%D9%86%D8%A7%D8%B5%D8%B1%20%20%282%29.mp3",
  "https://archive.org/download/20260824_20260824_2006/%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B3%20.mp3",
  "https://archive.org/download/20260824_20260824_2006/%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B3%20%20%282%29.mp3"
];


// ===== إشعار الصفحات بإن فيه نسخة جديدة من ملف على السيرفر (نفس فكرة equran/sw.js) =====
// بعد أي جلب شبكي ناجح لملف من نفس الأصل بيتخزن في CACHE_STATIC، بنقارن الـ body بالنسخة المخزّنة:
// لو فيه نسخة قديمة والمحتوى اتغيّر → { type: 'UPDATE_READY' } للصفحات. أول زيارة (مفيش نسخة مخزّنة) مفيش إشارة.
// ومفيش إشارة متكررة لنفس التغيير (بنعلّم على آخر hash اتقارن لكل ملف).
const _lastSentHash = new Map();
function _hashText(s) {
  let h1 = 0x811c9dc5, h2 = 0x1000193;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = ((h1 ^ c) * 16777619) >>> 0;
    h2 = (h2 + c * (i + 1)) >>> 0;
  }
  return h1.toString(16) + '-' + h2.toString(16) + '-' + s.length;
}
async function _sameBody(cached, fresh) {
  try {
    const [a, b] = await Promise.all([cached.clone().text(), fresh.clone().text()]);
    return a === b;
  } catch (e) { return true; }   // مش قادرين نقارن → منعتبرهاش تغيير
}
async function _notifyIfChanged(cached, fresh, url) {
  try {
    if (!cached || !fresh) return;                        // أول زيارة: مفيش نسخة مخزّنة
    if (await _sameBody(cached, fresh)) return;           // المحتوى زي ما هو
    const hash = _hashText(await fresh.clone().text());
    if (_lastSentHash.get(url) === hash) return;          // نفس التغيير اتبعت قبل كده
    _lastSentHash.set(url, hash);
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    wins.forEach(c => { try { c.postMessage({ type: 'UPDATE_READY', url }); } catch (e) {} });
  } catch (e) {}
}

const ADHAN_URL = "https://archive.org/download/20260602_20260602_0726/%D8%AD%D9%89%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%B5%D9%84%D8%A9.mp3";

const STATIC_ASSETS = [
   '/Radio/',
  '/Radio/index.html',
  '/Radio/style.css',
  '/Radio/favicon.png',
  '/Radio/manifest.json',
  '/Radio/icon-192.png',
  '/Radio/icon-512.png',
  '/Radio/equran-embed.js',  // محمّل المصحف (equran): يتخزن مع الأصول الأساسية ليفتح زر المصحف أوفلاين
  '/Radio/archive-loader.js' // محمّل روابط الأرشيف (archives/) — لازم يكون متخزن عشان فتح الكروت يشتغل أوفلاين
];

const PRAYER_NAMES_AR = { Fajr:'الفجر', Dhuhr:'الظهر', Asr:'العصر', Maghrib:'المغرب', Isha:'العشاء' };
const PRAYER_NAMES_EN = { Fajr:'Fajr', Dhuhr:'Dhuhr', Asr:'Asr', Maghrib:'Maghrib', Isha:'Isha' };
const PRAYER_ORDER = ['Fajr','Dhuhr','Asr','Maghrib','Isha'];

// اسم الكاش اللي بنخزن فيه آخر مواقيت صلاة معروفة، عشان لو الـ SW اتقفل واتفتح
// من تاني (Service Workers بتتقفل تلقائيًا لما تفضل خاملة) يقدر يرجعلها كـ fallback
// من غير ما يحتاج اتصال إنترنت في اللحظة دي
const ADHAN_TIMINGS_CACHE_KEY = 'sw-adhan-timings-v1';

// ── حالة الأذان في الـ SW ──
let swAdhanTimers = [];
let swAdhanTimings = null;
let swAdhanLat = null;
let swAdhanLon = null;
let swLastAliveTs = 0; // آخر وقت استقبلنا AUDIO_ALIVE

/* ══════════════════════════════════════
   التثبيت
   ══════════════════════════════════════ */
self.addEventListener('install', event => {
  event.waitUntil(
    // مهم: نجبر الطلبات هنا تتجاهل أي كاش HTTP من المتصفح/GitHub Pages
    // عشان نضمن إن الملفات اللي بتتخزن في CACHE_STATIC فعلاً أحدث نسخة
    caches.open(CACHE_STATIC).then(cache =>
      Promise.all(
        STATIC_ASSETS.map(url =>
          fetch(url, { cache: 'reload' })
            .then(res => cache.put(url, res))
            .catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

// ── تحميل أصوات الأذان/التنبيه في الخلفية ──
// كان بيحصل جوه install مع أصول الصفحة الأساسية، يعني 23 ملف صوتي (عشرات الميجابايت)
// كانوا بيتحمّلوا فورًا لحظة تسجيل الـ SW، بالظبط وقت ما الصفحة نفسها لسه بتحمّل
// خطوطها وصورها، فكانوا بياخدوا باندويث تنافسي معاها.
// الوظيفة اتنقلت هنا زي ما هي تمامًا (نفس الروابط، نفس no-cors، نفس التخزين)،
// وبقت بتتأخر شوية (بعد ما install يخلص) عشان الصفحة تاخد فرصتها الأولى في الشبكة.
function precacheAlarmAudio() {
  caches.open(CACHE_ALARM).then(cache =>
    // ملاحظة مهمة: روابط archive.org (حتى بصيغة /download/ الدائمة) بترد أحياناً
    // من عقدة CDN لا ترسل رأس Access-Control-Allow-Origin، وده بيخلي
    // cache.add()/fetch() في وضعهم الافتراضي (cors) يفشلوا بصمت.
    // الحل: نجيب الملف بوضع 'no-cors' (استجابة opaque) ونخزّنه يدوياً بـ cache.put،
    // فيشتغل بغض النظر عن رأس CORS.
    Promise.allSettled(
      ALARM_AUDIO_URLS.map(url =>
        fetch(url, { mode: 'no-cors', cache: 'reload' })
          .then(res => cache.put(url, res))
          .catch(() => {})
      )
    )
  );
}


/* ══════════════════════════════════════
   التفعيل
   ══════════════════════════════════════ */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith('quran-radio-') && k !== CACHE_STATIC && k !== CACHE_AUDIO && k !== CACHE_ALARM && k !== CACHE_MEDIA)
          .map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();

  // نأجّل تحميل أصوات الأذان 10 ثواني بعد التفعيل، عشان الصفحة تاخد فرصتها
  // في تحميل الخطوط/الصور الأساسية الأول من غير مزاحمة على الشبكة
  setTimeout(precacheAlarmAudio, 10000);
});

/* ══════════════════════════════════════
   صور الثيمات من ريبو الميديا (jsdelivr)
   ══════════════════════════════════════ */
// اللي بيتكاش: صور فقط (jpg/png/webp/gif/avif/svg) من ريبو magziko/Radio-media.
// اللي مابيتكاشش أبداً: أي فيديو ثيم (mp4/webm...) أو أي صوت — دول مابيعدّوش من هنا أصلاً.
const MEDIA_CDN_HOSTS = ['cdn.jsdelivr.net', 'fastly.jsdelivr.net', 'gcore.jsdelivr.net'];
const MEDIA_REPO_PREFIX = '/gh/magziko/Radio-media';
const MEDIA_IMG_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i;
const MEDIA_AV_RE = /\.(mp4|webm|m4v|mov|mp3|m4a|aac|ogg|oga|wav|flac)$/i;

function _isMediaImage(url) {
  try {
    const u = new URL(url);
    if (MEDIA_CDN_HOSTS.indexOf(u.hostname) === -1) return false;
    if (u.pathname.indexOf(MEDIA_REPO_PREFIX) !== 0) return false;
    if (MEDIA_AV_RE.test(u.pathname)) return false;   // فيديو/صوت: ممنوع يتكاش
    return MEDIA_IMG_RE.test(u.pathname);
  } catch (e) { return false; }
}

// صور: كاش عند أول تحميل (runtime) — مش precache، عشان الزائر اللي مش بيفتح
// ثيمات مايتحمّلش ميجابايتات على الفاضي. بعد أول مرة: من الكاش على طول.
async function handleMediaImage(request) {
  const url = request.url;
  const cache = await caches.open(CACHE_MEDIA);
  const cached = await cache.match(url, { ignoreVary: true });
  if (cached) return cached;
  // مفتاح الكاش بـ mode:'no-cors' — الطلبات دي أصلاً بتيجي من <img>/background-image
  // في وضع no-cors، والتخزين بمفتاح no-cors هو اللي بيقبل الاستجابتين:
  // cors (لو jsdelivr بعت Access-Control-Allow-Origin) أو opaque (لو مبعتهاش).
  const key = new Request(url, { mode: 'no-cors' });
  try {
    // الأفضل: cors — استجابة عادية (status 200) وبتتحسب في الحصة بحجمها الحقيقي،
    // مش opaque اللي Chrome بيحسبها ~7 ميجا لكل صورة
    let res = null;
    try { res = await fetch(url, { mode: 'cors', credentials: 'omit' }); } catch (e1) { res = null; }
    if (!res || (!res.ok && res.type !== 'opaque')) {
      try { res = await fetch(key); } catch (e2) { res = res || null; }
    }
    if (res && (res.ok || res.type === 'opaque')) {
      try { await cache.put(key, res.clone()); } catch (e3) {}
    }
    return res || cached || Response.error();
  } catch (e) {
    return cached || Response.error();
  }
}

/* ══════════════════════════════════════
   الطلبات
   ══════════════════════════════════════ */
self.addEventListener('fetch', event => {
  const url = event.request.url;

  // تجاهل أي طلبات ليست http/https (مثل إضافات المتصفح chrome-extension://)
  // الكاش لا يدعم هذه الأنواع من الطلبات وتسبب خطأ "Failed to execute 'put' on 'Cache'"
  if (!url.startsWith('http')) return;

  // أصوات المنبه والأذان: من الكاش أولاً
  if (ALARM_AUDIO_URLS.includes(url) || url === ADHAN_URL) {
    event.respondWith(
      caches.open(CACHE_ALARM).then(cache =>
        cache.match(event.request).then(cached => {
          if (cached) return cached;
          // نستخدم no-cors هنا كمان — استجابات archive.org لغير-CORS بتكون opaque
          // (status دايماً 0)، فمينفعش نتأكد من status === 200؛ لو الفetch نجح
          // من غير استثناء يبقى نخزّنها ونرجّعها
          return fetch(event.request.url, { mode: 'no-cors' }).then(res => {
            if (res) cache.put(event.request, res.clone()).catch(() => {});
            return res;
          });
        })
      )
    );
    return;
  }

  // ملفات archive.org الصوتية (كل الامتدادات): Cache on Play
  if (url.includes('archive.org/download/')) {
    event.respondWith(handleAudio(event.request));
    return;
  }

  // بث مباشر وخدمات خارجية: مباشرة من النت
  if (
    url.includes('stream') || url.includes('live') ||
    url.includes('aladhan.com') ||
    url.includes('translate.google') || url.includes('cse.google') ||
    url.includes('youtube')
  ) { return; }

  // صور الثيمات من ريبو الميديا: كاش منفصل (radio-media) بيتخزّن عند أول تحميل
  if (_isMediaImage(url)) {
    event.respondWith(handleMediaImage(event.request));
    return;
  }

  // أي طلب خارج موقعنا (محطات البث المباشر وغيرها): مباشرة من الشبكة بدون تدخل الـ SW.
  // السبب: لو الـ SW مرّر البث عن طريقه، وقت انقطاع الإنترنت الرد بيتقطع للمشغّل بخطأ فوري
  // فيقفل المشغّل ويضيع المخزّن، وده بيوقف ميزة تكرار آخر مقطع. وكمان ما كانش فيه أي كاش لهذه الطلبات أصلاً.
  if (new URL(url).origin !== self.location.origin) return;

  // ملفات البيانات الكبيرة (verses.js / stations.js): بتتخزن عند أول استخدام (مش وقت التثبيت).
  // بعد كده: من الكاش فورًا، وبنتأكد في الخلفية بطلب شرطي (ETag → 304 خفيف) ولو اتغيّر الملف بنحدّث الكاش.
  // لو مفيش كاش والنت واقع: الطلب بيفشل عادي والصفحة بتتعامل مع الفشل (fallback).
  if (/\/(verses|stations)\.js$/.test(new URL(url).pathname)) {
    event.respondWith(
      caches.open(CACHE_STATIC).then(cache =>
        cache.match(event.request).then(cached => {
          const refresh = fetch(event.request, { cache: 'no-cache' }).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
              const forCache = res.clone(), forCmp = res.clone();
              caches.open(CACHE_STATIC).then(cache =>
                cache.match(event.request).then(prev => {
                  cache.put(event.request, forCache).catch(() => {});
                  _notifyIfChanged(prev, forCmp, event.request.url);
                })
              ).catch(() => {});
            }
            return res;
          });
          if (cached) { refresh.catch(() => {}); return cached; }
          return refresh;
        })
      )
    );
    return;
  }

  // ملفات روابط الأرشيف (archives/): كل كارت كبير روابطه في ملف لوحده، بيتجاب أول مرة يتفتح الكارت.
  // من الكاش فورًا لو موجود (سرعة + أوفلاين)، وتحديث هادي في الخلفية من غير إشارة «يوجد تحديث»
  // (دي بيانات محتوى، مش كود الموقع).
  if (new URL(url).pathname.indexOf('/Radio/archives/') === 0) {
    event.respondWith(
      caches.open(CACHE_STATIC).then(cache =>
        cache.match(event.request).then(cached => {
          const refresh = fetch(event.request, { cache: 'no-cache' }).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
              cache.put(event.request, res.clone()).catch(() => {});
            }
            return res;
          });
          if (cached) { refresh.catch(() => {}); return cached; }
          return refresh.catch(() => new Response('', { status: 504, statusText: 'offline' }));
        })
      )
    );
    return;
  }

  // ── الصفحة نفسها (index.html / التنقل): شبكة فقط، ممنوع أي نسخة مخزّنة ──
  // السبب: الصفحة بتحمل رقم نسخة الكود؛ لو اتخدمت من الكاش بيبقى المستخدم على كود قديم.
  {
    const u = new URL(url);
    const isDoc = event.request.mode === 'navigate' ||
                  u.pathname === '/Radio/' || u.pathname === '/Radio/index.html';
    if (isDoc) {
      event.respondWith(
        fetch(event.request, { cache: 'no-store' }).catch(() =>
          new Response('<!doctype html><meta charset="utf-8"><title>offline</title>' +
            '<body style="font:16px system-ui;padding:24px;text-align:center">لا يوجد اتصال — افتح الصفحة من جديد لما النت يرجع.<br>No connection — reload when you are back online.</body>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
        )
      );
      return;
    }
  }

  // باقي الطلبات (وأهمها index.html): Network First
  // نستخدم cache:'no-store' في طلب الشبكة عشان نضمن إن المتصفح/GitHub Pages
  // مايرجعش نسخة قديمة من كاش HTTP، ودايماً نجيب آخر تحديث فعلي
  event.respondWith(
    fetch(event.request, { cache: 'no-store' })
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          const cmp = response.clone();
          caches.open(CACHE_STATIC).then(cache =>
            cache.match(event.request).then(prev => {
              cache.put(event.request, clone).catch(() => {});
              _notifyIfChanged(prev, cmp, event.request.url);   // المحتوى اتغيّر؟ إشارة UPDATE_READY
            })
          ).catch(() => {});
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then(cached => cached || caches.match('/Radio/'))
      )
  );
});

/* ══════════════════════════════════════
   الرسائل من الصفحة
   ══════════════════════════════════════ */
self.addEventListener('message', async event => {
  const data = event.data;
  if (!data) return;

  // ── البحث عن كاش URL (يدور في CACHE_ALARM أولاً ثم CACHE_AUDIO) ──
  // بيرجع "url" (أول رابط متوفر — للتوافق مع الكود القديم) و"urls" (خريطة لكل رابط مطلوب نتيجته)
  if (data.type === 'FIND_CACHED_URL') {
    const [cacheAlarm, cacheAudio] = await Promise.all([
      caches.open(CACHE_ALARM),
      caches.open(CACHE_AUDIO)
    ]);
    let found = null;
    const urlsMap = {};
    for (const url of data.urls) {
      const match = (await cacheAlarm.match(url)) || (await cacheAudio.match(url));
      urlsMap[url] = match ? url : null;
      if (match && !found) found = url;
    }
    event.source.postMessage({ type: 'CACHED_URL_RESULT', url: found, urls: urlsMap });
  }

  // ── الصفحة حفظت ملفًا صوتيًا مباشرة في الكاش (زر التنزيل): طبّق حدود العدد والحجم عليه كمان ──
  if (data.type === 'TRIM_AUDIO_CACHE') {
    try { await trimAudioCache(await caches.open(CACHE_AUDIO)); } catch (e) {}
  }

  // ── الصفحة بعتت الإحداثيات عشان الـ SW يجدول الأذان ──
  // ممكن كمان تبعت "timings" (آخر مواقيت محفوظة عند الصفحة نفسها لنفس اليوم) عشان
  // نجدول عليها فورًا كـ fallback لو النت مقطوع؛ لو نجحنا نجيب نسخة جديدة من النت
  // بعدين هنستبدلها بالأحدث تلقائيًا.
  if (data.type === 'ADHAN_SCHEDULE') {
    swAdhanLat = data.lat;
    swAdhanLon = data.lon;
    await swFetchAndScheduleAdhan(data.lat, data.lon, data.timings || null);
  }

  // ── keep-alive من الصفحة: الصوت لسه شغال ──
  if (data.type === 'AUDIO_ALIVE') {
    swLastAliveTs = Date.now();
  }

  // ── اختبار حقيقي: نفس مسار الأذان الحقيقي (swTriggerAdhan) بعد تأخير بسيط ──
  // بيتبعت من زرار "تجربة الأذان" في الصفحة عشان تقدر تقفل الشاشة
  // أثناء العدّ التنازلي وتتأكد إن الإشعار هيوصل فعلاً لو التطبيق مقفول
  if (data.type === 'TEST_ADHAN') {
    const delay = (typeof data.delayMs === 'number' && data.delayMs > 0) ? data.delayMs : 8000;
    setTimeout(() => {
      swTriggerAdhan('Dhuhr');
    }, delay);
  }
});

/* ══════════════════════════════════════
   جدولة الأذان من الـ SW
   (يشتغل حتى لو الصفحة مجمدة أو الشاشة مقفولة)
   ══════════════════════════════════════ */

// خزّن آخر مواقيت معروفة في IndexedDB (عبر Cache Storage كتخزين بسيط) عشان تفضل
// موجودة حتى لو الـ SW اتقفل وأعيد تشغيله (المتغيرات العادية بتتصفر وقتها)
async function _saveTimingsToStorage(timings) {
  try {
    const cache = await caches.open(CACHE_STATIC);
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${today.getMonth()+1}-${today.getDate()}`;
    const body = JSON.stringify({ date: dateStr, timings });
    await cache.put(
      new Request('https://internal/' + ADHAN_TIMINGS_CACHE_KEY),
      new Response(body, { headers: { 'Content-Type': 'application/json' } })
    );
  } catch (e) {}
}

async function _loadTimingsFromStorage() {
  try {
    const cache = await caches.open(CACHE_STATIC);
    const res = await cache.match(new Request('https://internal/' + ADHAN_TIMINGS_CACHE_KEY));
    if (!res) return null;
    const json = await res.json();
    return (json && json.timings) ? json.timings : null;
  } catch (e) {
    return null;
  }
}

async function swFetchAndScheduleAdhan(lat, lon, fallbackTimings) {
  // 1) لو عندنا مواقيت احتياطية جاية من الصفحة (أو محفوظة من مرة سابقة) — جدول عليها
  //    فورًا، عشان الأذان يفضل شغال حتى لو النت مقطوع تمامًا وقت النداء ده
  let usedFallback = false;
  if (fallbackTimings) {
    swScheduleAdhanTimers(fallbackTimings);
    usedFallback = true;
  } else {
    const stored = await _loadTimingsFromStorage();
    if (stored) {
      swScheduleAdhanTimers(stored);
      usedFallback = true;
    }
  }

  // 2) بعدين حاول تجيب نسخة أحدث من النت — لو نجحت هتستبدل الجدولة القديمة بالأدق،
  //    ولو فشلت (أوفلاين) وكنا جدولنا fallback فوق، يبقى الأذان لسه هيشتغل من غيرها
  try {
    const today = new Date();
    const dateStr = `${today.getDate()}-${today.getMonth()+1}-${today.getFullYear()}`;
    const res = await fetch(
      `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${lon}&method=4`
    );
    const json = await res.json();
    if (json && json.data && json.data.timings) {
      swScheduleAdhanTimers(json.data.timings);
      await _saveTimingsToStorage(json.data.timings);
    }
  } catch (e) {
    // النت مقطوع — لو ما كنش عندنا أي fallback خالص من فوق، مفيش حاجة نعملها
    // غير إننا نسيب الجدولة القديمة (لو موجودة من قبل) شغالة زي ما هي
  }
}

function swClearAdhanTimers() {
  swAdhanTimers.forEach(clearTimeout);
  swAdhanTimers = [];
}

function swScheduleAdhanTimers(timings) {
  swClearAdhanTimers();
  swAdhanTimings = timings;
  const now = new Date();

  PRAYER_ORDER.forEach(name => {
    if (!timings[name]) return;
    const [h, m] = timings[name].split(' ')[0].split(':').map(Number);
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
    const diff = target - now;
    if (diff > 0) {
      const t = setTimeout(() => swTriggerAdhan(name, target.getTime()), diff);
      swAdhanTimers.push(t);
    }
  });

  // أعد الجدولة في منتصف الليل
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 1, 0, 0);
  const msToMidnight = tomorrow - new Date();
  setTimeout(async () => {
    if (swAdhanLat !== null) await swFetchAndScheduleAdhan(swAdhanLat, swAdhanLon, null);
  }, msToMidnight);
}

async function swTriggerAdhan(prayerName, scheduledTs) {
  // ✅ لو المؤقت اتأخر (الجهاز كان نايم/الـ SW متجمد) أكتر من دقيقتين عن الميعاد → تجاهل، ما نشغّلش أذان في غير وقته
  if (scheduledTs && (Date.now() - scheduledTs) > 120000) return;
  // لو الصفحة شغالة وأرسلت AUDIO_ALIVE مؤخراً → الصفحة هتتكلم هي
  const pageAlive = (Date.now() - swLastAliveTs) < 60000;

  // ابعت للصفحة تشغّل الأذان لو هي صاحية
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  clients.forEach(client => {
    client.postMessage({ type: 'SW_PLAY_ADHAN', prayerName, scheduledTs });
  });

  // لو ما في صفحة صاحية → أرسل Push Notification بصوت
  if (clients.length === 0 || !pageAlive) {
    const arName = PRAYER_NAMES_AR[prayerName] || prayerName;
    const enName = PRAYER_NAMES_EN[prayerName] || prayerName;
    if (self.registration.showNotification) {
      await self.registration.showNotification(`🕌 أذان ${arName} — ${enName} Adhan`, {
        body: 'حان وقت الصلاة — Prayer time',
        icon: '/Radio/icon-192.png',
        badge: '/Radio/favicon.png',
        tag: 'adhan-' + prayerName,
        data: { ts: scheduledTs || Date.now() },
        renotify: true,
        requireInteraction: true,
        silent: false,
        vibrate: [300, 100, 300, 100, 500]
      });
    }
  }
}

/* ══════════════════════════════════════
   Cache on Play — ملفات archive.org
   ══════════════════════════════════════ */
async function handleAudio(request) {
  const cache = await caches.open(CACHE_AUDIO);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    // ملاحظة: بعض عُقد CDN بتاعة archive.org ما بترجعش رأس CORS، فالاستجابة
    // بتبقى opaque (status = 0 دايماً) حتى لو الملف اتحمّل صح فعلاً.
    // فمينفعش نشرط status === 200 بس؛ لازم نقبل النوعين (basic/cors سليم، أو opaque).
    if (response && (response.status === 200 || response.type === 'opaque')) {
      // لو الحفظ فشل (المساحة خلصت QuotaExceeded) نفضّي الأقدم عشان المرة الجاية تنجح، وإلا نطبّق الحدود عادي
      cache.put(request, response.clone())
        .then(() => trimAudioCache(cache), () => trimAudioCache(cache))
        .catch(() => {});
    }
    return response;
  } catch {
    return new Response('', { status: 503 });
  }
}

async function trimAudioCache(cache) {
  // الحد الأول: عدد الملفات (الأقدم يُحذف أولاً)
  let keys = await cache.keys();
  if (keys.length > MAX_AUDIO_FILES) {
    await Promise.all(keys.slice(0, keys.length - MAX_AUDIO_FILES).map(k => cache.delete(k)));
    keys = await cache.keys();
  }
  // الحد الثاني: حجم التخزين. الملفات الصوتية كبيرة (عشرات الميجابايت للملف)،
  // فلو المساحة المستخدمة تعدّت حدًا من حصّة الموقع نحذف الأقدم حتى نرجع تحته،
  // وبنسيب آخر ملفين دايمًا (اللي بيتشغّل حاليًا).
  try {
    if (navigator.storage && navigator.storage.estimate) {
      for (let i = 0; i < keys.length - 2; i++) {
        const est = await navigator.storage.estimate();
        if (!est.quota || est.usage / est.quota < MAX_STORAGE_RATIO) break;
        await cache.delete(keys[i]);
      }
    }
  } catch (e) {}
}

/* ══════════════════════════════════════
   استقبال Notification Click
   ══════════════════════════════════════ */
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      if (clients.length > 0) {
        clients[0].focus();
        const _ts = event.notification.data && event.notification.data.ts;
        // الأذان يشتغل بالضغط على الإشعار بس لو لسه جديد (أقل من 5 دقايق)
        if (!_ts || (Date.now() - _ts) < 300000) {
          clients[0].postMessage({ type: 'SW_PLAY_ADHAN', prayerName: event.notification.tag.replace('adhan-', ''), scheduledTs: _ts });
        }
      } else {
        self.clients.openWindow('/Radio/');
      }
    })
  );
});
