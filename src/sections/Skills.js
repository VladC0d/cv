import { Car, Cloud, Code2, FileText, Handshake, HardDrive, Hash, Heart, Languages, Monitor, Network, Share2, Smartphone, Sparkles, Users } from 'lucide-react';
import CV from '../data';
import SmartStack from '../SmartStack';

const ICONS = { ai: Sparkles, code: Code2, cloud: Cloud, file: FileText, monitor: Monitor, drive: HardDrive, network: Network, phone: Smartphone, handshake: Handshake, users: Users, share: Share2, car: Car };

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
            <li key={n.label}><b>{n.prefix}<span className="stat-num" data-value={n.value}>{n.value}</span></b><span>{n.label}</span></li>
          ))}
        </ul>
      </Card>
    ),
  },
  ...CV.skills.map((g) => ({
    id: g.group,
    content: (
      <Card icon={ICONS[g.icon]} title={g.group}>
        <ul className="sc-chips">
          {g.items.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </Card>
    ),
  })),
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
        <p className="eyebrow">Skills</p>
        <h2 className="h2 h2--sm">Toolkit</h2>
      </div>
      <SmartStack items={CARDS} label="Skills and numbers" className="ss--skills" />
    </div>
  </section>
);
