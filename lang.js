let lang = 'zh';
function applyLang() {
  document.querySelectorAll('[data-en][data-zh]').forEach(function(el) {
    var val = el.getAttribute('data-' + lang);
    if (val !== null && val !== '') { el.innerHTML = val; }
  });
}
function toggleLang() {
  lang = lang === 'en' ? 'zh' : 'en';
  applyLang();
}
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}
applyLang();
