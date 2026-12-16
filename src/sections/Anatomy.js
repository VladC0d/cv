import { useState } from 'react';
import CV from '../data';

// The CV sheet, built from separate layers that explode apart while the section is pinned.
// x/y/w/h place a layer on the 300×420 sheet; dx/dy/dz is its explode offset in px.
const PARTS = [
  { id: 'header', name: 'Who I am', x: 18, y: 18, w: 264, h: 72, dx: -40, dy: -80, dz: 70,
    text: `${CV.name.first} ${CV.name.last}, ${CV.title.toLowerCase()} from ${CV.contact.location.split(',')[0]}.` },
  { id: 'profile', name: 'Profile', x: 18, y: 102, w: 264, h: 46, dx: 70, dy: -40, dz: 120,
    text: 'Front-end developer with a client-facing background: I care about who uses what I build.' },
  { id: 'experience', name: 'Experience', x: 18, y: 160, w: 170, h: 124, dx: -120, dy: 0, dz: 160,
    text: 'Generali (client work, 2024 – now), a React internship at Pentalog (2023) and festival volunteering (2019).' },
  { id: 'skills', name: 'Skills', x: 200, y: 160, w: 82, h: 124, dx: 130, dy: -10, dz: 180,
    text: 'React, JavaScript, HTML, CSS, Salesforce, C++ and Matlab, plus communication and negotiation.' },
  { id: 'education', name: 'Education', x: 18, y: 296, w: 170, h: 56, dx: -100, dy: 70, dz: 100,
    text: 'B.Sc. in Automatic Control & Computer Science, Gheorghe Asachi Technical University of Iași (2019 – 2023).' },
  { id: 'cert', name: 'Certification', x: 200, y: 296, w: 82, h: 56, dx: 120, dy: 80, dz: 140,
    text: 'Salesforce Administrator, OSF Academy (June 2026).' },
  { id: 'contact', name: 'Contact', x: 18, y: 364, w: 264, h: 38, dx: 0, dy: 100, dz: 60,
    text: `${CV.contact.email} · ${CV.contact.phone}` },
];

const L = ({ w }) => <span className="ln" style={{ width: `${w}%` }} />;
const SKINS = {
  header: (
    <>
      <span className="sk-mono">{CV.initials}</span>
      <span className="sk-col"><b>{CV.name.first} {CV.name.last}</b><i>{CV.title}</i></span>
    </>
  ),
  profile: <span className="sk-col"><L w={95} /><L w={82} /><L w={64} /></span>,
  experience: (
    <span className="sk-col">
      <em>Experience</em>
      <span className="sk-row"><b>Generali</b><L w={70} /></span>
      <span className="sk-row"><b>Pentalog</b><L w={60} /></span>
      <span className="sk-row"><b>Afterhills</b><L w={45} /></span>
    </span>
  ),
  skills: (
    <span className="sk-col sk-chips">
      <em>Skills</em>
      {['React', 'JS', 'CSS', 'SF'].map((s) => <span key={s}>{s}</span>)}
    </span>
  ),
  education: <span className="sk-col"><em>Education</em><b>B.Sc. Computer Science</b><L w={70} /></span>,
  cert: <span className="sk-badge">SF<br />Admin</span>,
  contact: <span className="sk-dots"><i /><i /><i /><i /><L w={40} /></span>,
};

const Layer = ({ part, active, onPick }) => (
  <div
    className={`layer layer--${part.id}${active === part.id ? ' is-active' : ''}${active && active !== part.id ? ' is-dim' : ''}`}
    style={{
      left: part.x, top: part.y, width: part.w, height: part.h,
      '--dx': part.dx, '--dy': part.dy, '--dz': part.dz,
    }}
  >
    <span className="layer-skin">{SKINS[part.id]}</span>
    <button
      type="button"
      className="hotspot"
      aria-label={part.name}
      aria-pressed={active === part.id}
      onMouseEnter={() => onPick(part.id)}
      onFocus={() => onPick(part.id)}
      onClick={() => onPick(part.id)}
    >
      <span className="hotspot-ring" />
      <span className="hotspot-dot" />
      <span className="hotspot-pill">{part.name}</span>
    </button>
  </div>
);

const Anatomy = () => {
  const [active, setActive] = useState(null);
  const current = PARTS.find((p) => p.id === active);

  return (
    <section className="anatomy" id="anatomy">
      <div className="anatomy-pin">
        <div className="wrap anatomy-grid">
          <div className="anatomy-intro">
            <p className="eyebrow">Anatomy of this CV</p>
            <h2 className="h2">Taken apart, <span className="soft">piece by piece.</span></h2>
            <p className="lede">Keep scrolling: the sheet comes apart so you can look at each part. Hover or tap a point to read it.</p>
            <div className="anatomy-hud">
              <span className="anatomy-phase">Assembled</span>
              <span className="anatomy-progress"><i /></span>
            </div>
            <div className={`anatomy-info${current ? ' is-on' : ''}`} aria-live="polite">
              {current ? (
                <>
                  <b>{current.name}</b>
                  <span>{current.text}</span>
                </>
              ) : (
                <span className="muted">Select a part of the CV.</span>
              )}
            </div>
          </div>

          <div className="anatomy-stage" onMouseLeave={() => setActive(null)}>
            <div className="anatomy-model">
              <div className="layer layer--base" style={{ left: 0, top: 0, width: 300, height: 420, '--dx': 0, '--dy': 0, '--dz': -90 }}>
                <span className="layer-skin" />
              </div>
              {PARTS.map((p) => <Layer key={p.id} part={p} active={active} onPick={setActive} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Anatomy;
