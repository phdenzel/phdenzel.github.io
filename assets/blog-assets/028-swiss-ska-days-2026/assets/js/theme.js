/* =====================================================================
   theme.js — Apply theme and polarity classes, inject CONFIG metadata
   Depends on: inline CONFIG
   ===================================================================== */

const _reveal = document.querySelector('.reveal');

function _swapCSS(selector, href) {
  const el = document.querySelector(selector);
  if (el) {
    el.href = href;
  } else {
    const link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }
}

_swapCSS('link[href*="css/themes/"]',   `assets/css/themes/${CONFIG.theme || 'phd-ark'}.css`);
_swapCSS('link[href*="css/progress/"]', `assets/css/progress/${CONFIG.progressGradient || 'phd-ark'}.css`);


/* Apply theme class — activates the .reveal.theme-{name} rule loaded
   by loader.js from assets/css/themes/{name}.css */
_reveal.classList.add('theme-' + (CONFIG.theme || 'zhaw'));

/* Apply polarity class — controls plain <section class="slide"> bg.
   Options: 'dark' | 'light' | 'theme' | 'theme-light' */
_reveal.classList.add('polarity-' + CONFIG.polarity);

/* Apply progress class — activates the .reveal.progress-{name} rule
   loaded by loader.js from assets/css/progress/{name}.css */
if (CONFIG.progressGradient) {
  _reveal.classList.add('progress-' + CONFIG.progressGradient);
}

/* Fill every <span data-config="key"> placeholder with the matching
   CONFIG value — covers footers, title meta, closing contact, etc. */
function formatValue(value) {
  // Case 1: ARRAY → join with ", " (safest possible)
  if (Array.isArray(value)) {
    return value.join(', ');
  }

  // Case 2: STRING → normalize commas between elements
  if (typeof value === 'string') {
    return value
      .split(/,(?=(?:[^<]*<[^>]*>)*[^<]*$)/)
      .map(s => s.trim())
      .join(', ');
  }

  return value;
}

document.querySelectorAll('[data-config]').forEach(el => {
  const key = el.getAttribute('data-config');
  const value = CONFIG[key];

  if (value !== undefined) {
    el.innerHTML = formatValue(value);
  }
});

document.querySelectorAll('[data-config-href]').forEach(el => {
  const key = el.getAttribute('data-config-href');
  const value = CONFIG[key];
  if (value) {
    el.setAttribute('href', 'mailto:' + value);
  }
  const emailLink = document.getElementById('closing-email-link');
  if (emailLink && CONFIG.email) {
    emailLink.setAttribute('href', 'mailto:' + CONFIG.email);
  }
});
