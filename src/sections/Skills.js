import { Car, Cloud, Code2, FileText, Handshake, HardDrive, Heart, Languages, Monitor, Network, Share2, Smartphone, Sparkles, Users } from 'lucide-react';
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
  ...CV.skills.map((g) => ({
    id: g.group,
    label: g.group,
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
    label: 'Languages',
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
    label: 'Outside work',
    content: (
      <Card icon={Heart} title="Outside work">
        <ul className="sc-rows">
          {CV.interests.map((i) => <li key={i.name}><b>{i.name}</b><span>{i.text}</span></li>)}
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
      <div className="numbers-side">
        <ul className="num-line">
          {CV.numbers.map((n) => (
            <li key={n.label}><b>{n.prefix}<span className="stat-num" data-value={n.value}>{n.value}</span></b><span>{n.label}</span></li>
          ))}
        </ul>
        <SmartStack items={CARDS} label="Skills" className="ss--skills" />
      </div>
    </div>
  </section>
);
