import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/*
  Vertical flip between pages, like turning a wall-calendar page, without the calendar look.
  Going forward, the current page lifts at its bottom edge, rotates up around its top edge and fades,
  showing the next page underneath. Going back, the earlier page comes down over the current one.

  Content contract: the panel knows nothing about what a page shows.
  - pages: any array; renderPage(page, i) fills the slot (.flip-slot)
  - getLabel(page, i): what screen readers hear when the page changes
  API: index + onChange (controlled), onFlipComplete(i), and a ref with next(), prev(), goTo(i).
  Cheap on purpose: one small layer, transform + opacity only (Web Animations API), no 3D context,
  no shadows. With reduced motion (or no Web Animations API) the page changes at once.
*/

const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const DURATION = 360;
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const canAnimate = (el) => typeof el?.animate === 'function';

const LIFT = [
  { transform: 'perspective(700px) rotateX(0deg)', opacity: 1 },
  { transform: 'perspective(700px) rotateX(55deg)', opacity: 1, offset: 0.55 },
  { transform: 'perspective(700px) rotateX(90deg)', opacity: 0 },
];

const FlipPanel = ({
  pages, index = 0, onChange, onFlipComplete, renderPage, getLabel, label = 'Pages',
  prevLabel = 'Previous', nextLabel = 'Next', className = '', ref,
}) => {
  const [target, setTarget] = useState(index);
  const [shown, setShown] = useState(index);
  const [flip, setFlip] = useState(null); // { top, under, dir, to }
  const flipRef = useRef(null);
  const anim = useRef(null);
  const n = pages.length;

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
    anim.current = null;
    setShown(to);
    setFlip(null);
    onFlipComplete?.(to);
  }, [onFlipComplete]);

  useEffect(() => {
    if (target === shown && !flip) return;
    if (flip) {
      if (flip.to !== target) anim.current?.finish(); // land it now, then flip again to the new target
      return;
    }
    if (reducedMotion() || !canAnimate(document.body)) { settle(target); return; }
    setFlip(target > shown ? { top: shown, under: target, dir: 1, to: target } : { top: target, under: shown, dir: -1, to: target });
  }, [target, shown, flip, settle]);

  useLayoutEffect(() => {
    const el = flipRef.current;
    if (!flip || !el || !canAnimate(el)) return;
    const a = el.animate(LIFT, { duration: DURATION, easing: EASE, fill: 'both', direction: flip.dir > 0 ? 'normal' : 'reverse' });
    anim.current = a;
    a.onfinish = () => settle(flip.to);
  }, [flip, settle]);

  const base = flip ? flip.under : shown;

  return (
    <div className={`flip-panel ${className}`} role="group" aria-label={label}>
      <div className="flip-stage">
        <div className="flip-page flip-slot" data-page={base} aria-hidden={flip ? 'true' : undefined}>
          {renderPage?.(pages[base], base)}
        </div>
        {flip && (
          <div className="flip-page flip-page--top" ref={flipRef} aria-hidden="true">
            {renderPage?.(pages[flip.top], flip.top)}
          </div>
        )}
      </div>
      <div className="flip-controls">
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

export default FlipPanel;
