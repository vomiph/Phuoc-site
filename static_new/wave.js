/* Hiệu ứng sóng giao thoa ở đầu trang. k = độ thưa của sóng, t += tốc độ. */
(function () {
  var cv = document.getElementById('wave'), cx = cv.getContext('2d'), W, H, t = 0;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var sysDark = matchMedia('(prefers-color-scheme:dark)');
  function isDark() {
    var th = document.documentElement.dataset.theme;
    return th === 'dark' || (th !== 'light' && sysDark.matches);
  }
  function size() { var r = cv.getBoundingClientRect(); W = cv.width = Math.max(1, r.width / 3 | 0); H = cv.height = Math.max(1, r.height / 3 | 0); }
  size(); addEventListener('resize', size);
  function draw() {
    var d0 = isDark(), img = cx.createImageData(W, H), d = img.data;
    var sx = W * .12, s1y = H * .38, s2y = H * .62, k = .55;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var r1 = Math.hypot(x - sx, y - s1y), r2 = Math.hypot(x - sx, y - s2y);
      var v = (Math.sin(k * r1 - t) + Math.sin(k * r2 - t)) / 2 * Math.exp(-(r1 + r2) / (W * 1.6));
      var i = (y * W + x) * 4, pos = v > 0;
      d[i]   = pos ? (d0 ? 79 : 0)    : (d0 ? 255 : 179);
      d[i+1] = pos ? (d0 ? 209 : 124) : (d0 ? 122 : 25);
      d[i+2] = pos ? (d0 ? 197 : 128) : (d0 ? 168 : 79);
      d[i+3] = Math.min(255, Math.abs(v) * 340);
    }
    cx.putImageData(img, 0, 0);
  }
  function loop() { t += .05; draw(); requestAnimationFrame(loop); }
  draw(); if (!reduce) requestAnimationFrame(loop);
  document.addEventListener('themechange', draw);   // đổi giao diện thì vẽ lại ngay
  sysDark.addEventListener && sysDark.addEventListener('change', draw);
})();
