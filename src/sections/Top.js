import { useEffect, useState } from 'react';
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react';
import CV from '../data';
import { printCV, scrollToId } from '../motion';

const LINKS = [
  ['story', 'Story'],
  ['journey', 'Journey'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

const jump = (id) => (e) => {
  e.preventDefault();
  scrollToId(id);
};

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#top" className="nav-brand" onClick={jump('top')}>
        <span className="mono">{CV.initials}</span>
        <span className="nav-name">{CV.name.first} {CV.name.last}</span>
      </a>
      <nav className="nav-links" aria-label="Page sections">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>
        ))}
      </nav>
      <div className="nav-actions">
        <button type="button" className="btn btn--ghost btn--sm" onClick={printCV}>
          <Download size={15} /> PDF
        </button>
        <a href="#contact" className="btn btn--solid btn--sm" onClick={jump('contact')}>Contact</a>
      </div>
    </header>
  );
};

/* A small CSS-3D "CV sheet": the hero object that turns in and tilts with the cursor. */
export const CvSheet = () => (
  <div className="sheet">
    <div className="sheet-face sheet-front">
      <div className="sheet-head">
        <span className="sheet-mono">{CV.initials}</span>
        <span className="sheet-id">
          <b>{CV.name.first}</b>
          <b>{CV.name.last}</b>
          <i>{CV.title}</i>
        </span>
      </div>
      <div className="sheet-body">
        <span className="sheet-h">Profile</span>
        <span className="sheet-line w90" /><span className="sheet-line w75" /><span className="sheet-line w60" />
        <span className="sheet-h">Experience</span>
        <span className="sheet-row"><em>Bolt / Uber</em><small>2025 – now</small></span>
        <span className="sheet-row"><em>Generali</em><small>2024 – 2026</small></span>
        <span className="sheet-row"><em>Pentalog · React</em><small>2023</small></span>
        <span className="sheet-h">Skills</span>
        <span className="sheet-chips">
          {['React', 'Customer service', 'MS Office', 'Salesforce'].map((s) => <span key={s}>{s}</span>)}
        </span>
      </div>
      <span className="sheet-gloss" />
    </div>
    <div className="sheet-face sheet-back" />
    <div className="sheet-edge sheet-edge--r" />
    <div className="sheet-edge sheet-edge--l" />
  </div>
);

export const Hero = () => (
  <section className="hero" id="top">
    <div className="hero-bg" aria-hidden="true">
      <span className="hero-glow" />
      <span className="hero-sweep" />
      <span className="hero-grid" />
    </div>

    <div className="hero-inner">
      <div className="hero-copy">
        <p className="hero-kicker hero-fade">
          <span className="status-dot" /> {CV.status}
        </p>
        <h1 className="hero-title">
          <span className="mask"><span className="hero-line">{CV.name.first}</span></span>
          <span className="mask"><span className="hero-line"><strong>{CV.name.last}</strong></span></span>
        </h1>
        <p className="hero-role hero-fade">{CV.title} · {CV.subtitle}</p>
        <p className="hero-lead hero-fade">{CV.heroLead}</p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn--solid hero-fade" onClick={jump('contact')}>
            <Mail size={17} /> Get in touch
          </a>
          <button type="button" className="btn btn--ghost hero-fade" onClick={printCV}>
            <Download size={17} /> Download CV (PDF)
          </button>
        </div>
        <p className="hero-where hero-fade"><MapPin size={15} /> {CV.contact.location}</p>
      </div>

      <div className="hero-stage" aria-hidden="true">
        <div className="hero-out">
          <div className="hero-object">
            <div className="hero-turn">
              <div className="hero-tilt">
                <CvSheet />
              </div>
            </div>
          </div>
        </div>
        <span className="hero-floor" />
      </div>
    </div>

    <a href="#story" className="scroll-cue" onClick={jump('story')} aria-label="Scroll to the story">
      <span className="scroll-cue-text">Scroll</span>
      <span className="scroll-cue-line"><i /></span>
      <ArrowDown size={14} className="scroll-cue-arrow" />
    </a>
  </section>
);

export const Story = () => {
  const words = CV.statement.split(' ');
  return (
    <section className="story" id="story">
      <div className="wrap">
        <div className="story-grid">
          <div>
            <p className="eyebrow">The short version</p>
            <p className="story-text">
              {words.map((w, i) => (
                <span key={i} className="word">{w} </span>
              ))}
            </p>
          </div>
          <figure className="story-photo">
            <img src={`${process.env.PUBLIC_URL}/photo.jpg`} alt={`${CV.name.first} ${CV.name.last}`} loading="lazy" />
          </figure>
        </div>
        <ul className="story-meta">
          <li><small>Based in</small>{CV.contact.location}</li>
          <li><small>Education</small>ICT Engineer, TU Iași</li>
          <li><small>Languages</small>Romanian, English, Spanish</li>
          <li><small>Driving licence</small><span><span className="status-dot" /> Category B</span></li>
        </ul>
      </div>
    </section>
  );
};
