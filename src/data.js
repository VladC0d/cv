// All CV content lives here, taken from the Europass CV. The landing page and the
// one-page PDF are both built from it. `points` are the short bullets used in the PDF;
// `summary` and `details` are the longer texts shown on the website.

const CV = {
  name: { first: 'Vlad', last: 'Codreanu' },
  initials: 'VC',
  title: 'ICT Engineer',
  subtitle: 'Front-end (React) · Customer service · Salesforce Administrator',
  status: 'Open to new opportunities',
  heroLead:
    'Engineer in Information and Communication Technologies, with a React front-end internship at Pentalog and two years of customer-facing work at Generali and Bolt/Uber.',
  statement: [
    "I'm a customer-focused ICT Engineer with a front-end foundation in React and more than two years of client-facing experience. At Generali I educated clients about their insurance options, analyzed their needs to recommend suitable coverage, negotiated policy terms and premiums, and built long-term relationships. As a Bolt and Uber driver I maintain consistently high customer ratings by building trust, handling feedback calmly and resolving issues quickly and respectfully.",
    "I bring an engineering mindset to working with people: I listen first, adapt in real time and take ownership of the result. During my front-end internship at Pentalog I contributed bug fixes and feature implementations to real React projects and collaborated with cross-functional teams. I'm also a certified Salesforce Administrator (OSF Academy). At Electric Castle I was the primary point of contact for international guests, handling schedules, transport and complaints in several languages under demanding conditions.",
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
        'Used strong interpersonal communication skills to convey information to others.',
        'Helped program leaders with administrative support duties.',
        'Maintained clean facilities to better serve program needs.',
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
      summary: 'Engineering studies in Information and Communication Technologies at the Gheorghe Asachi Technical University of Iași.',
      details: [],
      tags: ['Information and Communication Technologies'],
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
      kind: 'Certification',
      title: 'Salesforce Administrator',
      org: 'OSF Digital — OSF Academy',
      years: 'Jun 2026',
      year: '2026',
      summary: 'Salesforce Administrator program completed at OSF Academy, the training academy of OSF Digital.',
      details: [],
      tags: ['Salesforce', 'CRM'],
    },
  ],

  // Short skill list for the one-page print layout (Ctrl+P).
  skillsPrint: [
    { group: 'Office & tools', items: ['Microsoft Office', 'SAGA C (accounting software)', 'Social media'] },
    { group: 'Systems', items: ['Installing and operating Windows XP, 7, 8 and 10', 'MS Office setup'] },
    { group: 'From experience', items: ['React', 'Customer service', 'Negotiation', 'Teamwork'] },
    { group: 'Driving licence', items: ['Category B'] },
  ],

  // Full skill set on the website: the CV skills plus closely related ones.
  skills: [
    {
      group: 'Front-end', icon: 'code',
      items: ['React', 'JavaScript', 'HTML', 'CSS', 'JSX', 'Responsive design', 'Git & GitHub', 'npm', 'VS Code', 'Chrome DevTools', 'Debugging & bug fixing'],
    },
    {
      group: 'AI tools', icon: 'ai',
      items: ['Claude', 'Claude Code', 'ChatGPT (GPT)', 'Codex', 'Gemini', 'DeepSeek', 'Qwen', 'Ollama (local models)'],
    },
    {
      group: 'CRM & Salesforce', icon: 'cloud',
      items: ['Salesforce Administration', 'Users & permissions', 'Reports & dashboards', 'Data import & cleanup', 'Objects & fields', 'CRM workflows'],
    },
    {
      group: 'Office & productivity', icon: 'file',
      items: ['Microsoft Word', 'Excel', 'PowerPoint', 'Outlook', 'Microsoft Teams', 'Google Docs & Sheets', 'SAGA C (accounting software)', 'Data entry', 'Invoicing'],
    },
    {
      group: 'IT & systems', icon: 'monitor',
      items: ['Windows XP, 7, 8, 10 & 11', 'OS installation & updates', 'Drivers & software setup', 'MS Office installation', 'Basic hardware troubleshooting', 'Printers & peripherals', 'Home network & Wi-Fi setup'],
    },
    // From the self-hosted NAS project (Obsidian: 10 Projects / Personal NAS on Android).
    {
      group: 'Home lab & NAS', icon: 'drive',
      items: ['Self-hosted NAS on Android', 'Linux & Termux', 'Shell scripting (sh/Bash)', 'Magisk root & boot scripts', 'NTFS mounting (ntfs-3g)', 'SELinux troubleshooting', 'Dufs file server', 'Custom web UI (HTML, CSS, JS)', 'Read-only data protection', 'Safe eject & auto-remount'],
    },
    {
      group: 'Networking & remote access', icon: 'network',
      items: ['Tailscale VPN', 'AdGuard Home (DNS over HTTPS)', 'Router admin (TP-Link)', 'Firmware updates', 'DHCP reservation & static IP', 'Wi-Fi channel planning (2.4 / 5 GHz)', 'LAN speed testing'],
    },
    {
      group: 'Android & device tools', icon: 'phone',
      items: ['ADB (USB & Wi-Fi)', 'scrcpy remote control', 'Android debloating', 'PowerShell', 'libimobiledevice (iPhone diagnostics)', 'Hardware fault diagnosis'],
    },
    {
      group: 'Customer & sales', icon: 'handshake',
      items: ['Customer service', 'Client needs analysis', 'Insurance advice', 'Negotiation', 'Relationship building', 'Complaint handling', 'Conflict de-escalation', 'Explaining products simply'],
    },
    {
      group: 'Communication & teamwork', icon: 'users',
      items: ['Teamwork', 'Cross-functional collaboration', 'Multilingual communication', 'Clear communication', 'Adaptability', 'Time management', 'Problem solving', 'Reliability'],
    },
    {
      group: 'Digital & social', icon: 'share',
      items: ['Social media', 'Facebook & Instagram', 'Content posting', 'Online research', 'Zoom & Google Meet'],
    },
    {
      group: 'On the road', icon: 'car',
      items: ['Driving licence B', 'Bolt & Uber driver apps', 'GPS navigation (Waze, Google Maps)', 'Route planning', 'Passenger safety'],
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
  { value: 4, label: 'years of engineering studies' },
  { value: CV.clientYears, label: CV.clientYears === 1 ? 'year in customer-facing work' : 'years in customer-facing work' },
  { value: 3, label: 'professional roles' },
  { value: 2, label: 'festivals volunteered' },
  { value: 3, label: 'languages' },
];

export default CV;
