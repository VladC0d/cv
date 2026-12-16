import { useLayoutEffect, useRef } from 'react';
import { setupMotion } from './motion';
import { Hero, Nav, Story } from './sections/Top';
import Anatomy from './sections/Anatomy';
import Journey from './sections/Journey';
import { Numbers, Strengths } from './sections/Skills';
import { Contact, Highlights } from './sections/Bottom';
import PrintCV from './PrintCV';
import './App.css';

const App = () => {
  const root = useRef(null);
  useLayoutEffect(() => setupMotion(root.current), []);

  return (
    <>
      <div className="screen" ref={root}>
        <Nav />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <main>
              <Hero />
              <Story />
              <Anatomy />
              <Journey />
              <Numbers />
              <Strengths />
              <Highlights />
              <Contact />
            </main>
          </div>
        </div>
      </div>
      <PrintCV />
    </>
  );
};

export default App;
