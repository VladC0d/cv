import { ExternalLink } from 'lucide-react';
import CV from '../data';

// One year marker per year: entries that share a year label are grouped under it.
export const YEARS = CV.journey.reduce((groups, entry) => {
  const last = groups[groups.length - 1];
  if (last && last.year === entry.year) last.entries.push(entry);
  else groups.push({ year: entry.year, entries: [entry] });
  return groups;
}, []);

const Entry = ({ s }) => (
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
        {s.linkLabel} <ExternalLink size={14} />
      </a>
    )}
  </div>
);

const Journey = () => (
  <section className="journey" id="journey">
    <div className="journey-pin">
      <div className="wrap journey-head">
        <div>
          <p className="eyebrow">Journey</p>
          <h2 className="h2">From 2019 <span className="soft">to today.</span></h2>
        </div>
        <ol className="journey-progress" aria-hidden="true">
          {YEARS.map((g) => (
            <li key={g.year}><span>{g.year}</span><i><b /></i></li>
          ))}
        </ol>
      </div>

      <div className="wrap scenes">
        {YEARS.map((g) => (
          <article key={g.year} className="scene">
            <p className="scene-mark">
              <span className="scene-line" aria-hidden="true" />
              <span className="scene-year">{g.year}</span>
            </p>
            <div className="scene-copy">
              {g.entries.map((s) => <Entry key={s.title} s={s} />)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Journey;
