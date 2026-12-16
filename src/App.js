import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Heart,
  Languages,
  Mail,
  MapPin,
  Music,
  Phone,
  Plane,
  Shirt,
  User,
} from 'lucide-react';
import CV from './data';
import { GithubIcon, LinkedinIcon } from './icons';
import Lottie from './Lottie';
import './App.css';

const INTEREST_ICONS = { plane: Plane, music: Music, shirt: Shirt };
const fullName = `${CV.name.first} ${CV.name.last}`;
const printCV = () => window.print();

/* ───────────────────────── Sections (screen) ───────────────────────── */

const About = ({ go }) => (
  <>
    <div className="hero">
      <Lottie name="hire-me" className="art art--hero" label="Animated robot holding a Hire me sign" />
      <div className="hero-text">
        <h1 className="hero-name">
          {CV.name.first} <strong>{CV.name.last}</strong>
        </h1>
        <p className="hero-title">{CV.title}</p>
        <p className="hero-sub">{CV.subtitle}</p>
      </div>
    </div>
    <p className="lead">{CV.summary}</p>
    <ul className="highlights">
      {CV.highlights.map((h) => (
        <li key={h.value} className="highlight">
          <span className="highlight-value">{h.value}</span>
          <span className="highlight-label">{h.label}</span>
        </li>
      ))}
    </ul>
    <div className="actions">
      <button type="button" className="btn btn--primary" onClick={() => go('experience')}>
        See my experience <ArrowRight size={16} className="btn-arrow" />
      </button>
      <button type="button" className="btn btn--ghost" onClick={() => go('contact')}>
        <Mail size={16} /> Contact me
      </button>
      <button type="button" className="btn btn--ghost" onClick={printCV}>
        <Download size={16} /> Download PDF
      </button>
    </div>
  </>
);

