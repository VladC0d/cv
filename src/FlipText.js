import { memo, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/*
  A short text that flips vertically when it changes: the old text folds out around its
  horizontal axis, the text is swapped while edge-on (invisible), and the new one folds in.
  Forward (index goes up) folds upward, backward folds downward.

  Kept as light as possible: one inline element, transform + opacity on the compositor
  (Web Animations API), no extra layers. Reduced motion or no WAAPI: the text just changes.
*/

const OUT_MS = 110;
const IN_MS = 190;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const pose = (deg, opacity) => ({ transform: `perspective(320px) rotateX(${deg}deg)`, opacity });

const FlipText = ({ text, index = 0, className = '' }) => {
  const [shown, setShown] = useState(text);
  const el = useRef(null);
  const latest = useRef({ text, index });
  const current = useRef({ text, index });
  const busy = useRef(false);

  useEffect(() => {
    latest.current = { text, index };
    const node = el.current;
    if (busy.current || text === current.current.text) return; // a running flip picks up the latest text
    if (typeof node?.animate !== 'function' || reducedMotion()) {
      current.current = { text, index };
      setShown(text);
      return;
    }

    const flip = () => {
      const target = latest.current;
      const sign = target.index >= current.current.index ? 1 : -1;
      busy.current = true;
      const out = node.animate([pose(0, 1), pose(80 * sign, 0)], { duration: OUT_MS, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' });
      out.onfinish = () => {
        // edge-on: swap to the newest text (fast swipes land on the last year, not every one in between)
        const next = latest.current;
        current.current = next;
        flushSync(() => setShown(next.text));
        const into = node.animate([pose(-80 * sign, 0), pose(0, 1)], { duration: IN_MS, easing: EASE_OUT });
        out.cancel();
        into.onfinish = () => {
          busy.current = false;
          if (latest.current.text !== current.current.text) flip();
        };
      };
    };
    flip();
  }, [text, index]);

  return <span ref={el} className={`flip-text ${className}`}>{shown}</span>;
};

export default memo(FlipText);
