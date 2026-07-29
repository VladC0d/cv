import React, { useEffect } from 'react';
import photoSrc from './photo.jpeg';

const CV = {
  name: { first: 'Vlad-Ioan', last: 'Codreanu' },
  title: 'Growth-focused',
  summary: `I am a responsible and motivated individual with a strong focus on efficiency and collaboration. I adapt easily to new environments, communicate clearly, and take ownership of my responsibilities to achieve consistent results.`,
  contact: {
    phone: '(+40) 735 722 314',
    email: 'codreanu.vladd@gmail.com',
    location: 'Iași, Romania',
    linkedin: 'linkedin.com/in/codreanu-vlad-961126217',
    github: 'github.com/VladC0d',
  },
  education: [
    {
      degree: 'Engineer — Information & Communication Technologies',
      school: 'Gheorghe Asachi Technical University',
      years: 'Graduated',
    },
  ],
  skills: [
    'JavaScript', 'HTML', 'CSS', 'C++', 'Matlab',
    'Communication', 'Teamwork', 'Adaptability', 'Customer Service', 'Problem Solving', 'Fast Learner',
  ],
  digitalSkills: ['Social Media', 'Microsoft Office', 'SAGA C', 'Windows OS', 'Driving Licence B'],
  languages: ['Romanian — Native', 'English — C1', 'Spanish — A2'],
  experience: [
    {
      title: 'Driver',
      company: 'Bolt / Uber',
      years: 'Nov 2025 – Current',
      points: [
        'Delivered high-quality customer service maintaining professionalism, clear communication, and a friendly attitude at all times.',
        'Managed client needs in real time by adapting routes, schedules, and communication to ensure safe, efficient, and comfortable trips.',
        'Maintained consistently high customer ratings by building trust, handling feedback calmly, and resolving issues quickly.',
      ],
    },
    {
      title: 'Insurance Agent',
      company: 'Generali',
      years: 'Oct 2024 – Current',
      points: [
        'Educating clients about different insurance options and benefits.',
        'Analyzing customer needs to recommend suitable coverage.',
        'Negotiating policy terms and premiums with insurance providers.',
        'Building long-term relationships to ensure client satisfaction.',
      ],
    },
    {
      title: 'Front End Internship (React)',
      company: 'Pentalog',
      years: 'Jun – Sep 2023',
      points: [
        'Actively participated in team meetings, contributing ideas and insights to discussions.',
        'Made substantive contributions to actual projects, including bug fixes and feature implementations.',
        'Maintained up-to-date knowledge of React and front-end development trends.',
      ],
    },
  ],
  volunteering: [
    {
      title: 'Event Operations & Guest Experience',
      company: 'Electric Castle',
      years: 'Jul 2023',
      points: [
        'Acted as primary point of contact for international festival-goers, providing real-time information on scheduling, transportation, and amenities.',
        'Demonstrated multilingual communication skills by assisting guests from various countries and resolving complaints.',
        'Maintained a positive brand image under demanding conditions, contributing to a high guest satisfaction rating.',
      ],
    },
    {
      title: 'Helper with Organization & Planning',
      company: 'Afterhills Iași',
      years: 'Aug – Sep 2019',
      points: [
        'Greeted visitors and answered questions about program, requirements and opportunities.',
        'Used strong interpersonal communication skills to convey information to others.',
        'Helped program leaders with administrative support duties.',
      ],
    },
  ],
  certifications: [
    {
      name: 'Salesforce Administrator',
      issuer: 'OSF Digital — OSF Academy',
      date: 'Jun 2026',
      link: 'https://certificate.osf.digital/71177',
    },
  ],
  interests: [
    { icon: '👥', label: 'People' },
    { icon: '🗣️', label: 'Languages' },
    { icon: '💪', label: 'Gym' },
    { icon: '📷', label: 'Photography' },
  ],
};

