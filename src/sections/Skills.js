import { Briefcase, Hash, Heart, Languages, Monitor } from 'lucide-react';
import CV from '../data';
import SmartStack from '../SmartStack';

const group = (name) => CV.skills.find((g) => g.group === name)?.items ?? [];

const Card = ({ icon: Icon, title, children }) => (
  <>
    <header className="ss-head"><Icon size={15} /> {title}</header>
    <div className="ss-body">{children}</div>
  </>
);

const CARDS = [
  {
    id: 'numbers',
    content: (
      <Card icon={Hash} title="In numbers">
        <ul className="sc-numbers">
          {CV.numbers.map((n) => (
            <li key={n.label}><b className="stat-num" data-value={n.value}>{n.value}</b><span>{n.label}</span></li>
          ))}
        </ul>
      </Card>
    ),
  },
  {
    id: 'tools',
    content: (
      <Card icon={Monitor} title="Skills">
        <ul className="sc-rows">
          <li><b>Office &amp; tools</b><span>{group('Office & tools').join(' · ')}</span></li>
          <li><b>Systems</b><span>{group('Systems').join(' · ')}</span></li>
        </ul>
      </Card>
    ),
  },
  {
    id: 'experience',
    content: (
      <Card icon={Briefcase} title="From experience">
        <ul className="sc-chips">
          {group('From experience').map((s) => <li key={s}>{s}</li>)}
          {group('Driving licence').map((s) => <li key={s}>Driving licence {s.replace('Category ', '')}</li>)}
        </ul>
      </Card>
    ),
  },
  {
    id: 'languages',
    content: (
      <Card icon={Languages} title="Languages">
        <ul className="sc-rows">
          {CV.languages.map((l) => <li key={l.name}><b>{l.name}</b><span>{l.level}</span></li>)}
        </ul>
      </Card>
    ),
  },
  {
    id: 'interests',
    content: (
      <Card icon={Heart} title="Outside work">
        <ul className="sc-tiles">
          {CV.interests.map((i) => <li key={i.name}>{i.name}</li>)}
        </ul>
      </Card>
    ),
  },
];

export const Numbers = () => (
  <section className="numbers" id="skills">
    <div className="wrap numbers-grid">
      <div className="numbers-head">
        <p className="eyebrow">Skills &amp; numbers</p>
        <h2 className="h2 h2--sm">What is under <span className="soft">the hood.</span></h2>
        <p className="numbers-hint">Swipe left on the stack: the front card tucks under the rest.</p>
      </div>
      <SmartStack items={CARDS} label="Skills and numbers" className="ss--skills" />
    </div>
  </section>
);
