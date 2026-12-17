import { useRef, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, Hash, Heart, Languages, Monitor } from 'lucide-react';
import CV from '../data';

const flat = (groups) => groups.flatMap((g) => g.items);

// Cards of the stack: swipe or scroll up and down inside it, like an iPhone Smart Stack.
const CARDS = [
  {
    id: 'numbers', icon: Hash, title: 'In numbers',
    body: (
      <ul className="sc-numbers">
        {CV.numbers.map((n) => (
          <li key={n.label}><b className="stat-num" data-value={n.value}>{n.value}</b><span>{n.label}</span></li>
        ))}
      </ul>
    ),
  },
  {
    id: 'tools', icon: Monitor, title: 'Skills',
    body: (
      <ul className="sc-rows">
        {CV.skills.filter((g) => g.group !== 'From experience' && g.group !== 'Driving licence').map((g) => (
          <li key={g.group}><b>{g.group}</b><span>{g.items.join(' · ')}</span></li>
        ))}
      </ul>
    ),
  },
  {
    id: 'experience', icon: Briefcase, title: 'From experience',
    body: (
      <ul className="sc-chips">
        {flat(CV.skills.filter((g) => g.group === 'From experience')).map((s) => <li key={s}>{s}</li>)}
        {flat(CV.skills.filter((g) => g.group === 'Driving licence')).map((s) => <li key={s}>Driving licence {s.replace('Category ', '')}</li>)}
      </ul>
    ),
  },
  {
    id: 'languages', icon: Languages, title: 'Languages',
    body: (
      <ul className="sc-rows">
        {CV.languages.map((l) => <li key={l.name}><b>{l.name}</b><span>{l.level}</span></li>)}
      </ul>
    ),
  },
  {
    id: 'interests', icon: Heart, title: 'Outside work',
    body: (
      <ul className="sc-tiles">
        {CV.interests.map((i) => <li key={i.name}>{i.name}</li>)}
      </ul>
    ),
  },
];

const Stack = () => {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (el) setActive(Math.round(el.scrollTop / el.clientHeight));
  };
  const go = (i) => {
    const el = ref.current;
    if (!el) return;
    const next = Math.max(0, Math.min(CARDS.length - 1, i));
    el.scrollTo?.({ top: next * el.clientHeight, behavior: 'smooth' });
    setActive(next);
  };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); go(active + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); go(active - 1); }
  };

  return (
    <div className="stack-wrap">
      <div className="stack-depth" aria-hidden="true" />
      <div
        ref={ref}
        className="stack"
        tabIndex={0}
        role="region"
        aria-roledescription="stack"
        aria-label={`Skills and numbers, card ${active + 1} of ${CARDS.length}. Use arrow keys or swipe up and down.`}
        onScroll={onScroll}
        onKeyDown={onKey}
      >
        {CARDS.map(({ id, icon: Icon, title, body }, i) => (
          <article key={id} className={`stack-card stack-card--${id}`} aria-hidden={i !== active}>
            <header className="stack-card-head"><Icon size={15} /> {title}</header>
            <div className="stack-card-body">{body}</div>
          </article>
        ))}
      </div>
      <div className="stack-side">
        <button type="button" className="stack-arrow" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous card"><ChevronUp size={16} /></button>
        <ol className="stack-dots" aria-hidden="true">
          {CARDS.map((c, i) => <li key={c.id} className={i === active ? 'is-on' : ''} />)}
        </ol>
        <button type="button" className="stack-arrow" onClick={() => go(active + 1)} disabled={active === CARDS.length - 1} aria-label="Next card"><ChevronDown size={16} /></button>
      </div>
    </div>
  );
};

export const Numbers = () => (
  <section className="numbers" id="skills">
    <div className="wrap numbers-grid">
      <div className="numbers-head">
        <p className="eyebrow">Skills &amp; numbers</p>
        <h2 className="h2 h2--sm">What is under <span className="soft">the hood.</span></h2>
        <p className="numbers-hint">Swipe or scroll up and down on the stack to see each card.</p>
      </div>
      <Stack />
    </div>
  </section>
);

/* Schematic: a browser window that gets built while the strengths light up one by one. */
const Schematic = () => (
  <svg className="schematic" viewBox="0 0 600 380" role="img" aria-label="A web page being assembled: frame, content, components and users">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
      </marker>
    </defs>
    {/* window outline */}
    <path className="sc-outline" d="M40 30 H560 Q570 30 570 40 V320 Q570 330 560 330 H40 Q30 330 30 320 V40 Q30 30 40 30 Z M30 62 H570" />
    <circle className="sc-dot" cx="48" cy="46" r="5" /><circle className="sc-dot" cx="64" cy="46" r="5" /><circle className="sc-dot" cx="80" cy="46" r="5" />
    {/* sidebar that collapses, and the area that extends into its place */}
    <rect className="sc-extend" x="42" y="76" width="112" height="242" rx="8" />
    <g className="sc-side">
      <rect x="42" y="76" width="112" height="242" rx="8" />
      <rect className="sc-side-item" x="56" y="94" width="70" height="10" rx="5" />
      <rect className="sc-side-item" x="56" y="116" width="84" height="10" rx="5" />
      <rect className="sc-side-item" x="56" y="138" width="60" height="10" rx="5" />
    </g>
    {/* main content area fills in */}
    <rect className="sc-fill" x="166" y="76" width="392" height="242" rx="8" />
    {/* components drop in */}
    <g className="sc-block"><rect x="182" y="92" width="112" height="72" rx="8" /><rect className="sc-in" x="194" y="106" width="60" height="8" rx="4" /><rect className="sc-in" x="194" y="122" width="84" height="8" rx="4" /></g>
    <g className="sc-block"><rect x="306" y="92" width="112" height="72" rx="8" /><rect className="sc-in" x="318" y="106" width="70" height="8" rx="4" /><rect className="sc-in" x="318" y="122" width="50" height="8" rx="4" /></g>
    <g className="sc-block"><rect x="430" y="92" width="112" height="72" rx="8" /><rect className="sc-in" x="442" y="106" width="80" height="8" rx="4" /><rect className="sc-in" x="442" y="122" width="40" height="8" rx="4" /></g>
    {/* users */}
    <g className="sc-user"><circle cx="214" cy="250" r="14" /><path d="M190 296 q24 -34 48 0" /></g>
    <g className="sc-user"><circle cx="274" cy="250" r="14" /><path d="M250 296 q24 -34 48 0" /></g>
    <g className="sc-user sc-user--leave"><circle cx="334" cy="250" r="14" /><path d="M310 296 q24 -34 48 0" /></g>
    {/* a long component slides in */}
    <rect className="sc-long" x="56" y="186" width="486" height="30" rx="8" />
    {/* dimension line */}
    <path className="sc-dim" d="M42 356 H558" markerStart="url(#arr)" markerEnd="url(#arr)" />
    <text className="sc-dim-label" x="300" y="374" textAnchor="middle">FROM CLIENT NEED TO SHIPPED FEATURE</text>
  </svg>
);

export const Strengths = () => (
  <section className="strengths" id="strengths">
    <div className="strengths-pin">
      <div className="wrap strengths-grid">
        <div>
          <p className="eyebrow">What I bring</p>
          <h2 className="h2">Five things <span className="soft">a team gets.</span></h2>
          <ol className="strength-list">
            {CV.strengths.map((s, i) => (
              <li key={s.title} className="strength">
                <span className="strength-n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{s.title}</h3>
                  <div className="strength-more"><p>{s.text}</p></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Schematic />
      </div>
    </div>
  </section>
);
