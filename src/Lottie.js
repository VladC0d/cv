import { useEffect, useRef } from 'react';

// Plays a Lottie animation from public/animations/<name>.json.
// The player and the JSON are loaded lazily so the first paint stays light.
const Lottie = ({ name, className = '', label }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (typeof fetch !== 'function' || !ref.current) return undefined;
    let anim;
    let cancelled = false;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    Promise.all([
      import('lottie-web/build/player/lottie_light'),
      fetch(`${process.env.PUBLIC_URL}/animations/${name}.json`).then((r) => r.json()),
    ])
      .then(([{ default: lottie }, animationData]) => {
        if (cancelled || !ref.current) return;
        anim = lottie.loadAnimation({
          container: ref.current,
          renderer: 'svg',
          loop: true,
          autoplay: !reduce,
          animationData,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
        if (reduce) anim.addEventListener('DOMLoaded', () => anim.goToAndStop(Math.floor(anim.totalFrames / 2), true));
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [name]);

  return (
    <div
      ref={ref}
      className={`lottie ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
};

export default Lottie;
