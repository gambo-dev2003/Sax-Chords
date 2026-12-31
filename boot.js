/* Runs before the page is drawn, in a file of its own so the page can forbid inline scripts.
   The chosen theme and velvet, so the first frame already has them; then the opening animation: once per session,
   never with reduced motion, light effects or automation. */
try {
  var s = JSON.parse(localStorage.getItem('saxst') || '{}');
  if (s.theme === 'light' || s.theme === 'dark') document.documentElement.dataset.theme = s.theme;
  if (/^(blue|green|black)$/.test(s.velvet)) document.documentElement.dataset.velvet = s.velvet;
  if (
    !navigator.webdriver &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches &&
    s.fx !== 'lite' &&
    !sessionStorage.getItem('tonica-intro')
  ) {
    sessionStorage.setItem('tonica-intro', '1');
    document.documentElement.classList.add('opening');
  }
} catch (e) {}
