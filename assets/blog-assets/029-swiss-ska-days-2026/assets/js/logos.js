/* =====================================================================
   logos.js — Inject institution logo <img> elements into slides
   Depends on: inline CONFIG (logos, theme, polarity)

   CONFIG.logos is an array of file-pattern strings where '*' is the
   variant placeholder. logos.js resolves each pattern to the best
   available variant for the slide's background darkness, using img
   onerror chaining to fall through the candidate list automatically.

   Example CONFIG entry:
     logos: [
       'assets/logos/zhaw-*.svg',
       'assets/logos/armasuisse-*.svg',
     ]

   Variant suffixes tried (in priority order):
     Dark background  → white, light, color, (base/no suffix)
     Light background → dark, black, night, color, (base/no suffix)

   Logos are placed in order across up to 4 corner positions:
     Non-title slides: tr → br → bl → tl
     Title slide:      tl → tr → br → bl  (lead logo to top-left)

   Only the currently active (.present) slide shows logos — CSS hides
   logos on off-screen slides to prevent letterbox bleed.
   ===================================================================== */

/* ── Variant resolution ─────────────────────────────────────────────── */

const _DARK_VARIANTS  = ['-light', '-white', '-color', ''];
const _LIGHT_VARIANTS = ['-dark', '-black', '-color', ''];
const _DARK_SURFACE_THEMES = ['phd-ark', 'skao', 'neon'];

function _isDarkSlide(section) {
  const c = section.classList;
  const theme = CONFIG.theme || 'phd-ark';
  if (c.contains('slide-title'))       return true;
  if (c.contains('slide-dark'))        return true;
  if (c.contains('slide-theme'))       return true;
  if (c.contains('slide-closing'))     return true;
  if (c.contains('slide-light'))       return false;
  if (c.contains('slide-theme-light')) return _DARK_SURFACE_THEMES.includes(theme);
  // plain .slide — use polarity
  const p = CONFIG.polarity || 'theme';
  if (p === 'light')        return false;
  if (p === 'theme-light')  return _DARK_SURFACE_THEMES.includes(theme);
  return true; // 'dark' or 'theme'
}

function _variantCandidates(pattern, dark) {
  /* Expand pattern 'path/stem-*.ext' into ordered candidate URLs.
     If pattern contains no '*', it is used as-is (single candidate). */
  if (!pattern.includes('*')) return [pattern];
  const variants = dark ? _DARK_VARIANTS : _LIGHT_VARIANTS;
  return variants.map(v => {
    const suffix = v ? `-${v}` : '';
    return pattern.replace('*', v ? v : '').replace('--', '-').replace(/-\./, '.');
    // cleaner replace:
  }).filter((_, i, arr) => arr.indexOf(_) === i); // deduplicate
}

function _buildCandidates(pattern, dark) {
  if (!pattern.includes('*')) return [pattern];
  const variants = dark ? _DARK_VARIANTS : _LIGHT_VARIANTS;
  const [before, after] = pattern.split('*');
  return variants
    .map(v => `${before}${v}${after}`)        // e.g. path/stem-white.svg
    .concat([`${before.replace(/-$/, '')}${after}`]) // base: path/stem.svg
    .filter((v, i, a) => a.indexOf(v) === i); // deduplicate
}

/* ── Chained fallback image loader ─────────────────────────────────── */

function _loadWithFallback(candidates, onLoad) {
  if (!candidates.length) return;
  const img = new Image();
  img.onload  = () => onLoad(img.src);
  img.onerror = () => _loadWithFallback(candidates.slice(1), onLoad);
  img.src = candidates[0];
}

/* ── Position assignment ────────────────────────────────────────────── */

/* Non-title corner order: tr, br, bl, tl */
const _POSITIONS_DEFAULT = ['logo-tr', 'logo-br', 'logo-bl', 'logo-tl'];
/* Title slide: lead logo goes top-left; rest: tr, br, bl */
const _POSITIONS_TITLE   = ['logo-tl', 'logo-tr', 'logo-br', 'logo-bl'];

/* ── Main injection ─────────────────────────────────────────────────── */

const _patterns = (CONFIG.logos && CONFIG.logos.length)
  ? CONFIG.logos.slice(0, 4)   // honour up-to-4 limit
  : [];

if (_patterns.length === 0) {
  console.info('logos.js: CONFIG.logos is empty — no logos injected.');
}

document.querySelectorAll('.reveal .slides section.has-logo').forEach(section => {
  const dark      = _isDarkSlide(section);
  const isTitle   = section.classList.contains('slide-title');
  const positions = isTitle ? _POSITIONS_TITLE : _POSITIONS_DEFAULT;

  _patterns.forEach((pattern, idx) => {
    const candidates = _buildCandidates(pattern, dark);
    _loadWithFallback(candidates, resolvedSrc => {
      const img = document.createElement('img');
      img.className = `slide-logo ${positions[idx]}`;
      img.src = resolvedSrc;
      img.alt = '';                 // decorative; screen readers skip it
      img.setAttribute('aria-hidden', 'true');
      section.appendChild(img);
    });
  });
});
