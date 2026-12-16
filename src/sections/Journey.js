import { Award, Briefcase, ExternalLink, GraduationCap, Laptop, Users } from 'lucide-react';
import CV from '../data';

const KIND_ICON = { Work: Briefcase, Internship: Laptop, Education: GraduationCap, Certification: Award, Volunteering: Users };
// Where the three pins sit on each scene's picture (percent of width / height).
const PIN_POS = [[20, 28], [62, 40], [32, 55]];

const Journey = () => (
  <section className="journey" id="journey">
    <div className="journey-pin">
      <div className="wrap journey-head">
        <div>
          <p className="eyebrow">Journey</p>
          <h2 className="h2">From 2019 <span className="soft">to today.</span></h2>
        </div>
        <ol className="journey-progress" aria-hidden="true">
          {CV.journey.map((s) => (
            <li key={s.title}><span>{s.year}</span><i><b /></i></li>
          ))}
        </ol>
      </div>

      <div className="wrap scenes">
        {CV.journey.map((s, i) => {
          const Icon = KIND_ICON[s.kind];
          return (
            <article key={s.title} className={`scene scene--${i}`}>
              <div className="scene-media">
                <div className="scene-img">
                  <span className="scene-year">{s.year}</span>
                  <span className="scene-icon"><Icon size={34} strokeWidth={1.6} /></span>
                  <span className="scene-org">{s.org}</span>
                  {s.pins.map((label, k) => (
                    <span key={label} className="pin" style={{ left: `${PIN_POS[k][0]}%`, top: `${PIN_POS[k][1]}%` }}>
                      <span className="pin-ping" />
                      <span className="pin-dot">{k + 1}</span>
                      <span className="pin-label">{label}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="scene-copy">
                <p className="scene-kind"><span>{s.kind}</span> {s.years}</p>
                <h3 className="scene-title">{s.title}</h3>
                <p className="scene-org-line">{s.org}</p>
                <p className="scene-summary">{s.summary}</p>
                <ul className="scene-details">
                  {s.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <ul className="tags">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {s.link && (
                  <a className="text-link" href={s.link} target="_blank" rel="noopener noreferrer">
                    View certificate <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Journey;
