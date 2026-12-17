import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import CV from './data';

test('renders a single landing page without a hamburger menu', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Vlad-Ioan/ })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /open menu/i })).not.toBeInTheDocument();
  ['Journey', 'Skills & numbers', 'Highlights'].forEach((t) =>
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

test('highlights tabs switch and the lightbox opens and closes', async () => {
  render(<App />);
  const tabs = screen.getByRole('tablist', { name: 'Highlights' });
  await userEvent.click(within(tabs).getByRole('tab', { name: 'Degree' }));
  expect(within(tabs).getByRole('tab', { name: 'Degree' })).toHaveAttribute('aria-selected', 'true');
  await userEvent.click(screen.getByRole('button', { name: 'View larger' }));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
