// Mobile nav rail toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var rail = document.querySelector('.rail');
  if (!toggle || !rail) return;

  toggle.addEventListener('click', function () {
    rail.classList.toggle('open');
  });

  // close menu after choosing a link (mobile)
  rail.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      rail.classList.remove('open');
    });
  });
});
