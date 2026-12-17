import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { setupMotion } from './motion';
import { Hero, Nav, Story } from './sections/Top';
import Journey from './sections/Journey';
import Projects from './sections/Projects';
import { Numbers } from './sections/Skills';
import { ContactDialog } from './sections/Bottom';
import PrintCV from './PrintCV';
import './App.css';

const App = () => {
  const root = useRef(null);
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  useLayoutEffect(() => setupMotion(root.current), []);

  return (
    <>
      <div className="screen" ref={root} inert={contactOpen}>
        <Nav onContact={openContact} />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <main>
              <Hero onContact={openContact} />
              <Story />
              <Journey />
              <Projects />
              <Numbers />
            </main>
          </div>
        </div>
      </div>
      <ContactDialog open={contactOpen} onClose={closeContact} />
      <PrintCV />
    </>
  );
};

export default App;
