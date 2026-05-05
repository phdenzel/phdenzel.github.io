/* =====================================================================
   loader.js — Dynamically injects reveal.js core, plugin, theme and
   progress assets using document.write() at parse time.
   Depends on: REVEALJS_VERSION and CONFIG (defined inline in <head>).

   Must be loaded synchronously from <head> so all assets are available
   before body scripts execute.
   ===================================================================== */
(function () {
  const base     = `https://cdn.jsdelivr.net/npm/reveal.js@${REVEALJS_VERSION}`;
  const plugins  = ['highlight', 'markdown', 'search', 'notes', 'math'];
  const cfg      = (typeof CONFIG !== 'undefined') ? CONFIG : {};

  function link(href) { document.write(`<link rel="stylesheet" href="${href}">`); }
  function script(src) { document.write(`<script src="${src}"><\/script>`); }

  /* Reveal.js core styles */
  link(`${base}/dist/reset.css`);
  link(`${base}/dist/reveal.css`);

  /* Syntax highlighting theme */
  link(`${base}/plugin/highlight/${cfg.highlightTheme || 'monokai'}.css`);

  /* Presentation colour theme — assets/css/themes/{name}.css */
  link(`assets/css/themes/${cfg.theme || 'phd-ark'}.css`);

  /* Progress bar gradient — assets/css/progress/{name}.css */
  link(`assets/css/progress/${cfg.progressGradient || 'phd-ark'}.css`);

  /* Reveal.js core and plugins */
  script(`${base}/dist/reveal.js`);
  plugins.forEach(p => script(`${base}/plugin/${p}/${p}.js`));
    
}());
