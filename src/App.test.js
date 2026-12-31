import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import CV from './data';

const atContact = () => window.history.pushState({}, '', '/contact/');
afterEach(() => window.history.pushState({}, '', '/'));

test('renders a single landing page without a hamburger menu', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Vlad/ })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /open menu/i })).not.toBeInTheDocument();
  ['Journey', 'Toolkit'].forEach((t) =>
    expect(screen.getAllByText(t).length).toBeGreaterThan(0));
});

test('every journey entry shows its detailed description', () => {
  render(<App />);
  CV.journey.forEach((entry) => {
    expect(screen.getByText(entry.summary)).toBeInTheDocument();
    entry.details.forEach((d) => expect(screen.getByText(d)).toBeInTheDocument());
  });
});

test('the anatomy section is gone', () => {
  render(<App />);
  expect(screen.queryByText('Anatomy of this CV')).not.toBeInTheDocument();
});

test('content follows the Europass CV', () => {
  render(<App />);
  ['Bolt / Uber', 'Electric Castle Festival', 'Engineer, Information and Communication Technologies'].forEach((t) =>
    expect(screen.getAllByText(new RegExp(t)).length).toBeGreaterThan(0));
});

test('Contact and Contact me open the separate contact page, not a pop-up', () => {
  render(<App />);
  expect(screen.queryByRole('dialog', { hidden: true })).not.toBeInTheDocument();
  expect(document.querySelector('.contact-page')).toBeNull();
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact/');
  expect(screen.getByRole('link', { name: /Contact me/ })).toHaveAttribute('href', '/contact/');
});

test('contact page has email, WhatsApp, GitHub and CV, and links back to the sections', () => {
  atContact();
  render(<App />);
  const page = document.querySelector('.contact-page');
  expect(page).not.toBeNull();
  expect(document.getElementById('journey')).toBeNull();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Vlad Codreanu');
  expect(within(page).queryByRole('link', { name: /LinkedIn/ })).not.toBeInTheDocument();
  expect(within(page).getByRole('link', { name: /^WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/chhod');
  expect(within(page).getByRole('link', { name: /GitHub/ })).toBeInTheDocument();
  expect(within(page).getByRole('link', { name: /codreanu\.vladd@gmail\.com/ })).toHaveAttribute('href', 'mailto:codreanu.vladd@gmail.com');
  expect(screen.getByRole('link', { name: /Back to CV/ })).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: 'Journey' })).toHaveAttribute('href', '/#journey');
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'page');
});

test('name is shown as Vlad Codreanu and the highlights gallery is gone', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('VladCodreanu');
  expect(screen.queryByRole('tablist', { name: 'Highlights' })).not.toBeInTheDocument();
});

test('skills stack moves card by card and loops like a smart stack', async () => {
  render(<App />);
  const stack = document.querySelector('.ss--skills');
  const pos = () => stack.querySelector('.ss-pos').textContent;
  expect(pos()).toBe('1 / 8');
  await userEvent.click(within(stack).getByRole('button', { name: 'Next card' }));
  expect(pos()).toBe('2 / 8');
  within(stack).getByRole('region').focus();
  await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
  expect(pos()).toBe('8 / 8');
});

test('skills stack has labelled tabs; back cards stay findable', async () => {
  render(<App />);
  const stack = document.querySelector('.ss--skills');
  const tabs = within(within(stack).getByRole('list', { name: 'Skills cards' })).getAllByRole('button');
  expect(tabs.map((t) => t.textContent)).toContain('CRM & Salesforce');
  // every card but the front one is hidden until found by find-in-page
  expect(stack.querySelectorAll('.ss-content[hidden="until-found"]').length).toBe(7);
  await userEvent.click(within(stack).getByRole('button', { name: 'CRM & Salesforce' }));
  expect(stack.querySelector('.ss-pos').textContent).toBe('2 / 8');
  expect(stack.querySelectorAll('.ss-content')[1]).not.toHaveAttribute('hidden');
});

test('journey stack stops at both ends', async () => {
  render(<App />);
  const stack = document.querySelector('.ss--journey');
  expect(within(stack).getByRole('button', { name: 'Previous card' })).toBeDisabled();
  const cal = screen.getByRole('group', { name: 'Year' });
  for (let i = 0; i < 5; i += 1) await userEvent.click(within(cal).getByRole('button', { name: 'Older year' }));
  expect(stack.querySelector('.ss-pos').textContent).toBe('6 / 6');
  expect(within(cal).getByRole('button', { name: 'Older year' })).toBeDisabled();
  expect(within(stack).getByRole('button', { name: 'Next card' })).toBeDisabled();
});

