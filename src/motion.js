import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export const printCV = () => window.print();

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(el, true, 'top top');
  else {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
};

const smoothstep = (a, b, x) => {
  const t = gsap.utils.clamp(0, 1, (x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ───────────────────────── 1. Hero ───────────────────────── */
function hero({ parallax }) {
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .fromTo('.hero-object',
      { opacity: 0, scale: 0.86, y: 40, filter: 'blur(12px)' },
      { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 2.2 }, 0)
    .fromTo('.hero-turn', { rotationY: 70 }, { rotationY: 34, duration: 2.6, ease: 'power3.out' }, 0)
    .fromTo('.hero-line', { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.1 }, 0.15)
    .fromTo('.hero-fade', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.45);

  // scroll-out: the sheet turns toward its profile, grows and drops; the text lifts away
  const out = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.fromTo('.hero-out', { rotationY: 0, scale: 1, yPercent: 0 }, { rotationY: -22, scale: 1.12, yPercent: 8, ease: 'none', scrollTrigger: out });
  gsap.fromTo('.hero-copy', { yPercent: 0 }, { yPercent: -30, ease: 'none', scrollTrigger: out });
  gsap.fromTo('.hero-copy', { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { ...out, end: '60% top' } });

  if (parallax) {
    const tilt = document.querySelector('.hero-tilt');
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 1.2, ease: 'power3.out' });
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 1.2, ease: 'power3.out' });
    const onMove = (e) => {
      ry(((e.clientX / window.innerWidth) - 0.5) * 16);
      rx(-((e.clientY / window.innerHeight) - 0.5) * 6);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }
  return undefined;
}

/* ───────────────────────── 2. Story ───────────────────────── */
function story() {
  gsap.fromTo('.story .word', { opacity: 0.12 }, {
    opacity: 1, stagger: 0.08, ease: 'none',
    scrollTrigger: { trigger: '.story-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
  });
  gsap.fromTo('.story-meta li', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out',
    scrollTrigger: { trigger: '.story-meta', start: 'top 85%' },
  });
}

/* ───────────────────────── 3. Anatomy (exploded view) ───────────────────────── */
function anatomy() {
  const stage = document.querySelector('.anatomy-stage');
  const model = document.querySelector('.anatomy-model');
  const phase = document.querySelector('.anatomy-phase');
  const bar = document.querySelector('.anatomy-progress i');
  if (!stage) return undefined;

  gsap.fromTo('.anatomy-intro > *', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.anatomy', start: 'top 70%' },
  });

  const setRY = gsap.quickSetter(model, 'rotationY', 'deg');
  const setRX = gsap.quickSetter(model, 'rotationX', 'deg');
  const state = { p: 0 };
  let last = '';
  const render = () => {
    const { p } = state;
    const e = smoothstep(0.08, 0.36, p) * (1 - smoothstep(0.7, 0.94, p));
    stage.style.setProperty('--e', e.toFixed(4));
    stage.classList.toggle('show-hotspots', e > 0.72);
    setRY(30 - 60 * p);
    setRX(-9 + Math.sin(p * Math.PI) * 3);
    bar.style.transform = `scaleX(${p})`;
    const label = p < 0.08 ? 'Assembled' : p < 0.36 ? 'Exploding' : p < 0.7 ? 'Explore' : p < 0.94 ? 'Reassembling' : 'Assembled';
    if (label !== last) { phase.textContent = label; last = label; }
  };
  render();

  gsap.to(state, {
    p: 1, ease: 'none', onUpdate: render,
    scrollTrigger: {
      trigger: '.anatomy-pin', start: 'top top', end: () => `+=${window.innerHeight * 3.4}`,
      pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
    },
  });

  return () => {
    stage.style.removeProperty('--e');
    stage.classList.remove('show-hotspots');
    phase.textContent = 'Assembled';
    bar.style.transform = '';
  };
}

/* ───────────────────────── 4. Journey (pinned scenes) ───────────────────────── */
const PIN_AT = [0.12, 0.3, 0.48];

