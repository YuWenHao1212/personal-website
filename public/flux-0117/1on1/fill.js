/* Slide 19: fill the two blanks of the text for Duet.
 * Everything stays in this page; nothing is sent or stored. Copying works at any
 * time: a blank that is still empty keeps its 【…】 so the student can replace it later. */
(function () {
  var root = document.querySelector('.fill');
  if (!root) return;
  var box = root.querySelector('.f-text'), tpl = box.getAttribute('data-copy');
  var input = root.querySelector('input'), hint = root.querySelector('.f-hint'), lab = box.querySelector('.cb-lab');
  var days = root.querySelectorAll('.f-day button'), hint0 = hint.innerHTML;
  var KEY = { url: '【FLUX 頁網址】', day: '【開週會是星期幾】' }, val = { url: '', day: '' };

  function paint() {
    var text = tpl;
    Object.keys(KEY).forEach(function (k) {
      var e = box.querySelector('[data-b=' + k + ']');
      e.textContent = val[k] || KEY[k];
      e.classList.toggle('ok', !!val[k]);
      text = text.replace(KEY[k], function () { return val[k] || KEY[k]; });
    });
    box.setAttribute('data-copy', text);
    var left = (val.url ? 0 : 1) + (val.day ? 0 : 1);
    lab.textContent = left ? '貼給 Duet 的整段 · 還有 ' + left + ' 格沒填' : '兩格都填好了 · 按複製，貼給 Duet';
  }

  input.addEventListener('input', function () {
    var raw = input.value.trim();
    // Keep only the page address: a share key or anything after the id is dropped.
    var m = raw.match(/^(?:https?:\/\/)?(claude\.ai\/(?:[\w-]+\/)*artifacts?\/[\w-]{8,})(?:[\/?#].*)?$/i);
    val.url = m ? 'https://' + m[1] : '';
    var bad = !!raw && !m;
    input.classList.toggle('bad', bad);
    hint.classList.toggle('bad', bad);
    hint.innerHTML = bad ? '網址開頭要是 <b>claude.ai/artifact/</b>' : hint0;
    paint();
  });
  days.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      val.day = b.textContent;
      days.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      b.blur();
      paint();
    });
  });
  paint();
})();
