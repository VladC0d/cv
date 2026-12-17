import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export const printCV = () => window.print();

// The Europass CV, served from public/ and downloaded instead of printed.
export const CV_PDF = { href: `${process.env.PUBLIC_URL}/Vlad-Codreanu-CV.pdf`, download: 'Vlad-Codreanu-CV.pdf' };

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
function hero({ scrollOut }) {
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .fromTo('.hero-line', { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.1 }, 0.1)
    .fromTo('.hero-fade', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.4);

  // scroll-out (mouse/trackpad only): the text lifts away and fades by 60% of the hero.
  // On touch screens it would leave an empty black screen after the hero.
  if (!scrollOut) return;
  const out = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.fromTo('.hero-copy', { yPercent: 0 }, { yPercent: -30, ease: 'none', scrollTrigger: out });
  gsap.fromTo('.hero-copy', { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { ...out, end: '60% top' } });
  gsap.fromTo('.scroll-cue', { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { ...out, end: '25% top' } });
}

/* ───────────────────────── 2. Story ───────────────────────── */
function story() {
  // reading effect: words start readable (0.55 ≈ 5:1 contrast) and finish by mid-screen
  gsap.fromTo('.story .word', { opacity: 0.55 }, {
    opacity: 1, stagger: 0.08, ease: 'none',
    scrollTrigger: { trigger: '.story-text', start: 'top 85%', end: 'top 35%', scrub: true },
  });
  gsap.fromTo('.story-photo', { clipPath: 'inset(12% 10% round 20px)', scale: 1.06 }, {
    clipPath: 'inset(0% 0% round 20px)', scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.story-photo', start: 'top 95%', end: 'top 45%', scrub: true },
  });
  gsap.fromTo('.story-meta li', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out',
    scrollTrigger: { trigger: '.story-meta', start: 'top 85%' },
  });
}

/* ───────────────────────── 3. Journey ───────────────────────── */
function journey() {
  const st = { trigger: '.journey', start: 'top 75%' };
  gsap.fromTo('.journey-head > *', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: st });
  gsap.fromTo('.year-rail li', { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', scrollTrigger: st });
  gsap.fromTo('.ss--journey', { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.ss--journey', start: 'top 85%' } });
}

/* ───────────────────────── Projects ───────────────────────── */
function projects() {
  gsap.fromTo('.projects .eyebrow, .projects .h2', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.projects', start: 'top 75%' },
  });
  gsap.utils.toArray('.project').forEach((row) => {
    gsap.fromTo(row, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: row, start: 'top 90%' },
    });
  });
}

/* ───────────────────────── 4. Numbers ───────────────────────── */
function numbers() {
  gsap.fromTo('.numbers-head > *', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.numbers', start: 'top 80%' },
  });
  gsap.fromTo('.ss--skills', { opacity: 0, y: 40, scale: 0.96 }, {
    opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: '.ss--skills', start: 'top 85%' },
  });
  gsap.utils.toArray('.stat-num').forEach((el) => {
    const value = Number(el.dataset.value);
    const count = gsap.fromTo(el, { innerText: 0 }, {
      innerText: value, duration: 1.6, ease: 'power3.out', snap: { innerText: 1 }, paused: true,
    });
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => count.play() });
  });
}

/* ───────────────────────── Setup ───────────────────────── */
export function setupMotion(scope) {
  const mm = gsap.matchMedia(scope);
  ScrollTrigger.config({ ignoreMobileResize: true });

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      reduce: '(prefers-reduced-motion: reduce)', // makes the callback run (and set is-static) on touch + reduced motion too
      fine: '(pointer: fine)',
    },
    (ctx) => {
      const { motion, fine } = ctx.conditions;
      document.documentElement.classList.toggle('is-static', !motion);
      if (!motion) return undefined; // static fallback: final states, no pinning

      // Smooth scroll first, before any section's ScrollTriggers.
      const smoother = fine
        ? ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, effects: false })
        : null;

      const cleanups = [
        hero({ scrollOut: fine }),
        story(),
        journey(),
        projects(),
        numbers(),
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
