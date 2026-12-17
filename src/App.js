import { useLayoutEffect, useRef } from 'react';
import { scrollToId, setupMotion } from './motion';
import { Hero, Nav, Story } from './sections/Top';
import Journey from './sections/Journey';
import { Numbers } from './sections/Skills';
import { ContactPage } from './sections/Contact';
import PrintCV from './PrintCV';
import './App.css';

// GitHub Pages serves /cv/contact/ from a copy of index.html (see scripts/postbuild.js)
const isContactPath = () => /\/contact\/?$/.test(window.location.pathname);

const Landing = () => {
  const root = useRef(null);
  useLayoutEffect(() => {
    const cleanup = setupMotion(root.current);
    // arriving from the contact page with #story, #journey or #skills
    const id = window.location.hash.slice(1);
    let raf;
    if (id && document.getElementById(id)) raf = requestAnimationFrame(() => scrollToId(id));
    return () => {
      if (raf) cancelAnimationFrame(raf);
      cleanup?.();
    };
  }, []);

  return (
    <div className="screen" ref={root}>
      <Nav />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Hero />
            <Story />
            <Journey />
            <Numbers />
          </main>
        </div>
      </div>
    </div>
  );
};

const App = () => (
  <>
    {isContactPath() ? (
      <div className="screen screen--contact">
        <Nav page="contact" />
        <ContactPage />
      </div>
    ) : (
      <Landing />
    )}
    <PrintCV />
  </>
);

export default App;
