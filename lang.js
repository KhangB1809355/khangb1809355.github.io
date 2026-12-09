// Chọn ngôn ngữ: ?lang=vi|en > lựa chọn đã lưu > ngôn ngữ máy (vi thì Việt, còn lại English).
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('bb_lang'); } catch (e) {}
  var lang = q || saved || ((navigator.language || 'en').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en');
  if (lang !== 'vi') lang = 'en';
  document.documentElement.lang = lang;

  function apply(l) {
    document.documentElement.lang = l;
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.lang === l);
    });
    try { localStorage.setItem('bb_lang', l); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.dataset.lang); });
    });
  });
})();
