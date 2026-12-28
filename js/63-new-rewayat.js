/* كروت الروايات الجديدة اللي العميل طلبها (خلف العاشر، شعبة، روح، هشام، خلاد، ابن وردان).
   بتتضاف بنفس شكل كروت «قراءات» الموجودة: كارت بث للبث المباشر، وكارت MP3 للملفات.
   الفلاتر بتظهر/تختفي عن طريق نفس دوال الفلترة (data-rewaya). */
(function () {
  "use strict";
  if (window.__newRewayatInit) return;
  window.__newRewayatInit = true;

  var ONCLICK = "if (event.ctrlKey || event.metaKey) { openRandomUrl(this, event); } else { toggleRadio(this); }";

  var CARDS = [
    { rewaya: "rewaya-khalaf10", type: "mp3", name: "الشيخ إسحاق الوراق عن خلف البزار (خلف العاشر) mp3", en: "Sheikh Ishaq al-Warraq (Khalaf al-Ashir) mp3",
      url: "https://archive.org/download/rabieaaa2037_24572475247247gmail_057/001.mp3" },
    { rewaya: "rewaya-khalaf10", type: "mp3", name: "الشيخ مصطفى حسين (إسحاق عن خلف) mp3", en: "Sheikh Mustafa Hissin (Ishaq an Khalaf) mp3",
      url: "https://media.assabile.com/assabile/recitations_7892537823/mp3/mustafa-hissin/mustafa-hissin-078-an-naba-107906-417.mp3" },
    { rewaya: "rewaya-khalaf10", type: "mp3", name: "الشيخ محمد عقبة الأزهري (إدريس الحداد عن خلف البزار) mp3", en: "Sheikh Mohamed Aqaba al-Azhari (Idris al-Haddad an Khalaf) mp3",
      url: "https://archive.org/download/20MohamedAqabaAlazhari01Part20/20%20Mohamed%20Aqaba%20Alazhari%20-%2001%20-%20Part-20__%20%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%20%D8%A5%D8%AF%D8%B1%D9%8A%D8%B3%20%D8%A7%D9%84%D8%AD%D8%AF%D8%A7%D8%AF%20%D8%B9%D9%86%20%D8%AE%D9%84%D9%81%20%D8%A7%D9%84%D8%A8%D8%B2%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B9%D8%A7%D8%B4%D8%B1.mp3" },
    { rewaya: "rewaya-khalaf10", type: "mp3", name: "الشيخ يوسف بن نوح (إدريس عن خلف) mp3", en: "Sheikh Yousef bin Noah (Idris an Khalaf) mp3",
      url: "https://media.assabile.com/assabile/recitations_7892537823/mp3/yousef-bin-noah-ahmad/ywsf-bn-nwh-ahmd-002-al-baqara-258-5862.mp3" },
    { rewaya: "rewaya-shubah", type: "radio", name: "إذاعة شعبة عن عاصم (quran-uni)", en: "Shubah an Asim Radio (quran-uni)",
      url: "https://serverkw.quran-uni.com:8172/;*.mp3" },
    { rewaya: "rewaya-shubah", type: "mp3", name: "الشيخ علي الحذيفي (شعبة عن عاصم) mp3", en: "Sheikh Ali al-Hudhaifi (Shubah an Asim) mp3",
      url: "https://cdn.mp3quran.net/audio/ali-hudhaifi/r3/001.mp3" },
    { rewaya: "rewaya-ruh", type: "radio", name: "إذاعة روح عن يعقوب (quran-uni)", en: "Ruh an Yaqub Radio (quran-uni)",
      url: "https://serverkw.quran-uni.com:8056/;*.mp3" },
    { rewaya: "rewaya-hisham", type: "mp3", name: "الشيخ أحمد ديبان (هشام عن ابن عامر) mp3", en: "Sheikh Ahmad Deeban (Hisham an Ibn Amir) mp3",
      url: "https://cdn.mp3quran.net/audio/ahmad-deeban/r12/001.mp3" },
    { rewaya: "rewaya-khallad", type: "mp3", name: "الشيخ محمد المنشد (خلاد عن حمزة) mp3", en: "Sheikh Mohammad al-Monshed (Khallad an Hamza) mp3",
      url: "https://media.assabile.com/assabile/recitations_7892537823/mp3/mohammad-almonshed/mhmd-al-mnshd-002-al-baqara-242-6375.mp3" },
    { rewaya: "rewaya-ibnwardan", type: "mp3", name: "الشيخ محمد مصطفى الزيات (ابن وردان عن أبي جعفر) mp3", en: "Sheikh Mohammed Mustafa al-Zayat (Ibn Wardan an Abi Jafar) mp3",
      url: "https://media.assabile.com/assabile/recitations_7892537823/mp3/mohammed-mustafa-al-zayat/mohammed-mustafa-al-zayat-001-al-fatiha-16230-4775.mp3" }
  ];

  function host() {
    var c = document.querySelector('button[data-category="rewayat"]');
    return c ? c.parentNode : null;
  }

  function build() {
    if (document.getElementById("new-rewayat-done")) return true;
    var box = host();
    if (!box) return false;
    var last = box.querySelector('button[data-category="rewayat"]');
    var all = box.querySelectorAll('button[data-category="rewayat"]');
    if (all.length) last = all[all.length - 1];
    CARDS.forEach(function (c) {
      if (document.querySelector('button[data-station="' + c.name.replace(/"/g, '&quot;') + '"]')) return;
      var b = document.createElement("button");
      b.className = "button palestine";
      b.setAttribute("data-category", "rewayat");
      b.setAttribute("data-station", c.name);
      b.setAttribute("data-ar", c.name);
      b.setAttribute("data-en", c.en);
      b.setAttribute("data-url", c.url);
      b.setAttribute("data-rewaya", c.rewaya);
      b.setAttribute("data-reciter-type", c.type);
      b.setAttribute("onclick", ONCLICK);
      b.style.display = "none";
      var sp = document.createElement("span");
      sp.className = "station-text";
      sp.textContent = c.name;
      b.appendChild(sp);
      var eq = document.createElement("img");
      eq.src = "https://cdn.instant.audio/images/equalizer.gif";
      eq.className = "equalizer";
      eq.style.display = "none";
      eq.alt = "Equalizer";
      eq.setAttribute("loading", "lazy");
      b.appendChild(eq);
      var fv = document.createElement("span");
      fv.className = "favorite-icon";
      fv.setAttribute("onclick", "toggleFavorite(event, '" + c.name.replace(/'/g, "\\'") + "'); event.stopPropagation(); return false;");
      fv.style.color = "gray";
      fv.textContent = "❤";
      b.appendChild(fv);
      if (last && last.parentNode === box) box.insertBefore(b, last.nextSibling);
      else box.appendChild(b);
      last = b;
    });
    var mark = document.createElement("span");
    mark.id = "new-rewayat-done";
    mark.style.display = "none";
    box.appendChild(mark);
    try { if (typeof updateButtonIndices === "function") updateButtonIndices(); } catch (e) {}
    return true;
  }

  var t = setInterval(function () { if (build()) clearInterval(t); }, 400);
})();
