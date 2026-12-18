/* itqan4all.com : ajouté à chaque site au moment de la publication (pas dans les artifacts).
   1. ?lang=xx venant de la page d'accueil : langue de l'interface du site du Coran.
   2. Vidéos YouTube : lues dans la page (youtube-nocookie), jamais dans l'appli YouTube. */
(function () {
  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && /^[a-z]{2}$/.test(q) && /\/coran\//.test(location.pathname)) {
      var o = JSON.parse(localStorage.getItem('coran_langs') || '{}');
      if (o.ui !== q) { o.ui = q; localStorage.setItem('coran_langs', JSON.stringify(o)); }
    }
  } catch (e) {}

  function ytId(href) {
    try {
      var u = new URL(href, location.href), h = u.hostname.replace(/^www\.|^m\./, '');
      if (h === 'youtu.be') return u.pathname.slice(1).split('/')[0];
      if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
        if (u.searchParams.get('v')) return u.searchParams.get('v');
        var m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/);
        if (m) return m[1];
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
    box = document.createElement('div');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(8,5,2,.88);display:flex;align-items:center;justify-content:center;padding:4vh 4vw';
    var w = document.createElement('div');
    w.style.cssText = 'position:relative;width:min(92vw,calc(84vh*16/9));aspect-ratio:16/9;box-shadow:0 20px 60px #000;border:1px solid rgba(233,196,106,.5);border-radius:10px;overflow:hidden;background:#000';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    f.title = title || 'YouTube';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
    var x = document.createElement('button');
    x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Fermer / Close / إغلاق');
    x.style.cssText = 'position:fixed;top:16px;right:22px;width:46px;height:46px;border-radius:50%;border:1px solid rgba(233,196,106,.7);background:rgba(20,12,4,.8);color:#f5ead2;font:30px/1 serif;cursor:pointer;z-index:1';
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
  document.addEventListener('keydown', function (e) { if (box && e.key === 'Escape') { e.stopPropagation(); close(); } }, true);
})();
