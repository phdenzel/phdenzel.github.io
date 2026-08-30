/* =====================================================================
   config.js — Template-level CONFIG for phd-ark presentations
   =====================================================================
   This file holds every setting that is the same across all presentations
   produced from this template.  Configuration overrides live in a
   Object.assign() call in the main file.
   ===================================================================== */

if (typeof REVEALJS_VERSION === 'undefined') {
  var REVEALJS_VERSION = '5.2.1';
}

var CONFIG = {

  presenter: (document.querySelector('meta[name="author"]') || {}).content || '',
  email:     (document.querySelector('meta[name="email"]')  || {}).content || '',
  date:      (document.querySelector('meta[name="date"]')   || {}).content || '',
  // Settings per presentation
  location:      '',
  project:       '',
  collaborators: [],
  addresses:     [],

  // Settings defaults across presentations
  institution: 'ZHAW',
  department:  'Centre for Artificial Intelligence',

  // Institution logos — file patterns where '*' is the variant placeholder.
  // logos.js resolves each to the correct dark/light/color variant per slide.
  logos: [
    'assets/logos/zhaw-logo*.svg',
    'assets/logos/skach-logo*.svg',
    // 'assets/logos/skao-logo*.svg',
    // 'assets/logos/phd-ark-logo*.svg',
  ],

  // Color theme
  theme: 'phd-ark',

  // Default background polarity for plain <section class="slide">.
  // Options: 'dark' | 'light' | 'theme' | 'theme-light'
  polarity: 'dark',

  // Syntax highlighting colour scheme for code blocks.
  highlightTheme: 'monokai',

  // Progress bar gradient variant.
  // Options: 'phd-ark' | 'neutral' | 'zhaw' | 'skao' | 'neon' | 'sunset'
  progressGradient: 'phd-ark',

  // tsParticles background for the title slide.
  particles: {
    enabled: false,
    preset:  'stars',    // named preset — loader handles the CDN bundle
    options: null,       // null = use preset; provide object for full custom config
    override: {          // partial overrides merged on top of the preset
      particles: {
        number: { value: 200 },
        move:   { speed: 1.0 },
      },
    },
  },

};
