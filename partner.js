(function () {
  var navLogo = document.getElementById('navLogoImg');
  var navFallback = document.getElementById('navLogoFallback');
  if (navLogo) {
    navLogo.addEventListener('error', function () {
      navLogo.style.display = 'none';
      if (navFallback) navFallback.style.display = 'flex';
    });
  }

  var heroLogo = document.getElementById('heroLogoImg');
  if (heroLogo) {
    heroLogo.addEventListener('error', function () {
      heroLogo.style.display = 'none';
    });
  }

  document.querySelectorAll('.js-optional-shot').forEach(function (img) {
    img.addEventListener('load', function () {
      if (img.naturalWidth > 0) img.style.display = 'block';
    });
    img.addEventListener('error', function () {
      img.style.display = 'none';
    });
    if (img.complete && img.naturalWidth > 0) {
      img.style.display = 'block';
    }
  });

  document.querySelectorAll('.js-print-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.print();
    });
  });

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var source = document.getElementById(targetId);
      if (!source) return;
      var text = source.value;
      var original = btn.textContent;

      function markCopied() {
        btn.textContent = '✅ Tersalin!';
        btn.style.borderColor = '#1E8A6E';
        btn.style.color = '#1E8A6E';
        setTimeout(function () {
          btn.textContent = original;
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied);
      }
    });
  });
})();
