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

/* ───────────────────────── 3. Journey (pinned scenes) ───────────────────────── */
function journeyPinned() {
  const root = document.querySelector('.journey');
  const scenes = gsap.utils.toArray('.scene');
  const segs = gsap.utils.toArray('.journey-progress b');
  // one scroll unit per entry; a year with two entries stays on screen for two units
  const counts = scenes.map((s) => s.querySelectorAll('.entry').length);
  const N = counts.reduce((a, b) => a + b, 0);
  root.classList.add('is-pinned');

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: '.journey-pin', start: 'top top', end: () => `+=${window.innerHeight * 0.9 * N}`,
      pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
    },
  });

  const parts = (entry) => entry.querySelectorAll('.scene-kind, .scene-title, .scene-org-line, .scene-summary, .tags, .text-link');
  const revealItems = (entry, t) => entry.querySelectorAll('.scene-details li').forEach((li, k) => {
    tl.fromTo(li, { opacity: 0, x: -32 }, { opacity: 1, x: 0, duration: 0.1, ease: 'power2.out' }, t + 0.12 + k * 0.1);
  });

  let t = 0;
  scenes.forEach((scene, i) => {
    const line = scene.querySelector('.scene-line');
    const year = scene.querySelector('.scene-year');
    const entries = scene.querySelectorAll('.entry');

    if (i === 0) {
      tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, 0);
    } else {
      const prev = scenes[i - 1];
      tl.fromTo(scene, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35 }, t)
        .to(prev, { opacity: 0, y: -24, duration: 0.25 }, t)
        .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, t + 0.1)
        .fromTo(year, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.25, ease: 'power2.out' }, t + 0.15)
        .fromTo(parts(entries[0]), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.03, ease: 'power2.out' }, t + 0.12);
    }
    revealItems(entries[0], t);

    // further entries of the same year swap in while the year card stays
    for (let j = 1; j < entries.length; j += 1) {
      const at = t + j;
      tl.to(entries[j - 1], { opacity: 0, y: -24, duration: 0.25 }, at)
        .fromTo(entries[j], { opacity: 0 }, { opacity: 1, duration: 0.01 }, at)
        .fromTo(parts(entries[j]), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.03, ease: 'power2.out' }, at + 0.12);
      revealItems(entries[j], at);
    }

    tl.fromTo(segs[i], { scaleX: 0 }, { scaleX: 1, duration: counts[i], ease: 'none' }, t);
    t += counts[i];
  });
  tl.set({}, {}, N); // pad so the timeline is exactly N units long

  return () => root.classList.remove('is-pinned');
}

function journeyStacked() {
  gsap.utils.toArray('.scene').forEach((scene) => {
    const st = { trigger: scene, start: 'top 80%' };
    gsap.fromTo(scene.querySelector('.scene-line'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'expo.out', scrollTrigger: st });
    gsap.fromTo(scene.querySelector('.scene-year'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 1, ease: 'expo.out', scrollTrigger: st });
  });
  gsap.utils.toArray('.entry').forEach((entry) => {
    const st = { trigger: entry, start: 'top 80%' };
    gsap.fromTo(entry.querySelectorAll(':scope > *:not(.scene-details)'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: 'expo.out', scrollTrigger: st });
    gsap.fromTo(entry.querySelectorAll('.scene-details li'), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: st });
  });
}

/* ───────────────────────── 4. Numbers ───────────────────────── */
function numbers() {
  gsap.fromTo('.numbers-head > *', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.numbers', start: 'top 80%' },
  });
  gsap.fromTo('.draw-line', { scaleX: 0 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: '.draw-line', start: 'top 92%', end: 'top 45%', scrub: true },
  });
  gsap.fromTo('.stat', { opacity: 0, y: 40 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.06, ease: 'expo.out',
    scrollTrigger: { trigger: '.stats', start: 'top 85%' },
  });
  gsap.utils.toArray('.row').forEach((row) => {
    gsap.fromTo(row, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: row, start: 'top 92%' },
    });
  });
  gsap.utils.toArray('.stat-num').forEach((el) => {
    const value = Number(el.dataset.value);
    const count = gsap.fromTo(el, { innerText: 0 }, {
      innerText: value, duration: 1.6, ease: 'power3.out', snap: { innerText: 1 }, paused: true,
    });
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => count.play() });
  });
}

/* ───────────────────────── 5. Strengths (pinned schematic) ───────────────────────── */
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

/* ───────────────────────── 6. Highlights ───────────────────────── */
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

/* ───────────────────────── 7. Contact ───────────────────────── */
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
