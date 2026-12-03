/* Interface Lab details, integrated with the real portfolio's lifecycle. */
let disposeFusion = null;

export function initFusion(language = 'zh') {
  if (typeof window === 'undefined' || !document.createElement) return;
  disposeFusion?.();
  const bi = (zh, en) => language === 'en' ? en : zh;
  const events = new AbortController();
  const on = (node, type, callback, options = {}) => node?.addEventListener(type, callback, { ...options, signal: events.signal });
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const enabled = () => !reduced.matches && !document.body.classList.contains('motion-paused') && !document.hidden;
  const toolbar = null;
  document.body.classList.remove('fusion-midnight');
  document.documentElement.classList.remove('fusion-midnight');
  const magnets = [...document.querySelectorAll('.atelier-actions .button.primary,.atelier-case-footer .button.primary,[data-contact-copy]')];
  function resetMagnet(button) {
    button.style.removeProperty('--magnet-x');
    button.style.removeProperty('--magnet-y');
  }
  magnets.forEach(button => {
    button.classList.add('fusion-magnetic');
    on(button, 'pointermove', event => {
      if (!enabled() || !pointer.matches) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--magnet-x', `${Math.max(-7, Math.min(7, (event.clientX - rect.left - rect.width / 2) * .1))}px`);
      button.style.setProperty('--magnet-y', `${Math.max(-4, Math.min(4, (event.clientY - rect.top - rect.height / 2) * .1))}px`);
    });
    on(button, 'pointerleave', () => resetMagnet(button));
    on(button, 'blur', () => resetMagnet(button));
  });

  let panelAnimation = null;
  const reading = document.querySelector('[data-cinematic-reading]');
  const prevReading = document.querySelector('[data-reading-prev]');
  const nextReading = document.querySelector('[data-reading-next]');
  let readingObserver = null;
  if (reading) {
    function readingState() {
      const max = Math.max(0, reading.scrollWidth - reading.clientWidth);
      if (prevReading) prevReading.disabled = reading.scrollLeft <= 2;
      if (nextReading) nextReading.disabled = reading.scrollLeft >= max - 2;
    }
    function moveReading(direction) {
      const left = direction * Math.max(220, reading.clientWidth * .82);
      if (reading.scrollBy) reading.scrollBy({ left, behavior: enabled() ? 'smooth' : 'auto' });
      else reading.scrollLeft += left;
      readingState();
    }
    on(prevReading, 'click', () => moveReading(-1));
    on(nextReading, 'click', () => moveReading(1));
    on(reading, 'scroll', readingState, { passive: true });
    on(window, 'resize', readingState, { passive: true });
    if ('ResizeObserver' in window) { readingObserver = new ResizeObserver(readingState); readingObserver.observe(reading); }
    readingState();
  }

  const replay = toolbar?.querySelector('[data-tool=replay]');
  function syncMotion() {
    if (!enabled()) { magnets.forEach(resetMagnet); panelAnimation?.cancel(); }
    if (replay) replay.disabled = reduced.matches || document.body.classList.contains('motion-paused');
  }
  function visibility() {
    document.body.classList.toggle('fusion-tab-inactive', document.hidden);
    syncMotion();
  }
  on(window, 'portfolio:motion', syncMotion);
  on(reduced, 'change', syncMotion);
  on(document, 'visibilitychange', visibility);
  visibility();
  disposeFusion = () => {
    events.abort(); panelAnimation?.cancel(); readingObserver?.disconnect();
    magnets.forEach(button => { resetMagnet(button); button.classList.remove('fusion-magnetic'); });

  };
  return disposeFusion;
}
