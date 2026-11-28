(function () {
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Highlighter band: animate when it scrolls into view
  var band = document.querySelector('.band');
  if (band) {
    if (reduce || !('IntersectionObserver' in window)) { band.classList.add('in'); }
    else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { band.classList.add('in'); io.disconnect(); } });
      }, { threshold: 0.6 });
      io.observe(band);
    }
  }

  // Typing title + waving hand
  var h1 = document.querySelector('.hero-title');
  if (!h1) return;
  var wave = h1.querySelector('.wave');
  function doWave() {
    if (!wave || reduce) return;
    wave.classList.remove('waving'); void wave.offsetWidth; wave.classList.add('waving');
  }
  if (wave) wave.addEventListener('mouseenter', doWave);
  if (reduce) return;

  var chars = [];
  h1.querySelectorAll('.tw').forEach(function (seg) {
    var text = seg.textContent; seg.textContent = '';
    for (var i = 0; i < text.length; i++) {
      var s = document.createElement('span'); s.className = 'ch'; s.textContent = text[i];
      s.setAttribute('aria-hidden', 'true'); seg.appendChild(s); chars.push(s);
    }
  });
  h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
  h1.classList.add('typing');
  var caret = document.createElement('span'); caret.className = 'caret'; caret.setAttribute('aria-hidden', 'true');
  var i = 0;
  setTimeout(function step() {
    if (i < chars.length) {
      chars[i].classList.add('on');
      chars[i].parentNode.insertBefore(caret, chars[i].nextSibling);
      i++;
      setTimeout(step, 55);
    } else {
      h1.classList.remove('typing');
      setTimeout(doWave, 150);
      setTimeout(function () { if (caret.parentNode) caret.parentNode.removeChild(caret); }, 1800);
    }
  }, 300);
})();
