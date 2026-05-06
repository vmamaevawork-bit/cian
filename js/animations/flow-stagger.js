/* =============================================================
   Steps-flow stagger animation — CSS-based (rAF-independent)
   Adds .flow-animate class on slide enter; CSS handles the rest
   ============================================================= */

function animateStepFlow(flowEl) {
  if (!flowEl) return;

  // If flow has fragments inside, let Reveal's fragment system handle reveal
  if (flowEl.querySelector('.fragment')) return;

  // Otherwise auto-stagger on slide enter
  flowEl.classList.remove('flow-animate');
  // Force reflow
  void flowEl.offsetWidth;
  flowEl.classList.add('flow-animate');
}
