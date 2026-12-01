// Google Tag Manager. Loaded with `defer` after consent-defaults.js, so Consent Mode defaults are already set.
// gtm.js (~110 KiB) is fetched only after the page's load event and an idle slot, keeping it off the
// critical path. The gtm.start timestamp is still the moment this script ran.
(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  function inject() {
    var f = d.getElementsByTagName(s)[0];
    var j = d.createElement(s);
    var dl = l !== 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
  }
  function whenIdle() {
    if ('requestIdleCallback' in w) w.requestIdleCallback(inject, { timeout: 3000 });
    else w.setTimeout(inject, 1);
  }
  if (d.readyState === 'complete') whenIdle();
  else w.addEventListener('load', whenIdle, { once: true });
})(window, document, 'script', 'dataLayer', 'GTM-5VJT64TW');
