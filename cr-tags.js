/* Concord Rents visitor analytics. The IDs live here, in one place, for every page.
   Leave an ID empty to keep that tool off. Loaded with `defer`, after the Google
   tag in each page's <head>, so `gtag` already exists when this runs. */
(function () {
  var GA4_ID = '';     // Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX
  var CLARITY_ID = ''; // Microsoft Clarity project ID (heatmaps + session recordings)

  // Traffic sources, top pages, time on page.
  if (GA4_ID && typeof gtag === 'function') gtag('config', GA4_ID);

  // Click and scroll heatmaps, session recordings.
  if (/^[a-z0-9]{6,20}$/i.test(CLARITY_ID)) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }
})();
