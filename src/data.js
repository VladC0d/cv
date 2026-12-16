// All CV content lives here. The landing page and the one-page PDF are both built from it.
// `points` are the short bullets used in the PDF; `summary` and `details` are the longer
// texts shown on the website.

const CV = {
  name: { first: 'Vlad-Ioan', last: 'Codreanu' },
  initials: 'VC',
  title: 'Junior Web Developer',
  subtitle: 'React · JavaScript · Salesforce Administrator',
  status: 'Open to entry-level roles',
  heroLead:
    'Front-end developer with a Computer Science degree, React experience and a Salesforce Administrator certification, plus two years of working face to face with clients.',
  statement:
    'I build interfaces in React, I speak Salesforce, and I know how to talk to the people who use what we build. Two years with clients at Generali taught me to listen first, explain clearly and follow through. I am reliable, I finish what I start, and I want a team where I can ship useful things and keep learning.',
  summary:
    'Junior web developer with a degree in Automatic Control & Computer Science and hands-on React experience from a front-end internship at Pentalog. Certified Salesforce Administrator. My current client-facing role at Generali has sharpened how I listen to needs, explain options clearly and negotiate. Looking for an entry-level role in web development or the Salesforce ecosystem.',
  contact: {
    phone: '+40 735 722 314',
    phoneHref: 'tel:+40735722314',
    email: 'codreanu.vladd@gmail.com',
    location: 'Iași, Romania',
    linkedin: 'linkedin.com/in/codreanu-vlad-961126217',
    github: 'github.com/VladC0d',
  },

  // Chronological, oldest first: the page reads as a journey up to today.
  journey: [
    {
      kind: 'Volunteering',
      title: 'Event Volunteer',
      org: 'Afterhills Festival, Iași',
      years: 'Aug – Sep 2019',
      year: '2019',
      summary:
        'Volunteer at Afterhills, the music and arts festival in Iași. My first experience of working in an organizing team, under real deadlines and with a lot of people around.',
      details: [
        'Helped the organizers with planning, logistics and administrative tasks before and during the festival.',
        'Welcomed visitors, answered questions about the program and pointed people in the right direction.',
        'Stayed calm and helpful in a busy, fast-moving environment with large crowds.',
        'Worked in shifts alongside other volunteers, where showing up on time mattered to the whole team.',
      ],
      pins: ['Organization', 'Visitors', 'Teamwork'],
      tags: ['Organization', 'Communication', 'Reliability'],
      points: [
        'Supported event organization, planning and administrative tasks.',
        'Welcomed visitors and answered questions about the program.',
      ],
    },
    {
      kind: 'Education',
      title: 'B.Sc. Automatic Control & Computer Science',
      org: 'Gheorghe Asachi Technical University of Iași',
      years: '2019 – 2023',
      year: '2019–23',
      summary:
        'Four-year engineering degree at the Faculty of Automatic Control and Computer Engineering, combining software with control systems and a solid base in mathematics.',
      details: [
        'Programming in C and C++: algorithms, data structures and object-oriented design.',
        'Control systems, signals and modelling in Matlab.',
        'Computer architecture, operating systems, databases and computer networks.',
        'An engineering way of working: break a problem down, test it, then improve it.',
      ],
      pins: ['C++', 'Matlab', 'Systems'],
      tags: ['C++', 'Matlab', 'Algorithms', 'Engineering'],
    },
    {
      kind: 'Internship',
      title: 'Front-End Developer Intern (React)',
      org: 'Pentalog',
      years: 'Jun – Sep 2023',
      year: '2023',
      summary:
        'Summer internship at Pentalog, an international software services company. I worked inside a development team on a React application.',
      details: [
        'Built new interface features as React components and fixed reported bugs.',
        'Turned designs into responsive, reusable parts with JavaScript, HTML and CSS.',
        'Took part in team meetings and planning, and brought ideas to technical discussions.',
        'Learned how a professional team works day to day: tasks, feedback and deadlines.',
        'Kept up with React and modern front-end practices beyond the assigned work.',
      ],
      pins: ['Features', 'Bug fixes', 'Team'],
      tags: ['React', 'JavaScript', 'HTML', 'CSS', 'Teamwork'],
      points: [
        'Implemented features and fixed bugs in a React application.',
        'Took part in team meetings and contributed ideas to technical discussions.',
        'Kept up with React and modern front-end practices.',
      ],
    },
    {
      kind: 'Work',
      title: 'Insurance Agent',
      org: 'Generali',
      years: 'Oct 2024 – Present',
      year: '2024',
      summary:
        'Client-facing role at Generali, one of Europe’s largest insurance groups. I guide private clients from the first conversation to an active policy and remain their contact afterwards.',
      details: [
        'Run one-to-one meetings to understand each client’s situation, priorities and budget before recommending anything.',
        'Explain coverage options, limits and exclusions in plain language, so clients know exactly what they sign.',
        'Prepare offers, negotiate terms and handle the paperwork through to an active policy.',
        'Follow up after signing: answer questions, review coverage when life changes and build long-term relationships.',
        'Organize my own schedule and client pipeline and work independently.',
      ],
      pins: ['Listen', 'Explain', 'Follow up'],
      tags: ['Client communication', 'Needs analysis', 'Negotiation', 'Self-organization'],
      points: [
        'Advise clients on insurance products, explaining coverage options and benefits in plain language.',
        'Assess each client’s needs and recommend suitable coverage.',
        'Negotiate policy terms and build long-term client relationships.',
      ],
    },
    {
      kind: 'Certification',
      title: 'Salesforce Administrator',
      org: 'OSF Digital — OSF Academy',
      years: 'Jun 2026',
      year: '2026',
      link: 'https://certificate.osf.digital/71177',
      summary:
        'Salesforce Administrator program at OSF Academy, the training academy of Salesforce partner OSF Digital. It connects my client experience with the platform companies use to manage it.',
      details: [
        'Org setup and data model: standard and custom objects, fields and relationships.',
        'Users and security: profiles, permission sets, roles and sharing rules.',
        'Automation with Flow, validation rules and approval processes.',
        'Reports and dashboards that turn CRM data into decisions.',
      ],
      pins: ['Data model', 'Security', 'Automation'],
      tags: ['Salesforce', 'CRM', 'Flow', 'Reports'],
    },
  ],

  skills: [
    { group: 'Front-end', items: ['JavaScript', 'React', 'HTML', 'CSS'] },
    { group: 'CRM', items: ['Salesforce Administration'] },
    { group: 'Other', items: ['C++', 'Matlab'] },
    { group: 'Soft skills', items: ['Communication', 'Needs analysis', 'Negotiation', 'Teamwork'] },
  ],
  languages: [
    { name: 'Romanian', level: 'Native' },
    { name: 'English', level: 'C1 · Advanced' },
  ],
  interests: ['Travel', 'Music', 'Fashion'],

  strengths: [
    { title: 'Front-end craft', text: 'React, JavaScript, HTML and CSS. I turn a design into components that are clean, responsive and reusable.' },
    { title: 'CRM know-how', text: 'Certified Salesforce Administrator: data model, security, Flow automation, reports and dashboards.' },
    { title: 'Client empathy', text: 'Two years translating what people need into clear options. I know the user is a real person.' },
    { title: 'Engineering mindset', text: 'A Computer Science degree taught me to break problems down, test assumptions and improve step by step.' },
    { title: 'Reliability', text: 'I show up, I communicate early when something is blocked, and I finish what I start.' },
  ],
};

// "Since Oct 2024" in whole years, so the number stays true over time.
const months = (new Date().getFullYear() - 2024) * 12 + new Date().getMonth() - 9;
CV.clientYears = Math.max(1, Math.floor(months / 12));

CV.numbers = [
  { value: 4, label: 'years of engineering study' },
  { value: CV.clientYears, label: CV.clientYears === 1 ? 'year working with clients' : 'years working with clients' },
  { value: 3, label: 'professional roles' },
  { value: 7, label: 'technical skills' },
  { value: 2, label: 'languages' },
  { value: 1, label: 'Salesforce certification' },
];

export default CV;
