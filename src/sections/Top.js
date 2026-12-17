import { useEffect, useState } from 'react';
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react';
import CV from '../data';
import { CV_PDF, scrollToId } from '../motion';

const LINKS = [
  ['story', 'Story'],
  ['journey', 'Journey'],
  ['skills', 'Skills'],
];

const jump = (id) => (e) => {
  e.preventDefault();
  scrollToId(id);
};

export const Nav = ({ onContact }) => {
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
        <a className="btn btn--ghost btn--sm" href={CV_PDF.href} download={CV_PDF.download}>
          <Download size={15} /> PDF
        </a>
        <button type="button" className="btn btn--solid btn--sm" onClick={onContact} aria-haspopup="dialog">Contact</button>
      </div>
    </header>
  );
};

export const Hero = ({ onContact }) => (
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
          <button type="button" className="btn btn--solid hero-fade" onClick={onContact} aria-haspopup="dialog">
            <Mail size={17} /> Get in touch
          </button>
          <a className="btn btn--ghost hero-fade" href={CV_PDF.href} download={CV_PDF.download}>
            <Download size={17} /> Download CV (PDF)
          </a>
        </div>
        <p className="hero-where hero-fade"><MapPin size={15} /> {CV.contact.location}</p>
      </div>
    </div>

    <a href="#story" className="scroll-cue" onClick={jump('story')} aria-label="Scroll to the story">
      <span className="scroll-cue-text">Scroll</span>
      <span className="scroll-cue-line"><i /></span>
      <ArrowDown size={14} className="scroll-cue-arrow" />
    </a>
  </section>
);

export const Story = () => (
  <section className="story" id="story">
    <div className="wrap">
      <p className="eyebrow">The short version</p>
      <div className="story-grid">
        <div className="story-text">
          {CV.statement.map((para) => (
            <p key={para.slice(0, 24)}>
              {para.split(' ').map((w, i) => <span key={i} className="word">{w} </span>)}
            </p>
          ))}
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
