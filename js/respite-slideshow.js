(function () {
  'use strict';
  var photos = [
    ['20251108_174003.jpg', 'A person relaxing on a bed during a short stay', '50% 65%'],
    ['20251108_174921.jpg', 'A person enjoying a sunny outdoor patio during a break', '50% 67%'],
    ['IMG-20260225-WA0013.jpg', 'Two people relaxing together on a picnic blanket at the beach', '50% 24%']
  ];
  document.querySelectorAll('[data-respite-slideshow]').forEach(function (image) {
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