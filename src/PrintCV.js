import { Mail, MapPin, Phone } from 'lucide-react';
import CV from './data';
import { GithubIcon, LinkedinIcon } from './icons';

// One-page A4 layout, shown only when printing / saving as PDF.
const jobs = CV.journey.filter((j) => j.kind === 'Work' || j.kind === 'Internship').reverse();
const volunteering = CV.journey.filter((j) => j.kind === 'Volunteering').reverse();
const education = CV.journey.filter((j) => j.kind === 'Education');
const certs = CV.journey.filter((j) => j.kind === 'Certification');

const PrintCV = () => {
  const c = CV.contact;
  return (
    <div className="print-cv" aria-hidden="true">
      <aside className="p-side">
        <div className="p-mono">{CV.initials}</div>
        <div className="p-role">{CV.title}</div>

        <div className="p-block">
          <p className="p-side-h">Contact</p>
          <p className="p-contact"><Mail size={11} /> {c.email}</p>
          <p className="p-contact"><Phone size={11} /> {c.phone}</p>
          <p className="p-contact"><MapPin size={11} /> {c.location}</p>
          <p className="p-contact"><LinkedinIcon size={11} /> {c.linkedin}</p>
          <p className="p-contact"><GithubIcon size={11} /> {c.github}</p>
        </div>

        <div className="p-block">
          <p className="p-side-h">Education</p>
          {education.map((e) => (
            <div key={e.title}>
              <p className="p-edu-deg">{e.title}</p>
              <p className="p-muted">{e.org}</p>
              <p className="p-muted">{e.years}</p>
            </div>
          ))}
        </div>

        <div className="p-block">
          <p className="p-side-h">Skills</p>
          {CV.skills.map((g) => (
            <div key={g.group} className="p-skill-group">
              <p className="p-skill-label">{g.group}</p>
              <p className="p-skill-items">{g.items.join(' · ')}</p>
            </div>
          ))}
        </div>

        <div className="p-block">
          <p className="p-side-h">Languages</p>
          {CV.languages.map((l) => (
            <p key={l.name} className="p-lang"><span>{l.name}</span> <span className="p-muted">{l.short}</span></p>
          ))}
        </div>

        <div className="p-block">
          <p className="p-side-h">Interests</p>
          <p className="p-skill-items">{CV.interests.map((i) => i.name).join(' · ')}</p>
        </div>
      </aside>

      <div className="p-main">
        <h1 className="p-name">{CV.name.first} <strong>{CV.name.last}</strong></h1>
        <p className="p-sub">{CV.subtitle}</p>

        <h2 className="p-h">Profile</h2>
        <p className="p-text">{CV.summary}</p>

        <h2 className="p-h">Work Experience</h2>
        {jobs.map((job) => (
          <div key={job.title} className="p-job">
            <div className="p-job-head">
              <p className="p-job-title">{job.title} <span className="p-muted">— {job.org}{job.place ? `, ${job.place}` : ''}</span></p>
              <span className="p-date">{job.years}</span>
            </div>
            <ul className="p-bullets">
              {job.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}

        <h2 className="p-h">Volunteering</h2>
        {volunteering.map((v) => (
          <div key={v.title} className="p-job">
            <div className="p-job-head">
              <p className="p-job-title">{v.title} <span className="p-muted">— {v.org}</span></p>
              <span className="p-date">{v.years}</span>
            </div>
            <ul className="p-bullets">
              {v.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}

        <h2 className="p-h">Certifications</h2>
        {certs.map((cert) => (
          <div key={cert.title} className="p-job-head">
            <p className="p-job-title">
              {cert.title} <span className="p-muted">— {cert.org}</span>
              <br />
              <a className="p-link" href={cert.link}>{cert.link.replace('https://', '')}</a>
            </p>
            <span className="p-date">{cert.years}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrintCV;
