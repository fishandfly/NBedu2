import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import { App } from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('starts a route challenge from the cover and can roll the dice', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole('button', { name: '开始挑战路线' }));
  expect(screen.getByRole('heading', { name: '小学学业进阶' })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: '进入小学挑战路线' }));
  expect(screen.getByRole('heading', { name: '小学挑战路线' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '点这里掷骰子' })).toBeInTheDocument();
});

test('clicking the active level card on promotion screen enters the route', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole('button', { name: '开始挑战路线' }));
  await user.click(screen.getByRole('button', { name: '进入小学挑战路线' }));

  expect(screen.getByRole('heading', { name: '小学挑战路线' })).toBeInTheDocument();
});
