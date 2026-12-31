// All CV content lives here, taken from the Europass CV. The landing page and the
// one-page PDF are both built from it. `points` are the short bullets used in the PDF;
// `summary` and `details` are the longer texts shown on the website.

const CV = {
  name: { first: 'Vlad', last: 'Codreanu' },
  initials: 'VC',
  title: 'Tech Generalist',
  status: 'Open to new opportunities',
  heroLead:
    'ICT engineer from Iași with a React internship at Pentalog, Salesforce Administrator training at OSF Academy, a self-hosted NAS I built and run, and over two years of client-facing work at Generali and Bolt/Uber.',
  // Who to hire him as, in one line (hero).
  role: 'Tech Generalist · Salesforce Administrator',
  statement: [
    "A hands-on problem solver who stays calm under pressure. I listen first, explain things clearly and take responsibility for the result. I work well in a team, learn new things fast and pay attention to the small details that make people feel looked after.",
  ],
  summary:
    'Responsible and motivated, with a strong focus on efficiency and collaboration. I adapt easily to new environments, communicate clearly, and take ownership of my responsibilities to achieve consistent results.',
  contact: {
    phone: '+40 735 722 314',
    phoneHref: 'tel:+40735722314',
    whatsapp: 'chhod', // WhatsApp username
    email: 'codreanu.vladd@gmail.com',
    location: 'Iași, Romania',
    linkedin: 'linkedin.com/in/codreanu-vlad-961126217',
    github: 'github.com/VladC0d',
  },

  // Chronological, oldest first: the page reads as a journey up to today.
  journey: [
    {
      kind: 'Volunteering',
      title: 'Helper with organization and planning',
      org: 'Afterhills Festival',
      place: 'Iași',
      years: '23 Aug – 1 Sep 2019',
      year: '2019',
      summary: 'Volunteer at Afterhills, helping the program team with organization and planning.',
      details: [
        'Greeted visitors and answered questions about the program, requirements and opportunities.',
        'Explained program information clearly to visitors.',
        'Helped program leaders with administrative support duties.',
      ],
      tags: ['Organization', 'Communication', 'Administrative support'],
      points: ['Greeted visitors, answered questions and helped program leaders with administrative support.'],
    },
    {
      kind: 'Education',
      title: 'Engineer, Information and Communication Technologies',
      org: 'Gheorghe Asachi Technical University of Iași',
      place: 'Iași',
      years: 'Oct 2021 – Jul 2025',
      year: '2021–2025',
      summary: 'Four-year engineering degree in Iași, from October 2021 to July 2025.',
      details: [],
      tags: ['Engineering', 'ICT'],
      link: 'https://ac.tuiasi.ro',
      linkLabel: 'ac.tuiasi.ro',
    },
    {
      kind: 'Internship',
      title: 'Front-end Internship (React)',
      org: 'Pentalog',
      place: 'Iași',
      years: '19 Jun – 15 Sep 2023',
      year: '2023',
      summary: 'Front-end internship in React, working on real projects inside Pentalog’s team in Iași.',
      details: [
        'Actively participated in team meetings, contributing ideas and insights to discussions, and collaborated with cross-functional teams to improve project understanding and keep a positive, inclusive work environment.',
        'Made substantive contributions to real projects, including bug fixes and feature implementations, applying theoretical knowledge to real-world scenarios.',
        'Kept up to date with React and front-end development trends by attending webinars and exploring emerging technologies.',
      ],
      tags: ['React', 'Front-end', 'Teamwork', 'Bug fixes', 'Features'],
      points: [
        'Contributed bug fixes and feature implementations to real React projects.',
        'Took part in team meetings and collaborated with cross-functional teams.',
        'Kept up with React and front-end trends through webinars and new technologies.',
      ],
    },
    {
      kind: 'Volunteering',
      title: 'Event Operations & Guest Experience',
      org: 'Electric Castle Festival',
      years: '19 – 23 Jul 2023',
      year: '2023',
      summary: 'Volunteer at Electric Castle, the primary point of contact for international festival-goers.',
      details: [
        'Acted as the primary point of contact for international festival-goers, giving real-time information on scheduling, transportation and amenities.',
        'Used multilingual communication to assist guests from various countries and resolve complaints and lost-and-found queries.',
        'Kept a positive brand image for the festival under demanding conditions, contributing to a high guest satisfaction rating.',
      ],
      tags: ['Guest experience', 'Multilingual communication', 'Problem solving'],
      points: ['Point of contact for international guests: schedules, transport, complaints and lost-and-found.'],
    },
    {
      kind: 'Work',
      title: 'Insurance Agent',
      org: 'Generali',
      place: 'Iași',
      years: 'Oct 2024 – Jul 2026',
      year: '2024–2026',
      summary: 'Insurance agent at Generali in Iași, advising private clients from the first conversation to the policy.',
      details: [
        'Educated clients about different insurance options and benefits.',
        'Analyzed customer needs to recommend suitable coverage.',
        'Negotiated policy terms and premiums with insurance providers.',
        'Built long-term relationships to ensure client satisfaction.',
      ],
      tags: ['Client education', 'Needs analysis', 'Negotiation', 'Relationships'],
      points: [
        'Educated clients about insurance options and analyzed their needs to recommend coverage.',
        'Negotiated policy terms and premiums; built long-term client relationships.',
      ],
    },
    {
      kind: 'Work',
      title: 'Driver',
      org: 'Bolt / Uber',
      place: 'Iași',
      years: 'Nov 2025 – Present',
      year: '2025–Present',
      summary: 'Ride-hailing driver for Bolt and Uber in Iași, focused on safe, comfortable trips and good service.',
      details: [
        'Delivered high-quality customer service to a diverse range of clients, staying professional, clear and friendly at all times.',
        'Managed client needs in real time by adapting routes, schedules and communication to ensure safe, efficient and comfortable trips.',
        'Maintained consistently high customer ratings by building trust, handling feedback calmly and resolving issues quickly and respectfully.',
      ],
      tags: ['Customer service', 'Adaptability', 'Reliability'],
      points: [
        'Delivered professional, friendly service to a diverse range of clients.',
        'Adapted routes, schedules and communication in real time; kept consistently high ratings.',
      ],
    },
    {
      kind: 'Work',
      title: 'Web Designer',
      org: 'Freelance',
      place: 'Iași',
      years: 'Feb 2026 – Present',
      year: '2026–Present',
      summary: 'Freelance web designer, building clear, modern websites that work well on phones and computers.',
      details: [
        'Designed and built responsive websites from first idea to launch, turning each client’s needs into clear layouts that work on any screen.',
        'Built sites with modern tools such as React, Vite and Tailwind CSS, published them online and kept them updated after launch.',
        'Worked directly with clients to gather content, explain options in plain words and adjust the design quickly based on their feedback.',
      ],
      tags: ['Web design', 'Responsive design', 'React', 'Client communication'],
      points: [
        'Designed and built responsive websites from idea to launch, based on each client’s needs.',
        'Built sites with React, Vite and Tailwind CSS; published them and kept them up to date.',
        'Worked directly with clients on content, explained options clearly and adjusted designs to their feedback.',
      ],
    },
    {
      kind: 'Training',
      title: 'Salesforce Administrator',
      org: 'OSF Digital — OSF Academy',
      years: 'Jun 2026',
      year: '2026',
      summary: 'Salesforce Administrator program at OSF Academy, five weeks of online training run by OSF Digital.',
      details: [
        'Worked through the Data and User Management module, setting up users, roles, profiles and permission sets, and importing and cleaning data so every team sees exactly the records it needs.',
        'Customized and automated the platform with custom objects, fields, page layouts and Flows, applying admin best practices to real business scenarios.',
        'Built reports and dashboards that turn CRM data into clear insights, and completed a dedicated soft skills week, with support from Academy mentors.',
      ],
      tags: ['Salesforce', 'CRM', 'Users & permissions', 'Flows', 'Reports & dashboards'],
    },
  ],

  projects: [
    {
      title: 'This CV site',
      text: 'A one-page CV built with React and GSAP: scroll animations, swipeable iPhone-style card stacks, a contact panel and a print layout.',
      tech: ['React', 'GSAP', 'CSS', 'GitHub Pages'],
      link: 'https://github.com/VladC0d/cv',
      linkLabel: 'Source on GitHub',
    },
    {
      title: 'Personal NAS on Android',
      text: 'Turned a rooted Galaxy A6 into an always-on file server for an external hard drive: read-only protection for the archive, a custom web interface with photo grid and music player, and private remote access over Tailscale.',
      tech: ['Termux', 'Shell scripting', 'Dufs', 'Tailscale', 'AdGuard Home'],
      note: 'Home project',
    },
  ],

  // Short skill list for the one-page print layout (Ctrl+P).
  skillsPrint: [
    { group: 'Front-end', items: ['React', 'JavaScript', 'HTML', 'CSS', 'Git & GitHub', 'Responsive design'] },
    { group: 'CRM', items: ['Salesforce Administration', 'Reports & dashboards', 'Users & permissions'] },
    { group: 'Customer & sales', items: ['Customer service', 'Needs analysis', 'Negotiation', 'Complaint handling'] },
    { group: 'AI tools', items: ['Claude', 'Claude Code', 'ChatGPT', 'Codex', 'Gemini', 'Ollama'] },
    { group: 'Home lab', items: ['Linux & Termux', 'Shell scripting', 'Tailscale', 'Self-hosted NAS'] },
    { group: 'Office & IT', items: ['Microsoft Office', 'Google Workspace', 'SAGA C', 'Windows setup'] },
    { group: 'Driving licence', items: ['Category B'] },
  ],

  // Full skill set on the website: the CV skills plus closely related ones.
  skills: [
    {
      group: 'Front-end', icon: 'code',
      items: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive design', 'Git & GitHub', 'npm', 'VS Code', 'Chrome DevTools', 'Debugging & bug fixing'],
    },
    {
      group: 'CRM & Salesforce', icon: 'cloud',
      items: ['Salesforce Administration', 'Users & permissions', 'Reports & dashboards', 'Data import & cleanup', 'Objects & fields'],
    },
    {
      group: 'Customer & sales', icon: 'handshake',
      items: ['Customer service', 'Client needs analysis', 'Insurance advice', 'Negotiation', 'Relationship building', 'Complaint handling', 'Multilingual communication', 'Teamwork'],
    },
    {
      group: 'AI tools', icon: 'ai',
      items: ['Claude', 'Claude Code', 'ChatGPT (GPT)', 'Codex', 'Gemini', 'DeepSeek', 'Qwen', 'Ollama (local models)'],
    },
    // From the self-hosted NAS project (Obsidian: 10 Projects / Personal NAS on Android).
    {
      group: 'Home lab & networking', icon: 'drive',
      items: ['Linux & Termux', 'Shell scripting', 'Self-hosted file server (Dufs)', 'Tailscale VPN', 'AdGuard Home (DNS)', 'Router & DHCP setup', 'ADB & scrcpy'],
    },
    {
      group: 'Office & IT', icon: 'file',
      items: ['Word', 'Excel', 'PowerPoint', 'Outlook', 'Microsoft Teams', 'Google Docs & Sheets', 'SAGA C (accounting)', 'Windows 7–11 setup', 'Hardware troubleshooting'],
    },
  ],
  languages: [
    { name: 'Romanian', level: 'Mother tongue', short: 'Native' },
    { name: 'English', level: 'Listening C1 · Reading C1 · Writing B1 · Speaking B2', short: 'C1 / B2 / B1' },
    { name: 'Spanish', level: 'Listening A2 · Reading A1 · Writing A1 · Speaking A1', short: 'A2 / A1' },
  ],
  interests: [
    { name: 'People', text: 'I enjoy working with people and collaborating in teams. I value responsibility, clear communication and mutual respect.' },
    { name: 'Language learning', text: 'A way to challenge myself and understand different cultures; it improves my communication and keeps me engaged.' },
    { name: 'Gym & fitness', text: 'I train regularly to stay disciplined and focused, manage stress and keep a healthy routine.' },
    { name: 'Photography', text: 'It makes me slow down and notice details: capturing moments, perspectives and small stories.' },
  ],
};

// Customer-facing since Oct 2024 (Generali, then Bolt/Uber), in whole years.
const now = new Date();
const months = (now.getFullYear() - 2024) * 12 + now.getMonth() - 9;
CV.clientYears = Math.max(1, Math.floor(months / 12));

CV.numbers = [
  { value: 4, label: 'year engineering degree' },
  { prefix: '+', value: CV.clientYears, label: CV.clientYears === 1 ? 'year in customer service work' : 'years in customer service work' },
  { prefix: '+', value: 75, label: 'satisfied customers' },
];

export default CV;
