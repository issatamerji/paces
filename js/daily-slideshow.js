(function () {
  'use strict';
  var photos = [
    ['IMG-20240518-WA0008.jpg', 'A person smiling while relaxing at home', '50% 28%'],
    ['20251108_174902.jpg', 'A person standing on a sunny patio beside outdoor furniture', '50% 65%'],
    ['daily-living-baking.jpg', 'A person wearing a chef hat and apron holding freshly baked biscuits', '50% 42%'],
    ['IMG-20260430-WA0001.jpg', 'A child enjoying a swing at a local park', '50% 40%']
  ];
  document.querySelectorAll('[data-daily-slideshow]').forEach(function (image) {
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