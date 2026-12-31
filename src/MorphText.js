import { memo, useLayoutEffect, useRef, useState } from 'react';

/*
  Text that melts into the next text. The old and new characters lie on top of each other and are
  blurred in opposite directions; a high contrast on their (black) box turns the two blurs into one
  solid shape, so one character flows into the other. Characters that stay the same do not move.

  Runs on filter + opacity only (Web Animations API), so there is no layout or drawing work in JS.
  It needs light text on a black background. Reduced motion or no WAAPI: the text just changes.
*/

const MS = 420;
const BLUR = 'blur(0.16em)';
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const OUT = [
  { filter: 'blur(0)', opacity: 1 },
  { filter: BLUR, opacity: 0.75, offset: 0.5 },
  { filter: BLUR, opacity: 0 },
];
const IN = [
  { filter: BLUR, opacity: 0 },
  { filter: BLUR, opacity: 0.75, offset: 0.5 },
  { filter: 'blur(0)', opacity: 1 },
];

// Shared start and end stay put, as long as only digits differ (they are equally wide).
// When the length changes the whole text melts, so it also works for centred text.
const split = (from, to) => {
  if (from.length !== to.length) return { start: '', before: from, after: to, end: '' };
  let a = 0;
  while (a < Math.min(from.length, to.length) && from[a] === to[a]) a += 1;
  let z = 0;
  while (z < to.length - a && from[from.length - 1 - z] === to[to.length - 1 - z]) z += 1;
  if (!/^\d*$/.test(from.slice(a, from.length - z) + to.slice(a, to.length - z))) return { start: '', before: from, after: to, end: '' };
  return { start: to.slice(0, a), before: from.slice(a, from.length - z), after: to.slice(a, to.length - z), end: to.slice(to.length - z) };
};

const MorphText = ({ text }) => {
  const [state, setState] = useState({ from: null, to: text });
  const before = useRef(null);
  const after = useRef(null);
  if (text !== state.to) setState({ from: state.to, to: text });

  useLayoutEffect(() => {
    if (state.from === null) return undefined;
    const done = () => setState((s) => (s === state ? { from: null, to: s.to } : s));
    if (typeof after.current?.animate !== 'function' || reducedMotion()) { done(); return undefined; }
    const options = { duration: MS, easing: 'linear', fill: 'both' };
    const anims = [before.current.animate(OUT, options), after.current.animate(IN, options)];
    anims[1].onfinish = done;
    return () => anims.forEach((a) => { a.onfinish = null; a.cancel(); });
  }, [state]);

  if (state.from === null) return <span className="morph-text">{state.to}</span>;
  const s = split(state.from, state.to);
  return (
    <span className="morph-text">
      <span className="morph-still">{s.start}</span>
      <span className="morph-box">
        <span ref={before} aria-hidden="true">{s.before}</span>
        <span ref={after}>{s.after}</span>
      </span>
      <span className="morph-still">{s.end}</span>
    </span>
  );
};

export default memo(MorphText);
