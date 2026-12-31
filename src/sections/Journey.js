import { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import CV from '../data';
import SmartStack from '../SmartStack';
import WallCalendar from '../WallCalendar';

// Each year appears once in the rail; entries that share a year are consecutive cards.
// Newest first, as recruiters read a CV. Internship and training cards get their own stack below.
const isInternship = (e) => e.kind === 'Internship' || e.kind === 'Training';
const NEWEST = [...CV.journey].reverse();
const ENTRIES = NEWEST.filter((e) => !isInternship(e));
const INTERNSHIPS = NEWEST.filter(isInternship);

export const YEARS = ENTRIES.reduce((groups, entry, i) => {
  const last = groups[groups.length - 1];
  if (last && last.year === entry.year) last.indexes.push(i);
  else groups.push({ year: entry.year, indexes: [i] });
  return groups;
}, []);

const toCard = (s) => ({
  id: s.title,
  label: `${s.title}, ${s.org}`,
  content: (
    <div className="entry">
      <p className="scene-kind"><span>{s.kind}</span> {s.years}</p>
      <h3 className="scene-title">{s.title}</h3>
      <p className="scene-org-line">{s.org}{s.place ? ` · ${s.place}` : ''}</p>
      <p className="scene-summary">{s.summary}</p>
      {s.details.length > 0 && (
        <ul className="scene-details">
          {s.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
      )}
      <ul className="tags">
        {s.tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {s.link && (
        <a className="text-link" href={s.link} target="_blank" rel="noopener noreferrer">
          {s.linkLabel} <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  ),
});

// one calendar page per year: the kind of work as the header, the start year large, the end year small
const yearPage = (g) => {
  const [from, to] = g.year.split('–');
  return (
    <div className="cal-sheet">
      <span className="cal-head">{ENTRIES[g.indexes[0]].kind}</span>
      <span className="cal-year">{from}</span>
      <span className="cal-to">{to ? `to ${to}` : '\u00a0'}</span>
    </div>
  );
};

const CARDS = ENTRIES.map(toCard);
const INTERN_CARDS = INTERNSHIPS.map(toCard);

const Journey = () => {
  const api = useRef(null);
  const [index, setIndex] = useState(0);
  const activeYear = YEARS.findIndex((g) => g.indexes.includes(index));

  return (
    <section className="journey" id="journey">
      <div className="wrap">
        <div className="journey-head">
          <p className="eyebrow">Journey</p>
          <h2 className="h2 h2--sm">Today, <span className="soft">back to 2019.</span></h2>
        </div>
        <div className="journey-body">
          <WallCalendar
            className="journey-cal"
            label="Year"
            pages={YEARS}
            index={activeYear}
            onChange={(i) => api.current?.goTo(YEARS[i].indexes[0])}
            renderFront={yearPage}
            getLabel={(g) => g.year}
            prevLabel="Newer year"
            nextLabel="Older year"
          />
          <SmartStack items={CARDS} label="Journey" className="ss--journey" apiRef={api} onChange={setIndex} loop={false} />
        </div>
        <div className="journey-body journey-sub">
          <h3 className="sub-title">Internships</h3>
          <SmartStack items={INTERN_CARDS} label="Internships" className="ss--journey ss--intern" loop={false} />
        </div>
      </div>
    </section>
  );
};

export default Journey;
