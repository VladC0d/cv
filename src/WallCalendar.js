import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/*
  Spiral-bound wall calendar. Going forward, the front page lifts at its bottom edge,
  flips up over the spiral and shows the next page underneath. Going back reverses it.

  Content contract: the calendar knows nothing about what a page shows.
  - pages: any array (years, months, CMS items…)
  - renderFront(page, i): fills the front face slot (.cal-face--front)
  - renderBack(page, i): fills the back face slot (.cal-face--back); blank paper by default
  - getLabel(page, i): what screen readers hear when the page changes
  - size: CSS variables --cal-w and --cal-ratio on .wall-cal

  API: index + onChange (controlled), onFlipComplete(i), and a ref with next(), prev(), goTo(i).
  Motion: transform and opacity only (Web Animations API), no libraries.
  With reduced motion (or no Web Animations API) the page changes at once.
*/

const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)'; // paper: quick lift, soft landing
const DURATION = 620;
const RINGS = 7;
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const canAnimate = (el) => typeof el?.animate === 'function';

// Forward flip: bottom edge comes towards the viewer (lift + slight scale at mid-flip), goes over the top.
// Transform only on the page: opacity on a preserve-3d element would flatten it and break backface hiding.
const FLIP_UP = [
  { transform: 'translateZ(0) rotateX(0deg) scale(1)' },
  { transform: 'translateZ(36px) rotateX(90deg) scale(1.03)', offset: 0.5 },
  { transform: 'translateZ(8px) rotateX(160deg) scale(1.01)', offset: 0.85 },
  { transform: 'translateZ(0) rotateX(180deg) scale(1)' },
];
// once over the spiral, the back of the page fades away (it would hang above the calendar)
const BACK_FADE = [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0, offset: 0.95 }, { opacity: 0 }];
const SHADOW = [{ opacity: 0 }, { opacity: 0.55, offset: 0.45 }, { opacity: 0 }];

const WallCalendar = ({
  pages, index = 0, onChange, onFlipComplete, renderFront, renderBack, getLabel, label = 'Calendar',
  prevLabel = 'Previous page', nextLabel = 'Next page', className = '', ref,
}) => {
  const [target, setTarget] = useState(index);
  const [shown, setShown] = useState(index);
  const [flip, setFlip] = useState(null); // { top, under, dir, to }
  const flipRef = useRef(null);
  const shadowRef = useRef(null);
  const running = useRef([]);
  const timer = useRef(0);
  const n = pages.length;

  // controlled: follow the index prop
  useEffect(() => { setTarget(index); }, [index]);

  const goTo = useCallback((i) => {
    const to = Math.max(0, Math.min(n - 1, i));
    setTarget(to);
    onChange?.(to);
  }, [n, onChange]);
  const next = useCallback(() => goTo(target + 1), [goTo, target]);
  const prev = useCallback(() => goTo(target - 1), [goTo, target]);
  useImperativeHandle(ref, () => ({ next, prev, goTo, get index() { return target; } }), [next, prev, goTo, target]);

  const settle = useCallback((to) => {
    clearTimeout(timer.current);
    running.current = [];
    setShown(to);
    setFlip(null);
    onFlipComplete?.(to);
  }, [onFlipComplete]);

  // a new target: finish any flip in progress, then flip once straight to the target
  useEffect(() => {
    if (target === shown && !flip) return;
    if (flip) {
      // target changed mid-flip: land this flip now (onfinish settles), then flip again to the new target
      if (flip.to !== target) running.current.forEach((a) => a.finish());
      return;
    }
    if (reducedMotion() || typeof Element === 'undefined' || !canAnimate(document.body)) { settle(target); return; }
    setFlip(target > shown ? { top: shown, under: target, dir: 1, to: target } : { top: target, under: shown, dir: -1, to: target });
  }, [target, shown, flip, settle]);

  // run the flip once the two pages are in the DOM
  useLayoutEffect(() => {
    const el = flipRef.current;
    if (!flip || !el || !canAnimate(el)) return undefined;
    const forward = flip.dir > 0;
    const { to } = flip;
    const opts = { duration: DURATION, easing: EASE, fill: 'both', direction: forward ? 'normal' : 'reverse' };
    // halfway: the page has passed over the spiral, so it now stacks behind the page below
    el.style.zIndex = forward ? '3' : '1';
    timer.current = setTimeout(() => { el.style.zIndex = forward ? '1' : '3'; }, DURATION / 2);
    const page = el.animate(FLIP_UP, opts);
    const back = el.querySelector('.cal-face--back')?.animate(BACK_FADE, opts);
    const shadow = shadowRef.current?.animate(SHADOW, { duration: DURATION, easing: EASE, fill: 'both' });
    running.current = [page, back, shadow].filter(Boolean);
    page.onfinish = () => settle(to);
    return () => clearTimeout(timer.current);
  }, [flip, settle]);

  const base = flip ? flip.under : shown;
  const face = (i, side) => (side === 'back' ? renderBack?.(pages[i], i) : renderFront?.(pages[i], i));

  return (
    <div className={`wall-cal ${className}`} role="group" aria-label={label}>
      <div className="cal-body">
        <div className="cal-binding" aria-hidden="true">
          {Array.from({ length: RINGS }, (_, i) => <i key={i} className="cal-ring" />)}
        </div>
        <div className="cal-stage">
          <div className="cal-page calendar-slot" data-page={base} aria-hidden={flip ? 'true' : undefined}>
            <div className="cal-face cal-face--front">{face(base, 'front')}</div>
            <div className="cal-shadow" ref={shadowRef} aria-hidden="true" />
          </div>
          {flip && (
            <div className="cal-page cal-page--flip" ref={flipRef} aria-hidden="true">
              <div className="cal-face cal-face--front">{face(flip.top, 'front')}</div>
              <div className="cal-face cal-face--back">{face(flip.top, 'back')}</div>
            </div>
          )}
        </div>
      </div>
      <div className="cal-controls">
        <button type="button" className="ss-arrow" onClick={prev} disabled={target === 0} aria-label={prevLabel}>
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <button type="button" className="ss-arrow" onClick={next} disabled={target === n - 1} aria-label={nextLabel}>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{`${label}: ${getLabel ? getLabel(pages[target], target) : `${target + 1} of ${n}`}`}</p>
    </div>
  );
};

export default WallCalendar;
