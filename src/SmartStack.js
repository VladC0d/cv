import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/*
  An iPhone-Smart-Stack-like deck of cards that moves from right to left.
  Swipe (or drag) left: the front card slides out to the left and tucks under the rest.
  Swipe right: the card at the back comes back over the top.
  Also: arrow buttons, keyboard arrows and horizontal trackpad scrolling.
  Vertical swipes and the normal mouse wheel still scroll the page.
*/

const pose = (p, n) => {
  const d = Math.min(p, 2);
  return {
    x: d * 14,
    y: 0,
    scale: 1 - d * 0.05,
    opacity: p === 0 ? 1 : p === 1 ? 0.7 : p === 2 ? 0.4 : 0,
    zIndex: n - p,
  };
};

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function SmartStack({ items, label, className = '', onChange, apiRef, loop = true, tabs = false }) {
  const n = items.length;
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const innerRefs = useRef([]);
  const contentRefs = useRef([]);
  const tabRefs = useRef([]);
  const indexRef = useRef(0);
  const tlRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [heights, setHeights] = useState([]);

  // The deck takes the height of the card in front (animated in CSS), so short cards are not half empty.
  // Cards behind the front one hide their content with hidden="until-found" (see below); a hidden card
  // measures smaller, so it keeps the last height it had while visible.
  useLayoutEffect(() => {
    const measure = () => setHeights((prev) => innerRefs.current.map((el, i) => {
      const h = el ? el.offsetHeight : 0;
      return contentRefs.current[i]?.hasAttribute('hidden') ? (prev[i] || h) : h;
    }));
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

  // Back cards: content hidden but still found by the browser's find-in-page (Ctrl+F).
  // A match fires "beforematch", which brings that card to the front.
  const hideContent = (i) => contentRefs.current[i]?.setAttribute('hidden', 'until-found');
  const showContent = (i) => contentRefs.current[i]?.removeAttribute('hidden');
  useLayoutEffect(() => {
    contentRefs.current.forEach((el, i) => { if (i !== indexRef.current) hideContent(i); });
  }, [n]);

  const goTo = useCallback((target, dir) => {
    const from = indexRef.current;
    if (!loop && (target < 0 || target >= n)) return;
    const to = ((target % n) + n) % n;
    if (to === from) return;
    const d = dir ?? (to > from ? 1 : -1);
    const k = reducedMotion() ? 0 : 1;
    const w = deckRef.current?.offsetWidth || 320;
    const cards = cardRefs.current;
    const old = cards[from];
    const neu = cards[to];
    indexRef.current = to;
    setIndex(to);
    onChange?.(to);

    tlRef.current?.progress(1); // finish any change still running, then start the new one
    showContent(to);
    const tl = gsap.timeline({ onComplete: () => { if (indexRef.current !== from) hideContent(from); } });
    tlRef.current = tl;
    cards.forEach((c, i) => {
      if (i === from || i === to) return;
      const { zIndex, ...rest } = pose((i - to + n) % n, n);
      gsap.set(c, { zIndex });
      tl.to(c, { ...rest, duration: 0.26 * k, ease: 'power3.out' }, 0);
    });

    const back = pose((from - to + n) % n, n);
    if (d > 0) {
      // front card slides out to the left and goes underneath the rest
      gsap.set(old, { zIndex: n + 1 });
      gsap.set(neu, { zIndex: n });
      tl.to(old, { x: -w * 0.45, scale: 0.97, opacity: 0, duration: 0.18 * k, ease: 'power2.out' }, 0)
        .set(old, { zIndex: back.zIndex, x: back.x + 10 })
        .to(old, { x: back.x, scale: back.scale, opacity: back.opacity, duration: 0.18 * k, ease: 'power2.out' })
        .to(neu, { x: 0, scale: 1, opacity: 1, duration: 0.26 * k, ease: 'power3.out' }, 0.05 * k);
    } else {
      // previous card comes back from the left, over the top
      gsap.set(old, { zIndex: back.zIndex });
      gsap.set(neu, { zIndex: n + 1, x: -w * 0.45, scale: 0.97, opacity: 0 });
      tl.to(old, { x: back.x, scale: back.scale, opacity: back.opacity, duration: 0.26 * k, ease: 'power3.out' }, 0)
        .to(neu, { x: 0, scale: 1, opacity: 1, duration: 0.26 * k, ease: 'power3.out' }, 0)
        .set(neu, { zIndex: n });
    }
  }, [n, onChange, loop]);

  const next = useCallback(() => goTo(indexRef.current + 1, 1), [goTo]);
  const prev = useCallback(() => goTo(indexRef.current - 1, -1), [goTo]);

  useEffect(() => {
    const els = contentRefs.current;
    const handlers = els.map((el, i) => {
      const h = () => goTo(i);
      el?.addEventListener('beforematch', h);
      return h;
    });
    return () => els.forEach((el, i) => el?.removeEventListener('beforematch', handlers[i]));
  }, [goTo, n]);

  useEffect(() => {
    if (apiRef) apiRef.current = { goTo, next, prev };
  }, [apiRef, goTo, next, prev]);

  // drag / swipe
  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (drag.current) return; // a second finger mid-drag must not make the card jump
    drag.current = { y0: e.clientY, x0: e.clientX, dx: 0, active: false, id: e.pointerId, t0: 0 };
  };
  const onPointerMove = (e) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x0;
    if (!g.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - g.y0)) return;
      g.active = true;
      g.t0 = performance.now();
      deckRef.current?.setPointerCapture?.(e.pointerId);
    }
    g.dx = dx;
    // at the first or last card (no loop) the card resists more the further it is pulled
    const i = indexRef.current;
    const edge = !loop && ((dx > 0 && i === 0) || (dx < 0 && i === n - 1));
    const x = edge ? Math.sign(dx) * 40 * (1 - Math.exp(-Math.abs(dx) / 120)) : dx * 0.6;
    gsap.set(cardRefs.current[i], { x });
  };
  const onPointerUp = (e) => {
    const g = drag.current;
    if (g && e && g.id !== e.pointerId) return;
    drag.current = null;
    if (!g || !g.active) return;
    const i = indexRef.current;
    // a quick flick is enough: distance OR speed (px per ms)
    const speed = Math.abs(g.dx) / Math.max(1, performance.now() - g.t0);
    const swiped = Math.abs(g.dx) > 50 || (speed > 0.11 && Math.abs(g.dx) > 12);
    if (swiped && g.dx < 0 && (loop || i < n - 1)) next();
    else if (swiped && g.dx > 0 && (loop || i > 0)) prev();
    else gsap.to(cardRefs.current[indexRef.current], { x: 0, duration: 0.25, ease: 'power3.out' });
  };

  // horizontal trackpad swipes (deltaX); the vertical wheel keeps scrolling the page
  useEffect(() => {
    const el = deckRef.current;
    if (!el) return undefined;
    let acc = 0;
    let lockUntil = 0;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = Date.now();
      if (now < lockUntil) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 30) {
        if (acc > 0) next(); else prev();
        acc = 0;
        lockUntil = now + 350;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [next, prev]);

  // keyboard focus on a control near the bottom edge: bring it into view (ScrollSmoother does not)
  const onFocusCapture = (e) => {
    const el = e.target;
    if (!el.matches?.(':focus-visible')) return;
    const r = el.getBoundingClientRect();
    if (r.top >= 80 && r.bottom <= window.innerHeight - 16) return;
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(el, true, 'center center');
    else el.scrollIntoView?.({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  const current = items[index];

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  };

  // labelled tabs (one tab stop; arrow keys move between them)
  const onTabKey = (e, i) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const j = (i + step + n) % n;
    goTo(j);
    tabRefs.current[j]?.focus();
  };

  // keep the active tab visible inside the scrolling tab row
  useEffect(() => {
    if (!tabs) return;
    const t = tabRefs.current[index];
    const row = t?.closest('.ss-tabs-wrap');
    if (!t || !row?.scrollTo) return;
    const tr = t.getBoundingClientRect();
    const rr = row.getBoundingClientRect();
    row.scrollTo({ left: row.scrollLeft + (tr.left - rr.left) - (rr.width - tr.width) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [index, tabs]);

  const atStart = !loop && index === 0;
  const atEnd = !loop && index === n - 1;

  return (
    <div className={`smart-stack ${className}`} onFocusCapture={onFocusCapture}>
      <div className="ss-side">
        <button type="button" className="ss-arrow" onClick={prev} disabled={atStart} aria-label="Previous card"><ChevronLeft size={16} /></button>
        <span className="ss-pos" aria-hidden="true">{index + 1} / {n}</span>
        <button type="button" className="ss-arrow" onClick={next} disabled={atEnd} aria-label="Next card"><ChevronRight size={16} /></button>
      </div>
      {tabs && (
        <div className="ss-tabs-wrap">
          <ol className="ss-tabs" aria-label={`${label} cards`}>
            {items.map((it, i) => (
              <li key={it.id}>
                <button
                  ref={(el) => { tabRefs.current[i] = el; }}
                  type="button"
                  className={`ss-tab${i === index ? ' is-on' : ''}`}
                  aria-current={i === index ? 'true' : undefined}
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => goTo(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {it.label ?? `Card ${i + 1}`}
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
      {/* reserves the tallest card's height so the page below (and the scroll position) never jumps */}
      <div className="ss-slot" style={{ minHeight: heights.length ? Math.max(...heights) : undefined }}>
      <div
        ref={deckRef}
        className="ss-deck"
        style={{ height: heights[index] || undefined }}
        tabIndex={0}
        role="region"
        aria-roledescription="stack"
        aria-label={`${label}. Swipe left or right, or use the arrow keys.`}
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
            className={`ss-card${i === index ? ' is-front' : ''}${item.className ? ` ${item.className}` : ''}`}
          >
            <div className="ss-inner" ref={(el) => { innerRefs.current[i] = el; }}>
              <div className="ss-content" ref={(el) => { contentRefs.current[i] = el; }}>
                {item.content}
              </div>
            </div>
          </article>
        ))}
      </div>
      </div>
      <p className="sr-only" aria-live="polite">{`${label}: card ${index + 1} of ${n}${current?.label ? `, ${current.label}` : ''}`}</p>
    </div>
  );
}

// memo: a card change also updates the parent (the year above the journey stack); without it every card re-renders
export default memo(SmartStack);
