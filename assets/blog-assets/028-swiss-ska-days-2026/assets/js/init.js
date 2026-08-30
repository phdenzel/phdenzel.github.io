/* =====================================================================
   init.js — Reveal.js initialisation
   Depends on: inline CONFIG (REVEALJS_VERSION, CONFIG),
               reveal.js and all plugins injected by loader.js.
   Must be loaded last, after all other theme scripts.
   ===================================================================== */

Reveal.initialize({
  hash: true,
  slideNumber: false,         // page numbers injected into footers by footer.js
  progress: true,
  controls: true,
  controlsTutorial: false,
  transition: 'none',         // ZHAW spec: no wild animations
  transitionSpeed: 'fast',
  backgroundTransition: 'none',
  width: 1280,
  height: 720,
  margin: 0,
  minScale: 0.2,
  maxScale: 2.0,
  center: false,

  /* Plugins loaded via loader.js */
  plugins: [
    RevealHighlight,  // syntax highlighting for <code> blocks
    RevealMarkdown,   // write slide content in Markdown
    RevealSearch,     // Ctrl+Shift+F to search across slides
    RevealNotes,      // press S to open speaker notes window
    RevealMath.MathJax3,  // LaTeX rendering via MathJax 3
  ],

  /* MathJax 3 config — must use RevealMath.MathJax3 (not RevealMath) and
     the key 'mathjax3' (not 'math'). RevealMath defaults to the MathJax 2
     API which calls MathJax.Hub.Config — undefined in MathJax 3. */
  mathjax3: {
    mathjax: 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js',
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
    },
  },

  /* Markdown — treat content inside <section data-markdown> */
  markdown: {
    smartypants: true,
  },
});
