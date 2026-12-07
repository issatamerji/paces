(function () {
  'use strict';
  var photos = [
    ['20260715_131543.jpg', 'A person enjoying a shopping outing at a hardware store', '50% 65%'],
    ['IMG-20260225-WA0024.jpg', 'Two people enjoying a walk beside a pond in a park', '50% 52%'],
    ['IMG-20260225-WA0022.jpg', 'A wheelchair user taking part in a bowling activity with a bowling ramp', '50% 48%'],
    ['IMG-20260225-WA0020.jpg', 'A wheelchair user meeting a goat during an outdoor animal visit', '50% 43%'],
    ['IMG-20260225-WA0003.jpg', 'A person fishing beside the water with a city skyline in the background', '50% 42%']
  ];
  document.querySelectorAll('[data-community-slideshow]').forEach(function (image) {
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