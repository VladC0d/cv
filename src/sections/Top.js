import { useEffect, useState } from 'react';
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react';
import CV from '../data';
import { CV_PDF, scrollToId } from '../motion';

const LINKS = [
  ['story', 'About'],
  ['journey', 'Journey'],
  ['skills', 'Skills'],
];

const HOME = `${process.env.PUBLIC_URL}/`;
export const CONTACT_HREF = `${process.env.PUBLIC_URL}/contact/`;

const jump = (id) => (e) => {
  e.preventDefault();
  scrollToId(id);
};

export const Nav = ({ page = 'home' }) => {
  const onHome = page === 'home';
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the section in the middle of the screen
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...LINKS.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <a href={onHome ? '#top' : HOME} className="nav-brand" onClick={onHome ? jump('top') : undefined}>
        <span className="mono">{CV.initials}</span>
        <span className="nav-name">{CV.name.first} {CV.name.last}</span>
      </a>
      <nav className="nav-links" aria-label="Page sections">
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={onHome ? `#${id}` : `${HOME}#${id}`}
            onClick={onHome ? jump(id) : undefined}
            aria-current={onHome && active === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="btn btn--ghost btn--sm" href={CV_PDF.href} download={CV_PDF.download} aria-label="Download CV">
          <Download size={15} aria-hidden="true" /> CV
        </a>
        <a className="btn btn--solid btn--sm" href={CONTACT_HREF} aria-current={onHome ? undefined : 'page'}>Contact</a>
      </div>
    </header>
  );
};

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
        <p className="hero-role hero-fade">{CV.role}</p>
        <p className="hero-lead hero-fade">{CV.heroLead}</p>
        <div className="hero-ctas">
          <a className="btn btn--solid hero-fade" href={CONTACT_HREF}>
            <Mail size={17} aria-hidden="true" /> Contact me
          </a>
          <a className="btn btn--ghost hero-fade" href={CV_PDF.href} download={CV_PDF.download}>
            <Download size={17} aria-hidden="true" /> Download CV
          </a>
        </div>
        <p className="hero-where hero-fade"><MapPin size={15} /> {CV.contact.location}</p>
      </div>
    </div>

    <a href="#story" className="scroll-cue" onClick={jump('story')} aria-label="Scroll to About">
      <span className="scroll-cue-text">Scroll</span>
      <span className="scroll-cue-line"><i /></span>
      <ArrowDown size={14} className="scroll-cue-arrow" />
    </a>
  </section>
);

export const Story = () => (
  <section className="story" id="story">
    <div className="wrap">
      <h2 className="eyebrow story-h">About</h2>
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
        <li><small>Languages</small>Romanian (native), English (C1/B2), Spanish (basic)</li>
        <li><small>Driving licence</small>Category B</li>
      </ul>
    </div>
  </section>
);
