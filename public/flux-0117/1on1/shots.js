/* Step player for real screenshots.
 * A slide with several .sh-fr frames shows one at a time. Next/prev keys, the
 * ◀ ▶ buttons and a click on the picture walk the frames first, then the slides.
 * Each frame says which step on the left it belongs to (data-s). */
(function () {
  var deck = document.querySelector('deck-stage');
  if (!deck) return;
  customElements.whenDefined('deck-stage').then(function () {
    var idx = 0, fromBack = false, advance = deck._advance.bind(deck);
    function active() { return deck.querySelector(':scope > [data-deck-active].has-shots'); }
    function frames(s) { return s.querySelectorAll('.sh-fr'); }
    function paint() {
      var s = active();
      if (!s) return;
      var f = frames(s);
      idx = Math.max(0, Math.min(f.length - 1, idx));
      f.forEach(function (e, i) { e.classList.toggle('on', i === idx); });
      var now = f[idx].getAttribute('data-s');
      s.querySelectorAll('.sh-left .sl-step').forEach(function (e, i) { e.classList.toggle('off', now !== '' && String(i) !== now); });
      var n = s.querySelector('.sh-count');
      if (n) n.textContent = (idx + 1) + ' / ' + f.length;
    }
    function move(dir) {
      var s = active(), n = idx + dir;
      if (!s || n < 0 || n >= frames(s).length) return false;
      idx = n; paint();
      return true;
    }
    deck._advance = function (dir, reason) {
      if (move(dir)) return;
      fromBack = dir < 0;
      advance(dir, reason);
      fromBack = false;
    };
    deck.querySelectorAll('.has-shots').forEach(function (s) {
      if (frames(s).length < 2) return;
      var bar = document.createElement('div');
      bar.className = 'sh-ctl';
      bar.innerHTML = '<button type="button" aria-label="上一步">◀</button><span class="sh-count"></span><button type="button" aria-label="下一步">▶</button>';
      s.querySelector('.sh-left').appendChild(bar);
      bar.querySelectorAll('button').forEach(function (b, k) {
        b.addEventListener('click', function (e) { e.stopPropagation(); b.blur(); move(k ? 1 : -1); });
      });
      s.querySelector('.sh-win').addEventListener('click', function () { move(1); });
    });
    deck.addEventListener('slidechange', function () { idx = fromBack ? 1e6 : 0; paint(); });
    paint();
  });
})();
