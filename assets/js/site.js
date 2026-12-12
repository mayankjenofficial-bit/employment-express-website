/* Shared behaviour: mobile menu and footer year */
(function () {
  var burger = document.getElementById('eeBurger');
  var nav = document.getElementById('eeNav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }
  var y = document.getElementById('eeYear');
  if (y) y.textContent = new Date().getFullYear();
})();
