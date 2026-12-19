/* itqan4all.com : ajouté à chaque site au moment de la publication (pas dans les artifacts).
   1. Langue commune aux 3 sites et à l'accueil (localStorage itqan_lang, ?lang=xx).
   2. Bouton ⚙ (réglages) : changer de langue à tout moment, retour à l'accueil.
   3. Vidéos YouTube : lues dans la page (youtube-nocookie), jamais dans l'appli YouTube. */
(function () {
  var D = {"t": {"ar": {"t": "إتقان للجميع", "lang": "اللغة", "notyet": "غير متوفّر بلغتك بعدُ"}, "fr": {"t": "Itqân pour tous", "lang": "Langue", "notyet": "Pas encore dans votre langue"}, "en": {"t": "Itqân for all", "lang": "Language", "notyet": "Not yet in your language"}, "de": {"t": "Itqân für alle", "lang": "Sprache", "notyet": "Noch nicht in Ihrer Sprache"}, "es": {"t": "Itqân para todos", "lang": "Idioma", "notyet": "Aún no disponible en su idioma"}, "pt": {"t": "Itqân para todos", "lang": "Língua", "notyet": "Ainda não disponível na sua língua"}, "nl": {"t": "Itqân voor iedereen", "lang": "Taal", "notyet": "Nog niet in uw taal"}, "ru": {"t": "Иткан для всех", "lang": "Язык", "notyet": "Пока не на вашем языке"}, "tr": {"t": "Herkes için İtkân", "lang": "Dil", "notyet": "Henüz sizin dilinizde yok"}, "id": {"t": "Itqân untuk semua", "lang": "Bahasa", "notyet": "Belum tersedia dalam bahasa Anda"}, "ms": {"t": "Itqân untuk semua", "lang": "Bahasa", "notyet": "Belum ada dalam bahasa anda"}, "ur": {"t": "اتقان سب کے لیے", "lang": "زبان", "notyet": "ابھی آپ کی زبان میں نہیں"}, "fa": {"t": "اتقان برای همه", "lang": "زبان", "notyet": "هنوز به زبان شما نیست"}, "bn": {"t": "সবার জন্য ইতকান", "lang": "ভাষা", "notyet": "এখনও আপনার ভাষায় নেই"}, "kk": {"t": "Барлығына арналған Итқан", "lang": "Тіл", "notyet": "Әзірге сіздің тіліңізде жоқ"}, "ja": {"t": "みんなのイトカーン", "lang": "言語", "notyet": "まだあなたの言語にはありません"}, "zh": {"t": "人人的伊特干", "lang": "语言", "notyet": "尚无您的语言版本"}, "mn": {"t": "Бүгдэд зориулсан Иткан", "lang": "Хэл", "notyet": "Таны хэлээр хараахан алга"}, "my": {"t": "လူတိုင်းအတွက် အိတ်ကာန်", "lang": "ဘာသာစကား", "notyet": "သင့်ဘာသာစကားဖြင့် မရသေးပါ"}, "sw": {"t": "Itqân kwa wote", "lang": "Lugha", "notyet": "Bado haipo kwa lugha yako"}, "ha": {"t": "Itqân ga kowa", "lang": "Harshe", "notyet": "Babu shi a harshenka tukuna"}, "so": {"t": "Itqân qof walba", "lang": "Luqadda", "notyet": "Weli kuma jiro luqaddaada"}, "om": {"t": "Itqân hundaaf", "lang": "Afaan", "notyet": "Ammaaf afaan keetiin hin jiru"}, "yo": {"t": "Itqân fún gbogbo ènìyàn", "lang": "Èdè", "notyet": "Kò tíì sí ní èdè rẹ"}, "wo": {"t": "Itqân ngir ñépp", "lang": "Làkk", "notyet": "Amul ci sa làkk léegi"}, "ff": {"t": "Itqân ngam kala neɗɗo", "lang": "Ɗemngal", "notyet": "Alaa tawo e ɗemngal maa"}, "bm": {"t": "Itqân bɛɛ ye", "lang": "Kan", "notyet": "A tɛ i ka kan na fɔlɔ"}, "ce": {"t": "Иткъан массарна а", "lang": "Мотт", "notyet": "Хьан маттахь хӀинца а дац"}}, "order": ["ar", "fr", "en", "de", "es", "pt", "nl", "ru", "tr", "id", "ms", "ur", "fa", "bn", "kk", "ja", "zh", "mn", "my", "sw", "ha", "so", "om", "yo", "wo", "ff", "bm", "ce"], "names": {"ar": "العربية", "fr": "Français", "en": "English", "de": "Deutsch", "es": "Español", "pt": "Português", "nl": "Nederlands", "ru": "Русский", "tr": "Türkçe", "id": "Bahasa Indonesia", "ms": "Bahasa Melayu", "ur": "اردو", "fa": "فارسی", "bn": "বাংলা", "kk": "Қазақша", "ja": "日本語", "zh": "中文", "mn": "Монгол", "my": "မြန်မာ", "sw": "Kiswahili", "ha": "Hausa", "so": "Soomaali", "om": "Afaan Oromoo", "yo": "Yorùbá", "wo": "Wolof", "ff": "Fulfulde", "bm": "Bamanankan", "ce": "Нохчийн"}, "rtl": ["ar", "ur", "fa"], "av": {"coran": ["ar", "fr", "en", "de", "es", "pt", "nl", "ru", "tr", "id", "ms", "ur", "fa", "bn", "kk", "ja", "zh", "mn", "my", "sw", "ha", "so", "om", "yo", "wo", "ff", "bm", "ce"], "sira": ["fr", "ar", "en", "es", "de", "pt", "nl", "ru", "tr", "id", "ms", "ur", "fa", "bn", "sw", "ha"], "tiers": ["fr", "ar", "en", "de", "es", "pt", "nl", "ru", "tr", "id", "ms", "ur", "fa", "bn", "kk", "ja", "zh", "mn", "my", "sw", "ha", "so", "om", "yo", "wo", "ff", "bm", "ce"]}};
  var m = location.pathname.match(/\/(sira|coran|tiers)\//), site = m ? m[1] : null;
  var AV = site ? D.av[site] : D.order;
  var ls = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
             set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  function siteKeyGet() {
    if (site === 'coran') { try { return JSON.parse(ls.get('coran_langs') || '{}').ui || null; } catch (e) { return null; } }
    if (site === 'sira') return ls.get('sira_lang');
    return null;
  }
  function siteKeySet(L) {
    if (site === 'coran') { var o = {}; try { o = JSON.parse(ls.get('coran_langs') || '{}'); } catch (e) {} o.ui = L; ls.set('coran_langs', JSON.stringify(o)); }
    if (site === 'sira') ls.set('sira_lang', L);
  }
  var q = new URLSearchParams(location.search).get('lang');
  if (q && !D.t[q]) q = null;
  if (q) ls.set('itqan_lang', q);
  var want = q || ls.get('itqan_lang');
  if (want && !D.t[want]) want = null;
  if (want && AV.indexOf(want) >= 0) siteKeySet(want);
  var start = siteKeyGet();
  // Langue changée avec le sélecteur du site lui-même : on la garde pour les autres sites.
  addEventListener('pagehide', function () { var k = siteKeyGet(); if (k && k !== start && D.t[k]) ls.set('itqan_lang', k); });
  var UL = want || start || (navigator.language || 'fr').slice(0, 2);
  if (!D.t[UL]) UL = 'fr';
  var T = D.t[UL], rtl = D.rtl.indexOf(UL) >= 0;

  function el(tag, css, txt) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; }
  function go(L) {
    ls.set('itqan_lang', L);
    if (AV.indexOf(L) >= 0) siteKeySet(L);
    var u = new URL(location.href); u.searchParams.set('lang', L); location.href = u.href;
  }
  function panel() {
    var old = document.getElementById('i4a-panel'); if (old) { old.remove(); return; }
    var p = el('div', 'position:fixed;left:18px;bottom:74px;z-index:2147482000;width:min(360px,calc(100vw - 36px));max-height:70vh;overflow:auto;background:#f7f0dd;color:#3a2412;border:1px solid #b08a2e;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.55);padding:14px 16px;font:15px/1.35 Alegreya,"Scheherazade New",Georgia,serif');
    p.id = 'i4a-panel'; p.setAttribute('role', 'dialog'); if (rtl) p.dir = 'rtl';
    p.appendChild(el('div', 'font-weight:700;font-size:17px;margin-bottom:8px;color:#5a2e0e', '⚙ ' + T.lang));
    var g = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px');
    D.order.forEach(function (L) {
      var ok = AV.indexOf(L) >= 0, b = el('button', 'text-align:start;font:inherit;padding:6px 9px;border-radius:9px;cursor:pointer;border:1px solid ' + (L === UL ? '#0e5a3a' : 'rgba(138,90,20,.35)') + ';background:' + (L === UL ? '#0e5a3a' : 'transparent') + ';color:' + (L === UL ? '#fff' : (ok ? '#3a2412' : 'rgba(58,36,18,.5)')), D.names[L] + (ok ? '' : ' *'));
      b.type = 'button'; b.dir = D.rtl.indexOf(L) >= 0 ? 'rtl' : 'ltr'; b.onclick = function () { go(L); };
      g.appendChild(b);
    });
    p.appendChild(g);
    if (AV.length < D.order.length) p.appendChild(el('div', 'font-size:13px;opacity:.75;margin-top:8px', '* ' + T.notyet));
    var h = el('a', 'display:block;margin-top:12px;text-align:center;background:#0e5a3a;color:#fff;border-radius:20px;padding:8px 12px;text-decoration:none', '⌂ ' + T.t + ' · itqan4all.com');
    h.href = '/?lang=' + UL; p.appendChild(h);
    document.body.appendChild(p);
  }
  function ui() {
    var b = el('button', 'position:fixed;left:18px;bottom:18px;z-index:2147482000;width:46px;height:46px;border-radius:50%;border:1px solid rgba(233,196,106,.7);background:rgba(20,12,4,.72);color:#f5ead2;font:24px/1 serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.5);backdrop-filter:blur(4px)', '⚙');
    b.type = 'button'; b.title = T.lang; b.setAttribute('aria-label', T.lang); b.id = 'i4a-gear';
    b.onclick = function (e) { e.stopPropagation(); panel(); };
    document.body.appendChild(b);
    document.addEventListener('click', function (e) { var p = document.getElementById('i4a-panel'); if (p && !p.contains(e.target) && e.target !== b) p.remove(); });
    // Langue demandée pas encore disponible sur ce site : le dire clairement.
    if (want && AV.indexOf(want) < 0 && sessionStorage.getItem('i4a_ny_' + site + want) !== '1') {
      var n = el('div', 'position:fixed;left:50%;transform:translateX(-50%);top:70px;z-index:2147481000;max-width:min(640px,calc(100vw - 32px));background:#f7f0dd;color:#3a2412;border:1px solid #b08a2e;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.5);padding:10px 44px 10px 16px;font:15px/1.4 Alegreya,"Scheherazade New",Georgia,serif');
      if (rtl) { n.dir = 'rtl'; n.style.padding = '10px 16px 10px 44px'; }
      n.appendChild(el('span', '', T.notyet + ' (' + D.names[want] + ') → ' + D.names[AV[0]] + '. ⚙'));
      var x = el('button', 'position:absolute;top:6px;' + (rtl ? 'left' : 'right') + ':8px;border:0;background:none;font:22px/1 serif;cursor:pointer;color:#5a2e0e', '×');
      x.type = 'button'; x.onclick = function () { n.remove(); try { sessionStorage.setItem('i4a_ny_' + site + want, '1'); } catch (e) {} };
      n.appendChild(x); document.body.appendChild(n);
    }
  }
  if (site === 'tiers') { var hs = document.createElement('style'); hs.textContent = '#lgsel{display:none!important}'; document.head.appendChild(hs); }
  function boot() { if (Array.isArray(window.I4A_LANGS) && window.I4A_LANGS.length) AV = window.I4A_LANGS; ui(); }
  if (site) { if (document.readyState !== 'loading') boot(); else document.addEventListener('DOMContentLoaded', boot); }

  /* --- Vidéos YouTube dans la page --- */
  function ytId(href) {
    try {
      var u = new URL(href, location.href), hn = u.hostname.replace(/^www\.|^m\./, '');
      if (hn === 'youtu.be') return u.pathname.slice(1).split('/')[0];
      if (hn === 'youtube.com' || hn === 'youtube-nocookie.com') {
        if (u.searchParams.get('v')) return u.searchParams.get('v');
        var mm = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/);
        if (mm) return mm[1];
      }
    } catch (e) {}
    return null;
  }
  var box = null, prevFocus = null;
  function close() {
    if (!box) return;
    box.remove(); box = null;
    try { window.SIRA_AMB_DUCK && window.SIRA_AMB_DUCK(false); } catch (e) {}
    if (prevFocus) try { prevFocus.focus(); } catch (e) {}
  }
  function open(id, title) {
    close(); prevFocus = document.activeElement;
    try { window.SIRA_AMB_DUCK && window.SIRA_AMB_DUCK(true); } catch (e) {}
    box = el('div', 'position:fixed;inset:0;z-index:2147483000;background:rgba(8,5,2,.88);display:flex;align-items:center;justify-content:center;padding:4vh 4vw');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    var w = el('div', 'position:relative;width:min(92vw,calc(84vh*16/9));aspect-ratio:16/9;box-shadow:0 20px 60px #000;border:1px solid rgba(233,196,106,.5);border-radius:10px;overflow:hidden;background:#000');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    f.title = title || 'YouTube';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
    var x = el('button', 'position:fixed;top:16px;right:22px;width:46px;height:46px;border-radius:50%;border:1px solid rgba(233,196,106,.7);background:rgba(20,12,4,.8);color:#f5ead2;font:30px/1 serif;cursor:pointer;z-index:1', '×');
    x.type = 'button'; x.setAttribute('aria-label', 'Fermer / Close / إغلاق');
    x.onclick = close;
    box.onclick = function (e) { if (e.target === box) close(); };
    w.appendChild(f); box.appendChild(w); box.appendChild(x);
    document.body.appendChild(box); x.focus();
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var id = ytId(a.getAttribute('href'));
    if (!id) return;
    e.preventDefault(); e.stopPropagation();
    open(id, (a.textContent || '').replace(/^\s*▶\s*/, '').trim());
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (box) { e.stopPropagation(); close(); return; }
    var p = document.getElementById('i4a-panel'); if (p) { e.stopPropagation(); p.remove(); }
  }, true);
})();
