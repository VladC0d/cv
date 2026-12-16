import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

jest.mock('./Lottie', () => () => null);

beforeEach(() => {
  window.location.hash = '';
  window.scrollTo = jest.fn();
});

test('shows the About section first', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();
});

test('hamburger menu opens and navigates to a section', async () => {
  render(<App />);
  const burger = screen.getByRole('button', { name: 'Open menu' });
  await userEvent.click(burger);
  expect(burger).toHaveAttribute('aria-expanded', 'true');

  const nav = screen.getByRole('navigation', { name: 'Sections' });
  await userEvent.click(within(nav).getByRole('button', { name: /Experience/ }));

  expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
  expect(window.location.hash).toBe('#experience');
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('experience entries expand and collapse', async () => {
  window.location.hash = '#experience';
  render(<App />);
  const first = screen.getByRole('button', { name: /Insurance Agent/ });
  expect(first).toHaveAttribute('aria-expanded', 'true');
  await userEvent.click(first);
  expect(first).toHaveAttribute('aria-expanded', 'false');
});