function journeyPinned() {
  const root = document.querySelector('.journey');
  const scenes = gsap.utils.toArray('.scene');
  const segs = gsap.utils.toArray('.journey-progress b');
  const N = scenes.length;
  root.classList.add('is-pinned');

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: '.journey-pin', start: 'top top', end: () => `+=${window.innerHeight * 0.9 * N}`,
      pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
    },
  });

  scenes.forEach((scene, i) => {
    const img = scene.querySelector('.scene-img');
    const copy = scene.querySelectorAll('.scene-kind, .scene-title, .scene-org-line, .scene-summary, .tags, .text-link');
    const items = scene.querySelectorAll('.scene-details li');
    const pins = scene.querySelectorAll('.pin');

    if (i === 0) {
      tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1, ease: 'none' }, 0);
    } else {
      const prev = scenes[i - 1];
      tl.fromTo(scene, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35 }, i)
        .fromTo(img, { scale: 1.25 }, { scale: 1, duration: 0.35 }, i)
        .to(prev.querySelector('.scene-img'), { scale: 0.92, duration: 0.35 }, i)
        .to(prev.querySelector('.scene-copy'), { opacity: 0, y: -24, duration: 0.25 }, i)
        .fromTo(copy, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.03, ease: 'power2.out' }, i + 0.12);
    }
    pins.forEach((pin, k) => {
      tl.fromTo(pin, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.08, ease: 'back.out(2)' }, i + PIN_AT[k]);
    });
    items.forEach((li, k) => {
      tl.fromTo(li, { opacity: 0, x: -32 }, { opacity: 1, x: 0, duration: 0.1, ease: 'power2.out' }, i + 0.12 + k * 0.1);
    });
    tl.fromTo(segs[i], { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, i);
  });
  tl.set({}, {}, N); // pad: scene i is fully visible during [i, i + 1)

  return () => root.classList.remove('is-pinned');
}

function journeyStacked() {
  gsap.utils.toArray('.scene').forEach((scene) => {
    const st = { trigger: scene, start: 'top 75%' };
    gsap.fromTo(scene.querySelector('.scene-img'), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: st });
    gsap.fromTo(scene.querySelectorAll('.scene-copy > *:not(.scene-details)'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: 'expo.out', scrollTrigger: st });
    gsap.fromTo(scene.querySelectorAll('.scene-details li'), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: st });
    gsap.fromTo(scene.querySelectorAll('.pin'), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.6, stagger: 0.18, ease: 'back.out(2)', scrollTrigger: st });
  });
}

/* ───────────────────────── 5. Numbers ───────────────────────── */
function numbers() {
  gsap.fromTo('.numbers-head > *', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.numbers', start: 'top 80%' },
  });
  gsap.fromTo('.draw-line', { scaleX: 0 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: '.draw-line', start: 'top 92%', end: 'top 45%', scrub: true },
  });
  gsap.fromTo('.stat, .skill-card', { opacity: 0, y: 40 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.06, ease: 'expo.out',
    scrollTrigger: { trigger: '.stats', start: 'top 85%' },
  });
  gsap.utils.toArray('.stat-num').forEach((el) => {
    const value = Number(el.dataset.value);
    const count = gsap.fromTo(el, { innerText: 0 }, {
      innerText: value, duration: 1.6, ease: 'power3.out', snap: { innerText: 1 }, paused: true,
    });
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => count.play() });
  });
}

