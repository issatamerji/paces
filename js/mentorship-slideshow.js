(function () {
  'use strict';
  var photos = [
    ['IMG-20240805-WA0020.jpg', 'Two people enjoying a supported swimming activity', '50% 36%'],
    ['IMG-20251002-WA0004.jpg', 'Two people celebrating together on a tree-lined walking path', '50% 70%'],
    ['IMG-20260225-WA0012.jpg', 'People taking part in a supported pool activity', '50% 28%'],
    ['IMG-20260225-WA0053.jpg', 'Two people smiling together outdoors', '50% 27%'],
    ['IMG-20260225-WA0047.jpg', 'Two people working together on alphabet and number puzzles', '50% 48%']
  ];
  document.querySelectorAll('[data-mentorship-slideshow]').forEach(function (image) {
    var base = image.getAttribute('src').replace(/[^/]+$/, '');
    var index = 0;
    image.style.objectPosition = photos[index][2];
    photos.forEach(function (photo) { var preload = new Image(); preload.src = base + photo[0]; });
    window.setInterval(function () {
      if (document.hidden) return;
      index = (index + 1) % photos.length;
      image.src = base + photos[index][0];
      image.alt = photos[index][1];
      image.style.objectPosition = photos[index][2];
    }, 3000);
  });
}());