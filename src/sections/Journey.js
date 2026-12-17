import { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import CV from '../data';
import SmartStack from '../SmartStack';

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
          <ol className="year-rail" aria-label="Years">
            {YEARS.map((g, i) => (
              <li key={g.year}>
                <button
                  type="button"
                  className={`year-btn${i === activeYear ? ' is-on' : ''}`}
                  aria-current={i === activeYear ? 'step' : undefined}
                  onClick={() => api.current?.goTo(g.indexes[0])}
                >
                  <span className="year-line" aria-hidden="true" />
                  {g.year}
                </button>
              </li>
            ))}
          </ol>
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
