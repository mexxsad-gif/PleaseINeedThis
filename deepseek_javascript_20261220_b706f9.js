(function () {
  var el = document.getElementById('typed');
  var text = 'Help me...';
  var i = 0;
  var dir = 1;
  var timer = null;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function step() {
    if (dir === 1) {
      if (i < text.length) {
        el.textContent = text.slice(0, ++i);
        timer = setTimeout(step, rnd(90, 220));
      } else {
        dir = -1;
        timer = setTimeout(step, 2200);
      }
    } else {
      if (i > 0) {
        el.textContent = text.slice(0, --i);
        timer = setTimeout(step, 55);
      } else {
        dir = 1;
        timer = setTimeout(step, 700);
      }
    }
  }

  step();

  document.addEventListener('click', function () {
    clearTimeout(timer);
    i = text.length;
    el.textContent = text;
    dir = -1;
    timer = setTimeout(step, 2200);
  });
})();