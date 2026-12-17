import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, ChevronUp } from 'lucide-react';

/*
  An iPhone-Smart-Stack-like deck of cards.
  Swipe (or drag) up: the front card slides up and tucks under the rest of the deck.
  Swipe down: the card at the back comes back over the top.
  Also: arrow buttons, keyboard arrows, and the mouse wheel on desktop
  (the wheel lets the page scroll again past the first and last card).
*/

const pose = (p, n) => {
  const d = Math.min(p, 2);
  return {
    y: d * 14,
    scale: 1 - d * 0.05,
    opacity: p === 0 ? 1 : p === 1 ? 0.7 : p === 2 ? 0.4 : 0,
    zIndex: n - p,
  };
};

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function SmartStack({ items, label, className = '', onChange, apiRef }) {
  const n = items.length;
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const innerRefs = useRef([]);
  const indexRef = useRef(0);
  const busy = useRef(false);
  const [index, setIndex] = useState(0);
  const [height, setHeight] = useState(0);

  // the deck is as tall as its tallest card
  useLayoutEffect(() => {
    const measure = () => setHeight(Math.max(0, ...innerRefs.current.map((el) => (el ? el.offsetHeight : 0))));
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    innerRefs.current.forEach((el) => el && ro?.observe(el));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [n]);

  // initial placement
  useLayoutEffect(() => {
    cardRefs.current.forEach((c, i) => c && gsap.set(c, pose(i, n)));
  }, [n]);

  const goTo = useCallback((target, dir) => {
    const from = indexRef.current;
    const to = ((target % n) + n) % n;
    if (to === from) return;
    const d = dir ?? (to > from ? 1 : -1);
    const k = reducedMotion() ? 0 : 1;
    const h = deckRef.current?.offsetHeight || 300;
    const cards = cardRefs.current;
    const old = cards[from];
    const neu = cards[to];
    busy.current = true;
    indexRef.current = to;
    setIndex(to);
    onChange?.(to);

    const tl = gsap.timeline({ onComplete: () => { busy.current = false; } });
    cards.forEach((c, i) => {
      if (i === from || i === to) return;
      const { zIndex, ...rest } = pose((i - to + n) % n, n);
      gsap.set(c, { zIndex });
      tl.to(c, { ...rest, duration: 0.45 * k, ease: 'power3.out' }, 0);
    });

    const back = pose((from - to + n) % n, n);
    if (d > 0) {
      // front card slides up and goes underneath the rest
      gsap.set(old, { zIndex: n + 1 });
      gsap.set(neu, { zIndex: n });
      tl.to(old, { y: -h * 0.4, scale: 0.97, opacity: 0, duration: 0.3 * k, ease: 'power2.in' }, 0)
        .set(old, { zIndex: back.zIndex, y: back.y + 10 })
        .to(old, { y: back.y, scale: back.scale, opacity: back.opacity, duration: 0.3 * k, ease: 'power2.out' })
        .to(neu, { y: 0, scale: 1, opacity: 1, duration: 0.45 * k, ease: 'power3.out' }, 0.08 * k);
    } else {
      // previous card comes back over the top
      gsap.set(old, { zIndex: back.zIndex });
      gsap.set(neu, { zIndex: n + 1, y: -h * 0.4, scale: 0.97, opacity: 0 });
      tl.to(old, { y: back.y, scale: back.scale, opacity: back.opacity, duration: 0.45 * k, ease: 'power3.out' }, 0)
        .to(neu, { y: 0, scale: 1, opacity: 1, duration: 0.45 * k, ease: 'power3.out' }, 0)
        .set(neu, { zIndex: n });
    }
  }, [n, onChange]);

  const next = useCallback(() => goTo(indexRef.current + 1, 1), [goTo]);
  const prev = useCallback(() => goTo(indexRef.current - 1, -1), [goTo]);

  useEffect(() => {
    if (apiRef) apiRef.current = { goTo, next, prev };
  }, [apiRef, goTo, next, prev]);

  // drag / swipe
  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (busy.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { y0: e.clientY, x0: e.clientX, dy: 0, active: false, id: e.pointerId };
  };
  const onPointerMove = (e) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const dy = e.clientY - g.y0;
    if (!g.active) {
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(e.clientX - g.x0)) return;
      g.active = true;
      deckRef.current?.setPointerCapture?.(e.pointerId);
    }
    g.dy = dy;
    gsap.set(cardRefs.current[indexRef.current], { y: dy * 0.6 });
  };
  const onPointerUp = () => {
    const g = drag.current;
    drag.current = null;
    if (!g || !g.active) return;
    if (g.dy < -50) next();
    else if (g.dy > 50) prev();
    else gsap.to(cardRefs.current[indexRef.current], { y: 0, duration: 0.35, ease: 'power3.out' });
  };

  // mouse wheel (desktop): one card per gesture; at the ends the page scrolls on
  useEffect(() => {
    const el = deckRef.current;
    if (!el) return undefined;
    let acc = 0;
    let lockUntil = 0;
    const onWheel = (e) => {
      const now = Date.now();
      const i = indexRef.current;
      const canMove = e.deltaY > 0 ? i < n - 1 : i > 0;
      if (now < lockUntil) { e.preventDefault(); return; }
      if (!canMove) { acc = 0; return; }
      e.preventDefault();
      acc += e.deltaY;
      if (Math.abs(acc) > 30) {
        if (acc > 0) next(); else prev();
        acc = 0;
        lockUntil = now + 550;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [n, next, prev]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); next(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  };

  return (
    <div className={`smart-stack ${className}`}>
      <div
        ref={deckRef}
        className="ss-deck"
        style={{ height: height || undefined }}
        tabIndex={0}
        role="region"
        aria-roledescription="stack"
        aria-label={`${label}, card ${index + 1} of ${n}. Swipe up or down, or use the arrow keys.`}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {items.map((item, i) => (
          <article
            key={item.id}
            ref={(el) => { cardRefs.current[i] = el; }}
            className={`ss-card${item.className ? ` ${item.className}` : ''}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <div className="ss-inner" ref={(el) => { innerRefs.current[i] = el; }}>
              {item.content}
            </div>
          </article>
        ))}
      </div>
      <div className="ss-side">
        <button type="button" className="ss-arrow" onClick={prev} aria-label="Previous card"><ChevronUp size={16} /></button>
        <ol className="ss-dots" aria-hidden="true">
          {items.map((it, i) => <li key={it.id} className={i === index ? 'is-on' : ''} />)}
        </ol>
        <button type="button" className="ss-arrow" onClick={next} aria-label="Next card"><ChevronDown size={16} /></button>
      </div>
    </div>
  );
}