const App = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
  <div className="page-bg">
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      body {
        font-family: 'Inter', sans-serif;
        background: #0D0D0D;
        -webkit-font-smoothing: antialiased;
      }

      .page-bg {
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding: 40px 20px 60px;
      }

      /* ── CV shell ── */
      .cv {
        display: grid;
        grid-template-columns: 260px 1fr;
        max-width: 880px;
        width: 100%;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 24px 80px rgba(0,0,0,0.7);
      }

      /* ══════════════════════════════
         LEFT SIDEBAR
      ══════════════════════════════ */
      .sidebar {
        background: #141414;
        display: flex;
        flex-direction: column;
      }

      .photo-wrap {
        width: 100%;
        aspect-ratio: 1;
        overflow: hidden;
        flex-shrink: 0;
      }
      .photo-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 65% 70%;
        display: block;
      }

      .role-badge {
        background: #9CA3AF;
        color: #000;
        text-align: center;
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.14em;
        padding: 9px 16px;
      }

      .sidebar-section {
        padding: 20px 22px;
        border-bottom: 1px solid #222;
      }
      .sidebar-section:last-child { border-bottom: none; }

      .sidebar-heading {
        font-size: 11px;
        font-weight: 700;
        color: #fff;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: 8px;
      }

      .s-accent {
        width: 26px;
        height: 3px;
        background: #9CA3AF;
        border-radius: 2px;
        margin-bottom: 14px;
      }

      /* Education */
      .edu-entry { margin-bottom: 14px; }
      .edu-entry:last-child { margin-bottom: 0; }
      .edu-degree {
        font-size: 11px;
        font-weight: 700;
        color: #fff;
        text-transform: uppercase;
        line-height: 1.4;
        margin-bottom: 3px;
      }
      .edu-school {
        font-size: 10px;
        color: #8E8E93;
        margin-bottom: 2px;
      }
      .edu-years { font-size: 10px; color: #666; }

      /* Skills tags */
      .skill-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .skill-tag {
        font-size: 9px;
        font-weight: 600;
        color: #EBEBF5;
        background: #2C2C2E;
        border-radius: 3px;
        padding: 3px 7px;
        letter-spacing: 0.03em;
      }

      /* Languages */
      .lang-item {
        font-size: 11px;
        color: #EBEBF5;
        margin-bottom: 6px;
        padding-left: 10px;
        position: relative;
      }
      .lang-item::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #FF0066;
      }
      .lang-item:last-child { margin-bottom: 0; }

      /* Digital Skills */
      .digital-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .digital-tag {
        font-size: 9px;
        font-weight: 600;
        color: #9CA3AF;
        background: rgba(156,163,175,0.12);
        border: 1px solid rgba(156,163,175,0.3);
        border-radius: 3px;
        padding: 3px 7px;
        letter-spacing: 0.03em;
      }

      /* Contact */
      .contact-item {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-bottom: 12px;
      }
      .contact-item:last-child { margin-bottom: 0; }
      .contact-icon-box {
        width: 26px;
        height: 26px;
        background: #9CA3AF;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        flex-shrink: 0;
      }
      .contact-info { display: flex; flex-direction: column; }
      .contact-label {
        font-size: 9px;
        font-weight: 600;
        color: #8E8E93;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 1px;
      }
      .contact-value {
        font-size: 10px;
        color: #EBEBF5;
        word-break: break-all;
        line-height: 1.4;
        text-decoration: none;
      }
      a.contact-value:hover { color: #9CA3AF; }

      /* ══════════════════════════════
         RIGHT CONTENT
      ══════════════════════════════ */
      .content {
        background: #fff;
        padding: 32px 34px 36px;
        display: flex;
        flex-direction: column;
        gap: 22px;
      }

      .content-header { }
      .content-name {
        font-size: 30px;
        font-weight: 300;
        color: #111;
        line-height: 1.1;
        margin-bottom: 8px;
      }
      .content-name strong { font-weight: 800; }
      .content-badge {
        display: inline-block;
        background: #9CA3AF;
        color: #000;
        font-size: 9px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        padding: 4px 10px;
      }

      /* Sections */
      .c-section { }
      .c-heading {
        font-size: 12px;
        font-weight: 700;
        color: #111;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: 6px;
      }
      .c-accent {
        width: 26px;
        height: 3px;
        background: #9CA3AF;
        border-radius: 2px;
        margin-bottom: 12px;
      }

      /* Profile */
      .profile-text {
        font-size: 12px;
        color: #555;
        line-height: 1.75;
      }

      /* Experience */
      .exp-entry { margin-bottom: 14px; }
      .exp-entry:last-child { margin-bottom: 0; }
      .exp-title {
        font-size: 13px;
        font-weight: 700;
        color: #111;
        margin-bottom: 4px;
      }
      .exp-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 6px;
      }
      .exp-date {
        background: #FF0066;
        color: #fff;
        font-size: 9px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 3px;
        letter-spacing: 0.04em;
      }
      .exp-company {
        font-size: 11px;
        color: #888;
      }
      .exp-points {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .exp-points li {
        font-size: 11px;
        color: #555;
        padding-left: 12px;
        position: relative;
        line-height: 1.55;
      }
      .exp-points li::before {
        content: '•';
        position: absolute;
        left: 0;
        color: #FF0066;
      }

      /* Certifications */
      .cert-entry {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .cert-name {
        font-size: 13px;
        font-weight: 700;
        color: #111;
        margin-bottom: 2px;
      }
      .cert-issuer {
        font-size: 11px;
        color: #888;
        margin-bottom: 4px;
      }
      .cert-link {
        font-size: 10px;
        color: #9CA3AF;
        text-decoration: none;
        font-weight: 600;
      }
      .cert-link:hover { text-decoration: underline; }
      .cert-date {
        background: #FF0066;
        color: #fff;
        font-size: 9px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 3px;
        white-space: nowrap;
        flex-shrink: 0;
      }

      /* Interests */
      .interests-row {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
      }
      .interest-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
      }
      .interest-icon {
        font-size: 26px;
        line-height: 1;
      }
      .interest-label {
        font-size: 10px;
        color: #666;
        font-weight: 500;
      }

      /* ── Animations ── */
      @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-28px); }
        to   { opacity: 1; transform: translateX(0); }
      }
      @keyframes slideInRight {
        from { opacity: 0; transform: translateX(28px); }
        to   { opacity: 1; transform: translateX(0); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      /* Page entrance */
      .sidebar { animation: slideInLeft 0.65s cubic-bezier(0.22,1,0.36,1) both; }
      .content { animation: slideInRight 0.65s cubic-bezier(0.22,1,0.36,1) 0.08s both; }

      /* Sidebar children cascade in */
      .sidebar > * { opacity: 0; animation: fadeUp 0.45s ease forwards; }
      .sidebar > *:nth-child(1) { animation-delay: 0.2s; }
      .sidebar > *:nth-child(2) { animation-delay: 0.3s; }
      .sidebar > *:nth-child(3) { animation-delay: 0.4s; }
      .sidebar > *:nth-child(4) { animation-delay: 0.5s; }
      .sidebar > *:nth-child(5) { animation-delay: 0.6s; }
      .sidebar > *:nth-child(6) { animation-delay: 0.7s; }
      .sidebar > *:nth-child(7) { animation-delay: 0.8s; }

      /* Scroll reveal */
      .reveal {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.55s ease, transform 0.55s ease;
      }
      .reveal.visible { opacity: 1; transform: translateY(0); }

      /* Photo zoom on hover */
      .photo-wrap img { transition: transform 0.6s ease; }
      .photo-wrap:hover img { transform: scale(1.05); }

      /* Skill / digital tag hover */
      .skill-tag {
        transition: background 0.2s, transform 0.2s;
        cursor: default;
      }
      .skill-tag:hover { background: #3C3C3E; transform: translateY(-2px); }

      .digital-tag {
        transition: background 0.2s, border-color 0.2s, transform 0.2s;
        cursor: default;
      }
      .digital-tag:hover { background: rgba(156,163,175,0.22); transform: translateY(-2px); }

      /* Interest hover */
      .interest-item { transition: transform 0.25s ease; cursor: default; }
      .interest-item:hover { transform: translateY(-6px); }
      .interest-icon { display: inline-block; transition: transform 0.25s ease; }
      .interest-item:hover .interest-icon { transform: scale(1.2); }

      /* Contact icon bounce */
      .contact-icon-box { transition: transform 0.2s ease; }
      .contact-item:hover .contact-icon-box { transform: scale(1.12) rotate(-4deg); }

      /* Experience entry left-border reveal */
      .exp-entry {
        border-left: 2px solid transparent;
        padding-left: 10px;
        margin-left: -12px;
        transition: border-color 0.3s ease;
      }
      .exp-entry:hover { border-left-color: #FF0066; }

      /* Cert link arrow slide */
      .cert-link { transition: color 0.2s, letter-spacing 0.2s; }
      .cert-link:hover { color: #FF0066; text-decoration: none; letter-spacing: 0.06em; }

      /* ── Responsive ── */
      @media (max-width: 680px) {
        .page-bg { padding: 0; align-items: stretch; }

        .cv {
          grid-template-columns: 1fr;
          border-radius: 0;
          box-shadow: none;
          min-height: 100vh;
        }

        /* Photo: fixed height so portrait and landscape look identical */
        .photo-wrap { aspect-ratio: unset; height: 240px; }

        /* Sidebar: horizontal wrap for sections on mobile */
        .sidebar { display: block; }

        .role-badge {
          font-size: 11px;
          padding: 10px 16px;
        }

        .sidebar-section {
          padding: 16px 18px;
        }

        /* Stack skill/digital tags in rows */
        .skill-tags, .digital-tags { gap: 7px; }
        .skill-tag, .digital-tag { font-size: 10px; padding: 4px 9px; }

        /* Languages inline */
        .lang-item { font-size: 12px; margin-bottom: 7px; }

        /* Contact items */
        .contact-item { margin-bottom: 14px; }
        .contact-icon-box { width: 30px; height: 30px; font-size: 14px; }
        .contact-label { font-size: 10px; }
        .contact-value { font-size: 11px; }

        /* Content area */
        .content { padding: 24px 18px 36px; gap: 20px; }

        .content-name { font-size: 26px; }

        .exp-title { font-size: 14px; }
        .exp-date { font-size: 10px; }
        .exp-company { font-size: 12px; }
        .exp-points li { font-size: 12px; }

        .cert-entry { flex-direction: column; gap: 6px; }
        .cert-date { align-self: flex-start; }
        .cert-name { font-size: 14px; }

        .interests-row { gap: 18px; }
        .interest-icon { font-size: 30px; }
        .interest-label { font-size: 11px; }

        .profile-text { font-size: 13px; }

        .c-heading { font-size: 13px; }
        .sidebar-heading { font-size: 12px; }

        .edu-degree { font-size: 12px; }
        .edu-school { font-size: 11px; }
        .edu-years { font-size: 11px; }
      }

      /* ── Print ── */
      @media print {
        .page-bg { background: #fff; padding: 0; }
        .cv { box-shadow: none; border-radius: 0; }
      }
    `}</style>

    <div className="cv">
      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="photo-wrap">
          <img src={photoSrc} alt={`${CV.name.first} ${CV.name.last}`} />
        </div>

        <div className="role-badge">{CV.title}</div>

        {/* Education */}
        <div className="sidebar-section">
          <p className="sidebar-heading">Education</p>
          <div className="s-accent" />
          {CV.education.map((e, i) => (
            <div key={i} className="edu-entry">
              <p className="edu-degree">{e.degree}</p>
              <p className="edu-school">{e.school}</p>
              <p className="edu-years">{e.years}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="sidebar-section">
          <p className="sidebar-heading">Skills</p>
          <div className="s-accent" />
          <div className="skill-tags">
            {CV.skills.map((s, i) => (
              <span key={i} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="sidebar-section">
          <p className="sidebar-heading">Languages</p>
          <div className="s-accent" />
          {CV.languages.map((l, i) => (
            <p key={i} className="lang-item">{l}</p>
          ))}
        </div>

        {/* Digital Skills */}
        <div className="sidebar-section">
          <p className="sidebar-heading">Digital Skills</p>
          <div className="s-accent" />
          <div className="digital-tags">
            {CV.digitalSkills.map((s, i) => (
              <span key={i} className="digital-tag">{s}</span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="sidebar-section">
          <p className="sidebar-heading">Contact</p>
          <div className="s-accent" />
          <div className="contact-item">
            <div className="contact-icon-box">📞</div>
            <div className="contact-info">
              <span className="contact-label">Phone</span>
              <span className="contact-value">{CV.contact.phone}</span>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon-box">📧</div>
            <div className="contact-info">
              <span className="contact-label">Email</span>
              <a href={`mailto:${CV.contact.email}`} className="contact-value">{CV.contact.email}</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon-box">📍</div>
            <div className="contact-info">
              <span className="contact-label">Location</span>
              <span className="contact-value">{CV.contact.location}</span>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon-box">💼</div>
            <div className="contact-info">
              <span className="contact-label">LinkedIn</span>
              <a href={`https://${CV.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-value">{CV.contact.linkedin}</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon-box">🐙</div>
            <div className="contact-info">
              <span className="contact-label">GitHub</span>
              <a href={`https://${CV.contact.github}`} target="_blank" rel="noopener noreferrer" className="contact-value">{CV.contact.github}</a>
            </div>
          </div>
        </div>
      </aside>

      {/* ── CONTENT ── */}
      <main className="content">
        {/* Name + title */}
        <div className="content-header reveal">
          <h1 className="content-name">
            {CV.name.first} <strong>{CV.name.last}</strong>
          </h1>
          <span className="content-badge">{CV.title}</span>
        </div>

        {/* Profile */}
        <div className="c-section reveal">
          <h2 className="c-heading">Profile</h2>
          <div className="c-accent" />
          <p className="profile-text">{CV.summary}</p>
        </div>

        {/* Work Experience */}
        <div className="c-section reveal">
          <h2 className="c-heading">Work Experience</h2>
          <div className="c-accent" />
          {CV.experience.map((job, i) => (
            <div key={i} className="exp-entry">
              <p className="exp-title">{job.title}</p>
              <div className="exp-meta">
                <span className="exp-date">{job.years}</span>
                <span className="exp-company">{job.company}</span>
              </div>
              <ul className="exp-points">
                {job.points.map((pt, j) => <li key={j}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {/* Volunteering */}
        <div className="c-section reveal">
          <h2 className="c-heading">Volunteering</h2>
          <div className="c-accent" />
          {CV.volunteering.map((v, i) => (
            <div key={i} className="exp-entry">
              <p className="exp-title">{v.title}</p>
              <div className="exp-meta">
                <span className="exp-date">{v.years}</span>
                <span className="exp-company">{v.company}</span>
              </div>
              <ul className="exp-points">
                {v.points.map((pt, j) => <li key={j}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="c-section reveal">
          <h2 className="c-heading">Certifications</h2>
          <div className="c-accent" />
          {CV.certifications.map((cert, i) => (
            <div key={i} className="cert-entry">
              <div>
                <p className="cert-name">{cert.name}</p>
                <p className="cert-issuer">{cert.issuer}</p>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">View certificate →</a>
              </div>
              <span className="cert-date">{cert.date}</span>
            </div>
          ))}
        </div>

        {/* Interests */}
        <div className="c-section reveal">
          <h2 className="c-heading">Interests</h2>
          <div className="c-accent" />
          <div className="interests-row">
            {CV.interests.map((item, i) => (
              <div key={i} className="interest-item">
                <span className="interest-icon">{item.icon}</span>
                <span className="interest-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  </div>
  );
};

export default App;
