/* =============================================================
   Reveal.js initialization
   ============================================================= */

Reveal.initialize({
  hash: true,
  controls: true,
  progress: true,
  slideNumber: 'c/t',
  history: true,
  center: false,
  width: 1280,
  height: 800,
  margin: 0.04,
  minScale: 0.2,
  maxScale: 2.0,

  transition: 'slide',
  transitionSpeed: 'default',
  backgroundTransition: 'fade',

  // Auto-Animate
  autoAnimateEasing: 'ease-out',
  autoAnimateDuration: 0.8,
  autoAnimateUnmatched: true,

  // Plugins
  plugins: [RevealNotes],

  // Keyboard
  keyboard: true,

  // Pause / overview
  overview: true,
  touch: true,

  // No PDF separator
  pdfSeparateFragments: false,
});

// Render charts on slide change
Reveal.on('ready', (event) => renderChartsForSlide(event.currentSlide));
Reveal.on('slidechanged', (event) => renderChartsForSlide(event.currentSlide));

function renderChartsForSlide(slide) {
  if (!slide) return;

  // S9: Metrics tree
  if (slide.querySelector('#metrics-tree-container')) {
    if (typeof renderMetricsTree === 'function' && !slide.dataset.treeRendered) {
      renderMetricsTree('#metrics-tree-container');
      slide.dataset.treeRendered = 'true';
    }
  }

  // S10: Funnel
  if (slide.querySelector('#funnel-chart')) {
    if (typeof renderFunnel === 'function' && !slide.dataset.funnelRendered) {
      renderFunnel('#funnel-chart');
      slide.dataset.funnelRendered = 'true';
    }
  }

  // GSAP step flow stagger
  if (slide.querySelector('.steps-flow')) {
    if (typeof animateStepFlow === 'function') {
      animateStepFlow(slide.querySelector('.steps-flow'));
    }
  }
}

// Re-render charts on window resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.querySelectorAll('section[data-tree-rendered]').forEach(s => {
      delete s.dataset.treeRendered;
    });
    document.querySelectorAll('section[data-funnel-rendered]').forEach(s => {
      delete s.dataset.funnelRendered;
    });
    renderChartsForSlide(Reveal.getCurrentSlide());
  }, 200);
});
