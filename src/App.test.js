import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import CV from './data';

test('renders a single landing page without a hamburger menu', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Vlad/ })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /open menu/i })).not.toBeInTheDocument();
  ['Journey', 'Skills & numbers'].forEach((t) =>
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

test('contact shows email, WhatsApp username and GitHub only', () => {
  render(<App />);
  expect(screen.queryByText('the next role?')).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /LinkedIn/ })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /735/ })).not.toBeInTheDocument();
  expect(screen.getByText(/WhatsApp: chhod/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /GitHub/ })).toBeInTheDocument();
});

test('name is shown as Vlad Codreanu and the highlights gallery is gone', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('VladCodreanu');
  expect(screen.queryByRole('tablist', { name: 'Highlights' })).not.toBeInTheDocument();
});

test('skills stack moves between cards like a smart stack', async () => {
  render(<App />);
  const stack = screen.getByRole('region', { name: /card 1 of 5/ });
  expect(screen.getByRole('button', { name: 'Previous card' })).toBeDisabled();
  await userEvent.click(screen.getByRole('button', { name: 'Next card' }));
  expect(stack).toHaveAccessibleName(/card 2 of 5/);
  stack.focus();
  await userEvent.keyboard('{ArrowDown}');
  expect(stack).toHaveAccessibleName(/card 3 of 5/);
});

test('hero has no 3D sheet', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.sheet')).toBeNull();
});
