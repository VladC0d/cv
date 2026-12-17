import { ArrowUpRight } from 'lucide-react';
import CV from '../data';

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

const Projects = () => (
  <section className="projects" id="projects">
    <div className="wrap">
      <p className="eyebrow">Projects</p>
      <h2 className="h2 h2--sm">Things I built.</h2>
      <ol className="project-list">
        {CV.projects.map((p) => (
          <li key={p.title} className="project">
            <div className="project-main">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-text">{p.text}</p>
            </div>
            <p className="project-tech">{p.tech.join(' · ')}</p>
            {p.link ? (
              <a className="text-link project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                {p.linkLabel} <ArrowUpRight size={15} aria-hidden="true" /><NewTab />
              </a>
            ) : <span className="project-link project-link--none">{p.note}</span>}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Projects;
