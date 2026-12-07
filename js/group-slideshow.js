(function () {
  'use strict';
  var photos = [
    ['20261002_125028.jpg', 'A person wearing a chef hat and apron holding freshly baked biscuits in the PACES kitchen', '50% 42%'],
    ['20260302_112738.jpg', 'The PACES centre with spaces for group activities and relaxation', '50% 58%'],
    ['20260302_112921.jpg', 'A handpan instrument beneath a colourful affirmation wall at the centre', '50% 37%'],
    ['IMG-20260211-WA0026.jpg', 'Two people enjoying puzzles together at the centre', '50% 43%'],
    ['IMG-20260225-WA0034.jpg', 'Games and creative supplies in the Learn N Play area beside the Chill Zone', '50% 40%'],
    ['IMG-20260225-WA0004.jpg', 'People taking part in a supported painting activity at the centre', '50% 48%']
  ];
  document.querySelectorAll('[data-group-slideshow]').forEach(function (image) {
    var base = image.getAttribute('src').replace(/[^/]+$/, '');
    var index = photos.findIndex(function (photo) { return image.getAttribute('src') === base + photo[0]; });
    if (index < 0) index = 0;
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