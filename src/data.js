// All CV content lives here. Edit this file to update the site and the PDF.

const CV = {
  name: { first: 'Vlad-Ioan', last: 'Codreanu' },
  initials: 'VC',
  title: 'Junior Web Developer',
  subtitle: 'React · JavaScript · Salesforce Administrator',
  summary:
    'Junior web developer with a degree in Automatic Control & Computer Science and hands-on React experience from a front-end internship at Pentalog. Certified Salesforce Administrator. My current client-facing role at Generali has sharpened how I listen to needs, explain options clearly and negotiate. Looking for an entry-level role in web development or the Salesforce ecosystem.',
  highlights: [
    { value: 'React', label: 'Front-end internship' },
    { value: 'Salesforce', label: 'Certified Administrator' },
    { value: 'B.Sc.', label: 'Computer Science' },
  ],
  contact: {
    phone: '+40 735 722 314',
    phoneHref: 'tel:+40735722314',
    email: 'codreanu.vladd@gmail.com',
    location: 'Iași, Romania',
    linkedin: 'linkedin.com/in/codreanu-vlad-961126217',
    github: 'github.com/VladC0d',
  },
  education: [
    {
      degree: 'B.Sc. Automatic Control & Computer Science',
      school: 'Gheorghe Asachi Technical University of Iași',
      years: '2019 – 2023',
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
  experience: [
    {
      title: 'Insurance Agent',
      company: 'Generali',
      years: 'Oct 2024 – Present',
      points: [
        'Advise clients on insurance products, explaining coverage options and benefits in plain language.',
        'Assess each client’s needs and recommend suitable coverage.',
        'Negotiate policy terms and build long-term client relationships.',
      ],
    },
    {
      title: 'Front-End Developer Intern (React)',
      company: 'Pentalog',
      years: 'Jun – Sep 2023',
      points: [
        'Implemented features and fixed bugs in a React application.',
        'Took part in team meetings and contributed ideas to technical discussions.',
        'Kept up with React and modern front-end practices.',
      ],
    },
    {
      title: 'Event Volunteer',
      company: 'Afterhills Festival, Iași',
      years: 'Aug – Sep 2019',
      points: [
        'Supported event organization, planning and administrative tasks.',
        'Welcomed visitors and answered questions about the program.',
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
    { icon: 'plane', label: 'Travel' },
    { icon: 'music', label: 'Music' },
    { icon: 'shirt', label: 'Fashion' },
  ],
};

export default CV;