const Experience = () => {
  const [open, setOpen] = useState(0);
  return (
    <ol className="timeline">
      {CV.experience.map((job, i) => {
        const isOpen = open === i;
        return (
          <li key={job.title} className={`job${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="btn job-head"
              aria-expanded={isOpen}
              aria-controls={`job-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="job-main">
                <span className="job-title">{job.title}</span>
                <span className="job-company">{job.company}</span>
              </span>
              <span className="chip chip--pink">{job.years}</span>
              <ChevronDown size={18} className="job-chevron" />
            </button>
            <div id={`job-${i}`} className="job-body" role="region" aria-label={job.title}>
              <ul className="bullets">
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

const Education = () => (
  <div className="stack">
    {CV.education.map((e) => (
      <article key={e.degree} className="card">
        <GraduationCap className="card-icon" size={28} />
        <div>
          <h3 className="card-title">{e.degree}</h3>
          <p className="card-meta">{e.school}</p>
          <span className="chip">{e.years}</span>
        </div>
      </article>
    ))}
  </div>
);

const Skills = () => (
  <>
    <div className="skill-groups">
      {CV.skills.map((g) => (
        <div key={g.group} className="skill-group">
          <h3 className="sub-heading">{g.group}</h3>
          <ul className="chips">
            {g.items.map((s) => <li key={s} className="chip chip--outline">{s}</li>)}
          </ul>
        </div>
      ))}
    </div>
    <h3 className="sub-heading sub-heading--spaced">
      <Languages size={16} /> Languages
    </h3>
    <ul className="langs">
      {CV.languages.map((l) => (
        <li key={l.name} className="lang">
          <span className="lang-name">{l.name}</span>
          <span className="lang-level">{l.level}</span>
        </li>
      ))}
    </ul>
  </>
);

const Certifications = () => (
  <div className="stack">
    {CV.certifications.map((c) => (
      <article key={c.name} className="card">
        <Award className="card-icon" size={28} />
        <div className="card-grow">
          <h3 className="card-title">{c.name}</h3>
          <p className="card-meta">{c.issuer}</p>
          <span className="chip chip--pink">{c.date}</span>
        </div>
        <a className="btn btn--ghost btn--sm" href={c.link} target="_blank" rel="noopener noreferrer">
          View certificate <ExternalLink size={14} className="btn-arrow" />
        </a>
      </article>
    ))}
  </div>
);

const Interests = () => (
  <ul className="interests">
    {CV.interests.map((it) => {
      const Icon = INTEREST_ICONS[it.icon];
      return (
        <li key={it.label} className="interest">
          <Icon size={30} strokeWidth={1.6} />
          <span>{it.label}</span>
        </li>
      );
    })}
  </ul>
);

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CV.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CV.contact.email}`;
    }
  };
  const c = CV.contact;
  const links = [
    { icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
    { icon: Phone, label: 'Phone', value: c.phone, href: c.phoneHref },
    { icon: LinkedinIcon, label: 'LinkedIn', value: c.linkedin, href: `https://${c.linkedin}`, external: true },
    { icon: GithubIcon, label: 'GitHub', value: c.github, href: `https://${c.github}`, external: true },
  ];
  return (
    <>
      <ul className="contact-list">
        {links.map(({ icon: Icon, label, value, href, external }) => (
          <li key={label}>
            <a
              className="btn contact-link"
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="contact-icon"><Icon size={18} /></span>
              <span className="contact-text">
                <span className="contact-label">{label}</span>
                <span className="contact-value">{value}</span>
              </span>
              <ArrowRight size={16} className="btn-arrow contact-go" />
            </a>
          </li>
        ))}
      </ul>
      <p className="location"><MapPin size={16} /> {c.location}</p>
      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={copyEmail} aria-live="polite">
          {copied ? <><Check size={16} /> Copied!</> : <><Copy size={16} /> Copy email</>}
        </button>
        <button type="button" className="btn btn--ghost" onClick={printCV}>
          <Download size={16} /> Download PDF
        </button>
      </div>
    </>
  );
};

const SECTIONS = [
  { id: 'about', label: 'About', hint: 'Profile & summary', icon: User, Component: About },
  { id: 'experience', label: 'Experience', hint: `${CV.experience.length} roles`, icon: Briefcase, Component: Experience, art: 'briefcase' },
  { id: 'education', label: 'Education', hint: 'Degree', icon: GraduationCap, Component: Education },
  { id: 'skills', label: 'Skills', hint: 'Tech, soft skills & languages', icon: Code2, Component: Skills, art: 'skills' },
  { id: 'certifications', label: 'Certifications', hint: 'Salesforce', icon: Award, Component: Certifications, art: 'certified' },
  { id: 'interests', label: 'Interests', hint: 'Outside work', icon: Heart, Component: Interests },
  { id: 'contact', label: 'Contact', hint: 'Email, phone, links', icon: Mail, Component: Contact, art: 'id-card' },
];

/* ───────────────────────── Hooks ───────────────────────── */

const sectionFromHash = () => {
  const id = window.location.hash.replace('#', '');
  return SECTIONS.some((s) => s.id === id) ? id : 'about';
};

function useHashSection() {
  const [current, setCurrent] = useState(sectionFromHash);
  useEffect(() => {
    const onHash = () => setCurrent(sectionFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const go = useCallback((id) => {
    if (window.location.hash !== `#${id}`) window.location.hash = id;
    setCurrent(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  return [current, go];
}

// Material-style ripple on every .btn, delegated from the document.
function useRipple() {
  useEffect(() => {
    const onDown = (e) => {
      const el = e.target.closest('.btn');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const span = document.createElement('span');
      span.className = 'ripple';
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - r.left - size / 2}px`;
      span.style.top = `${e.clientY - r.top - size / 2}px`;
      el.appendChild(span);
      span.addEventListener('animationend', () => span.remove());
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
}

/* ───────────────────────── Shell ───────────────────────── */

const Menu = ({ open, current, onPick, onClose }) => {
  const firstRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    firstRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <div className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="menu-backdrop" onClick={onClose} />
      <nav id="site-menu" className="menu-panel" aria-label="Sections">
        <p className="menu-caption">Sections</p>
        <ul className="menu-list">
          {SECTIONS.map(({ id, label, hint, icon: Icon }, i) => (
            <li key={id} style={{ '--i': i }}>
              <button
                ref={i === 0 ? firstRef : undefined}
                type="button"
                className={`btn menu-item${current === id ? ' is-active' : ''}`}
                aria-current={current === id ? 'page' : undefined}
                onClick={() => onPick(id)}
              >
                <span className="menu-icon"><Icon size={18} /></span>
                <span className="menu-text">
                  <span className="menu-label">{label}</span>
                  <span className="menu-hint">{hint}</span>
                </span>
                <span className="menu-num">{String(i + 1).padStart(2, '0')}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="menu-foot" style={{ '--i': SECTIONS.length }}>
          {open && <Lottie name="cv-document" className="art art--menu" />}
          <button type="button" className="btn btn--primary btn--block" onClick={() => { onClose(); setTimeout(printCV, 350); }}>
            <Download size={16} /> Download PDF
          </button>
          <div className="menu-socials">
            <a className="btn btn--icon" href={`mailto:${CV.contact.email}`} aria-label="Email"><Mail size={18} /></a>
            <a className="btn btn--icon" href={`https://${CV.contact.linkedin}`} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
            <a className="btn btn--icon" href={`https://${CV.contact.github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={18} /></a>
          </div>
        </div>
      </nav>
    </div>
  );
};

const ScreenApp = () => {
  const [current, go] = useHashSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }, []);
  useRipple();

  const idx = SECTIONS.findIndex((s) => s.id === current);
  const section = SECTIONS[idx];
  const prev = SECTIONS[idx - 1];
  const next = SECTIONS[idx + 1];
  const { Component, icon: SectionIcon } = section;

  return (
    <div className="screen">
      <header className="topbar">
        <button type="button" className="btn brand" onClick={() => { go('about'); setMenuOpen(false); }} aria-label="Go to About">
          <span className="monogram">{CV.initials}</span>
          <span className="brand-text">
            <span className="brand-name">{fullName}</span>
            <span className="brand-role">{CV.title}</span>
          </span>
        </button>
        <div className="topbar-actions">
          <button type="button" className="btn btn--ghost btn--sm hide-xs" onClick={printCV}>
            <Download size={16} /> PDF
          </button>
          <button
            ref={burgerRef}
            type="button"
            className={`btn burger${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main className="stage" inert={menuOpen}>
        <section key={current} className="panel" aria-labelledby="panel-title">
          <div className="panel-head">
            <span className="panel-icon"><SectionIcon size={20} /></span>
            <h2 id="panel-title" className="panel-title">{section.label}</h2>
            <span className="panel-count">{String(idx + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}</span>
          </div>
          <div className="panel-body">
            {section.art && <Lottie name={section.art} className="art art--section" />}
            <Component go={go} />
          </div>
        </section>

        <nav className="pager" aria-label="Previous and next section">
          {prev ? (
            <button type="button" className="btn pager-btn" onClick={() => go(prev.id)}>
              <ArrowLeft size={16} className="btn-arrow btn-arrow--back" />
              <span><small>Previous</small>{prev.label}</span>
            </button>
          ) : <span />}
          {next ? (
            <button type="button" className="btn pager-btn pager-btn--next" onClick={() => go(next.id)}>
              <span><small>Next</small>{next.label}</span>
              <ArrowRight size={16} className="btn-arrow" />
            </button>
          ) : <span />}
        </nav>
      </main>

      <Menu
        open={menuOpen}
        current={current}
        onClose={closeMenu}
        onPick={(id) => { go(id); setMenuOpen(false); }}
      />
    </div>
  );
};

/* ───────────────────────── Print / PDF version ───────────────────────── */

const PrintCV = () => {
  const c = CV.contact;
  return (
    <div className="print-cv" aria-hidden="true">
      <aside className="p-side">
        <div className="p-mono">{CV.initials}</div>
        <div className="p-role">{CV.title}</div>

        <div className="p-block">
          <p className="p-side-h">Contact</p>
          <p className="p-contact"><Mail size={11} /> {c.email}</p>
          <p className="p-contact"><Phone size={11} /> {c.phone}</p>
          <p className="p-contact"><MapPin size={11} /> {c.location}</p>
          <p className="p-contact"><LinkedinIcon size={11} /> {c.linkedin}</p>
          <p className="p-contact"><GithubIcon size={11} /> {c.github}</p>
        </div>

        <div className="p-block">
          <p className="p-side-h">Education</p>
          {CV.education.map((e) => (
            <div key={e.degree}>
              <p className="p-edu-deg">{e.degree}</p>
              <p className="p-muted">{e.school}</p>
              <p className="p-muted">{e.years}</p>
            </div>
          ))}
        </div>

        <div className="p-block">
          <p className="p-side-h">Skills</p>
          {CV.skills.map((g) => (
            <div key={g.group} className="p-skill-group">
              <p className="p-skill-label">{g.group}</p>
              <p className="p-skill-items">{g.items.join(' · ')}</p>
            </div>
          ))}
        </div>

        <div className="p-block">
          <p className="p-side-h">Languages</p>
          {CV.languages.map((l) => (
            <p key={l.name} className="p-lang"><span>{l.name}</span> <span className="p-muted">{l.level}</span></p>
          ))}
        </div>

        <div className="p-block">
          <p className="p-side-h">Interests</p>
          <p className="p-skill-items">{CV.interests.map((i) => i.label).join(' · ')}</p>
        </div>
      </aside>

      <div className="p-main">
        <h1 className="p-name">{CV.name.first} <strong>{CV.name.last}</strong></h1>
        <p className="p-sub">{CV.subtitle}</p>

        <h2 className="p-h">Profile</h2>
        <p className="p-text">{CV.summary}</p>

        <h2 className="p-h">Work Experience</h2>
        {CV.experience.map((job) => (
          <div key={job.title} className="p-job">
            <div className="p-job-head">
              <p className="p-job-title">{job.title} <span className="p-muted">— {job.company}</span></p>
              <span className="p-date">{job.years}</span>
            </div>
            <ul className="p-bullets">
              {job.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}

        <h2 className="p-h">Certifications</h2>
        {CV.certifications.map((cert) => (
          <div key={cert.name} className="p-job-head">
            <p className="p-job-title">
              {cert.name} <span className="p-muted">— {cert.issuer}</span>
              <br />
              <a className="p-link" href={cert.link}>{cert.link.replace('https://', '')}</a>
            </p>
            <span className="p-date">{cert.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const App = () => (
  <>
    <ScreenApp />
    <PrintCV />
  </>
);

export default App;
