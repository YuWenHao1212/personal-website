/* 講者備註：N 開關底部備註列；P 另開備註視窗（本機開檔時可用，分享畫面只分享投影片那個視窗） */
(function () {
  var bar = document.createElement('div'); bar.id = 'spk'; document.body.appendChild(bar);
  var win = null;
  function current() {
    var s = document.querySelector('.slide.is-active');
    var a = s && s.querySelector('aside.spk');
    var n = [].indexOf.call(document.querySelectorAll('.slide'), s) + 1;
    return { n: n, t: a ? a.textContent.trim() : '（這頁沒有備註）' };
  }
  function paint() {
    var c = current();
    bar.textContent = c.n + '｜' + c.t;
    if (win && !win.closed) win.document.body.innerHTML = '<h2 style="font:600 20px sans-serif;color:#C25B3F">第 ' + c.n + ' 頁</h2><p style="font:22px/1.7 sans-serif">' + c.t.replace(/</g, '&lt;') + '</p>';
  }
  new MutationObserver(paint).observe(document.getElementById('stage'), { attributes: true, subtree: true, attributeFilter: ['class'] });
  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'n' || e.key === 'N') { bar.classList.toggle('open'); paint(); }
    if (e.key === 'p' || e.key === 'P') { try { win = window.open('', 'aiu-notes', 'width=720,height=520'); } catch (x) { win = null; } if (win) { win.document.title = '講者備註'; paint(); } else { bar.classList.add('open'); paint(); } }
  });
  paint();
})();
