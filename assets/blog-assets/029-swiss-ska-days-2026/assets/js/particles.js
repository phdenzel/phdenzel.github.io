/* =====================================================================
   particles.js — tsParticles background for the title slide
   Depends on: inline CONFIG (particles)

   Loads the tsParticles preset bundle dynamically if it has not already
   been loaded (e.g. by loader.js in the index.html pipeline).  This
   makes the script self-contained for both pipelines.

   CONFIG.particles structure:
   ─────────────────────────────────────────────────────────────────────
   particles: {
     enabled: true,
     preset:  'stars',   // named preset bundle to load from CDN
     options: null,      // full tsParticles options (overrides preset)
     override: null,     // partial options merged on top of a preset
   }
   ===================================================================== */

(function () {
  const cfg = (typeof CONFIG !== 'undefined' && CONFIG.particles) ? CONFIG.particles : {};
  if (!cfg.enabled) return;

  /* ── Preset → CDN bundle map ────────────────────────────────────── */
  const PRESET_BUNDLES = {
    'stars':       'preset-stars@3/tsparticles.preset.stars.bundle.min.js',
    'snow':        'preset-snow@3/tsparticles.preset.snow.bundle.min.js',
    'links':       'preset-links@3/tsparticles.preset.links.bundle.min.js',
    'bubbles':     'preset-bubbles@3/tsparticles.preset.bubbles.bundle.min.js',
    'confetti':    'preset-confetti@3/tsparticles.preset.confetti.bundle.min.js',
    'fire':        'preset-fire@3/tsparticles.preset.fire.bundle.min.js',
    'firefly':     'preset-firefly@3/tsparticles.preset.firefly.bundle.min.js',
    'fireworks':   'preset-fireworks@3/tsparticles.preset.fireworks.bundle.min.js',
    'fountain':    'preset-fountain@3/tsparticles.preset.fountain.bundle.min.js',
    'sea-anemone': 'preset-sea-anemone@3/tsparticles.preset.seaAnemone.bundle.min.js',
    'big-circles': 'preset-big-circles@3/tsparticles.preset.bigCircles.bundle.min.js',
    'triangles':   'preset-triangles@3/tsparticles.preset.triangles.bundle.min.js',
  };

  /* ── State — declared here so all closures below can reach it ───── */
  /* Must be above any early return so that function declarations
     hoisted from below do not hit a temporal dead zone on _instance.  */
  const CONTAINER_ID = 'phd-ark-particles';
  let _instance = null;

  /* ── Preset loader map ──────────────────────────────────────────── */
  const PRESET_LOADERS = {
    'stars':       () => loadStarsPreset(tsParticles),
    'snow':        () => loadSnowPreset(tsParticles),
    'links':       () => loadLinksPreset(tsParticles),
    'bubbles':     () => loadBubblesPreset(tsParticles),
    'confetti':    () => loadConfettiPreset(tsParticles),
    'fire':        () => loadFirePreset(tsParticles),
    'firefly':     () => loadFireflyPreset(tsParticles),
    'fireworks':   () => loadFireworksPreset(tsParticles),
    'fountain':    () => loadFountainPreset(tsParticles),
    'sea-anemone': () => loadSeaAnemonePreset(tsParticles),
    'big-circles': () => loadBigCirclesPreset(tsParticles),
    'triangles':   () => loadTrianglesPreset(tsParticles),
  };

  /* ── Options builder ────────────────────────────────────────────── */
  function buildOptions() {
    const base = cfg.options
      ? { ...cfg.options }
      : { preset: cfg.preset || 'stars' };

    base.background = { color: { value: 'transparent' } };

    if (cfg.override) {
      Object.assign(base, cfg.override);
      if (cfg.override.background) {
        base.background = { color: { value: 'transparent' } };
      }
    }
    return base;
  }

  /* ── Lifecycle ──────────────────────────────────────────────────── */
  async function initParticles() {
    if (_instance) return;
    const host = document.getElementById(CONTAINER_ID);
    if (!host) return;

    try {
      if (typeof loadSlim === 'function') await loadSlim(tsParticles);
      if (cfg.preset && PRESET_LOADERS[cfg.preset]) await PRESET_LOADERS[cfg.preset]();
      _instance = await tsParticles.load({ id: CONTAINER_ID, options: buildOptions() });
    } catch (err) {
      console.warn('particles.js: tsParticles init failed —', err);
    }
  }

  async function destroyParticles() {
    if (!_instance) return;
    try { await _instance.destroy(); } catch (_) {}
    _instance = null;
  }

  /* ── Reveal.js integration ──────────────────────────────────────── */
  function isTitleSlide(slide) {
    return slide && slide.classList.contains('slide-title');
  }

  function setup() {
    Reveal.on('ready', ({ currentSlide }) => {
      if (isTitleSlide(currentSlide)) initParticles();
    });

    Reveal.on('slidechanged', ({ currentSlide, previousSlide }) => {
      if (isTitleSlide(currentSlide))  initParticles();
      if (isTitleSlide(previousSlide)) destroyParticles();
    });

    /* If the bundle loaded after Reveal already fired 'ready' (possible
       when loading dynamically), check the current slide directly.     */
    if (typeof Reveal.isReady === 'function' && Reveal.isReady()) {
      if (isTitleSlide(Reveal.getCurrentSlide())) initParticles();
    }
  }

  /* ── Bundle loading ─────────────────────────────────────────────── */
  if (typeof tsParticles !== 'undefined') {
    /* Already loaded (e.g. by loader.js in the index.html pipeline). */
    setup();
  } else {
    /* Load dynamically — used by the org-re-reveal pipeline where
       loader.js is not present.                                        */
    const presetBundle = cfg.preset ? PRESET_BUNDLES[cfg.preset] : null;
    const src = presetBundle
      ? `https://cdn.jsdelivr.net/npm/@tsparticles/${presetBundle}`
      : 'https://cdn.jsdelivr.net/npm/@tsparticles/slim@3/tsparticles.slim.bundle.min.js';

    const s = document.createElement('script');
    s.src = src;
    s.onload = setup;
    s.onerror = () => console.warn('particles.js: failed to load tsParticles bundle —', src);
    document.head.appendChild(s);
  }
}());