test('wall calendar above the journey stack follows the cards, one page per year', async () => {
  render(<App />);
  const cal = screen.getByRole('group', { name: 'Year' });
  const page = () => cal.querySelector('.calendar-slot').textContent;
  expect(page()).toMatch(/^Work2026to Present$/);
  expect(within(cal).getByRole('button', { name: 'Newer year' })).toBeDisabled();
  // calendar drives the stack
  for (let i = 0; i < 3; i += 1) await userEvent.click(within(cal).getByRole('button', { name: 'Older year' }));
  expect(document.querySelector('.ss--journey .ss-pos').textContent).toBe('4 / 6');
  expect(page()).toMatch(/2023/);
  // and the stack drives the calendar
  await userEvent.click(within(document.querySelector('.ss--journey')).getByRole('button', { name: 'Previous card' }));
  expect(page()).toMatch(/^Work2024to 2026$/);
  expect(cal.querySelector('[aria-live]').textContent).toBe('Year: 2024–2026');
});

test('old strengths section and react internship label are gone', () => {
  render(<App />);
  expect(document.querySelector('.strengths, .schematic')).toBeNull();
  expect(screen.queryByText('React (internship)')).not.toBeInTheDocument();
});

test('hero has no 3D sheet', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.sheet')).toBeNull();
});

test('Download CV buttons serve the PDF built from the site', () => {
  const { unmount } = render(<App />);
  const landing = screen.getAllByRole('link', { name: /Download CV/ });
  expect(landing.length).toBe(2);
  unmount();
  atContact();
  render(<App />);
  const links = [...landing, ...screen.getAllByRole('link', { name: /Download CV/ })];
  expect(links.length).toBe(4);
  links.forEach((a) => {
    expect(a).toHaveAttribute('href', expect.stringMatching(/Vlad-Codreanu-CV\.pdf$/));
    expect(a).toHaveAttribute('download', 'Vlad-Codreanu-CV.pdf');
  });
});

test('copy email is an icon button that turns into a checkmark', async () => {
  Object.assign(navigator, { clipboard: { writeText: jest.fn().mockResolvedValue() } });
  atContact();
  render(<App />);
  const btn = screen.getByRole('button', { name: 'Copy email' });
  expect(btn).not.toHaveTextContent('Copy email');
  await userEvent.click(btn);
  expect(navigator.clipboard.writeText).toHaveBeenCalledWith('codreanu.vladd@gmail.com');
  await waitFor(() => expect(btn).toHaveAccessibleName('Email copied'));
  expect(btn).toHaveClass('is-copied');
});

test('statement from the CV, no public certificate link, new contact line', () => {
  render(<App />);
  expect(screen.queryByText(/View certificate/)).not.toBeInTheDocument();
  expect(document.querySelector('a[href*="certificate.osf.digital"]')).toBeNull();
  expect(screen.queryByText(/Based in Iași, Romania\. Send me/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Have a role in mind\?/)).not.toBeInTheDocument(); // lives on /contact/ now
  expect(document.querySelector('.story-photo img')).not.toBeNull();
  expect(document.querySelector('.story-text').textContent).toMatch(/hands-on problem solver who stays calm under pressure/);
});

test('skills stack is trimmed and starts with the target role', () => {
  render(<App />);
  const heads = Array.from(document.querySelectorAll('.ss--skills .ss-head')).map((h) => h.textContent.trim());
  expect(heads.slice(0, 4)).toEqual(['Front-end', 'CRM & Salesforce', 'Customer & sales', 'AI tools']);
  expect(heads.length).toBe(8);
  ['Passenger safety', 'Windows XP, 7, 8, 10 & 11', 'Facebook & Instagram'].forEach((t) => expect(screen.queryByText(t)).not.toBeInTheDocument());
});

test('numbers line above the stack shows studies, customer service years and satisfied customers only', () => {
  render(<App />);
  const card = document.querySelector('.num-line');
  expect(card.closest('.ss-deck')).toBeNull();
  expect(card).toHaveTextContent('4year engineering degree');
  expect(card).toHaveTextContent(/\+\d+years? in customer service work/);
  expect(card).toHaveTextContent('+75satisfied customers');
  ['festivals', 'languages', 'professional roles'].forEach((t) => expect(card).not.toHaveTextContent(t));
});

test('internships get their own stack; projects section is hidden for now', () => {
  render(<App />);
  expect(document.getElementById('projects')).toBeNull();
  expect(screen.getByRole('heading', { name: 'Internships' })).toBeInTheDocument();
  const intern = document.querySelector('.ss--intern');
  expect(intern.querySelector('.ss-pos').textContent).toBe('1 / 2');
  const titles = Array.from(intern.querySelectorAll('.scene-title')).map((h) => h.textContent);
  expect(titles).toEqual(['Salesforce Administrator', 'Front-end Internship (React)']);
  expect(document.querySelector('.journey-cal .calendar-slot').textContent).toMatch(/2026/);
});