/* ───────────────────────── 6. Strengths (pinned schematic) ───────────────────────── */
function strengths({ pin }) {
  const cards = gsap.utils.toArray('.strength');
  const root = document.querySelector('.strengths');
  root.classList.add('is-sequenced');
  let current = -1;
  const activate = (i) => {
    if (i === current) return;
    current = i;
    cards.forEach((c, k) => c.classList.toggle('is-active', k === i));
  };
  activate(0);

  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: pin
      ? { trigger: '.strengths-pin', start: 'top top', end: () => `+=${window.innerHeight * 2.6}`, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => activate(Math.min(cards.length - 1, Math.floor(self.progress * cards.length))) }
      : { trigger: '.schematic', start: 'top 80%', end: 'bottom 40%', scrub: 0.7,
        onUpdate: (self) => activate(Math.min(cards.length - 1, Math.floor(self.progress * cards.length))) },
  });

  gsap.set(['.sc-fill', '.sc-extend'], { transformOrigin: '100% 50%' });
  tl.fromTo('.sc-outline', { strokeDashoffset: 4000 }, { strokeDashoffset: 0, duration: 1.2, ease: 'none' }, 0)
    .fromTo('.sc-dot', { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.08 }, 0.6)
    .fromTo('.sc-side', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.7)
    .fromTo('.sc-fill', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 0.8)
    .fromTo('.sc-block', { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.25, ease: 'back.out(1.4)' }, 1.6)
    .fromTo('.sc-user', { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.15 }, 2.4)
    .to('.sc-side', { rotation: -78, svgOrigin: '42 318', opacity: 0, duration: 0.6, ease: 'power2.inOut' }, 3)
    .fromTo('.sc-extend', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 3.1)
    .to('.sc-user--leave', { opacity: 0, duration: 0.3 }, 3.3)
    .fromTo('.sc-long', { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 }, 3.8)
    .fromTo('.sc-dim', { strokeDashoffset: 520 }, { strokeDashoffset: 0, duration: 0.5, ease: 'none' }, 4.3)
    .fromTo('.sc-dim-label', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 4.6)
    .set({}, {}, 5);

  return () => {
    root.classList.remove('is-sequenced');
    cards.forEach((c) => c.classList.remove('is-active'));
  };
}

/* ───────────────────────── 7. Highlights ───────────────────────── */
function highlights() {
  gsap.fromTo('.hl-head > *', { opacity: 0, y: 50 }, {
    opacity: 1, y: 0, duration: 1.3, stagger: 0.12, ease: 'expo.out',
    scrollTrigger: { trigger: '.highlights', start: 'top 80%' },
  });
  gsap.fromTo('.hl-stage', { clipPath: 'inset(12% 8% round 24px)' }, {
    clipPath: 'inset(0% 0% round 24px)', ease: 'none',
    scrollTrigger: { trigger: '.hl-stage', start: 'top 95%', end: 'top 35%', scrub: true },
  });
}

/* ───────────────────────── 8. Contact ───────────────────────── */
function contact() {
  const st = { trigger: '.contact', start: 'top 70%' };
  gsap.fromTo('.contact-line', { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.1, ease: 'expo.out', scrollTrigger: st });
  gsap.fromTo('.contact-fade', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: st });
  gsap.fromTo('.contact-glow', { yPercent: -15 }, {
    yPercent: 15, ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true },
  });
}

/* ───────────────────────── Setup ───────────────────────── */
export function setupMotion(scope) {
  const mm = gsap.matchMedia(scope);
  ScrollTrigger.config({ ignoreMobileResize: true });

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      fine: '(pointer: fine)',
      desktop: '(min-width: 900px)',
      tall: '(min-height: 760px)',
    },
    (ctx) => {
      const { motion, fine, desktop, tall } = ctx.conditions;
      document.documentElement.classList.toggle('is-static', !motion);
      if (!motion) return undefined; // static fallback: final states, no pinning

      // Smooth scroll first, before any section's ScrollTriggers.
      const smoother = fine
        ? ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, effects: false })
        : null;

      const cleanups = [
        hero({ parallax: fine && desktop }),
        story(),
        anatomy(),
        desktop && tall ? journeyPinned() : journeyStacked(),
        numbers(),
        strengths({ pin: desktop && tall }),
        highlights(),
        contact(),
      ];

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh);

      return () => {
        window.removeEventListener('load', refresh);
        cleanups.forEach((fn) => fn && fn());
        smoother?.kill();
      };
    },
  );

  return () => {
    mm.revert();
    document.documentElement.classList.remove('is-static');
  };
}
