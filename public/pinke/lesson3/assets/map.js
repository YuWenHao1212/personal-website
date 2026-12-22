/* 六個問題的地圖（照說明頁「資安框架」的時間軸圖重畫成投影片尺寸）。
   用法：<div class="map" data-on="3"></div>
     data-on      all（全部正常）、1～6（亮那一格，其他變淡）、逗號分隔多格（4,5,6）、before（出事前那段）
     data-build   逐格出現（配合 deck.js 的 .step）：盤點→防護→發現→應變→復原→規則→三段時間
   要在 deck.js 之前載入，.step 才會被算進分步。 */
(function () {
  var W = 1680, BW = 288, GAP = 60, BY = 140, BH = 210;
  var boxes = [
    [2, '盤點', '有什麼要守'], [3, '防護', '不讓人進來'], [4, '發現', '出事怎麼知道'],
    [5, '應變', '當下怎麼止血'], [6, '復原', '怎麼救回來']
  ];
  var phases = [['出事前', 0, 1, 'before'], ['出事當下', 2, 3, 'during'], ['出事之後', 4, 4, 'after']];
  function bx(i) { return i * (BW + GAP); }

  function render(el) {
    var on = (el.dataset.on || 'all').split(',');
    var build = el.hasAttribute('data-build');
    var all = on[0] === 'all';
    var before = on[0] === 'before';
    function lit(n) { return all ? '' : (before ? (n === 2 || n === 3 ? ' lit' : ' dim') : (on.indexOf(String(n)) >= 0 ? ' lit' : ' dim')); }
    function st(k) { return build ? ' step" data-step="' + k : ''; }
    var H = 470;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="六個問題：規則橫跨全程；盤點、防護在出事前，發現、應變在出事當下，復原在出事之後">';
    // 1 規則
    s += '<g class="m-rule' + lit(1) + st(5) + '"><rect x="2" y="2" width="' + (W - 4) + '" height="96" rx="4"/>' +
         '<text x="' + W / 2 + '" y="62" text-anchor="middle">1 規則：答應了什麼、法律要求什麼（從頭到尾都在）</text></g>';
    boxes.forEach(function (b, i) {
      var x = bx(i);
      s += '<g class="m-box' + lit(b[0]) + st(i) + '"><rect x="' + x + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" rx="4"/>' +
           '<text class="m-n" x="' + (x + BW / 2) + '" y="' + (BY + 96) + '" text-anchor="middle">' + b[0] + ' ' + b[1] + '</text>' +
           '<text class="m-s" x="' + (x + BW / 2) + '" y="' + (BY + 160) + '" text-anchor="middle">' + b[2] + '</text></g>';
      if (i < 4) {
        var ax = x + BW + 10, ex = bx(i + 1) - 10, ay = BY + BH / 2;
        s += '<g class="m-arrow' + (all ? '' : ' dim') + st(i + 1) + '"><path d="M' + ax + ' ' + ay + ' H' + (ex - 12) + '"/>' +
             '<path class="m-head" d="M' + ex + ' ' + ay + ' l-14 -7 v14 z"/></g>';
      }
    });
    phases.forEach(function (p) {
      var x1 = bx(p[1]), x2 = bx(p[2]) + BW;
      var dimP = all ? '' : (before ? (p[3] === 'before' ? ' lit' : ' dim') : (on.some(function (n) { var k = +n - 2; return k >= p[1] && k <= p[2]; }) ? ' lit' : ' dim'));
      s += '<g class="m-phase' + dimP + st(6) + '"><path d="M' + x1 + ' 396 H' + x2 + '"/>' +
           '<text x="' + (x1 + x2) / 2 + '" y="452" text-anchor="middle">' + p[0] + '</text></g>';
    });
    el.innerHTML = s + '</svg>';
  }
  [].forEach.call(document.querySelectorAll('.map'), render);
})();
