import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import { gameDefinition } from '../data/game';
import { startNewGame } from '../lib/gameEngine';
import { App } from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('starts a new game and reaches the junior intro after finishing the primary stage', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole('button', { name: '开始新人生' }));
  await user.click(screen.getByRole('button', { name: '开始上课' }));
  await user.click(screen.getByRole('button', { name: '勇' }));
  await user.click(screen.getByRole('button', { name: '继续' }));

  expect(screen.getByRole('heading', { name: '国中报到' })).toBeInTheDocument();
});

test('shows the continue button when a save exists', () => {
  localStorage.setItem('minguo-education-committee-save', JSON.stringify(startNewGame(gameDefinition)));

  render(<App />);

  expect(screen.getByRole('button', { name: '继续上次进度' })).toBeInTheDocument();
});

test('falls back to the cover scene when the saved scene id is invalid', () => {
  localStorage.setItem(
    'minguo-education-committee-save',
    JSON.stringify({
      ...startNewGame(gameDefinition),
      currentSceneId: 'missing-scene'
    })
  );

  render(<App />);

  expect(screen.getByRole('heading', { name: '教育委员会' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '继续上次进度' })).toBeInTheDocument();
});

test('renders the app as a mobile game application shell', () => {
  render(<App />);

  expect(screen.getByRole('application', { name: '民国教育委员会游戏' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '教育委员会' })).toBeInTheDocument();
});
