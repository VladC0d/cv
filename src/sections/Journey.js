import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import CV from '../data';
import SmartStack from '../SmartStack';

// Each year appears once in the rail; entries that share a year are consecutive cards.
export const YEARS = CV.journey.reduce((groups, entry, i) => {
  const last = groups[groups.length - 1];
  if (last && last.year === entry.year) last.indexes.push(i);
  else groups.push({ year: entry.year, indexes: [i] });
  return groups;
}, []);

// On narrow screens the bullet points fold behind a "Details" toggle, so a card stays
// short enough to leave room for scrolling the page around the stack.
const WIDE = '(min-width: 700px)';
const useWide = () => {
  const [wide, setWide] = useState(() => window.matchMedia?.(WIDE).matches ?? true);
  useEffect(() => {
    const mq = window.matchMedia?.(WIDE);
    if (!mq) return undefined;
    const on = () => setWide(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return wide;
};

const cards = (wide) => CV.journey.map((s) => ({
  id: s.title,
  content: (
    <div className="entry">
      <p className="scene-kind"><span>{s.kind}</span> {s.years}</p>
      <h3 className="scene-title">{s.title}</h3>
      <p className="scene-org-line">{s.org}{s.place ? ` · ${s.place}` : ''}</p>
      <p className="scene-summary">{s.summary}</p>
      {s.details.length > 0 && (wide ? (
        <ul className="scene-details">
          {s.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
      ) : (
        <details className="entry-more">
          <summary>Details</summary>
          <ul className="scene-details">
            {s.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </details>
      ))}
      <ul className="tags">
        {s.tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {s.link && (
        <a className="text-link" href={s.link} target="_blank" rel="noopener noreferrer">
          {s.linkLabel} <ExternalLink size={14} />
        </a>
      )}
    </div>
  ),
}));

const Journey = () => {
  const api = useRef(null);
  const [index, setIndex] = useState(0);
  const wide = useWide();
  const activeYear = YEARS.findIndex((g) => g.indexes.includes(index));

  return (
    <section className="journey" id="journey">
      <div className="wrap">
        <div className="journey-head">
          <p className="eyebrow">Journey</p>
          <h2 className="h2 h2--sm">From 2019 <span className="soft">to today.</span></h2>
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
          <SmartStack items={cards(wide)} label="Journey" className="ss--journey" apiRef={api} onChange={setIndex} />
        </div>
      </div>
    </section>
  );
};

export default Journey;
