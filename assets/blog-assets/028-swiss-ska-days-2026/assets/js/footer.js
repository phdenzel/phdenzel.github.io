/* =====================================================================
   footer.js — Inject footer bar into every content slide
   Depends on: inline CONFIG

   The footer is built from CONFIG and appended to each section.
   The page number is embedded directly so it inherits the slide's
   text colour via CSS — adapting automatically to polarity/class.
   The title slide is excluded (no standard footer bar).
   ===================================================================== */

const _footerText = [CONFIG.institution, CONFIG.department, CONFIG.location]
  .filter(Boolean).join(' | ');

const _allSections = document.querySelectorAll('.reveal .slides section:not(:has(> section))');
const _total = _allSections.length;

_allSections.forEach((section, i) => {
  if (section.classList.contains('slide-title')) return;

  const footer = document.createElement('div');
  footer.className = 'slide-footer';
  footer.innerHTML =
    `<span class="footer-left">${_footerText}</span>` +
    // `<span class="footer-right">${i + 1} / ${_total}</span>`;
    `<span class="footer-right">${i + 1}</span>`;
  section.appendChild(footer);
});
