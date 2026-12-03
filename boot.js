/* Runs before the page is drawn, in a file of its own so the page can forbid inline scripts.
   The opening animation: once per session, never with reduced motion, light effects or automation. */
try {
  var s = JSON.parse(localStorage.getItem('saxst') || '{}');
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
